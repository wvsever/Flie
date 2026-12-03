import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { OfficialDay, OfficialSubmission } from '../api/models';
import { settle } from '../testing/settle';
import { OfficialAttendance } from './official-attendance';

const submission = (
  id: string,
  state: OfficialSubmission['state'],
  occurredAt = '2026-11-30T07:00:00.000Z',
): OfficialSubmission => ({
  id,
  provider: 'ciaw',
  workerId: 'w2',
  worksiteId: 's1',
  action: 'presence',
  occurredAt,
  registrationDate: '2026-11-30',
  state,
  receiptReference: state === 'received' ? 'MOCK-1' : null,
  problems: [],
});

const DAY: OfficialDay = {
  date: '2026-11-30',
  today: '2026-11-30',
  sites: [
    {
      worksiteId: 's1',
      decision: { kind: 'provider', provider: 'ciaw', model: 'daily-presence' },
      providerEnabled: true,
      workerIds: ['w1', 'w2'],
    },
  ],
  submissions: [submission('x1', 'received')],
  unsettled: [],
};

describe('OfficialAttendance', () => {
  let fixture: ComponentFixture<OfficialAttendance>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(day: OfficialDay): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(OfficialAttendance);
    fixture.detectChanges();
    http.expectOne('/api/v1/workers').flush({
      workers: [
        { id: 'w1', displayName: 'Sam Supervisor' },
        { id: 'w2', displayName: 'Robin Worker' },
      ],
    });
    http
      .expectOne('/api/v1/worksites')
      .flush({ worksites: [{ id: 's1', label: 'Harbour Lane 12' }] });
    await settle(fixture);
    http.expectOne('/api/v1/official-attendance').flush(day);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  const button = (label: string): HTMLButtonElement | null =>
    root.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`);

  afterEach(() => {
    fixture.destroy();
  });

  it('offers a presence only to the planned worker without one, and says it is a test provider', async () => {
    await render(DAY);
    expect(root.textContent).toContain('Test provider: nothing is sent to the government.');
    expect(root.textContent).toContain('Checkin@Work (CIAW)');
    expect(button('Register the daily presence of Robin Worker')).toBeNull();
    button('Register the daily presence of Sam Supervisor')?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/official-submissions' });
    expect(request.request.body).toMatchObject({
      workerId: 'w1',
      worksiteId: 's1',
      action: 'presence',
      occurredAt: '2026-11-30T11:00:00.000Z',
    });
    request.flush({ ...submission('x2', 'received'), workerId: 'w1' });
    await settle(fixture);
    http.expectOne('/api/v1/official-attendance?date=2026-11-30').flush(DAY);
    await settle(fixture);
    expect(root.textContent).toContain('Received by the service, reference MOCK-1');
  });

  it('points to Checkinatwork, with no presence button, where CIAW applies and no provider is enabled', async () => {
    await render({
      ...DAY,
      sites: DAY.sites.map((site) => ({ ...site, providerEnabled: false })),
      submissions: [],
    });
    expect(root.querySelector('flie-checkinatwork-route a')?.getAttribute('href')).toBe(
      'https://checkinatwork.socialsecurity.be/checkinatwork/',
    );
    expect(button('Register the daily presence of Sam Supervisor')).toBeNull();
  });

  it('shows no pointer where the mock provider is enabled, or for CIaO', async () => {
    await render(DAY);
    expect(root.querySelector('flie-checkinatwork-route')).toBeNull();
    fixture.destroy();
    TestBed.resetTestingModule();
    await render({
      ...DAY,
      sites: [
        {
          worksiteId: 's1',
          decision: { kind: 'provider', provider: 'ciao', model: 'arrival-departure' },
          providerEnabled: false,
          workerIds: ['w1'],
        },
      ],
    });
    expect(root.querySelector('flie-checkinatwork-route')).toBeNull();
  });

  it('offers no presence for tomorrow: anticipatory registration ends in 2027', async () => {
    await render({ ...DAY, date: '2026-12-01', submissions: [] });
    expect(button('Register the daily presence of Sam Supervisor')).toBeNull();
  });

  it('lists unknown outcomes first and checks them with the service without sending again', async () => {
    await render({
      ...DAY,
      unsettled: [
        submission('p1', 'prepared', '2026-11-30T09:00:00.000Z'),
        submission('u1', 'outcome-unknown', '2026-11-30T06:00:00.000Z'),
      ],
    });
    const states = [...root.querySelectorAll('.official-unsettled [data-state]')].map((e) =>
      e.getAttribute('data-state'),
    );
    expect(states).toEqual(['outcome-unknown', 'prepared']);
    root.querySelector<HTMLButtonElement>('.official-unsettled button')?.click();
    const check = http.expectOne({
      method: 'POST',
      url: '/api/v1/official-submissions/u1/reconcile',
    });
    check.flush(submission('u1', 'outcome-unknown'));
    await settle(fixture);
    http.expectOne('/api/v1/official-attendance?date=2026-11-30').flush(DAY);
    await settle(fixture);
    expect(root.textContent).toContain('The service could not confirm it yet');
    http.expectNone({ method: 'POST', url: '/api/v1/official-submissions' });
  });
});
