import { env } from 'cloudflare:workers';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { D1OfficeMailLog } from '../../src/worker/adapters/d1-office-mail-log';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';
import { file, issuedInvoice } from '../support/e-invoices';

// BC38, ADR 0205 and 0206: the administrator picks the company's Peppol provider. Every answer of
// a provider is invented; nothing leaves the test.
const PATH = '/api/v1/e-invoice-connection';
const KEYED = { OFFICIAL_ID_KEY: 'AQIDBAUGBwgJCgsMDQ4PEBESExQVFhcYGRobHB0eHyA=' };
const MAIL = { MAIL_PROVIDER: 'mock', MAIL_FROM: 'office@example.invalid' };

let admin = '';
let asked: string[] = [];
let answer: (address: string, init: RequestInit) => Response;
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  asked = [];
  answer = () => Response.json({});
  vi.stubGlobal('fetch', (address: string, init: RequestInit) => {
    asked.push(`${init.method ?? 'GET'} ${address}`);
    return Promise.resolve(answer(address, init));
  });
});
afterEach(() => vi.unstubAllGlobals());

interface View {
  known: { id: string }[];
  connection: Record<string, unknown> | null;
}
const get = async (settings: Record<string, string> = KEYED): Promise<View> =>
  json<View>(await call(PATH, { cookie: admin, env: settings }));
const put = (
  body: object,
  settings: Record<string, string> = KEYED,
  cookie: string | null = admin,
) => call(PATH, { method: 'PUT', cookie, body, env: settings });
const post = (path: string, body: object, settings: Record<string, string> = KEYED) =>
  call(path, { method: 'POST', cookie: admin, body, env: settings });

const SCRADA = {
  provider: 'scrada',
  test: true,
  values: { account: 'c-1' },
  secrets: { apiKey: 'KEY-1', password: 'PASS-1' },
  version: 0,
};
const HAND = { provider: 'hand', label: 'Example Portal', version: 0 };

const sending = async (
  invoiceId: string,
  xml: string,
  settings: Record<string, string> = KEYED,
) => {
  const response = await post(
    `/api/v1/invoices/${invoiceId}/sends`,
    { id: crypto.randomUUID(), xml },
    settings,
  );
  return { status: response.status, body: await json(response) };
};
const listed = async (invoiceId: string, settings: Record<string, string> = KEYED) =>
  json<{ provider: unknown; sends: { id: string; state: string; next: string | null }[] }>(
    await call(`/api/v1/invoices/${invoiceId}/sends`, { cookie: admin, env: settings }),
  );
const settle = (id: string, outcome: string) =>
  post(`/api/v1/invoice-sends/${id}/settle`, { outcome });

describe('choosing a Peppol provider', () => {
  it('stores the keys encrypted, never shows them and keeps them on a later change', async () => {
    expect(await get()).toMatchObject({ connection: null, canKeepKeys: true, canMail: false });
    const saved = await put(SCRADA);
    expect(saved.status).toBe(200);
    const text = await saved.text();
    expect(text).not.toMatch(/KEY-1|PASS-1/);
    const view = JSON.parse(text) as View;
    expect(view.connection).toMatchObject({
      provider: 'scrada',
      label: 'Scrada',
      test: true,
      values: { account: 'c-1' },
      secrets: ['apiKey', 'password'],
      usable: true,
      version: 1,
    });
    const row = await env.DB.prepare('SELECT * FROM e_invoice_connection').first();
    expect(JSON.stringify(row)).not.toMatch(/KEY-1|PASS-1/);
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE resource_type = 'e-invoice-connection'",
    ).first();
    expect(audit).toEqual({ metadata: '{"provider":"scrada","test":true}' });

    // Another account with the same keys; one key typed anew.
    const change = await put({
      ...SCRADA,
      values: { account: 'c-2' },
      secrets: { apiKey: 'KEY-2' },
      version: 1,
    });
    expect(change.status).toBe(200);
    let headers: Record<string, string> = {};
    answer = (_, init) => {
      headers = init.headers as Record<string, string>;
      return Response.json({ results: [] });
    };
    expect(await json(await post(`${PATH}/check`, {}))).toEqual({ outcome: 'reached', waiting: 0 });
    expect(asked).toEqual([
      'GET https://apitest.scrada.be/v1/company/c-2/peppol/inbound/document/unconfirmed',
    ]);
    expect(headers).toMatchObject({ 'X-API-KEY': 'KEY-2', 'X-PASSWORD': 'PASS-1' });

    // The real environment is another address: its keys are asked for.
    const real = await put({ ...SCRADA, test: false, secrets: {}, version: 2 });
    expect(real.status).toBe(422);
    expect(await json(real)).toMatchObject({ field: 'apiKey', reason: 'required' });
    // Somebody else saved in the meantime.
    expect((await put(SCRADA)).status).toBe(409);
  });

  it('asks for keys again when a described provider moves to another address', async () => {
    const other = {
      provider: 'other',
      label: 'Example Provider',
      test: false,
      values: {},
      secrets: { key: 'K' },
      api: {
        baseUrl: 'https://api.example.invalid',
        auth: 'oauth',
        tokenUrl: 'https://id.example.invalid/token',
        sendPath: '/send',
      },
      version: 0,
    };
    const unnamed = await put(other);
    expect(await json(unnamed)).toMatchObject({ field: 'user', reason: 'required' });
    const complete = { ...other, values: { user: 'client' } };
    expect((await put(complete)).status).toBe(200);
    for (const api of [
      { ...other.api, baseUrl: 'https://evil.example.invalid' },
      { ...other.api, tokenUrl: 'https://evil.example.invalid/token' },
    ]) {
      const moved = await put({ ...complete, api, secrets: {}, version: 1 });
      expect(await json(moved)).toMatchObject({ field: 'key', reason: 'required' });
    }
    const inside = await put({
      ...complete,
      api: { ...other.api, baseUrl: 'https://192.168.0.1' },
      version: 1,
    });
    expect(await json(inside)).toMatchObject({ field: 'api.baseUrl' });
    expect((await put({ ...complete, secrets: {}, version: 1 })).status).toBe(200);
  });

  it('stores no key without encryption, connects nothing in a demo and shows a lost key', async () => {
    const plain = await put(SCRADA, {});
    expect(plain.status).toBe(503);
    expect(await json(plain)).toMatchObject({ reason: 'personal-data-key-missing' });
    expect((await put(HAND, {})).status).toBe(200);
    expect((await put({ ...SCRADA, version: 1 })).status).toBe(200);
    const lost = { OFFICIAL_ID_KEY: 'IAEDBAUGBwgJCgsMDQ4PEBESExQVFhcYGRobHB0eHyA=' };
    expect((await get(lost)).connection).toMatchObject({ usable: false, secrets: [] });
    const check = await post(`${PATH}/check`, {}, lost);
    expect(await json(check)).toMatchObject({ reason: 'switched-off' });
    expect(asked).toEqual([]);
  });

  it('is for administrators, and forgets the keys when removed', async () => {
    const supervisor = await signIn(DEMO.supervisor);
    for (const [cookie, status] of [
      [null, 401],
      [supervisor, 403],
    ] as const) {
      expect((await call(PATH, { cookie })).status).toBe(status);
      expect((await put(SCRADA, KEYED, cookie)).status).toBe(status);
      for (const [method, path] of [
        ['DELETE', PATH],
        ['POST', `${PATH}/check`],
      ] as const)
        expect((await call(path, { method, cookie, body: { version: 1 } })).status).toBe(status);
    }
    await put(SCRADA);
    const remove = (version: number) =>
      call(PATH, { method: 'DELETE', cookie: admin, body: { version }, env: KEYED });
    expect((await remove(2)).status).toBe(409);
    expect((await remove(1)).status).toBe(200);
    expect((await get()).connection).toBeNull();
    expect(await env.DB.prepare('SELECT count(*) AS n FROM e_invoice_connection').first()).toEqual({
      n: 0,
    });
  });

  it('refuses what it does not know', async () => {
    for (const [body, field] of [
      [{ ...SCRADA, provider: 'nobody', label: 'x' }, 'provider'],
      [{ ...SCRADA, test: 'yes' }, 'test'],
      [{ ...SCRADA, values: {} }, 'account'],
      [{ ...SCRADA, secrets: { apiKey: 'a\nb', password: 'x' } }, 'apiKey'],
      [{ ...HAND, label: ' ' }, 'label'],
      [{ ...HAND, version: 'x' }, 'version'],
      [{ provider: 'mail', label: 'x', address: 'a@b', version: 0 }, 'address'],
    ] as const)
      expect(await json(await put(body))).toMatchObject({ field });
  });
});

describe('sending through the chosen provider', () => {
  it('keeps a test apart from the real send', async () => {
    const { id, number } = await issuedInvoice();
    await put(SCRADA);
    answer = () => Response.json('doc-1');
    const test = await sending(id, file(number));
    expect(test.body).toMatchObject({ send: { state: 'sent', test: true, next: 'ask' } });
    expect((await sending(id, file(number))).status).toBe(409);

    await put({ ...SCRADA, test: false, version: 1 });
    expect(await listed(id)).toMatchObject({
      provider: { label: 'Scrada', kind: 'api', test: false },
      sends: [{ test: true, next: 'return' }],
    });
    const real = await sending(id, file(number));
    expect(real.body).toMatchObject({ send: { state: 'sent', test: false } });
    expect(asked.at(-1)).toBe('POST https://api.scrada.be/v1/company/c-1/peppol/outbound/document');
  });

  it('lets the office settle an unanswered send instead of sending it twice', async () => {
    const { id, number } = await issuedInvoice();
    await put(SCRADA);
    answer = () => new Response('', { status: 504 });
    const open = (await sending(id, file(number))).body['send'] as { id: string };
    expect(open).toMatchObject({ state: 'unconfirmed', next: 'check' });
    const again = await post(`/api/v1/invoice-sends/${open.id}/follow-up`, {});
    expect(again.status).toBe(409);
    expect(await json(again)).toMatchObject({ reason: 'look-first' });
    expect(asked).toHaveLength(1);

    expect((await settle(open.id, 'maybe')).status).toBe(422);
    expect(await json(await settle(open.id, 'sent'))).toMatchObject({
      state: 'sent',
      next: 'return',
    });
    expect((await settle(open.id, 'sent')).status).toBe(409);
    expect(await json(await settle(open.id, 'refused'))).toMatchObject({
      state: 'refused',
      failure: null,
      next: null,
    });
    expect((await settle(open.id, 'refused')).status).toBe(409);
    expect((await sending(id, file(number))).status).toBe(201);
  });

  it('does not let the office overrule a provider that can answer', async () => {
    const { id, number } = await issuedInvoice();
    await put(SCRADA);
    answer = () => Response.json('doc-1');
    const taken = (await sending(id, file(number))).body['send'] as { id: string };
    expect((await settle(taken.id, 'refused')).status).toBe(409);
    answer = () => Response.json({ status: 'Error' });
    const asking = await post(`/api/v1/invoice-sends/${taken.id}/follow-up`, {});
    expect(await json(asking)).toMatchObject({ state: 'refused' });
  });

  it('hands over by e-mail or by hand, calling no provider', async () => {
    const { id, number } = await issuedInvoice();
    const mail = { provider: 'mail', label: 'Mail In', address: 'in@example.invalid', version: 0 };
    expect(await json(await put(mail))).toMatchObject({ reason: 'no-mail' });
    const settings = { ...KEYED, ...MAIL };
    expect((await put(mail, settings)).status).toBe(200);
    const mailed = await sending(id, file(number), settings);
    expect(mailed.body).toMatchObject({ send: { state: 'sent', next: 'return' } });
    expect(await json(await post(`${PATH}/check`, {}, settings))).toEqual({
      outcome: 'cannot-check',
    });
    expect((await call('/api/v1/e-invoice-inbox', { cookie: admin, env: settings })).status).toBe(
      409,
    );

    await put({ ...HAND, version: 1 });
    const second = await issuedInvoice();
    expect((await listed(second.id)).provider).toEqual({
      label: 'Example Portal',
      kind: 'hand',
      test: false,
    });
    expect((await sending(second.id, file(second.number))).body).toMatchObject({
      send: { state: 'sent', next: 'return' },
    });
    expect(asked).toEqual([]);
  });

  it('offers what waits at the provider and tells it what the office dealt with', async () => {
    await put(SCRADA);
    const TYPE = 'urn:oasis:names:specification:ubl:schema:xsd:Invoice-2::Invoice';
    answer = (address) =>
      address.endsWith('/unconfirmed')
        ? Response.json({
            results: ['a-1', 'a-2'].map((id) => ({
              id,
              peppolSenderID: '0208:0876543270',
              peppolDocumentTypeValue: TYPE,
            })),
          })
        : address.endsWith('/a-1')
          ? new Response('<Invoice/>')
          : Response.json({});
    const inbox = async () =>
      (
        await json<{ documents: { reference: string }[] }>(
          await call('/api/v1/e-invoice-inbox', { cookie: admin, env: KEYED }),
        )
      ).documents;
    expect(await inbox()).toEqual([
      { reference: 'a-1', sender: '0876543270', receivedOn: null },
      { reference: 'a-2', sender: '0876543270', receivedOn: null },
    ]);
    const document = await call('/api/v1/e-invoice-inbox/document?reference=a-1', {
      cookie: admin,
      env: KEYED,
    });
    expect(await json(document)).toEqual({ xml: '<Invoice/>' });
    expect(asked.some((each) => each.startsWith('PUT'))).toBe(false);
    await post('/api/v1/e-invoice-inbox/set-aside', { reference: 'a-1' });
    expect(await inbox()).toHaveLength(1);
    expect(asked.at(-1)).toBe(
      'PUT https://apitest.scrada.be/v1/company/c-1/peppol/inbound/document/a-1/confirm',
    );
  });
});

describe('the reminder to look at the inbox again (ADR 0185)', () => {
  const REAL = { ...SCRADA, test: false };
  const today = new Date().toISOString().slice(0, 10);
  const look = async (): Promise<number> =>
    (await call('/api/v1/e-invoice-inbox', { cookie: admin, env: KEYED })).status;
  const daysAgo = (days: number) =>
    env.DB.prepare('UPDATE e_invoice_connection SET inbox_read_at = ?')
      .bind(new Date(Date.now() - days * 86_400_000).toISOString())
      .run();
  const readAt = () =>
    env.DB.prepare('SELECT inbox_read_at FROM e_invoice_connection').first('inbox_read_at');
  const reminded = async (): Promise<unknown[]> => {
    const overview = await json(await call('/api/v1/office-reminders', { cookie: admin }));
    const mail = await new D1OfficeMailLog(env.DB).open(today, today, today);
    return [overview['inboxUnread'], mail.counts.inbox];
  };

  it('comes a week after the last look and goes with the next one', async () => {
    answer = () => Response.json({ results: [] });
    expect((await put(REAL)).status).toBe(200);
    expect([await readAt(), await reminded()]).toEqual([null, [0, 0]]);
    expect(await look()).toBe(200);
    expect(await reminded()).toEqual([0, 0]);
    await daysAgo(5);
    expect(await reminded()).toEqual([0, 0]);
    await daysAgo(9);
    expect(await reminded()).toEqual([1, 1]);

    // No answer is not a look.
    answer = () => new Response('', { status: 503 });
    expect(await look()).not.toBe(200);
    expect(await reminded()).toEqual([1, 1]);
    answer = () => Response.json({ results: [] });
    expect(await look()).toBe(200);
    expect(await reminded()).toEqual([0, 0]);
  });

  it('keeps the day with new keys and starts again with another account or environment', async () => {
    await put(REAL);
    await daysAgo(9);
    await put({ ...REAL, secrets: { apiKey: 'KEY-2' }, version: 1 });
    expect(await reminded()).toEqual([1, 1]);
    expect((await put({ ...SCRADA, version: 2 })).status).toBe(200);
    expect([await readAt(), await reminded()]).toEqual([null, [0, 0]]);
    // The test environment holds no real invoices.
    await daysAgo(9);
    expect(await reminded()).toEqual([0, 0]);
  });
});
