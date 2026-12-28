import {
  catchUpLedger,
  restDaysOf,
  localMoment,
  shiftsOf,
  totalsNotes,
  weekNotes,
  yearlyCounts,
  type Arrangement,
  type TimeEntry,
} from './working-time';

// BC22, ADR 0044: Labour Act of 16 March 1971, arts. 11, 16, 19, 27, 35, 38ter and 38quater;
// Public Holidays Act of 4 January 1974, art. 11. Synthetic week of 4 January 2027 in Brussels.
const zone = 'Europe/Brussels';
const monday = '2027-01-04';

/** A worked shift on a local date (winter: UTC+1), from and to as HH:MM, optional break. */
function shift(date: string, from: string, to: string, pause?: [string, string]): TimeEntry[] {
  const at = (time: string, day = date): string =>
    new Date(`${day}T${time}:00+01:00`).toISOString();
  const end = to < from ? new Date(Date.parse(`${date}T00:00:00Z`) + 86_400_000) : null;
  const endDay = end === null ? date : end.toISOString().slice(0, 10);
  const entries: TimeEntry[] = [{ type: 'start', occurredAt: at(from) }];
  if (pause !== undefined) {
    entries.push({ type: 'break', occurredAt: at(pause[0]) });
    entries.push({ type: 'resume', occurredAt: at(pause[1]) });
  }
  entries.push({ type: 'stop', occurredAt: at(to, endDay) });
  return entries;
}

const noHolidays = new Map<string, string>();
const notes = (entries: TimeEntry[], before: TimeEntry[] = [], holidays = noHolidays) =>
  weekNotes({ monday, entries, before, timeZone: zone, holidays });

/** 10 hours Monday to Thursday and 6 on Friday, each with a half-hour break. */
const longWeek = [
  ...shift('2027-01-04', '07:00', '17:30', ['12:00', '12:30']),
  ...shift('2027-01-05', '07:00', '17:30', ['12:00', '12:30']),
  ...shift('2027-01-06', '07:00', '17:30', ['12:00', '12:30']),
  ...shift('2027-01-07', '07:00', '17:30', ['12:00', '12:30']),
  ...shift('2027-01-08', '07:00', '13:30', ['10:00', '10:30']),
];

describe('working-time notes', () => {
  it('reads local dates and minutes in the company time zone', () => {
    expect(localMoment(Date.parse('2027-01-04T22:30:00Z'), zone)).toEqual({
      date: '2027-01-04',
      minute: 23 * 60 + 30,
    });
  });

  it('builds sessions with their stretches of work and leaves an unstopped one open', () => {
    const shifts = shiftsOf(
      [
        ...shift('2027-01-04', '07:00', '12:00'),
        { type: 'start', occurredAt: '2027-01-05T06:00:00Z' },
      ],
      zone,
    );
    expect(shifts).toHaveLength(2);
    expect(shifts[0]?.stretches).toHaveLength(1);
    expect(shifts[1]?.end).toBeNull();
  });

  it('notes 46 hours and four days above 8 hours, but no ceiling', () => {
    const result = notes(longWeek);
    expect(result).toContainEqual({ kind: 'week-normal', ms: 46 * 3_600_000 });
    expect(result).toContainEqual({
      kind: 'day-normal',
      dates: ['2027-01-04', '2027-01-05', '2027-01-06', '2027-01-07'],
    });
    expect(result.some((n) => n.kind === 'week-ceiling' || n.kind === 'day-ceiling')).toBe(false);
    expect(result.some((n) => n.kind === 'no-break' || n.kind === 'short-rest')).toBe(false);
  });

  it('an extra Saturday of 6 hours goes above the 50-hour ceiling', () => {
    const result = notes([...longWeek, ...shift('2027-01-09', '07:00', '13:00')]);
    expect(result).toContainEqual({ kind: 'week-ceiling', ms: 52 * 3_600_000 });
    expect(result.some((n) => n.kind === 'week-normal')).toBe(false);
  });

  it('notes a day above 11 hours and more than six hours without a break', () => {
    const result = notes(shift('2027-01-05', '06:30', '18:00'));
    expect(result).toContainEqual({
      kind: 'day-ceiling',
      date: '2027-01-05',
      ms: 11.5 * 3_600_000,
    });
    expect(result).toContainEqual({ kind: 'no-break', date: '2027-01-05', ms: 11.5 * 3_600_000 });
  });

  it('notes 9 hours of rest after a shift ending at 22:00, and the night work', () => {
    const result = notes([
      ...shift('2027-01-05', '13:00', '22:00', ['17:00', '17:30']),
      ...shift('2027-01-06', '07:00', '12:00'),
    ]);
    expect(result).toContainEqual({
      kind: 'short-rest',
      date: '2027-01-06',
      restMs: 9 * 3_600_000,
    });
    expect(result).toContainEqual({ kind: 'night', dates: ['2027-01-05'] });
  });

  it('checks the rest before Monday against the week before', () => {
    const result = notes(
      shift('2027-01-04', '06:00', '12:00'),
      shift('2027-01-03', '14:00', '21:00', ['17:00', '17:30']),
    );
    expect(result).toContainEqual({
      kind: 'short-rest',
      date: '2027-01-04',
      restMs: 9 * 3_600_000,
    });
    // The Sunday before belongs to the week before: no Sunday note this week.
    expect(result.some((n) => n.kind === 'sunday')).toBe(false);
  });

  it('treats two shifts on one day as split work, not daily rest', () => {
    const result = notes([
      ...shift('2027-01-05', '07:00', '11:00'),
      ...shift('2027-01-05', '12:00', '16:00'),
    ]);
    expect(result).toEqual([]);
  });

  it('a Sunday shift gives catch-up rest within six days, a full day above four hours', () => {
    expect(notes(shift('2027-01-10', '08:00', '13:00'))).toContainEqual({
      kind: 'sunday',
      date: '2027-01-10',
      ms: 5 * 3_600_000,
      fullDay: true,
      restBy: '2027-01-16',
    });
    expect(notes(shift('2027-01-10', '08:00', '11:00'))).toContainEqual(
      expect.objectContaining({ kind: 'sunday', fullDay: false }),
    );
  });

  it('a public holiday gives catch-up rest within six weeks', () => {
    const holidays = new Map([['2027-01-06', 'Synthetic holiday']]);
    expect(notes(shift('2027-01-06', '08:00', '12:00'), [], holidays)).toContainEqual({
      kind: 'public-holiday',
      date: '2027-01-06',
      name: 'Synthetic holiday',
      ms: 4 * 3_600_000,
      restBy: '2027-02-17',
    });
  });

  it('a replaced holiday states no rest as owed (Public Holidays Act, art. 6; Fable review)', () => {
    const holidays = new Map([['2027-01-10', 'Synthetic holiday on a Sunday']]);
    const result = weekNotes({
      monday,
      entries: shift('2027-01-10', '08:00', '12:00'),
      before: [],
      timeZone: zone,
      holidays,
      replacedHolidays: new Set(['2027-01-10']),
    });
    expect(result).toContainEqual(
      expect.objectContaining({ kind: 'public-holiday', date: '2027-01-10', replaced: true }),
    );
    // The Sunday rest of the Labour Act, art. 16, stays.
    expect(result.map((n) => n.kind)).toContain('sunday');
    expect(
      totalsNotes(monday, [0, 0, 0, 0, 0, 0, 4 * 3_600_000], holidays, [], new Set(['2027-01-10'])),
    ).toContainEqual(expect.objectContaining({ kind: 'public-holiday', replaced: true }));
  });

  it('names an open session and does not count its unfinished time', () => {
    const result = notes([{ type: 'start', occurredAt: '2027-01-05T06:00:00Z' }]);
    expect(result).toEqual([{ kind: 'open-session', date: '2027-01-05' }]);
  });

  it('a shift across midnight counts on the day it started', () => {
    const result = notes(shift('2027-01-08', '18:00', '01:00', ['21:00', '21:30']));
    expect(result).toContainEqual({ kind: 'night', dates: ['2027-01-08'] });
    expect(result.some((n) => n.kind === 'sunday')).toBe(false);
  });
});

describe('working-time notes with the company arrangements', () => {
  const arrangement = (
    kind: Arrangement['kind'],
    extra: Partial<Arrangement> = {},
  ): Arrangement => ({
    id: kind,
    kind,
    workerId: null,
    startsOn: '2026-01-01',
    endsOn: null,
    weeklyMinutes: null,
    reference: null,
    ...extra,
  });
  const withArrangements = (entries: TimeEntry[], arrangements: Arrangement[]) =>
    weekNotes({ monday, entries, before: [], timeZone: zone, holidays: noHolidays, arrangements });

  it('a recorded 9-hour day notes days above 9 hours, not 8', () => {
    const nine = [arrangement('nine-hour-day')];
    const ninePerDay = [
      ...shift('2027-01-04', '07:00', '16:30', ['12:00', '12:30']),
      ...shift('2027-01-05', '07:00', '16:30', ['12:00', '12:30']),
    ];
    expect(withArrangements(ninePerDay, nine).some((n) => n.kind === 'day-normal')).toBe(false);
    expect(withArrangements(longWeek, nine)).toContainEqual({
      kind: 'day-normal',
      dates: ['2027-01-04', '2027-01-05', '2027-01-06', '2027-01-07'],
      limitMs: 9 * 3_600_000,
    });
    // Before the arrangement starts, 8 hours stays the threshold.
    expect(
      withArrangements(longWeek, [arrangement('nine-hour-day', { startsOn: '2027-01-06' })]),
    ).toContainEqual({ kind: 'day-normal', dates: ['2027-01-04', '2027-01-05'] });
  });

  it('a voluntary overtime agreement names itself on the 8-hour and 40-hour notes', () => {
    const agreement = [
      arrangement('overtime-agreement', { workerId: 'w', startsOn: '2027-01-01' }),
    ];
    const result = withArrangements(longWeek, agreement);
    expect(result).toContainEqual({
      kind: 'week-normal',
      ms: 46 * 3_600_000,
      overtimeFrom: '2027-01-01',
    });
    expect(result).toContainEqual(
      expect.objectContaining({ kind: 'day-normal', overtimeFrom: '2027-01-01' }),
    );
    // An agreement that ended before the week says nothing.
    const ended = withArrangements(longWeek, [
      arrangement('overtime-agreement', { workerId: 'w', endsOn: '2026-12-31' }),
    ]);
    expect(ended).toContainEqual({ kind: 'week-normal', ms: 46 * 3_600_000 });
  });

  it('notes a week above the company normal week but within 40 hours', () => {
    const week38 = [arrangement('normal-week', { weeklyMinutes: 38 * 60 })];
    const thirtyNine = [
      ...shift('2027-01-04', '07:00', '15:30', ['12:00', '12:30']),
      ...shift('2027-01-05', '07:00', '15:30', ['12:00', '12:30']),
      ...shift('2027-01-06', '07:00', '15:30', ['12:00', '12:30']),
      ...shift('2027-01-07', '07:00', '15:30', ['12:00', '12:30']),
      ...shift('2027-01-08', '07:00', '14:30', ['12:00', '12:30']),
    ];
    expect(withArrangements(thirtyNine, week38)).toEqual([
      { kind: 'company-week', ms: 39 * 3_600_000, normalMs: 38 * 3_600_000 },
    ]);
    expect(withArrangements(thirtyNine, [])).toEqual([]);
  });

  it('notes Saturday work, covered or not by a Saturday agreement', () => {
    const saturday = shift('2027-01-09', '07:00', '12:00');
    expect(withArrangements(saturday, [])).toEqual([
      { kind: 'saturday', date: '2027-01-09', ms: 5 * 3_600_000 },
    ]);
    expect(
      withArrangements(saturday, [
        arrangement('saturday-agreement', { workerId: 'w', startsOn: '2027-01-02' }),
      ]),
    ).toEqual([
      { kind: 'saturday', date: '2027-01-09', ms: 5 * 3_600_000, agreementFrom: '2027-01-02' },
    ]);
  });
});

describe('working-time notes from daily totals', () => {
  it('gives the limits and Sunday work from the timesheet totals alone', () => {
    const h = 3_600_000;
    const kinds = totalsNotes(monday, [10 * h, 10 * h, 10 * h, 10 * h, 6 * h, 0, 3 * h]).map(
      (n) => n.kind,
    );
    expect(kinds).toEqual(['day-normal', 'week-normal', 'sunday']);
    expect(totalsNotes(monday, [8 * h, 8 * h, 0, 0, 0, 0, 0])).toEqual([]);
    const nine = {
      id: 'n',
      kind: 'nine-hour-day' as const,
      workerId: null,
      startsOn: '2027-01-01',
      endsOn: null,
      weeklyMinutes: null,
      reference: null,
    };
    expect(totalsNotes(monday, [9 * h, 9 * h, 9 * h, 9 * h, 0, 0, 0], new Map(), [nine])).toEqual(
      [],
    );
  });
});

describe('catch-up rest ledger', () => {
  const h = 3_600_000;
  const week = (monday: string, workerId: string, dailyMs: number[]) => ({
    monday,
    rows: [{ workerId, workerName: workerId === 'w-a' ? 'Ann' : 'Bo', dailyMs }],
  });

  it('owes a day within six days for Sunday work, granted by a rest day in that window', () => {
    const weeks = [week(monday, 'w-a', [0, 0, 0, 0, 0, 0, 5 * h])];
    const open = catchUpLedger({ weeks, holidays: new Map(), restDays: [], today: '2027-01-12' });
    expect(open).toEqual([
      expect.objectContaining({
        kind: 'sunday',
        date: '2027-01-10',
        fullDay: true,
        dueBy: '2027-01-16',
        grantedOn: null,
        state: 'open',
      }),
    ]);
    const done = catchUpLedger({
      weeks,
      holidays: new Map(),
      restDays: [{ workerId: 'w-a', date: '2027-01-13' }],
      today: '2027-01-20',
    });
    expect(done[0]).toMatchObject({ grantedOn: '2027-01-13', state: 'granted' });
  });

  it('is overdue after the due day, and a rest day of another worker or too late does not count', () => {
    const result = catchUpLedger({
      weeks: [week(monday, 'w-a', [0, 0, 0, 0, 0, 0, 3 * h])],
      holidays: new Map(),
      restDays: [
        { workerId: 'w-b', date: '2027-01-12' },
        { workerId: 'w-a', date: '2027-01-17' },
        { workerId: 'w-a', date: '2027-01-10' },
      ],
      today: '2027-01-17',
    });
    expect(result[0]).toMatchObject({ fullDay: false, grantedOn: null, state: 'overdue' });
  });

  it('owes rest within six weeks for a public holiday, and each rest day counts once', () => {
    const holidays = new Map([
      ['2027-01-05', 'Synthetic holiday'],
      ['2027-01-06', 'Second holiday'],
    ]);
    const result = catchUpLedger({
      weeks: [week(monday, 'w-a', [0, 8 * h, 8 * h, 0, 0, 0, 0])],
      holidays,
      restDays: [{ workerId: 'w-a', date: '2027-02-01' }],
      today: '2027-01-20',
    });
    expect(result.map((r) => [r.date, r.dueBy, r.state, r.grantedOn])).toEqual([
      ['2027-01-06', '2027-02-17', 'open', null],
      ['2027-01-05', '2027-02-16', 'granted', '2027-02-01'],
    ]);
  });

  it('counts parts on both sides of 13:00 as a full day, and one side as half a day', () => {
    const part = (date: string, startsAt: string, endsAt: string) => ({
      workerId: 'w-a',
      date,
      startsAt,
      endsAt,
    });
    expect(
      restDaysOf([
        part('2027-01-11', '08:00', '13:00'),
        part('2027-01-12', '13:00', '16:00'),
        part('2027-01-13', '08:00', '12:00'),
        part('2027-01-13', '13:00', '16:00'),
        part('2027-01-14', '07:30', '16:00'),
      ]).map(({ date, half }) => [date, half]),
    ).toEqual([
      ['2027-01-11', true],
      ['2027-01-12', true],
      ['2027-01-13', false],
      ['2027-01-14', false],
    ]);
  });

  it('never settles a full day with half a day, and uses a half day where that is enough', () => {
    const rest = (date: string, half: boolean) => ({ workerId: 'w-a', date, half });
    const sunday = (hours: number, restDays: ReturnType<typeof rest>[]) =>
      catchUpLedger({
        weeks: [week(monday, 'w-a', [0, 0, 0, 0, 0, 0, hours * h])],
        holidays: new Map(),
        restDays,
        today: '2027-01-12',
      })[0];
    expect(sunday(5, [rest('2027-01-13', true)])).toMatchObject({
      state: 'open',
      grantedOn: null,
      halfOn: '2027-01-13',
    });
    expect(sunday(5, [rest('2027-01-13', true), rest('2027-01-14', false)])).toMatchObject({
      grantedOn: '2027-01-14',
      halfOn: null,
    });
    expect(sunday(3, [rest('2027-01-12', false), rest('2027-01-13', true)])).toMatchObject({
      grantedOn: '2027-01-13',
      halfOn: null,
    });
    expect(sunday(3, [rest('2027-01-12', false)])).toMatchObject({ grantedOn: '2027-01-12' });
  });

  it('names work recorded on the rest day beyond what the rest leaves room for', () => {
    const ledger = (sundayHours: number, half: boolean, hours: number) =>
      catchUpLedger({
        weeks: [
          week(monday, 'w-a', [0, 0, 0, 0, 0, 0, sundayHours * h]),
          week('2027-01-11', 'w-a', [0, hours * h, 0, 0, 0, 0, 0]),
        ],
        holidays: new Map(),
        restDays: [{ workerId: 'w-a', date: '2027-01-12', half }],
        today: '2027-01-20',
      })[0]?.workedMs;
    expect(ledger(5, false, 1)).toBe(h);
    expect(ledger(5, false, 0)).toBe(0);
    expect(ledger(3, true, 5)).toBe(0);
    expect(ledger(3, true, 6)).toBe(6 * h);
  });

  it('shows work on a replaced holiday as not settled and counts no rest day for it', () => {
    const result = catchUpLedger({
      weeks: [week(monday, 'w-a', [0, 8 * h, 0, 0, 0, 0, 0])],
      holidays: new Map([['2027-01-05', 'Synthetic holiday']]),
      replacedHolidays: new Set(['2027-01-05']),
      restDays: [{ workerId: 'w-a', date: '2027-01-20' }],
      today: '2027-03-01',
    });
    expect(result.map((r) => [r.kind, r.date, r.state, r.grantedOn])).toEqual([
      ['public-holiday', '2027-01-05', 'unsettled', null],
    ]);
  });
});

describe('yearly counts (royal decree no. 213, art. 7)', () => {
  const h = 3_600_000;
  const row = (workerId: string, workerName: string, dailyMs: number[]) => ({
    workerId,
    workerName,
    dailyMs,
  });
  const nine: Arrangement = {
    id: 'n',
    kind: 'nine-hour-day',
    workerId: null,
    startsOn: '2027-01-01',
    endsOn: null,
    weeklyMinutes: null,
    reference: null,
  };

  it('counts the larger of the daily and weekly excess, and days more than 1h30 over', () => {
    // 10 h Monday to Thursday, 6 h Friday: 4 x 2 = 8 h above the days, 46 - 40 = 6 h above the week.
    const weeks = [
      { monday, rows: [row('w-a', 'Ann', [10 * h, 10 * h, 10 * h, 10 * h, 6 * h, 0, 0])] },
    ];
    expect(yearlyCounts({ year: 2027, weeks, arrangements: [] })).toEqual([
      {
        workerId: 'w-a',
        workerName: 'Ann',
        saturdayMs: 0,
        extraMs: 8 * h,
        countedMs: 8 * h,
        longDays: ['2027-01-04', '2027-01-05', '2027-01-06', '2027-01-07'],
        fromEight: {
          extraMs: 8 * h,
          countedMs: 8 * h,
          longDays: ['2027-01-04', '2027-01-05', '2027-01-06', '2027-01-07'],
        },
      },
    ]);
    // 8 h Monday to Friday and 4 h Sunday: no day over, 44 - 40 = 4 h above the week.
    const flat = [
      { monday, rows: [row('w-a', 'Ann', [8 * h, 8 * h, 8 * h, 8 * h, 8 * h, 0, 4 * h])] },
    ];
    expect(yearlyCounts({ year: 2027, weeks: flat, arrangements: [] })[0]).toMatchObject({
      extraMs: 4 * h,
      longDays: [],
    });
  });

  it('counts Saturday hours against the 96 and the 180 hours, not as extra time', () => {
    const weeks = [
      { monday, rows: [row('w-a', 'Ann', [8 * h, 8 * h, 8 * h, 8 * h, 8 * h, 6 * h, 0])] },
    ];
    expect(yearlyCounts({ year: 2027, weeks, arrangements: [] })).toEqual([
      expect.objectContaining({ saturdayMs: 6 * h, extraMs: 0, countedMs: 6 * h, longDays: [] }),
    ]);
  });

  it('measures the daily excess above 9 hours where a 9-hour day is recorded', () => {
    // 10 h Monday to Thursday: 4 x 1 = 4 h above 9 h, 40 h is not above the week.
    const weeks = [
      { monday, rows: [row('w-a', 'Ann', [10 * h, 10 * h, 10 * h, 10 * h, 0, 0, 0])] },
    ];
    expect(yearlyCounts({ year: 2027, weeks, arrangements: [nine] })[0]).toMatchObject({
      extraMs: 4 * h,
      longDays: [],
      // The stricter count from 8 hours (art. 7 § 1 names art. 19 only; D-470ba215-7ab8-42d4-
      // 859a-212bd28412c4): 4 x 2 h, and 10 h is above 9h30 on each day.
      fromEight: {
        extraMs: 8 * h,
        countedMs: 8 * h,
        longDays: ['2027-01-04', '2027-01-05', '2027-01-06', '2027-01-07'],
      },
    });
    expect(yearlyCounts({ year: 2027, weeks, arrangements: [] })[0]).toMatchObject({
      extraMs: 8 * h,
      longDays: ['2027-01-04', '2027-01-05', '2027-01-06', '2027-01-07'],
    });
  });

  it('lists a worker whose time is above 8 but not 9 hours on a 9-hour day in the count from 8', () => {
    // 9 h Monday on a recorded 9-hour day: 1 h above 8 h, none above 9 h.
    const weeks = [{ monday, rows: [row('w-a', 'Ann', [9 * h, 0, 0, 0, 0, 0, 0])] }];
    expect(yearlyCounts({ year: 2027, weeks, arrangements: [nine] })).toEqual([
      expect.objectContaining({
        extraMs: 0,
        countedMs: 0,
        longDays: [],
        fromEight: { extraMs: 1 * h, countedMs: 1 * h, longDays: [] },
      }),
    ]);
  });

  it('counts a week across New Year in the year of its Thursday, its Saturday by its own date', () => {
    // Monday 28 December 2026: Thursday is 31 December, Saturday is 2 January 2027.
    const weeks = [
      {
        monday: '2026-12-28',
        rows: [row('w-a', 'Ann', [10 * h, 8 * h, 8 * h, 8 * h, 10 * h, 5 * h, 0])],
      },
    ];
    expect(yearlyCounts({ year: 2026, weeks, arrangements: [] })).toEqual([
      {
        workerId: 'w-a',
        workerName: 'Ann',
        saturdayMs: 0,
        extraMs: 4 * h,
        countedMs: 4 * h,
        longDays: ['2026-12-28'],
        fromEight: { extraMs: 4 * h, countedMs: 4 * h, longDays: ['2026-12-28'] },
      },
    ]);
    expect(yearlyCounts({ year: 2027, weeks, arrangements: [] })).toEqual([
      {
        workerId: 'w-a',
        workerName: 'Ann',
        saturdayMs: 5 * h,
        extraMs: 0,
        countedMs: 5 * h,
        longDays: ['2027-01-01'],
        fromEight: { extraMs: 0, countedMs: 5 * h, longDays: ['2027-01-01'] },
      },
    ]);
  });

  it('merges a worker across weeks, omits workers with nothing to count and sorts by counted time', () => {
    const weeks = [
      {
        monday,
        rows: [
          row('w-a', 'Ann', [9 * h, 0, 0, 0, 0, 0, 0]),
          row('w-b', 'Bo', [0, 0, 0, 0, 0, 4 * h, 0]),
          row('w-c', 'Cas', [8 * h, 8 * h, 8 * h, 8 * h, 8 * h, 0, 0]),
        ],
      },
      { monday: '2027-01-11', rows: [row('w-a', 'Ann B.', [0, 0, 0, 0, 0, 2 * h, 0])] },
    ];
    expect(
      yearlyCounts({ year: 2027, weeks, arrangements: [] }).map((c) => [
        c.workerName,
        c.extraMs / h,
        c.saturdayMs / h,
        c.countedMs / h,
      ]),
    ).toEqual([
      ['Bo', 0, 4, 4],
      ['Ann B.', 1, 2, 3],
    ]);
  });
});

// Rule check, 6 December 2026: the boundaries of each limit as the saved texts word them.
// Labour Act (`labour-act-1971`, text updated to 1 June 2026): art. 19 "niet meer belopen dan acht
// uren per dag of 40 uren per week", art. 27 § 1 "nooit meer dan elf uren ... vijftig uren",
// art. 38quater § 1 "niet zonder onderbreking ... meer dan zes uren", art. 35 § 1 "tussen 20 en 6
// uur" (Act of 18 May 2026, art. 12), art. 16 "in de loop van de zes dagen die op de bewuste zondag
// volgen", "langer dan vier uren"; Public Holidays Act (`public-holidays-act-1974`), art. 11
// "binnen de zes weken welke op de feestdag volgen"; royal decree no. 213 (`royal-decree-213-1983`),
// art. 7 § 1 "maximum één uur en dertig minuten per dag".
describe('legal boundaries (rule check of 6 December 2026)', () => {
  const h = 3_600_000;

  it('exactly 8, 11 and 6 hours reach no note; a minute more does', () => {
    const exact = notes([
      ...shift('2027-01-04', '07:00', '15:30', ['13:00', '13:30']),
      ...shift('2027-01-05', '06:00', '17:00', ['12:00', '12:00']),
      ...shift('2027-01-06', '07:00', '13:00'),
    ]);
    expect(exact.find((n) => n.kind === 'day-ceiling')).toBeUndefined();
    expect(exact).toContainEqual({ kind: 'day-normal', dates: ['2027-01-05'] });
    // A break at 12:00 splits the 11-hour day into 6 and 5 hours: neither is above six.
    expect(exact.find((n) => n.kind === 'no-break')).toBeUndefined();
    const over = notes([
      ...shift('2027-01-05', '06:00', '17:01', ['12:00', '12:00']),
      ...shift('2027-01-06', '07:00', '13:01'),
    ]);
    expect(over).toContainEqual({ kind: 'day-ceiling', date: '2027-01-05', ms: 11 * h + 60_000 });
    expect(over.filter((n) => n.kind === 'no-break').map((n) => n.date)).toEqual(['2027-01-06']);
  });

  it('night work starts at 20:00 and ends at 06:00', () => {
    const none = notes([
      ...shift('2027-01-04', '12:00', '20:00', ['16:00', '16:30']),
      ...shift('2027-01-06', '06:00', '12:00'),
    ]);
    expect(none.find((n) => n.kind === 'night')).toBeUndefined();
    const both = notes([
      ...shift('2027-01-04', '12:01', '20:01', ['16:00', '16:30']),
      ...shift('2027-01-06', '05:59', '11:59'),
    ]);
    expect(both).toContainEqual({ kind: 'night', dates: ['2027-01-04', '2027-01-06'] });
  });

  it('four hours of Sunday work owe half a day; rest counts from Monday to the sixth day', () => {
    const week = {
      monday,
      rows: [{ workerId: 'w-a', workerName: 'Ann', dailyMs: [0, 0, 0, 0, 0, 0, 4 * h] }],
    };
    const ledger = (date: string) =>
      catchUpLedger({
        weeks: [week],
        holidays: new Map(),
        restDays: [{ workerId: 'w-a', date }],
        today: '2027-01-20',
      })[0];
    expect(ledger('2027-01-16')).toMatchObject({
      fullDay: false,
      dueBy: '2027-01-16',
      state: 'granted',
    });
    expect(ledger('2027-01-17')).toMatchObject({ grantedOn: null, state: 'overdue' });
  });

  it('rest for holiday work counts up to the 42nd day after the holiday', () => {
    const week = {
      monday,
      rows: [{ workerId: 'w-a', workerName: 'Ann', dailyMs: [0, 0, 5 * h, 0, 0, 0, 0] }],
    };
    const holidays = new Map([['2027-01-06', 'Synthetic holiday']]);
    const ledger = (date: string, today: string) =>
      catchUpLedger({ weeks: [week], holidays, restDays: [{ workerId: 'w-a', date }], today })[0];
    expect(ledger('2027-02-17', '2027-02-17')).toMatchObject({
      dueBy: '2027-02-17',
      state: 'granted',
    });
    expect(ledger('2027-02-18', '2027-02-18')).toMatchObject({ grantedOn: null, state: 'overdue' });
    expect(ledger('2027-02-18', '2027-02-17')).toMatchObject({ grantedOn: null, state: 'open' });
  });

  it('a day exactly 1h30 above the limit is not a long day; a minute more is', () => {
    const counts = (ms: number) =>
      yearlyCounts({
        year: 2027,
        weeks: [
          {
            monday,
            rows: [{ workerId: 'w-a', workerName: 'Ann', dailyMs: [ms, 0, 0, 0, 0, 0, 0] }],
          },
        ],
        arrangements: [],
      })[0]?.longDays;
    expect(counts(9.5 * h)).toEqual([]);
    expect(counts(9.5 * h + 60_000)).toEqual(['2027-01-04']);
  });
});
