import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { Engagement } from '../api/models';
import { settle } from '../testing/settle';
import type { ReadyWelcome } from './ready-check-rules';
import { WorkerWelcome, welcomeEngagement } from './worker-welcome';

// BC44, ADR 0065 amendment of 23 December 2026: a welcome from the Workers page; synthetic data.
const URL = '/api/v1/engagements/e1/welcome';
const EMPTY: ReadyWelcome = {
  workerId: 'new',
  engagementId: 'e1',
  startsOn: '2026-12-21',
  agency: true,
  record: null,
  sheet: null,
};

describe('welcomeEngagement', () => {
  const engagement = (id: string, startsOn: string, endsOn: string | null): Engagement => ({
    id,
    workerId: 'new',
    employerId: 'agency',
    startsOn,
    endsOn,
    postingStatus: 'unknown',
    postingNote: null,
    version: 1,
  });
  const pick = (...engagements: Engagement[]) =>
    welcomeEngagement(engagements, '2026-12-23')?.id ?? null;

  it('keeps an engagement whose recorded last day is today or still ahead', () => {
    expect(pick(engagement('e1', '2026-12-21', '2027-01-29'))).toBe('e1');
    expect(pick(engagement('e1', '2026-12-21', '2026-12-23'))).toBe('e1');
    expect(pick(engagement('e1', '2026-12-21', '2026-12-22'))).toBeNull();
    expect(pick()).toBeNull();
  });

  it('takes the running engagement before a later one, and a later one before none', () => {
    const past = engagement('past', '2026-01-05', '2026-06-30');
    const running = engagement('running', '2026-12-21', '2026-12-31');
    const later = engagement('later', '2027-01-04', null);
    expect(pick(past, later, running)).toBe('running');
    expect(pick(past, later)).toBe('later');
  });
});

describe('WorkerWelcome', () => {
  let fixture: ComponentFixture<WorkerWelcome>;
  let http: HttpTestingController;
  let root: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(WorkerWelcome);
    fixture.componentRef.setInput('engagementId', 'e1');
    fixture.componentRef.setInput('name', 'Noa');
    fixture.componentRef.setInput('colleagues', [
      { id: 'new', name: 'Noa' },
      { id: 'col', name: 'Kim' },
    ]);
    fixture.detectChanges();
    root = fixture.nativeElement as HTMLElement;
  });
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  const open = async (): Promise<void> => {
    root.querySelector('button')?.click();
    await settle(fixture);
  };

  it('reads nothing until it is opened, then records a welcome and shows it', async () => {
    http.expectNone(URL);
    await open();
    http.expectOne(URL).flush(EMPTY);
    await settle(fixture);
    // The newcomer is not offered as their own colleague.
    const colleague = root.querySelector('select');
    if (colleague === null) throw new Error('no colleague select');
    expect([...colleague.options].map((option) => option.value)).toEqual(['', 'col']);
    colleague.value = 'col';
    colleague.dispatchEvent(new Event('change'));
    root.querySelector<HTMLInputElement>('input[type="checkbox"]')?.click();
    await settle(fixture);
    root.querySelector<HTMLButtonElement>('form button[type="submit"]')?.click();
    await settle(fixture);
    const request = http.expectOne('/api/v1/welcome-records');
    expect(request.request.body).toMatchObject({
      engagementId: 'e1',
      accompaniedByWorkerId: 'col',
      informationGiven: true,
    });
    request.flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne(URL).flush({
      ...EMPTY,
      record: {
        id: 'w1',
        welcomedOn: '2026-12-21',
        accompaniedById: 'col',
        accompaniedByName: 'Kim',
        organiserName: 'Alex',
        recordedAt: '2026-12-21T08:00:00.000Z',
        version: 1,
      },
    });
    await settle(fixture);
    expect(root.textContent).toContain('organised by Alex, accompanied by Kim');
    expect(root.querySelector('[role="status"]')?.textContent.trim()).toBe('Saved.');
  });

  it('shows a refused read, and closes again', async () => {
    await open();
    http.expectOne(URL).flush({ status: 404 }, { status: 404, statusText: 'Not Found' });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
    await open();
    expect(root.querySelector('.worker-welcome')).toBeNull();
  });
});
