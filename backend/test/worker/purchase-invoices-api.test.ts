import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC13, ADR 0086 amendment: a received invoice against its purchase order. Synthetic values only.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const today = localDateIn(new Date(), 'Europe/Brussels');

interface View {
  match: { state: string; version: number; reason: string | null; orderId: string } | null;
  order: { id: string } | null;
  others: { number: string }[];
  comparison: {
    lines: { orderLine: number; invoicedThousandths: number; receivedThousandths: number }[];
    expectedCents: number | null;
    amountDiffers: boolean;
  } | null;
}

let admin = '';
let order = '';

const send = (method: string, path: string, body?: unknown, cookie = admin): Promise<Response> =>
  call(`/api/v1${path}`, { method, cookie, body: body as Record<string, unknown> });
const reason = async (response: Response) =>
  [response.status, (await json<{ reason?: string }>(response)).reason] as const;

async function invoice(over: Record<string, unknown> = {}): Promise<string> {
  const id = crypto.randomUUID();
  const response = await send('POST', '/supplier-invoices', {
    id,
    kind: 'invoice',
    companyNumber: '0876.543.270',
    supplierName: 'Building Supplies (synthetic)',
    number: `SYNTH-${id.slice(0, 6)}`,
    issuedOn: today,
    netCents: 12_500,
    vatCents: 2_625,
    ...over,
  });
  expect(response.status).toBe(201);
  return id;
}
const match = (id: string, quantity: number, version = 0) =>
  send('PUT', `/supplier-invoices/${id}/order`, {
    orderId: order,
    version,
    lines: [{ orderLine: 1, quantityThousandths: quantity * 1000 }],
  });
const decide = (id: string, action: string, version: number, why?: string) =>
  send('POST', `/supplier-invoices/${id}/approval`, { action, version, reason: why ?? null });

/** Ten boards of €12.50 ordered, eight delivered. */
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  order = crypto.randomUUID();
  const ordered = await send('POST', '/purchase-orders', {
    id: order,
    worksiteId: HARBOUR,
    workOrderId: null,
    supplierName: 'Building Supplies (synthetic)',
    supplierNumber: '0876.543.270',
    reference: null,
    orderedOn: today,
    expectedOn: null,
    lines: [
      {
        item: 'Plasterboard',
        quantityThousandths: 10_000,
        unit: 'piece',
        unitPriceCents: 1_250,
        requestLine: null,
      },
    ],
  });
  expect(ordered.status).toBe(201);
  const delivered = await send('POST', `/purchase-orders/${order}/deliveries`, {
    id: crypto.randomUUID(),
    deliveredOn: today,
    noteNumber: 'BN-1',
    note: null,
    lines: [{ orderLine: 1, quantityThousandths: 8_000 }],
  });
  expect(delivered.status).toBe(201);
});

describe('supplier invoices against purchase orders', () => {
  it('keeps an invoice for ten unapproved while eight arrived, until a person says why', async () => {
    const id = await invoice();
    expect(await json<View>(await send('GET', `/supplier-invoices/${id}/order`))).toMatchObject({
      match: null,
      comparison: null,
    });
    const matched = await match(id, 10);
    expect(matched.status).toBe(200);
    expect(await json<View>(matched)).toMatchObject({
      match: { state: 'open', version: 1 },
      comparison: {
        lines: [{ orderLine: 1, invoicedThousandths: 10_000, receivedThousandths: 8_000 }],
        expectedCents: 12_500,
        amountDiffers: false,
      },
    });
    expect((await match(id, 10)).status).toBe(200);
    expect(await reason(await match(id, 9))).toEqual([409, 'version-mismatch']);
    expect(await reason(await decide(id, 'approve', 1))).toEqual([422, 'differs']);
    const approved = await decide(id, 'approve', 1, 'Two more come on Friday (synthetic)');
    expect(await json<View>(approved)).toMatchObject({
      match: { state: 'approved', version: 2, reason: 'Two more come on Friday (synthetic)' },
    });
    // Another quantity is another question: it is open again.
    expect(await json<View>(await match(id, 8, 2))).toMatchObject({
      match: { state: 'open', version: 3, reason: null },
      comparison: { lines: [], amountDiffers: true },
    });
  });

  it('settles the difference with a credit note', async () => {
    const id = await invoice();
    await match(id, 10);
    const credit = await invoice({ kind: 'credit-note', netCents: 2_500, vatCents: 525 });
    await match(credit, 2);
    const view = await json<View>(await send('GET', `/supplier-invoices/${id}/order`));
    expect(view.comparison?.lines).toEqual([]);
    expect(view.others).toHaveLength(1);
    expect((await decide(id, 'approve', 1)).status).toBe(200);
    expect((await decide(id, 'approve', 1)).status).toBe(200);
    expect((await decide(credit, 'approve', 1)).status).toBe(200);
  });

  it('notices a second invoice for the same goods, and one with another price', async () => {
    const first = await invoice({ netCents: 10_000 });
    await match(first, 8);
    expect((await decide(first, 'approve', 1)).status).toBe(200);
    const second = await invoice({ netCents: 10_000 });
    expect((await json<View>(await match(second, 8))).comparison?.lines).toHaveLength(1);
    expect(
      await json<View>(await send('DELETE', `/supplier-invoices/${second}/order?version=1`)),
    ).toMatchObject({ match: null });
    const dearer = await invoice({ netCents: 11_000 });
    await send('DELETE', `/supplier-invoices/${first}/order?version=2`);
    expect((await json<View>(await match(dearer, 8))).comparison).toMatchObject({
      lines: [],
      expectedCents: 10_000,
      amountDiffers: true,
    });
  });

  it('is for administrators, and shows supervisors no invoice in the purchases', async () => {
    const id = await invoice();
    await match(id, 10);
    const list = `/purchases?from=${today}&to=${today}`;
    const all = await json<{ invoices: { invoiceId: string }[] }>(await send('GET', list));
    expect(all.invoices.map((each) => each.invoiceId)).toEqual([id]);
    const sam = await signIn(DEMO.supervisor);
    const seen = await json<{ orders: unknown[]; invoices: unknown[] }>(
      await send('GET', list, undefined, sam),
    );
    expect([seen.orders.length, seen.invoices]).toEqual([1, []]);
    for (const response of [
      await send('GET', `/supplier-invoices/${id}/order`, undefined, sam),
      await send('PUT', `/supplier-invoices/${id}/order`, {}, sam),
      await send('POST', `/supplier-invoices/${id}/approval`, {}, sam),
      await send('DELETE', `/supplier-invoices/${id}/order?version=1`, undefined, sam),
    ])
      expect(response.status).toBe(403);
  });

  it('refuses an unknown order or line, a document without an order, and forgets it with the invoice', async () => {
    const id = await invoice();
    expect(await reason(await decide(id, 'approve', 0))).toEqual([409, 'no-order']);
    const unknown = { orderId: crypto.randomUUID(), version: 0 };
    const one = [{ orderLine: 1, quantityThousandths: 1 }];
    const path = `/supplier-invoices/${id}/order`;
    expect(await reason(await send('PUT', path, { ...unknown, lines: one }))).toEqual([
      422,
      'unknown',
    ]);
    const line = { orderId: order, version: 0, lines: [{ ...one[0], orderLine: 2 }] };
    expect(await reason(await send('PUT', path, line))).toEqual([422, 'order-line']);
    await match(id, 10);
    expect((await send('DELETE', `/supplier-invoices/${id}`)).status).toBe(200);
    for (const table of ['supplier_invoice_orders', 'supplier_invoice_order_lines'])
      expect(await env.DB.prepare(`SELECT count(*) AS n FROM ${table}`).first('n')).toBe(0);
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'supplier-invoice.matched'",
    ).all<{ metadata: string }>();
    expect(audit.results).toEqual([{ metadata: '{}' }]);
  });
});
