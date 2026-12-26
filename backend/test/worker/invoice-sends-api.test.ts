import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { eInvoiceProvider } from '../../src/worker/e-invoice-provider';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC38, ADR 0184: an issued invoice handed to the company's own Peppol provider. Only the mock
// exists; synthetic invoices and company numbers, and nothing leaves the test.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const SELLER = '0999999922';
const CUSTOMER = '0888888895';
const MOCK = { EINVOICE_PROVIDER: 'mock' } as const;

let admin = '';
let sequence = 0;
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  sequence = 0;
});

interface Sent {
  id: string;
  state: string;
  failure: string | null;
}

async function invoice(state: 'issued' | 'draft' = 'issued', credits: string | null = null) {
  const id = crypto.randomUUID();
  sequence += 1;
  const number = `SYNTH-${String(sequence)}`;
  const sign = credits === null ? 1 : -1;
  const issued = state === 'issued';
  await env.DB.prepare(
    `INSERT INTO invoices (id, kind, project_id, credits_invoice_id, bill_to_name,
       bill_to_vat_number, state, number_year, number_sequence, number, issued_on, net_cents,
       tax_cents, gross_cents, seller_name, seller_address, seller_vat_number, created_by,
       created_at, updated_at)
     SELECT ?1, ?2, ?3, ?4, 'Customer Example (synthetic)', 'BE ' || ?5, ?6, ?7, ?8, ?9, ?10, ?11,
       ?12, ?13, 'Company Example (synthetic)', '', 'BE ' || ?14, id, '2026-12-01', '2026-12-01'
     FROM users ORDER BY id LIMIT 1`,
  )
    .bind(
      id,
      credits === null ? 'invoice' : 'credit-note',
      PROJECT,
      credits,
      CUSTOMER,
      state,
      issued ? 2026 : null,
      issued ? sequence : null,
      issued ? number : null,
      issued ? '2026-12-01' : null,
      issued ? sign * 10_000 : null,
      issued ? sign * 2_100 : null,
      issued ? sign * 12_100 : null,
      SELLER,
    )
    .run();
  return { id, number };
}

/** The parts of a file the server reads; the browser's tests hold the whole format. */
function file(
  number: string,
  over: { root?: string; receiver?: string; net?: string; reference?: string; day?: string } = {},
): string {
  const root = over.root ?? 'Invoice';
  const line = (name: string, value: string, attributes = '') =>
    `<cbc:${name}${attributes}>${value}</cbc:${name}>`;
  const euro = ' currencyID="EUR"';
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<${root} xmlns="urn:example">`,
    line('ID', number),
    line('IssueDate', over.day ?? '2026-12-01'),
    line('BuyerReference', over.reference ?? 'Order 7'),
    line('EndpointID', SELLER, ' schemeID="0208"'),
    line('EndpointID', over.receiver ?? CUSTOMER, ' schemeID="0208"'),
    line('TaxAmount', '21.00', euro),
    line('TaxAmount', '21.00', euro),
    line('TaxExclusiveAmount', over.net ?? '100.00', euro),
    line('PayableAmount', '121.00', euro),
    `</${root}>`,
    '',
  ].join('\n');
}

const path = (invoiceId: string) => `/api/v1/invoices/${invoiceId}/sends`;
const send = (
  invoiceId: string,
  xml: string,
  over: { id?: string; cookie?: string | null; env?: Record<string, string> } = {},
) =>
  call(path(invoiceId), {
    method: 'POST',
    cookie: over.cookie === undefined ? admin : over.cookie,
    body: { id: over.id ?? crypto.randomUUID(), xml },
    env: over.env ?? MOCK,
  });
const followUp = (id: string, settings: Record<string, string> = MOCK) =>
  call(`/api/v1/invoice-sends/${id}/follow-up`, {
    method: 'POST',
    cookie: admin,
    body: {},
    env: settings,
  });
const sent = async (response: Response): Promise<Sent> =>
  ((await json(response)) as unknown as { send: Sent }).send;

/** How many the Overview says did not go out (ADR 0171). */
const notSent = async (): Promise<unknown> =>
  (
    await json<{ invoicesNotSent: number }>(
      await call('/api/v1/office-reminders', { cookie: admin }),
    )
  ).invoicesNotSent;

describe('invoices sent over Peppol', () => {
  it('sends an invoice once, says when it arrived and keeps the file as it went', async () => {
    const { id, number } = await invoice();
    const xml = file(number);
    const key = crypto.randomUUID();
    const first = await send(id, xml, { id: key });
    expect(first.status).toBe(201);
    expect(await sent(first)).toMatchObject({ id: key, state: 'sent', failure: null });

    // A repeated request is the same send; another one is refused.
    expect((await send(id, xml, { id: key })).status).toBe(200);
    expect((await send(id, file(number, { reference: 'x' }), { id: key })).status).toBe(409);
    const second = await send(id, xml);
    expect(second.status).toBe(409);
    expect(await json(second)).toMatchObject({ reason: 'already-sent' });

    expect(await json(await followUp(key))).toMatchObject({ state: 'delivered' });
    const listed = await json(await call(path(id), { cookie: admin, env: MOCK }));
    expect(listed).toMatchObject({ provider: 'mock', sends: [{ id: key, state: 'delivered' }] });
    expect(JSON.stringify(listed)).not.toContain('<cbc:');
    const kept = await call(`/api/v1/invoice-sends/${key}/file`, { cookie: admin });
    expect(await json(kept)).toEqual({ xml });

    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'invoice.e-invoice-sent' ORDER BY rowid",
    ).all<{ metadata: string }>();
    expect(audit.results.map((row) => row.metadata)).toEqual([
      '{"state":"unconfirmed"}',
      '{"state":"sent"}',
      '{"state":"delivered"}',
    ]);
  });

  it('never calls an invoice sent when no answer came, and offers the same one again', async () => {
    const { id, number } = await invoice();
    const xml = file(number, { reference: 'MOCK-OUTAGE' });
    const lost = await sent(await send(id, xml));
    expect(lost).toMatchObject({ state: 'unconfirmed', failure: 'unavailable' });
    // It may have arrived, so no second one goes out.
    expect((await send(id, xml)).status).toBe(409);
    expect(await notSent()).toBe(1);
    expect(await json(await followUp(lost.id))).toMatchObject({
      id: lost.id,
      state: 'sent',
      failure: null,
    });
    expect(await notSent()).toBe(0);
  });

  it('lets a refused invoice go again, at once or after it was returned', async () => {
    const { id, number } = await invoice();
    expect(await sent(await send(id, file(number, { reference: 'MOCK-UNKNOWN' })))).toMatchObject({
      state: 'refused',
      failure: 'unknown-receiver',
    });
    expect(await sent(await send(id, file(number, { reference: 'MOCK-REJECT' })))).toMatchObject({
      state: 'refused',
      failure: 'rejected',
    });
    expect(await notSent()).toBe(1);
    const returned = await sent(await send(id, file(number, { reference: 'MOCK-RETURNED' })));
    expect(returned.state).toBe('sent');
    expect(await json(await followUp(returned.id))).toMatchObject({ state: 'refused' });
    expect(await sent(await send(id, file(number)))).toMatchObject({ state: 'sent' });
    expect(await notSent()).toBe(0);
  });

  it('sends a credit note, whose amounts are positive in the file', async () => {
    const original = await invoice();
    const credit = await invoice('issued', original.id);
    expect((await send(credit.id, file(credit.number))).status).toBe(422);
    const answer = await send(credit.id, file(credit.number, { root: 'CreditNote' }));
    expect(await sent(answer)).toMatchObject({ state: 'sent' });
  });

  it('refuses a file that does not state the invoice as issued', async () => {
    const { id, number } = await invoice();
    for (const [xml, reason] of [
      ['not a file', 'not-a-file'],
      [file(number).replace('<cbc:ID>', '<!-- x --><cbc:ID>'), 'not-a-file'],
      [file('SYNTH-99'), 'number'],
      [file(number, { day: '2026-12-02' }), 'date'],
      [file(number, { receiver: SELLER }), 'parties'],
      [file(number, { net: '99.00' }), 'amounts'],
    ] as const) {
      const answer = await send(id, xml);
      expect(answer.status).toBe(422);
      expect(await json(answer)).toMatchObject({ field: 'xml', reason });
    }
    const rows = await env.DB.prepare('SELECT count(*) AS n FROM invoice_sends').first();
    expect(rows).toEqual({ n: 0 });
  });

  it('is off without a provider, for a draft, and for anyone but an administrator', async () => {
    const { id, number } = await invoice();
    const off = await send(id, file(number), { env: {} });
    expect(off.status).toBe(409);
    expect(await json(off)).toMatchObject({ reason: 'switched-off' });
    expect(await json(await call(path(id), { cookie: admin }))).toEqual({
      provider: null,
      sends: [],
    });
    const draft = await invoice('draft');
    expect((await send(draft.id, file('x'))).status).toBe(404);

    const mine = await sent(await send(id, file(number)));
    expect((await followUp(mine.id, {})).status).toBe(409);
    const supervisor = await signIn(DEMO.supervisor);
    for (const [cookie, status] of [
      [null, 401],
      [supervisor, 404],
    ] as const) {
      expect((await send(id, file(number), { cookie })).status).toBe(status);
      expect((await call(path(id), { cookie, env: MOCK })).status).toBe(status);
      expect((await call(`/api/v1/invoice-sends/${mine.id}/file`, { cookie })).status).toBe(status);
      const again = await call(`/api/v1/invoice-sends/${mine.id}/follow-up`, {
        method: 'POST',
        cookie,
        body: {},
        env: MOCK,
      });
      expect(again.status).toBe(status);
    }
  });

  it('uses the mock on a loopback host only, and knows no real provider', () => {
    expect(eInvoiceProvider(MOCK, 'localhost')?.name).toBe('mock');
    expect(eInvoiceProvider(MOCK, 'flie.example.invalid')).toBeNull();
    expect(eInvoiceProvider({ EINVOICE_PROVIDER: 'other' }, 'localhost')).toBeNull();
    expect(eInvoiceProvider({}, 'localhost')).toBeNull();
  });
});
