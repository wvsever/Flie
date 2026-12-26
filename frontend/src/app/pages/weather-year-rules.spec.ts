import type { AbsenceDay } from '../shared/weather-stops';
import { agreementCovers, monthsOfServiceYear, weatherYearCounts } from './weather-year-rules';

// BC6, ADR 0091 amendment of 24 December 2026; synthetic data.
const day = (date: string, more: Partial<AbsenceDay> = {}): AbsenceDay => ({
  workerId: 'w1',
  workerName: 'Robin Worker',
  date,
  worksiteId: 's1',
  siteLabel: 'Harbour Lane 12',
  employerName: null,
  otherStaff: false,
  kind: 'told-not-to-come',
  weather: 'frost',
  planned: [],
  worked: false,
  ...more,
});
const days = (count: number): AbsenceDay[] =>
  Array.from({ length: count }, (_, index) => day(`2027-01-${String(index + 1).padStart(2, '0')}`));

it('reads the service year month by month up to the month shown', () => {
  expect(monthsOfServiceYear('2027-02').map(({ from, to }) => `${from} ${to}`)).toEqual([
    '2026-10-01 2026-10-31',
    '2026-11-01 2026-11-30',
    '2026-12-01 2026-12-31',
    '2027-01-01 2027-01-31',
    '2027-02-01 2027-02-28',
  ]);
  expect(monthsOfServiceYear('2027-09')).toHaveLength(12);
  expect(monthsOfServiceYear('2027-10')).toEqual([{ from: '2027-10-01', to: '2027-10-31' }]);
});

it('compares only the service years the agreement covers', () => {
  expect(['2025-09', '2025-10', '2027-09', '2027-10'].map(agreementCovers)).toEqual([
    false,
    true,
    true,
    false,
  ]);
});

describe('weatherYearCounts', () => {
  it('says above only from the 21st day, 25 in the agreement’s six-day week', () => {
    expect(weatherYearCounts(days(20), () => false)[0]).toMatchObject({ days: 20, above: false });
    expect(weatherYearCounts(days(21), () => false)[0]).toMatchObject({ days: 21, above: true });
  });

  it('counts a day once and leaves out worked days, other staff and workers outside PC 124', () => {
    const counts = weatherYearCounts(
      [
        day('2027-01-05'),
        day('2027-01-05', { worksiteId: 's2', employerName: 'Agency (synthetic)' }),
        day('2027-01-06', { worked: true }),
        day('2027-01-05', { workerId: 'w2', otherStaff: true }),
        day('2027-01-05', { workerId: 'w3' }),
      ],
      (workerId) => workerId === 'w3',
    );
    expect(counts).toEqual([
      {
        workerId: 'w1',
        workerName: 'Robin Worker',
        employers: ['Agency (synthetic)'],
        days: 1,
        above: false,
      },
    ]);
  });
});
