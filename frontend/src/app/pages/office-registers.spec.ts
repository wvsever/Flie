import type { Type } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { ApprenticesPage } from './apprentices';
import { LeaveBalances } from './leave-balances';
import { PeopleReminders } from './people-reminders';
import { PlanApprentices } from './plan-apprentices';
import { SickPayList } from './sick-pay-list';
import { TrainingsPage } from './trainings';

// The office's registers (ADRs 0141 to 0144); synthetic data only.
const LEE = '11111111-1111-4111-8111-111111111111';
const MIA = '22222222-2222-4222-8222-222222222222';
const ID = '33333333-3333-4333-8333-333333333333';
const today = localToday('Europe/Brussels');
const year = Number(today.slice(0, 4));
const WORKERS = [
  [LEE, 'Lee Example (demo)'],
  [MIA, 'Mia Example (demo)'],
].map(([id, displayName]) => ({ id, displayName, active: true, erased: false, engagements: [] }));

let fixture: ComponentFixture<unknown>;
let http: HttpTestingController;
let root: HTMLElement;

function create(page: Type<unknown>, inputs: Record<string, unknown> = {}): void {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  http = TestBed.inject(HttpTestingController);
  fixture = TestBed.createComponent(page);
  for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
  fixture.detectChanges();
  root = fixture.nativeElement as HTMLElement;
}
async function open(page: Type<unknown>, path: string, answer: object): Promise<void> {
  create(page);
  http.expectOne('/api/v1/workers').flush({ workers: WORKERS });
  await answered(path, answer);
}
async function answered(path: string, answer: object): Promise<void> {
  http.expectOne({ method: 'GET', url: `/api/v1${path}` }).flush(answer);
  await settle(fixture);
}
const text = (selector: string): string =>
  root.querySelector(selector)?.textContent.replace(/\s+/g, ' ').trim() ?? '';
function fill(id: string, value: string): void {
  const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(`#${id}`);
  if (field === null) throw new Error(`no ${id}`);
  field.value = value;
  field.dispatchEvent(new Event(field.tagName === 'SELECT' ? 'change' : 'input'));
  fixture.detectChanges();
}
function press(label: string): void {
  const button = [...root.querySelectorAll('button')].find(
    (one) => (one.getAttribute('aria-label') ?? one.textContent.trim()) === label,
  );
  if (button === undefined) throw new Error(`no ${label}`);
  button.click();
  fixture.detectChanges();
}
async function sent(method: string, path: string, answer: object = {}): Promise<unknown> {
  await settle(fixture);
  const request = http.expectOne({ method, url: `/api/v1${path}` });
  request.flush(answer);
  await settle(fixture);
  return request.request.body;
}

afterEach(() => {
  http.verify();
  fixture.destroy();
});

describe.each([
  ['the sick-pay list', SickPayList, '/sick-pay-claims'],
  ['trainings', TrainingsPage, '/trainings'],
  ['apprentices', ApprenticesPage, '/apprentices'],
  ['yearly leave', LeaveBalances, `/leave-allowances?year=${year}`],
])('%s while it is off', (_, page, path) => {
  it('points to Company choices and asks for nothing', async () => {
    await open(page, path, { enabled: false, records: [], allowances: [], year });
    expect(root.querySelector('[data-off] a')?.getAttribute('href')).toBe('/settings/choices');
    expect(root.querySelector('form')).toBeNull();
  });
});

describe('SickPayList', () => {
  const record = {
    id: ID,
    version: 3,
    workerId: LEE,
    firstDay: today,
    kind: 'certificate',
    sentOn: null,
    confirmedOn: null,
    outcome: null,
    outcomeOn: null,
  };

  it('adds a certificate, keeps the id of a failed save, and removes only after a second press', async () => {
    await open(SickPayList, '/sick-pay-claims', { enabled: true, records: [] });
    expect(text('[data-only]')).toContain('health data');
    fill('sick-worker', LEE);
    fill('sick-first', today);
    press('Save');
    await settle(fixture);
    const first = http.expectOne({ method: 'POST', url: '/api/v1/sick-pay-claims' });
    first.flush(
      { error: { code: 'conflict', message: '', details: { reason: 'already-there' } } },
      { status: 409, statusText: 'Conflict' },
    );
    await settle(fixture);
    await answered('/sick-pay-claims', { enabled: true, records: [] });
    expect(root.querySelector('#register-notice')?.getAttribute('role')).toBe('alert');
    press('Save');
    const again = await sent('POST', '/sick-pay-claims');
    expect(again).toEqual(first.request.body);
    expect(again).toEqual({
      id: expect.any(String) as unknown,
      workerId: LEE,
      firstDay: today,
      kind: 'certificate',
      sentOn: null,
      confirmedOn: null,
      outcome: null,
      outcomeOn: null,
    });
    await answered('/sick-pay-claims', { enabled: true, records: [record] });
    expect(text('#register-notice')).toBe('Saved.');
    expect(text('[data-step="send"]')).toContain('To send: safe until');
    const remove = [...root.querySelectorAll<HTMLButtonElement>('[data-step] button')].at(-1);
    remove?.click();
    fixture.detectChanges();
    http.expectNone({ method: 'DELETE' });
    remove?.click();
    await sent('DELETE', `/sick-pay-claims/${ID}`);
    await answered('/sick-pay-claims', { enabled: true, records: [] });
    expect(text('#register-notice')).toBe('Removed.');
  });

  it('puts finished lines last and changes one against the version read', async () => {
    const done = { ...record, id: MIA, workerId: MIA, outcome: 'refunded', outcomeOn: today };
    await open(SickPayList, '/sick-pay-claims', { enabled: true, records: [done, record] });
    expect(
      [...root.querySelectorAll('[data-step]')].map((row) => row.getAttribute('data-step')),
    ).toEqual(['send', 'done']);
    root.querySelector<HTMLButtonElement>('[data-step="send"] button')?.click();
    fixture.detectChanges();
    fill('sick-sent', today);
    press('Save');
    expect(await sent('PUT', `/sick-pay-claims/${ID}`)).toMatchObject({
      sentOn: today,
      version: 3,
      workerId: LEE,
    });
    await answered('/sick-pay-claims', { enabled: true, records: [{ ...record, sentOn: today }] });
    expect(text('[data-step="confirm"]')).toContain('Waiting for the confirmation');
  });

  it('reminds on the Overview with a number and a day, never a person', async () => {
    create(PeopleReminders);
    http.expectOne('/api/v1/worker-requests/due').flush({ requests: [] });
    http.expectOne('/api/v1/contract-dates/due').flush({ contracts: [], service: [] });
    await answered('/sick-pay-claims/due', {
      certificates: [{ firstDay: today, kind: 'certificate' }],
    });
    await vi.waitFor(() => {
      fixture.detectChanges();
      expect(text('[data-reminder]')).toContain('Sick notes still to send: 1.');
    });
    expect(root.querySelector('a')?.getAttribute('href')).toBe('/plan/sick-pay-list');
  });

  it('shows nothing on the Overview when there is nothing to send', async () => {
    create(PeopleReminders);
    http.expectOne('/api/v1/worker-requests/due').flush({ requests: [] });
    http.expectOne('/api/v1/contract-dates/due').flush({ contracts: [], service: [] });
    await answered('/sick-pay-claims/due', { certificates: [] });
    expect(root.textContent.trim()).toBe('');
  });
});

describe('LeaveBalances', () => {
  const leave = (over: object = {}) => ({
    enabled: true,
    year,
    allowances: [],
    holidays: [],
    engagements: [{ workerId: LEE, startsOn: '2020-01-01', endsOn: null }],
    ...over,
  });
  const calendar = `/calendar?from=${year}-01-01&to=${year}-12-31`;

  it('saves half days and shows what is left, and refuses a third of a day', async () => {
    await open(LeaveBalances, `/leave-allowances?year=${year}`, leave());
    await answered(calendar, { entries: [] });
    expect(text(`[data-worker="${LEE}"] [data-left]`)).toBe('No number typed yet');
    fill('leave-worker', LEE);
    fill('leave-days', '20.3');
    press('Save');
    await settle(fixture);
    http.expectNone({ method: 'POST' });
    fill('leave-days', '20.5');
    fill('leave-correction', '2');
    press('Save');
    const saved = { workerId: LEE, year, halfDays: 41, correctionHalfDays: 4 };
    expect(await sent('POST', '/leave-allowances')).toMatchObject(saved);
    await answered(
      `/leave-allowances?year=${year}`,
      leave({ allowances: [{ ...saved, id: ID, version: 1 }] }),
    );
    await answered(calendar, { entries: [] });
    expect(text(`[data-worker="${LEE}"] [data-left]`)).toBe('Days left: 18.5');
    // Choosing somebody who has days opens that line.
    fill('leave-worker', LEE);
    expect(root.querySelector<HTMLInputElement>('#leave-days')?.value).toBe('20.5');
  });
});

describe('TrainingsPage', () => {
  const day = shiftDays(today, -7);

  it('adds who was there and saves without refund facts for a training without one', async () => {
    await open(TrainingsPage, '/trainings', { enabled: true, records: [] });
    fill('training-title', 'Ladders (demo)');
    fill('training-starts', day);
    fill('training-proof', 'Folder 3');
    fill('training-kind', 'other');
    press('Add this person');
    expect(text('#register-notice')).toContain('Choose a worker');
    fill('training-worker', LEE);
    fill('training-hours', '4.5');
    press('Add this person');
    expect(text('[data-attendance]')).toContain('Lee Example (demo) · 4:30');
    press('Save');
    expect(await sent('POST', '/trainings')).toMatchObject({
      title: 'Ladders (demo)',
      kind: 'other',
      formal: true,
      startsOn: day,
      endsOn: day,
      proof: null,
      attendance: [{ workerId: LEE, date: day, minutes: 270 }],
    });
    await answered('/trainings', { enabled: true, records: [] });
  });

  it('shows what stands in the way of a refund, the year’s hours and the claim on paper', async () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => undefined);
    const record = {
      id: ID,
      version: 1,
      title: 'Formwork (demo)',
      provider: null,
      kind: 'weekday',
      formal: true,
      startsOn: day,
      endsOn: day,
      plannedPeople: 4,
      planSentOn: null,
      planApprovedOn: null,
      proof: 'Folder 3',
      askedOn: null,
      outcome: null,
      outcomeOn: null,
      attendance: [{ workerId: LEE, date: day, minutes: 480 }],
    };
    await open(TrainingsPage, '/trainings', { enabled: true, records: [record] });
    expect(text('[data-state]')).toBe('Refund not asked yet.');
    expect(text('[data-remarks]')).toContain('No training plan was sent.');
    if (day.startsWith(String(year)))
      expect(text('[data-year-hours]')).toContain('Training days: 1. Hours: 8:00');
    press('Print the claim list of Formwork (demo)');
    await vi.waitFor(() => {
      expect(print).toHaveBeenCalled();
    });
    const paper = text('.print-area.printing');
    expect(paper).toContain('Lee Example (demo)');
    expect(paper).toContain('€200.00');
    expect(paper).toContain('Training plan: not approved yet.');
    window.dispatchEvent(new Event('afterprint'));
    fixture.detectChanges();
    expect(root.querySelector('.printing')).toBeNull();
    print.mockRestore();
  });
});

describe('TrainingsPage and the premium for the worker', () => {
  const day = shiftDays(today, -7);
  const course = {
    id: ID,
    version: 1,
    title: 'Saturday course (demo)',
    provider: null,
    kind: 'saturday',
    formal: true,
    startsOn: day,
    endsOn: day,
    plannedPeople: null,
    planSentOn: null,
    planApprovedOn: null,
    proof: null,
    askedOn: null,
    outcome: null,
    outcomeOn: null,
    attendance: [
      { workerId: LEE, date: day, minutes: 480 },
      { workerId: MIA, date: day, minutes: 240 },
    ],
  };

  it('gives the amount per worker, and says Constructiv pays it', async () => {
    await open(TrainingsPage, '/trainings', { enabled: true, records: [course] });
    expect(text('[data-premiums]')).toContain('Lee Example (demo): 1 × €55 = €55.00');
    expect(text('[data-premiums]')).toContain('Mia Example (demo): no day of at least 8 hours');
    expect(root.textContent).toContain('Your company does not pay it.');
  });

  it('shows none for a course on a weekday', async () => {
    await open(TrainingsPage, '/trainings', {
      enabled: true,
      records: [{ ...course, kind: 'weekday' }],
    });
    expect(root.querySelector('[data-premiums]')).toBeNull();
  });
});

describe('TrainingsPage beside the safety qualifications (ADR 0180)', () => {
  const day = shiftDays(today, -10);
  const training = {
    id: ID,
    version: 1,
    title: 'Forklift course (demo)',
    provider: null,
    kind: 'other',
    formal: true,
    startsOn: day,
    endsOn: day,
    plannedPeople: null,
    planSentOn: null,
    planApprovedOn: null,
    proof: null,
    askedOn: null,
    outcome: null,
    outcomeOn: null,
    attendance: [
      { workerId: LEE, date: day, minutes: 480 },
      { workerId: MIA, date: day, minutes: 480 },
    ],
  };

  it('records a qualification only for who is ticked, and nobody is at first', async () => {
    await open(TrainingsPage, '/trainings', { enabled: true, records: [training] });
    press('Record qualifications from Forklift course (demo)');
    await answered('/safety', { qualifications: [] });
    const ticks = [...root.querySelectorAll<HTMLInputElement>('[data-attendee] input')];
    expect(ticks.map(({ checked }) => checked)).toEqual([false, false]);
    fill(`qualify-kind-${ID}`, 'forklift');
    ticks[0]?.click();
    fixture.detectChanges();
    press('Save the qualifications');
    expect(await sent('POST', '/safety-qualifications')).toMatchObject({
      workerId: LEE,
      kind: 'forklift',
      obtainedOn: day,
    });
    await answered('/safety', {
      qualifications: [
        { workerId: LEE, kind: 'forklift', label: null, obtainedOn: day, exemptionReason: null },
      ],
    });
    expect(root.textContent).toContain('Qualifications saved: 1.');
    expect(root.querySelector<HTMLInputElement>(`[data-attendee="${LEE}"] input`)?.disabled).toBe(
      true,
    );
  });

  it('lists what ends soon when asked, and starts a training from it', async () => {
    await open(TrainingsPage, '/trainings', { enabled: true, records: [] });
    press('Show the list');
    await answered('/safety', {
      qualifications: [
        {
          workerId: MIA,
          kind: 'forklift',
          label: null,
          obtainedOn: shiftDays(today, -1800),
          validUntil: shiftDays(today, 20),
          exemptionReason: null,
        },
      ],
    });
    expect(text('[data-needs]')).toContain('Mia Example (demo): ends on');
    press('Plan a training: Forklift');
    expect(root.querySelector<HTMLInputElement>('#training-title')?.value).toBe('Forklift');
  });
});

describe('ApprenticesPage', () => {
  it('saves school days and a mentor, and says an agreement ends soon', async () => {
    await open(ApprenticesPage, '/apprentices', { enabled: true, records: [] });
    fill('apprentice-worker', LEE);
    expect(
      [...root.querySelectorAll<HTMLOptionElement>('#apprentice-mentor option')].map(
        ({ value }) => value,
      ),
    ).toEqual(['', MIA]);
    fill('apprentice-mentor', MIA);
    fill('apprentice-starts', '2026-09-01');
    fill('apprentice-ends', shiftDays(today, 10));
    for (const box of [...root.querySelectorAll<HTMLInputElement>('fieldset input')].slice(0, 2))
      box.click();
    press('Save');
    const body = (await sent('POST', '/apprentices')) as Record<string, unknown>;
    expect(body).toMatchObject({
      workerId: LEE,
      mentorWorkerId: MIA,
      kind: 'alternating',
      schoolDays: [1, 2],
      adultOn: null,
    });
    await answered('/apprentices', { enabled: true, records: [{ ...body, version: 1 }] });
    expect(text(`[data-worker="${LEE}"]`)).toContain('School on Monday, Tuesday');
    expect(text(`[data-worker="${LEE}"]`)).toContain('Mentor: Mia Example (demo)');
    expect(root.querySelector('[data-ends-soon]')).not.toBeNull();
  });

  it('shows notes beside the plan only when something does not fit', async () => {
    const shifts = [
      {
        workerId: LEE,
        workerName: 'Lee Example (demo)',
        worksiteId: ID,
        date: '2027-01-04',
        startsAt: '07:00',
        endsAt: '15:30',
      },
    ];
    create(PlanApprentices, { shifts });
    expect(root.querySelector('[data-apprentices]')).toBeNull();
    await answered('/apprentices', {
      records: [
        {
          workerId: LEE,
          mentorWorkerId: null,
          kind: 'student',
          startsOn: '2026-09-01',
          endsOn: null,
          schoolDays: [1],
          adultOn: null,
        },
      ],
    });
    expect(text('[data-note="school-day"]')).toBe(
      'Lee Example (demo): planned on a school day: 4 Jan 2027.',
    );
    expect(root.querySelectorAll('[data-note]')).toHaveLength(1);
  });
});
