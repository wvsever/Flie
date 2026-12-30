import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import type { Type } from '@angular/core';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { localToday, mondayOf, shiftDays } from '../shared/today';
import type { HoursStatement } from '../shared/hours-statement';
import { settle } from '../testing/settle';
import { HoursStatementPage } from './hours-statement';
import { signedHours } from './hours-statement-paper';
import { MyHoursStatement } from './my-hours-statement';
import { NoWork } from './no-work';
import { WageDeduction } from './wage-deduction';

// BC99, BC113 and BC125 (ADRs 0242 to 0244); synthetic data.
const HOUR = 3_600_000;
const engagement = (employerId: string, endsOn: string | null = null) => ({
  employerId,
  startsOn: '2020-01-01',
  endsOn,
});
const worker = (id: string, displayName: string, ...engagements: unknown[]) => ({
  id,
  displayName,
  erased: false,
  active: true,
  engagements,
});
const EMPLOYERS = [
  { id: 'own', displayName: 'Example Builders', ownCompany: true },
  { id: 'agency', displayName: 'Example Agency', ownCompany: false, temporaryAgency: true },
];
const WORKERS = [
  worker('a', 'An Example (demo)', engagement('own')),
  worker('b', 'Bo Example (demo)', engagement('own', '2021-06-30')),
  worker('c', 'Chris Example (demo)', engagement('agency')),
];

interface Page<T> {
  readonly fixture: ComponentFixture<T>;
  readonly root: HTMLElement;
  readonly http: HttpTestingController;
  text(selector: string): string;
  type(name: string, value: string): Promise<void>;
  /** Answers every open request whose path is listed, until none is left. */
  answer(answers: Readonly<Record<string, unknown>>): Promise<string[]>;
}

async function open<T>(
  component: Type<T>,
  query: Record<string, string> = {},
  data: Record<string, unknown> = {},
): Promise<Page<T>> {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([]),
      provideHttpClient(),
      provideHttpClientTesting(),
      {
        provide: ActivatedRoute,
        useValue: { snapshot: { queryParamMap: convertToParamMap(query), data } },
      },
    ],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(component);
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  return {
    fixture,
    root,
    http,
    text: (selector) => root.querySelector(selector)?.textContent.replace(/\s+/g, ' ').trim() ?? '',
    type: async (name, value) => {
      const field = root.querySelector<HTMLInputElement>(`#field-${name}`);
      if (field === null) throw new Error(`no field ${name}`);
      field.value = value;
      field.dispatchEvent(new Event(field.tagName === 'SELECT' ? 'change' : 'input'));
      await settle(fixture);
    },
    answer: async (answers) => {
      const asked: string[] = [];
      for (;;) {
        const waiting = http.match(() => true);
        if (waiting.length === 0) return asked;
        for (const request of waiting) {
          const path = request.request.urlWithParams.replace('/api/v1', '');
          asked.push(path);
          const found = answers[path] ?? answers[path.split('?')[0] ?? ''];
          if (found === undefined) request.flush({}, { status: 404, statusText: 'Not Found' });
          else request.flush(found);
        }
        await settle(fixture);
      }
    },
  };
}

describe('statement of hours (BC125)', () => {
  const statement = (changes: Partial<HoursStatement> = {}): HoursStatement => ({
    workerId: 'a',
    workerName: 'An Example (demo)',
    today: '2026-07-02',
    from: '2026-06-01',
    to: '2026-06-28',
    yearFrom: '2026-04-01',
    employments: [{ startsOn: '2020-01-01', endsOn: null, partTime: false }],
    approved: [44, 44, 36, 36].map((hours, week) => ({
      monday: shiftDays('2026-06-01', 7 * week),
      dailyMs: [8, 8, 8, 8, hours - 32, 0, 0].map((one) => one * HOUR),
    })),
    waiting: [],
    off: [],
    normalWeeks: [],
    workRules: [],
    ...changes,
  });
  const base = {
    '/company-choices': { hoursStatement: true },
    '/workers': { workers: WORKERS },
    '/employers': { employers: EMPLOYERS },
  };
  const show = async (page: Page<HoursStatementPage>): Promise<void> => {
    page.root.querySelector('form')?.dispatchEvent(new Event('submit'));
    await settle(page.fixture);
  };

  it('prints a page for every own worker of the period', async () => {
    const page = await open(HoursStatementPage);
    await page.answer(base);
    await page.type('statement-from', '2026-06-01');
    await page.type('statement-to', '2026-06-28');
    await show(page);
    // Bo left in 2021 and Chris is with an agency: neither is asked for.
    expect(
      await page.answer({ '/payroll/hours-statement': { enabled: true, statement: statement() } }),
    ).toEqual(['/payroll/hours-statement?workerId=a&from=2026-06-01&to=2026-06-28']);
    const balance = page.text('[data-balance]');
    expect(balance).toContain('At the start of the period: 0:00');
    expect(balance).toContain('At the end of the period: 0:00');
    expect(balance).toContain('Highest at the end of a week: +8:00, on 14 Jun 2026');
    expect(page.root.querySelectorAll('[data-day]')).toHaveLength(20);
    expect(page.text('[data-total]')).toContain('160:00160:00');
  });

  it('names the week that waits, and gives no balance', async () => {
    const page = await open(HoursStatementPage, {}, { own: true });
    await page.answer({ '/me/hours-statement': { enabled: true, statement: null } });
    expect(page.root.querySelector('#field-statement-worker')).toBeNull();
    await page.type('statement-from', '2026-06-01');
    await page.type('statement-to', '2026-06-28');
    await show(page);
    await page.answer({
      '/me/hours-statement': { enabled: true, statement: statement({ waiting: ['2026-06-22'] }) },
    });
    expect(page.text('[data-no-balance]')).toContain('Hours still wait for approval');
    expect(page.root.querySelector('[data-balance]')).toBeNull();
    expect(page.text('[data-day="2026-06-22"]')).toContain('–');
  });

  it('asks for a shorter period without asking the server', async () => {
    const page = await open(HoursStatementPage);
    await page.answer(base);
    await page.type('statement-from', '2026-06-01');
    await page.type('statement-to', '2026-07-06');
    await show(page);
    expect(page.text('[role="alert"]')).toContain('at most 35 days');
    await page.type('statement-to', '2026-05-31');
    await show(page);
    expect(page.text('[role="alert"]')).toContain('Choose a first day');
    page.http.verify();
  });

  it('says that the company does not make them, and hides the card on Today', async () => {
    const page = await open(HoursStatementPage);
    await page.answer({ ...base, '/company-choices': { hoursStatement: false } });
    expect(page.text('[data-off]')).toContain('Open the company choices');
    TestBed.resetTestingModule();
    const card = await open(MyHoursStatement);
    await card.answer({ '/me/hours-statement': { enabled: false, statement: null } });
    expect(card.root.textContent.trim()).toBe('');
    TestBed.resetTestingModule();
    const shown = await open(MyHoursStatement);
    await shown.answer({ '/me/hours-statement': { enabled: true, statement: null } });
    expect(shown.root.querySelector('a')?.getAttribute('href')).toBe('/my-hours');
  });

  it('writes hours with their sign', () => {
    expect([90, 0, -30].map((minutes) => signedHours(minutes * 60_000))).toEqual([
      '+1:30',
      '0:00',
      '−0:30',
    ]);
  });
});

describe('taking something off a wage (BC99)', () => {
  const base = { '/workers': { workers: WORKERS }, '/employers': { employers: EMPLOYERS } };
  const amounts = (page: Page<WageDeduction>): string[] =>
    [...page.root.querySelectorAll('[data-payments] tbody td:last-child')].map((cell) =>
      cell.textContent.trim(),
    );

  it('spreads agreed damage over payments and prints an agreement', async () => {
    const page = await open(WageDeduction, { damage: 'd1' });
    await page.answer({
      ...base,
      '/damage-files': {
        records: [
          { id: 'd1', happenedOn: '2027-03-01', description: 'Demo gate', estimatedCents: 45_000 },
        ],
      },
    });
    expect(page.text('[data-refusal]')).toContain('First judge how it happened');
    expect(page.root.querySelector('.print-sheet')).toBeNull();
    await page.type('deduction-worker', 'a');
    await page.type('deduction-net', '1000');
    await page.type('deduction-cause', 'serious');
    expect(amounts(page)).toEqual(['€200.00', '€200.00', '€50.00']);
    expect(page.text('.print-sheet')).toContain('Agreement about damage');
    expect(page.text('.print-sheet')).toContain('Demo gate');
    expect(page.text('.print-sheet')).toContain('An Example (demo)');
    await page.type('deduction-sum', '200');
    expect(page.text('[data-plan]')).toContain('fits in one payment');
    await page.type('deduction-sum', '200,01');
    expect(page.text('[data-plan]')).toContain('takes 2 payments');
    await page.type('deduction-agreed', '2027-02-27');
    expect(page.text('[data-refusal]')).toContain('It must come after the facts');
    expect(page.root.querySelector('.print-sheet')).toBeNull();
  });

  it('shows no limit when the worker left of their own accord', async () => {
    const page = await open(WageDeduction, { reason: 'damage', worker: 'b' });
    await page.answer(base);
    expect(page.text('[data-last-day]')).toContain('2021');
    await page.type('deduction-net', '1000');
    await page.type('deduction-sum', '450');
    await page.type('deduction-cause', 'habitual');
    page.root.querySelector<HTMLInputElement>('input[type="checkbox"]')?.click();
    await settle(page.fixture);
    expect(page.text('[data-no-limit]')).toContain('left of their own accord before settling');
    expect(page.root.querySelector('[data-plan]')).toBeNull();
  });

  it('plans nothing for a tool lost by accident', async () => {
    const page = await open(WageDeduction, { item: 'i1' });
    await page.answer({
      ...base,
      '/worker-items': {
        records: [{ id: 'i1', workerId: 'a', name: 'Demo drill', identifier: 'D-1', quantity: 1 }],
      },
    });
    expect(page.root.querySelector<HTMLTextAreaElement>('#field-deduction-about')?.value).toBe(
      'Demo drill, D-1',
    );
    await page.type('deduction-net', '1000');
    await page.type('deduction-sum', '150');
    await page.type('deduction-cause', 'accident');
    expect(page.text('[data-refusal]')).toContain('by accident, without a fault (arts. 18 and 19)');
    expect(page.root.querySelector('.print-sheet')).toBeNull();
  });

  it('holds a fine to one fifth of the day, and asks payroll about a traffic fine', async () => {
    const page = await open(WageDeduction, { reason: 'fine', worker: 'a' });
    await page.answer(base);
    await page.type('deduction-net', '1000');
    await page.type('deduction-sum', '30');
    await page.type('deduction-day-wage', '140');
    expect(page.text('[data-day-limit]')).toContain('€28.00');
    expect(page.text('[data-refusal]')).toContain('above that limit');
    await page.type('deduction-sum', '28');
    expect(page.text('.print-sheet')).toContain('Note for the payroll office');
    await page.type('deduction-reason', 'traffic');
    expect(page.root.querySelector('#field-deduction-sum')).toBeNull();
    expect(page.root.querySelector('[data-plan]')).toBeNull();
    expect(page.text('.print-sheet')).toContain('Question for the payroll office');
  });

  it('says when an amount cannot be read', async () => {
    const page = await open(WageDeduction);
    await page.answer(base);
    await page.type('deduction-sum', 'a lot');
    expect(page.root.querySelector('[data-unreadable]')).not.toBeNull();
  });
});

describe('a crew that cannot work (BC113)', () => {
  const DAY = '2027-03-02';
  const shift = (workerId: string, workerName: string, worksiteId = 's1') => ({
    id: workerId,
    workerId,
    workerName,
    worksiteId,
    date: DAY,
  });
  const base = {
    '/workers': { workers: WORKERS },
    '/employers': { employers: EMPLOYERS },
    '/worksites': {
      worksites: [{ id: 's1', label: 'Demo site', address: 'Demo street 1', state: 'active' }],
    },
    '/plan': { shifts: [], absences: [] },
    [`/plan?from=${DAY}&to=${DAY}`]: {
      shifts: [shift('a', 'An Example (demo)'), shift('c', 'Chris Example (demo)')],
    },
    '/calendar': { entries: [] },
  };

  it('shows the seven days and the notices of a breakdown', async () => {
    const page = await open(NoWork);
    await page.answer(base);
    await page.type('no-work-day', DAY);
    await page.type('no-work-site', 's1');
    await page.answer(base);
    expect(page.text('[data-last-paid]')).toContain('8 Mar 2027');
    expect(page.text('[data-notice]')).toContain('3 Mar 2027');
    expect(page.text('[data-notice]')).toContain('9 Mar 2027 at the earliest');
    expect(page.text('[data-council]')).toContain('6 Mar 2027');
    expect(page.text('[data-names]')).toContain('8 Mar 2027');
    expect(page.text('[data-suspension]')).toContain('9 Mar 2027');
    expect(page.text('[data-own]')).toBe('An Example (demo)');
    expect(page.text('[data-others]')).toBe('Chris Example (demo) (Example Agency)');
  });

  it('shows no seven days for a strike, and sends the weather to its own page', async () => {
    const page = await open(NoWork);
    await page.answer(base);
    await page.type('no-work-cause', 'strike');
    expect(page.root.querySelector('[data-last-paid]')).toBeNull();
    expect(page.root.querySelectorAll('[data-report] li')).toHaveLength(6);
    await page.type('no-work-cause', 'weather');
    expect(page.root.querySelector('.print-sheet')).toBeNull();
    expect(page.root.querySelector('[data-weather] a')?.getAttribute('href')).toBe(
      '/payroll/weather-stops',
    );
  });

  it('names first who is still owed a full day of rest', async () => {
    const today = localToday('Europe/Brussels');
    const sunday = shiftDays(mondayOf(today), -8);
    const page = await open(NoWork);
    const monday = shiftDays(sunday, -6);
    await page.answer({
      ...base,
      [`/plan?from=${today}&to=${today}`]: {
        shifts: ['a', 'd'].map((id) => ({
          ...shift(id, id === 'a' ? 'An Example (demo)' : 'Dana Example (demo)'),
          date: today,
        })),
      },
      '/workers': { workers: [...WORKERS, worker('d', 'Dana Example (demo)', engagement('own'))] },
      [`/timesheets?week=${monday}`]: {
        week: monday,
        timesheets: [
          {
            workerId: 'd',
            workerName: 'Dana Example (demo)',
            status: 'approved',
            dailyMs: [0, 0, 0, 0, 0, 0, 6 * HOUR],
            entries: [
              { type: 'start', occurredAt: `${sunday}T07:00:00.000Z` },
              { type: 'stop', occurredAt: `${sunday}T13:00:00.000Z` },
            ],
          },
        ],
      },
      '/timesheets': { timesheets: [] },
    });
    await page.type('no-work-site', 's1');
    expect(page.root.querySelector('[data-own] li')?.textContent).toContain('Dana Example (demo)');
    expect(page.text('[data-rest]')).toContain('First give the catch-up rest still owed');
  });
});
