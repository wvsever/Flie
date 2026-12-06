import { describe, expect, it } from 'vitest';
import {
  assignedPeriods,
  decidable,
  isReceiptYears,
  readDecision,
  readReceiptDetails,
  readResubmission,
  RECEIPT_YEARS_DEFAULT,
  receiptCutoffDay,
  receiptHasExpired,
  receiptKeptUntil,
  resubmissionFingerprint,
  resubmittable,
  sameDetails,
  stateAfter,
} from '../../src/domain/expense-receipts';

// BC14 first slice, ADR 0037.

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
      supplierName: null,
      invoiceNumber: null,
    });
    expect(readReceiptDetails({ ...valid, note: '   ' }, TODAY)).toMatchObject({ note: null });
  });

  it('reads the optional supplier and invoice number: trimmed, one line, within their length', () => {
    expect(
      readReceiptDetails(
        { ...valid, supplierName: '  Quayside Parking (synthetic) ', invoiceNumber: ' QP-1 ' },
        TODAY,
      ),
    ).toMatchObject({ supplierName: 'Quayside Parking (synthetic)', invoiceNumber: 'QP-1' });
    expect(
      readReceiptDetails({ ...valid, supplierName: '  ', invoiceNumber: null }, TODAY),
    ).toMatchObject({ supplierName: null, invoiceNumber: null });
    const cases: [Record<string, unknown>, string, string][] = [
      [{ supplierName: 'x'.repeat(121) }, 'supplierName', 'too-long'],
      [{ invoiceNumber: 'x'.repeat(61) }, 'invoiceNumber', 'too-long'],
      [{ supplierName: 'A\tB' }, 'supplierName', 'control'],
      [{ invoiceNumber: 'A\u0085B' }, 'invoiceNumber', 'control'],
      [{ invoiceNumber: 'A\u2028B' }, 'invoiceNumber', 'control'],
      [{ supplierName: ['x'] }, 'supplierName', 'text'],
    ];
    for (const [change, field, reason] of cases)
      expect(readReceiptDetails({ ...valid, ...change }, TODAY), field).toEqual({ field, reason });
    expect(
      readReceiptDetails(
        { ...valid, supplierName: 'x'.repeat(120), invoiceNumber: 'y'.repeat(60) },
        TODAY,
      ),
    ).toHaveProperty('amountCents');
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
    const typed = { ...a, supplierName: 'Quayside Parking (synthetic)' };
    expect(sameDetails(a, typed)).toBe(false);
    // The approver may have corrected the invoice fields: an approved receipt compares without them.
    expect(sameDetails({ ...typed, state: 'approved' }, a)).toBe(true);
    expect(sameDetails({ ...typed, state: 'submitted' }, a)).toBe(false);
  });
});

describe('decisions', () => {
  it('needs a reason to reject, but not to approve', () => {
    expect(readDecision({ decision: 'approve', version: 1 })).toEqual({
      decision: 'approve',
      reason: null,
      version: 1,
      invoiceFields: {},
    });
    expect(readDecision({ decision: 'reject', version: 1, reason: ' ' })).toEqual({
      field: 'reason',
      reason: 'required',
    });
    expect(readDecision({ decision: 'reject', version: 3, reason: ' No ticket ' })).toEqual({
      decision: 'reject',
      reason: 'No ticket',
      version: 3,
      invoiceFields: {},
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

  it('lets an approval, and only an approval, set the invoice fields', () => {
    expect(
      readDecision({ decision: 'approve', version: 1, supplierName: ' S ', invoiceNumber: null }),
    ).toEqual({
      decision: 'approve',
      reason: null,
      version: 1,
      invoiceFields: { supplierName: 'S', invoiceNumber: null },
    });
    expect(
      readDecision({ decision: 'reject', version: 1, reason: 'No', invoiceNumber: 'QP-1' }),
    ).toEqual({ field: 'invoiceNumber', reason: 'approve-only' });
    expect(
      readDecision({ decision: 'approve', version: 1, supplierName: 'x'.repeat(121) }),
    ).toEqual({ field: 'supplierName', reason: 'too-long' });
  });

  it('decides a waiting receipt once', () => {
    expect(decidable('submitted')).toBe(true);
    for (const state of ['reserved', 'approved', 'rejected'] as const)
      expect(decidable(state)).toBe(false);
    expect(stateAfter('approve')).toBe('approved');
    expect(stateAfter('reject')).toBe('rejected');
  });
});

describe('resubmitting a rejected receipt (ADR 0037 amendment)', () => {
  const MUTATION = '0f1e2d3c-4b5a-4968-8776-655443322110';

  it('reads the mutation id, the version seen and the corrected details', () => {
    expect(readResubmission({ ...valid, mutationId: MUTATION, version: 2 }, TODAY)).toEqual({
      mutationId: MUTATION,
      version: 2,
      details: {
        worksiteId: SITE,
        workOrderId: null,
        spentOn: '2026-12-02',
        amountCents: 1250,
        category: 'parking',
        note: null,
        supplierName: null,
        invoiceNumber: null,
      },
    });
    expect(readResubmission({ ...valid, version: 2 }, TODAY)).toEqual({
      field: 'mutationId',
      reason: 'uuid',
    });
    expect(readResubmission({ ...valid, mutationId: MUTATION, version: 0 }, TODAY)).toEqual({
      field: 'version',
      reason: 'integer',
    });
    expect(
      readResubmission(
        { ...valid, mutationId: MUTATION, version: 2, spentOn: '2026-12-04' },
        TODAY,
      ),
    ).toEqual({ field: 'spentOn', reason: 'future' });
  });

  it('only a rejected receipt is sent again', () => {
    expect(resubmittable('rejected')).toBe(true);
    for (const state of ['reserved', 'submitted', 'approved'] as const)
      expect(resubmittable(state)).toBe(false);
  });

  it('tells a resend from a different request', () => {
    const details = readReceiptDetails(valid, TODAY);
    if (!('amountCents' in details)) throw new Error('valid details');
    const same = resubmissionFingerprint(details, 'a'.repeat(64));
    expect(resubmissionFingerprint({ ...details }, 'a'.repeat(64))).toBe(same);
    expect(resubmissionFingerprint({ ...details, amountCents: 1251 }, 'a'.repeat(64))).not.toBe(
      same,
    );
    expect(resubmissionFingerprint(details, null)).not.toBe(same);
    // Without invoice fields the fingerprint is the one recorded before they existed.
    expect(same).toBe(
      JSON.stringify([SITE, null, '2026-12-02', 1250, 'parking', null, 'a'.repeat(64)]),
    );
    expect(resubmissionFingerprint({ ...details, invoiceNumber: 'QP-1' }, 'a'.repeat(64))).not.toBe(
      same,
    );
  });
});

describe('the days a receipt may be for', () => {
  const OTHER = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';

  it('keeps the days on which both an assignment and an engagement ran, within the window', () => {
    expect(
      assignedPeriods(
        [
          { worksiteId: SITE, startsOn: '2025-06-01', endsOn: null },
          { worksiteId: OTHER, startsOn: '2026-11-01', endsOn: '2026-11-20' },
          { worksiteId: OTHER, startsOn: '2024-01-01', endsOn: '2024-12-31' },
        ],
        [
          { startsOn: '2026-01-05', endsOn: '2026-11-10' },
          { startsOn: '2026-11-15', endsOn: null },
        ],
        '2025-12-02',
        TODAY,
      ),
    ).toEqual([
      { worksiteId: SITE, from: '2026-11-15', to: TODAY },
      { worksiteId: OTHER, from: '2026-11-15', to: '2026-11-20' },
      { worksiteId: SITE, from: '2026-01-05', to: '2026-11-10' },
      { worksiteId: OTHER, from: '2026-11-01', to: '2026-11-10' },
    ]);
  });

  it('is empty without an engagement', () => {
    expect(
      assignedPeriods(
        [{ worksiteId: SITE, startsOn: '2026-01-01', endsOn: null }],
        [],
        '2025-12-02',
        TODAY,
      ),
    ).toEqual([]);
  });
});

describe('receipt retention (ADR 0037 amendment of 5 December 2026)', () => {
  it('defaults to seven whole years, from 1 to 30', () => {
    expect(RECEIPT_YEARS_DEFAULT).toBe(7);
    for (const years of [1, 7, 8, 30]) expect(isReceiptYears(years)).toBe(true);
    for (const years of [0, 31, -1, 7.5, Number.NaN, '7', null, undefined])
      expect(isReceiptYears(years)).toBe(false);
  });

  it('keeps a receipt to 31 December of the year that many years after its decision', () => {
    expect(receiptKeptUntil('2026-01-02', 7)).toBe('2033-12-31');
    expect(receiptKeptUntil('2026-12-31', 7)).toBe('2033-12-31');
    expect(receiptKeptUntil('2026-06-15', 1)).toBe('2027-12-31');
    expect(receiptCutoffDay('2034-01-01', 7)).toBe('2027-01-01');
    expect(receiptCutoffDay('2033-12-31', 7)).toBe('2026-01-01');
  });

  it('deletes an approved or rejected receipt of 2026 on 1 January 2034, not a day before', () => {
    for (const state of ['approved', 'rejected'] as const)
      for (const decidedOn of ['2026-01-01', '2026-12-31']) {
        expect(receiptHasExpired({ state, decidedOn }, '2033-12-31', 7)).toBe(false);
        expect(receiptHasExpired({ state, decidedOn }, '2034-01-01', 7)).toBe(true);
      }
    // A receipt of 1 January 2027 is still kept on 1 January 2034.
    expect(receiptHasExpired({ state: 'approved', decidedOn: '2027-01-01' }, '2034-01-01', 7)).toBe(
      false,
    );
    // Eight years, for a financial year that is not the calendar year.
    expect(receiptHasExpired({ state: 'approved', decidedOn: '2026-03-01' }, '2034-06-01', 8)).toBe(
      false,
    );
  });

  it('never deletes a receipt waiting for a decision, or a reservation, by age', () => {
    for (const state of ['submitted', 'reserved'] as const)
      expect(receiptHasExpired({ state, decidedOn: '2000-01-01' }, '2034-01-01', 1)).toBe(false);
    expect(receiptHasExpired({ state: 'approved', decidedOn: null }, '2034-01-01', 1)).toBe(false);
  });
});
