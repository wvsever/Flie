import { describe, expect, it } from 'vitest';
import {
  readOwnTools,
  readSupplementHours,
  supplementGroup,
  TOOL_TRADES,
} from '../../src/domain/pay-records';

const base = { id: crypto.randomUUID(), workerId: crypto.randomUUID() };
const problem = (read: { ok: boolean; problem?: unknown }): unknown =>
  read.ok ? null : read.problem;

describe('pay records (ADR 0118)', () => {
  it('reads one day of one kind of work, and only a case the agreement names', () => {
    const hours = { ...base, date: '2026-12-01', supplement: 'high-rise', caseNo: 3, minutes: 90 };
    expect(readSupplementHours(hours)).toEqual({ ok: true, value: hours });
    // A kind with one case needs none named.
    const trench = { ...base, date: '2026-12-01', supplement: 'trenches', minutes: 1440 };
    expect(readSupplementHours(trench)).toEqual({ ok: true, value: { ...trench, caseNo: 0 } });
    for (const [change, field, reason] of [
      [{ caseNo: 4 }, 'caseNo', 'range'],
      [{ supplement: 'trenches', caseNo: 1 }, 'caseNo', 'range'],
      [{ supplement: 'toString' }, 'supplement', 'unknown'],
      [{ minutes: 0 }, 'minutes', 'range'],
      [{ minutes: 1441 }, 'minutes', 'range'],
      [{ minutes: 1.5 }, 'minutes', 'range'],
      [{ date: '2026-02-30' }, 'date', 'date'],
      [{ id: 'x' }, 'id', 'uuid'],
    ] as const)
      expect(problem(readSupplementHours({ ...hours, ...change }))).toEqual({ field, reason });
    expect(problem(readSupplementHours(null))).toEqual({ field: 'id', reason: 'uuid' });
  });

  it('tells shifts from special work', () => {
    expect(supplementGroup('night')).toBe('hours');
    expect(supplementGroup('trenches')).toBe('danger');
    expect(supplementGroup('nothing')).toBeNull();
  });

  it('reads whose tools, or that they no longer own them', () => {
    const tools = { ...base, startsOn: '2026-12-01' };
    for (const trade of [...TOOL_TRADES, null])
      expect(readOwnTools({ ...tools, trade })).toEqual({ ok: true, value: { ...tools, trade } });
    expect(problem(readOwnTools({ ...tools, trade: 'digging' }))).toEqual({
      field: 'trade',
      reason: 'unknown',
    });
  });
});
