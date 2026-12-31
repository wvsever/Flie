import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC106, ADR 0228: where a faulty product was installed, and whom the company told. Synthetic
// products, suppliers and customers.
const KEY = btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, index) => index + 1)));
const LOCKED: { OFFICIAL_ID_KEY?: string } = {};
const UNLOCKED: { OFFICIAL_ID_KEY?: string } = { OFFICIAL_ID_KEY: KEY };
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const NORTH = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const SOUTH = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03';
const EAST = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const today = localDateIn(new Date(), 'Europe/Brussels');
const at = new Date().toISOString();
const id = (): string => crypto.randomUUID();

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});
type Fields = Record<string, unknown>;
const send = (
  method: string,
  path: string,
  body?: Fields,
  cookie: string | null = admin,
  keys = UNLOCKED,
) => call(`/api/v1${path}`, { method, cookie, env: keys, ...(body === undefined ? {} : { body }) });
interface Found {
  kind: string;
  name: string;
  worksiteId: string;
  archived: boolean;
  day: string | null;
  arrived: boolean;
  supplier: string | null;
  customer: string | null;
}
const search = async (
  q: string,
): Promise<{ purchasesFrom: string; found: Found[]; similar: Found[]; truncated: boolean }> => {
  const response = await send('GET', `/product-search?q=${encodeURIComponent(q)}`);
  expect(response.status, await response.clone().text()).toBe(200);
  return json(response);
};

async function order(site: string, item: string, over: Fields = {}): Promise<string> {
  const orderId = id();
  await env.DB.batch([
    env.DB.prepare(
      `INSERT INTO purchase_orders (id, worksite_id, supplier_name, ordered_on, request_sha256, state, ordered_by, created_at, closed_at, closed_by)
       VALUES (?, ?, 'Synthetic Fixings', ?, ?, ?, ?, ?, ?, ?)`,
    ).bind(
      orderId,
      site,
      addDays(today, -30),
      'a'.repeat(64),
      over['state'] ?? 'ordered',
      DEMO.admin,
      at,
      over['closedAt'] ?? null,
      over['closedAt'] === undefined ? null : DEMO.admin,
    ),
    env.DB.prepare(
      "INSERT INTO purchase_order_lines (order_id, position, item, quantity_thousandths, unit) VALUES (?, 1, ?, 1000, 'box')",
    ).bind(orderId, item),
  ]);
  return orderId;
}
async function deliver(orderId: string, day: string): Promise<void> {
  const delivery = id();
  await env.DB.batch([
    env.DB.prepare(
      `INSERT INTO purchase_deliveries (id, order_id, delivered_on, state, recorded_by, recorded_at)
       VALUES (?, ?, ?, 'recorded', ?, ?)`,
    ).bind(delivery, orderId, day, DEMO.admin, at),
    env.DB.prepare(
      'INSERT INTO purchase_delivery_lines (delivery_id, order_line, quantity_thousandths) VALUES (?, 1, 1000)',
    ).bind(delivery),
  ]);
}

describe('where a faulty product was installed (BC106)', () => {
  it('finds it on orders and product lists, also on a closed site, and keeps K70 apart from K7', async () => {
    await deliver(await order(NORTH, 'Cable clip K7'), addDays(today, -20));
    await order(SOUTH, 'cable clip K7 (blue)');
    await order(SOUTH, 'Cable clip K70');
    await order(NORTH, 'Cable clip K7', { state: 'cancelled', closedAt: at });
    const product = id();
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO hazardous_products (id, name, diisocyanates, created_at, updated_at) VALUES (?, 'Clip K7 cable', 'no', ?, ?)",
      ).bind(product, at, at),
      env.DB.prepare(
        'INSERT INTO hazardous_product_sites (product_id, worksite_id, created_at) VALUES (?, ?, ?)',
      ).bind(product, EAST, at),
    ]);
    const { found, similar, truncated } = await search('cable clip K7');
    expect(truncated).toBe(false);
    expect(found).toHaveLength(3);
    expect(found).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          kind: 'order',
          worksiteId: NORTH,
          arrived: true,
          day: addDays(today, -20),
          supplier: 'Synthetic Fixings',
        }),
        expect.objectContaining({
          kind: 'order',
          worksiteId: SOUTH,
          arrived: false,
          archived: true,
        }),
        expect.objectContaining({ kind: 'product', worksiteId: EAST, supplier: null }),
      ]),
    );
    expect(similar.map(({ name }) => name)).toEqual(['Cable clip K70']);
  });

  it('finds a device by serial number and by model, with its customer, and booked material', async () => {
    const work = id();
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO work_orders (id, worksite_id, title, planned_on, assignee_worker_id, state, created_by, created_at, updated_at) VALUES (?, ?, 'Heat pump (demo)', ?, ?, 'assigned', ?, ?, ?)",
      ).bind(work, NORTH, today, ROBIN, DEMO.admin, at, at),
      env.DB.prepare(
        `INSERT INTO installed_devices (id, work_order_id, device, installed_on, make, model, serial, customer_name, customer_first_name, version, updated_by, created_at, updated_at)
         VALUES (?, ?, 'heat-pump', ?, 'Demo', 'Warm 5', 'SN-0042', 'Example', 'Casey', 1, ?, ?, ?)`,
      ).bind(id(), work, addDays(today, -3), DEMO.admin, at, at),
      env.DB.prepare(
        "INSERT INTO work_order_materials (id, work_order_id, item, quantity_thousandths, unit, booked_by, booked_at) VALUES (?, ?, 'Valve V9 (demo)', 1000, 'piece', ?, ?)",
      ).bind(id(), work, DEMO.admin, at),
    ]);
    for (const q of ['sn-0042', 'Warm 5'])
      expect((await search(q)).found).toEqual([
        expect.objectContaining({
          kind: 'device',
          name: 'Demo Warm 5 SN-0042',
          customer: 'Casey Example',
          supplier: null,
        }),
      ]);
    expect((await search('v9')).found).toEqual([
      expect.objectContaining({ kind: 'material', day: today }),
    ]);
    await order(NORTH, 'ÉTAIN rond É1');
    expect((await search('étain é1')).found).toHaveLength(1);
    // A percent sign is a character like any other.
    expect((await search('v%')).found).toEqual([]);
  });

  it('says from which day purchases are still there', async () => {
    const { purchasesFrom, found } = await search('nothing-here');
    expect(found).toEqual([]);
    expect(purchasesFrom).toMatch(/^\d{4}-01-01$/);
  });

  it('is for administrators only, and refuses a search that says nothing', async () => {
    const [supervisor, employee] = await Promise.all([
      signIn(DEMO.supervisor),
      signIn(DEMO.employee),
    ]);
    for (const [cookie, status] of [
      [null, 401],
      [supervisor, 403],
      [employee, 403],
    ] as const)
      for (const path of ['/product-search?q=clip', '/recall-notices'])
        expect((await send('GET', path, undefined, cookie)).status).toBe(status);
    expect((await send('POST', '/recall-notices', {}, supervisor)).status).toBe(403);
    expect((await send('GET', '/product-search?q=K')).status).toBe(422);
  });
});

describe('whom the company told (BC106)', () => {
  const choose = async (fields: Fields): Promise<void> => {
    const current = await json<Fields>(await send('GET', '/company-choices'));
    expect((await send('PUT', '/company-choices', { ...current, ...fields })).status).toBe(200);
  };
  const notice = (over: Fields = {}): Fields => ({
    id: id(),
    worksiteId: NORTH,
    product: 'Cable clip K7',
    supplier: 'Synthetic Fixings',
    customer: 'Casey Example',
    toldOn: addDays(today, -2),
    note: null,
    solvedOn: null,
    ...over,
  });
  const list = async (): Promise<{ enabled: boolean; years: number; notices: Fields[] }> =>
    json(await send('GET', '/recall-notices'));
  const count = async (): Promise<number> =>
    (await env.DB.prepare('SELECT count(*) AS n FROM recall_notices').first<{ n: number }>())?.n ??
    0;

  it('keeps nothing until the company chooses it, and nothing without a key', async () => {
    expect(await list()).toEqual({ enabled: false, years: 10, notices: [] });
    const off = await send('POST', '/recall-notices', notice());
    expect([off.status, (await json<{ reason: string }>(off)).reason]).toEqual([
      409,
      'switched-off',
    ]);
    await choose({ productRecalls: true });
    expect((await send('POST', '/recall-notices', notice(), admin, LOCKED)).status).toBe(503);
    expect(await count()).toBe(0);
  });

  it('stores a line encrypted, changes it, and removes it also while switched off', async () => {
    await choose({ productRecalls: true });
    const line = notice();
    expect((await send('POST', '/recall-notices', line)).status).toBe(201);
    expect((await send('POST', '/recall-notices', line)).status).toBe(200);
    const stored = JSON.stringify([
      (await env.DB.prepare('SELECT * FROM recall_notices').all()).results,
      (
        await env.DB.prepare(
          "SELECT * FROM audit_events WHERE resource_type = 'recall-notice'",
        ).all()
      ).results,
    ]);
    // 'K7' alone can turn up in the encrypted text by chance; it holds no spaces.
    for (const secret of ['Casey', 'clip K7', 'Fixings']) expect(stored).not.toContain(secret);
    const path = `/recall-notices/${line['id'] as string}`;
    const saved = await send('PUT', path, { ...line, version: 1, solvedOn: today });
    expect(saved.status).toBe(200);
    expect((await list()).notices).toEqual([{ ...line, solvedOn: today, version: 2 }]);
    expect((await send('PUT', path, { ...line, version: 1 })).status).toBe(409);
    for (const [over, field] of [
      [{ solvedOn: addDays(today, -5) }, 'solvedOn'],
      [{ toldOn: addDays(today, 1) }, 'toldOn'],
      [{ customer: '' }, 'customer'],
      [{ worksiteId: id() }, 'worksiteId'],
    ] as const) {
      const refused = await send('POST', '/recall-notices', notice(over));
      expect([refused.status, (await json<{ field: string }>(refused)).field]).toEqual([
        422,
        field,
      ]);
    }
    await choose({ productRecalls: false });
    expect((await list()).notices).toHaveLength(1);
    expect((await send('PUT', path, { ...line, version: 2 })).status).toBe(409);
    expect((await send('DELETE', path, undefined, admin, LOCKED)).status).toBe(200);
    expect((await send('DELETE', path)).status).toBe(404);
  });

  it('deletes a solved line at night after the chosen years, and never an open one', async () => {
    await choose({ productRecalls: true, productRecallYears: 1 });
    const solved = `${Number(today.slice(0, 4)) - 2}-12-31`;
    for (const over of [
      { toldOn: null, solvedOn: solved },
      { toldOn: solved },
      { solvedOn: today },
    ])
      expect((await send('POST', '/recall-notices', notice(over))).status).toBe(201);
    await worker.scheduled(
      {
        scheduledTime: Date.now(),
        cron: '0 3 * * *',
        noRetry: () => undefined,
      },
      workerEnv(UNLOCKED),
    );
    const { notices } = await list();
    expect(notices.map(({ solvedOn }) => solvedOn)).toEqual([null, today]);
  });

  it('goes with a customer: in their export, and away when they are erased', async () => {
    await choose({ productRecalls: true });
    expect((await send('POST', '/recall-notices', notice())).status).toBe(201);
    expect((await send('POST', '/recall-notices', notice({ worksiteId: SOUTH }))).status).toBe(201);
    const customer = id();
    await env.DB.batch([
      env.DB.prepare(
        `INSERT INTO customers (id, display_name, email, state, created_by, created_at, updated_at, deactivated_at)
         VALUES (?, 'Casey Example', 'casey@example.invalid', 'deactivated', ?, ?, ?, ?)`,
      ).bind(customer, DEMO.admin, at, at, at),
      env.DB.prepare(
        `INSERT INTO customer_project_access (id, customer_id, project_id, starts_on, granted_by, created_at, updated_at)
         VALUES (?, ?, ?, '2026-01-01', ?, ?, ?)`,
      ).bind(id(), customer, PROJECT, DEMO.admin, at, at),
    ]);
    const exported = await send('GET', `/customers/${customer}/export`);
    expect(exported.status, await exported.clone().text()).toBe(200);
    expect(
      (await json<{ sections: { recallNotices: Fields[] } }>(exported)).sections.recallNotices,
    ).toEqual([expect.objectContaining({ customer: 'Casey Example', product: 'Cable clip K7' })]);
    const erased = await send('POST', `/customers/${customer}/erase`, {
      confirmName: 'Casey Example',
    });
    expect(erased.status, await erased.clone().text()).toBe(200);
    expect((await list()).notices.map(({ worksiteId }) => worksiteId)).toEqual([SOUTH]);
  });
});
