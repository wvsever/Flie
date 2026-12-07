import { describe, expect, it } from 'vitest';
import { readJointCommittee, sameJointCommittee } from '../../src/domain/joint-committees';

// BC29, ADR 0050: the joint committee per staff group, from a date. Synthetic values.
const ID = '6d1f3a2b-4c5e-4f60-8a7b-9c0d1e2f3a40';
const base = { id: ID, staffGroup: 'manual', committee: '124', startsOn: '2026-01-01' };

describe('joint committee values', () => {
  it('reads a value and accepts the ways a secretariat writes the number', () => {
    expect(readJointCommittee(base)).toEqual({ ok: true, value: base });
    for (const written of ['PC 124', 'pc124', ' CP 124 ']) {
      const read = readJointCommittee({ ...base, committee: written });
      expect(read.ok && read.value.committee).toBe('124');
    }
    const sub = readJointCommittee({ ...base, committee: '149.01' });
    expect(sub.ok && sub.value.committee).toBe('149.01');
  });

  it('reads an absent or empty committee as "not stated from this date"', () => {
    for (const committee of [undefined, null, '', '   ']) {
      const read = readJointCommittee({ ...base, committee });
      expect(read.ok && read.value.committee).toBeNull();
    }
  });

  it('names the field that is wrong', () => {
    const problem = (overrides: Record<string, unknown>) => {
      const read = readJointCommittee({ ...base, ...overrides });
      return read.ok ? null : read.problem;
    };
    expect(problem({ id: 'not-a-uuid' })).toEqual({ field: 'id', reason: 'uuid' });
    expect(problem({ staffGroup: 'office' })).toEqual({ field: 'staffGroup', reason: 'unknown' });
    expect(problem({ committee: 124 })).toEqual({ field: 'committee', reason: 'format' });
    for (const committee of ['0124', '1240', '124.1', 'construction', '124/01'])
      expect(problem({ committee })).toEqual({ field: 'committee', reason: 'format' });
    expect(problem({ startsOn: '2026-02-30' })).toEqual({ field: 'startsOn', reason: 'date' });
    expect(readJointCommittee(null).ok).toBe(false);
  });

  it('compares every field for a replay', () => {
    const read = readJointCommittee(base);
    if (!read.ok) throw new Error('unreadable');
    expect(sameJointCommittee(read.value, { ...read.value })).toBe(true);
    expect(sameJointCommittee(read.value, { ...read.value, committee: null })).toBe(false);
    expect(sameJointCommittee(read.value, { ...read.value, staffGroup: 'other' })).toBe(false);
  });
});
