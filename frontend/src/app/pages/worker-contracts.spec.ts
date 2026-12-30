import type { Type } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday, mondayOf, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { quarterOf } from './contract-quarters';
import { FlexiDay } from './flexi-day';
import { FlexiJobsPage } from './flexi-jobs';
import { PeopleReminders } from './people-reminders';
import { PlanStudents } from './plan-students';
import { StudentContractsPage } from './student-contracts';
import { WorkerRequestsPage } from './worker-requests';

// Flexi-jobs, student contracts and written requests (ADRs 0154 to 0156); synthetic data only.
const LEE = '11111111-1111-4111-8111-111111111111';
const MIA = '22222222-2222-4222-8222-222222222222';
const JOB = '33333333-3333-4333-8333-333333333333';
const RECORD = '44444444-4444-4444-8444-444444444444';
const today = localToday('Europe/Brussels');
const year = today.slice(0, 4);
const quarter = quarterOf(today);
const WORKERS = [
  { id: LEE, displayName: 'Lee Example (demo)', active: true, erased: false, engagements: [] },
  { id: MIA, displayName: 'Mia Example (demo)', active: false, erased: false, engagements: [] },
];
const engagement = {
  id: JOB,
  workerId: LEE,
  startsOn: '2026-01-05',
  endsOn: null,
  firstDay: '2026-01-06',
};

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
async function answered(path: string, answer: object): Promise<void> {
  http.expectOne({ method: 'GET', url: `/api/v1${path}` }).flush(answer);
  await settle(fixture);
}
async function open(page: Type<unknown>, path: string, answer: object): Promise<void> {
  create(page);
  http.expectOne('/api/v1/workers').flush({ workers: WORKERS });
  await answered(path, answer);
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
async function sent(
  method: string,
  path: string,
  failure?: { status: number; reason: string },
): Promise<unknown> {
  await settle(fixture);
  const request = http.expectOne({ method, url: `/api/v1${path}` });
  if (failure === undefined) request.flush({});
  else
    request.flush(
      { status: failure.status, reason: failure.reason },
      { status: failure.status, statusText: 'Refused' },
    );
  await settle(fixture);
  return request.request.body;
}
const notes = (): (string | null)[] =>
  [...root.querySelectorAll('[data-note]')].map((note) => note.getAttribute('data-note'));

afterEach(() => {
  http.verify();
  fixture.destroy();
  vi.restoreAllMocks();
});

describe.each([
  ['flexi-jobs', FlexiJobsPage, '/flexi-jobs'],
  ['student contracts', StudentContractsPage, '/student-contracts'],
  ['written requests', WorkerRequestsPage, '/worker-requests'],
])('%s while it is off', (_, page, path) => {
  it('points to Company choices and asks for nothing', async () => {
    await open(page, path, { enabled: false, records: [], engagements: [] });
    expect(root.querySelector('[data-off] a')?.getAttribute('href')).toBe('/settings/choices');
    expect(root.querySelector('form')).toBeNull();
  });
});

it('offers nobody until the names are there', async () => {
  create(StudentContractsPage);
  await answered('/student-contracts', { enabled: true, records: [], engagements: [engagement] });
  const options = () =>
    [...root.querySelectorAll('#student-engagement option')].map((one) => one.textContent.trim());
  expect(options()).toHaveLength(1);
  await answered('/workers', { workers: WORKERS });
  expect(options()).toHaveLength(2);
  expect(options()[1]).toContain('Lee Example (demo)');
});

describe('FlexiJobsPage', () => {
  const list = (records: object[]) => ({ enabled: true, records, engagements: [engagement] });
  const record = {
    id: RECORD,
    version: 1,
    workerId: LEE,
    engagementId: JOB,
    agreementSignedOn: '2026-01-07',
    checkedQuarters: [],
    pensioner: 'unknown',
  };

  it('saves the three facts, explains a missing key, and shows what is not in order', async () => {
    await open(FlexiJobsPage, '/flexi-jobs', list([]));
    fill('flexi-engagement', JOB);
    fill('flexi-signed', '2026-01-07');
    fill('flexi-pensioner', 'yes');
    const ticks = [...root.querySelectorAll<HTMLInputElement>('fieldset input')];
    expect(ticks).toHaveLength(3);
    ticks[1]?.click();
    press('Save');
    const missing = { status: 503, reason: 'personal-data-key-missing' };
    const body = await sent('POST', '/flexi-jobs', missing);
    await answered('/flexi-jobs', list([]));
    expect(body).toEqual({
      id: expect.any(String) as unknown,
      workerId: LEE,
      engagementId: JOB,
      agreementSignedOn: '2026-01-07',
      checkedQuarters: [quarter],
      pensioner: 'yes',
    });
    expect(text('#register-notice')).toContain('no key to encrypt this');
    press('Save');
    expect(await sent('POST', '/flexi-jobs')).toEqual(body);
    await answered('/flexi-jobs', list([record]));
    expect(notes()).toEqual(['agreement-late', 'quarter-unchecked']);
    expect(text('[data-worker] .row-title')).toContain('Lee Example (demo), from');
    // One record per engagement: it can't be chosen for a second one.
    expect(root.querySelectorAll('#flexi-engagement option')).toHaveLength(1);
  });

  it('prints approved starts and stops, and says what it left out', async () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => undefined);
    await open(FlexiJobsPage, '/flexi-jobs', list([record]));
    fill('flexi-times-job', RECORD);
    fill('flexi-times-from', '2026-01-01');
    fill('flexi-times-to', '2026-04-03');
    press('Show the times');
    expect(text('[role="alert"]')).toBe('Choose a period of 1 to 92 days.');
    fill('flexi-times-to', '2026-04-02');
    press('Show the times');
    await answered(`/flexi-jobs/${RECORD}/records?from=2026-01-01&to=2026-04-02`, {
      sessions: [
        {
          date: '2026-01-06',
          startedAt: '2026-01-06T06:02:00Z',
          endedAt: '2026-01-06T14:00:00Z',
          breakMs: 1_800_000,
          corrected: true,
        },
      ],
      notApproved: 2,
    });
    expect(text('[data-left-out]')).toBe('Left out because the week is not approved: 2.');
    expect(text('tbody tr')).toContain('07:02 *15:0030 min');
    expect(text('.print-sheet')).toContain('no proof that the time system meets');
    press('Print');
    expect(print).toHaveBeenCalledOnce();
    // Another period needs another read, so the old sheet goes.
    fill('flexi-times-to', '2026-01-31');
    expect(root.querySelector('.print-sheet')).toBeNull();
  });
});

describe('FlexiDay', () => {
  const worker = {
    workerId: LEE,
    workerName: 'Lee Example (demo)',
    firstDay: today,
    agreementSignedOn: '2026-01-04',
    checkedQuarters: [quarter],
    pensioner: 'no',
    basicSafety: false,
    shifts: [
      {
        worksiteId: MIA,
        worksiteLabel: 'Yard (demo)',
        startsAt: '00:00',
        endsAt: '23:59',
        construction: 'no',
      },
    ],
    starts: [],
  };

  it('names who has no start today, and nobody for tomorrow', async () => {
    create(FlexiDay, { date: today });
    await answered(`/flexi-jobs/day?date=${today}`, { date: today, workers: [worker] });
    expect(notes()).toEqual(['no-start']);
    expect(text('[data-note]')).toBe(
      'Lee Example (demo): Planned flexi-job worker, no start recorded.',
    );
    const tomorrow = shiftDays(today, 1);
    fixture.componentRef.setInput('date', tomorrow);
    fixture.detectChanges();
    const checked = [quarterOf(tomorrow)];
    await answered(`/flexi-jobs/day?date=${tomorrow}`, {
      date: tomorrow,
      workers: [{ ...worker, checkedQuarters: checked }],
    });
    expect(notes()).toEqual([]);
  });

  it('says so when it can’t be read, and nothing while it is off', async () => {
    create(FlexiDay, { date: today });
    await sent('GET', `/flexi-jobs/day?date=${today}`, { status: 503, reason: 'x' });
    expect(text('[data-flexi-failed]')).toContain('could not be read');
    fixture.componentRef.setInput('date', shiftDays(today, 1));
    fixture.detectChanges();
    await answered(`/flexi-jobs/day?date=${shiftDays(today, 1)}`, { enabled: false, workers: [] });
    expect(root.textContent.trim()).toBe('');
  });
});

describe('StudentContractsPage', () => {
  const record = {
    id: RECORD,
    version: 2,
    workerId: LEE,
    engagementId: JOB,
    contractSignedOn: '2026-01-06',
    declared: [
      { quarter: '2025-Q3', hours: 40 },
      { quarter: `${year}-Q3`, hours: 160 },
    ],
    chairLetterOn: null,
    riskTalkOn: null,
  };
  const list = { enabled: true, records: [record], engagements: [engagement] };
  const counted = (plannedMinutes: number) => ({
    quarters: [{ quarter: `${year}-Q3`, hours: 160, approvedMinutes: 142 * 60, plannedMinutes }],
  });
  const hours = `/student-contracts/${RECORD}/hours?year=${year}`;

  it('shows declared, approved and planned hours, and by how much they are over', async () => {
    await open(StudentContractsPage, '/student-contracts', list);
    expect(text('[data-quarter]')).toBe('Quarter 3: declared 160');
    await answered(hours, counted(24 * 60));
    expect(text('[data-over="true"]')).toBe(
      'Quarter 3: declared 160, approved 142, planned 24: 6 over',
    );
    expect(root.querySelector('[data-contract-note]')).toBeNull();
  });

  it('keeps the hours of other years when it saves', async () => {
    await open(StudentContractsPage, '/student-contracts', list);
    await answered(hours, counted(18 * 60));
    expect(root.querySelector('[data-over="true"]')).toBeNull();
    press(`Change ${text('.row-title')}`);
    fill('student-hours-3', '');
    fill('student-hours-4', '80');
    press('Save');
    expect(await sent('PUT', `/student-contracts/${RECORD}`)).toMatchObject({
      version: 2,
      declared: [
        { quarter: '2025-Q3', hours: 40 },
        { quarter: `${year}-Q4`, hours: 80 },
      ],
    });
    await answered('/student-contracts', { ...list, records: [] });
    expect(text('#register-notice')).toBe('Saved.');
  });
});

describe('PlanStudents', () => {
  it('shows notes for a planned Saturday, and nothing while it is off', async () => {
    const week = mondayOf(today);
    const saturday = shiftDays(week, 5);
    const shifts = [{ workerId: LEE, workerName: 'Lee Example (demo)', date: saturday }];
    create(PlanStudents, { shifts, week });
    const student = {
      workerId: LEE,
      engagementId: JOB,
      startsOn: '2026-01-05',
      endsOn: null,
      firstDay: '2026-01-06',
      contractSignedOn: '2026-01-06',
      chairLetterOn: '2026-01-05',
      riskTalkOn: null,
    };
    await answered(`/student-contracts/plan?from=${week}&to=${shiftDays(week, 6)}`, {
      enabled: true,
      students: [student],
      basicSafety: [{ workerId: LEE, obtainedOn: '2026-01-02', validUntil: null }],
      unemploymentDays: [],
    });
    expect(notes()).toEqual(['saturday-risk-talk']);
    expect(text('[data-note]')).toContain('Lee Example (demo), Saturday');
    const next = shiftDays(week, 7);
    fixture.componentRef.setInput('week', next);
    fixture.detectChanges();
    expect(root.querySelector('[data-students]')).toBeNull();
    await answered(`/student-contracts/plan?from=${next}&to=${shiftDays(next, 6)}`, {
      enabled: false,
      students: [],
      basicSafety: [],
      unemploymentDays: [],
    });
    expect(root.textContent.trim()).toBe('');
  });
});

describe('WorkerRequestsPage', () => {
  const record = {
    id: RECORD,
    version: 1,
    workerId: MIA,
    kind: 'time-credit',
    madeOn: '2027-03-10',
    size: 'up-to-10',
    answeredOn: null,
    alreadyGiven: false,
    adviserConfirmed: false,
  };
  const rules = () =>
    [...root.querySelectorAll('[data-rule]')].map(
      (line) => `${line.getAttribute('data-rule') ?? ''} ${line.getAttribute('data-date') ?? ''}`,
    );

  it('shows both days of a time credit letter, and closes one that is answered', async () => {
    await open(WorkerRequestsPage, '/worker-requests', {
      enabled: true,
      records: [{ ...record, id: JOB, answeredOn: '2027-03-12' }, record],
    });
    expect(rules()).toEqual(['credit-postpone 2027-04-10', 'credit-answer 2027-04-30']);
    expect(
      [...root.querySelectorAll('[data-open]')].map((row) => row.getAttribute('data-open')),
    ).toEqual(['true', 'false']);
    expect(text('[data-closed]')).toContain('Answered on');
  });

  it('shows the day for a dismissal and asks for an adviser', async () => {
    await open(WorkerRequestsPage, '/worker-requests', { enabled: true, records: [] });
    // Somebody who left can still write.
    fill('request-worker', MIA);
    fill('request-kind', 'dismissal-reasons');
    expect(root.querySelector('#request-size')).toBeNull();
    fill('request-made', today);
    press('Save');
    const body = await sent('POST', '/worker-requests');
    expect(body).toEqual({
      id: expect.any(String) as unknown,
      workerId: MIA,
      kind: 'dismissal-reasons',
      madeOn: today,
      size: null,
      answeredOn: null,
      alreadyGiven: false,
      adviserConfirmed: false,
    });
    const letter = { ...(body as object), version: 1 };
    await answered('/worker-requests', { enabled: true, records: [letter] });
    expect(rules()).toEqual([expect.stringMatching(/^dismissal \d{4}-\d{2}-\d{2}$/)]);
    expect(text('[data-adviser]')).toContain('Ask your adviser now');
    press('Change Mia Example (demo)');
    root.querySelector<HTMLInputElement>('#request-given')?.click();
    press('Save');
    expect(await sent('PUT', `/worker-requests/${(body as { id: string }).id}`)).toMatchObject({
      alreadyGiven: true,
    });
    await answered('/worker-requests', {
      enabled: true,
      records: [{ ...letter, alreadyGiven: true }],
    });
    expect(text('[data-closed]')).toBe('Closed: reasons already given in writing');
    expect(root.querySelector('[data-adviser]')).toBeNull();
  });
});

describe('PeopleReminders', () => {
  const due = async (certificates: object[], requests: object[]): Promise<void> => {
    create(PeopleReminders);
    http.expectOne('/api/v1/sick-pay-claims/due').flush({ certificates });
    http.expectOne('/api/v1/worker-requests/due').flush({ requests });
    http.expectOne('/api/v1/contract-dates/due').flush({ contracts: [], service: [] });
    await settle(fixture);
  };
  const request = {
    kind: 'time-credit',
    madeOn: '2027-03-10',
    size: null,
    adviserConfirmed: false,
  };

  it('counts requests with the first day, never a person', async () => {
    await due([], [request, { ...request, madeOn: '2027-03-01' }]);
    await vi.waitFor(() => {
      fixture.detectChanges();
      expect(text('[data-reminder]')).toContain('still to answer: 2. The first day is');
    });
    expect(text('[data-reminder]')).toContain('1 Apr 2027');
    expect(root.querySelector('a')?.getAttribute('href')).toBe('/plan/worker-requests');
  });

  it('names the day of a dismissal letter before an adviser confirmed it', async () => {
    await due([], [{ ...request, kind: 'dismissal-reasons' }]);
    await vi.waitFor(() => {
      fixture.detectChanges();
      expect(text('[data-reminder]')).toContain('The first day is 13 May 2027');
    });
  });
});
