import type { AbsenceRequest } from './absences';
import type { DayOff } from './calendar';
import {
  continuityNote,
  longestHolidayRow,
  namedDaysOfRequest,
  notHolidayDays,
  readingRanges,
  yearEndNear,
} from './holiday-days';
import { shiftDays } from './today';

// ADR 0024, amendment "days that are not holiday days". Invented names and dates.

const entry = (
  kind: DayOff['kind'],
  name: string,
  startsOn: string,
  endsOn = startsOn,
): DayOff => ({ id: `${kind}-${startsOn}`, kind, name, startsOn, endsOn });

/** Consecutive dates from `from`, `n` of them. */
const run = (from: string, n: number): string[] =>
  Array.from({ length: n }, (_, i) => shiftDays(from, i));

const holiday = (
  workerId: string,
  dates: readonly string[],
  overrides: Partial<AbsenceRequest> = {},
): AbsenceRequest => ({
  id: `${workerId}-${dates[0] ?? ''}`,
  workerId,
  workerName: workerId,
  category: 'holiday',
  firstDate: dates[0] ?? '',
  lastDate: dates.at(-1) ?? '',
  minutes: dates.length * 1440,
  days: dates.map((date) => ({ date, startsAt: '00:00', endsAt: '24:00', minutes: 1440 })),
  state: 'approved',
  decisionReason: null,
  version: 2,
  ...overrides,
});

describe('days that are not holiday days', () => {
  const calendar = [
    entry('public-holiday', 'Example holiday', '2027-05-06'),
    entry('rest-day', 'Example rest day', '2027-05-07'),
    entry('building-holiday', 'Example closure', '2027-07-05', '2027-07-16'),
    entry('rest-day', 'Rest inside the closure', '2027-07-09'),
    entry('public-holiday', 'Holiday on a rest day', '2027-07-09'),
  ];

  it('names public holidays and collective rest days, never the building holiday', () => {
    expect(notHolidayDays(run('2027-05-03', 5), calendar)).toEqual([
      { date: '2027-05-06', kind: 'public-holiday', name: 'Example holiday' },
      { date: '2027-05-07', kind: 'rest-day', name: 'Example rest day' },
    ]);
    expect(notHolidayDays(run('2027-07-05', 4), calendar)).toEqual([]);
    // A public holiday is named before a rest day on the same date.
    expect(notHolidayDays(['2027-07-09'], calendar)).toEqual([
      { date: '2027-07-09', kind: 'public-holiday', name: 'Holiday on a rest day' },
    ]);
  });

  it('names days only inside a holiday request', () => {
    const request = holiday('w1', run('2027-05-03', 5));
    expect(namedDaysOfRequest(request, calendar)).toHaveLength(2);
    expect(namedDaysOfRequest({ ...request, category: 'training' }, calendar)).toEqual([]);
  });
});

describe('holiday in a row', () => {
  const year = (dates: readonly string[], daysOff: readonly DayOff[] = []): number =>
    longestHolidayRow(new Set(dates), daysOff, '2027-01-01', '2027-12-31');

  it('counts the weekends around a holiday from Monday to Friday, but not a row without holiday', () => {
    expect(year(run('2027-05-03', 5))).toBe(9);
    expect(year(run('2027-05-03', 4))).toBe(6);
    expect(year([])).toBe(0);
  });

  it('is not broken by company days off between two holiday periods', () => {
    const daysOff = [entry('public-holiday', 'Example holiday', '2027-05-07')];
    // Monday to Thursday, the public holiday on Friday, then Monday to Friday of the next week.
    expect(year([...run('2027-05-03', 4), ...run('2027-05-10', 5)], daysOff)).toBe(16);
    // Without the public holiday the Friday is a working day and breaks the row.
    expect(year([...run('2027-05-03', 4), ...run('2027-05-10', 5)])).toBe(9);
  });

  it('counts a building holiday as holiday, and stays within the dates it is given', () => {
    const closure = [entry('building-holiday', 'Example closure', '2027-07-05', '2027-07-16')];
    expect(year([], closure)).toBe(16);
    expect(longestHolidayRow(new Set(), closure, '2027-07-10', '2027-07-31')).toBe(9);
  });
});

describe('the continuity note', () => {
  const workers = [
    { id: 'a', displayName: 'Ana Example' },
    { id: 'b', displayName: 'Bo Example' },
    { id: 'c', displayName: 'Cas Example' },
  ];

  it('names who Flie sees no week, and no two weeks between May and October, for', () => {
    const holidays = [
      holiday('a', [...run('2027-07-05', 5), ...run('2027-07-12', 5)]),
      holiday('b', run('2027-03-01', 5)),
      // A pending request and part days do not count.
      holiday('c', run('2027-07-05', 10), { state: 'pending' }),
      holiday('c', ['2027-08-02'], {
        days: [{ date: '2027-08-02', startsAt: '08:00', endsAt: '12:00', minutes: 240 }],
      }),
    ];
    expect(continuityNote(2027, workers, holidays, [])).toEqual({
      noWeek: ['Cas Example'],
      noSummer: ['Bo Example', 'Cas Example'],
    });
  });

  it('counts a building holiday for everyone', () => {
    const closure = [entry('building-holiday', 'Example closure', '2027-07-05', '2027-07-16')];
    expect(continuityNote(2027, workers, [], closure)).toEqual({ noWeek: [], noSummer: [] });
  });
});

describe('small helpers', () => {
  it('recalls the year end from 1 October', () => {
    expect(yearEndNear('2027-09-30')).toBe(false);
    expect(yearEndNear('2027-10-01')).toBe(true);
    expect(yearEndNear('2027-12-31')).toBe(true);
  });

  it('splits a long calendar read into reads the route accepts', () => {
    expect(readingRanges('2027-01-01', '2027-12-31')).toEqual([
      { from: '2027-01-01', to: '2027-12-31' },
    ]);
    expect(readingRanges('2027-01-01', '2028-03-05')).toEqual([
      { from: '2027-01-01', to: '2028-02-05' },
      { from: '2028-02-06', to: '2028-03-05' },
    ]);
  });
});
