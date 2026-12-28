import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC17, ADR 0088: the premium sheet of an invoice and the statements issued from it.
// Administrators only; the server keeps facts and printed text and applies no premium rule.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const OTHER_SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const UNKNOWN = '00000000-0000-4000-8000-0000000000ff';
const AT = '2026-11-20T09:00:00.000Z';

let admin = '';
let supervisor = '';
let worker = '';
let invoice = '';
let line = '';
let order = '';
let photo = '';

interface Answer {
  sheet: Record<string, unknown> & { version: number };
  sources: {
    sites: { id: string }[];
    declarations: unknown[];
    orders: { id: string }[];
    photos: unknown[];
  };
  statements: { id: string; content: unknown }[];
}

const sheetPath = (id = invoice): string => `/api/v1/invoices/${id}/premium-sheet`;
const put = (body: Record<string, unknown>, cookie = admin, id = invoice) =>
  call(sheetPath(id), { method: 'PUT', cookie, body });
const read = async () => json<Answer>(await call(sheetPath(), { cookie: admin }));
const reason = async (response: Response) =>
  (await json<{ reason?: string }>(response)).reason ?? null;
const post = (path: string, body: Record<string, unknown>, cookie = admin) =>
  call(`/api/v1${path}`, { method: 'POST', cookie, body });
const version = async (): Promise<number> =>
  (
    await json<{ invoice: { version: number } }>(
      await call(`/api/v1/invoices/${invoice}`, { cookie: admin }),
    )
  ).invoice.version;
const issueInvoice = async () => {
  expect((await post(`/invoices/${invoice}/issue`, { version: await version() })).status).toBe(200);
};

const content = (rd: string) => ({
  title: 'Premium sheet',
  sections: [{ heading: 'Roof', rows: [{ label: 'Rd', value: rd }], texts: [], photo: null }],
});
const statement = (over: Record<string, unknown> = {}, cookie = admin) =>
  post(
    `/invoices/${invoice}/premium-statements`,
    {
      id: crypto.randomUUID(),
      sheetVersion: 1,
      rulesVersion: 1,
      content: content('4.5'),
      ...over,
    },
    cookie,
  );

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, worker] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
  invoice = crypto.randomUUID();
  line = crypto.randomUUID();
  order = crypto.randomUUID();
  photo = crypto.randomUUID();
  const taxCodeId = crypto.randomUUID();
  await env.DB.batch([
    env.DB.prepare("UPDATE worksites SET region = 'flanders' WHERE id = ?").bind(SITE),
    env.DB.prepare(
      "INSERT INTO work_orders (id, worksite_id, title, planned_on, assignee_worker_id, state, created_by, created_at, updated_at) VALUES (?, ?, 'Insulate the roof (demo)', '2026-11-20', ?, 'accepted', ?, ?, ?)",
    ).bind(order, SITE, ROBIN, DEMO.admin, AT, AT),
    env.DB.prepare(
      "INSERT INTO work_order_photos (id, work_order_id, uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at, stored_at) VALUES (?, ?, ?, 'premium/secret-key', 'image/jpeg', 7, ?, 'stored', ?, ?)",
    ).bind(photo, order, DEMO.employee, 'c'.repeat(64), AT, AT),
    env.DB.prepare(
      "INSERT INTO site_declarations (id, worksite_id, starts_on, activity, declaration_reference, amount_excl_vat_cents, created_by, created_at, updated_at) VALUES (?, ?, '2026-11-01', 'construction', '1TESTREF00001', 1000000, ?, ?, ?)",
    ).bind(crypto.randomUUID(), SITE, DEMO.admin, AT, AT),
  ]);
  await post('/tax-codes', { id: taxCodeId, label: 'Rate (synthetic)', rateBasisPoints: 600 });
  await call('/api/v1/invoice-settings', {
    method: 'PUT',
    cookie: admin,
    body: { version: null, sellerName: 'Example Builders', sellerAddress: '1 Example Street' },
  });
  const made = await post('/invoices', {
    id: invoice,
    projectId: PROJECT,
    billToName: 'Example Client (synthetic)',
  });
  expect(made.status).toBe(201);
  const lined = await post(`/invoices/${invoice}/lines`, {
    id: line,
    version: await version(),
    kind: 'other',
    description: 'Roof insulation',
    quantityThousandths: 80_000,
    unit: 'square-metre',
    unitPriceCents: 5000,
    taxCodeId,
  });
  expect(lined.status, await lined.clone().text()).toBe(201);
});

describe('premium sheet', () => {
  it('starts empty with what the project already holds, and never a storage key', async () => {
    const response = await call(sheetPath(), { cookie: admin });
    expect(await response.clone().text()).not.toContain('secret-key');
    const answer = await json<Answer>(response);
    expect(answer.sheet).toEqual({
      worksiteId: null,
      applied: null,
      applicantNamed: null,
      worksDoneOn: null,
      lines: {},
      version: 0,
    });
    expect(answer.sources.sites).toContainEqual(
      expect.objectContaining({ id: SITE, region: 'flanders' }),
    );
    expect(answer.sources.sites.some((site) => site.id === OTHER_SITE)).toBe(false);
    expect(answer.sources.declarations).toEqual([
      { worksiteId: SITE, reference: '1TESTREF00001', startsOn: '2026-11-01' },
    ]);
    expect(answer.sources.orders).toContainEqual({
      id: order,
      worksiteId: SITE,
      title: 'Insulate the roof (demo)',
      plannedOn: '2026-11-20',
    });
    expect(answer.sources.photos).toEqual([
      {
        id: photo,
        orderId: order,
        worksiteId: SITE,
        orderTitle: 'Insulate the roof (demo)',
        addedAt: AT,
      },
    ]);
    expect(answer.statements).toEqual([]);
  });

  it('stores the whole sheet against its version', async () => {
    const facts = {
      worksiteId: SITE,
      applied: 'from-march-2026',
      applicantNamed: 'yes',
      worksDoneOn: '2026-11-20',
      lines: { [line]: { kind: 'roof-insulation', values: { rd: '4.5', brand: 'Example' } } },
    };
    const saved = await put({ version: 0, ...facts });
    expect(saved.status, await saved.clone().text()).toBe(200);
    expect(await json(saved)).toEqual({ ...facts, version: 1 });
    expect((await read()).sheet).toEqual({ ...facts, version: 1 });
    expect(await json(await put({ version: 0, ...facts }))).toMatchObject({ version: 1 });
    const stale = await put({ version: 0, applied: 'before-march-2026' });
    expect(stale.status).toBe(409);
    expect(await reason(stale)).toBe('stale-version');
    expect(await json(await put({ version: 1 }))).toMatchObject({ version: 2, lines: {} });
  });

  it('refuses another project’s site, an unknown line and an unknown invoice', async () => {
    expect((await put({ version: 0, worksiteId: OTHER_SITE })).status).toBe(422);
    const foreign = { [UNKNOWN]: { kind: 'pipes', values: {} } };
    expect((await put({ version: 0, lines: foreign })).status).toBe(422);
    expect((await put({ applied: null })).status).toBe(422);
    expect((await put({ version: 0 }, admin, UNKNOWN)).status).toBe(404);
    expect((await call(sheetPath(UNKNOWN), { cookie: admin })).status).toBe(404);
  });

  it('goes with a discarded draft', async () => {
    await put({ version: 0, applicantNamed: 'yes' });
    const gone = await post(`/invoices/${invoice}/discard`, { version: await version() });
    expect(gone.status, await gone.clone().text()).toBe(200);
    expect(await env.DB.prepare('SELECT COUNT(*) AS n FROM premium_sheets').first('n')).toBe(0);
  });
});

describe('premium statement', () => {
  it('needs an issued invoice, and is kept word for word while the sheet moves on', async () => {
    await put({ version: 0, applicantNamed: 'yes' });
    const early = await statement();
    expect(early.status).toBe(409);
    expect(await reason(early)).toBe('not-issued');
    await issueInvoice();

    const id = crypto.randomUUID();
    const first = await statement({ id });
    expect(first.status, await first.clone().text()).toBe(201);
    expect((await statement({ id })).status).toBe(200);
    const reused = await statement({ id, content: content('9') });
    expect(await reason(reused)).toBe('mutation-reused');

    await put({ version: 1, applicantNamed: 'no' });
    expect(await reason(await statement())).toBe('stale-version');
    const later = { sheetVersion: 2, rulesVersion: 2, content: content('6') };
    expect((await statement(later)).status).toBe(201);
    const { statements } = await read();
    expect(statements).toHaveLength(2);
    expect(statements.find((kept) => kept.id === id)).toMatchObject({
      rulesVersion: 1,
      content: content('4.5'),
    });
  });

  it('refuses content that is not a sheet', async () => {
    await put({ version: 0, applicantNamed: 'yes' });
    await issueInvoice();
    expect((await statement({ content: { title: 'x', sections: [] } })).status).toBe(422);
    expect((await statement({ id: 'x' })).status).toBe(422);
    expect((await statement({ rulesVersion: 0 })).status).toBe(422);
  });
});

it('offers recorded certificate numbers only while the company chose it (ADR 0211)', async () => {
  const certificate = (over: Record<string, unknown>) =>
    post('/safety-qualifications', {
      id: crypto.randomUUID(),
      workerId: ROBIN,
      kind: 'other',
      label: 'Heat pumps (demo)',
      reference: 'DEMO-CERT-1',
      obtainedOn: '2025-01-06',
      validUntil: '2030-01-06',
      ...over,
    });
  for (const over of [
    {},
    { label: 'Without a number', reference: null },
    { kind: 'first-aid', label: null, reference: 'DEMO-AID' },
  ]) {
    const saved = await certificate(over);
    expect(saved.status, await saved.clone().text()).toBe(201);
  }
  const sources = async () => (await read()).sources as Record<string, unknown>;
  expect(await sources()).not.toHaveProperty('certificates');
  const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
  const chosen = await call('/api/v1/company-choices', {
    method: 'PUT',
    cookie: admin,
    body: { ...current, premiumCertificates: true },
  });
  expect(chosen.status).toBe(200);
  const offered = {
    number: 'DEMO-CERT-1',
    label: 'Heat pumps (demo)',
    workerName: 'Robin Worker (demo)',
    validUntil: '2030-01-06',
  };
  expect((await sources())['certificates']).toEqual([offered]);
  await env.DB.prepare("UPDATE safety_qualifications SET withdrawn_on = '2026-11-01'").run();
  expect((await sources())['certificates']).toEqual([]);
});

it('is hidden from supervisors, workers and anonymous requests', async () => {
  await put({ version: 0, applicantNamed: 'yes' });
  await issueInvoice();
  for (const cookie of [supervisor, worker]) {
    expect((await call(sheetPath(), { cookie })).status).toBe(404);
    expect((await put({ version: 1 }, cookie)).status).toBe(404);
    expect((await statement({}, cookie)).status).toBe(404);
  }
  expect((await call(sheetPath())).status).toBe(401);
  expect((await read()).sheet.version).toBe(1);
});

it('audits versions only', async () => {
  await put({ version: 0, applicantNamed: 'yes' });
  await issueInvoice();
  await statement();
  const events = await env.DB.prepare(
    `SELECT action, resource_id AS invoice, json_each.key AS key, json_each.value AS value
     FROM audit_events, json_each(metadata) WHERE action LIKE 'invoice.premium-%' ORDER BY action`,
  ).all();
  expect(events.results).toEqual([
    { action: 'invoice.premium-sheet-saved', invoice, key: 'version', value: 1 },
    { action: 'invoice.premium-statement-issued', invoice, key: 'version', value: 1 },
  ]);
});
