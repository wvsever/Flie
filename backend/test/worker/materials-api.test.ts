import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// E1, ADR 0026: materials booked on work orders, an append-only ledger with reversals.

const SITE = {
  harbour: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
  yard: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02',
  depot: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03',
};
const WORKER = {
  sam: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01',
  robin: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02',
  kim: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03',
};
/** A second employee with a login, on the yard only. */
const LEE = {
  user: 'b1c2d3e4-0000-4000-8000-0000000000a1',
  worker: 'b1c2d3e4-0000-4000-8000-0000000000b1',
};

interface Order {
  id: string;
  state: string;
  version: number;
  assigneeWorkerId: string | null;
  assigneeName: string | null;
  worksiteLabel: string;
  completionNote: string | null;
  title: string;
  plannedOn: string;
}
interface Outcome {
  workOrder: Order;
  replayed: boolean;
}

const today = (): string => localDateIn(new Date(), 'Europe/Brussels');

async function addLee(): Promise<void> {
  const at = '2026-01-05T08:00:00Z';
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO users (id, display_name, role, status, created_at, updated_at) VALUES (?, 'Lee Yard (demo)', 'employee', 'active', ?, ?)",
    ).bind(LEE.user, at, at),
    env.DB.prepare(
      "INSERT INTO workers (id, display_name, user_id, created_at, updated_at) VALUES (?, 'Lee Yard (demo)', ?, ?, ?)",
    ).bind(LEE.worker, LEE.user, at, at),
    env.DB.prepare(
      "INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01', '2026-01-05', NULL, ?, ?)",
    ).bind(crypto.randomUUID(), LEE.worker, at, at),
    env.DB.prepare(
      "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, 'crew', '2026-01-05', NULL, ?, ?)",
    ).bind(crypto.randomUUID(), LEE.worker, SITE.yard, at, at),
  ]);
}

let admin = '';
let sam = '';
let robin = '';
let lee = '';

beforeEach(async () => {
  await resetDatabase();
  await addLee();
  [admin, sam, robin, lee] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
    signIn(LEE.user),
  ]);
});

async function create(
  site = SITE.harbour,
  fields: Record<string, unknown> = {},
  cookie = admin,
): Promise<Response> {
  return call(`/api/v1/worksites/${site}/work-orders`, {
    method: 'POST',
    cookie,
    body: {
      id: crypto.randomUUID(),
      title: 'Replace gutter (demo)',
      plannedOn: today(),
      ...fields,
    },
  });
}

async function act(
  order: Pick<Order, 'id' | 'version'>,
  action: string,
  cookie: string,
  extra: Record<string, unknown> = {},
): Promise<Response> {
  return call(`/api/v1/work-orders/${order.id}/actions`, {
    method: 'POST',
    cookie,
    body: { mutationId: crypto.randomUUID(), action, version: order.version, ...extra },
  });
}

async function expectOk(response: Response, status = 200): Promise<Order> {
  expect(response.status, await response.clone().text()).toBe(status);
  return (await json<Outcome>(response)).workOrder;
}

async function reason(response: Response): Promise<string | undefined> {
  return (await json<{ reason?: string }>(response)).reason;
}

interface Material {
  id: string;
  item: string;
  quantityThousandths: number;
  unit: string;
  reversesId: string | null;
  reversedById: string | null;
  bookedByName: string;
  mine: boolean;
}

async function book(
  order: Pick<Order, 'id'>,
  cookie: string,
  fields: Record<string, unknown> = {},
  id: string = crypto.randomUUID(),
  env: Record<string, string> = {},
): Promise<Response> {
  return call(`/api/v1/work-orders/${order.id}/materials`, {
    method: 'POST',
    cookie,
    env,
    body: { id, item: 'Tile adhesive (demo)', quantityThousandths: 2500, unit: 'bag', ...fields },
  });
}

async function materials(order: Pick<Order, 'id'>, cookie: string): Promise<Material[]> {
  const response = await call(`/api/v1/work-orders/${order.id}/materials`, { cookie });
  expect(response.status).toBe(200);
  return (await json<{ materials: Material[] }>(response)).materials;
}

async function booked(response: Response, status = 201): Promise<Material> {
  expect(response.status, await response.clone().text()).toBe(status);
  return (await json<{ material: Material }>(response)).material;
}

/** An order at the harbour assigned to Robin and started by him. */
async function started(): Promise<Order> {
  const created = await expectOk(await create(), 201);
  const assigned = await expectOk(await act(created, 'assign', admin, { workerId: WORKER.robin }));
  return expectOk(await act(assigned, 'start', robin));
}

describe('materials on a work order', () => {
  it('lets the assigned worker book while in progress, replays safely and keeps the order version', async () => {
    const order = await started();
    const id = crypto.randomUUID();
    const row = await booked(await book(order, robin, {}, id));
    expect(row).toMatchObject({
      item: 'Tile adhesive (demo)',
      quantityThousandths: 2500,
      unit: 'bag',
      mine: true,
    });
    // The same request again is a replay; another body under the same id is refused.
    expect((await booked(await book(order, robin, {}, id), 200)).id).toBe(id);
    const reused = await book(order, robin, { quantityThousandths: 3000 }, id);
    expect(reused.status).toBe(409);
    expect(await reason(reused)).toBe('mutation-reused');
    // Booking never moves the order, so the worker's queued completion still applies.
    const completed = await expectOk(await act(order, 'complete', robin, { note: 'Done' }));
    expect(completed.version).toBe(order.version + 1);
    expect((await materials(order, robin)).map((m) => m.id)).toEqual([id]);
    expect(
      await env.DB.prepare(
        "SELECT count(*) AS n FROM audit_events WHERE action = 'work-order.material' AND resource_id = ?",
      )
        .bind(id)
        .first('n'),
    ).toBe(1);
  });

  it('refuses booking before work starts and once accepted', async () => {
    const created = await expectOk(await create(), 201);
    const draft = await book(created, admin);
    expect(draft.status).toBe(409);
    expect(await reason(draft)).toBe('not-bookable');
    const order = await started();
    await booked(await book(order, robin));
    const completed = await expectOk(await act(order, 'complete', robin, { note: 'Done' }));
    // Completed work still takes material, from the supervisor too.
    await booked(await book(completed, sam));
    await expectOk(await act(completed, 'accept', sam));
    const late = await book(completed, robin);
    expect(await reason(late)).toBe('not-bookable');
    expect(await materials(completed, admin)).toHaveLength(2);
  });

  it("hides another person's and another site's order behind 404", async () => {
    const order = await started();
    const row = await booked(await book(order, robin));
    // Lee works only on the yard; the order is Robin's at the harbour.
    expect((await call(`/api/v1/work-orders/${order.id}/materials`, { cookie: lee })).status).toBe(
      404,
    );
    expect((await book(order, lee)).status).toBe(404);
    expect((await book(order, lee, { reverses: row.id, item: undefined })).status).toBe(404);
    // Sam supervises the harbour, not the yard.
    const yard = await expectOk(await create(SITE.yard), 201);
    const yardOrder = await expectOk(await act(yard, 'assign', admin, { workerId: LEE.worker }));
    const leeStarted = await expectOk(await act(yardOrder, 'start', lee));
    expect((await book(leeStarted, sam)).status).toBe(404);
    expect(
      (await call(`/api/v1/work-orders/${leeStarted.id}/materials`, { cookie: sam })).status,
    ).toBe(404);
    expect((await call(`/api/v1/work-orders/${order.id}/materials`)).status).toBe(401);
  });

  it('reverses a booking once, never a reversal, and the worker only their own', async () => {
    const order = await started();
    const mine = await booked(await book(order, robin));
    const samRow = await booked(await book(order, sam, { item: 'Grout (demo)', unit: 'kilogram' }));
    // A reversal names the row and carries the opposite quantity.
    const reversal = await booked(await book(order, robin, { reverses: mine.id }));
    expect(reversal).toMatchObject({
      item: mine.item,
      unit: 'bag',
      quantityThousandths: -2500,
      reversesId: mine.id,
    });
    const again = await book(order, robin, { reverses: mine.id });
    expect(await reason(again)).toBe('already-reversed');
    const ofReversal = await book(order, sam, { reverses: reversal.id });
    expect(await reason(ofReversal)).toBe('not-reversible');
    // Robin cannot undo the supervisor's booking; the supervisor can undo anyone's.
    expect((await book(order, robin, { reverses: samRow.id })).status).toBe(403);
    await booked(await book(order, sam, { reverses: samRow.id }));
    const rows = await materials(order, admin);
    expect(rows.find((m) => m.id === mine.id)?.reversedById).toBe(reversal.id);
    expect(rows.reduce((sum, m) => sum + m.quantityThousandths, 0)).toBe(0);
    expect(rows.every((m) => !m.mine)).toBe(true);
    const unknown = await book(order, robin, { reverses: crypto.randomUUID() });
    expect(unknown.status).toBe(422);
  });

  it('checks the item, quantity, unit and id, and stops at 40 rows', async () => {
    const order = await started();
    for (const fields of [
      { item: '  ' },
      { item: 'x'.repeat(81) },
      { quantityThousandths: 0 },
      { quantityThousandths: 1.5 },
      { quantityThousandths: 1_000_000_001 },
      { unit: 'gallon' },
    ])
      expect((await book(order, robin, fields)).status, JSON.stringify(fields)).toBe(422);
    expect((await book(order, robin, {}, 'not-a-uuid')).status).toBe(422);
    const spaced = await booked(await book(order, robin, { item: '  Tile   spacers (demo) ' }));
    expect(spaced.item).toBe('Tile spacers (demo)');
    for (let index = 1; index < 40; index += 1) await booked(await book(order, robin));
    const full = await book(order, robin);
    expect(full.status).toBe(409);
    expect(await reason(full)).toBe('too-many-materials');
  });

  it('takes the limit per order from the installation, within bounds', async () => {
    const order = await started();
    const three = { MATERIAL_ROWS_PER_ORDER: '3' };
    for (let index = 0; index < 3; index += 1)
      await booked(await book(order, robin, {}, crypto.randomUUID(), three));
    const full = await book(order, robin, {}, crypto.randomUUID(), three);
    expect(await reason(full)).toBe('too-many-materials');
    // A value out of bounds falls back to the default of 40.
    await booked(
      await book(order, robin, {}, crypto.randomUUID(), { MATERIAL_ROWS_PER_ORDER: '0' }),
    );
  });
});
