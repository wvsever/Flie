import { describe, expect, it } from 'vitest';
import {
  compareInvoice,
  invoiceDiffers,
  readInvoiceApproval,
  readInvoiceMatch,
  type ComparedPart,
  type OrderPart,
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
interface Document extends OrderPart {
  readonly netCents: number;
}
const document = (over: Partial<Document> = {}): Document => ({
  kind: 'invoice',
  netCents: 12_500,
  lines: [{ orderLine: 1, quantityThousandths: 10_000 }],
  ...over,
});
/** A document on one order. */
const compare = (
  one: Document,
  others: ComparedPart['others'],
  on: ComparedPart['order'],
  delivered: ComparedPart['delivered'],
) => compareInvoice(one, [{ lines: one.lines, others, order: on, delivered }]);
const eight = [{ orderLine: 1, quantityThousandths: 8_000 }];

describe('a received invoice against its order (BC13)', () => {
  it('names the line of which more was invoiced than arrived', () => {
    const comparison = compare(document(), [], order, eight);
    expect(comparison).toEqual({
      excess: [[{ orderLine: 1, invoicedThousandths: 10_000, receivedThousandths: 8_000 }]],
      expectedCents: 12_500,
      amountDiffers: false,
    });
    expect(invoiceDiffers(comparison)).toBe(true);
  });

  it('counts the other documents of the order: a second invoice adds, a credit note settles', () => {
    const two = [{ orderLine: 1, quantityThousandths: 2_000 }];
    const credit = document({ kind: 'credit-note', netCents: 2_500, lines: two });
    expect(invoiceDiffers(compare(document(), [credit], order, eight))).toBe(false);
    expect(invoiceDiffers(compare(credit, [document()], order, eight))).toBe(false);
    const rest = document({ netCents: 2_500, lines: two });
    const first = document({ netCents: 10_000, lines: eight });
    expect(compare(rest, [first], order, eight).excess[0]).toHaveLength(1);
  });

  it('compares the amount with the order’s prices, a cent per line apart for rounding', () => {
    const ten = [{ orderLine: 1, quantityThousandths: 10_000 }];
    const amount = (netCents: number) =>
      compare(document({ netCents }), [], order, ten).amountDiffers;
    expect([12_499, 12_501, 12_498, 12_502].map(amount)).toEqual([false, false, true, true]);
  });

  it('does not judge the amount while a price is missing', () => {
    const [boards, screws] = order.lines;
    if (boards === undefined || screws === undefined) throw new Error('fixture');
    const unpriced = { lines: [{ ...boards, unitPriceCents: null }, screws] };
    expect(compare(document({ netCents: 99 }), [], unpriced, eight)).toMatchObject({
      expectedCents: null,
      amountDiffers: false,
    });
  });

  it('compares one amount with all orders, and the quantities with their own order (BC13)', () => {
    const two = [{ orderLine: 1, quantityThousandths: 2_000 }];
    const parts = [
      { lines: eight, others: [], order, delivered: eight },
      { lines: two, others: [], order, delivered: [] },
    ];
    expect(compareInvoice({ kind: 'invoice', netCents: 12_500 }, parts)).toEqual({
      excess: [[], [{ orderLine: 1, invoicedThousandths: 2_000, receivedThousandths: 0 }]],
      expectedCents: 12_500,
      amountDiffers: false,
    });
    expect(compareInvoice({ kind: 'invoice', netCents: 10_000 }, parts).amountDiffers).toBe(true);
  });

  it('refuses a match without orders, with too many or with one twice', () => {
    const lines = [{ orderLine: 1, quantityThousandths: 1_000 }];
    const read = (ids: string[]) =>
      readInvoiceMatch({ version: 0, orders: ids.map((orderId) => ({ orderId, lines })) });
    expect(read([])).toMatchObject({ ok: false, reason: 'count' });
    expect(read(Array.from({ length: 21 }, (_, index) => `o${String(index)}`))).toMatchObject({
      reason: 'count',
    });
    expect(read(['o1', 'o1'])).toMatchObject({ field: 'orderId', reason: 'duplicate' });
    expect(read(['o1', 'o2'])).toMatchObject({ ok: true });
  });

  it('refuses a match without quantities, or with one line twice', () => {
    const line = { orderLine: 1, quantityThousandths: 1_000 };
    const read = (lines: unknown) =>
      readInvoiceMatch({ version: 0, orders: [{ orderId: 'o1', lines }] });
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
