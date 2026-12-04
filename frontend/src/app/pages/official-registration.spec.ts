import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { MyDay, MyOfficialStatus, OfficialSubmission } from '../api/models';
import { settle } from '../testing/settle';
import { OfficialRegistration } from './official-registration';

const DAY: MyDay = {
  date: '2026-11-30',
  worker: { id: 'w1', displayName: 'Robin Worker' },
  assignments: [
    {
      assignmentId: 'a1',
      siteRole: 'crew',
      worksite: { id: 's1', label: 'Harbour Lane 12', address: '', timezone: 'Europe/Brussels' },
    },
  ],
};
const ENABLED: MyOfficialStatus = {
  date: '2026-11-30',
  workerId: 'w1',
  sites: [{ worksiteId: 's1', provider: 'ciao', actions: ['in', 'out'] }],
  submissions: [],
};
const submission = (state: OfficialSubmission['state']): OfficialSubmission => ({
  id: 'x1',
  provider: 'ciao',
  workerId: 'w1',
  worksiteId: 's1',
  action: 'in',
  occurredAt: '2026-11-30T07:00:00.000Z',
  registrationDate: '2026-11-30',
  state,
  receiptReference: state === 'received' ? 'MOCK-1' : null,
  problems: state === 'rejected' ? ['MOCK_REFUSED'] : [],
});

describe('OfficialRegistration', () => {
  let fixture: ComponentFixture<OfficialRegistration>;
  let http: HttpTestingController;
  let root: HTMLElement;
  let online = true;

  async function render(status: MyOfficialStatus): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(OfficialRegistration);
    fixture.componentRef.setInput('day', DAY);
    fixture.detectChanges();
    http.expectOne('/api/v1/me/official').flush(status);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  const button = (text: string): HTMLButtonElement | undefined =>
    [...root.querySelectorAll<HTMLButtonElement>('button')].find((b) =>
      b.textContent.includes(text),
    );

  beforeEach(() => {
    online = true;
    vi.spyOn(navigator, 'onLine', 'get').mockImplementation(() => online);
  });

  afterEach(() => {
    fixture.destroy();
    vi.restoreAllMocks();
  });

  it('shows nothing where no provider is enabled, which is the default', async () => {
    await render({ ...ENABLED, sites: [] });
    expect(root.textContent.trim()).toBe('');
  });

  it('sends an explicit arrival and says received only with the receipt', async () => {
    await render(ENABLED);
    expect(root.textContent).toContain('Test provider: nothing is sent to the government.');
    button('Register arrival')?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/official-submissions' });
    expect(request.request.body).toMatchObject({ workerId: 'w1', worksiteId: 's1', action: 'in' });
    request.flush(submission('received'));
    await settle(fixture);
    http.expectOne('/api/v1/me/official').flush({
      ...ENABLED,
      submissions: [submission('received')],
    });
    await settle(fixture);
    expect(root.textContent).toContain('Received by the service, reference MOCK-1');
  });

  it('shows a refusal and an unknown outcome in words, never as success', async () => {
    await render({
      ...ENABLED,
      submissions: [submission('rejected'), { ...submission('outcome-unknown'), id: 'x2' }],
    });
    const states = [...root.querySelectorAll('[data-state]')].map((e) => e.textContent.trim());
    expect(states).toEqual([
      'Refused by the service (MOCK_REFUSED). Not registered.',
      'Not known whether the service received it. Do not register again; an administrator checks it.',
    ]);
    expect(root.textContent).not.toContain('Received');
  });

  it('refuses a tap while offline and keeps nothing to send later', async () => {
    await render(ENABLED);
    online = false;
    window.dispatchEvent(new Event('offline'));
    await settle(fixture);
    expect(button('Register arrival')?.disabled).toBe(true);
    expect(root.textContent).toContain(
      'An official registration needs a connection, and nothing is sent later.',
    );
    online = true;
    window.dispatchEvent(new Event('online'));
    await settle(fixture);
    // Reconnecting reloads the status; it never sends anything by itself.
    http.expectOne('/api/v1/me/official').flush(ENABLED);
    http.expectNone({ method: 'POST' });
  });

  it('after a lost answer, sends the very same registration again, never a new one', async () => {
    await render(ENABLED);
    button('Register departure')?.click();
    const first = http.expectOne({ method: 'POST', url: '/api/v1/official-submissions' });
    const body = first.request.body as { id: string; occurredAt: string };
    first.error(new ProgressEvent('error'), { status: 0 });
    await settle(fixture);
    expect(root.textContent).toContain('No answer arrived');
    button('Try again')?.click();
    const second = http.expectOne({ method: 'POST', url: '/api/v1/official-submissions' });
    expect(second.request.body).toEqual(body);
    second.flush(
      { status: 422, field: 'occurredAt', reason: 'too-old' },
      {
        status: 422,
        statusText: 'Unprocessable Content',
      },
    );
    await settle(fixture);
    expect(root.textContent).toContain('Too late');
    expect(button('Try again')).toBeUndefined();
  });
});
