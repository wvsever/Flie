import { describe, expect, it } from 'vitest';
import {
  DEFAULT_CHOICES,
  changedCards,
  invoiceArchiveUntil,
  readChoiceValues,
  workerScreens,
} from '../../src/domain/company-choices';

// ADR 0045: company choices, each with the careful reading as its default. Synthetic values only.
describe('company choices', () => {
  const body = { ...DEFAULT_CHOICES } as Record<string, unknown>;

  it('defaults to the careful reading', () => {
    expect(DEFAULT_CHOICES).toEqual({
      subcontractorCounting: 'every-level',
      agencyAttendance: 'rsz-service',
      withholdingYears: 7,
      withholdingEvidence: 'optional',
      invoiceArchive: false,
      workerInvoiceFields: false,
      // A worker's phone shows no extra card until the company switches it on.
      workerExpenseReceipts: false,
      workerTimeOff: false,
      workerSnags: false,
      workerTrips: false,
      workerMaterials: false,
      workerSignature: false,
    });
  });

  it('keeps the current worker-screen choices when a body leaves them out, as one card', () => {
    const older: Record<string, unknown> = { ...DEFAULT_CHOICES };
    delete older['workerTrips'];
    delete older['workerSnags'];
    const current = { ...DEFAULT_CHOICES, workerTrips: true };
    expect(readChoiceValues(older, current)).toEqual({ ok: true, values: current });
    expect(readChoiceValues({ ...older, workerSnags: 1 })).toEqual({
      ok: false,
      field: 'workerSnags',
    });
    expect(
      changedCards(DEFAULT_CHOICES, { ...DEFAULT_CHOICES, workerTrips: true, workerSnags: true }),
    ).toEqual(['workerScreens']);
    expect(workerScreens({ ...DEFAULT_CHOICES, workerSignature: true })).toEqual({
      expenseReceipts: false,
      timeOff: false,
      snags: false,
      trips: false,
      materials: false,
      signature: true,
    });
  });

  it('keeps the current worker invoice fields when a body leaves the choice out', () => {
    const older: Record<string, unknown> = { ...DEFAULT_CHOICES };
    delete older['workerInvoiceFields'];
    expect(readChoiceValues(older, { ...DEFAULT_CHOICES, workerInvoiceFields: true })).toEqual({
      ok: true,
      values: { ...DEFAULT_CHOICES, workerInvoiceFields: true },
    });
    expect(readChoiceValues({ ...older, workerInvoiceFields: 'on' })).toEqual({
      ok: false,
      field: 'workerInvoiceFields',
    });
    expect(
      changedCards(DEFAULT_CHOICES, { ...DEFAULT_CHOICES, workerInvoiceFields: true }),
    ).toEqual(['workerInvoiceFields']);
  });

  it('reads valid values and names the first field that is not', () => {
    expect(readChoiceValues(body)).toEqual({ ok: true, values: DEFAULT_CHOICES });
    for (const [field, value] of [
      ['subcontractorCounting', 'some'],
      ['agencyAttendance', 'agency'],
      ['withholdingYears', 0],
      ['withholdingYears', 31],
      ['withholdingYears', 7.5],
      ['withholdingYears', '7'],
      ['withholdingEvidence', 'always'],
      ['invoiceArchive', 'yes'],
    ] as const)
      expect(readChoiceValues({ ...body, [field]: value })).toEqual({ ok: false, field });
    expect(readChoiceValues({ ...body, withholdingYears: 1 }).ok).toBe(true);
    expect(readChoiceValues({ ...body, withholdingYears: 30 }).ok).toBe(true);
  });

  it('names the cards that changed, the withholding card for either of its values', () => {
    expect(changedCards(DEFAULT_CHOICES, DEFAULT_CHOICES)).toEqual([]);
    expect(
      changedCards(DEFAULT_CHOICES, {
        ...DEFAULT_CHOICES,
        subcontractorCounting: 'direct-only',
        withholdingEvidence: 'every-check',
        invoiceArchive: true,
      }),
    ).toEqual(['subcontractorCounting', 'withholding', 'invoiceArchive']);
    expect(changedCards(DEFAULT_CHOICES, { ...DEFAULT_CHOICES, withholdingYears: 10 })).toEqual([
      'withholding',
    ]);
  });

  it('keeps an invoice seven years from 1 January after its date', () => {
    expect(invoiceArchiveUntil('2026-01-01')).toBe('2033-12-31');
    expect(invoiceArchiveUntil('2026-12-31')).toBe('2033-12-31');
  });
});
