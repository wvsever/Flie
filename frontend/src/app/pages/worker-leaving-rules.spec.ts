import { mondayOf } from '../shared/today';
import { holidaysAfter, leavingDates, weeksBefore } from './worker-leaving-rules';

// BC53, ADR 0095.
describe('leavingDates', () => {
  it('counts the ticket’s example: Friday 29 January 2027', () => {
    expect(leavingDates('2027-01-29')).toEqual({
      certificate: '2027-01-29',
      dimona: '2027-02-01',
      account: '2027-05-31',
    });
  });

  it('skips a public holiday and takes the end of February after the last quarter', () => {
    // Friday 24 December 2027: Christmas is a Saturday, so Monday is the first working day.
    expect(leavingDates('2027-12-24')).toMatchObject({
      dimona: '2027-12-27',
      account: '2028-02-29',
    });
    // Easter Monday is 29 March 2027.
    expect(leavingDates('2027-03-26').dimona).toBe('2027-03-30');
  });
});

describe('holidaysAfter', () => {
  const names = (startsOn: string, lastDay: string, construction = false) =>
    holidaysAfter(startsOn, lastDay, construction).map((one) => one.holiday);

  it('takes thirty days after more than a month, and none before fifteen days', () => {
    expect(names('2020-01-06', '2026-10-10')).toEqual(['all-saints']);
    expect(names('2026-10-02', '2026-10-15')).toEqual([]);
    // Fifteen days of service: only the first holiday within fourteen days.
    expect(names('2026-10-15', '2026-10-29')).toEqual(['all-saints']);
    expect(names('2026-10-05', '2026-10-19')).toEqual(['all-saints']);
    expect(names('2026-10-04', '2026-10-18')).toEqual(['all-saints']);
    expect(names('2026-10-03', '2026-10-17')).toEqual([]);
  });

  it('stretches only Christmas and New Year to sixty days in PC 124', () => {
    expect(names('2020-01-06', '2026-11-05')).toEqual(['armistice']);
    expect(holidaysAfter('2020-01-06', '2026-11-05', true)).toEqual([
      { date: '2026-11-11', holiday: 'armistice', construction: false },
      { date: '2026-12-25', holiday: 'christmas', construction: true },
      { date: '2027-01-01', holiday: 'new-year', construction: true },
    ]);
    expect(names('2020-01-06', '2026-10-31', true)).toEqual([
      'all-saints',
      'armistice',
      'christmas',
    ]);
  });
});

it('reads six weeks up to the last day, or up to today when it is still to come', () => {
  expect(weeksBefore('2027-01-29', '2027-02-10', mondayOf)).toEqual([
    '2026-12-21',
    '2026-12-28',
    '2027-01-04',
    '2027-01-11',
    '2027-01-18',
    '2027-01-25',
  ]);
  expect(weeksBefore('2027-03-31', '2027-02-10', mondayOf).at(-1)).toBe('2027-02-08');
});
