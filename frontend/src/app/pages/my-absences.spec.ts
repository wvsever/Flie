import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Session } from '../session/session.service';
import type { AbsenceRequest } from '../shared/absences';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { MyAbsences } from './my-absences';

const today = localToday('Europe/Brussels');
const PENDING: AbsenceRequest = {
  id: 'r1',
  workerId: 'w1',
  workerName: 'Robin Worker',
  category: 'holiday',
  firstDate: shiftDays(today, 10),
  lastDate: shiftDays(today, 12),
  minutes: 3 * 1440,
  days: [0, 1, 2].map((n) => ({
    date: shiftDays(today, 10 + n),
    startsAt: '00:00',
    endsAt: '24:00',
    minutes: 1440,
  })),
  state: 'pending',
  decisionReason: null,
  version: 1,
};
const REFUSED: AbsenceRequest = {
  ...PENDING,
  id: 'r2',
  category: 'training',
  firstDate: shiftDays(today, 2),
  lastDate: shiftDays(today, 2),
  minutes: 240,
  days: [{ date: shiftDays(today, 2), startsAt: '08:00', endsAt: '12:00', minutes: 240 }],
  state: 'refused',
  decisionReason: 'staffing',
};

describe('MyAbsences', () => {
  let fixture: ComponentFixture<MyAbsences>;
  let http: HttpTestingController;
  let root: HTMLElement;
  let online = true;

  async function render(requests: AbsenceRequest[]): Promise<void> {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: DEVICE_STORE, useValue: Promise.resolve(new MemoryDeviceStore(true)) },
      ],
    });
    TestBed.inject(Session).user.set({ id: 'robin', displayName: 'Robin', role: 'employee' });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(MyAbsences);
    fixture.detectChanges();
    http.expectOne('/api/v1/me/absence-requests').flush({ requests });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  const button = (text: string): HTMLButtonElement | undefined =>
    [...root.querySelectorAll<HTMLButtonElement>('button')].find((b) =>
      b.textContent.includes(text),
    );

  function type(id: string, value: string): void {
    const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(`#${id}`);
    if (field === null) throw new Error(`no #${id}`);
    field.value = value;
    field.dispatchEvent(new Event(field instanceof HTMLSelectElement ? 'change' : 'input'));
  }

  /** The request form is closed until the worker asks for it. */
  async function open(): Promise<void> {
    button('Ask for time off')?.click();
    await settle(fixture);
  }

  beforeEach(() => {
    online = true;
    vi.spyOn(navigator, 'onLine', 'get').mockImplementation(() => online);
  });

  afterEach(() => {
    fixture.destroy();
    vi.restoreAllMocks();
  });

  it('lists the worker’s requests with their state, and cancels a pending one', async () => {
    await render([PENDING, REFUSED]);
    expect(root.textContent).toContain('Holiday');
    expect(root.textContent).toContain('3 whole day(s)');
    expect(root.textContent).toContain('Waiting');
    expect(root.textContent).toContain('Training');
    expect(root.textContent).toContain('08:00–12:00 · 4:00 h');
    expect(root.textContent).toContain('Refused');
    expect(root.textContent).toContain('Not enough people');
    // Only the pending request can be cancelled.
    expect(root.querySelectorAll('[aria-label^="Cancel the request"]')).toHaveLength(1);

    button('Cancel request')?.click();
    const request = http.expectOne({
      method: 'POST',
      url: '/api/v1/absence-requests/r1/actions',
    });
    expect(request.request.body).toMatchObject({ action: 'cancel', version: 1 });
    request.flush({ request: { ...PENDING, state: 'cancelled', version: 2 }, replayed: false });
    await settle(fixture);
    http
      .expectOne('/api/v1/me/absence-requests')
      .flush({ requests: [{ ...PENDING, state: 'cancelled', version: 2 }] });
    await settle(fixture);
    expect(root.textContent).toContain('Request cancelled.');
    expect(root.textContent).toContain('Cancelled');
  });

  it('asks for whole days over a range, with a reason from the list only', async () => {
    await render([]);
    expect(root.textContent).toContain('You have not asked for time off yet.');
    expect(root.querySelector('form')).toBeNull();
    await open();
    const options = [...root.querySelectorAll('#absence-category option')].map((o) =>
      o.getAttribute('value'),
    );
    expect(options).toEqual([
      'holiday',
      'compensatory-rest',
      'unpaid-leave',
      'family-event',
      'training',
      'other-leave',
    ]);
    expect(root.textContent).toContain('Flie does not record illness');
    type('absence-category', 'compensatory-rest');
    type('absence-from', shiftDays(today, 5));
    type('absence-to', shiftDays(today, 7));
    await settle(fixture);
    button('Send request')?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/me/absence-requests' });
    expect(request.request.body).toMatchObject({
      category: 'compensatory-rest',
      days: [
        { date: shiftDays(today, 5) },
        { date: shiftDays(today, 6) },
        { date: shiftDays(today, 7) },
      ],
    });
    request.flush({ request: PENDING, replayed: false }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne('/api/v1/me/absence-requests').flush({ requests: [PENDING] });
    await settle(fixture);
    expect(root.textContent).toContain('Request sent.');
    // The form closes once the request is sent.
    expect(root.querySelector('form')).toBeNull();
  });

  it('asks for part of a day and explains a time that does not exist', async () => {
    await render([]);
    await open();
    type('absence-from', '2027-03-28');
    type('absence-to', '2027-03-28');
    root.querySelector<HTMLInputElement>('input[value="part"]')?.click();
    await settle(fixture);
    type('absence-start', '02:30');
    type('absence-end', '06:00');
    await settle(fixture);
    button('Send request')?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/me/absence-requests' });
    expect(request.request.body).toMatchObject({
      days: [{ date: '2027-03-28', startsAt: '02:30', endsAt: '06:00' }],
    });
    request.flush(
      { status: 422, field: 'days', reason: 'nonexistent-time' },
      { status: 422, statusText: 'Unprocessable Content' },
    );
    await settle(fixture);
    http.expectOne('/api/v1/me/absence-requests').flush({ requests: [] });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('the clocks go forward');
  });

  it('says asking needs a connection, and sends nothing offline', async () => {
    online = false;
    await render([PENDING]);
    await open();
    expect(root.textContent).toContain('needs a connection');
    expect(button('Send request')?.disabled).toBe(true);
    expect(button('Cancel request')?.disabled).toBe(true);
    http.expectNone({ method: 'POST' });
  });

  it('refuses a backwards range before sending', async () => {
    await render([]);
    await open();
    type('absence-from', shiftDays(today, 5));
    type('absence-to', shiftDays(today, 3));
    await settle(fixture);
    expect(root.textContent).toContain('at most 31 days in all');
    expect(button('Send request')?.disabled).toBe(true);
    // Cancel closes the form again; nothing is sent.
    button('Cancel')?.click();
    await settle(fixture);
    expect(root.querySelector('form')).toBeNull();
    http.expectNone({ method: 'POST' });
  });
});
