import { describe, expect, it } from 'vitest';
import {
  daysToMask,
  maskToDays,
  readWorkRulesHours,
  sameWorkRulesHours,
} from '../../src/domain/work-rules-hours';

// BC41, ADR 0063: the hours the company's work rules state, from a date. Synthetic values: the
// ticket's "Mon–Fri, 06:00–19:00, 4–9 h a day, 40/45 h a week".
const ID = '0b7d2c4e-5f61-4a83-9b2c-3d4e5f60718a';
const hours = {
  days: [1, 2, 3, 4, 5],
  windowStart: '06:00',
  windowEnd: '19:00',
  dayWindows: [],
  minDailyMinutes: 240,
  maxDailyMinutes: 540,
  normalWeeklyMinutes: 2400,
  maxWeeklyMinutes: 2700,
};
const base = {
  id: ID,
  startsOn: '2026-06-01',
  hours,
  reference: 'Work rules, site hut (synthetic)',
};

const problem = (input: unknown) => {
  const read = readWorkRulesHours(input);
  return read.ok ? null : read.problem;
};

describe('work rules hours', () => {
  it('reads the framework and leaves out minutes the work rules do not state', () => {
    expect(readWorkRulesHours(base)).toEqual({ ok: true, value: base });
    const bare = readWorkRulesHours({
      id: ID,
      startsOn: '2026-06-01',
      hours: { days: [1, 2, 3, 4, 5], windowStart: '07:00', windowEnd: '16:00' },
    });
    expect(bare).toEqual({
      ok: true,
      value: {
        id: ID,
        startsOn: '2026-06-01',
        reference: null,
        hours: {
          days: [1, 2, 3, 4, 5],
          windowStart: '07:00',
          windowEnd: '16:00',
          dayWindows: [],
          minDailyMinutes: null,
          maxDailyMinutes: null,
          normalWeeklyMinutes: null,
          maxWeeklyMinutes: null,
        },
      },
    });
  });

  it('reads absent or null hours as "no hours stated from this date"', () => {
    for (const value of [undefined, null]) {
      const read = readWorkRulesHours({ id: ID, startsOn: '2026-07-01', hours: value });
      expect(read.ok && read.value.hours).toBeNull();
    }
  });

  it('refuses malformed days, windows, minutes, order and references', () => {
    expect(problem({ ...base, id: 'x' })).toEqual({ field: 'id', reason: 'uuid' });
    expect(problem({ ...base, startsOn: '2026-02-30' })).toEqual({
      field: 'startsOn',
      reason: 'date',
    });
    expect(problem({ ...base, hours: 'weekdays' })).toEqual({ field: 'hours', reason: 'format' });
    for (const days of [[], [0], [8], [2, 1], [1, 1], ['1'], 'Mon'])
      expect(problem({ ...base, hours: { ...hours, days } })).toEqual({
        field: 'days',
        reason: 'format',
      });
    expect(problem({ ...base, hours: { ...hours, windowStart: '6:00' } })).toEqual({
      field: 'windowStart',
      reason: 'format',
    });
    expect(problem({ ...base, hours: { ...hours, windowEnd: '24:00' } })).toEqual({
      field: 'windowEnd',
      reason: 'format',
    });
    expect(problem({ ...base, hours: { ...hours, windowEnd: '06:00' } })).toEqual({
      field: 'windowEnd',
      reason: 'before-start',
    });
    expect(problem({ ...base, hours: { ...hours, maxDailyMinutes: 1441 } })).toEqual({
      field: 'maxDailyMinutes',
      reason: 'range',
    });
    expect(problem({ ...base, hours: { ...hours, minDailyMinutes: 0 } })).toEqual({
      field: 'minDailyMinutes',
      reason: 'range',
    });
    expect(problem({ ...base, hours: { ...hours, normalWeeklyMinutes: 40.5 } })).toEqual({
      field: 'normalWeeklyMinutes',
      reason: 'range',
    });
    expect(problem({ ...base, hours: { ...hours, maxDailyMinutes: 200 } })).toEqual({
      field: 'maxDailyMinutes',
      reason: 'below-minimum',
    });
    expect(problem({ ...base, hours: { ...hours, maxWeeklyMinutes: 2000 } })).toEqual({
      field: 'maxWeeklyMinutes',
      reason: 'below-minimum',
    });
    expect(problem({ ...base, reference: 'x'.repeat(161) })).toEqual({
      field: 'reference',
      reason: 'too-long',
    });
    expect(problem({ ...base, reference: 7 })).toEqual({ field: 'reference', reason: 'format' });
  });

  it('compares values field by field for replays', () => {
    const read = readWorkRulesHours(base);
    const other = readWorkRulesHours({ ...base, hours: { ...hours, windowEnd: '18:00' } });
    const cleared = readWorkRulesHours({ ...base, hours: null });
    if (!read.ok || !other.ok || !cleared.ok) throw new Error('unreadable');
    expect(sameWorkRulesHours(read.value, read.value)).toBe(true);
    expect(sameWorkRulesHours(read.value, other.value)).toBe(false);
    expect(sameWorkRulesHours(read.value, cleared.value)).toBe(false);
    expect(sameWorkRulesHours(cleared.value, cleared.value)).toBe(true);
  });

  it('stores the weekdays as a mask and reads them back', () => {
    expect(daysToMask([1, 2, 3, 4, 5])).toBe(31);
    expect(maskToDays(31)).toEqual([1, 2, 3, 4, 5]);
    expect(maskToDays(daysToMask([6, 7]))).toEqual([6, 7]);
  });
});
