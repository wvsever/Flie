import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, ORIGIN, resetDatabase, signIn, workerEnv } from '../support/api';

// BC49, ADR 0114: hazardous products with their safety data sheets, per site.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const NOWHERE = '00000000-0000-4000-8000-000000000000';
const PDF = new TextEncoder().encode('%PDF-1.7 synthetic safety data sheet');
const today = localDateIn(new Date(), 'Europe/Brussels');

interface Product {
  id: string;
  name: string;
  hasFile: boolean;
  version: number;
}
const foam = (over: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  name: ' PU  foam (demo) ',
  supplier: 'Example Chemicals (demo)',
  sheetUrl: 'https://chemicals.example.invalid/sheets/foam-nl.pdf',
  sheetOn: '2026-03-02',
  sheetLanguage: 'nl',
  diisocyanates: 'yes',
  ...over,
});

let admin = '';
let supervisor = '';
let employee = '';
beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, employee] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});
const get = (path: string, cookie = admin) => call(`/api/v1${path}`, { cookie });
const send = (method: string, path: string, body?: unknown, cookie = admin) =>
  call(`/api/v1${path}`, { method, cookie, body });
const putSheet = (id: string, bytes: Uint8Array, cookie = admin, overrides = {}) =>
  worker.fetch(
    new Request(`${ORIGIN}/api/v1/hazardous-products/${id}/sheet`, {
      method: 'PUT',
      headers: { cookie, 'content-type': 'application/pdf', 'sec-fetch-site': 'same-origin' },
      body: bytes,
    }),
    workerEnv(overrides),
  );
const reasonOf = async (response: Response): Promise<unknown[]> => {
  const problem = await json<{ field?: string; reason?: string }>(response);
  return [response.status, problem.field, problem.reason];
};
async function add(over: Record<string, unknown> = {}): Promise<Product> {
  const response = await send('POST', '/hazardous-products', foam(over));
  expect(response.status, await response.clone().text()).toBe(201);
  return (await json<{ product: Product }>(response)).product;
}
async function choose(workerProductSheets: boolean): Promise<void> {
  const current = await json(await get('/company-choices'));
  const saved = await send('PUT', '/company-choices', { ...current, workerProductSheets });
  expect(saved.status).toBe(200);
}
const link = (productId: string, site = HARBOUR, body: unknown = {}, cookie = admin) =>
  send('PUT', `/worksites/${site}/products/${productId}`, body, cookie);

describe('hazardous products', () => {
  it('records, replays, changes against the version, removes, and audits without the text', async () => {
    const one = foam();
    expect((await send('POST', '/hazardous-products', one)).status).toBe(201);
    expect((await send('POST', '/hazardous-products', one)).status).toBe(200);
    expect(
      await reasonOf(await send('POST', '/hazardous-products', { ...one, name: 'Glue' })),
    ).toEqual([409, undefined, 'mutation-reused']);
    const path = `/hazardous-products/${one.id}`;
    const changed = { ...one, diisocyanates: 'no', version: 1 };
    expect(await json(await send('PUT', path, changed))).toMatchObject({
      name: 'PU foam (demo)',
      diisocyanates: 'no',
      version: 2,
    });
    // The same save again changes nothing; another one on the old version is refused.
    expect(await json(await send('PUT', path, changed))).toMatchObject({ version: 2 });
    expect(await reasonOf(await send('PUT', path, { ...one, version: 1 }))).toEqual([
      409,
      undefined,
      'stale-version',
    ]);
    expect((await send('DELETE', path)).status).toBe(200);
    expect((await send('DELETE', path)).status).toBe(404);
    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'hazardous-product' ORDER BY rowid",
    ).all<{ action: string; metadata: string }>();
    expect(audit.results.map((row) => row.action)).toEqual([
      'hazardous-product.added',
      'hazardous-product.changed',
      'hazardous-product.removed',
    ]);
    expect(JSON.stringify(audit.results)).not.toMatch(/foam|Chemicals|invalid/i);
  });

  it.each([
    [{ id: 'x' }, 'id', 'uuid'],
    [{ name: ' ' }, 'name', 'required'],
    [{ name: 'x'.repeat(81) }, 'name', 'length'],
    [{ sheetUrl: 'http://chemicals.example.invalid/a.pdf' }, 'sheetUrl', 'https'],
    [{ sheetUrl: 'javascript:alert(1)' }, 'sheetUrl', 'https'],
    [{ sheetUrl: 'https://user@chemicals.example.invalid/' }, 'sheetUrl', 'https'],
    [{ sheetOn: addDays(today, 1) }, 'sheetOn', 'not-after-today'],
    [{ sheetLanguage: 'xx' }, 'sheetLanguage', 'unknown'],
    [{ diisocyanates: null }, 'diisocyanates', 'unknown'],
  ])('refuses %j', async (over, field, reason) => {
    expect(await reasonOf(await send('POST', '/hazardous-products', foam(over)))).toEqual([
      422,
      field,
      reason,
    ]);
  });

  it('stores one PDF per product, replaces it in place and removes it with the product', async () => {
    const { id } = await add();
    expect(await reasonOf(await putSheet(id, new Uint8Array([1, 2, 3, 4, 5])))).toEqual([
      422,
      'file',
      'type',
    ]);
    expect((await get(`/hazardous-products/${id}/sheet`)).status).toBe(404);
    expect((await putSheet(id, new Uint8Array(5 * 1024 * 1024 + 1))).status).toBe(413);
    expect(await json(await putSheet(id, PDF))).toMatchObject({ hasFile: true });
    const key = () =>
      env.DB.prepare('SELECT object_key AS k FROM hazardous_products').first<string>('k');
    const first = (await key()) ?? '';
    expect(first).toMatch(/^product-sheets\//);
    const file = await get(`/hazardous-products/${id}/sheet`);
    expect(file.headers.get('content-type')).toBe('application/pdf');
    expect(file.headers.get('content-disposition')).toMatch(/^attachment/);
    expect(file.headers.get('x-content-type-options')).toBe('nosniff');
    expect(new Uint8Array(await file.arrayBuffer())).toEqual(PDF);
    await putSheet(id, new TextEncoder().encode('%PDF-1.7 newer'));
    expect(await key()).toBe(first);
    await send('DELETE', `/hazardous-products/${id}`);
    expect(await env.FILES.head(first)).toBeNull();
    expect((await putSheet(id, PDF, admin, { FILES: undefined })).status).toBe(503);
  });

  it('shows a site’s products to its supervisor only, and lets administrators alone change them', async () => {
    const { id } = await add();
    await putSheet(id, PDF);
    expect((await link(id)).status).toBe(200);
    expect((await link(id)).status).toBe(200);
    const seen = await json<{ products: Product[]; deliveries?: unknown }>(
      await get(`/worksites/${HARBOUR}/products`, supervisor),
    );
    expect(seen.products).toMatchObject([{ id, name: 'PU foam (demo)', inUse: true }]);
    expect(seen.deliveries).toBeUndefined();
    expect(await json(await get(`/worksites/${HARBOUR}/products`))).toHaveProperty('deliveries');
    expect((await get(`/hazardous-products/${id}/sheet`, supervisor)).status).toBe(200);
    expect((await get(`/worksites/${NOWHERE}/products`)).status).toBe(404);
    expect((await get(`/worksites/${HARBOUR}/products`, employee)).status).toBe(403);
    for (const cookie of [supervisor, employee]) {
      expect((await get('/hazardous-products', cookie)).status).toBe(403);
      expect((await send('POST', '/hazardous-products', foam(), cookie)).status).toBe(403);
      expect((await link(id, HARBOUR, {}, cookie)).status).toBe(403);
      expect((await putSheet(id, PDF, cookie)).status).toBe(403);
      expect(
        (await send('DELETE', `/worksites/${HARBOUR}/products/${id}`, undefined, cookie)).status,
      ).toBe(403);
    }
    expect(await reasonOf(await link(id, HARBOUR, { workOrderId: NOWHERE }))).toEqual([
      422,
      'workOrderId',
      'unknown',
    ]);
    expect(await reasonOf(await link(id, HARBOUR, { deliveryId: NOWHERE }))).toEqual([
      422,
      'deliveryId',
      'unknown',
    ]);
    const unlink = () => send('DELETE', `/worksites/${HARBOUR}/products/${id}`);
    expect((await unlink()).status).toBe(200);
    expect((await unlink()).status).toBe(404);
    expect((await get(`/hazardous-products/${id}/sheet`, supervisor)).status).toBe(404);
  });

  it('gives a worker the sheets of their own sites, only while the company switched it on', async () => {
    const assigned = await env.DB.prepare(
      `SELECT a.worksite_id AS id FROM assignments a JOIN workers w ON w.id = a.worker_id
       WHERE w.user_id = ? AND a.starts_on <= ?2 AND (a.ends_on IS NULL OR a.ends_on >= ?2)`,
    )
      .bind(DEMO.employee, today)
      .all<{ id: string }>();
    const own = assigned.results[0]?.id ?? '';
    const other = [HARBOUR, YARD].find((id) => !assigned.results.some((row) => row.id === id));
    const mine = await add();
    await putSheet(mine.id, PDF);
    await link(mine.id, own);
    const sheets = async () => json(await get('/me/product-sheets', employee));
    expect(await sheets()).toEqual({ enabled: false, products: [] });
    expect((await get(`/hazardous-products/${mine.id}/sheet`, employee)).status).toBe(404);
    await choose(true);
    expect(await sheets()).toMatchObject({ enabled: true, products: [{ id: mine.id }] });
    expect((await get(`/hazardous-products/${mine.id}/sheet`, employee)).status).toBe(200);
    if (other !== undefined) {
      const theirs = await add({ name: 'Glue (demo)' });
      await putSheet(theirs.id, PDF);
      await link(theirs.id, other);
      expect(await sheets()).toMatchObject({ products: [{ id: mine.id }] });
      expect((await get(`/hazardous-products/${theirs.id}/sheet`, employee)).status).toBe(404);
    }
  });

  it('gives a driver what is on board of the vehicle they hold today, with its sheet', async () => {
    const product = await add({ transportLine: 'UN 1950 AEROSOLS (demo)' });
    await putSheet(product.id, PDF);
    const [van, load] = [crypto.randomUUID(), crypto.randomUUID()];
    const at = '2026-01-05T08:00:00Z';
    await env.DB.batch([
      env.DB.prepare('DELETE FROM vehicle_assignments'),
      env.DB.prepare(
        "INSERT INTO vehicles (id, label, odometer_unit, created_at, updated_at) VALUES (?1, 'Van 9 (demo)', 'km', ?2, ?2)",
      ).bind(van, at),
      env.DB.prepare(
        `INSERT INTO vehicle_loads (id, vehicle_id, product_id, packages, amount_thousandths, unit,
           counted_on, created_at, updated_at) VALUES (?, ?, ?, 6, 750, 'l', ?, ?, ?)`,
      ).bind(load, van, product.id, today, at, at),
    ]);
    const hold = (startsOn: string, endsOn: string | null) =>
      env.DB.prepare(
        `INSERT INTO vehicle_assignments (id, vehicle_id, worker_id, starts_on, ends_on, created_at, updated_at)
         SELECT ?1, ?2, id, ?3, ?4, ?5, ?5 FROM workers WHERE user_id = ?6`,
      )
        .bind(crypto.randomUUID(), van, startsOn, endsOn, at, DEMO.employee)
        .run();
    const mine = async () =>
      (
        await json<{ products: { id: string; onBoard?: object }[] }>(
          await get('/me/product-sheets', employee),
        )
      ).products.filter(({ onBoard }) => onBoard !== undefined);
    const sheet = async () =>
      (await get(`/hazardous-products/${product.id}/sheet`, employee)).status;
    await choose(true);
    // Until yesterday: the van is somebody else's today.
    await hold('2026-01-05', addDays(today, -1));
    expect(await mine()).toEqual([]);
    expect(await sheet()).toBe(404);
    await hold(today, null);
    expect(await mine()).toMatchObject([
      {
        id: product.id,
        worksiteLabel: null,
        hasFile: true,
        onBoard: {
          id: load,
          vehicleLabel: 'Van 9 (demo)',
          packages: 6,
          amountThousandths: 750,
          unit: 'l',
          countedOn: today,
          transportLine: 'UN 1950 AEROSOLS (demo)',
        },
      },
    ]);
    expect(await sheet()).toBe(200);
    await choose(false);
    expect(await mine()).toEqual([]);
    expect(await sheet()).toBe(404);
  });

  it('names products with or perhaps with diisocyanates in the ready-to-start check and dossier', async () => {
    const yes = await add();
    const unknown = await add({
      name: 'Old glue (demo)',
      diisocyanates: 'unknown',
      sheetUrl: null,
    });
    const no = await add({ name: 'Sealant (demo)', diisocyanates: 'no' });
    for (const product of [yes, unknown, no]) await link(product.id);
    const workerId = await env.DB.prepare('SELECT id FROM workers WHERE user_id = ?')
      .bind(DEMO.employee)
      .first<string>('id');
    await env.DB.prepare(
      `INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, created_by, created_at)
       VALUES (?, ?, ?, ?, '08:00', '16:00', ?, '2026-01-05T08:00:00Z')`,
    )
      .bind(crypto.randomUUID(), workerId, HARBOUR, today, DEMO.admin)
      .run();
    const ready = await json<{ products: unknown[] }>(await get(`/ready-check?date=${today}`));
    expect(ready.products).toEqual([
      { worksiteId: HARBOUR, name: 'Old glue (demo)', diisocyanates: 'unknown' },
      { worksiteId: HARBOUR, name: 'PU foam (demo)', diisocyanates: 'yes' },
    ]);
    // The Plan page asks about the training for the whole week, only where the answer is yes.
    const inUse = async () =>
      (await json<{ diisocyanateProducts: unknown[] }>(await get('/safety'))).diisocyanateProducts;
    expect(await inUse()).toEqual([{ worksiteId: HARBOUR, name: 'PU foam (demo)' }]);
    await env.DB.prepare("UPDATE worksites SET state = 'archived' WHERE id = ?")
      .bind(HARBOUR)
      .run();
    expect(await inUse()).toEqual([]);
    await env.DB.prepare("UPDATE worksites SET state = 'active' WHERE id = ?").bind(HARBOUR).run();
    const dossier = await json<{ products: unknown[] }>(
      await send('POST', `/worksites/${HARBOUR}/inspection-dossiers`, {
        inspector: 'well-being',
        from: addDays(today, -6),
        to: today,
      }),
    );
    expect(dossier.products).toEqual([
      { name: 'Old glue (demo)', diisocyanates: 'unknown', sheetOn: '2026-03-02', hasSheet: false },
      { name: 'PU foam (demo)', diisocyanates: 'yes', sheetOn: '2026-03-02', hasSheet: true },
      { name: 'Sealant (demo)', diisocyanates: 'no', sheetOn: '2026-03-02', hasSheet: true },
    ]);
  });
});

describe('diisocyanate training', () => {
  const training = (over: Record<string, unknown> = {}) => ({
    id: crypto.randomUUID(),
    kind: 'diisocyanate-training',
    obtainedOn: '2023-06-20',
    validUntil: '2028-06-19',
    trainingLevel: 'general',
    ...over,
  });
  const record = async (over: Record<string, unknown> = {}) => {
    const workerId = await env.DB.prepare('SELECT id FROM workers WHERE user_id = ?')
      .bind(DEMO.employee)
      .first<string>('id');
    return send('POST', '/safety-qualifications', { workerId, ...training(over) });
  };

  it('is recorded with its level, which stays when only the last day changes', async () => {
    const response = await record();
    expect(response.status).toBe(201);
    const { id, version } = (
      await json<{ qualification: { id: string; version: number } }>(response)
    ).qualification;
    const changed = await send('PATCH', `/safety-qualifications/${id}`, {
      version,
      validUntil: '2028-06-01',
    });
    expect(await json(changed)).toMatchObject({
      trainingLevel: 'general',
      validUntil: '2028-06-01',
    });
  });

  it('refuses an exemption, an unknown level and a level on another kind', async () => {
    expect(await reasonOf(await record({ exemptionReason: 'Experience' }))).toEqual([
      422,
      'exemptionReason',
      'not-allowed',
    ]);
    expect(await reasonOf(await record({ trainingLevel: 'expert' }))).toEqual([
      422,
      'trainingLevel',
      'unknown-level',
    ]);
    expect(await reasonOf(await record({ kind: 'first-aid' }))).toEqual([
      422,
      'trainingLevel',
      'not-allowed',
    ]);
  });

  it('cannot be required for a whole site', async () => {
    const response = await send('PUT', `/worksites/${HARBOUR}/safety-requirements`, {
      version: 0,
      kinds: ['diisocyanate-training'],
    });
    expect(await reasonOf(response)).toEqual([422, 'kinds', 'unknown-kind']);
  });
});
