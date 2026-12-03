import { describe, expect, it } from 'vitest';
import {
  decidable,
  readDecision,
  readReceiptDetails,
  sameDetails,
  stateAfter,
} from '../../src/domain/expense-receipts';

// BC14 first slice, ADR 0036.

const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const TODAY = '2026-12-03';
const valid = {
  worksiteId: SITE,
  spentOn: '2026-12-02',
  amountCents: 1250,
  category: 'parking',
};

describe('receipt details', () => {
  it('reads a valid receipt, trimming the note and treating a blank note as none', () => {
    expect(readReceiptDetails({ ...valid, note: '  Quay car park  ' }, TODAY)).toEqual({
      worksiteId: SITE,
      workOrderId: null,
      spentOn: '2026-12-02',
      amountCents: 1250,
      category: 'parking',
      note: 'Quay car park',
    });
    expect(readReceiptDetails({ ...valid, note: '   ' }, TODAY)).toMatchObject({ note: null });
  });

  it('names the first wrong field', () => {
    const cases: [Record<string, unknown>, string, string][] = [
      [{ worksiteId: 'x' }, 'worksiteId', 'uuid'],
      [{ workOrderId: 7 }, 'workOrderId', 'uuid'],
      [{ spentOn: '2026-13-01' }, 'spentOn', 'date'],
      [{ spentOn: '2026-12-04' }, 'spentOn', 'future'],
      [{ spentOn: '2025-12-01' }, 'spentOn', 'too-old'],
      [{ amountCents: 0 }, 'amountCents', 'range'],
      [{ amountCents: 10.5 }, 'amountCents', 'range'],
      [{ amountCents: 10_000_001 }, 'amountCents', 'range'],
      [{ amountCents: '12' }, 'amountCents', 'range'],
      [{ category: 'vat' }, 'category', 'unknown'],
      [{ note: 'x'.repeat(201) }, 'note', 'too-long'],
    ];
    for (const [change, field, reason] of cases)
      expect(readReceiptDetails({ ...valid, ...change }, TODAY), field).toEqual({ field, reason });
  });

  it('accepts the day itself, a year back and the largest amount', () => {
    expect(readReceiptDetails({ ...valid, spentOn: TODAY }, TODAY)).toHaveProperty('amountCents');
    expect(readReceiptDetails({ ...valid, spentOn: '2025-12-02' }, TODAY)).toHaveProperty(
      'amountCents',
    );
    expect(readReceiptDetails({ ...valid, amountCents: 10_000_000 }, TODAY)).toHaveProperty(
      'amountCents',
      10_000_000,
    );
  });

  it('compares every detail for a replay', () => {
    const a = readReceiptDetails(valid, TODAY);
    const b = readReceiptDetails({ ...valid, amountCents: 1251 }, TODAY);
    if (!('amountCents' in a) || !('amountCents' in b)) throw new Error('unexpected');
    expect(sameDetails(a, a)).toBe(true);
    expect(sameDetails(a, b)).toBe(false);
  });
});

describe('decisions', () => {
  it('needs a reason to reject, but not to approve', () => {
    expect(readDecision({ decision: 'approve', version: 1 })).toEqual({
      decision: 'approve',
      reason: null,
      version: 1,
    });
    expect(readDecision({ decision: 'reject', version: 1, reason: ' ' })).toEqual({
      field: 'reason',
      reason: 'required',
    });
    expect(readDecision({ decision: 'reject', version: 3, reason: ' No ticket ' })).toEqual({
      decision: 'reject',
      reason: 'No ticket',
      version: 3,
    });
    expect(readDecision({ decision: 'maybe', version: 1 })).toEqual({
      field: 'decision',
      reason: 'unknown',
    });
    expect(readDecision({ decision: 'approve', version: 0 })).toEqual({
      field: 'version',
      reason: 'integer',
    });
  });

  it('decides a waiting receipt once', () => {
    expect(decidable('submitted')).toBe(true);
    for (const state of ['reserved', 'approved', 'rejected'] as const)
      expect(decidable(state)).toBe(false);
    expect(stateAfter('approve')).toBe('approved');
    expect(stateAfter('reject')).toBe('rejected');
  });
});
