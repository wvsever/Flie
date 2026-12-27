import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays, weekStart } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC93, ADR 0147: a customer stops the job. Synthetic amounts only.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const PATH = `/api/v1/projects/${PROJECT}/stop`;
const HOURS = `/api/v1/projects/${PROJECT}/stop-hours`;
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const today = localDateIn(new Date(), 'Europe/Brussels');
const lastWeek = addDays(weekStart(today), -7);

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

const send = async (
  method: 'POST' | 'PUT',
  path: string,
  body: Record<string, unknown>,
  status = 200,
): Promise<Response> => {
  const response = await call(`/api/v1${path}`, { method, cookie: admin, body });
  expect(response.status, await response.clone().text()).toBe(status);
  return response;
};
const stop = (over: Record<string, unknown> = {}) => ({
  reason: 'customer',
  stoppedOn: today,
  told: 'email',
  contractOn: addDays(today, -40),
  fixedPrice: 'yes',
  done: {},
  materials: [{ description: 'Tiles', amountCents: 180_000, returnable: 'no' }],
  receivedCents: 400_000,
  version: 0,
  ...over,
});
const put = (body: unknown, cookie: string | null = admin) =>
  call(PATH, { method: 'PUT', cookie, body });
const read = async (cookie = admin) => json(await call(PATH, { cookie }));
const reasonOf = async (response: Response): Promise<unknown[]> => {
  const { field, reason } = await json<{ field?: string; reason?: string }>(response);
  return [response.status, field, reason];
};

/** A roof of €20,000 that costs €15,000, and a line without a cost; accepted. */
async function accepted(): Promise<string[]> {
  const [quotation, revision, tax, roof, gutter] = Array.from({ length: 5 }, () =>
    crypto.randomUUID(),
  ) as [string, string, string, string, string];
  await send(
    'POST',
    '/quotations',
    { id: quotation, revisionId: revision, projectId: PROJECT, title: 'Roof (synthetic)' },
    201,
  );
  await send(
    'POST',
    '/tax-codes',
    { id: tax, label: 'Rate (synthetic)', rateBasisPoints: 600 },
    201,
  );
  const line = { kind: 'other', quantityThousandths: 2000, unit: 'day', taxCodeId: tax };
  await send('PUT', `/quotation-revisions/${revision}`, {
    version: 1,
    lines: [
      { ...line, id: roof, description: 'Roof', unitPriceCents: 1_000_000, unitCostCents: 750_000 },
      { ...line, id: gutter, description: 'Gutter', unitPriceCents: 5_000, unitCostCents: null },
    ],
  });
  await send('PUT', `/quotation-revisions/${revision}/state`, { version: 2, state: 'in-review' });
  await send('PUT', `/quotation-revisions/${revision}/state`, { version: 3, state: 'accepted' });
  return [roof, gutter];
}

describe('project stops', () => {
  it('records the stop beside the accepted quotation, with the lines that have no cost', async () => {
    const [roof, gutter] = (await accepted()) as [string, string];
    expect(await read()).toMatchObject({
      canManage: true,
      stop: null,
      stoppedOn: null,
      invoicedCents: 0,
      publicContract: false,
      orders: [],
      lines: [
        { id: roof, quotationTitle: 'Roof (synthetic)', netCents: 2_000_000, costCents: 1_500_000 },
        { id: gutter, netCents: 10_000, costCents: null },
      ],
    });
    const body = stop({ done: { [roof]: 30 } });
    expect((await put(body)).status).toBe(200);
    // The same request again changes nothing; another one with that version is stale.
    expect(await json(await put(body))).toMatchObject({ stop: { version: 1 } });
    expect(await reasonOf(await put({ ...body, told: null }))).toEqual([
      409,
      undefined,
      'stale-version',
    ]);
    expect(await read()).toMatchObject({
      stoppedOn: today,
      stop: { done: { [roof]: 30 }, receivedCents: 400_000, version: 1 },
    });
    expect((await put({ ...body, told: null, version: 1 })).status).toBe(200);
    expect((await call(PATH, { method: 'DELETE', cookie: admin })).status).toBe(200);
    expect((await call(PATH, { method: 'DELETE', cookie: admin })).status).toBe(404);
    expect((await read())['stop']).toBeNull();
  });

  it('adds up approved hours, goods and later shifts, and gives a supervisor no amounts', async () => {
    await send(
      'POST',
      '/purchase-orders',
      {
        id: crypto.randomUUID(),
        worksiteId: HARBOUR,
        supplierName: 'Example Tiles (synthetic)',
        orderedOn: today,
        lines: [{ item: 'Tiles', quantityThousandths: 10_000, unit: 'box', unitPriceCents: 1_000 }],
      },
      201,
    );
    const { orders } = (await read()) as { orders: { id: string }[] };
    expect(orders).toHaveLength(1);
    await send(
      'POST',
      `/purchase-orders/${orders[0]?.id ?? ''}/deliveries`,
      {
        id: crypto.randomUUID(),
        deliveredOn: today,
        lines: [{ orderLine: 1, quantityThousandths: 2_500 }],
      },
      201,
    );
    for (const [worksiteId, date] of [
      [HARBOUR, addDays(today, 1)],
      [YARD, addDays(today, 2)],
      [HARBOUR, today],
    ] as const)
      await env.DB.prepare(
        `INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, created_by, created_at)
         SELECT ?, ?, ?, ?, '07:00', '15:00', id, '2026-01-05T08:00:00Z' FROM users ORDER BY id LIMIT 1`,
      )
        .bind(crypto.randomUUID(), ROBIN, worksiteId, date)
        .run();
    // Eight hours at the harbour in an approved week, and two today that nobody approved.
    const event = (sequence: number, type: string, at: string): D1PreparedStatement =>
      env.DB.prepare(
        `INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by)
         SELECT ?, ?, ?, ?, ?, ?, ?, id FROM users ORDER BY id LIMIT 1`,
      ).bind(crypto.randomUUID(), ROBIN, sequence, type, at, at, type === 'start' ? HARBOUR : null);
    await env.DB.batch([
      event(1, 'start', `${lastWeek}T07:00:00.000Z`),
      event(2, 'stop', `${lastWeek}T15:00:00.000Z`),
      event(3, 'start', `${weekStart(today)}T00:00:00.000Z`),
      event(4, 'stop', `${weekStart(today)}T00:30:00.000Z`),
    ]);
    const sheets = await json<{ timesheets: { workerId: string; revision: string }[] }>(
      await call(`/api/v1/timesheets?week=${lastWeek}`, { cookie: admin }),
    );
    const revision = sheets.timesheets.find((row) => row.workerId === ROBIN)?.revision;
    await send('POST', '/timesheets/approve', { workerId: ROBIN, week: lastWeek, revision });

    const page = await read();
    expect(page).toMatchObject({
      goods: [
        { source: 'delivered', item: 'Tiles', quantityThousandths: 2_500, amountCents: 2_500 },
      ],
      shifts: [
        { date: addDays(today, 1), worksiteId: HARBOUR, people: 1 },
        { date: addDays(today, 2), worksiteId: YARD, people: 1 },
      ],
    });
    expect(await json(await call(HOURS, { cookie: admin }))).toEqual({
      minutes: 480,
      from: lastWeek,
      complete: true,
    });
    // Up to a day, as a public claim counts them (BC25): the day itself still counts.
    const until = async (day: string) =>
      json(await call(`${HOURS}?until=${day}`, { cookie: admin }));
    expect(await until(lastWeek)).toMatchObject({ minutes: 480, complete: true });
    expect(await until(addDays(lastWeek, -1))).toEqual({ minutes: 0, from: null, complete: true });
    expect((await call(`${HOURS}?until=soon`, { cookie: admin })).status).toBe(422);

    await put(stop());
    const seen = await read(supervisor);
    expect(seen).toMatchObject({
      canManage: false,
      stoppedOn: today,
      goods: [{ item: 'Tiles', quantityThousandths: 2_500 }],
      // The yard is another supervisor's.
      shifts: [{ worksiteId: HARBOUR }],
    });
    expect(seen['shifts']).toHaveLength(1);
    expect(JSON.stringify(seen)).not.toMatch(/Cents|reason|stop"/);
    expect(await json(await call(HOURS, { cookie: supervisor }))).toMatchObject({ minutes: 480 });
  });

  it('refuses what cannot be right, and everyone who may not see it', async () => {
    const material = { description: 'Tiles', amountCents: 1, returnable: null };
    for (const [change, field, reason] of [
      [{ reason: null }, 'reason', 'required'],
      [{ reason: 'boredom' }, 'reason', 'unknown'],
      [{ stoppedOn: null }, 'stoppedOn', 'required'],
      [{ stoppedOn: addDays(today, 1) }, 'stoppedOn', 'not-after-today'],
      [{ stoppedOn: addDays(today, -50) }, 'contractOn', 'order'],
      [{ done: { x: 1 } }, 'done', 'unknown'],
      [{ done: { [crypto.randomUUID()]: 101 } }, 'done', 'range'],
      [{ done: { [crypto.randomUUID()]: 10 } }, 'done', 'unknown'],
      [{ materials: [{ ...material, description: '' }] }, 'description', 'required'],
      [{ materials: [{ ...material, amountCents: null }] }, 'amountCents', 'required'],
      [{ materials: [{ ...material, returnable: 'maybe' }] }, 'returnable', 'unknown'],
      [{ receivedCents: -1 }, 'receivedCents', 'range'],
      [{ version: undefined }, 'version', 'required'],
    ] as const)
      expect(await reasonOf(await put(stop(change)))).toEqual([422, field, reason]);
    for (const [cookie, status] of [
      [employee, 403],
      [null, 401],
    ] as const)
      for (const response of [
        await call(PATH, { cookie }),
        await call(HOURS, { cookie }),
        await put(stop(), cookie),
        await call(PATH, { method: 'DELETE', cookie }),
      ])
        expect(response.status).toBe(status);
    expect((await put(stop(), supervisor)).status).toBe(403);
    // A supervisor without a site of the project finds nothing.
    await env.DB.prepare("DELETE FROM assignments WHERE site_role = 'supervisor'").run();
    expect((await call(PATH, { cookie: supervisor })).status).toBe(404);
    expect((await call(HOURS, { cookie: supervisor })).status).toBe(404);
  });
});
