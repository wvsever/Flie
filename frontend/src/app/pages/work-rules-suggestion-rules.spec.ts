import { pastRanges, suggestFramework, type PastShift } from './work-rules-suggestion-rules';

const shift = (workerId: string, date: string, startsAt: string, endsAt: string): PastShift => ({
  workerId,
  date,
  startsAt,
  endsAt,
});

describe('suggestFramework (BC41, ADR 0063 amendment)', () => {
  it('finds the days, the window and the hours per person that every shift fits', () => {
    expect(
      suggestFramework([
        shift('w1', '2026-12-07', '07:00', '16:00'),
        shift('w1', '2026-12-08', '06:30', '10:40'),
        shift('w2', '2026-12-07', '07:00', '15:00'),
        shift('w2', '2026-12-12', '08:00', '12:00'),
      ]),
    ).toEqual({
      shifts: 4,
      days: [
        { day: 1, shifts: 2 },
        { day: 2, shifts: 1 },
        { day: 6, shifts: 1 },
      ],
      windowStart: '06:30',
      windowEnd: '16:00',
      minDailyMinutes: 240,
      maxDailyMinutes: 540,
      // 13 h 10 min in the week, rounded outwards to a quarter.
      maxWeeklyMinutes: 795,
    });
  });

  it('adds two shifts of one person on a day, and keeps weeks apart', () => {
    const found = suggestFramework([
      shift('w1', '2026-12-11', '07:00', '11:00'),
      shift('w1', '2026-12-11', '12:00', '16:00'),
      shift('w1', '2026-12-14', '07:00', '15:00'),
    ]);
    expect(found).toMatchObject({
      minDailyMinutes: 480,
      maxDailyMinutes: 480,
      maxWeeklyMinutes: 480,
    });
  });

  it('suggests nothing without a shift', () => {
    expect(suggestFramework([])).toBeNull();
  });
});

describe('pastRanges', () => {
  it('covers the 26 whole weeks before this one, each range within one request', () => {
    expect(pastRanges('2026-12-23')).toEqual([
      { from: '2026-06-22', to: '2026-08-23' },
      { from: '2026-08-24', to: '2026-10-25' },
      { from: '2026-10-26', to: '2026-12-20' },
    ]);
  });
});
