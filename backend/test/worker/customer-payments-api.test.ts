import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC66, ADR 0133: what customers paid and the reminders sent, a company choice that is off by
// default. Synthetic invoices only; the API issues them elsewhere, so they are written here.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const PATH = '/api/v1/customer-payments';
const today = localDateIn(new Date(), 'Europe/Brussels');
const issued = addDays(today, -40);

let admin = '';
let sequence = 0;
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  sequence = 0;
});

async function invoice(over: Partial<Record<'issuedOn' | 'dueOn' | 'credits', string>> = {}) {
  const id = crypto.randomUUID();
  sequence += 1;
  const cents = over.credits === undefined ? 100_000 : -30_000;
  await env.DB.prepare(
    `INSERT INTO invoices (id, kind, project_id, credits_invoice_id, bill_to_name, state,
       number_year, number_sequence, number, issued_on, due_on, net_cents, tax_cents, gross_cents,
       seller_name, seller_address, created_by, created_at, updated_at)
     SELECT ?1, ?2, ?3, ?4, 'Customer Example (synthetic)', 'issued', 2026, ?5, ?6, ?7, ?8, ?9, 0,
       ?9, 'Company Example (synthetic)', '', id, ?7, ?7 FROM users ORDER BY id LIMIT 1`,
  )
    .bind(
      id,
      over.credits === undefined ? 'invoice' : 'credit-note',
      PROJECT,
      over.credits ?? null,
      sequence,
      `SYNTH-${String(sequence)}`,
      over.issuedOn ?? issued,
      over.dueOn ?? addDays(today, -10),
      cents,
    )
    .run();
  return id;
}
async function choose(customerPayments: boolean): Promise<void> {
  const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
  const saved = await call('/api/v1/company-choices', {
    method: 'PUT',
    cookie: admin,
    body: { ...current, customerPayments },
  });
  expect(saved.status).toBe(200);
}
const entry = (over: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  kind: 'payment',
  happenedOn: today,
  amountCents: 40_000,
  channel: null,
  ...over,
});
const add = (invoiceId: string, body: unknown, cookie: string | null = admin) =>
  call(`/api/v1/invoices/${invoiceId}/payment-entries`, { method: 'POST', cookie, body });
const collect = (invoiceId: string, body: unknown, cookie: string | null = admin) =>
  call(`/api/v1/invoices/${invoiceId}/collection`, { method: 'PUT', cookie, body });
const remove = (id: string, cookie: string | null = admin) =>
  call(`/api/v1/invoice-payment-entries/${id}`, { method: 'DELETE', cookie });
interface Listed {
  enabled: boolean;
  years: number;
  truncated: boolean;
  invoices: { id: string; entries: { id: string }[]; [key: string]: unknown }[];
}
const list = async () => json<Listed>(await call(PATH, { cookie: admin }));
const late = async () =>
  (await json<{ lateInvoices: number }>(await call('/api/v1/office-reminders', { cookie: admin })))
    .lateInvoices;
const overpaid = async () =>
  (
    await json<{ overpaidInvoices: number }>(
      await call('/api/v1/office-reminders', { cookie: admin }),
    )
  ).overpaidInvoices;
const reasonOf = async (response: Response): Promise<unknown[]> => {
  const problem = await json<{ field?: string; reason?: string }>(response);
  return [response.status, problem.field, problem.reason];
};

describe('what customers paid', () => {
  it('is off until an administrator switches it on, and hides but keeps what is there', async () => {
    const id = await invoice();
    expect(await list()).toEqual({ enabled: false, years: 7, invoices: [], truncated: false });
    expect(await reasonOf(await add(id, entry()))).toEqual([409, undefined, 'switched-off']);
    expect(await late()).toBe(0);
    await choose(true);
    const paid = entry();
    expect((await add(id, paid)).status).toBe(201);
    expect(await late()).toBe(1);
    await choose(false);
    expect((await list()).invoices).toEqual([]);
    expect(await late()).toBe(0);
    expect(await reasonOf(await collect(id, { customerKind: 'business', version: 0 }))).toEqual([
      409,
      undefined,
      'switched-off',
    ]);
    expect((await remove(paid.id)).status).toBe(200);
    expect((await remove(paid.id)).status).toBe(404);
  });

  it('counts an invoice paid too much until the money went back', async () => {
    await choose(true);
    const id = await invoice();
    expect((await add(id, entry({ amountCents: 100_000 }))).status).toBe(201);
    expect(await overpaid()).toBe(0);
    // The credit note came after the payment: 300 goes back.
    await invoice({ credits: id });
    expect([await overpaid(), await late()]).toEqual([1, 0]);
    await choose(false);
    expect(await overpaid()).toBe(0);
    await choose(true);
    expect((await add(id, entry({ kind: 'refund', amountCents: 30_000 }))).status).toBe(201);
    expect(await overpaid()).toBe(0);
  });

  it('leaves what the customer holds back out of what is late (BC68, ADR 0172)', async () => {
    await choose(true);
    const id = await invoice();
    const credit = await invoice({ credits: id });
    const held = {
      id: crypto.randomUUID(),
      projectId: PROJECT,
      side: 'ours',
      party: 'Customer Example (synthetic)',
      form: 'money',
      amountCents: 70_000,
      rule: 'contract',
      invoiceId: id,
    };
    const send = (path: string, method: string, body: unknown) =>
      call(`/api/v1${path}`, { method, cookie: admin, body });
    for (const [over, field, reason] of [
      [{ invoiceId: credit }, 'invoiceId', 'unknown'],
      [{ invoiceId: crypto.randomUUID() }, 'invoiceId', 'unknown'],
      [{ projectId: '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a02' }, 'invoiceId', 'unknown'],
      [{ form: 'deposit' }, 'invoiceId', 'not-allowed'],
      [{ side: 'theirs' }, 'invoiceId', 'not-allowed'],
      [{ supplierInvoiceId: id }, 'supplierInvoiceId', 'not-allowed'],
    ] as const)
      expect(await reasonOf(await send('/held-amounts', 'POST', { ...held, ...over }))).toEqual([
        422,
        field,
        reason,
      ]);
    expect(await late()).toBe(1);
    expect((await send('/held-amounts', 'POST', held)).status).toBe(201);
    // 700 is open after the credit note, and all of it is held back.
    expect(await late()).toBe(0);
    expect((await list()).invoices[0]).toMatchObject({ creditedCents: 30_000, heldCents: 70_000 });
    const { amounts } = await json<{ amounts: unknown[] }>(
      await call('/api/v1/held-amounts', { cookie: admin }),
    );
    expect(amounts).toMatchObject([{ invoiceId: id, invoiceNumber: 'SYNTH-1' }]);
    const release = {
      id: crypto.randomUUID(),
      part: 'other',
      amountCents: 20_000,
      askedOn: today,
      releasedOn: today,
    };
    expect((await send(`/held-amounts/${held.id}/releases`, 'POST', release)).status).toBe(201);
    expect((await list()).invoices[0]).toMatchObject({ heldCents: 50_000 });
    expect(await late()).toBe(1);
  });

  it('keeps each entry once, with the credit notes beside it, and audits no amount', async () => {
    await choose(true);
    const id = await invoice();
    await invoice({ credits: id });
    const paid = entry();
    expect((await add(id, paid)).status).toBe(201);
    expect((await add(id, paid)).status).toBe(200);
    expect(await reasonOf(await add(id, { ...paid, amountCents: 1 }))).toEqual([
      409,
      undefined,
      'mutation-reused',
    ]);
    const reminder = entry({ kind: 'reminder', amountCents: null, channel: 'post' });
    expect((await add(id, reminder)).status).toBe(201);
    expect((await add(id, entry({ kind: 'withheld', amountCents: 5_000 }))).status).toBe(201);
    const [listed, ...others] = (await list()).invoices;
    expect(others).toEqual([]);
    expect(listed).toMatchObject({
      id,
      number: 'SYNTH-1',
      grossCents: 100_000,
      creditedCents: 30_000,
      customerKind: 'unknown',
      disputedSince: null,
      version: 0,
    });
    expect(listed?.entries).toHaveLength(3);
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'invoice.payment-entry-added' ORDER BY rowid",
    ).all<{ metadata: string }>();
    expect(audit.results.map((row) => JSON.parse(row.metadata) as unknown)).toEqual([
      { kind: 'payment' },
      { kind: 'reminder' },
      { kind: 'withheld' },
    ]);
  });

  it('counts an invoice as late after its due day, until it is settled or disputed', async () => {
    await choose(true);
    await invoice({ dueOn: today });
    expect(await late()).toBe(0);
    const id = await invoice({ dueOn: addDays(today, -1) });
    expect(await late()).toBe(1);
    // 1 000 euro, less a credit note of 300, 650 paid and 50 withheld: nothing is left.
    await invoice({ credits: id });
    await add(id, entry({ amountCents: 65_000 }));
    expect(await late()).toBe(1);
    await add(id, entry({ kind: 'withheld', amountCents: 5_000 }));
    expect(await late()).toBe(0);
    await add(id, entry({ kind: 'refund', amountCents: 1 }));
    expect(await late()).toBe(1);
    const saved = await collect(id, {
      customerKind: 'consumer',
      disputedSince: today,
      version: 0,
    });
    expect(await json(saved)).toEqual({
      invoiceId: id,
      customerKind: 'consumer',
      disputedSince: today,
      version: 1,
    });
    expect(await late()).toBe(0);
  });

  it('saves the kind of customer against the version read', async () => {
    await choose(true);
    const id = await invoice();
    const body = { customerKind: 'business', disputedSince: null, version: 0 };
    expect((await collect(id, body)).status).toBe(200);
    expect((await collect(id, body)).status).toBe(200);
    expect(await reasonOf(await collect(id, { ...body, customerKind: 'consumer' }))).toEqual([
      409,
      undefined,
      'stale-version',
    ]);
    expect(
      await json(await collect(id, { ...body, customerKind: 'authority', version: 1 })),
    ).toMatchObject({ customerKind: 'authority', version: 2 });
  });

  it('refuses what cannot be right', async () => {
    await choose(true);
    const id = await invoice();
    const note = await invoice({ credits: id });
    const reminder = { kind: 'reminder', amountCents: null, channel: 'electronic' };
    for (const [change, field, reason] of [
      [{ id: 'x' }, 'id', 'uuid'],
      [{ kind: 'gift' }, 'kind', 'unknown'],
      [{ happenedOn: '2026-02-30' }, 'happenedOn', 'date'],
      [{ happenedOn: addDays(today, 1) }, 'happenedOn', 'not-after-today'],
      [{ amountCents: 0 }, 'amountCents', 'range'],
      [{ amountCents: null }, 'amountCents', 'range'],
      [{ channel: 'post' }, 'channel', 'not-allowed'],
      [{ ...reminder, channel: null }, 'channel', 'unknown'],
      [{ ...reminder, amountCents: 1 }, 'amountCents', 'not-allowed'],
      [{ ...reminder, happenedOn: addDays(issued, -1) }, 'happenedOn', 'before-invoice'],
    ] as const)
      expect(await reasonOf(await add(id, entry(change)))).toEqual([422, field, reason]);
    for (const [change, field] of [
      [{ customerKind: 'friend' }, 'customerKind'],
      [{ disputedSince: addDays(issued, -1) }, 'disputedSince'],
      [{ version: -1 }, 'version'],
    ] as const)
      expect(
        (await reasonOf(await collect(id, { customerKind: 'unknown', version: 0, ...change })))[1],
      ).toBe(field);
    // A credit note and an unknown invoice have no payments.
    expect((await add(note, entry())).status).toBe(404);
    expect((await add(crypto.randomUUID(), entry())).status).toBe(404);
    expect((await collect(note, { customerKind: 'unknown', version: 0 })).status).toBe(404);
  });

  it('hides everything from supervisors, workers and visitors', async () => {
    await choose(true);
    const id = await invoice();
    const paid = entry();
    await add(id, paid);
    for (const [cookie, status] of [
      [await signIn(DEMO.supervisor), 404],
      [await signIn(DEMO.employee), 404],
      [null, 401],
    ] as const) {
      expect((await call(PATH, { cookie })).status).toBe(status);
      expect((await add(id, entry(), cookie)).status).toBe(status);
      expect((await collect(id, { customerKind: 'unknown', version: 0 }, cookie)).status).toBe(
        status,
      );
      expect((await remove(paid.id, cookie)).status).toBe(status);
      expect((await call('/api/v1/office-reminders', { cookie })).status).toBe(
        status === 404 ? 403 : 401,
      );
    }
    expect((await list()).invoices[0]?.entries).toHaveLength(1);
  });

  it('goes after the years for payments, once the last entry is that old too', async () => {
    await choose(true);
    const past = (years: number): string => `${String(Number(today.slice(0, 4)) - years)}-06-01`;
    const gone = await invoice({ issuedOn: past(9), dueOn: past(9) });
    const recent = await invoice({ issuedOn: past(9), dueOn: past(9) });
    await add(gone, entry({ happenedOn: past(9) }));
    await collect(gone, { customerKind: 'consumer', disputedSince: null, version: 0 });
    await add(recent, entry({ happenedOn: past(9) }));
    await add(recent, entry());
    // The period keeps running while the choice is off.
    await choose(false);
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );
    await choose(true);
    expect((await list()).invoices.map(({ id, entries }) => [id, entries.length])).toEqual([
      [recent, 2],
    ]);
    const left = await env.DB.prepare('SELECT count(*) AS n FROM invoice_collections').first();
    expect(left).toEqual({ n: 0 });
    // The invoice itself stays.
    expect(await env.DB.prepare('SELECT count(*) AS n FROM invoices').first()).toEqual({ n: 2 });
  });
});
