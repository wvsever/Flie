import { describe, expect, it } from 'vitest';
import {
  diffShifts,
  isValidRange,
  rangesOverlap,
  type PlannedShift,
} from '../../src/domain/planning';

const shift = (id: string, overrides: Partial<PlannedShift> = {}): PlannedShift => ({
  id,
  workerId: 'w',
  worksiteId: 's1',
  date: '2026-06-10',
  startsAt: '07:00',
  endsAt: '15:00',
  note: '',
  dayOffReason: null,
  ...overrides,
});

describe('planning rules', () => {
  it.each([
    ['07:00', '15:00', true],
    ['15:00', '07:00', false],
    ['07:00', '07:00', false],
    ['7:00', '15:00', false],
    ['24:00', '25:00', false],
    ['00:00', '23:59', true],
  ])('range %s–%s valid: %s', (startsAt, endsAt, valid) => {
    expect(isValidRange({ startsAt, endsAt })).toBe(valid);
  });

  it('treats ranges as half-open, so back-to-back shifts do not overlap', () => {
    expect(
      rangesOverlap({ startsAt: '07:00', endsAt: '12:00' }, { startsAt: '12:00', endsAt: '16:00' }),
    ).toBe(false);
    expect(
      rangesOverlap({ startsAt: '07:00', endsAt: '12:01' }, { startsAt: '12:00', endsAt: '16:00' }),
    ).toBe(true);
    expect(
      rangesOverlap({ startsAt: '10:00', endsAt: '11:00' }, { startsAt: '07:00', endsAt: '16:00' }),
    ).toBe(true);
  });

  it('lists added, removed and changed shifts in time order, and nothing for identical plans', () => {
    const before = [
      shift('a'),
      shift('b', { date: '2026-06-11' }),
      shift('c', { date: '2026-06-12' }),
    ];
    const after = [
      shift('a'),
      shift('b', { date: '2026-06-11', worksiteId: 's2' }),
      shift('d', { date: '2026-06-09' }),
    ];
    expect(diffShifts(before, after).map((change) => [change.kind, change.shift.id])).toEqual([
      ['added', 'd'],
      ['changed', 'b'],
      ['removed', 'c'],
    ]);
    expect(diffShifts(before, before)).toEqual([]);
  });
});
