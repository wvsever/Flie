import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import {
  call,
  DEMO,
  json,
  resetDatabase,
  signIn,
  workerEnv,
  type EnvOverrides,
} from '../support/api';

// BC102, ADR 0237: risky work ticked on an order, the scaffold inspections of a site, and what the
// ready-to-start check asks. A company choice, off by default; it holds no shift.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const ENGAGEMENT = '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02';
const KEY = btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, index) => index + 1)));
const KEYED: EnvOverrides = { OFFICIAL_ID_KEY: KEY };
const NO_KEY: EnvOverrides = { OFFICIAL_ID_KEY: undefined };
const DAY = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format();

type Body = Record<string, unknown>;
let admin = '';
let sam = '';
let robin = '';

const send = (
  method: string,
  path: string,
  cookie: string,
  body?: Body,
  overrides: EnvOverrides = KEYED,
): Promise<Response> =>
  call(`/api/v1${path}`, {
    method,
    cookie,
    ...(body === undefined ? {} : { body }),
    env: overrides,
  });
const get = async <T = Body>(path: string, cookie = admin): Promise<T> =>
  json<T>(await send('GET', path, cookie));
const choose = async (fields: Body): Promise<void> => {
  const current = await get('/company-choices');
  const saved = await send('PUT', '/company-choices', admin, { ...current, ...fields });
  expect(saved.status).toBe(200);
};
const problem = async (response: Response): Promise<unknown> => {
  const { field, reason } = await json(response);
  return [response.status, field ?? null, reason ?? null];
};
const count = async (sql: string): Promise<number> =>
  (await env.DB.prepare(`SELECT count(*) AS n FROM ${sql}`).first<{ n: number }>())?.n ?? -1;

const order = async (title: string, plannedOn = DAY, site = HARBOUR): Promise<string> => {
  const id = crypto.randomUUID();
  const made = await send('POST', `/worksites/${site}/work-orders`, admin, {
    id,
    title,
    plannedOn,
  });
  expect(made.status).toBe(201);
  return id;
};
const tick = (id: string, fields: Body, cookie = admin): Promise<Response> =>
  send('PUT', `/work-orders/${id}/risks`, cookie, { kind: 'demolition', marked: true, ...fields });
const plan = async (date: string, site = HARBOUR): Promise<void> => {
  const planned = await send('POST', '/plan/shifts', admin, {
    id: crypto.randomUUID(),
    workerId: ROBIN,
    worksiteId: site,
    date,
    startsAt: '07:00',
    endsAt: '12:00',
  });
  expect(planned.status, await planned.clone().text()).toBe(201);
};
const name = async (kinds: string[]): Promise<void> => {
  const named = await send('POST', '/competent-persons', admin, {
    id: crypto.randomUUID(),
    workerId: ROBIN,
    engagementId: ENGAGEMENT,
    kinds,
    reason: null,
  });
  expect(named.status, await named.clone().text()).toBe(201);
};
const asked = async (date = DAY, cookie = admin): Promise<Body[]> => {
  const response = await send('GET', `/ready-check?date=${date}`, cookie);
  expect(response.status).toBe(200);
  return (await json<{ risks?: Body[] }>(response)).risks ?? [];
};
const inspect = (cookie: string, fields: Body = {}, site = HARBOUR, overrides?: EnvOverrides) =>
  send(
    'POST',
    `/worksites/${site}/scaffold-inspections`,
    cookie,
    { id: crypto.randomUUID(), inspectedOn: DAY, result: 'in-order', remark: null, ...fields },
    overrides,
  );
const stop = (date: string): Promise<unknown> =>
  env.DB.prepare(
    "INSERT INTO weather_stops (id, worksite_id, stop_date, weather, stopped_at, recorded_by, recorded_at, updated_at) VALUES (?1, ?2, ?3, 'wind', ?4, ?5, ?4, ?4)",
  )
    .bind(crypto.randomUUID(), HARBOUR, date, `${date}T09:00:00.000Z`, DEMO.admin)
    .run();

beforeEach(async () => {
  await resetDatabase();
  await env.DB.prepare('DELETE FROM shifts').run();
  [admin, sam, robin] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
  await choose({ competentPersons: true });
});

describe('risky work on an order (BC102)', () => {
  it('is ticked by an administrator, read by the supervisor, and closed to the crew', async () => {
    const id = await order('Demolition of a wall (demo)');
    const saved = await tick(id, { lastOn: addDays(DAY, 2) });
    expect(saved.status).toBe(200);
    expect((await tick(id, { lastOn: addDays(DAY, 2) })).status).toBe(200);
    expect(await count("audit_events WHERE action = 'work-order-risk.save'")).toBe(1);
    expect(await get(`/work-orders/${id}/risks`, sam)).toMatchObject({
      kinds: ['demolition', 'formwork', 'structure', 'scaffold'],
      risks: [{ kind: 'demolition', bySubcontractor: false, lastOn: addDays(DAY, 2) }],
      canEdit: false,
    });
    expect((await tick(id, {}, sam)).status).toBe(403);
    expect((await send('GET', `/work-orders/${id}/risks`, robin)).status).not.toBe(200);
    expect(await problem(await tick(id, { lastOn: addDays(DAY, -1) }))).toEqual([
      422,
      'lastOn',
      'order',
    ]);
    expect(await problem(await tick(id, { kind: 'roof' }))).toEqual([422, 'kind', 'unknown']);
    expect(await problem(await tick(id, { kind: 'dust' }))).toEqual([409, null, 'choice-off']);
    expect((await tick(id, { marked: false })).status).toBe(200);
    expect(await count('work_order_risks')).toBe(0);
  });

  it('asks only on a day without a named person, and names nobody', async () => {
    const id = await order('Demolition of a wall (demo)');
    await tick(id, { lastOn: addDays(DAY, 1) });
    await name(['demolition']);
    await plan(DAY);
    // The second day somebody works there whom nobody named.
    await env.DB.prepare(
      "INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, created_by, created_at) VALUES (?, '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03', ?, ?, '07:00', '12:00', ?, '2026-01-05T08:00:00Z')",
    )
      .bind(crypto.randomUUID(), HARBOUR, addDays(DAY, 1), DEMO.admin)
      .run();
    expect(await asked()).toEqual([]);
    expect(await asked(addDays(DAY, 1))).toEqual([
      {
        workOrderId: id,
        title: 'Demolition of a wall (demo)',
        worksiteId: HARBOUR,
        worksiteLabel: expect.any(String) as string,
        kind: 'demolition',
        nobodyPlanned: true,
      },
    ]);
    // Named for other work: still asked.
    await tick(id, { kind: 'formwork' });
    expect((await asked()).map(({ kind }) => kind)).toEqual(['formwork']);
    await tick(id, { kind: 'formwork', bySubcontractor: true });
    expect(await asked()).toEqual([]);
    await tick(id, { bySubcontractor: true, lastOn: addDays(DAY, 1) });
    expect(await asked(addDays(DAY, 1))).toEqual([]);
  });

  it('asks nothing without a tick, without the key, and while the choice is off', async () => {
    const id = await order('Demolition of a chimney (demo)');
    expect(await asked()).toEqual([]);
    await tick(id, {});
    expect(await asked()).toHaveLength(1);
    // A supervisor hears about their own sites only.
    expect(await asked(DAY, sam)).toHaveLength(1);
    await env.DB.prepare('UPDATE work_orders SET worksite_id = ? WHERE id = ?')
      .bind(YARD, id)
      .run();
    expect(await asked(DAY, sam)).toEqual([]);
    const locked = await json(
      await send('GET', `/ready-check?date=${DAY}`, admin, undefined, NO_KEY),
    );
    expect(locked['risks'] ?? []).toEqual([]);
    await choose({ competentPersons: false });
    expect(await asked()).toEqual([]);
    expect(await problem(await tick(id, {}))).toEqual([409, null, 'choice-off']);
    expect(await get(`/work-orders/${id}/risks`)).toMatchObject({ kinds: [], risks: [] });
  });
});

describe('dust on an order (BC94, ADR 0238)', () => {
  const kind = { id: 'c1b7a0de-3f55-4c7d-8a39-1f0f3b8d9a94', kind: 'quartz' };

  it('can be ticked once the company says that its work makes it, and shows with the order', async () => {
    await choose({ competentPersons: false });
    const id = await order('Kitchen floor (demo)');
    const shown = async (): Promise<unknown> =>
      (await get<{ workOrders: Body[] }>(`/worksites/${HARBOUR}/work-orders`, sam)).workOrders.find(
        (one) => one['id'] === id,
      )?.['riskyWork'];
    expect(await shown()).toBeUndefined();
    expect(await problem(await tick(id, { kind: 'dust' }))).toEqual([409, null, 'choice-off']);
    expect((await send('POST', '/dust-kinds', admin, kind)).status).toBe(201);
    expect(await shown()).toBe(true);
    expect(await problem(await tick(id, {}))).toEqual([409, null, 'choice-off']);
    expect((await tick(id, { kind: 'dust' })).status).toBe(200);
    expect(await get(`/work-orders/${id}/risks`, sam)).toMatchObject({
      kinds: ['dust'],
      risks: [{ kind: 'dust' }],
    });
    // The question per worker is worked out in the browser from their safety records, without a key.
    const answer = await json<{ risks: Body[] }>(
      await send('GET', `/ready-check?date=${DAY}`, sam, undefined, NO_KEY),
    );
    expect(answer.risks).toMatchObject([{ workOrderId: id, kind: 'dust' }]);
    await tick(id, { kind: 'dust', bySubcontractor: true });
    expect(await asked()).toEqual([]);
  });

  it('has its yearly instruction beside the other safety records', async () => {
    const record = (fields: Body) =>
      send('POST', '/safety-qualifications', admin, {
        id: crypto.randomUUID(),
        workerId: ROBIN,
        kind: 'dust-instruction',
        obtainedOn: DAY,
        validUntil: null,
        ...fields,
      });
    expect((await record({})).status).toBe(201);
    // The Code names no exemption from it.
    expect((await record({ exemptionReason: 'Knows it (demo)' })).status).toBe(422);
  });
});

describe('scaffold inspections (BC102)', () => {
  const path = `/worksites/${HARBOUR}/scaffold-inspections`;

  it('are stored once, encrypted, and seen on that site only', async () => {
    const body = { id: crypto.randomUUID(), result: 'remark', remark: 'Toe board loose (demo)' };
    expect((await inspect(sam, body)).status).toBe(201);
    expect((await inspect(sam, body)).status).toBe(200);
    // The id of somebody else's inspection is refused.
    expect(await problem(await inspect(admin, body))).toEqual([409, null, 'mutation-reused']);
    expect(await get(path, sam)).toMatchObject({
      enabled: true,
      stoppedOn: null,
      inspections: [{ ...body, inspectedOn: DAY, version: 1 }],
    });
    const raw = await env.DB.prepare('SELECT * FROM scaffold_inspections').all();
    expect(raw.results).toHaveLength(1);
    expect(JSON.stringify(raw.results)).not.toMatch(/remark|Toe board/);
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE resource_type = 'scaffold-inspection'",
    ).all();
    expect(audit.results).toEqual([{ metadata: '{}' }]);
    // Another supervisor's site is not found, and the crew has no list.
    expect((await inspect(sam, {}, YARD)).status).toBe(404);
    expect((await send('GET', path, robin)).status).toBe(404);
    expect((await send('GET', `/worksites/${YARD}/scaffold-inspections`, sam)).status).toBe(404);
  });

  it('need a result, a remark beside a problem, and a day that has come', async () => {
    expect(await problem(await inspect(sam, { result: null }))).toEqual([
      422,
      'result',
      'required',
    ]);
    expect(await problem(await inspect(sam, { result: 'do-not-use' }))).toEqual([
      422,
      'remark',
      'required',
    ]);
    expect((await problem(await inspect(sam, { inspectedOn: addDays(DAY, 1) }))) as []).toContain(
      'inspectedOn',
    );
    expect(await problem(await inspect(sam, {}, HARBOUR, NO_KEY))).toEqual([
      503,
      null,
      'personal-data-key-missing',
    ]);
    await choose({ competentPersons: false });
    expect(await problem(await inspect(sam))).toEqual([409, null, 'switched-off']);
    expect(await get(path)).toMatchObject({ enabled: false, inspections: [] });
  });

  it('are asked for: never, after a weather stop, after a refusal and after the interval', async () => {
    await name(['scaffold']);
    await plan(DAY);
    const id = await order('Scaffold at the back (demo)');
    await tick(id, { kind: 'scaffold', repeatDays: 7 });
    const reason = async (): Promise<unknown> => (await asked()).map((one) => one['inspection']);
    expect(await reason()).toEqual([{ reason: 'never', day: null }]);
    const first = crypto.randomUUID();
    await inspect(sam, { id: first, inspectedOn: addDays(DAY, -8) });
    expect(await reason()).toEqual([{ reason: 'interval', day: addDays(DAY, -8) }]);
    await tick(id, { kind: 'scaffold', repeatDays: null });
    expect(await reason()).toEqual([]);
    await stop(addDays(DAY, -3));
    expect(await reason()).toEqual([{ reason: 'weather', day: addDays(DAY, -3) }]);
    expect(await get(path, sam)).toMatchObject({ stoppedOn: addDays(DAY, -3) });
    await inspect(sam, {
      inspectedOn: addDays(DAY, -1),
      result: 'do-not-use',
      remark: 'Anchor missing (demo)',
    });
    const after = await asked();
    expect(after).toMatchObject([
      { nobodyPlanned: false, inspection: { reason: 'do-not-use', day: addDays(DAY, -1) } },
    ]);
    // What was wrong stays on the site's own page.
    expect(JSON.stringify(after)).not.toContain('Anchor');
    await inspect(sam);
    expect(await reason()).toEqual([]);
  });

  it('are corrected against the version read and removed, also without the key', async () => {
    const id = crypto.randomUUID();
    await inspect(sam, { id });
    const change = { inspectedOn: DAY, result: 'do-not-use', remark: 'Sagging (demo)' };
    const at = `/scaffold-inspections/${id}`;
    expect((await send('PUT', at, admin, { ...change, version: 1 })).status).toBe(200);
    expect(
      await problem(await send('PUT', at, admin, { ...change, remark: 'x', version: 1 })),
    ).toEqual([409, null, 'stale-version']);
    expect((await send('DELETE', at, robin)).status).toBe(404);
    await choose({ competentPersons: false });
    expect((await send('DELETE', at, sam, undefined, NO_KEY)).status).toBe(200);
    expect(await count('scaffold_inspections')).toBe(0);
  });

  it('leave by the nightly run after the retention period', async () => {
    await inspect(sam);
    const nightly = (): Promise<void> =>
      worker.scheduled(
        { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
        workerEnv({ DEV_SIGN_IN: undefined }),
      );
    await nightly();
    const policy = await get('/retention-policy');
    await send('PUT', '/retention-policy', admin, { ...policy, endedRecordYears: 10 });
    await nightly();
    expect(await count('scaffold_inspections')).toBe(1);
    await env.DB.prepare("UPDATE scaffold_inspections SET inspected_on = '2015-01-05'").run();
    await nightly();
    expect(await count('scaffold_inspections')).toBe(0);
  });
});
