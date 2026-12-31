import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC95, ADR 0220: a product the company supplied breaks down. Encrypted (ADR 0153) and deletable.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const FILE = '6a1d2c3b-4e5f-4a6b-8c7d-9e0f1a2b3c01';
const PATH = `/api/v1/after-sales/${FILE}/product`;
/** A synthetic 256-bit test key. */
const WITH_KEY = {
  OFFICIAL_ID_KEY: btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, i) => i + 1))),
} as const;
const today = localDateIn(new Date(), 'Europe/Brussels');
const reported = addDays(today, -5);
const found = addDays(today, -10);
const delivered = addDays(today, -400);

let admin = '';
let supervisor = '';
let employee = '';

const send = async (
  method: 'POST' | 'PUT',
  path: string,
  body: Record<string, unknown>,
  status = 200,
): Promise<void> => {
  const response = await call(`/api/v1${path}`, { method, cookie: admin, body });
  expect(response.status, await response.clone().text()).toBe(status);
};
const choose = async (afterSales: boolean): Promise<void> => {
  const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
  await send('PUT', '/company-choices', { ...current, afterSales });
};

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, employee] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
  await choose(true);
  await send(
    'POST',
    '/after-sales',
    {
      id: FILE,
      worksiteId: HARBOUR,
      reportedOn: reported,
      description: 'The boiler leaks (synthetic)',
      basis: 'undecided',
      state: 'new',
    },
    201,
  );
});

const product = (over: Record<string, unknown> = {}) => ({
  buyer: 'private',
  job: 'sale',
  product: 'Heat pump boiler (synthetic)',
  serial: 'SN-77-X',
  deliveredOn: delivered,
  foundOn: found,
  remedy: 'repair',
  remedyOn: today,
  ownMinutes: 90,
  materialsCents: 12_500,
  version: 0,
  ...over,
});
const put = (body: unknown, cookie = admin, keys: object = WITH_KEY) =>
  call(PATH, { method: 'PUT', cookie, body, env: keys });
const get = (cookie = admin, keys: object = WITH_KEY) => call(PATH, { cookie, env: keys });
const remove = (cookie = admin) => call(PATH, { method: 'DELETE', cookie, env: {} });
const reasonOf = async (response: Response): Promise<unknown[]> => {
  const { field, reason } = await json<{ field?: string; reason?: string }>(response);
  return [response.status, field, reason];
};
const rows = async (sql: string): Promise<Record<string, unknown>[]> =>
  (await env.DB.prepare(sql).all()).results;
const stored = () => rows('SELECT * FROM supplied_products');
const events = () =>
  rows(
    "SELECT action, metadata FROM audit_events WHERE action LIKE 'after-sales-file.supplied-product%' ORDER BY rowid",
  );

describe('products the company supplied', () => {
  it('stores the facts encrypted, and says nothing in the audit', async () => {
    expect(await json(await get())).toMatchObject({
      enabled: true,
      recorded: false,
      reportedOn: reported,
      product: null,
    });
    const saved = await put(product());
    expect(saved.status, await saved.clone().text()).toBe(200);
    expect(await json(await get())).toMatchObject({
      recorded: true,
      product: { serial: 'SN-77-X', deliveredOn: delivered, toldOn: null, version: 1 },
    });
    const [row] = await stored();
    expect(row?.['sealed']).toMatch(/^v1\./);
    const readable = JSON.stringify([row, await events()]);
    for (const fact of ['SN-77-X', 'repair', delivered, found])
      expect(readable).not.toContain(fact);
    expect(await events()).toEqual([
      { action: 'after-sales-file.supplied-product-saved', metadata: '{"version":1}' },
    ]);
  });

  it('changes the version read, and repeats nothing', async () => {
    await put(product());
    expect(await json(await put(product()))).toMatchObject({ product: { version: 1 } });
    const stale = await put(product({ remedy: 'replacement' }));
    expect(await reasonOf(stale)).toEqual([409, undefined, 'stale-version']);
    const next = await put(product({ remedy: 'replacement', version: 1 }));
    expect(await json(next)).toMatchObject({ product: { remedy: 'replacement', version: 2 } });
  });

  it('refuses what it does not know, and days that cannot be', async () => {
    for (const [change, field, reason] of [
      [{ buyer: 'neighbour' }, 'buyer', 'unknown'],
      [{ deliveredOn: addDays(today, 1) }, 'deliveredOn', 'not-after-today'],
      [{ foundOn: addDays(reported, 1) }, 'foundOn', 'after-report'],
      [{ foundOn: addDays(delivered, -1) }, 'foundOn', 'order'],
      [{ remedy: null }, 'remedy', 'required'],
      [{ remedyOn: found, earlierRepairOn: today }, 'earlierRepairOn', 'order'],
      [{ ownMinutes: -1 }, 'ownMinutes', 'range'],
      [{ version: null }, 'version', 'required'],
    ] as const)
      expect(await reasonOf(await put(product(change)))).toEqual([422, field, reason]);
    expect(await stored()).toEqual([]);
  });

  it('is for administrators, and shows nothing while the choice is off', async () => {
    for (const cookie of [supervisor, employee])
      for (const response of [
        await get(cookie),
        await put(product(), cookie),
        await remove(cookie),
      ])
        expect(response.status).toBe(403);
    expect((await call(PATH.replace(FILE, PROJECT), { cookie: admin })).status).toBe(404);
    await put(product());
    await choose(false);
    expect(await json(await get())).toEqual({ enabled: false, recorded: true });
    expect(await reasonOf(await put(product({ version: 1 })))).toEqual([
      409,
      undefined,
      'switched-off',
    ]);
    expect((await remove()).status).toBe(200);
    expect(await stored()).toEqual([]);
    expect((await remove()).status).toBe(404);
  });

  it('stores nothing readable without a key', async () => {
    const missing = [503, undefined, 'personal-data-key-missing'];
    expect(await reasonOf(await put(product(), admin, {}))).toEqual(missing);
    expect(await stored()).toEqual([]);
    expect(await reasonOf(await get(admin, {}))).toEqual(missing);
  });

  it('suggests the orders and appliances of the site', async () => {
    const order = crypto.randomUUID();
    await env.DB.batch([
      env.DB.prepare(
        `INSERT INTO purchase_orders (id, worksite_id, supplier_name, reference, ordered_on,
           request_sha256, state, ordered_by, created_at)
         VALUES (?, ?, 'Supplier (synthetic)', 'PO-9', ?, ?, 'ordered', ?, '2027-01-01T00:00:00Z')`,
      ).bind(order, HARBOUR, today, '0'.repeat(64), DEMO.admin),
      env.DB.prepare(
        `INSERT INTO purchase_order_lines (order_id, position, item, quantity_thousandths, unit)
         VALUES (?, 1, 'Boiler', 1000, 'piece')`,
      ).bind(order),
      env.DB.prepare(
        `INSERT INTO purchase_deliveries (id, order_id, delivered_on, note_number, state, recorded_by, recorded_at)
         VALUES (?, ?, ?, 'DN-4', 'recorded', ?, '2027-01-01T00:00:00Z')`,
      ).bind(crypto.randomUUID(), order, today, DEMO.admin),
      env.DB.prepare(
        `INSERT INTO maintained_appliances (id, worksite_id, kind, label, identifier, created_at, updated_at)
         VALUES (?, ?, 'boiler', 'Boiler in the cellar', 'SN-1', '2027-01-01T00:00:00Z', '2027-01-01T00:00:00Z')`,
      ).bind(crypto.randomUUID(), HARBOUR),
    ]);
    const { suggestions } = await json<{
      suggestions: { orders: Record<string, unknown>[]; devices: Record<string, unknown>[] };
    }>(await get());
    expect(suggestions.orders.find((one) => one['id'] === order)).toEqual({
      id: order,
      supplier: 'Supplier (synthetic)',
      reference: 'PO-9',
      orderedOn: today,
      items: 'Boiler',
      deliveryNote: 'DN-4',
    });
    expect(suggestions.devices).toEqual([
      expect.objectContaining({ name: 'Boiler in the cellar', serial: 'SN-1' }),
    ]);
  });

  it('lists the material of the file’s own work order, with the price of an order', async () => {
    const [work, other] = [crypto.randomUUID(), crypto.randomUUID()];
    const order = (id: string, on: string, state: string, workOrder: string | null) =>
      env.DB.prepare(
        `INSERT INTO purchase_orders (id, worksite_id, work_order_id, supplier_name, ordered_on,
           request_sha256, state, ordered_by, created_at, closed_by, closed_at)
         VALUES (?1, ?2, ?3, 'Supplier (synthetic)', ?4, ?5, ?6, ?7, '2027-01-01T00:00:00Z',
           CASE ?6 WHEN 'ordered' THEN NULL ELSE ?7 END,
           CASE ?6 WHEN 'ordered' THEN NULL ELSE '2027-01-01T00:00:00Z' END)`,
      ).bind(id, HARBOUR, workOrder, on, '0'.repeat(64), state, DEMO.admin);
    const priced = (id: string, item: string, unit: string, cents: number | null) =>
      env.DB.prepare(
        `INSERT INTO purchase_order_lines (order_id, position, item, quantity_thousandths, unit, unit_price_cents)
         VALUES (?1, (SELECT count(*) + 1 FROM purchase_order_lines WHERE order_id = ?1), ?2, 1000, ?3, ?4)`,
      ).bind(id, item, unit, cents);
    const booked = (on: string, item: string, quantity: number, reverses: string | null = null) => {
      const id = crypto.randomUUID();
      return {
        id,
        row: env.DB.prepare(
          `INSERT INTO work_order_materials (id, work_order_id, item, quantity_thousandths, unit, reverses_id, booked_by, booked_at)
           VALUES (?, ?, ?, ?, 'piece', ?, ?, '2027-01-01T00:00:00Z')`,
        ).bind(id, on, item, quantity, reverses, DEMO.admin),
      };
    };
    for (const id of [work, other])
      await send(
        'POST',
        `/worksites/${HARBOUR}/work-orders`,
        { id, title: 'Repair (synthetic)', plannedOn: today },
        201,
      );
    const [own, newer, cancelled] = [1, 2, 3].map(() => crypto.randomUUID()) as [
      string,
      string,
      string,
    ];
    const undone = booked(work, 'Pump', 1000);
    await env.DB.batch([
      order(own, addDays(today, -9), 'ordered', work),
      order(newer, addDays(today, -2), 'ordered', null),
      order(cancelled, addDays(today, -1), 'cancelled', null),
      priced(own, 'valve ', 'piece', 4000),
      priced(newer, 'Valve', 'piece', 9900),
      priced(newer, 'Seal', 'piece', 250),
      priced(newer, 'Glue', 'litre', 700),
      priced(cancelled, 'Seal', 'piece', 1),
      undone.row,
      booked(work, 'Pump', -1000, undone.id).row,
      booked(work, 'Valve', 1500).row,
      booked(work, 'Seal', 2000).row,
      booked(work, 'Glue', 1000).row,
      booked(other, 'Not from here', 1000).row,
    ]);
    const materials = async () =>
      (await json<{ suggestions: { materials: { item: string }[] } }>(await get())).suggestions
        .materials;
    expect(await materials()).toEqual([]);
    await env.DB.prepare('UPDATE after_sales_files SET work_order_id = ?').bind(work).run();
    const found = await materials();
    expect(found).toHaveLength(3);
    expect(found).toEqual(
      expect.arrayContaining(
        [
          { item: 'Valve', quantityThousandths: 1500, unit: 'piece', priceCents: 4000 },
          { item: 'Seal', quantityThousandths: 2000, unit: 'piece', priceCents: 250 },
          { item: 'Glue', quantityThousandths: 1000, unit: 'piece', priceCents: null },
        ].map((line) => expect.objectContaining(line) as unknown),
      ),
    );
  });

  it('is in the customer’s export and goes with the customer’s erasure', async () => {
    await put(product());
    const id = crypto.randomUUID();
    const name = 'Morgan Example (synthetic customer)';
    await send(
      'POST',
      '/customers',
      { id, displayName: name, email: 'morgan@example.invalid' },
      201,
    );
    const access = { id: crypto.randomUUID(), projectId: PROJECT, startsOn: today, endsOn: null };
    await send('POST', `/customers/${id}/projects`, access, 201);
    const exported = async (keys: object) =>
      (
        await json<{ sections: { suppliedProducts: unknown[] } }>(
          await call(`/api/v1/customers/${id}/export`, { cookie: admin, env: keys }),
        )
      ).sections.suppliedProducts;
    expect(await exported(WITH_KEY)).toMatchObject([{ fileId: FILE, serial: 'SN-77-X' }]);
    expect(await exported({})).toMatchObject([{ fileId: FILE, unreadable: true }]);
    await env.DB.prepare("UPDATE customers SET state = 'deactivated', deactivated_at = ?")
      .bind(new Date().toISOString())
      .run();
    await send('POST', `/customers/${id}/erase`, { confirmName: name });
    expect(await stored()).toEqual([]);
    expect(await events()).toEqual([]);
    expect(await rows('SELECT id FROM after_sales_files')).toHaveLength(1);
  });

  it('goes with its file: removed by hand, or by the nightly run', async () => {
    await put(product());
    const gone = await call(`/api/v1/after-sales/${FILE}`, { method: 'DELETE', cookie: admin });
    expect(gone.status).toBe(200);
    expect(await stored()).toEqual([]);

    await send(
      'POST',
      '/after-sales',
      {
        id: FILE,
        worksiteId: HARBOUR,
        reportedOn: reported,
        description: 'Again (synthetic)',
        basis: 'undecided',
        state: 'new',
      },
      201,
    );
    await put(product());
    await env.DB.prepare(
      "UPDATE after_sales_files SET state = 'done', reported_on = '2001-01-01', closed_on = '2001-02-01'",
    ).run();
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );
    expect(await stored()).toEqual([]);
    expect(await events()).toEqual([]);
  });
});
