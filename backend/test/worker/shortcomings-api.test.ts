import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC86, ADR 0146: files about a subcontractor or supplier who does not deliver. All names invented.
const PATH = '/api/v1/shortcomings';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const OWN = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
const ROOFER = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const today = localDateIn(new Date(), 'Europe/Brussels');
const since = addDays(today, -10);

interface Party {
  kind: string;
  id: string;
  name: string;
  days: { date: string; people: number }[];
  snags: { id: string; text: string; photos: number }[];
  lines: { position: number; item: string; missingThousandths: number }[];
}
interface Listed {
  canManage: boolean;
  files: { id: string; version: number; [key: string]: unknown }[];
}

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

const file = (over: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  worksiteId: HARBOUR,
  employerId: ROOFER,
  orderId: null,
  agreed: 'Tiles laid by the end of the month',
  missing: 'Nobody came.\nTwo defects are open.',
  since,
  days: [],
  snagIds: [],
  linePositions: [],
  ...over,
});
const post = (body: unknown, cookie: string | null = admin) =>
  call(PATH, { method: 'POST', cookie, body });
const put = (id: string, body: unknown, cookie: string | null = admin) =>
  call(`${PATH}/${id}`, { method: 'PUT', cookie, body });
const remove = (id: string, cookie: string | null = admin) =>
  call(`${PATH}/${id}`, { method: 'DELETE', cookie });
const list = async (cookie = admin) => json<Listed>(await call(PATH, { cookie }));
const parties = async (cookie = admin, site = HARBOUR) =>
  (
    await json<{ parties: Party[] }>(
      await call(`/api/v1/worksites/${site}/shortcoming-parties`, { cookie }),
    )
  ).parties;
const reasonOf = async (response: Response): Promise<unknown[]> => {
  const { field, reason } = await json<{ field?: string; reason?: string }>(response);
  return [response.status, field, reason];
};
const made = async (path: string, body: Record<string, unknown>): Promise<void> => {
  const response = await call(`/api/v1${path}`, { method: 'POST', cookie: admin, body });
  expect(response.status, await response.clone().text()).toBe(201);
};

const plannedDay = (date: string): Promise<unknown> =>
  env.DB.prepare(
    `INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, created_by, created_at)
     SELECT ?, ?, ?, ?, '07:00', '15:00', id, '2026-01-05T08:00:00Z' FROM users ORDER BY id LIMIT 1`,
  )
    .bind(crypto.randomUUID(), KIM, HARBOUR, date)
    .run();
async function snag(): Promise<string> {
  const id = crypto.randomUUID();
  await made(`/worksites/${HARBOUR}/snags`, {
    id,
    location: 'Bathroom',
    description: 'Loose tile',
    responsibleEmployerId: ROOFER,
  });
  return id;
}

describe('shortcomings', () => {
  it('keeps the proof picked from planned days and open snags, with its own words', async () => {
    await plannedDay(since);
    await plannedDay(addDays(today, 1));
    const snagId = await snag();
    const roofer = (await parties()).find((party) => party.id === ROOFER);
    // Days to come are no proof, and the company itself is no other party.
    expect(roofer).toMatchObject({
      kind: 'employer',
      days: [{ date: since, people: 1 }],
      snags: [{ id: snagId, text: 'Bathroom: Loose tile', photos: 0 }],
      lines: [],
    });
    expect((await parties()).some((party) => party.id === OWN)).toBe(false);
    expect(JSON.stringify(roofer)).not.toContain('Kim');

    const one = file({ days: [since], snagIds: [snagId] });
    expect((await post(one)).status).toBe(201);
    expect((await post(one)).status).toBe(200);
    expect(await reasonOf(await post({ ...one, missing: 'Else' }))).toEqual([
      409,
      undefined,
      'mutation-reused',
    ]);
    const proof = {
      days: [{ date: since, people: 1 }],
      snags: [{ id: snagId, text: 'Bathroom: Loose tile', photos: 0 }],
      lines: [],
    };
    expect(await list()).toMatchObject({
      canManage: true,
      files: [
        {
          id: one.id,
          partyName: 'Example Roofing Subcontractor (demo)',
          siteLabel: 'Harbour Lane 12 (demo)',
          proof,
          costs: [],
          owedCents: null,
          termOn: null,
        },
      ],
    });

    // The words stay when the snag and the planned day are gone, and what is not picked goes.
    await env.DB.batch([
      env.DB.prepare('DELETE FROM snag_changes'),
      env.DB.prepare('DELETE FROM snags'),
      env.DB.prepare('DELETE FROM shifts'),
    ]);
    const term = { termOn: addDays(today, 12), sentOn: today, sentHow: 'registered' };
    expect((await put(one.id, { ...one, ...term, version: 1 })).status).toBe(200);
    expect((await list()).files[0]).toMatchObject({ ...term, proof, version: 2 });
    expect((await put(one.id, { ...one, days: [], version: 2 })).status).toBe(200);
    expect(await reasonOf(await put(one.id, { ...one, version: 3 }))).toEqual([
      422,
      'days',
      'unknown',
    ]);
  });

  it('keeps the lines an order still misses', async () => {
    const orderId = crypto.randomUUID();
    await made('/purchase-orders', {
      id: orderId,
      worksiteId: HARBOUR,
      supplierName: 'Example Tiles (synthetic)',
      orderedOn: since,
      lines: [
        { item: 'Tiles', quantityThousandths: 10_000, unit: 'box', unitPriceCents: 1000 },
        { item: 'Glue', quantityThousandths: 2_000, unit: 'bag', unitPriceCents: 500 },
      ],
    });
    await made(`/purchase-orders/${orderId}/deliveries`, {
      id: crypto.randomUUID(),
      deliveredOn: today,
      lines: [
        { orderLine: 1, quantityThousandths: 4_000 },
        { orderLine: 2, quantityThousandths: 2_000 },
      ],
    });
    const order = (await parties()).find((party) => party.id === orderId);
    expect(order).toMatchObject({
      kind: 'order',
      lines: [{ position: 1, item: 'Tiles', unit: 'box', missingThousandths: 6_000 }],
    });
    // No price reaches a supervisor through the file.
    expect(JSON.stringify(await parties(supervisor))).not.toContain('Cents');
    const one = file({ employerId: null, orderId, linePositions: [1] });
    expect((await post(one)).status).toBe(201);
    expect((await list()).files[0]?.['proof']).toMatchObject({ lines: order?.lines });
    expect(
      await reasonOf(await post(file({ employerId: null, orderId, linePositions: [2] }))),
    ).toEqual([422, 'linePositions', 'unknown']);
    expect(await reasonOf(await post(file({ orderId })))).toEqual([422, 'orderId', 'one-party']);
  });

  it('lets a supervisor record what is missing at their own site, without amounts', async () => {
    const one = file({ owedCents: 290_000, termOn: today, costs: [] });
    expect((await post(one, supervisor)).status).toBe(201);
    // What the office alone may type is not taken from a supervisor.
    expect((await list()).files[0]).toMatchObject({ owedCents: null, termOn: null });

    const costs = [
      { description: 'Replacement (synthetic)', amountCents: 340_000, minutes: null },
      { description: 'Own crew', amountCents: null, minutes: 720 },
    ];
    expect((await put(one.id, { ...one, costs, version: 1 })).status).toBe(200);
    expect((await list()).files[0]).toMatchObject({ owedCents: 290_000, costs });
    const seen = await list(supervisor);
    expect(seen.canManage).toBe(false);
    expect(seen.files[0]).toMatchObject({ id: one.id, termOn: today });
    expect(seen.files[0]).not.toHaveProperty('owedCents');
    expect(seen.files[0]).not.toHaveProperty('costs');

    // A supervisor's change leaves the office's fields as they are.
    const changed = await put(one.id, { ...one, missing: 'Still nobody', version: 2 }, supervisor);
    expect(changed.status).toBe(200);
    expect(JSON.stringify(await json(changed))).not.toContain('Cents');
    expect((await list()).files[0]).toMatchObject({
      missing: 'Still nobody',
      owedCents: 290_000,
      costs,
    });

    // Once the notice was sent, only the office changes the file.
    const sent = { ...one, missing: 'Still nobody', costs, sentOn: today, version: 3 };
    expect((await put(one.id, sent)).status).toBe(200);
    expect(await reasonOf(await put(one.id, { ...one, version: 4 }, supervisor))).toEqual([
      409,
      undefined,
      'already-sent',
    ]);
    expect((await remove(one.id, supervisor)).status).toBe(403);
    expect((await remove(one.id)).status).toBe(200);
    expect((await remove(one.id)).status).toBe(404);
  });

  it("keeps another site's file from a supervisor, and every file from workers", async () => {
    const yard = file({ worksiteId: YARD });
    expect((await post(yard)).status).toBe(201);
    expect((await list(supervisor)).files).toEqual([]);
    expect((await put(yard.id, { ...yard, version: 1 }, supervisor)).status).toBe(404);
    expect(await reasonOf(await post(file({ worksiteId: YARD }), supervisor))).toEqual([
      422,
      'worksiteId',
      'unknown',
    ]);
    expect((await post(yard, supervisor)).status).toBe(409);
    const partiesPath = `/api/v1/worksites/${YARD}/shortcoming-parties`;
    expect((await call(partiesPath, { cookie: supervisor })).status).toBe(404);
    for (const [cookie, status] of [
      [employee, 403],
      [null, 401],
    ] as const)
      for (const response of [
        await call(PATH, { cookie }),
        await call(partiesPath, { cookie }),
        await post(file(), cookie),
        await put(yard.id, { ...yard, version: 1 }, cookie),
        await remove(yard.id, cookie),
      ])
        expect(response.status).toBe(status);
  });

  it('refuses what cannot be right', async () => {
    const line = { description: 'Work', amountCents: 1, minutes: null };
    for (const [change, field, reason] of [
      [{ id: 'x' }, 'id', 'uuid'],
      [{ employerId: null }, 'employerId', 'unknown'],
      [{ employerId: OWN }, 'employerId', 'unknown'],
      [{ missing: ' ' }, 'missing', 'required'],
      [{ since: null }, 'since', 'required'],
      [{ since: addDays(today, 1) }, 'since', 'not-after-today'],
      [{ days: [since] }, 'days', 'unknown'],
      [{ snagIds: [crypto.randomUUID()] }, 'snagIds', 'unknown'],
      [{ days: 'all' }, 'days', 'length'],
      [{ linePositions: ['1'] }, 'linePositions', 'unknown'],
      [{ sentOn: today, termOn: since }, 'termOn', 'order'],
      [{ sentHow: 'pigeon' }, 'sentHow', 'unknown'],
      [{ closedOn: addDays(since, -1) }, 'closedOn', 'order'],
      [{ owedCents: -1 }, 'owedCents', 'range'],
      [{ costs: [{ ...line, amountCents: null }] }, 'costs', 'required'],
      [{ costs: [{ ...line, description: '' }] }, 'description', 'required'],
    ] as const)
      expect(await reasonOf(await post(file(change)))).toEqual([422, field, reason]);
    expect((await put(crypto.randomUUID(), { ...file(), version: 1 })).status).toBe(404);
  });

  it('deletes a closed file after the years for payments, never an open one', async () => {
    const open = file();
    const closed = file({ closedOn: today });
    await post(open);
    await post(closed);
    const past = `${String(Number(today.slice(0, 4)) - 9)}-06-01`;
    await env.DB.prepare(
      'UPDATE shortcomings SET since = ?1, closed_on = CASE WHEN closed_on IS NULL THEN NULL ELSE ?1 END',
    )
      .bind(past)
      .run();
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );
    expect((await list()).files.map(({ id }) => id)).toEqual([open.id]);
    const events = await env.DB.prepare(
      "SELECT resource_id FROM audit_events WHERE resource_type = 'shortcoming'",
    ).all<{ resource_id: string }>();
    expect(events.results.map((row) => row.resource_id)).toEqual([open.id]);
  });
});
