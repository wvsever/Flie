import { hoursStatement, lastMonth, normalMs, type HoursStatement } from './hours-statement';

// BC125, ADR 0244; synthetic data. 1 June 2026 is a Monday.
const HOUR = 3_600_000;
const week = (monday: string, ...hours: number[]) => ({
  monday,
  dailyMs: Array.from({ length: 7 }, (_, day) => (hours[day] ?? 0) * HOUR),
});
const statement = (changes: Partial<HoursStatement> = {}): HoursStatement => ({
  workerId: '11111111-1111-4111-8111-111111111111',
  workerName: 'An Example (demo)',
  today: '2026-07-02',
  from: '2026-06-01',
  to: '2026-06-28',
  yearFrom: '2026-04-01',
  employments: [{ startsOn: '2020-01-01', endsOn: null, partTime: false }],
  approved: [
    week('2026-06-01', 9, 9, 9, 9, 8),
    week('2026-06-08', 9, 9, 9, 9, 8),
    week('2026-06-15', 8, 7, 7, 7, 7),
    week('2026-06-22', 8, 7, 7, 7, 7),
  ],
  waiting: [],
  off: [],
  normalWeeks: [],
  workRules: [],
  ...changes,
});

describe('hoursStatement', () => {
  it('gives the balance at the start, the end and the highest point', () => {
    const result = hoursStatement(statement());
    expect(result.why).toBeNull();
    expect(result.workedMs).toBe(160 * HOUR);
    expect(result.normalMs).toBe(160 * HOUR);
    expect(result.balance).toEqual({
      beforeMs: 0,
      afterMs: 0,
      restMs: 0,
      highest: { date: '2026-06-14', ms: 8 * HOUR },
    });
    expect(result.days).toHaveLength(28);
    expect(result.countedFrom).toBe('2026-06-01');
  });

  it('starts from what the weeks before left', () => {
    const result = hoursStatement(
      statement({ approved: [week('2026-05-25', 9, 9, 9, 9, 8), ...statement().approved] }),
    );
    expect(result.balance?.beforeMs).toBe(4 * HOUR);
    expect(result.balance?.afterMs).toBe(4 * HOUR);
  });

  it('gives no balance while a week, also an earlier one, waits for approval', () => {
    const inside = hoursStatement(
      statement({ approved: statement().approved.slice(0, 3), waiting: ['2026-06-22'] }),
    );
    expect(inside.why).toBe('waiting');
    expect(inside.balance).toBeNull();
    expect(inside.days.at(-1)?.workedMs).toBeNull();
    const before = hoursStatement(statement({ waiting: ['2026-05-25'] }));
    expect(before.why).toBe('waiting');
    expect(before.waiting).toEqual(['2026-05-25']);
  });

  it('gives no balance for a period that is not over, part-time work or no employment', () => {
    expect(hoursStatement(statement({ today: '2026-06-28' })).why).toBe('not-over');
    expect(
      hoursStatement(
        statement({ employments: [{ startsOn: '2020-01-01', endsOn: null, partTime: true }] }),
      ).why,
    ).toBe('part-time');
    expect(hoursStatement(statement({ employments: [] })).why).toBe('no-employment');
    expect(hoursStatement(statement({ approved: [] })).why).toBe('no-time');
  });

  it('counts a day off as its normal hours, and catch-up rest as none', () => {
    const approved = [week('2026-06-01', 8, 8, 8, 0, 0), ...statement().approved.slice(1)];
    const off = (kind: 'leave' | 'rest') =>
      ['2026-06-04', '2026-06-05'].map((date) => ({ date, kind, startsAt: null, endsAt: null }));
    expect(hoursStatement(statement({ approved, off: off('leave') })).balance?.afterMs).toBe(
      -4 * HOUR,
    );
    expect(hoursStatement(statement({ approved, off: off('rest') })).balance?.afterMs).toBe(
      -20 * HOUR,
    );
    // The hours of rest are named, because by law some of them count as worked.
    const rested = hoursStatement(statement({ approved, off: off('rest') }));
    expect(rested.balance?.restMs).toBe(16 * HOUR);
    expect(rested.restMs).toBe(16 * HOUR);
    expect(rested.days[3]?.restMs).toBe(8 * HOUR);
  });

  it('counts part of a day off for its own length, never above the normal day', () => {
    const approved = [week('2026-06-01', 5, 8, 8, 8, 8), ...statement().approved.slice(1)];
    const result = hoursStatement(
      statement({
        approved,
        off: [{ date: '2026-06-01', kind: 'leave', startsAt: '12:00', endsAt: '16:30' }],
      }),
    );
    expect(result.days[0]?.creditMs).toBe(3 * HOUR);
  });

  it('names working days without hours and without a reason', () => {
    const result = hoursStatement(
      statement({
        approved: [
          week('2026-05-18', 8, 8, 8, 8, 0),
          week('2026-05-25', 8, 8, 8, 8, 8),
          week('2026-06-01', 8, 8, 8, 8, 0),
          ...statement().approved.slice(1),
        ],
      }),
    );
    expect(result.checkBefore).toEqual(['2026-05-22']);
    expect(result.days.filter(({ check }) => check).map(({ date }) => date)).toEqual([
      '2026-06-05',
    ]);
  });

  it('leaves out days before the worker started or after they left', () => {
    const result = hoursStatement(
      statement({
        employments: [{ startsOn: '2026-06-08', endsOn: '2026-06-21', partTime: false }],
      }),
    );
    expect(result.days.map(({ date }) => date).slice(0, 1)).toEqual(['2026-06-08']);
    expect(result.days).toHaveLength(14);
    expect(result.balance?.afterMs).toBe(0);
  });
});

describe('normalMs', () => {
  it('uses the recorded normal week, then the work rules, then forty hours', () => {
    const rules = {
      startsOn: '2026-01-01',
      hours: {
        days: [1, 2, 3, 4],
        windowStart: '06:00',
        windowEnd: '18:00',
        minDailyMinutes: null,
        maxDailyMinutes: null,
        normalWeeklyMinutes: 2_280,
        maxWeeklyMinutes: null,
      },
    };
    expect(normalMs(statement(), '2026-06-01')).toBe(8 * HOUR);
    expect(normalMs(statement(), '2026-06-06')).toBe(0);
    expect(normalMs(statement({ workRules: [rules] }), '2026-06-01')).toBe(9.5 * HOUR);
    expect(normalMs(statement({ workRules: [rules] }), '2026-06-05')).toBe(0);
    expect(
      normalMs(
        statement({
          normalWeeks: [{ startsOn: '2026-01-01', endsOn: null, weeklyMinutes: 2_400 }],
          workRules: [rules],
        }),
        '2026-06-01',
      ),
    ).toBe(10 * HOUR);
  });
});

it('takes the month before', () => {
  expect(lastMonth('2026-03-31')).toEqual({ from: '2026-02-01', to: '2026-02-28' });
  expect(lastMonth('2026-01-05')).toEqual({ from: '2025-12-01', to: '2025-12-31' });
});
