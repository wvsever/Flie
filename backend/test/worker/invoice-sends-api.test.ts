import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { eInvoiceProvider } from '../../src/worker/e-invoice-provider';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';
import { file, issuedInvoice as invoice, SELLER } from '../support/e-invoices';

// BC38, ADR 0184: an issued invoice handed to the company's own Peppol provider. Only the mock
// exists; synthetic invoices and company numbers, and nothing leaves the test.
const MOCK = { EINVOICE_PROVIDER: 'mock' } as const;

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

interface Sent {
  id: string;
  state: string;
  failure: string | null;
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
    expect(listed).toMatchObject({
      provider: { kind: 'mock' },
      sends: [{ id: key, state: 'delivered' }],
    });
    expect(JSON.stringify(listed)).not.toContain('<cbc:');
    const kept = await call(`/api/v1/invoice-sends/${key}/file`, { cookie: admin });
    expect(await json(kept)).toEqual({ xml });

    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'invoice.e-invoice-sent' ORDER BY rowid",
    ).all<{ metadata: string }>();
    expect(audit.results.map((row) => row.metadata)).toEqual([
      '{"state":"unconfirmed","test":false}',
      '{"state":"sent","test":false}',
      '{"state":"delivered","test":false}',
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

  it('uses the mock on a loopback host only', async () => {
    const provider = (settings: Record<string, string>, host: string) =>
      eInvoiceProvider({ DB: env.DB, ...settings }, host, null);
    expect((await provider(MOCK, 'localhost'))?.name).toBe('mock');
    expect(await provider(MOCK, 'flie.example.invalid')).toBeNull();
    expect(await provider({ EINVOICE_PROVIDER: 'other' }, 'localhost')).toBeNull();
    expect(await provider({}, 'localhost')).toBeNull();
  });
});
