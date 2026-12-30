import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { AbsenceRequest } from '../shared/absences';
import { settle } from '../testing/settle';
import { AbsenceReview } from './absence-review';

const PENDING: AbsenceRequest = {
  id: 'r1',
  workerId: 'w1',
  workerName: 'Robin Worker',
  category: 'holiday',
  firstDate: '2027-01-04',
  lastDate: '2027-01-05',
  minutes: 2880,
  days: [
    { date: '2027-01-04', startsAt: '00:00', endsAt: '24:00', minutes: 1440 },
    { date: '2027-01-05', startsAt: '00:00', endsAt: '24:00', minutes: 1440 },
  ],
  state: 'pending',
  decisionReason: null,
  version: 1,
  conflicts: [],
};
const CONFLICT = {
  shiftId: 's1',
  date: '2027-01-04',
  startsAt: '07:00',
  endsAt: '15:00',
  worksiteLabel: 'Harbour Lane 12',
  kind: 'planned' as const,
};
const APPROVED: AbsenceRequest = {
  ...PENDING,
  id: 'r2',
  workerName: 'Sam Supervisor',
  state: 'approved',
  version: 2,
};

describe('AbsenceReview', () => {
  let fixture: ComponentFixture<AbsenceReview>;
  let http: HttpTestingController;
  let root: HTMLElement;
  let changed = 0;

  async function render(requests: AbsenceRequest[]): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(AbsenceReview);
    changed = 0;
    fixture.componentInstance.changed.subscribe(() => (changed += 1));
    fixture.detectChanges();
    http.expectOne('/api/v1/absence-requests').flush({ requests });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  const button = (label: string): HTMLButtonElement | null =>
    root.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`);

  async function answer(body: object, requests: AbsenceRequest[]): Promise<object> {
    const request = http.expectOne(
      (req) => req.method === 'POST' && req.url.startsWith('/api/v1/absence-requests/'),
    );
    const sent = request.request.body as object;
    request.flush(body);
    await settle(fixture);
    http.expectOne('/api/v1/absence-requests').flush({ requests });
    await settle(fixture);
    return sent;
  }

  afterEach(() => {
    fixture.destroy();
  });

  it('lists the shifts a request overlaps and approves while removing them in one step', async () => {
    await render([{ ...PENDING, conflicts: [CONFLICT] }]);
    expect(root.textContent).toContain('Robin Worker');
    expect(root.textContent).toContain('Holiday');
    expect(root.textContent).toContain('2 whole day(s)');
    expect(root.textContent).toContain('Overlaps planned shifts');
    expect(root.textContent).toContain('07:00–15:00');
    expect(root.textContent).toContain('Harbour Lane 12');
    // Advice, not an error: approval stays available (D-935cac80).
    expect(root.querySelector('.notice-error')).toBeNull();
    expect(button('Approve the request of Robin Worker')).toBeNull();
    const approve = button('Approve the request of Robin Worker and remove the overlapping shifts');
    expect(approve?.disabled).toBe(false);
    expect(approve?.textContent.trim()).toBe('Approve and remove the shifts');
    expect(button('Refuse the request of Robin Worker')?.disabled).toBe(false);
    approve?.click();
    const sent = await answer({ request: { ...PENDING, state: 'approved' }, replayed: false }, []);
    expect(sent).toMatchObject({ action: 'approve', version: 1, removeShifts: ['s1'] });
    expect(root.textContent).toContain('the overlapping shifts are removed');
    expect(changed).toBe(1);
  });

  it('approves a request without conflicts and tells the plan to reload', async () => {
    await render([PENDING]);
    button('Approve the request of Robin Worker')?.click();
    const sent = await answer({ request: { ...PENDING, state: 'approved' }, replayed: false }, []);
    expect(sent).toMatchObject({ action: 'approve', version: 1 });
    expect(sent).not.toHaveProperty('reason');
    expect(sent).not.toHaveProperty('removeShifts');
    expect(root.textContent).toContain('Approved. The days are now on the plan.');
    expect(root.textContent).toContain('No requests are waiting.');
    expect(changed).toBe(1);
  });

  it('reminds of the part-time deviation document only on unpaid leave (ADR 0024, 6 December 2026)', async () => {
    await render([PENDING, { ...PENDING, id: 'r2', category: 'unpaid-leave', version: 1 }]);
    const items = [...root.querySelectorAll('li.request')];
    expect(items[0]?.textContent).not.toContain('deviation document');
    expect(items[1]?.textContent).toContain(
      'For a part-time worker, the social inspection expects a deviation from the work schedule to be in the deviation document, signed by the worker each time, or in an equivalent time-registration system (SIOD checklist; the legal article was not read). Flie does not provide that document.',
    );
  });

  it('approves compensatory rest as construction catch-up rest only when ticked (ADR 0024)', async () => {
    const rest: AbsenceRequest = {
      ...PENDING,
      id: 'r2',
      workerName: 'Kim Worker',
      category: 'compensatory-rest',
    };
    await render([PENDING, rest]);
    const boxes = root.querySelectorAll<HTMLInputElement>('input[type="checkbox"]');
    // Only the compensatory-rest request offers the choice.
    expect(boxes).toHaveLength(1);
    expect(root.textContent).toContain(
      'Construction catch-up rest (PC 124: rest under royal decree no. 213',
    );
    boxes[0]?.click();
    await settle(fixture);
    button('Approve the request of Kim Worker')?.click();
    const sent = await answer({ request: { ...rest, state: 'approved' }, replayed: false }, []);
    expect(sent).toMatchObject({ action: 'approve', constructionCatchUp: true });
  });

  it('sends no catch-up mark when the box is left empty', async () => {
    await render([{ ...PENDING, category: 'compensatory-rest' }]);
    button('Approve the request of Robin Worker')?.click();
    const sent = await answer({ request: { ...PENDING, state: 'approved' }, replayed: false }, []);
    expect(sent).not.toHaveProperty('constructionCatchUp');
  });

  it('refuses with an optional reason from the list', async () => {
    await render([PENDING]);
    const select = root.querySelector<HTMLSelectElement>('#review-reason-r1');
    if (select === null) throw new Error('no reason field');
    select.value = 'short-notice';
    select.dispatchEvent(new Event('change'));
    await settle(fixture);
    button('Refuse the request of Robin Worker')?.click();
    const sent = await answer({ request: { ...PENDING, state: 'refused' }, replayed: false }, []);
    expect(sent).toMatchObject({ action: 'refuse', reason: 'short-notice' });
    expect(root.textContent).toContain('Refused.');
    expect(changed).toBe(0);
  });

  it('cancels an approved request only with a reason', async () => {
    await render([APPROVED]);
    expect(root.textContent).toContain('Approved and not yet over');
    const cancel = button('Cancel the approved request of Sam Supervisor');
    expect(cancel?.disabled).toBe(true);
    const select = root.querySelector<HTMLSelectElement>('#review-reason-r2');
    if (select === null) throw new Error('no reason field');
    select.value = 'entered-in-error';
    select.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(cancel?.disabled).toBe(false);
    cancel?.click();
    const sent = await answer(
      { request: { ...APPROVED, state: 'cancelled' }, replayed: false },
      [],
    );
    expect(sent).toMatchObject({ action: 'cancel', version: 2, reason: 'entered-in-error' });
    expect(changed).toBe(1);
  });

  it('names the calendar days inside a holiday and who Flie sees no holiday in a row for, as advice only', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(AbsenceReview);
    fixture.componentRef.setInput('workers', [
      { id: 'w1', displayName: 'Robin Worker' },
      { id: 'w2', displayName: 'Sam Supervisor' },
    ]);
    fixture.detectChanges();
    // Sam had two weeks in July; Robin's January holiday is still pending.
    const july = Array.from({ length: 14 }, (_, n) => `2027-07-${String(5 + n).padStart(2, '0')}`);
    http.expectOne('/api/v1/absence-requests').flush({
      requests: [PENDING],
      holidayYear: 2027,
      holidays: [
        {
          ...APPROVED,
          workerId: 'w2',
          firstDate: '2027-07-05',
          lastDate: '2027-07-18',
          days: july.map((date) => ({ date, startsAt: '00:00', endsAt: '24:00', minutes: 1440 })),
        },
      ],
    });
    await settle(fixture);
    http
      .expectOne((req) => req.url === '/api/v1/calendar?from=2027-01-01&to=2027-12-31')
      .flush({
        entries: [
          {
            id: 'c1',
            kind: 'rest-day',
            name: 'Example rest day',
            startsOn: '2027-01-04',
            endsOn: '2027-01-04',
            origin: null,
          },
        ],
      });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain(
      'In the company calendar, not counted as holiday days: 4 Jan 2027: Example rest day (collective rest day).',
    );
    expect(root.textContent).toContain('Holiday in a row, 2027');
    expect(root.textContent).toContain(
      'Flie sees no approved holiday of 7 calendar days in a row in 2027 for: Robin Worker.',
    );
    expect(root.textContent).toContain('between 1 May and 31 October 2027 for: Robin Worker.');
    expect(root.textContent).not.toContain('for: Robin Worker, Sam Supervisor');
    expect(root.textContent).toContain('or three for a worker under 18');
    // Advice: no error, and approving stays available.
    expect(root.querySelector('.notice-error')).toBeNull();
    expect(button('Approve the request of Robin Worker')?.disabled).toBe(false);
  });

  it('says quietly that a holiday uses days the building holiday needs', async () => {
    const day = (date: string) => ({ date, startsAt: '00:00', endsAt: '24:00', minutes: 1440 });
    const request = { ...PENDING, days: [day('2099-03-02')] };
    await render([request]);
    http.expectOne((req) => req.url.startsWith('/api/v1/calendar?from=')).flush({ entries: [] });
    await settle(fixture);
    http.expectOne('/api/v1/leave-allowances?year=2099').flush({
      enabled: true,
      year: 2099,
      allowances: [
        { id: 'l', version: 1, workerId: 'w1', year: 2099, halfDays: 10, correctionHalfDays: 0 },
      ],
      holidays: [],
      engagements: [{ workerId: 'w1', startsOn: '2020-01-01', endsOn: null }],
      apart: [],
    });
    await settle(fixture);
    http.expectOne('/api/v1/calendar?from=2099-01-01&to=2099-12-31').flush({
      entries: [
        {
          id: 'c',
          kind: 'building-holiday',
          name: 'Demo',
          startsOn: '2099-07-13',
          endsOn: '2099-07-17',
          origin: null,
        },
      ],
    });
    await settle(fixture);
    expect(root.querySelector('[data-closure]')?.textContent).toContain('building holiday: 1.');
    expect(button('Approve the request of Robin Worker')?.disabled).toBe(false);
  });

  it('shows the server’s refusal in words', async () => {
    await render([PENDING]);
    button('Approve the request of Robin Worker')?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/absence-requests/r1/actions' });
    request.flush(
      { status: 409, reason: 'overlapping-shift', blockers: ['s1'] },
      { status: 409, statusText: 'Conflict' },
    );
    await settle(fixture);
    http.expectOne('/api/v1/absence-requests').flush({ requests: [PENDING] });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
  });
});
