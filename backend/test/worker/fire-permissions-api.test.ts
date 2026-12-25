import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn, startOfLocalDay } from '../../src/domain/dates';
import { yearsBefore } from '../../src/domain/retention';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC61 fire permission in a customer's business (ADR 0121): a record for the office and the
// site's supervisor, a question on the ready-to-start check, and nothing that waits for it.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const ZONE = 'Europe/Brussels';
const today = (): string => localDateIn(new Date(), ZONE);

interface Saved {
  version: number;
  kinds: string[];
  signedOn: string | null;
  updatedByName: string;
}
interface Page {
  workOrder: { id: string; address: string; country: string };
  record: Saved | null;
  otherContractors: boolean;
}
interface Fire {
  workOrderId: string;
  signed: boolean;
}

let admin = '';
let supervisor = '';
let robin = '';
let flue = '';

const post = (path: string, body: unknown, cookie = admin): Promise<Response> =>
  call(`/api/v1${path}`, { method: 'POST', cookie, body });

async function order(site: string, title: string, plannedOn = today()): Promise<string> {
  const id = crypto.randomUUID();
  const created = await post(`/worksites/${site}/work-orders`, { id, title, plannedOn });
  expect(created.status).toBe(201);
  return id;
}

const read = (cookie: string, id = flue): Promise<Response> =>
  call(`/api/v1/work-orders/${id}/fire-permission`, { cookie });

const save = (
  cookie: string,
  fields: Record<string, unknown> = {},
  version = 0,
  id = flue,
): Promise<Response> =>
  call(`/api/v1/work-orders/${id}/fire-permission`, {
    method: 'PUT',
    cookie,
    body: {
      version,
      inBusiness: true,
      customerEmploys: 'yes',
      fireRisk: true,
      kinds: ['welding'],
      ...fields,
    },
  });

const fireWorks = async (cookie: string, date = today()): Promise<Fire[]> =>
  (await json<{ fireWorks: Fire[] }>(await call(`/api/v1/ready-check?date=${date}`, { cookie })))
    .fireWorks;

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, robin] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
  flue = await order(HARBOUR, 'Replace a flue (synthetic)');
});

describe('fire permission of a work order', () => {
  it('is saved by the office or the site supervisor, and a resend changes nothing', async () => {
    const empty = await json<Page>(await read(admin));
    expect(empty).toMatchObject({ record: null, otherContractors: false });
    expect(empty.workOrder).toMatchObject({ id: flue, country: 'BE' });
    expect(empty.workOrder.address).not.toBe('');

    const first = await json<Saved>(await save(supervisor));
    expect(first).toMatchObject({ version: 1, kinds: ['welding'], signedOn: null });
    expect(first.updatedByName).not.toBe('');
    expect((await json<Saved>(await save(supervisor))).version).toBe(1);
    // A stale page is refused; the current version saves.
    expect((await save(admin, { signedOn: today() })).status).toBe(409);
    expect(await json(await save(admin, { signedOn: today() }, 1))).toMatchObject({
      version: 2,
      signedOn: today(),
    });
    expect((await save(admin, { signedOn: addDays(today(), 1) }, 2)).status).toBe(422);

    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'fire-permission.save' ORDER BY rowid",
    ).all<{ metadata: string }>();
    expect(audit.results.map((row) => JSON.parse(row.metadata) as unknown)).toMatchObject([
      { version: 1, signed: 0 },
      { version: 2, signed: 1 },
    ]);
  });

  it('is refused to the worker on the order and hidden from everyone else', async () => {
    expect((await read(robin)).status).toBe(404);
    const assigned = await post(`/work-orders/${flue}/actions`, {
      mutationId: crypto.randomUUID(),
      action: 'assign',
      version: 1,
      workerId: ROBIN,
    });
    expect(assigned.status).toBe(200);
    expect((await read(robin)).status).toBe(403);
    expect((await save(robin)).status).toBe(403);
    // The supervisor of another site gets not-found.
    const elsewhere = await order(YARD, 'Elsewhere (synthetic)');
    expect((await read(supervisor, elsewhere)).status).toBe(404);
    expect((await save(supervisor, {}, 0, elsewhere)).status).toBe(404);
    expect((await call(`/api/v1/work-orders/${flue}/fire-permission`)).status).toBe(401);
  });

  it('says when another contractor is recorded on the project', async () => {
    const site = await env.DB.prepare('SELECT project_id FROM worksites WHERE id = ?')
      .bind(HARBOUR)
      .first<{ project_id: string }>();
    const add = async (role: string, name: string, more: Record<string, unknown> = {}) => {
      const id = crypto.randomUUID();
      const added = await post(`/projects/${site?.project_id ?? ''}/chain`, {
        id,
        role,
        name,
        ...more,
      });
      expect(added.status, await added.clone().text()).toBe(201);
      return id;
    };
    // The customer and the company itself are no other contractor.
    const client = await add('client', 'Bakery (synthetic)');
    const own = await add('main-contractor', 'Demo Build (synthetic)', {
      parentId: client,
      ownCompany: true,
    });
    expect((await json<Page>(await read(admin))).otherContractors).toBe(false);
    await add('subcontractor', 'Roofer (synthetic)', { parentId: own });
    expect((await json<Page>(await read(admin))).otherContractors).toBe(true);
  });

  it('reaches the ready-to-start check of that day only, in scope, and holds nothing', async () => {
    const yard = await order(YARD, 'Yard (synthetic)');
    const later = await order(HARBOUR, 'Tomorrow (synthetic)', addDays(today(), 1));
    const cold = await order(HARBOUR, 'No fire (synthetic)');
    const home = await order(HARBOUR, 'Private house (synthetic)');
    await save(admin, { risks: 'Sparks (synthetic)' });
    await save(admin, {}, 0, yard);
    await save(admin, {}, 0, later);
    await save(admin, { fireRisk: false, kinds: [] }, 0, cold);
    await save(admin, { inBusiness: false }, 0, home);

    const office = await fireWorks(admin);
    expect(office.map((entry) => entry.workOrderId).sort()).toEqual([flue, yard].sort());
    expect(JSON.stringify(office)).not.toContain('Sparks');
    expect(await fireWorks(supervisor)).toEqual([
      expect.objectContaining({ workOrderId: flue, signed: false, customerEmploys: 'yes' }),
    ]);
    expect((await fireWorks(admin, addDays(today(), 1))).map((e) => e.workOrderId)).toEqual([
      later,
    ]);

    // Without the paper the shift is still planned and published.
    const shift = await post('/plan/shifts', {
      id: crypto.randomUUID(),
      workerId: ROBIN,
      worksiteId: HARBOUR,
      date: today(),
      startsAt: '07:00',
      endsAt: '12:00',
    });
    expect(shift.status).toBe(201);
    const published = await post('/plan/publish', {
      mutationId: crypto.randomUUID(),
      basedOn: null,
    });
    expect(published.status, await published.clone().text()).toBe(201);

    await save(admin, { risks: 'Sparks (synthetic)', signedOn: today() }, 1);
    expect((await fireWorks(supervisor))[0]?.signed).toBe(true);
  });

  it('goes with its work order under work-order retention', async () => {
    await save(admin);
    // Accepted long before the one-year work-order period.
    const old = addDays(yearsBefore(today(), 1), -5);
    await env.DB.prepare(
      "UPDATE work_orders SET state = 'accepted', assignee_worker_id = ?, planned_on = ?, updated_at = ? WHERE id = ?",
    )
      .bind(ROBIN, old, startOfLocalDay(old, ZONE), flue)
      .run();
    const policy = await json<{ version: number }>(
      await call('/api/v1/retention-policy', { cookie: admin }),
    );
    const set = await call('/api/v1/retention-policy', {
      method: 'PUT',
      cookie: admin,
      body: { workOrderYears: 1, version: policy.version },
    });
    expect(set.status).toBe(200);
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );
    for (const [table, key] of [
      ['work_orders', 'id'],
      ['work_order_fire_permissions', 'work_order_id'],
    ] as const) {
      const row = await env.DB.prepare(`SELECT count(*) AS n FROM ${table} WHERE ${key} = ?`)
        .bind(flue)
        .first<{ n: number }>();
      expect(row?.n, table).toBe(0);
    }
  });
});
