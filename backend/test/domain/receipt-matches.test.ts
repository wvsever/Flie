import { describe, expect, it } from 'vitest';
import {
  receiptMatches,
  type ComparedInvoice,
  type ComparedReceipt,
} from '../../src/domain/receipt-matches';

const invoice: ComparedInvoice = {
  id: 'i',
  supplierName: 'Synthetic Hardware',
  number: 'F-2026/018',
  issuedOn: '2026-12-10',
  totalCents: 12_100,
};
const receipt: ComparedReceipt = {
  id: 'r',
  spentOn: '2026-12-08',
  amountCents: 12_100,
  supplierName: null,
  invoiceNumber: null,
  repaidOn: null,
};
const matches = (over: Partial<ComparedReceipt>, on: Partial<ComparedInvoice> = {}): boolean =>
  receiptMatches([{ ...invoice, ...on }], [{ ...receipt, ...over }]).length === 1;

describe('receipts that look like a supplier invoice', () => {
  it('takes the same amount with the same number, however it was typed, or the same day', () => {
    expect(matches({ invoiceNumber: 'f2026 018' })).toBe(true);
    expect(matches({ spentOn: '2026-12-10' })).toBe(true);
    // The amount alone, or with another number, says too little.
    expect(matches({})).toBe(false);
    expect(matches({ invoiceNumber: 'F-2026/019' })).toBe(false);
  });

  it('takes another amount only with the same number and supplier', () => {
    const other = { amountCents: 12_000, invoiceNumber: 'F-2026/018' };
    expect(matches({ ...other, supplierName: 'SYNTHETIC hardware' })).toBe(true);
    expect(matches({ ...other, supplierName: 'Synthetic Paint' })).toBe(false);
    expect(matches(other)).toBe(false);
    expect(matches({ amountCents: 12_000, spentOn: '2026-12-10' })).toBe(false);
  });

  it('never compares an empty number', () => {
    expect(matches({ invoiceNumber: '-' }, { number: '/' })).toBe(false);
  });

  it('names the receipt by its day, amount and repayment only', () => {
    const repaid = { ...receipt, spentOn: '2026-12-10', repaidOn: '2026-12-12' };
    expect(receiptMatches([invoice], [repaid])).toEqual([
      {
        invoiceId: 'i',
        receiptId: 'r',
        spentOn: '2026-12-10',
        amountCents: 12_100,
        repaidOn: '2026-12-12',
      },
    ]);
  });
});
