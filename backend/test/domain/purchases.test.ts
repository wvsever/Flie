import { describe, expect, it } from 'vitest';
import {
  noteKey,
  readDelivery,
  readPurchaseDecision,
  readPurchaseOrder,
  readPurchaseRequest,
} from '../../src/domain/purchases';

const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const REQUEST = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const TODAY = '2026-12-23';
const line = { item: ' Cement  bag ', quantityThousandths: 10_000, unit: 'bag' };
const problem = (read: { ok: boolean; problem?: unknown }): unknown => read.problem;

describe('a purchase request', () => {
  it('trims text and keeps its lines in order', () => {
    const read = readPurchaseRequest({ worksiteId: SITE, note: '  ', lines: [line] });
    expect(read).toEqual({
      ok: true,
      value: {
        worksiteId: SITE,
        workOrderId: null,
        neededOn: null,
        note: null,
        lines: [{ item: 'Cement bag', quantityThousandths: 10_000, unit: 'bag' }],
      },
    });
  });

  it('needs between 1 and 30 lines, each with an item, a quantity and a known unit', () => {
    const lines = (value: unknown): unknown =>
      problem(readPurchaseRequest({ worksiteId: SITE, lines: value }));
    expect(lines([])).toEqual({ field: 'lines', reason: 'required' });
    expect(lines(new Array(31).fill(line))).toEqual({ field: 'lines', reason: 'too-many' });
    expect(lines([{ ...line, item: '' }])).toEqual({ field: 'lines', reason: 'item' });
    expect(lines([{ ...line, quantityThousandths: 0.5 }])).toEqual({
      field: 'lines',
      reason: 'quantity',
    });
    expect(lines([{ ...line, unit: 'pallet' }])).toEqual({ field: 'lines', reason: 'unit' });
  });
});

describe('an order', () => {
  const order = {
    requestId: REQUEST,
    requestVersion: 1,
    supplierName: 'Example Building Supplies (demo)',
    orderedOn: TODAY,
    lines: [{ ...line, unitPriceCents: 645, requestLine: 1 }],
  };

  it('takes its site from the request and checks the supplier number', () => {
    const read = readPurchaseOrder({ ...order, supplierNumber: 'BE 0123.456.749' }, TODAY);
    expect(read).toMatchObject({
      ok: true,
      value: { worksiteId: null, supplierNumber: '0123456749', completesRequest: false },
    });
    expect(problem(readPurchaseOrder({ ...order, supplierNumber: '0123456789' }, TODAY))).toEqual({
      field: 'supplierNumber',
      reason: 'check-digits',
    });
  });

  it('needs a site without a request, and a day that is not later than today', () => {
    expect(problem(readPurchaseOrder({ ...order, requestId: null }, TODAY))).toEqual({
      field: 'worksiteId',
      reason: 'uuid',
    });
    expect(problem(readPurchaseOrder({ ...order, orderedOn: '2026-12-24' }, TODAY))).toEqual({
      field: 'orderedOn',
      reason: 'future',
    });
    expect(problem(readPurchaseOrder({ ...order, expectedOn: '2026-12-22' }, TODAY))).toEqual({
      field: 'expectedOn',
      reason: 'before-order',
    });
  });

  it('refuses a price that is not whole cents, or a request line without a request', () => {
    expect(
      problem(readPurchaseOrder({ ...order, lines: [{ ...line, unitPriceCents: 6.45 }] }, TODAY)),
    ).toEqual({ field: 'lines', reason: 'price' });
    expect(
      problem(readPurchaseOrder({ ...order, requestId: null, worksiteId: SITE }, TODAY)),
    ).toEqual({ field: 'lines', reason: 'request-line' });
  });
});

describe('a delivery', () => {
  const read = (lines: unknown): ReturnType<typeof readDelivery> =>
    readDelivery({ deliveredOn: TODAY, lines }, TODAY);

  it('may say that a line did not come along, but not that nothing came', () => {
    expect(
      read([
        { orderLine: 2, quantityThousandths: 0 },
        { orderLine: 1, quantityThousandths: 8000 },
      ]),
    ).toMatchObject({ ok: true, value: { lines: [{ orderLine: 1 }, { orderLine: 2 }] } });
    expect(problem(read([{ orderLine: 1, quantityThousandths: 0 }]))).toEqual({
      field: 'lines',
      reason: 'nothing',
    });
  });

  it('names each order line at most once', () => {
    const one = { orderLine: 1, quantityThousandths: 1000 };
    expect(problem(read([one, one]))).toEqual({ field: 'lines', reason: 'repeated' });
  });

  it('recognises the same note number however it was typed', () => {
    expect(noteKey('BL 2026-114')).toBe('BL2026114');
    expect(noteKey('bl2026/114')).toBe('BL2026114');
    expect(noteKey(' - ')).toBeNull();
    expect(noteKey(null)).toBeNull();
  });
});

it('asks a reason only for the actions that need one', () => {
  const read = (action: string): ReturnType<typeof readPurchaseDecision> =>
    readPurchaseDecision({ action, version: 1 }, ['close', 'cancel'], ['cancel']);
  expect(read('close')).toMatchObject({ ok: true, value: { reason: null } });
  expect(problem(read('cancel'))).toEqual({ field: 'reason', reason: 'required' });
  expect(problem(read('open'))).toEqual({ field: 'action', reason: 'unknown' });
});
