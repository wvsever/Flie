import { describe, expect, it } from 'vitest';
import {
  compareInvoice,
  invoiceDiffers,
  readInvoiceApproval,
  readInvoiceMatch,
  type MatchedDocument,
} from '../../src/domain/purchase-invoices';

const order = {
  lines: [
    {
      requestLine: null,
      item: 'Boards',
      quantityThousandths: 10_000,
      unit: 'piece' as const,
      unitPriceCents: 1_250,
    },
    {
      requestLine: null,
      item: 'Screws',
      quantityThousandths: 2_000,
      unit: 'piece' as const,
      unitPriceCents: 890,
    },
  ],
};
const document = (over: Partial<MatchedDocument> = {}): MatchedDocument => ({
  kind: 'invoice',
  netCents: 12_500,
  lines: [{ orderLine: 1, quantityThousandths: 10_000 }],
  ...over,
});
const eight = [{ orderLine: 1, quantityThousandths: 8_000 }];

describe('a received invoice against its order (BC13)', () => {
  it('names the line of which more was invoiced than arrived', () => {
    const comparison = compareInvoice(document(), [], order, eight);
    expect(comparison).toEqual({
      lines: [{ orderLine: 1, invoicedThousandths: 10_000, receivedThousandths: 8_000 }],
      expectedCents: 12_500,
      amountDiffers: false,
    });
    expect(invoiceDiffers(comparison)).toBe(true);
  });

  it('counts the other documents of the order: a second invoice adds, a credit note settles', () => {
    const two = [{ orderLine: 1, quantityThousandths: 2_000 }];
    const credit = document({ kind: 'credit-note', netCents: 2_500, lines: two });
    expect(invoiceDiffers(compareInvoice(document(), [credit], order, eight))).toBe(false);
    expect(invoiceDiffers(compareInvoice(credit, [document()], order, eight))).toBe(false);
    const rest = document({ netCents: 2_500, lines: two });
    const first = document({ netCents: 10_000, lines: eight });
    expect(compareInvoice(rest, [first], order, eight).lines).toHaveLength(1);
  });

  it('compares the amount with the order’s prices, a cent per line apart for rounding', () => {
    const ten = [{ orderLine: 1, quantityThousandths: 10_000 }];
    const amount = (netCents: number) =>
      compareInvoice(document({ netCents }), [], order, ten).amountDiffers;
    expect([12_499, 12_501, 12_498, 12_502].map(amount)).toEqual([false, false, true, true]);
  });

  it('does not judge the amount while a price is missing', () => {
    const [boards, screws] = order.lines;
    if (boards === undefined || screws === undefined) throw new Error('fixture');
    const unpriced = { lines: [{ ...boards, unitPriceCents: null }, screws] };
    expect(compareInvoice(document({ netCents: 99 }), [], unpriced, eight)).toMatchObject({
      expectedCents: null,
      amountDiffers: false,
    });
  });

  it('refuses a match without quantities, or with one line twice', () => {
    const line = { orderLine: 1, quantityThousandths: 1_000 };
    const read = (lines: unknown) => readInvoiceMatch({ orderId: 'o1', version: 0, lines });
    expect(read([])).toMatchObject({ ok: false, reason: 'count' });
    expect(read([line, line])).toMatchObject({ ok: false, reason: 'order-line' });
    expect(read([{ ...line, quantityThousandths: 0 }])).toMatchObject({ reason: 'quantity' });
    expect(read([line])).toMatchObject({ ok: true });
  });

  it('keeps a reason only with an approval', () => {
    expect(
      readInvoiceApproval({ action: 'approve', version: 1, reason: '  Rest   Friday ' }),
    ).toMatchObject({ value: { reason: 'Rest Friday' } });
    expect(readInvoiceApproval({ action: 'reopen', version: 1, reason: 'x' })).toMatchObject({
      value: { reason: null },
    });
    expect(
      readInvoiceApproval({ action: 'approve', version: 1, reason: 'x'.repeat(301) }),
    ).toMatchObject({ ok: false, reason: 'length' });
  });
});
