import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import type { Type } from '@angular/core';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { ClosureDaysPage } from './closure-days';
import { LongServicePage } from './long-service';
import { OfficeService } from './office-service';
import { PeopleReminders } from './people-reminders';
import { PlanContracts } from './plan-contracts';
import { TemporaryContractsPage } from './temporary-contracts';

// BC109, BC121 and BC126 (ADRs 0239 to 0241); synthetic data.
const LEE = 'aaaaaaaa-1111-4222-8333-000000000001';
const MIA = 'aaaaaaaa-1111-4222-8333-000000000002';
const E1 = 'aaaaaaaa-1111-4222-8333-0000000000e1';
const E2 = 'aaaaaaaa-1111-4222-8333-0000000000e2';
const today = localToday('Europe/Brussels');
const year = Number(today.slice(0, 4));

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
  http.expectOne('/api/v1/workers').flush({
    workers: [
      [LEE, 'Lee Example (demo)'],
      [MIA, 'Mia Example (demo)'],
    ].map(([id, displayName]) => ({ id, displayName, active: true, erased: false })),
  });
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
async function sent(method: string, path: string): Promise<unknown> {
  await settle(fixture);
  const request = http.expectOne({ method, url: `/api/v1${path}` });
  request.flush({});
  await settle(fixture);
  return request.request.body;
}
afterEach(() => {
  http.verify();
  fixture.destroy();
});

describe('TemporaryContractsPage', () => {
  const engagement = (id: string, startsOn: string, endsOn: string | null, workerId = LEE) => ({
    id,
    workerId,
    startsOn,
    endsOn,
    firstDay: null,
  });
  const list = (records: object[], engagements: object[]) => ({
    enabled: true,
    records,
    engagements,
  });

  it('records a kind, an end and a signing day, and asks no name for a replacement', async () => {
    const start = shiftDays(today, 3);
    const end = shiftDays(today, 200);
    await open(TemporaryContractsPage, '/contract-kinds', list([], [engagement(E1, start, end)]));
    fill('contract-engagement', E1);
    fill('contract-kind', 'replacement');
    expect(text('[data-replacement]')).toContain('Do not type that here.');
    fill('contract-kind', 'no-end');
    expect(root.querySelector('#contract-end')).toBeNull();
    fill('contract-kind', 'fixed-term');
    // The engagement's own last day is the first guess.
    expect(root.querySelector<HTMLInputElement>('#contract-end')?.value).toBe(end);
    press('Save');
    expect(await sent('POST', '/contract-kinds')).toMatchObject({
      workerId: LEE,
      engagementId: E1,
      kind: 'fixed-term',
      endsOn: end,
      signedOn: null,
    });
    const record = {
      id: 'r1',
      version: 1,
      workerId: LEE,
      engagementId: E1,
      kind: 'fixed-term',
      endsOn: end,
      signedOn: null,
    };
    await answered('/contract-kinds', list([record], [engagement(E1, start, end)]));
    expect(text('[data-note]')).toContain('Not signed. The work starts on');
    expect(root.querySelector('[data-chain]')).toBeNull();
  });

  it('counts contracts in a row and asks before the next one', async () => {
    const record = (engagementId: string, endsOn: string) => ({
      id: `r-${engagementId}`,
      version: 1,
      workerId: LEE,
      engagementId,
      kind: 'fixed-term',
      endsOn,
      signedOn: '2020-01-01',
    });
    await open(
      TemporaryContractsPage,
      '/contract-kinds',
      list(
        [record(E1, '2021-01-31'), record(E2, '2022-01-31')],
        [engagement(E1, '2020-02-01', '2021-01-31'), engagement(E2, '2021-02-01', '2022-01-31')],
      ),
    );
    expect(root.querySelectorAll('[data-chain]')).toHaveLength(1);
    expect(text('[data-chain]')).toBe('2 contracts, 24 months.');
    expect(text('[data-ask]')).toContain('Ask before the next one.');
  });
});

describe('ClosureDaysPage', () => {
  it('shows who falls short, the two dates and who is apart', async () => {
    const path = `/leave-allowances?year=${year}`;
    // Ten days from a Monday in July.
    const july = new Date(Date.UTC(year, 6, 12));
    const monday = shiftDays(`${year}-07-12`, (8 - july.getUTCDay()) % 7);
    await open(ClosureDaysPage, path, {
      enabled: true,
      year,
      allowances: [
        { id: 'l', version: 1, workerId: LEE, year, halfDays: 13, correctionHalfDays: 0 },
      ],
      holidays: [],
      engagements: [LEE, MIA].map((workerId) => ({
        workerId,
        startsOn: '2020-01-01',
        endsOn: null,
      })),
      apart: [{ workerId: MIA, kind: 'agency', startsOn: '2020-01-01', endsOn: null }],
    });
    await answered(`/calendar?from=${year}-01-01&to=${year}-12-31`, {
      entries: [
        {
          id: 'c1',
          kind: 'building-holiday',
          name: 'Summer (demo)',
          startsOn: monday,
          endsOn: shiftDays(monday, 13),
        },
      ],
    });
    expect(text(`[data-worker="${LEE}"] [data-open]`)).toBe('Days not covered: 3.5');
    expect(text(`[data-worker="${MIA}"] [data-open]`)).toBe('Not known: no holiday days typed');
    expect(text('article')).toContain('The royal decree asks for it six weeks before');
    expect(text('article')).toContain('(July)');
    expect(text('[data-apart]')).toBe('Mia Example (demo): agency worker');
    press(`${year + 1} →`);
    await answered(`/leave-allowances?year=${year + 1}`, {
      enabled: false,
      year: year + 1,
      allowances: [],
      holidays: [],
      engagements: [],
      apart: [],
    });
    expect(root.querySelector('[data-off]')).not.toBeNull();
  });
});

// Reached on 1 January, so the extra day can be taken on every day of the year.
const from = `${year - 25}-01-01`;
const service = (over: object = {}) => ({
  enabled: true,
  year,
  committee: '124',
  records: [],
  engagements: [{ id: E1, workerId: LEE, startsOn: from, endsOn: null, category: 'manual' }],
  worked: [E1],
  allowances: [{ id: 'l', version: 4, workerId: LEE, halfDays: 40 }],
  ...over,
});
const confirmed = {
  id: 'r1',
  version: 2,
  workerId: LEE,
  engagementId: E1,
  seniorityFrom: from,
  leaveYears: [] as number[],
};

describe('LongServicePage', () => {
  const path = `/long-service?year=${year}`;

  it('confirms a start day, then adds the days to the leave figure once', async () => {
    await open(LongServicePage, path, service());
    expect(text('[data-what]')).toBe(
      `25 years on 1 Jan ${year}: second leave day from that day, bonus of €500 gross by the next pay day.`,
    );
    press('Confirm the start day of Lee Example (demo)');
    press('Save');
    expect(await sent('POST', '/long-service')).toMatchObject({
      workerId: LEE,
      engagementId: E1,
      seniorityFrom: from,
      leaveYears: [],
    });
    await answered(path, service({ records: [confirmed] }));
    press('Add the extra days to the leave figure of Lee Example (demo)');
    expect(await sent('POST', '/long-service/r1/leave')).toEqual({
      year,
      days: 2,
      version: 2,
      allowanceVersion: 4,
    });
    await answered(path, service({ records: [{ ...confirmed, version: 3, leaveYears: [year] }] }));
    expect(text('[data-added]')).toBe(`Added to the leave figure of ${year}.`);
  });

  it('keeps the added years when the day changes, and asks payroll without work', async () => {
    const record = { ...confirmed, leaveYears: [year] };
    await open(LongServicePage, path, service({ records: [record], worked: [] }));
    expect(text('[data-ask]')).toContain('Ask payroll about the bonus');
    expect(text('[data-what]')).not.toContain('500');
    const row = root.querySelector('[data-confirmed]');
    row?.querySelector('button')?.click();
    fixture.detectChanges();
    fill('service-from', `${year - 24}-01-01`);
    press('Save');
    expect(await sent('PUT', '/long-service/r1')).toMatchObject({ leaveYears: [year], version: 2 });
    await answered(path, service());
  });

  // On 31 December tomorrow falls in the next year, so that day has already been reached.
  const tomorrow = `${year}${shiftDays(today, 1).slice(4)}`;
  it.each([
    [tomorrow, tomorrow > today],
    [today, false],
  ])('offers the new day only from the day it is reached: %s', async (reached, early) => {
    const day = `${year - 15}${reached.slice(4)}`;
    await open(
      LongServicePage,
      path,
      service({
        engagements: [{ id: E1, workerId: LEE, startsOn: day, endsOn: null, category: 'manual' }],
        records: [{ ...confirmed, seniorityFrom: day }],
      }),
    );
    expect(text('[data-too-early]').includes('can be taken from')).toBe(early);
    const add = 'Add the extra days to the leave figure of Lee Example (demo)';
    const labels = [...root.querySelectorAll('button')].map((one) => one.ariaLabel);
    expect(labels.includes(add)).toBe(!early);
  });

  it('asks to confirm the day of who has 15 years only with an earlier contract', async () => {
    const old = { id: 'old', workerId: LEE, endsOn: `${year - 9}-12-31`, category: 'manual' };
    await open(
      LongServicePage,
      path,
      service({
        engagements: [
          { ...old, id: E1, startsOn: `${year - 8}-01-01`, endsOn: null },
          { ...old, startsOn: `${year - 20}-01-01` },
        ],
      }),
    );
    expect(text('[data-what]')).toContain('Confirm first from which day it counts.');
    expect(text('[data-what]')).not.toContain('500');
  });

  it('gives no list under another committee', async () => {
    await open(LongServicePage, path, service({ committee: '121' }));
    expect(text('[data-other-committee]')).toContain('joint committee 121');
    expect(root.querySelector('[data-what]')).toBeNull();
  });
});

describe('the lines elsewhere', () => {
  it('counts in the office year who reaches something', async () => {
    create(OfficeService, { year });
    await answered(`/long-service?year=${year}`, service());
    expect(text('[data-long-service]')).toContain(`in ${year}: 1.`);
  });

  it('names a building holiday with its six-week day and opens its year', async () => {
    create(PeopleReminders);
    for (const path of ['/sick-pay-claims/due', '/worker-requests/due'])
      http.expectOne(`/api/v1${path}`).flush({});
    await answered('/contract-dates/due', {
      contracts: [],
      service: [],
      closures: ['2027-07-12', '2027-07-20'],
    });
    await vi.waitFor(() => {
      fixture.detectChanges();
      expect(root.querySelectorAll('[data-reminder]')).toHaveLength(1);
    });
    expect(text('[data-reminder]')).toContain(
      'The building holiday starts on 12 Jul 2027. Look before 31 May 2027',
    );
    expect(root.querySelector('a')?.getAttribute('href')).toBe('/plan/closure-days?year=2027');
  });

  it('names no person on the Overview', async () => {
    create(PeopleReminders);
    for (const path of ['/sick-pay-claims/due', '/worker-requests/due'])
      http.expectOne(`/api/v1${path}`).flush({});
    await answered('/contract-dates/due', {
      contracts: [
        {
          kind: 'fixed-term',
          startsOn: today,
          endsOn: shiftDays(today, 90),
          engagedUntil: shiftDays(today, 90),
          signedOn: null,
        },
      ],
      service: [today],
    });
    await vi.waitFor(() => {
      fixture.detectChanges();
      expect(root.querySelectorAll('[data-reminder]')).toHaveLength(2);
    });
    expect(root.textContent).toContain('Temporary contracts that ask for a look: 1.');
    expect(root.textContent).toContain('Long service to look at in the coming weeks: 1.');
  });
});

describe('PlanContracts', () => {
  const shifts = [{ workerId: LEE, workerName: 'Lee Example (demo)', date: today }];
  const last = shiftDays(today, -1);
  const answer = {
    records: [
      { workerId: LEE, engagementId: E1, kind: 'fixed-term', endsOn: last, signedOn: last },
    ],
    engagements: [{ id: E1, workerId: LEE, startsOn: last, endsOn: null, firstDay: null }],
  };

  it('names who is planned after the contract, and nobody in another week', async () => {
    create(PlanContracts, { shifts });
    await answered('/contract-kinds', { enabled: true, ...answer });
    expect(text('[data-note=after-end]')).toContain('Lee Example (demo): planned on');
    fixture.componentRef.setInput('shifts', []);
    fixture.detectChanges();
    expect(root.textContent.trim()).toBe('');
  });

  it('shows nothing while the choice is off', async () => {
    create(PlanContracts, { shifts });
    await answered('/contract-kinds', { enabled: false, records: [], engagements: [] });
    expect(root.textContent.trim()).toBe('');
  });
});
