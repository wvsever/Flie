import { describe, expect, it } from 'vitest';
import {
  addDays,
  checkApproval,
  csvField,
  csvLine,
  isWeekStart,
  nightWork,
  summarizeWeek,
  weekStart,
} from '../../src/domain/timesheets';

describe('weeks', () => {
  it.each([
    ['2026-06-01', '2026-06-01'],
    ['2026-06-07', '2026-06-01'],
    ['2026-06-03', '2026-06-01'],
    ['2027-01-01', '2026-12-28'],
  ])('%s belongs to the week starting %s', (date, monday) => {
    expect(weekStart(date)).toBe(monday);
  });

  it('only accepts Mondays as week starts', () => {
    expect(isWeekStart('2026-06-01')).toBe(true);
    expect(isWeekStart('2026-06-02')).toBe(false);
    expect(isWeekStart('June')).toBe(false);
    expect(addDays('2026-06-29', 7)).toBe('2026-07-06');
  });
});

describe('weekly totals', () => {
  const session = (
    startedAt: string,
    hours: number,
    worksiteId: string | null = 's',
    endedAt: string | null = 'x',
  ) => ({
    startEventId: startedAt,
    startedAt,
    endedAt,
    worksiteId,
    workedMs: hours * 3_600_000,
    breakMs: 0,
  });

  it('attributes an overnight shift to the day it started, in the company time zone', () => {
    const summary = summarizeWeek(
      [
        session('2026-06-01T06:00:00.000Z', 8.5),
        // Tuesday 22:00 in Brussels is 20:00 UTC; the shift runs into Wednesday.
        session('2026-06-02T20:00:00.000Z', 8),
        // Sunday 23:30 in Brussels is still Sunday, although it is 21:30 UTC.
        session('2026-06-07T21:30:00.000Z', 1),
      ],
      '2026-06-01',
      'Europe/Brussels',
    );
    expect(summary.dailyMs.map((ms) => ms / 3_600_000)).toEqual([8.5, 8, 0, 0, 0, 0, 1]);
    expect(summary.totalMs).toBe(17.5 * 3_600_000);
  });

  it('counts open sessions and sessions with the site pending', () => {
    const summary = summarizeWeek(
      [session('2026-06-01T06:00:00Z', 1, null), session('2026-06-02T06:00:00Z', 1, 's', null)],
      '2026-06-01',
      'UTC',
    );
    expect(summary).toMatchObject({ sessionCount: 2, openSessions: 1, pendingSiteSessions: 1 });
  });
});

describe('approval rules', () => {
  const ready = {
    dailyMs: [1, 0, 0, 0, 0, 0, 0],
    totalMs: 1,
    sessionCount: 1,
    openSessions: 0,
    pendingSiteSessions: 0,
  };
  it.each([
    [{ state: 'approved' as const, revision: '3.0' }, '3.0', ready, 'already-approved'],
    [{ state: 'draft' as const, revision: '4.0' }, '3.0', ready, 'stale-revision'],
    [
      { state: 'draft' as const, revision: '3.0' },
      '3.0',
      { ...ready, sessionCount: 0 },
      'nothing-to-approve',
    ],
    [
      { state: 'draft' as const, revision: '3.0' },
      '3.0',
      { ...ready, openSessions: 1 },
      'open-session',
    ],
    [
      { state: 'submitted' as const, revision: '3.0' },
      '3.0',
      { ...ready, pendingSiteSessions: 1 },
      'site-pending',
    ],
    [{ state: 'submitted' as const, revision: '3.0' }, '3.0', ready, null],
  ])('%j at %s gives %s', (current, revision, summary, expected) => {
    expect(checkApproval(current, revision, summary)).toBe(expected);
  });
});

describe('CSV', () => {
  it('quotes fields and doubles quotes', () => {
    expect(csvLine(['a', 'b "c"', 42])).toBe('"a","b ""c""","42"');
  });

  it.each(['=1+1', '+SUM(A1)', '-2', '@cmd', '\tx', '\rx'])(
    'neutralises the formula %j',
    (value) => {
      expect(csvField(value)).toBe(`"'${value.replace(/"/g, '""')}"`);
    },
  );

  it('leaves negative numbers as numbers', () => {
    expect(csvField(-2)).toBe('"-2"');
  });
});

describe('night work (BC5, ADR 0023)', () => {
  const span = (from: string, to: string) => ({ from: Date.parse(from), to: Date.parse(to) });
  const HOUR = 3_600_000;

  it('splits 20:00 to 22:00 from 22:00 to 06:00, without breaks, on the day the work started', () => {
    // Wednesday 19:00 to Thursday 07:00 in Brussels summer time, with a break from 23:00 to 23:30.
    const night = nightWork(
      [
        {
          session: { startedAt: '2026-06-10T17:00:00.000Z' },
          spans: [
            span('2026-06-10T17:00:00.000Z', '2026-06-10T21:00:00.000Z'),
            span('2026-06-10T21:30:00.000Z', '2026-06-11T05:00:00.000Z'),
          ],
        },
      ],
      '2026-06-08',
      'Europe/Brussels',
    );
    expect(night.from20Ms).toEqual([0, 0, 2 * HOUR, 0, 0, 0, 0]);
    expect(night.from22Ms).toEqual([0, 0, 7.5 * HOUR, 0, 0, 0, 0]);
  });

  it('counts the hours really worked in the night the clocks change', () => {
    // Saturday 22:00 to Sunday 06:00: nine hours in October, seven in March.
    const worked = (from: string, to: string, monday: string) =>
      nightWork(
        [{ session: { startedAt: from }, spans: [span(from, to)] }],
        monday,
        'Europe/Brussels',
      ).from22Ms[5];
    expect(worked('2026-10-24T20:00:00.000Z', '2026-10-25T05:00:00.000Z', '2026-10-19')).toBe(
      9 * HOUR,
    );
    expect(worked('2026-03-28T21:00:00.000Z', '2026-03-29T04:00:00.000Z', '2026-03-23')).toBe(
      7 * HOUR,
    );
  });
});
