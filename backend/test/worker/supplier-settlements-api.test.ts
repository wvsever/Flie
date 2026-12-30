import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC70, ADR 0135: what settled a supplier's invoice. Synthetic companies and amounts.
const ROOFER = '0876543270';
const ELECTRICIAN = '0102030439';
const today = localDateIn(new Date(), 'Europe/Brussels');

let admin = '';
let sequence = 0;
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  sequence = 0;
});

async function document(over: Record<string, unknown> = {}): Promise<string> {
  const id = crypto.randomUUID();
  sequence += 1;
  const saved = await call('/api/v1/supplier-invoices', {
    method: 'POST',
    cookie: admin,
    body: {
      id,
      kind: 'invoice',
      companyNumber: ROOFER,
      supplierName: 'Roofing Example (synthetic)',
      number: `SYNTH-${String(sequence)}`,
      issuedOn: addDays(today, -30),
      dueOn: today,
      netCents: 100_000,
      vatCents: 0,
      ...over,
    },
  });
  expect(saved.status, await saved.clone().text()).toBe(201);
  return id;
}
async function payment(over: Record<string, unknown> = {}): Promise<string> {
  const id = crypto.randomUUID();
  const saved = await call('/api/v1/counterparty-payments', {
    method: 'POST',
    cookie: admin,
    body: { id, companyNumber: ROOFER, paidOn: today, amountCents: 100_000, ...over },
  });
  expect(saved.status, await saved.clone().text()).toBe(201);
  return id;
}
const link = (over: Record<string, unknown>) => ({
  id: crypto.randomUUID(),
  paymentId: null,
  creditNoteId: null,
  paidOn: null,
  amountCents: 100_000,
  ...over,
});
const settle = (invoiceId: string, body: unknown, cookie: string | null = admin) =>
  call(`/api/v1/supplier-invoices/${invoiceId}/settlements`, { method: 'POST', cookie, body });
const remove = (id: string, cookie: string | null = admin) =>
  call(`/api/v1/supplier-invoice-settlements/${id}`, { method: 'DELETE', cookie });
interface ToPay {
  documents: { id: string; openCents: number; heldCents: number }[];
  settlements: { id: string; on: string; cancelled: boolean }[];
  payments: { paymentId: string; totalCents: number; leftCents: number }[];
  truncated: boolean;
}
const list = async () =>
  json<ToPay>(await call('/api/v1/supplier-invoices-to-pay', { cookie: admin }));
const open = async (): Promise<Record<string, number>> =>
  Object.fromEntries((await list()).documents.map((row) => [row.id, row.openCents]));
const due = async () =>
  (
    await json<{ supplierInvoicesDue: number }>(
      await call('/api/v1/office-reminders', { cookie: admin }),
    )
  ).supplierInvoicesDue;
const reasonOf = async (response: Response): Promise<unknown[]> => {
  const problem = await json<{ field?: string; reason?: string }>(response);
  return [response.status, problem.field, problem.reason];
};

describe('what settled a supplier invoice', () => {
  it('links one payment to two invoices, in parts, and no more than there is', async () => {
    const [first, second] = [await document(), await document()];
    const paid = await payment({ amountCents: 150_000 });
    expect((await list()).payments).toMatchObject([
      { paymentId: paid, totalCents: 150_000, leftCents: 150_000 },
    ]);
    const one = link({ paymentId: paid });
    expect((await settle(first, one)).status).toBe(201);
    expect((await settle(first, one)).status).toBe(200);
    expect(await reasonOf(await settle(first, { ...one, amountCents: 1 }))).toEqual([
      409,
      undefined,
      'mutation-reused',
    ]);
    expect(await reasonOf(await settle(second, link({ paymentId: paid })))).toEqual([
      422,
      'amountCents',
      'over-payment',
    ]);
    expect(await reasonOf(await settle(first, link({ paidOn: today, amountCents: 1 })))).toEqual([
      422,
      'amountCents',
      'over-invoice',
    ]);
    expect((await settle(second, link({ paymentId: paid, amountCents: 50_000 }))).status).toBe(201);
    expect(await open()).toEqual({ [first]: 0, [second]: 50_000 });
    expect((await list()).payments).toEqual([]);
    expect(await due()).toBe(1);
    expect((await settle(second, link({ paidOn: today, amountCents: 50_000 }))).status).toBe(201);
    expect(await due()).toBe(0);

    expect((await remove(one.id)).status).toBe(200);
    expect((await remove(one.id)).status).toBe(404);
    expect((await open())[first]).toBe(100_000);
    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE action LIKE 'supplier-invoice.settle%' ORDER BY rowid",
    ).all<{ action: string; metadata: string }>();
    expect(audit.results.map((row) => `${row.action} ${row.metadata}`)).toEqual([
      'supplier-invoice.settled {"by":"payment"}',
      'supplier-invoice.settled {"by":"payment"}',
      'supplier-invoice.settled {"by":"day"}',
      'supplier-invoice.settlement-removed {"by":"payment"}',
    ]);
  });

  it('counts what was withheld with the payment', async () => {
    const id = await document();
    const paid = await payment({
      amountCents: 65_000,
      withheld: { rszCents: 35_000, taxCents: 0, rsvzCents: 0 },
    });
    expect((await settle(id, link({ paymentId: paid }))).status).toBe(201);
    expect(await open()).toEqual({ [id]: 0 });
  });

  it('opens the invoice again when its payment turns out not to be made', async () => {
    const id = await document();
    const paid = await payment();
    await settle(id, link({ paymentId: paid }));
    const undone = await call('/api/v1/counterparty-payments', {
      method: 'POST',
      cookie: admin,
      body: {
        id: crypto.randomUUID(),
        companyNumber: ROOFER,
        paidOn: today,
        amountCents: 0,
        corrects: { paymentId: paid, revision: 1 },
      },
    });
    expect(undone.status).toBe(201);
    expect(await open()).toEqual({ [id]: 100_000 });
    expect((await list()).settlements).toMatchObject([{ cancelled: true, on: today }]);
  });

  it('names what the company holds back and counts an invoice only above it (BC68)', async () => {
    const id = await document();
    const other = await document({ dueOn: null });
    const heldId = crypto.randomUUID();
    const send = (path: string, body: unknown) =>
      call(`/api/v1${path}`, { method: 'POST', cookie: admin, body });
    const held = await send('/held-amounts', {
      id: heldId,
      projectId: '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01',
      side: 'theirs',
      party: 'Roofing Example (synthetic)',
      form: 'money',
      amountCents: 10_000,
      rule: 'contract',
      supplierInvoiceId: id,
    });
    expect(held.status, await held.clone().text()).toBe(201);
    const heldOf = async () =>
      Object.fromEntries((await list()).documents.map((row) => [row.id, row.heldCents]));
    expect(await heldOf()).toEqual({ [id]: 10_000, [other]: 0 });
    // Held money stays open, and does not lower what may be linked.
    expect(await open()).toEqual({ [id]: 100_000, [other]: 100_000 });
    expect(await due()).toBe(1);
    await settle(id, link({ paidOn: today, amountCents: 90_000 }));
    expect(await due()).toBe(0);
    const release = {
      id: crypto.randomUUID(),
      part: 'other',
      amountCents: 4_000,
      askedOn: today,
      releasedOn: today,
    };
    expect((await send(`/held-amounts/${heldId}/releases`, release)).status).toBe(201);
    expect(await heldOf()).toEqual({ [id]: 6_000, [other]: 0 });
    expect(await due()).toBe(1);
    expect((await settle(id, link({ paidOn: today, amountCents: 10_000 }))).status).toBe(201);
  });

  it('sets off a credit note of the same supplier once', async () => {
    const id = await document();
    const note = await document({ kind: 'credit-note', netCents: 30_000, dueOn: null });
    expect(await reasonOf(await settle(id, link({ creditNoteId: note })))).toEqual([
      422,
      'amountCents',
      'over-credit-note',
    ]);
    expect((await settle(id, link({ creditNoteId: note, amountCents: 30_000 }))).status).toBe(201);
    expect(await open()).toEqual({ [id]: 70_000, [note]: 0 });
    // Nothing is left of it to pay back.
    expect(await reasonOf(await settle(note, link({ paidOn: today, amountCents: 1 })))).toEqual([
      422,
      'amountCents',
      'over-credit-note',
    ]);
  });

  it('closes a credit note that the supplier paid back, in part or whole', async () => {
    const id = await document();
    const note = await document({ kind: 'credit-note', netCents: 30_000, dueOn: null });
    const paid = await payment();
    for (const source of [{ paymentId: paid }, { creditNoteId: note }])
      expect(await reasonOf(await settle(note, link({ ...source, amountCents: 1_000 })))).toEqual([
        422,
        'paidOn',
        'refund-day',
      ]);
    const back = link({ paidOn: today, amountCents: 20_000 });
    expect((await settle(note, back)).status).toBe(201);
    expect((await settle(note, back)).status).toBe(200);
    expect(await open()).toEqual({ [id]: 100_000, [note]: 10_000 });
    // What was paid back can no longer be set off against an invoice.
    expect(
      await reasonOf(await settle(id, link({ creditNoteId: note, amountCents: 10_001 }))),
    ).toEqual([422, 'amountCents', 'over-credit-note']);
    expect((await settle(id, link({ creditNoteId: note, amountCents: 10_000 }))).status).toBe(201);
    expect(await open()).toEqual({ [id]: 90_000, [note]: 0 });
    expect((await remove(back.id)).status).toBe(200);
    expect(await open()).toEqual({ [id]: 90_000, [note]: 20_000 });
  });

  it('refuses what cannot be right', async () => {
    const id = await document();
    const elsewhere = await payment({ companyNumber: ELECTRICIAN });
    const otherNote = await document({ kind: 'credit-note', companyNumber: ELECTRICIAN });
    for (const [change, field, reason] of [
      [{}, 'paymentId', 'one-source'],
      [{ paidOn: today, paymentId: elsewhere }, 'paymentId', 'one-source'],
      [{ paidOn: addDays(today, 1) }, 'paidOn', 'future'],
      [{ paidOn: 'soon' }, 'paidOn', 'date'],
      [{ paidOn: today, amountCents: 0 }, 'amountCents', 'range'],
      [{ paidOn: today, id: 'x' }, 'id', 'uuid'],
      [{ paymentId: elsewhere }, 'paymentId', 'other-company'],
      [{ paymentId: crypto.randomUUID() }, 'paymentId', 'unknown'],
      [{ creditNoteId: otherNote }, 'creditNoteId', 'other-company'],
      [{ creditNoteId: id }, 'creditNoteId', 'unknown'],
    ] as const)
      expect(await reasonOf(await settle(id, link(change)))).toEqual([422, field, reason]);
    expect((await settle(crypto.randomUUID(), link({ paidOn: today }))).status).toBe(404);
  });

  it('refuses supervisors, workers and visitors', async () => {
    const id = await document();
    const one = link({ paidOn: today });
    await settle(id, one);
    for (const [cookie, status] of [
      [await signIn(DEMO.supervisor), 403],
      [await signIn(DEMO.employee), 403],
      [null, 401],
    ] as const) {
      expect((await call('/api/v1/supplier-invoices-to-pay', { cookie })).status).toBe(status);
      expect((await settle(id, link({ paidOn: today }), cookie)).status).toBe(status);
      expect((await remove(one.id, cookie)).status).toBe(status);
    }
  });

  it('goes with the invoice, the company’s payments and the years for payments', async () => {
    const count = async () =>
      (
        await env.DB.prepare('SELECT count(*) AS n FROM supplier_invoice_settlements').first<{
          n: number;
        }>()
      )?.n;
    const id = await document();
    const paid = await payment();
    await settle(id, link({ paymentId: paid }));
    const deleted = await call('/api/v1/counterparty-payment-deletions', {
      method: 'POST',
      cookie: admin,
      body: { companyNumber: ROOFER },
    });
    expect(deleted.status).toBe(200);
    expect(await count()).toBe(0);
    expect(await open()).toEqual({ [id]: 100_000 });

    await settle(id, link({ paidOn: today }));
    expect(
      (await call(`/api/v1/supplier-invoices/${id}`, { method: 'DELETE', cookie: admin })).status,
    ).toBe(200);
    expect(await count()).toBe(0);

    const past = `${String(Number(today.slice(0, 4)) - 9)}-06-01`;
    const old = await document({ issuedOn: past, dueOn: null });
    const oldPayment = await payment();
    await settle(old, link({ paymentId: oldPayment, amountCents: 60_000 }));
    const recent = await document();
    await settle(recent, link({ paymentId: oldPayment, amountCents: 40_000 }));
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );
    expect(await open()).toEqual({ [recent]: 60_000 });
    expect(await count()).toBe(1);
  });
});

// ADR 0179: the file is made in the browser; the server remembers which invoices went into it.
describe('invoices in a payment file', () => {
  const file = (lines: unknown, over: Record<string, unknown> = {}) => ({
    id: crypto.randomUUID(),
    payOn: today,
    lines,
    ...over,
  });
  const make = (body: unknown, cookie: string | null = admin) =>
    call('/api/v1/supplier-payment-files', { method: 'POST', cookie, body });
  const forget = (id: string, cookie: string | null = admin) =>
    call(`/api/v1/supplier-payment-files/${id}`, { method: 'DELETE', cookie });
  const filed = async () =>
    (
      await json<{ filed: unknown[] }>(
        await call('/api/v1/supplier-invoices-to-pay', { cookie: admin }),
      )
    ).filed;

  it('remembers a file once, settles nothing and forgets it on request', async () => {
    const [first, second] = [await document(), await document()];
    const body = file([
      { invoiceId: first, amountCents: 60_000 },
      { invoiceId: second, amountCents: 100_000 },
    ]);
    expect((await make(body)).status).toBe(201);
    expect((await make(body)).status).toBe(200);
    expect(await reasonOf(await make({ ...body, payOn: addDays(today, 1) }))).toEqual([
      409,
      undefined,
      'mutation-reused',
    ]);
    expect(await filed()).toHaveLength(2);
    expect(await filed()).toContainEqual(
      expect.objectContaining({
        fileId: body.id,
        invoiceId: first,
        amountCents: 60_000,
        payOn: today,
      }),
    );
    expect(await open()).toEqual({ [first]: 100_000, [second]: 100_000 });
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'supplier-invoice.payment-file'",
    ).all<{ metadata: string }>();
    expect(audit.results.map((row) => row.metadata)).toEqual(
      Array(2).fill(JSON.stringify({ fileId: body.id })),
    );
    expect((await forget(body.id)).status).toBe(200);
    expect((await forget(body.id)).status).toBe(404);
    expect(await filed()).toEqual([]);
  });

  it('goes with its invoice', async () => {
    const id = await document();
    await make(file([{ invoiceId: id, amountCents: 1 }]));
    const removed = await call(`/api/v1/supplier-invoices/${id}`, {
      method: 'DELETE',
      cookie: admin,
    });
    expect(removed.status).toBe(200);
    expect(await filed()).toEqual([]);
  });

  it('refuses what cannot be right', async () => {
    const id = await document();
    const note = await document({ kind: 'credit-note', dueOn: null });
    const line = { invoiceId: id, amountCents: 1 };
    for (const [body, field, reason] of [
      [file([]), 'lines', 'range'],
      [file([line, line]), 'lines', 'twice'],
      [file([{ ...line, amountCents: 0 }]), 'amountCents', 'range'],
      [file([{ ...line, amountCents: 100_001 }]), 'amountCents', 'over-invoice'],
      [file([{ ...line, invoiceId: note }]), 'invoiceId', 'unknown'],
      [file([line], { payOn: addDays(today, -1) }), 'payOn', 'past'],
      [file([line], { payOn: 'soon' }), 'payOn', 'date'],
      [file([line], { id: 'x' }), 'id', 'uuid'],
    ] as const)
      expect(await reasonOf(await make(body))).toEqual([422, field, reason]);
  });

  it('refuses supervisors, workers and visitors', async () => {
    const id = await document();
    const body = file([{ invoiceId: id, amountCents: 1 }]);
    for (const [cookie, status] of [
      [await signIn(DEMO.supervisor), 403],
      [await signIn(DEMO.employee), 403],
      [null, 401],
    ] as const) {
      expect((await make(body, cookie)).status).toBe(status);
      expect((await forget(body.id, cookie)).status).toBe(status);
    }
  });
});

describe('receipts that look like an invoice to pay (BC14)', () => {
  const receipt = (state: 'submitted' | 'approved' | 'rejected', invoiceNumber: string | null) => {
    const id = crypto.randomUUID();
    const decided = state === 'submitted' ? null : DEMO.admin;
    return env.DB.prepare(
      `INSERT INTO expense_receipts (id, submitted_by, worksite_id, spent_on, amount_cents,
         category, state, decision_reason, decided_by, decided_at, created_at, submitted_at,
         invoice_number)
       VALUES (?1, ?2, '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01', ?3, 100000, 'tools', ?4, ?5, ?6, ?7,
         ?8, ?8, ?9)`,
    )
      .bind(
        id,
        DEMO.employee,
        addDays(today, -33),
        state,
        state === 'rejected' ? 'Synthetic reason' : null,
        decided,
        decided === null ? null : `${today}T08:00:00Z`,
        `${today}T07:00:00Z`,
        invoiceNumber,
      )
      .run()
      .then(() => id);
  };
  const found = async () =>
    json<{ receipts: Record<string, unknown>[] }>(
      await call('/api/v1/supplier-invoices-to-pay', { cookie: admin }),
    ).then(({ receipts }) => receipts);

  it('names waiting and approved receipts of an open invoice, without the worker', async () => {
    expect(await found()).toEqual([]);
    const invoiceId = await document({ number: 'SYNTH-2026/7' });
    await receipt('approved', null);
    await receipt('rejected', 'SYNTH-2026/7');
    expect(await found()).toEqual([]);
    const ids = [
      await receipt('approved', 'synth 2026 7'),
      await receipt('submitted', 'SYNTH-20267'),
    ];
    const listed = await found();
    expect(listed.map(({ receiptId }) => receiptId).sort()).toEqual(ids.sort());
    expect(listed[0]).toEqual({
      invoiceId,
      receiptId: listed[0]?.['receiptId'],
      spentOn: addDays(today, -33),
      amountCents: 100_000,
      repaidOn: null,
    });
    // Once the invoice is settled there is nothing left to pay twice.
    expect((await settle(invoiceId, link({ paidOn: today }))).status).toBe(201);
    expect(await found()).toEqual([]);
  });
});
