import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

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

/** A draft at Harbour Lane assigned to Robin. */
async function assignedToRobin(): Promise<Order> {
  const draft = await expectOk(await create(), 201);
  return expectOk(await act(draft, 'assign', admin, { workerId: WORKER.robin }));
}

describe('work order lifecycle', () => {
  it('goes from draft to accepted, each step by the right person, with a history', async () => {
    const draft = await expectOk(await create(), 201);
    expect(draft).toMatchObject({
      state: 'draft',
      version: 1,
      assigneeWorkerId: null,
      worksiteLabel: 'Harbour Lane 12 (demo)',
    });
    const assigned = await expectOk(await act(draft, 'assign', admin, { workerId: WORKER.robin }));
    expect(assigned).toMatchObject({
      state: 'assigned',
      version: 2,
      assigneeName: 'Robin Worker (demo)',
    });
    const started = await expectOk(await act(assigned, 'start', robin));
    const completed = await expectOk(
      await act(started, 'complete', robin, { note: 'Fitted and tested' }),
    );
    expect(completed).toMatchObject({ state: 'completed', completionNote: 'Fitted and tested' });
    const accepted = await expectOk(await act(completed, 'accept', sam));
    expect(accepted).toMatchObject({ state: 'accepted', version: 5 });

    const history = await env.DB.prepare(
      'SELECT action, version_after FROM work_order_changes WHERE work_order_id = ? ORDER BY version_after',
    )
      .bind(draft.id)
      .all<{ action: string; version_after: number }>();
    expect(history.results.map((row) => row.action)).toEqual([
      'create',
      'assign',
      'start',
      'complete',
      'accept',
    ]);
    const audit = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM audit_events WHERE resource_type = 'work-order' AND resource_id = ?",
    )
      .bind(draft.id)
      .first<{ n: number }>();
    expect(audit?.n).toBe(5);
  });

  it('lets a supervisor return completed work with a reason, and the worker complete it again', async () => {
    const order = await assignedToRobin();
    const completed = await expectOk(
      await act(await expectOk(await act(order, 'start', robin)), 'complete', robin),
    );
    const noReason = await act(completed, 'return', sam);
    expect(noReason.status).toBe(422);
    const returned = await expectOk(
      await act(completed, 'return', sam, { note: 'Downpipe still loose' }),
    );
    expect(returned).toMatchObject({ state: 'in-progress', completionNote: null });
    await expectOk(await act(returned, 'complete', robin));
  });

  it.each([
    ['start', 'draft'],
    ['complete', 'assigned'],
    ['accept', 'assigned'],
  ])('refuses %s from %s as invalid-transition', async (action, from) => {
    const order = from === 'draft' ? await expectOk(await create(), 201) : await assignedToRobin();
    const cookie = action === 'accept' ? sam : robin;
    const response = await act(order, action, cookie);
    // A worker cannot see a draft at all; once assigned, the transition itself is refused.
    if (from === 'draft') expect(response.status).toBe(404);
    else {
      expect(response.status).toBe(409);
      expect(await reason(response)).toBe('invalid-transition');
    }
  });

  it('refuses a change made from an outdated version, and keeps the newer state', async () => {
    const order = await assignedToRobin();
    await expectOk(await act(order, 'start', robin));
    const stale = await act(order, 'assign', admin, { workerId: WORKER.kim });
    expect(stale.status).toBe(409);
    expect(await reason(stale)).toBe('stale-version');
    const current = await json<Order>(
      await call(`/api/v1/work-orders/${order.id}`, { cookie: admin }),
    );
    expect(current).toMatchObject({ state: 'in-progress', assigneeWorkerId: WORKER.robin });
  });

  it('replays a repeated request without applying it twice, and refuses a reused id', async () => {
    const order = await assignedToRobin();
    const body = { mutationId: crypto.randomUUID(), action: 'start', version: order.version };
    const first = await call(`/api/v1/work-orders/${order.id}/actions`, {
      method: 'POST',
      cookie: robin,
      body,
    });
    expect((await json<Outcome>(first)).replayed).toBe(false);
    const again = await call(`/api/v1/work-orders/${order.id}/actions`, {
      method: 'POST',
      cookie: robin,
      body,
    });
    expect(again.status).toBe(200);
    expect(await json<Outcome>(again)).toMatchObject({
      replayed: true,
      workOrder: { state: 'in-progress', version: 3 },
    });
    const reused = await call(`/api/v1/work-orders/${order.id}/actions`, {
      method: 'POST',
      cookie: robin,
      body: { ...body, action: 'complete', version: 3 },
    });
    expect(reused.status).toBe(409);
    expect(await reason(reused)).toBe('mutation-reused');

    const createBody = { id: crypto.randomUUID(), title: 'Seal joints (demo)', plannedOn: today() };
    const made = await call(`/api/v1/worksites/${SITE.harbour}/work-orders`, {
      method: 'POST',
      cookie: admin,
      body: createBody,
    });
    const remade = await call(`/api/v1/worksites/${SITE.harbour}/work-orders`, {
      method: 'POST',
      cookie: admin,
      body: createBody,
    });
    expect(made.status).toBe(201);
    expect((await json<Outcome>(remade)).replayed).toBe(true);
    const clash = await call(`/api/v1/worksites/${SITE.harbour}/work-orders`, {
      method: 'POST',
      cookie: admin,
      body: { ...createBody, title: 'Something else' },
    });
    expect(await reason(clash)).toBe('mutation-reused');
  });
});

describe('work order access', () => {
  it('hides orders from other workers and from supervisors of other sites', async () => {
    const order = await assignedToRobin();
    expect((await call(`/api/v1/work-orders/${order.id}`, { cookie: robin })).status).toBe(200);
    expect((await call(`/api/v1/work-orders/${order.id}`, { cookie: sam })).status).toBe(200);
    expect((await call(`/api/v1/work-orders/${order.id}`, { cookie: lee })).status).toBe(404);
    expect((await act(order, 'start', lee)).status).toBe(404);
    expect((await call(`/api/v1/work-orders/${order.id}`)).status).toBe(401);

    // A yard order: Sam supervises Harbour Lane only, so it does not exist for him.
    const yard = await expectOk(await create(SITE.yard), 201);
    const yardAssigned = await expectOk(await act(yard, 'assign', admin, { workerId: LEE.worker }));
    expect((await call(`/api/v1/work-orders/${yard.id}`, { cookie: sam })).status).toBe(404);
    expect((await call(`/api/v1/worksites/${SITE.yard}/work-orders`, { cookie: sam })).status).toBe(
      404,
    );
    expect(
      (await call(`/api/v1/worksites/${SITE.harbour}/work-orders`, { cookie: robin })).status,
    ).toBe(403);
    const completed = await expectOk(
      await act(await expectOk(await act(yardAssigned, 'start', lee)), 'complete', lee),
    );
    expect((await act(completed, 'accept', sam)).status).toBe(404);
  });

  it('lets only the assigned worker start, and only administrators create or assign', async () => {
    const order = await assignedToRobin();
    expect((await act(order, 'start', sam)).status).toBe(403);
    expect((await act(order, 'start', admin)).status).toBe(403);
    expect((await create(SITE.harbour, {}, sam)).status).toBe(403);
    expect((await create(SITE.harbour, {}, robin)).status).toBe(403);
    expect((await act(order, 'assign', sam, { workerId: WORKER.kim })).status).toBe(403);
  });

  it('refuses a supervisor accepting their own work', async () => {
    const draft = await expectOk(await create(), 201);
    const own = await expectOk(await act(draft, 'assign', admin, { workerId: WORKER.sam }));
    const completed = await expectOk(
      await act(await expectOk(await act(own, 'start', sam)), 'complete', sam),
    );
    const response = await act(completed, 'accept', sam);
    expect(response.status).toBe(409);
    expect(await reason(response)).toBe('self-acceptance');
    await expectOk(await act(completed, 'accept', admin));
  });

  it('assigns only workers assigned to the site on the planned date', async () => {
    const draft = await expectOk(await create(), 201);
    for (const workerId of [LEE.worker, crypto.randomUUID(), 'not-a-uuid']) {
      const response = await act(draft, 'assign', admin, { workerId });
      expect(response.status).toBe(422);
      expect(await json(response)).toMatchObject({
        field: 'workerId',
        reason: 'not-assigned-to-site',
      });
    }
    // Robin's depot assignment ended on 31 March 2026.
    const depot = await create(SITE.depot);
    expect(await reason(depot)).toBe('site-archived');
  });

  it('refuses actions by a worker whose record was deactivated', async () => {
    const order = await assignedToRobin();
    await env.DB.prepare('UPDATE workers SET active = 0 WHERE id = ?').bind(WORKER.robin).run();
    const response = await act(order, 'start', robin);
    expect(response.status).toBe(409);
    expect(await reason(response)).toBe('worker-inactive');
  });
});

describe('editing and Today', () => {
  it('edits before work starts and refuses afterwards', async () => {
    const order = await assignedToRobin();
    const edited = await call(`/api/v1/work-orders/${order.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: {
        mutationId: crypto.randomUUID(),
        version: order.version,
        title: 'Replace both gutters (demo)',
      },
    });
    const after = await expectOk(edited);
    expect(after).toMatchObject({ title: 'Replace both gutters (demo)', version: 3 });
    const started = await expectOk(await act(after, 'start', robin));
    const late = await call(`/api/v1/work-orders/${order.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { mutationId: crypto.randomUUID(), version: started.version, title: 'Too late' },
    });
    expect(await reason(late)).toBe('not-editable');
  });

  it('shows the worker only their own orders for today', async () => {
    await assignedToRobin();
    const yard = await expectOk(await create(SITE.yard), 201);
    await act(yard, 'assign', admin, { workerId: LEE.worker });
    await expectOk(await create(), 201);
    const mine = await json<{ workOrders: Order[] }>(
      await call('/api/v1/me/work-orders', { cookie: robin }),
    );
    expect(mine.workOrders).toHaveLength(1);
    expect(mine.workOrders[0]).toMatchObject({ assigneeWorkerId: WORKER.robin, state: 'assigned' });
    const none = await json<{ workOrders: Order[] }>(
      await call('/api/v1/me/work-orders', { cookie: admin }),
    );
    expect(none.workOrders).toEqual([]);
    const site = await json<{ workOrders: Order[] }>(
      await call(`/api/v1/worksites/${SITE.harbour}/work-orders`, { cookie: sam }),
    );
    expect(site.workOrders).toHaveLength(2);
  });
});

// BC53, ADR 0095 amendment: what stays with a worker whose engagement ends.
describe('what a worker still has on the sites', () => {
  it('lists running assignments and unfinished orders for administrators only', async () => {
    const at = '2026-01-05T08:00:00Z';
    const order = (title: string, state: string, plannedOn: string) =>
      env.DB.prepare(
        'INSERT INTO work_orders (id, worksite_id, title, planned_on, assignee_worker_id, state, created_by, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      ).bind(crypto.randomUUID(), SITE.yard, title, plannedOn, LEE.worker, state, LEE.user, at, at);
    await env.DB.batch([
      order('Later', 'in-progress', '2026-03-02'),
      order('First', 'assigned', '2026-02-02'),
      order('Done', 'completed', '2026-02-03'),
      env.DB.prepare(
        "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, 'crew', '2026-01-05', '2026-01-09', ?, ?)",
      ).bind(crypto.randomUUID(), LEE.worker, SITE.harbour, at, at),
    ]);
    const path = `/api/v1/workers/${LEE.worker}/open-work`;
    const open = await json<{
      assignments: { worksiteId: string; siteRole: string; endsOn: string | null }[];
      workOrders: { title: string }[];
    }>(await call(path, { cookie: admin }));
    expect(open.assignments).toMatchObject([
      { worksiteId: SITE.yard, siteRole: 'crew', endsOn: null },
    ]);
    expect(open.workOrders.map(({ title }) => title)).toEqual(['First', 'Later']);
    await env.DB.prepare("UPDATE worksites SET state = 'archived' WHERE id = ?")
      .bind(SITE.yard)
      .run();
    expect(await json(await call(path, { cookie: admin }))).toEqual({
      assignments: [],
      workOrders: [],
    });
    expect((await call(path, { cookie: sam })).status).toBe(403);
    expect((await call(path, { cookie: robin })).status).toBe(403);
    expect((await call(path)).status).toBe(401);
    const unknown = `/api/v1/workers/${crypto.randomUUID()}/open-work`;
    expect((await call(unknown, { cookie: admin })).status).toBe(404);
  });
});
