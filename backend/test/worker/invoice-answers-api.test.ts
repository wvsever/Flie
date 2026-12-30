import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { answerThreshold } from '../../src/application/invoice-answers';
import { localDateIn, startOfLocalDay } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC124, ADR 0226: the answer to a supplier's invoice. Synthetic companies and amounts.
const ZONE = 'Europe/Brussels';
const today = localDateIn(new Date(), ZONE);
const SUPPLIER = '0876543270';

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const send = (path: string, method: string, body?: unknown, cookie: string | null = admin) =>
  call(`/api/v1${path}`, { method, cookie, ...(body === undefined ? {} : { body }) });

async function invoice(over: Record<string, unknown> = {}): Promise<string> {
  const id = crypto.randomUUID();
  const saved = await send('/supplier-invoices', 'POST', {
    id,
    kind: 'invoice',
    companyNumber: SUPPLIER,
    supplierName: 'Timber Example (synthetic)',
    number: `SYNTH-${id.slice(0, 8)}`,
    issuedOn: addDays(today, -30),
    dueOn: today,
    netCents: 100_000,
    vatCents: 21_000,
    ...over,
  });
  expect(saved.status, await saved.clone().text()).toBe(201);
  return id;
}
const contested = (over: Record<string, unknown> = {}) => ({
  version: 0,
  answer: 'contested',
  answeredOn: today,
  disputedCents: 24_200,
  letter: 'We dispute two units.\nWe accept the other eight.',
  solvedOn: null,
  ...over,
});
const answer = (id: string, body: unknown, cookie: string | null = admin) =>
  send(`/supplier-invoices/${id}/answer`, 'PUT', body, cookie);
const toPay = async (id: string) =>
  (
    await json<{ documents: { id: string; openCents: number; disputedCents: number }[] }>(
      await send('/supplier-invoices-to-pay', 'GET'),
    )
  ).documents.find((one) => one.id === id);
const counts = async () =>
  json<{ supplierInvoicesDue: number; invoicesUnanswered: number }>(
    await send('/office-reminders', 'GET'),
  );
interface Listed {
  days: number;
  invoices: { id: string; waiting: boolean; disputedNowCents: number; answer: unknown }[];
}
const answers = async () => json<Listed>(await send('/supplier-invoice-answers', 'GET'));
async function chooseDays(days: number): Promise<void> {
  const current = await json<{ version: number }>(await send('/company-choices', 'GET'));
  const saved = await send('/company-choices', 'PUT', {
    ...current,
    invoiceAnswerDays: days,
    version: current.version,
  });
  expect(saved.status, await saved.clone().text()).toBe(200);
}

describe('answers to supplier invoices', () => {
  it('keeps a draft letter, and takes the disputed part out of what is due once it was sent', async () => {
    const before = (await counts()).supplierInvoicesDue;
    const id = await invoice();
    expect((await counts()).supplierInvoicesDue).toBe(before + 1);
    expect((await answer(id, contested({ answeredOn: null }))).status).toBe(200);
    // Not sent, so nothing is contested yet.
    expect(await toPay(id)).toMatchObject({ openCents: 121_000, disputedCents: 0 });
    expect((await answer(id, contested({ version: 1 }))).status).toBe(200);
    expect(await toPay(id)).toMatchObject({ openCents: 121_000, disputedCents: 24_200 });
    expect((await counts()).supplierInvoicesDue).toBe(before + 1);
    // All of it in dispute: nothing is due.
    expect((await answer(id, contested({ version: 2, disputedCents: 121_000 }))).status).toBe(200);
    expect((await counts()).supplierInvoicesDue).toBe(before);
    // The same again replays, an older version is refused.
    expect((await answer(id, contested({ version: 2, disputedCents: 121_000 }))).status).toBe(200);
    expect((await answer(id, contested({ version: 1 }))).status).toBe(409);
    const audit = await env.DB.prepare(
      `SELECT metadata FROM audit_events WHERE action = 'supplier-invoice.answered' AND resource_id = ?`,
    )
      .bind(id)
      .all<{ metadata: string }>();
    expect(audit.results.map(({ metadata }) => metadata)).toEqual(
      Array(3).fill('{"answer":"contested"}'),
    );
  });

  it('ends the dispute by a credit note, an agreement or an approval, and keeps the letter', async () => {
    const id = await invoice();
    await answer(id, contested());
    const note = await invoice({ kind: 'credit-note', netCents: 10_000, vatCents: 2_100 });
    const settled = await send(`/supplier-invoices/${id}/settlements`, 'POST', {
      id: crypto.randomUUID(),
      paymentId: null,
      creditNoteId: note,
      paidOn: null,
      amountCents: 12_100,
    });
    expect(settled.status).toBe(201);
    expect(await toPay(id)).toMatchObject({ openCents: 108_900, disputedCents: 12_100 });
    expect((await answer(id, contested({ version: 1, solvedOn: today }))).status).toBe(200);
    expect(await toPay(id)).toMatchObject({ disputedCents: 0 });

    const other = await invoice();
    await answer(other, contested());
    const orderId = crypto.randomUUID();
    const ordered = await send('/purchase-orders', 'POST', {
      id: orderId,
      worksiteId: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
      workOrderId: null,
      supplierName: 'Timber Example (synthetic)',
      supplierNumber: null,
      reference: null,
      orderedOn: today,
      expectedOn: null,
      lines: [
        {
          item: 'Beam',
          quantityThousandths: 1000,
          unit: 'piece',
          unitPriceCents: null,
          requestLine: null,
        },
      ],
    });
    expect(ordered.status, await ordered.clone().text()).toBe(201);
    const matched = await send(`/supplier-invoices/${other}/order`, 'PUT', {
      version: 0,
      orders: [{ orderId, lines: [{ orderLine: 1, quantityThousandths: 1000 }] }],
    });
    expect(matched.status, await matched.clone().text()).toBe(200);
    const approved = await send(`/supplier-invoices/${other}/approval`, 'POST', {
      action: 'approve',
      version: 1,
      reason: 'Agreed by telephone',
    });
    expect(approved.status, await approved.clone().text()).toBe(200);
    expect(await toPay(other)).toMatchObject({ disputedCents: 0 });
    expect(await json(await send(`/supplier-invoices/${other}/answer`, 'GET'))).toMatchObject({
      answer: { answer: 'contested', letter: contested().letter },
    });
  });

  it('names an untouched invoice from the day the company chose, and never while that is off', async () => {
    expect(answerThreshold(8, '2027-03-08', ZONE)).toBe(startOfLocalDay('2027-03-01', ZONE));
    // Recorded on 1 March: not yet on the 8th, named on the 9th.
    const recorded = '2027-03-01T09:00:00.000Z';
    expect(recorded < answerThreshold(8, '2027-03-08', ZONE)).toBe(false);
    expect(recorded < answerThreshold(8, '2027-03-09', ZONE)).toBe(true);
    expect(recorded < answerThreshold(0, '2027-12-31', ZONE)).toBe(false);

    const id = await invoice();
    await env.DB.prepare('UPDATE supplier_invoices SET recorded_at = ? WHERE id = ?')
      .bind(`${addDays(today, -9)}T09:00:00.000Z`, id)
      .run();
    expect((await counts()).invoicesUnanswered).toBe(0);
    expect((await answers()).invoices.some((one) => one.waiting)).toBe(false);
    await chooseDays(8);
    const waiting = (await counts()).invoicesUnanswered;
    expect(waiting).toBeGreaterThan(0);
    const listed = await answers();
    expect(listed.days).toBe(8);
    expect(listed.invoices.filter((one) => one.waiting)).toHaveLength(waiting);
    expect(listed.invoices.find((one) => one.id === id)).toMatchObject({ waiting: true });
    // A draft was not sent; "nothing to object" is an answer.
    await answer(id, contested({ answeredOn: null }));
    expect((await counts()).invoicesUnanswered).toBe(waiting);
    expect((await answer(id, { version: 1, answer: 'agreed', answeredOn: today })).status).toBe(
      200,
    );
    expect((await counts()).invoicesUnanswered).toBe(waiting - 1);
    expect((await answers()).invoices.find((one) => one.id === id)).toMatchObject({
      waiting: false,
      answer: { answer: 'agreed', version: 2 },
    });
  });

  it('refuses what cannot be, takes an answer back, and is for administrators only', async () => {
    const id = await invoice();
    for (const [over, field] of [
      [{ disputedCents: 121_001 }, 'disputedCents'],
      [{ disputedCents: 0 }, 'disputedCents'],
      [{ letter: ' ' }, 'letter'],
      [{ letter: `a${String.fromCharCode(7)}b` }, 'letter'],
      [{ answeredOn: addDays(today, 1) }, 'answeredOn'],
      [{ answeredOn: addDays(today, -31) }, 'answeredOn'],
      [{ answeredOn: null, solvedOn: today }, 'solvedOn'],
      [{ solvedOn: addDays(today, 1) }, 'solvedOn'],
      [{ answer: 'agreed', answeredOn: null }, 'answeredOn'],
      [{ answer: 'maybe' }, 'answer'],
      [{ version: -1 }, 'version'],
    ] as const) {
      const refused = await answer(id, contested(over));
      expect([refused.status, (await json<{ field: string }>(refused)).field]).toEqual([
        422,
        field,
      ]);
    }
    expect((await answer(id, contested({ version: 3 }))).status).toBe(409);
    const note = await invoice({ kind: 'credit-note' });
    expect((await answer(note, contested())).status).toBe(404);
    expect((await answer(id, contested())).status).toBe(200);
    for (const who of [DEMO.employee, DEMO.supervisor]) {
      const cookie = await signIn(who);
      expect((await answer(id, contested({ version: 1 }), cookie)).status).toBe(403);
      expect((await send(`/supplier-invoices/${id}/answer`, 'GET', undefined, cookie)).status).toBe(
        403,
      );
      expect((await send('/supplier-invoice-answers', 'GET', undefined, cookie)).status).toBe(403);
    }
    expect((await answer(id, contested({ version: 1 }), null)).status).toBe(401);
    expect((await send(`/supplier-invoices/${id}/answer?version=9`, 'DELETE')).status).toBe(409);
    expect((await send(`/supplier-invoices/${id}/answer?version=1`, 'DELETE')).status).toBe(200);
    expect((await send(`/supplier-invoices/${id}/answer?version=1`, 'DELETE')).status).toBe(200);
    // With an answer it can still be removed as before.
    await answer(id, contested());
    expect((await send(`/supplier-invoices/${id}`, 'DELETE')).status).toBe(200);
  });
});
