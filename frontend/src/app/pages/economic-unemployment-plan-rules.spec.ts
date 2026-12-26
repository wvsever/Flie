import { shiftDays } from '../shared/today';
import {
  economicPeriods,
  monthlyChecklist,
  serviceYearBand,
  serviceYearCounts,
  serviceYearOf,
} from './economic-unemployment-plan-rules';
import type { DaysOff } from './economic-unemployment-rules';

// BC42 Part B, ADR 0064 amendment of 16 December 2026. Synthetic dates only.
const NONE: DaysOff = new Map();

/** The Monday-to-Friday dates from `from` to `to`, both included. */
function weekdays(from: string, to: string, only: readonly number[] = [1, 2, 3, 4, 5]): string[] {
  const dates: string[] = [];
  for (let day = from; day <= to; day = shiftDays(day, 1))
    if (only.includes(new Date(`${day}T00:00:00Z`).getUTCDay())) dates.push(day);
  return dates;
}

describe('economic periods per worker', () => {
  it('counts four full weeks from Monday 11 January 2027 within the limit', () => {
    const [period] = economicPeriods(weekdays('2027-01-11', '2027-02-05'), NONE);
    expect(period).toMatchObject({
      kind: 'full',
      weeks: 4,
      days: 26,
      lastAllowed: '2027-02-07',
      overFrom: null,
      nextPeriodFrom: null,
    });
  });

  it('shows a fifth week in a row above the four-week limit and when a new period may start', () => {
    const periods = economicPeriods(weekdays('2027-01-11', '2027-02-12'), NONE);
    expect(periods).toHaveLength(1);
    expect(periods[0]).toMatchObject({
      kind: 'full',
      weeks: 5,
      overFrom: '2027-02-08',
      nextPeriodFrom: '2027-02-20',
    });
  });

  it('keeps a full suspension full across a public holiday that is not marked', () => {
    const dates = weekdays('2026-12-21', '2027-01-08').filter(
      (d) => d !== '2026-12-25' && d !== '2027-01-01',
    );
    const daysOff: DaysOff = new Map([
      ['2026-12-25', 'Christmas'],
      ['2027-01-01', 'New Year'],
    ]);
    expect(economicPeriods(dates, daysOff)[0]?.kind).toBe('full');
    expect(economicPeriods(dates, NONE)[0]?.kind).not.toBe('full');
  });

  it('starts a new period only after a full week without an economic day', () => {
    const apart = [
      ...weekdays('2027-01-11', '2027-01-15'),
      ...weekdays('2027-01-25', '2027-01-29'),
    ];
    expect(economicPeriods(apart, NONE)).toHaveLength(2);
    const close = [...weekdays('2027-01-11', '2027-01-15'), '2027-01-21'];
    expect(economicPeriods(close, NONE)).toHaveLength(1);
  });

  it('classes one day a week as light partial work with no maximum', () => {
    const [period] = economicPeriods(weekdays('2027-01-11', '2027-03-12', [1]), NONE);
    expect(period).toMatchObject({ kind: 'light', lastAllowed: null, overFrom: null });
  });

  it('shows heavy partial work above three months', () => {
    const dates = weekdays('2027-01-11', '2027-05-07', [1, 2, 3]);
    const [period] = economicPeriods(dates, NONE);
    expect(period).toMatchObject({
      kind: 'heavy',
      lastAllowed: '2027-04-10',
      overFrom: '2027-04-11',
    });
    expect(period?.nextPeriodFrom).toBe('2027-05-13');
  });

  it('answers nothing for no days', () => {
    expect(economicPeriods([], NONE)).toEqual([]);
  });
});

describe('service-year count', () => {
  it('runs from 1 October to 30 September', () => {
    expect(serviceYearOf('2026-09-30')).toEqual({ from: '2025-10-01', to: '2026-09-30' });
    expect(serviceYearOf('2026-10-01')).toEqual({ from: '2026-10-01', to: '2027-09-30' });
  });

  it('bands five-day-week days against 24, 36, 45 and 60 in a six-day week', () => {
    expect([20, 21, 29, 30, 37, 38, 50, 51].map(serviceYearBand)).toEqual([
      'within',
      'above-24',
      'above-24',
      'from-36',
      'from-36',
      'from-45',
      'from-45',
      'above-60',
    ]);
  });

  it('counts each day once per service year', () => {
    expect(serviceYearCounts(['2026-09-30', '2026-10-01', '2026-10-01', '2026-10-02'])).toEqual([
      { from: '2025-10-01', to: '2026-09-30', days: 1, band: 'within' },
      { from: '2026-10-01', to: '2027-09-30', days: 2, band: 'within' },
    ]);
  });
});

describe('RVA monthly checklist', () => {
  const sites = [
    { id: 's1', label: 'Harbour', address: 'Quay 1, 1000 Brussels' },
    { id: 's2', label: 'Yard', address: 'Yard 2, 2000 Antwerp' },
  ];
  const assignments = [
    { worksiteId: 's1', startsOn: '2027-01-01', endsOn: '2027-01-31' },
    { worksiteId: 's2', startsOn: '2027-02-01', endsOn: null },
  ];

  it('fills the first day, the site address and the typed RVA number per month', () => {
    const lines = monthlyChecklist(
      'w1',
      ['2027-01-12', '2027-01-11', '2027-02-01'],
      NONE,
      assignments,
      sites,
      [{ firstDay: '2027-01-11', lastDay: '2027-01-31', workerIds: ['w1'], rvaNumber: 'RVA-1' }],
    );
    expect(lines.map((l) => [l.firstDay, l.addresses, l.rvaNumber])).toEqual([
      ['2027-01-11', [{ site: 'Harbour', address: 'Quay 1, 1000 Brussels' }], 'RVA-1'],
      ['2027-02-01', [{ site: 'Yard', address: 'Yard 2, 2000 Antwerp' }], null],
    ]);
  });

  it('does not take another worker’s notice', () => {
    const [line] = monthlyChecklist('w1', ['2027-01-11'], NONE, assignments, sites, [
      { firstDay: '2027-01-11', lastDay: '2027-01-31', workerIds: ['w2'], rvaNumber: 'RVA-2' },
    ]);
    expect(line?.rvaNumber).toBeNull();
  });
});
