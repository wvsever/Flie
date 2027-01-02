import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { LETTERS_PER_DAY } from '../../src/domain/letter-mails';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// ADR 0190: letters an administrator e-mails from Flie (BC13, BC19, BC54, BC64, BC66, BC69, BC76, BC116, BC124, BC57, BC97). Synthetic records
// and addresses; the mock provider sends nothing.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const PATH = '/api/v1/letter-mails';
const MAIL = {
  MAIL_PROVIDER: 'mock',
  MAIL_FROM: 'Synthetic office <office@example.invalid>',
} as const;
const today = localDateIn(new Date(), 'Europe/Brussels');
type Kind =
  | 'street-invitation'
  | 'after-sales'
  | 'payment-reminder'
  | 'quotation-question'
  | 'contract-renewal'
  | 'late-claim'
  | 'access-notice'
  | 'purchase-order'
  | 'snag-list'
  | 'company-snags'
  | 'quotation'
  | 'carrier-reservation'
  | 'invoice-contest'
  | 'service-due'
  | 'contract-term';
type Fields = Record<string, unknown>;

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  await choose({ letterMails: true, customerPayments: true });
});

async function choose(over: Record<string, boolean>): Promise<void> {
  const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
  const saved = await call('/api/v1/company-choices', {
    method: 'PUT',
    cookie: admin,
    body: { ...current, ...over },
  });
  expect(saved.status).toBe(200);
}
const run = (sql: string, ...values: unknown[]) =>
  env.DB.prepare(sql)
    .bind(...values)
    .run();
const count = async (from: string): Promise<number> =>
  (await env.DB.prepare(`SELECT count(*) AS n FROM ${from}`).first<{ n: number }>())?.n ?? 0;

async function invoice(sequence = 1): Promise<string> {
  const id = crypto.randomUUID();
  const at = `${addDays(today, -40)}T09:00:00.000Z`;
  await run(
    `INSERT INTO invoices (id, kind, project_id, bill_to_name, state, number_year, number_sequence,
       number, issued_on, due_on, net_cents, tax_cents, gross_cents, seller_name, seller_address,
       created_by, created_at, updated_at)
     SELECT ?1, 'invoice', ?2, 'Customer Example (synthetic)', 'issued', 2026, ?6, 'SYNTH-' || ?6, ?3, ?4,
       10000, 0, 10000, 'Company Example (synthetic)', '', id, ?5, ?5 FROM users ORDER BY id LIMIT 1`,
    id,
    PROJECT,
    addDays(today, -40),
    addDays(today, -10),
    at,
    sequence,
  );
  return id;
}
async function quotation(state: 'in-review' | 'rejected' = 'in-review'): Promise<string> {
  const id = crypto.randomUUID();
  const revision = crypto.randomUUID();
  const at = `${addDays(today, -20)}T09:00:00.000Z`;
  await run(
    `INSERT INTO quotations (id, project_id, created_by, created_at)
     SELECT ?, ?, id, ? FROM users ORDER BY id LIMIT 1`,
    id,
    PROJECT,
    at,
  );
  await run(
    `INSERT INTO quotation_revisions (id, quotation_id, number, title, state, net_cents, tax_cents,
       gross_cents, created_by, created_at, updated_at, sent_at, decided_at)
     SELECT ?1, ?2, 1, 'Roof (synthetic)', ?3, 10000, 0, 10000, id, ?4, ?4, ?4, ?5
     FROM users ORDER BY id LIMIT 1`,
    revision,
    id,
    state,
    at,
    state === 'in-review' ? null : at,
  );
  return revision;
}
async function complaint(): Promise<string> {
  const id = crypto.randomUUID();
  await run(
    `INSERT INTO after_sales_files (id, place, reported_on, description, basis, state, created_at, updated_at)
     VALUES (?1, 'Example Street 1', ?2, 'Draught (synthetic)', 'undecided', 'new', ?3, ?3)`,
    id,
    today,
    `${today}T09:00:00.000Z`,
  );
  return id;
}

async function contract(objectBy: string, renewalMonths: number | null = 12): Promise<string> {
  const id = crypto.randomUUID();
  await run(
    `INSERT INTO maintenance_contracts (id, worksite_id, label, customer_kind, starts_on, ends_on,
       renewal_months, object_by, created_at, updated_at)
     VALUES (?1, ?2, 'Boiler (synthetic)', 'consumer', '2025-01-01', ?3, ?4, ?5, ?6, ?6)`,
    id,
    SITE,
    addDays(today, 60),
    renewalMonths,
    renewalMonths === null ? null : objectBy,
    `${today}T09:00:00.000Z`,
  );
  return id;
}

const letter = (kind: Kind, subjectId: string, over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  kind,
  subjectId,
  recipient: 'Ann@Example.invalid',
  subject: 'About your project',
  text: 'Dear customer,\r\n\r\nThis is a synthetic letter.',
  writtenOn: today,
  ...over,
});
const send = (body: unknown, over: { env?: Record<string, string>; cookie?: string | null } = {}) =>
  call(PATH, {
    method: 'POST',
    cookie: over.cookie === undefined ? admin : over.cookie,
    body,
    env: over.env ?? MAIL,
  });
const reason = async (pending: Promise<Response>): Promise<unknown[]> => {
  const response = await pending;
  const body = await json<{ reason?: string; field?: string }>(response);
  return [response.status, body.field ?? body.reason];
};
const read = async (kind: Kind, subjectId: string, settings: Record<string, string> = MAIL) =>
  json<{ enabled: boolean; from: string | null; suggested: string | null; mails: Fields[] }>(
    await call(`${PATH}?kind=${kind}&subjectId=${subjectId}`, { cookie: admin, env: settings }),
  );
const retry = (id: unknown, settings: Record<string, string> = MAIL) =>
  call(`${PATH}/${String(id)}/retry`, { method: 'POST', cookie: admin, body: {}, env: settings });

describe('letters by e-mail', () => {
  it("sends one company its open snags on one site, and keeps every company's letters apart", async () => {
    const OWN = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
    const ROOFER = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02';
    const at = `${today}T09:00:00.000Z`;
    const snag = (site: string, employer: string, state = 'open') =>
      run(
        `INSERT INTO snags (id, worksite_id, location, description, responsible_employer_id, state,
           recorded_by, recorded_at, updated_at)
         SELECT ?1, ?2, 'Hall (synthetic)', 'Paint chipped (synthetic)', ?3, ?4, id, ?5, ?5
         FROM users ORDER BY id LIMIT 1`,
        crypto.randomUUID(),
        site,
        employer,
        state,
        at,
      );
    const other = crypto.randomUUID();
    await run(
      `INSERT INTO employers (id, display_name, created_at, updated_at)
       VALUES (?1, 'Tiler (synthetic)', ?2, ?2)`,
      other,
      at,
    );
    await run('DELETE FROM snags');
    const list = (companyId: string, over: Fields = {}) =>
      letter('snag-list', SITE, { companyId, ...over });
    const listed = async (companyId: string) =>
      json<{ suggested: string | null; mails: Fields[] }>(
        await call(`${PATH}?kind=snag-list&subjectId=${SITE}&companyId=${companyId}`, {
          cookie: admin,
          env: MAIL,
        }),
      );
    // No company, a company without snags here, or the own company: there is no such list.
    expect((await send(letter('snag-list', SITE))).status).toBe(404);
    expect((await send(list(ROOFER))).status).toBe(404);
    await snag(SITE, OWN);
    expect((await send(list(OWN))).status).toBe(404);
    // No other letter takes a company.
    expect(await reason(send(letter('after-sales', SITE, { companyId: ROOFER })))).toEqual([
      422,
      'companyId',
    ]);

    await snag(SITE, ROOFER);
    await snag(SITE, other);
    const first = list(ROOFER);
    expect((await send(first)).status).toBe(201);
    expect((await send(first)).status).toBe(200);
    expect(await reason(send({ ...first, companyId: other }))).toEqual([409, 'mutation-reused']);
    expect(await listed(ROOFER)).toMatchObject({
      suggested: 'ann@example.invalid',
      mails: [{ state: 'sent', subjectId: SITE, companyId: ROOFER }],
    });
    expect(await listed(other)).toMatchObject({ suggested: null, mails: [] });
    const supervisor = await signIn(DEMO.supervisor);
    expect((await send(list(ROOFER), { cookie: supervisor })).status).toBe(404);

    // One letter for all its sites is about the company alone, and proposes the same address.
    const all = (companyId: string, over: Fields = {}) => letter('company-snags', companyId, over);
    const listedAll = async (companyId: string) =>
      json<{ suggested: string | null; mails: Fields[] }>(
        await call(`${PATH}?kind=company-snags&subjectId=${companyId}`, {
          cookie: admin,
          env: MAIL,
        }),
      );
    expect(await listedAll(ROOFER)).toMatchObject({ suggested: 'ann@example.invalid', mails: [] });
    expect((await send(all(OWN))).status).toBe(404);
    expect((await send(all(crypto.randomUUID()))).status).toBe(404);
    expect((await send(all(ROOFER), { cookie: supervisor })).status).toBe(404);
    expect(await reason(send(all(ROOFER, { companyId: ROOFER })))).toEqual([422, 'companyId']);
    const whole = all(ROOFER);
    expect((await send(whole)).status).toBe(201);
    expect((await send(whole)).status).toBe(200);
    expect(await listedAll(ROOFER)).toMatchObject({
      mails: [{ state: 'sent', subjectId: ROOFER, companyId: null }],
    });
    // Each kind lists its own letters only.
    expect((await listed(ROOFER)).mails).toHaveLength(1);

    // Reported fixed, nothing is left to ask; what went out can still be read.
    await run("UPDATE snags SET state = 'fixed' WHERE responsible_employer_id = ?", ROOFER);
    expect(await reason(send(list(ROOFER)))).toEqual([409, 'no-snags']);
    expect(await reason(send(all(ROOFER)))).toEqual([409, 'no-snags']);
    await run('DELETE FROM snags WHERE responsible_employer_id = ?', ROOFER);
    expect((await listed(ROOFER)).mails).toHaveLength(1);
    expect((await listedAll(ROOFER)).mails).toHaveLength(1);
    await run("UPDATE worksites SET state = 'archived' WHERE id = ?", SITE);
    expect(await reason(send(list(other)))).toEqual([409, 'no-snags']);
    expect(await reason(send(all(other)))).toEqual([409, 'no-snags']);
  });

  it('sends a reminder once and records it on the invoice', async () => {
    const id = await invoice();
    const body = letter('payment-reminder', id);
    const first = await send(body);
    expect(first.status).toBe(201);
    expect(await json(first)).toMatchObject({
      replayed: false,
      mail: {
        state: 'sent',
        failure: null,
        recipient: 'ann@example.invalid',
        text: 'Dear customer,\n\nThis is a synthetic letter.',
      },
    });
    const again = await send(body);
    expect(again.status).toBe(200);
    expect(await json(again)).toMatchObject({ replayed: true });
    expect(await reason(send({ ...body, text: 'Something else' }))).toEqual([
      409,
      'mutation-reused',
    ]);
    const entries = await env.DB.prepare(
      'SELECT id, kind, happened_on, channel FROM invoice_payment_entries',
    ).all();
    expect(entries.results).toEqual([
      { id: body['id'], kind: 'reminder', happened_on: today, channel: 'electronic' },
    ]);
    const listed = await read('payment-reminder', id);
    expect(listed).toMatchObject({
      enabled: true,
      from: MAIL.MAIL_FROM,
      suggested: 'ann@example.invalid',
    });
    expect(listed.mails).toHaveLength(1);
    // The audit trail says that a letter went, never to whom or what it said.
    const { results } = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'letter-mail' ORDER BY rowid",
    ).all();
    expect(results).toEqual([
      { action: 'letter-mail.unconfirmed', metadata: '{"kind":"payment-reminder"}' },
      { action: 'letter-mail.sent', metadata: '{"kind":"payment-reminder"}' },
    ]);
  });

  it('sends one reminder about several invoices and records it on each (BC66)', async () => {
    const [first, second, third] = [await invoice(), await invoice(2), await invoice(3)];
    const body = (also: unknown, over: Fields = {}) =>
      letter('payment-reminder', first, { alsoInvoiceIds: also, ...over });
    for (const also of [
      'x',
      [first],
      [second, second],
      ['no-id'],
      Array.from({ length: 30 }, () => crypto.randomUUID()),
    ])
      expect(await reason(send(body(also)))).toEqual([422, 'alsoInvoiceIds']);
    const elsewhere = letter('after-sales', await complaint(), { alsoInvoiceIds: [second] });
    expect(await reason(send(elsewhere))).toEqual([422, 'alsoInvoiceIds']);
    expect((await send(body([second, crypto.randomUUID()]))).status).toBe(404);
    // One that cannot be reminded of stops the whole letter.
    await run("UPDATE invoices SET bill_to_name = 'Another (synthetic)' WHERE id = ?", third);
    expect(await reason(send(body([second, third])))).toEqual([422, 'alsoInvoiceIds']);
    await run(
      "UPDATE invoices SET bill_to_name = ' customer  EXAMPLE (synthetic)' WHERE id = ?",
      third,
    );
    await run(
      `INSERT INTO invoice_collections (invoice_id, customer_kind, disputed_since, version, updated_at)
       VALUES (?, 'consumer', ?, 1, ?)`,
      third,
      today,
      `${today}T09:00:00.000Z`,
    );
    expect(await reason(send(body([second, third])))).toEqual([409, 'disputed']);
    await run('DELETE FROM invoice_collections');

    // Without an answer nothing is recorded; the same letter later is recorded on all three, once.
    const silent = body([second, third], { recipient: 'ann@silent.example.invalid' });
    expect((await send(silent)).status).toBe(201);
    expect(await count('invoice_payment_entries')).toBe(0);
    await run("UPDATE letter_mails SET recipient = 'ann@example.invalid'");
    expect(await json(await retry(silent['id']))).toMatchObject({
      state: 'sent',
      subjectId: first,
      alsoInvoiceIds: [second, third],
    });
    await retry(silent['id']);
    const { results } = await env.DB.prepare(
      'SELECT invoice_id, kind, happened_on, channel FROM invoice_payment_entries',
    ).all<{ invoice_id: string }>();
    expect(results.map(({ invoice_id }) => invoice_id).sort()).toEqual(
      [first, second, third].sort(),
    );
    expect(results[1]).toMatchObject({
      kind: 'reminder',
      happened_on: today,
      channel: 'electronic',
    });
    expect(await count("audit_events WHERE action = 'invoice.payment-entry-added'")).toBe(3);
    // Each of the invoices shows the letter.
    for (const id of [first, second, third])
      expect((await read('payment-reminder', id)).mails).toHaveLength(1);
    const again = { ...silent, recipient: 'ann@example.invalid' };
    expect((await send(again)).status).toBe(200);
    expect(await reason(send({ ...again, alsoInvoiceIds: [second] }))).toEqual([
      409,
      'mutation-reused',
    ]);
  });

  it('sends one copy to a second address, and only to one that is valid', async () => {
    const id = await invoice();
    const body = letter('payment-reminder', id, { copyTo: 'Partner@example.invalid' });
    for (const copyTo of [
      'no address',
      'a@example.invalid,b@example.invalid',
      'ANN@example.invalid',
    ])
      expect(await reason(send({ ...body, copyTo }))).toEqual([422, 'copyTo']);
    expect(await count('letter_mails')).toBe(0);
    expect(await json(await send(body))).toMatchObject({
      mail: { state: 'sent', recipient: 'ann@example.invalid', copyTo: 'partner@example.invalid' },
    });
    // Another copy address is another letter; the same one is a repeat.
    expect((await send(body)).status).toBe(200);
    expect(await reason(send({ ...body, copyTo: null }))).toEqual([409, 'mutation-reused']);
    // Only the first address is proposed next time.
    expect(await read('payment-reminder', id)).toMatchObject({
      suggested: 'ann@example.invalid',
      mails: [{ copyTo: 'partner@example.invalid' }],
    });
  });

  it('refuses a reminder that is disputed or paid', async () => {
    const id = await invoice();
    await run(
      `INSERT INTO invoice_collections (invoice_id, customer_kind, disputed_since, updated_at)
       VALUES (?, 'consumer', ?, ?)`,
      id,
      today,
      today,
    );
    expect(await reason(send(letter('payment-reminder', id)))).toEqual([409, 'disputed']);
    await run('UPDATE invoice_collections SET disputed_since = NULL');
    await run(
      `INSERT INTO invoice_payment_entries (id, invoice_id, kind, happened_on, amount_cents, recorded_at)
       VALUES (?, ?, 'payment', ?, 10000, ?)`,
      crypto.randomUUID(),
      id,
      today,
      today,
    );
    expect(await reason(send(letter('payment-reminder', id)))).toEqual([409, 'nothing-open']);
    expect(await count('letter_mails')).toBe(0);
  });

  it('sends the letter with interest and costs only when it may ask for them', async () => {
    const id = await invoice();
    const claim = () => send(letter('late-claim', id));
    const know = (kind: string, disputed: string | null = null) =>
      run(
        `INSERT INTO invoice_collections (invoice_id, customer_kind, disputed_since, updated_at)
         VALUES (?1, ?2, ?3, ?4) ON CONFLICT (invoice_id)
         DO UPDATE SET customer_kind = ?2, disputed_since = ?3`,
        id,
        kind,
        disputed,
        today,
      );
    const entry = (kind: string, day: string, cents: number | null = null) =>
      run(
        `INSERT INTO invoice_payment_entries (id, invoice_id, kind, happened_on, amount_cents, channel, recorded_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        crypto.randomUUID(),
        id,
        kind,
        day,
        cents,
        kind === 'reminder' ? 'electronic' : null,
        today,
      );
    expect(await reason(claim())).toEqual([409, 'no-claim']);
    await know('business', today);
    expect(await reason(claim())).toEqual([409, 'disputed']);
    await know('business');
    expect((await claim()).status).toBe(201);
    // It is no reminder, and each letter is listed under its own kind.
    expect(await count('invoice_payment_entries')).toBe(0);
    expect((await read('late-claim', id)).mails).toHaveLength(1);
    expect(await read('payment-reminder', id)).toMatchObject({
      suggested: 'ann@example.invalid',
      mails: [],
    });

    // A private person first gets a reminder and fourteen days.
    await know('consumer');
    expect(await reason(claim())).toEqual([409, 'no-claim']);
    await entry('reminder', addDays(today, -14));
    expect(await reason(claim())).toEqual([409, 'no-claim']);
    await entry('reminder', addDays(today, -15));
    expect((await claim()).status).toBe(201);
    await entry('payment', today, 10_000);
    expect(await reason(claim())).toEqual([409, 'no-claim']);
    // A business that paid late still owes the interest.
    await know('business');
    expect((await claim()).status).toBe(201);
    await choose({ customerPayments: false });
    expect(await reason(claim())).toEqual([409, 'switched-off']);
    // The letters go with their invoice.
    await run('DELETE FROM invoice_payment_entries');
    await run('DELETE FROM invoice_collections');
    await run('DELETE FROM invoices WHERE id = ?', id);
    expect(await count('letter_mails')).toBe(0);
  });

  it('sends the quotation itself while that version waits, and keeps it with that version', async () => {
    const waiting = await quotation();
    expect((await send(letter('quotation', waiting))).status).toBe(201);
    expect((await read('quotation', waiting)).mails).toMatchObject([
      { kind: 'quotation', subjectId: waiting, state: 'sent' },
    ]);
    // The question about the same version keeps a list of its own.
    expect((await read('quotation-question', waiting)).mails).toEqual([]);
    expect(await reason(send(letter('quotation', await quotation('rejected'))))).toEqual([
      409,
      'not-waiting',
    ]);
    expect((await send(letter('quotation', SITE))).status).toBe(404);
    await run('DELETE FROM quotation_revisions WHERE id = ?', waiting);
    expect(await count('letter_mails')).toBe(0);
  });

  it('sends the other letters only while their own record allows it', async () => {
    const waiting = await quotation();
    expect((await send(letter('quotation-question', waiting))).status).toBe(201);
    expect(await reason(send(letter('quotation-question', await quotation('rejected'))))).toEqual([
      409,
      'not-waiting',
    ]);
    const file = await complaint();
    expect(await reason(send(letter('after-sales', file)))).toEqual([409, 'switched-off']);
    expect(await reason(send(letter('street-invitation', SITE)))).toEqual([409, 'switched-off']);
    await choose({ afterSales: true, neighbourPhotos: true });
    expect((await send(letter('after-sales', file))).status).toBe(201);
    expect((await send(letter('street-invitation', SITE))).status).toBe(201);
    // Neighbours and contractors differ from letter to letter, so no address is proposed.
    expect((await read('street-invitation', SITE)).suggested).toBeNull();
    expect((await read('after-sales', file)).suggested).toBeNull();
    await run("UPDATE worksites SET state = 'archived' WHERE id = ?", SITE);
    expect(await reason(send(letter('street-invitation', SITE)))).toEqual([409, 'site-archived']);
    expect((await send(letter('after-sales', SITE))).status).toBe(404);
    // Only a reminder is recorded on an invoice.
    expect(await count('invoice_payment_entries')).toBe(0);
    // A letter goes with its record.
    await run('DELETE FROM after_sales_files WHERE id = ?', file);
    expect(await count("letter_mails WHERE kind = 'after-sales'")).toBe(0);
  });

  it('sends a notice of access to the client, and forgets it with the notice', async () => {
    const notice = async (): Promise<string> => {
      const id = crypto.randomUUID();
      await run(
        `INSERT INTO site_access_notices (id, worksite_id, address, purpose, from_on, until_on, created_at, updated_at)
         VALUES (?1, ?2, 'Example Street 3', 'Scaffolding (synthetic)', ?3, ?4, ?5, ?5)`,
        id,
        SITE,
        addDays(today, 20),
        addDays(today, 25),
        `${today}T09:00:00.000Z`,
      );
      return id;
    };
    const id = await notice();
    expect(await reason(send(letter('access-notice', id)))).toEqual([409, 'switched-off']);
    await choose({ neighbourPhotos: true });
    expect((await send(letter('access-notice', SITE))).status).toBe(404);
    expect((await send(letter('access-notice', id))).status).toBe(201);
    // The client sends the notice to the neighbour, so it does not count as sent here.
    expect(await count('site_access_notices WHERE sent_on IS NOT NULL')).toBe(0);
    // The next notice and the site's project propose the same client; the invitation nobody.
    const next = await notice();
    expect(await read('access-notice', next)).toMatchObject({
      suggested: 'ann@example.invalid',
      mails: [],
    });
    expect((await read('street-invitation', SITE)).mails).toEqual([]);
    // The letter goes with its notice, and the answer still says that the notice was removed.
    const removed = await call(`/api/v1/access-notices/${id}`, { method: 'DELETE', cookie: admin });
    expect(removed.status).toBe(200);
    expect(await count('letter_mails')).toBe(0);
    await run("UPDATE worksites SET state = 'archived' WHERE id = ?", SITE);
    expect(await reason(send(letter('access-notice', next)))).toEqual([409, 'site-archived']);
  });

  it('sends an order while it is open, proposes the address for the same supplier, and goes with the order', async () => {
    const order = async (name: string, number: string | null = null): Promise<string> => {
      const id = crypto.randomUUID();
      await run(
        `INSERT INTO purchase_orders (id, worksite_id, supplier_name, supplier_number, ordered_on,
           request_sha256, state, ordered_by, created_at)
         SELECT ?1, ?2, ?3, ?4, ?5, ?6, 'ordered', id, ?7 FROM users ORDER BY id LIMIT 1`,
        id,
        SITE,
        name,
        number,
        today,
        'a'.repeat(64),
        `${today}T09:00:00.000Z`,
      );
      return id;
    };
    const suggested = async (id: string) => (await read('purchase-order', id)).suggested;
    const first = await order('Supplies (synthetic)');
    expect(await suggested(first)).toBeNull();
    expect((await send(letter('purchase-order', SITE))).status).toBe(404);
    expect((await send(letter('purchase-order', first))).status).toBe(201);
    expect((await read('purchase-order', first)).mails).toMatchObject([{ state: 'sent' }]);
    // The same name without a number is the same supplier; a number makes it another one.
    expect(await suggested(await order('supplies (Synthetic) '))).toBe('ann@example.invalid');
    const numbered = await order('Supplies (synthetic)', '0400000001');
    expect(await suggested(numbered)).toBeNull();
    const body = letter('purchase-order', numbered, { recipient: 'orders@example.invalid' });
    expect((await send(body)).status).toBe(201);
    expect(await suggested(await order('Another name', '0400000001'))).toBe(
      'orders@example.invalid',
    );
    await run(
      `UPDATE purchase_orders SET state = 'cancelled', reason = 'Synthetic', closed_by = ordered_by,
         closed_at = ?2 WHERE id = ?1`,
      first,
      `${today}T10:00:00.000Z`,
    );
    expect(await reason(send(letter('purchase-order', first)))).toEqual([409, 'order-closed']);
    // What went out can still be read, until the order itself is deleted.
    expect((await read('purchase-order', first)).mails).toHaveLength(1);
    await run('DELETE FROM purchase_orders WHERE id = ?', first);
    expect(await count('letter_mails')).toBe(1);
  });

  it('sends the reservation to a carrier, records the first day and proposes its address', async () => {
    const damage = async (broughtBy: string | null, sentOn: string | null = null) => {
      const order = crypto.randomUUID();
      const id = crypto.randomUUID();
      const at = `${today}T09:00:00.000Z`;
      await run(
        `INSERT INTO purchase_orders (id, worksite_id, supplier_name, ordered_on, request_sha256,
           state, ordered_by, created_at)
         SELECT ?1, ?2, 'Windows (synthetic)', ?3, ?4, 'ordered', id, ?5 FROM users ORDER BY id LIMIT 1`,
        order,
        SITE,
        today,
        'a'.repeat(64),
        at,
      );
      await run(
        `INSERT INTO purchase_deliveries (id, order_id, delivered_on, request_sha256, state,
           recorded_by, recorded_at)
         SELECT ?1, ?2, ?3, ?4, 'recorded', id, ?5 FROM users ORDER BY id LIMIT 1`,
        id,
        order,
        today,
        'b'.repeat(64),
        at,
      );
      await run(
        `INSERT INTO delivery_damages (delivery_id, found_on, reported_by, reported_at, kind,
           brought_by, carrier_name, sent_on, updated_at)
         SELECT ?1, ?2, id, ?3, 'visible', ?4, 'Transport (synthetic)', ?5, ?3
         FROM users ORDER BY id LIMIT 1`,
        id,
        today,
        at,
        broughtBy,
        sentOn,
      );
      return id;
    };
    const stored = (id: string) =>
      env.DB.prepare('SELECT sent_on, version FROM delivery_damages WHERE delivery_id = ?')
        .bind(id)
        .first();
    const id = await damage('carrier');
    expect((await send(letter('carrier-reservation', SITE))).status).toBe(404);
    for (const by of [null, 'supplier'])
      expect(await reason(send(letter('carrier-reservation', await damage(by))))).toEqual([
        409,
        'no-carrier',
      ]);
    expect((await read('carrier-reservation', id)).suggested).toBeNull();
    // The same request twice is one letter.
    const body = letter('carrier-reservation', id);
    expect((await send(body)).status).toBe(201);
    expect((await send(body)).status).toBe(200);
    expect(await stored(id)).toEqual({ sent_on: today, version: 2 });
    expect(await count("audit_events WHERE action = 'purchase-delivery.damage-changed'")).toBe(1);
    const earlier = await damage('carrier', addDays(today, -1));
    expect((await read('carrier-reservation', earlier)).suggested).toBe('ann@example.invalid');
    expect((await send(letter('carrier-reservation', earlier))).status).toBe(201);
    expect(await stored(earlier)).toEqual({ sent_on: addDays(today, -1), version: 1 });
    // The letter goes with the report.
    const removed = await call(`/api/v1/delivery-damages/${id}`, {
      method: 'DELETE',
      cookie: admin,
    });
    expect(removed.status).toBe(200);
    expect(await count('letter_mails')).toBe(1);
  });

  it('sends the letter that contests a supplier invoice, and its words become the answer', async () => {
    const supplierInvoice = async (): Promise<string> => {
      const id = crypto.randomUUID();
      const saved = await call('/api/v1/supplier-invoices', {
        method: 'POST',
        cookie: admin,
        body: {
          id,
          kind: 'invoice',
          companyNumber: '0876543270',
          supplierName: 'Timber (synthetic)',
          number: `SYNTH-${id.slice(0, 8)}`,
          issuedOn: addDays(today, -30),
          dueOn: today,
          netCents: 100_000,
          vatCents: 21_000,
        },
      });
      expect(saved.status).toBe(201);
      return id;
    };
    const contest = async (id: string, over: Fields = {}): Promise<void> => {
      const saved = await call(`/api/v1/supplier-invoices/${id}/answer`, {
        method: 'PUT',
        cookie: admin,
        body: {
          version: 0,
          answer: 'contested',
          answeredOn: null,
          disputedCents: 24_200,
          letter: 'A draft (synthetic).',
          solvedOn: null,
          ...over,
        },
      });
      expect(saved.status).toBe(200);
    };
    const answer = async (id: string) =>
      (
        await json<{ answer: Fields | null }>(
          await call(`/api/v1/supplier-invoices/${id}/answer`, { cookie: admin }),
        )
      ).answer;
    const id = await supplierInvoice();
    const refused = [409, 'not-contested'];
    expect((await send(letter('invoice-contest', SITE))).status).toBe(404);
    expect(await reason(send(letter('invoice-contest', id)))).toEqual(refused);
    await contest(id);
    expect((await send(letter('invoice-contest', id, { text: 'What went out.' }))).status).toBe(
      201,
    );
    expect(await answer(id)).toMatchObject({
      answeredOn: today,
      letter: 'What went out.',
      disputedCents: 24_200,
      version: 2,
    });
    expect(await count('supplier_invoice_answers WHERE contested_at IS NOT NULL')).toBe(1);
    // A second letter changes nothing on the answer.
    expect((await send(letter('invoice-contest', id, { text: 'Again.' }))).status).toBe(201);
    expect(await answer(id)).toMatchObject({ letter: 'What went out.', version: 2 });
    await contest(id, { version: 2, answeredOn: today, solvedOn: today });
    expect(await reason(send(letter('invoice-contest', id)))).toEqual(refused);

    // Longer than an answer holds: the day is recorded, the saved draft stays.
    const other = await supplierInvoice();
    expect((await read('invoice-contest', other)).suggested).toBe('ann@example.invalid');
    await contest(other);
    const long = 'x'.repeat(6_001);
    expect((await send(letter('invoice-contest', other, { text: long }))).status).toBe(201);
    expect(await answer(other)).toMatchObject({
      answeredOn: today,
      letter: 'A draft (synthetic).',
    });
    const removed = await call(`/api/v1/supplier-invoices/${id}`, {
      method: 'DELETE',
      cookie: admin,
    });
    expect(removed.ok).toBe(true);
    expect(await count('letter_mails')).toBe(1);
  });

  it('reminds a customer that a contract renews, and records the first day on it', async () => {
    const id = await contract(addDays(today, 30));
    const reminded = () =>
      env.DB.prepare('SELECT reminded_on, version FROM maintenance_contracts WHERE id = ?')
        .bind(id)
        .first();
    expect(await reason(send(letter('contract-renewal', id)))).toEqual([409, 'switched-off']);
    await choose({ maintenanceRegister: true });
    expect((await read('contract-renewal', id)).suggested).toBeNull();
    // Refused by the provider: nobody was reminded.
    const refused = letter('contract-renewal', id, { recipient: 'ann@refuse.example.invalid' });
    expect(await json(await send(refused))).toMatchObject({ mail: { state: 'failed' } });
    expect(await reminded()).toMatchObject({ reminded_on: null });
    expect((await send(letter('contract-renewal', id))).status).toBe(201);
    expect(await reminded()).toMatchObject({ reminded_on: today });
    expect((await read('contract-renewal', id)).suggested).toBe('ann@example.invalid');

    // A later letter keeps the first day, which is the one that counts.
    await run(
      'UPDATE maintenance_contracts SET reminded_on = ? WHERE id = ?',
      addDays(today, -3),
      id,
    );
    const before = await reminded();
    expect((await send(letter('contract-renewal', id))).status).toBe(201);
    expect(await reminded()).toEqual(before);
    expect(await count("audit_events WHERE action = 'maintenance-contract.updated'")).toBe(1);

    for (const closed of [await contract(addDays(today, -1)), await contract(today, null)])
      expect(await reason(send(letter('contract-renewal', closed)))).toEqual([409, 'not-renewing']);
    expect((await send(letter('contract-renewal', await contract(today)))).status).toBe(201);
    await run('DELETE FROM maintenance_contracts WHERE id = ?', id);
    expect(await count(`letter_mails WHERE contract_id = '${id}'`)).toBe(0);
  });

  it('asks a private customer to accept bad-weather days, while the project has a term', async () => {
    const at = `${today}T09:00:00.000Z`;
    const id = crypto.randomUUID();
    await run(
      `INSERT INTO projects (id, label, state, version, created_at, updated_at)
       VALUES (?1, 'House (synthetic)', 'active', 1, ?2, ?2)`,
      id,
      at,
    );
    expect((await send(letter('contract-term', SITE))).status).toBe(404);
    expect(await reason(send(letter('contract-term', id)))).toEqual([409, 'no-term']);
    await run(
      `INSERT INTO project_terms (project_id, term_count, term_unit, saturdays, start_on,
         extra_days, accepted_days, updated_at) VALUES (?1, 40, 'working', 0, ?2, 0, '[]', ?3)`,
      id,
      today,
      at,
    );
    expect((await read('contract-term', id)).suggested).toBeNull();
    expect((await send(letter('contract-term', id))).status).toBe(201);
    expect(await read('contract-term', id)).toMatchObject({
      suggested: 'ann@example.invalid',
      mails: [{ kind: 'contract-term', subjectId: id, state: 'sent' }],
    });
    await run(
      `INSERT INTO public_contracts (project_id, authority, guarantee_basis_points,
         warranty_months, processing_days, updated_at)
       VALUES (?, 'Town of Example (synthetic)', 500, 12, 30, ?)`,
      id,
      at,
    );
    expect(await reason(send(letter('contract-term', id)))).toEqual([409, 'no-term']);
    await run('DELETE FROM public_contracts WHERE project_id = ?', id);
    await run('DELETE FROM projects WHERE id = ?', id);
    expect(await count(`letter_mails WHERE project_id = '${id}'`)).toBe(0);
  });

  it('tells a customer that service is due, while the appliance is looked after', async () => {
    const at = `${today}T09:00:00.000Z`;
    const appliance = async (): Promise<string> => {
      const id = crypto.randomUUID();
      await run(
        `INSERT INTO maintained_appliances (id, worksite_id, kind, label, created_at, updated_at)
         VALUES (?1, ?2, 'boiler', 'Boiler (synthetic)', ?3, ?3)`,
        id,
        SITE,
        at,
      );
      return id;
    };
    const [id, other] = [await appliance(), await appliance()];
    expect(await reason(send(letter('service-due', id)))).toEqual([409, 'switched-off']);
    await choose({ maintenanceRegister: true });
    expect((await send(letter('service-due', SITE))).status).toBe(404);
    expect((await read('service-due', id)).suggested).toBeNull();
    expect((await send(letter('service-due', id))).status).toBe(201);
    expect((await read('service-due', id)).suggested).toBe('ann@example.invalid');
    // Another appliance at the same site can belong to another customer.
    expect((await read('service-due', other)).suggested).toBeNull();
    await run('UPDATE maintained_appliances SET ended_on = ? WHERE id = ?', today, other);
    expect(await reason(send(letter('service-due', other)))).toEqual([409, 'appliance-ended']);
    await run('DELETE FROM maintained_appliances WHERE id = ?', id);
    expect(await count(`letter_mails WHERE appliance_id = '${id}'`)).toBe(0);
  });

  it('sends nothing while it is off, not configured or in the demo', async () => {
    const id = await quotation();
    expect(await reason(send(letter('quotation-question', id), { env: {} }))).toEqual([
      409,
      'mail-not-configured',
    ]);
    expect(
      await reason(send(letter('quotation-question', id), { env: { MAIL_PROVIDER: 'mock' } })),
    ).toEqual([409, 'mail-not-configured']);
    expect((await read('quotation-question', id, {})).from).toBeNull();
    const demo = await send(letter('quotation-question', id), {
      env: { ...MAIL, DEMO_MODE: 'authenticated-demo' },
    });
    expect(demo.status).toBeGreaterThanOrEqual(400);
    await choose({ letterMails: false });
    expect(await reason(send(letter('quotation-question', id)))).toEqual([409, 'switched-off']);
    expect(await read('quotation-question', id)).toEqual({
      enabled: false,
      from: null,
      suggested: null,
      mails: [],
    });
    expect(await count('letter_mails')).toBe(0);
  });

  it('refuses what is not one finished letter to one address', async () => {
    const id = await quotation();
    const refused = (over: Fields) => reason(send(letter('quotation-question', id, over)));
    expect(await refused({ recipient: '' })).toEqual([422, 'recipient']);
    expect(await refused({ recipient: 'a@example.invalid,b@example.invalid' })).toEqual([
      422,
      'recipient',
    ]);
    expect(await refused({ subject: 'One\nBcc: two' })).toEqual([422, 'subject']);
    expect(await refused({ text: 'Next step: …………………' })).toEqual([422, 'text']);
    expect(await refused({ text: 'x'.repeat(10_001) })).toEqual([422, 'text']);
    expect(await refused({ kind: 'other' })).toEqual([422, 'kind']);
    expect(await refused({ writtenOn: addDays(today, -1) })).toEqual([409, 'other-day']);
    expect(
      (await send(letter('quotation-question', id, { text: 'é'.repeat(10_000) }))).status,
    ).toBe(201);
  });

  it('does not call a letter sent without an answer, and offers the same one again', async () => {
    const id = await invoice();
    const body = letter('payment-reminder', id, { recipient: 'ann@silent.example.invalid' });
    expect(await json(await send(body))).toMatchObject({
      mail: { state: 'unconfirmed', failure: 'unavailable' },
    });
    expect(await count('invoice_payment_entries')).toBe(0);
    expect(await reason(retry(body['id'], {}))).toEqual([409, 'mail-not-configured']);
    await run('UPDATE letter_mails SET provider = ?', 'another');
    expect(await reason(retry(body['id']))).toEqual([409, 'other-provider']);
    await run('UPDATE letter_mails SET provider = ?, written_on = ?', 'mock', addDays(today, -1));
    expect(await reason(retry(body['id']))).toEqual([409, 'other-day']);
    // The connection is back.
    await run(
      'UPDATE letter_mails SET written_on = ?, recipient = ?',
      today,
      'ann@example.invalid',
    );
    expect(await json(await retry(body['id']))).toMatchObject({ state: 'sent' });
    expect(await json(await retry(body['id']))).toMatchObject({ state: 'sent' });
    expect(await count('invoice_payment_entries')).toBe(1);
  });

  it('records a refusal as not sent', async () => {
    const id = await invoice();
    const body = letter('payment-reminder', id, { recipient: 'ann@refuse.example.invalid' });
    expect(await json(await send(body))).toMatchObject({
      mail: { state: 'failed', failure: 'rejected' },
    });
    expect(await count('invoice_payment_entries')).toBe(0);
    expect((await read('payment-reminder', id)).suggested).toBeNull();
  });

  it('stops at the number of letters a day', async () => {
    const id = await quotation();
    const now = new Date().toISOString();
    await run(
      `WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < ?1)
       INSERT INTO letter_mails (id, kind, revision_id, recipient, subject, body, written_on,
         provider, state, created_at, updated_at)
       SELECT 'synthetic-' || i, 'quotation-question', ?2, 'ann@example.invalid', 'S', 'T', ?3,
         'mock', 'unconfirmed', ?4, ?4 FROM n`,
      LETTERS_PER_DAY,
      id,
      today,
      now,
    );
    expect(await reason(send(letter('quotation-question', id)))).toEqual([409, 'too-many-mails']);
  });

  it('is for administrators only', async () => {
    const id = await quotation();
    const body = letter('quotation-question', id);
    expect((await send(body, { cookie: null })).status).toBe(401);
    for (const who of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(who);
      expect((await send(body, { cookie })).status).toBe(404);
      const listed = await call(`${PATH}?kind=quotation-question&subjectId=${id}`, { cookie });
      expect(listed.status).toBe(404);
      const removed = await call(`${PATH}/${String(body['id'])}`, { method: 'DELETE', cookie });
      expect(removed.status).toBe(404);
    }
  });

  it('forgets a letter when an administrator removes it, also while the choice is off', async () => {
    const body = letter('quotation-question', await quotation());
    await send(body);
    await choose({ letterMails: false });
    const remove = () => call(`${PATH}/${String(body['id'])}`, { method: 'DELETE', cookie: admin });
    expect((await remove()).status).toBe(200);
    expect((await remove()).status).toBe(404);
    expect(await count('letter_mails')).toBe(0);
  });

  it('deletes old reminders and invitations at night, and keeps recent ones', async () => {
    await choose({ neighbourPhotos: true });
    const reminder = letter('payment-reminder', await invoice());
    const invitation = letter('street-invitation', SITE);
    await send(reminder);
    await send(invitation);
    const nightly = () =>
      worker.scheduled(
        { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
        workerEnv(),
      );
    await nightly();
    expect(await count('letter_mails')).toBe(2);
    // A list of snags is also about a site, but goes with that site only.
    await run(
      `INSERT INTO letter_mails (id, kind, worksite_id, employer_id, recipient, subject, body, written_on,
         provider, state, created_at, updated_at)
       SELECT ?1, 'snag-list', worksite_id, '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02', recipient, subject,
         body, written_on, provider, 'unconfirmed', created_at, updated_at
       FROM letter_mails WHERE kind = 'street-invitation'`,
      crypto.randomUUID(),
    );
    // One about all sites goes with its company, or after a year.
    for (const writtenOn of [addDays(today, -300), addDays(today, -400)])
      await run(
        `INSERT INTO letter_mails (id, kind, employer_id, recipient, subject, body, written_on,
           provider, state, created_at, updated_at)
         SELECT ?1, 'company-snags', '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02', recipient, subject,
           body, ?2, provider, 'unconfirmed', created_at, updated_at
         FROM letter_mails WHERE kind = 'street-invitation'`,
        crypto.randomUUID(),
        writtenOn,
      );
    await nightly();
    expect(await count("letter_mails WHERE kind = 'company-snags'")).toBe(1);
    await run("DELETE FROM letter_mails WHERE kind = 'company-snags'");
    await run("UPDATE letter_mails SET written_on = '2001-01-01'");
    await choose({ letterMails: false });
    await nightly();
    expect(await count('letter_mails')).toBe(1);
    expect(await count("letter_mails WHERE kind = 'snag-list'")).toBe(1);
  });

  it('proposes the customer of the project, and is in their export and erasure', async () => {
    const customer = crypto.randomUUID();
    const at = new Date().toISOString();
    const post = (path: string, body: unknown) =>
      call(`/api/v1${path}`, { method: 'POST', cookie: admin, body });
    await post('/customers', {
      id: customer,
      displayName: 'Ann (synthetic)',
      email: 'Ann.Customer@example.invalid',
    });
    await run(
      `INSERT INTO customer_project_access (id, customer_id, project_id, starts_on, granted_by, created_at, updated_at)
       SELECT ?1, ?2, ?3, ?4, id, ?5, ?5 FROM users ORDER BY id LIMIT 1`,
      crypto.randomUUID(),
      customer,
      PROJECT,
      addDays(today, -5),
      at,
    );
    const id = await quotation();
    const { suggested } = await read('quotation-question', id);
    expect(suggested?.toLowerCase()).toBe('ann.customer@example.invalid');
    await send(letter('quotation-question', id, { recipient: suggested }));
    await send(letter('quotation-question', id, { recipient: 'other@example.invalid' }));
    await send(
      letter('quotation-question', id, {
        recipient: 'architect@example.invalid',
        copyTo: suggested,
      }),
    );
    const exported = await json<{ sections: { letterMails: Fields[] } }>(
      await call(`/api/v1/customers/${customer}/export`, { cookie: admin }),
    );
    expect(exported.sections.letterMails).toMatchObject([
      { recipient: 'ann.customer@example.invalid', copyTo: null, state: 'sent' },
      { recipient: 'architect@example.invalid', copyTo: 'ann.customer@example.invalid' },
    ]);
    await run('DELETE FROM customer_project_access');
    await run(
      "UPDATE customers SET state = 'deactivated', deactivated_at = ? WHERE id = ?",
      at,
      customer,
    );
    const erased = await post(`/customers/${customer}/erase`, { confirmName: 'Ann (synthetic)' });
    expect(erased.status).toBe(200);
    // The letters to others stay, without the erased address.
    expect(await count('letter_mails')).toBe(2);
    expect(await count('letter_mails WHERE copy_to IS NULL')).toBe(2);
    expect(await count("letter_mails WHERE recipient = 'architect@example.invalid'")).toBe(1);
  });
});
