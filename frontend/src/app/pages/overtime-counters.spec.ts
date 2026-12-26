import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { shiftDays } from '../shared/today';
import { overDays, recoveryYearOf, type Arrangement } from '../shared/working-time';
import { OvertimeCounters, type YearRead } from './overtime-counters';

// BC22, ADR 0168: voluntary overtime beside 360 hours and the PC 124 recovery year; synthetic.
const H = 3_600_000;
const MONDAY = '2026-11-02';
const arrangement = (fields: Partial<Arrangement>): Arrangement => ({
  id: 'a',
  kind: 'overtime-agreement',
  workerId: 'w-ann',
  startsOn: '2026-07-01',
  endsOn: null,
  weeklyMinutes: null,
  reference: null,
  ...fields,
});
const hoursOver = (days: ReturnType<typeof overDays>): [string, number][] =>
  days.map(({ date, ms }) => [date, ms / H]);

describe('overDays', () => {
  it('counts no hour twice and puts each on its date', () => {
    // Ten hours on Monday (2 above the day), then 8 a day: Saturday passes 40.
    const days = overDays(MONDAY, [10 * H, 8 * H, 8 * H, 8 * H, 8 * H, 5 * H, 0], []);
    expect(hoursOver(days)).toEqual([
      ['2026-11-02', 2],
      ['2026-11-07', 5],
    ]);
  });

  it('sums to the larger of the excess of the days and of the week', () => {
    let seed = 7;
    const next = (): number => (seed = (seed * 48_271) % 2_147_483_647) / 2_147_483_647;
    for (let i = 0; i < 500; i += 1) {
      const week = Array.from({ length: 7 }, () => Math.floor(next() * 12) * H);
      const total = week.reduce((sum, ms) => sum + ms, 0);
      const perDay = week.reduce((sum, ms) => sum + Math.max(0, ms - 8 * H), 0);
      const sum = overDays(MONDAY, week, []).reduce((all, day) => all + day.ms, 0);
      expect(sum).toBe(Math.max(perDay, total - 40 * H, 0));
    }
  });

  it('starts from 9 hours on a recorded 9-hour day, and from a shorter week when asked', () => {
    const nine = arrangement({ kind: 'nine-hour-day', workerId: null });
    expect(overDays(MONDAY, [9 * H, 9 * H, 9 * H, 9 * H, 0, 0, 0], [nine])).toEqual([]);
    const week = arrangement({ kind: 'normal-week', workerId: null, weeklyMinutes: 38 * 60 });
    const daily = [8 * H, 8 * H, 8 * H, 8 * H, 8 * H, 0, 0];
    expect(overDays(MONDAY, daily, [week])).toEqual([]);
    expect(hoursOver(overDays(MONDAY, daily, [week], true))).toEqual([['2026-11-06', 2]]);
  });
});

describe('recoveryYearOf', () => {
  it('runs from 1 April, or from 1 July for some installers', () => {
    expect(recoveryYearOf('2027-03-31', false)).toEqual({
      from: '2026-04-01',
      to: '2027-03-31',
      remindFrom: '2027-01-01',
      lateUntil: '2027-06-30',
    });
    expect(recoveryYearOf('2027-04-01', false).from).toBe('2027-04-01');
    expect(recoveryYearOf('2027-06-30', true)).toEqual({
      from: '2026-07-01',
      to: '2027-06-30',
      remindFrom: '2027-04-01',
      lateUntil: '2027-09-30',
    });
  });
});

describe('OvertimeCounters', () => {
  let fixture: ComponentFixture<OvertimeCounters>;
  let http: HttpTestingController;
  let root: HTMLElement;
  const asked: string[] = [];

  /** Renders for a day; `busy` gives the rows of a week by its Monday. */
  async function render(
    read: YearRead,
    today: string,
    options: {
      july?: boolean;
      busy?: Record<string, { workerId: string; workerName: string; dailyMs: number[] }[]>;
      absences?: object[];
      categories?: object;
    } = {},
  ): Promise<void> {
    asked.length = 0;
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(OvertimeCounters);
    fixture.componentRef.setInput('read', read);
    fixture.componentRef.setInput('today', today);
    fixture.componentRef.setInput('categories', options.categories ?? null);
    fixture.detectChanges();
    await settle(fixture);
    http
      .expectOne('/api/v1/company-choices')
      .flush({ recoveryYearJuly: options.july ?? false, changes: {}, version: 0 });
    for (;;) {
      await settle(fixture);
      const pending = http.match((r) => /\/(timesheets|plan)\?/.test(r.url));
      if (pending.length === 0) break;
      for (const { request, flush } of pending.map((p) => ({
        request: p.request,
        flush: p.flush.bind(p),
      }))) {
        asked.push(request.url);
        const query = new URL(request.url, 'https://flie.example.invalid').searchParams;
        const from = query.get('from') ?? '';
        const to = query.get('to') ?? '';
        flush(
          query.has('week')
            ? { timesheets: options.busy?.[query.get('week') ?? ''] ?? [] }
            : {
                absences: (options.absences ?? []).filter((a) => {
                  const { date } = a as { date: string };
                  return date >= from && date <= to;
                }),
              },
        );
      }
    }
    root = fixture.nativeElement as HTMLElement;
  }

  const row = (name: string, id: string): string =>
    (root.querySelector(`li[data-${name}-worker="${id}"]`)?.textContent ?? '').replace(/\s+/g, ' ');

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  const ann = (dailyMs: number[]): { workerId: string; workerName: string; dailyMs: number[] } => ({
    workerId: 'w-ann',
    workerName: 'Ann (demo)',
    dailyMs,
  });
  const long = [10 * H, 10 * H, 10 * H, 10 * H, 10 * H, 0, 0];
  /** Every Monday of 2026, up to a day. */
  const weeksTo = (day: string, dailyMs: number[]): YearRead['weeks'] => {
    const weeks = [];
    for (let monday = '2025-12-29'; monday <= day; monday = shiftDays(monday, 7))
      weeks.push({ monday, rows: [ann(dailyMs)] });
    return weeks;
  };

  it('counts only the dates an agreement ran, and says check above 360', async () => {
    const weeks = weeksTo('2026-12-24', long);
    const read = { year: 2026, weeks, arrangements: [arrangement({ startsOn: '2026-11-04' })] };
    await render(read, '2026-12-24');
    // From Wednesday 4 November: 6 hours that week, then 10 a week for six weeks, and 8 by the 24th.
    expect(row('voluntary', 'w-ann')).toContain('agreement ran: 74:00');
    expect(root.querySelector('[data-check]')).toBeNull();
    expect(row('voluntary', 'w-ann')).not.toContain('started before 1 June 2026');
    // The page had read every week of this year already.
    expect(asked.filter((url) => url.includes('timesheets'))).toEqual([]);
    fixture.destroy();
    TestBed.resetTestingModule();

    const older = { ...read, arrangements: [arrangement({ startsOn: '2026-01-01' })] };
    await render(older, '2026-12-24');
    expect(root.querySelector('[data-check]')?.textContent).toContain('Above 360 on this count.');
    expect(row('voluntary', 'w-ann')).toContain('started before 1 June 2026');
  });

  it('names no hours as voluntary without an agreement', async () => {
    const weeks = weeksTo('2026-12-24', long);
    await render({ year: 2026, weeks, arrangements: [] }, '2026-12-24');
    expect(root.querySelector('li[data-voluntary-worker]')).toBeNull();
    expect(root.querySelector('[data-without]')?.textContent).toContain('this year: 1.');
    expect(root.textContent).not.toMatch(/exceeded/i);
  });

  it('says when the agreements could not be read, instead of none', async () => {
    const weeks = weeksTo('2026-12-24', long);
    await render({ year: 2026, weeks, arrangements: null }, '2026-12-24');
    expect(root.textContent).toContain('The recorded agreements could not be read');
    expect(root.querySelector('[data-without]')).toBeNull();
    expect(row('recovery', 'w-ann')).not.toContain('of which');
  });

  it('shows the recovery year and its rest days side by side, and reads what is missing', async () => {
    const rest = (date: string, fields: object = { catchUpRest: true }): object => ({
      workerId: 'w-ann',
      workerName: 'Ann (demo)',
      date,
      category: null,
      ...fields,
    });
    await render(
      { year: 2027, weeks: [{ monday: '2027-01-04', rows: [] }], arrangements: [] },
      '2027-01-05',
      {
        busy: { [MONDAY]: [ann(long)] },
        absences: [
          rest('2026-11-20'),
          // One day in two parts is one day.
          rest('2027-01-05', { category: 'compensatory-rest' }),
          rest('2027-01-05'),
          rest('2027-02-01'),
          rest('2026-12-28', { category: 'compensatory-rest', constructionCatchUp: true }),
          rest('2026-12-29', { category: 'holiday' }),
        ],
      },
    );
    const line = row('recovery', 'w-ann');
    expect(line).toContain('Hours above the limits: 10:00, of which 0:00');
    expect(line).toContain('Catch-up rest days: 2 given, 1 planned');
    expect(line).toContain('Construction catch-up rest, apart: 1 days');
    expect(root.textContent).toContain('Flie does not subtract the two.');
    // January to March is when Flie reminds; the period has not ended.
    expect(root.querySelector('[data-due]')?.textContent).toContain('limits: 1.');
    expect(root.querySelector('[data-late]')).toBeNull();
    // It read from the week of 1 April 2026, and not the week the page had.
    expect(asked).toContain('/api/v1/timesheets?week=2026-03-30');
    expect(asked).not.toContain('/api/v1/timesheets?week=2027-01-04');
  });

  it('leaves out other staff, and reminds of the 143 hours and the late term', async () => {
    const categories = {
      engagements: [
        { workerId: 'w-ann', startsOn: '2020-01-01', endsOn: null, workerCategory: 'manual' },
        { workerId: 'w-bo', startsOn: '2020-01-01', endsOn: null, workerCategory: 'other' },
      ],
      manualCommittee: [{ committee: '124', startsOn: '2020-01-01' }],
    };
    const weeks = weeksTo('2026-12-31', long).map(({ monday, rows }) => ({
      monday,
      rows: [...rows, { workerId: 'w-bo', workerName: 'Bo (demo)', dailyMs: long }],
    }));
    await render({ year: 2026, weeks, arrangements: [] }, '2027-08-02', {
      july: true,
      categories,
    });
    expect(row('recovery', 'w-ann')).toContain('143 hours above the average');
    expect(row('recovery', 'w-ann')).not.toContain('If this worker is under PC 124');
    expect(root.querySelector('li[data-recovery-worker="w-bo"]')).toBeNull();
    expect(root.querySelector('[data-late]')).not.toBeNull();
    expect(root.querySelector('[data-due]')).toBeNull();
  });
});
