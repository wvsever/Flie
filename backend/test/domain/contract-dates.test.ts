import { describe, expect, it } from 'vitest';
import { CONTRACT_KINDS as BROWSER_KINDS } from '../../../frontend/src/app/pages/contract-kind-rules';
import { CONTRACT_KINDS, readContractKind } from '../../src/domain/contract-kinds';
import { anniversary, readLongService } from '../../src/domain/long-service';

const today = '2027-03-01';
const own = {
  workerId: 'aaaaaaaa-1111-4222-8333-000000000001',
  engagementId: 'aaaaaaaa-1111-4222-8333-000000000002',
};
const outcome = (
  read: { ok: true; fields: unknown } | { ok: false; field: string; reason: string },
): unknown => (read.ok ? read.fields : [read.field, read.reason]);

describe('a kind of contract (BC121)', () => {
  const read = (over: Record<string, unknown>) =>
    outcome(readContractKind({ ...own, ...over }, today));

  it('holds the kind and two days, and never who is replaced or why', () => {
    expect(read({ kind: 'replacement', replaces: 'Demo', reason: 'x' })).toEqual({
      ...own,
      kind: 'replacement',
      endsOn: null,
      signedOn: null,
    });
    expect(BROWSER_KINDS).toEqual(CONTRACT_KINDS);
  });

  it('asks an end for a fixed term and refuses one for a contract without an end', () => {
    expect(read({ kind: 'fixed-term' })).toEqual(['endsOn', 'required']);
    expect(read({ kind: 'no-end', endsOn: '2027-06-30' })).toEqual(['endsOn', 'not-allowed']);
    expect(read({ kind: 'defined-work', endsOn: 'soon' })).toEqual(['endsOn', 'date']);
    expect(read({ kind: 'agency' })).toEqual(['kind', 'required']);
    expect(read({ kind: 'no-end', signedOn: '2027-03-02' })).toEqual([
      'signedOn',
      'not-after-today',
    ]);
    expect(read({ kind: 'no-end', signedOn: today })).toMatchObject({ signedOn: today });
  });
});

describe('a start day for years of service (BC126)', () => {
  const read = (over: Record<string, unknown>) =>
    outcome(readLongService({ ...own, ...over }, today));

  it('takes a day in the past and the years already added, once each', () => {
    expect(read({ seniorityFrom: '2002-06-01', leaveYears: [2027, 2026, 2027] })).toEqual({
      ...own,
      seniorityFrom: '2002-06-01',
      leaveYears: [2026, 2027],
    });
    expect(read({})).toEqual(['seniorityFrom', 'required']);
    expect(read({ seniorityFrom: '1949-12-31' })).toEqual(['seniorityFrom', 'range']);
    expect(read({ seniorityFrom: '2027-03-02' })).toEqual(['seniorityFrom', 'not-after-today']);
    for (const leaveYears of [2027, [2019], ['2027'], [2027.5]])
      expect(read({ seniorityFrom: '2002-06-01', leaveYears })).toEqual(['leaveYears', 'range']);
  });

  it('reaches the years on the same day, and on 1 March for 29 February', () => {
    expect(anniversary('2002-06-01', 25)).toBe('2027-06-01');
    expect(anniversary('2012-02-29', 15)).toBe('2027-03-01');
    expect(anniversary('2012-02-29', 16)).toBe('2028-02-29');
  });
});
