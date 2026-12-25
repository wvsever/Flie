import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, ORIGIN, resetDatabase, signIn, workerEnv } from '../support/api';

// The technician's side of a boiler in service (BC57) and of a complaint (BC64), ADR 0176.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const today = localDateIn(new Date(), 'Europe/Brussels');

type Fields = Record<string, unknown>;
interface Job {
  enabled: boolean;
  siteLabel: string;
  appliance: (Fields & { visits: Fields[] }) | null;
  complaint: (Fields & { photos: string[]; repairs: Fields[] }) | null;
}
let admin = '';
let robin = '';
let sam = '';
let orderId = '';
let applianceId = '';
let fileId = '';

const send = (method: string, path: string, cookie: string, body?: Fields): Promise<Response> =>
  call(`/api/v1${path}`, { method, cookie, ...(body === undefined ? {} : { body }) });
const reasonOf = async (answer: Promise<Response>): Promise<unknown[]> => {
  const response = await answer;
  const { field, reason } = await json<{ field?: string; reason?: string }>(response);
  return [response.status, field, reason];
};
const choose = async (fields: Fields): Promise<void> => {
  const current = await json<Fields>(await send('GET', '/company-choices', admin));
  const saved = await send('PUT', '/company-choices', admin, { ...current, ...fields });
  expect(saved.status, await saved.clone().text()).toBe(200);
};
async function order(worksiteId = HARBOUR): Promise<string> {
  const id = crypto.randomUUID();
  const body = { id, title: 'Look at the boiler (demo)', plannedOn: today };
  expect((await send('POST', `/worksites/${worksiteId}/work-orders`, admin, body)).status).toBe(
    201,
  );
  return id;
}
const act = (id: string, cookie: string, version: number, action: string, more: Fields = {}) =>
  send('POST', `/work-orders/${id}/actions`, cookie, {
    mutationId: crypto.randomUUID(),
    action,
    version,
    ...more,
  });
const job = (suffix = ''): string => `/work-orders/${orderId}/job${suffix}`;
const read = async (cookie = robin): Promise<Job> => {
  const response = await send('GET', job(), cookie);
  expect(response.status, await response.clone().text()).toBe(200);
  return json<Job>(response);
};
const visit = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  doneOn: today,
  kind: 'full-service',
  workerNumber: 'SYNTH-T-9',
  reference: 'SYNTH-C-9',
  ...over,
});
const repair = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  doneOn: today,
  outcome: 'come-back',
  note: 'Seal replaced, look again after rain (synthetic)',
  ...over,
});
const image = (fill: number): Uint8Array =>
  new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...new Array<number>(60).fill(fill)]);
const upload = (id: string, cookie = robin, fill = 1): Promise<Response> =>
  worker.fetch(
    new Request(`${ORIGIN}/api/v1${job(`/photos/${id}`)}`, {
      method: 'PUT',
      headers: { cookie, 'content-type': 'image/jpeg', 'sec-fetch-site': 'same-origin' },
      body: image(fill),
    }),
    workerEnv(),
  );

beforeEach(async () => {
  await resetDatabase();
  [admin, robin, sam] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.employee),
    signIn(DEMO.supervisor),
  ]);
  await choose({ maintenanceRegister: true, afterSales: true, workerServiceJobs: true });
  orderId = await order();
  expect((await act(orderId, admin, 1, 'assign', { workerId: ROBIN })).status).toBe(200);
  applianceId = crypto.randomUUID();
  const boiler = {
    id: applianceId,
    worksiteId: HARBOUR,
    kind: 'boiler',
    label: 'Gas boiler (demo)',
    identifier: 'SYNTH-B-1',
    buildYear: 2020,
    fuel: 'gas',
    powerWatts: 24_000,
  };
  expect((await send('POST', '/maintained-appliances', admin, boiler)).status).toBe(201);
  fileId = crypto.randomUUID();
  const complaint = {
    id: fileId,
    worksiteId: HARBOUR,
    workOrderId: orderId,
    reportedOn: addDays(today, -3),
    reportedBy: 'Alex Example (synthetic)',
    description: 'Water at the window (synthetic)',
    basis: 'undecided',
    state: 'new',
  };
  expect((await send('POST', '/after-sales', admin, complaint)).status).toBe(201);
});
const link = (id = applianceId, to = orderId, cookie = admin): Promise<Response> =>
  send('PUT', `/maintained-appliances/${id}/work-orders/${to}`, cookie);

describe('the technician’s side of a work order', () => {
  it('shows the assigned worker the complaint and the appliance, without who reported it', async () => {
    expect((await read()).appliance).toBeNull();
    expect((await link()).status).toBe(200);
    expect((await link()).status).toBe(200);
    const page = await read();
    expect(page).toMatchObject({
      enabled: true,
      appliance: { id: applianceId, identifier: 'SYNTH-B-1', visits: [], workerNumber: null },
      complaint: { description: 'Water at the window (synthetic)', photos: [], repairs: [] },
    });
    expect(JSON.stringify(page)).not.toContain('Alex Example');
    expect(JSON.stringify(page)).not.toContain('undecided');
    const { workOrders } = await json<{ workOrders: Fields[] }>(
      await send('GET', '/me/work-orders', robin),
    );
    expect(workOrders.find(({ id }) => id === orderId)).toMatchObject({ serviceJob: true });
  });

  it('answers "not found" to everyone but the worker it is assigned to', async () => {
    await link();
    for (const cookie of [admin, sam]) {
      expect((await send('GET', job(), cookie)).status).toBe(404);
      expect((await send('POST', job('/visits'), cookie, visit())).status).toBe(404);
      expect((await send('POST', job('/repairs'), cookie, repair())).status).toBe(404);
      expect((await upload(crypto.randomUUID(), cookie)).status).toBe(404);
    }
    expect((await call(`/api/v1${job()}`)).status).toBe(401);
    // An ordinary order has no such page.
    const ordinary = await order();
    await act(ordinary, admin, 1, 'assign', { workerId: ROBIN });
    expect((await send('GET', `/work-orders/${ordinary}/job`, robin)).status).toBe(404);
  });

  it('adds a visit once, in the technician’s own name', async () => {
    await link();
    const mine = visit({ workerId: crypto.randomUUID(), parts: 'Ignition electrode (demo)' });
    expect((await send('POST', job('/visits'), robin, mine)).status).toBe(201);
    expect((await send('POST', job('/visits'), robin, mine)).status).toBe(200);
    expect(
      await reasonOf(send('POST', job('/visits'), robin, { ...mine, reference: 'SYNTH-C-10' })),
    ).toEqual([409, undefined, 'mutation-reused']);
    const page = await read();
    expect(page.appliance).toMatchObject({ workerNumber: 'SYNTH-T-9' });
    expect(page.appliance?.visits).toHaveLength(1);
    expect(page.appliance?.visits[0]).toMatchObject({ parts: 'Ignition electrode (demo)' });
    expect(page.appliance?.visits[0]).not.toHaveProperty('workerId');
    const { appliances } = await json<{ appliances: { visits: Fields[] }[] }>(
      await send('GET', '/maintained-appliances', admin),
    );
    expect(appliances[0]?.visits).toMatchObject([
      { workerId: ROBIN, parts: 'Ignition electrode (demo)' },
    ]);
  });

  it('adds a repair once, shows it to the office, which can remove it', async () => {
    const mine = repair();
    const id = String(mine['id']);
    expect((await send('POST', job('/repairs'), robin, mine)).status).toBe(201);
    expect((await send('POST', job('/repairs'), robin, mine)).status).toBe(200);
    expect(
      await reasonOf(send('POST', job('/repairs'), robin, { ...mine, outcome: 'repaired' })),
    ).toEqual([409, undefined, 'mutation-reused']);
    for (const [over, field, reason] of [
      [{ doneOn: addDays(today, 1) }, 'doneOn', 'not-after-today'],
      [{ outcome: 'sure' }, 'outcome', 'unknown'],
      [{ note: '' }, 'note', 'required'],
      [{ id: 'x' }, 'id', 'uuid'],
    ] as const)
      expect(await reasonOf(send('POST', job('/repairs'), robin, repair(over)))).toEqual([
        422,
        field,
        reason,
      ]);
    expect((await read()).complaint?.repairs).toMatchObject([{ id, outcome: 'come-back' }]);
    const { files } = await json<{ files: { repairs: Fields[] }[] }>(
      await send('GET', '/after-sales', admin),
    );
    expect(files[0]?.repairs).toMatchObject([{ id, outcome: 'come-back' }]);
    expect(files[0]?.repairs[0]?.['recordedByName']).toBeTruthy();
    for (const cookie of [robin, sam])
      expect((await send('DELETE', `/after-sales-repairs/${id}`, cookie)).status).toBe(403);
    expect((await send('DELETE', `/after-sales-repairs/${id}`, admin)).status).toBe(200);
    expect((await send('DELETE', `/after-sales-repairs/${id}`, admin)).status).toBe(404);
    const { results } = await env.DB.prepare('SELECT metadata FROM audit_events').all<{
      metadata: string;
    }>();
    expect(JSON.stringify(results)).not.toContain('Seal replaced');
  });

  it('keeps the technician’s photo with the complaint', async () => {
    const id = crypto.randomUUID();
    expect((await upload(id)).status).toBe(201);
    expect((await upload(id)).status).toBe(200);
    expect(await reasonOf(upload(id, robin, 9))).toEqual([409, undefined, 'mutation-reused']);
    expect((await read()).complaint?.photos).toEqual([id]);
    const shown = await send('GET', job(`/photos/${id}`), robin);
    expect(shown.headers.get('cache-control')).toBe('private, no-store');
    expect(new Uint8Array(await shown.arrayBuffer())).toEqual(image(1));
    expect((await send('GET', job(`/photos/${id}`), sam)).status).toBe(404);
    expect((await send('GET', `/after-sales/${fileId}/photos/${id}`, admin)).status).toBe(200);
  });

  it('hides while the choice is off, but still takes what a phone recorded', async () => {
    await link();
    const photo = crypto.randomUUID();
    await upload(photo);
    await choose({ workerServiceJobs: false });
    expect(await read()).toMatchObject({ enabled: false, appliance: null, complaint: null });
    expect((await send('GET', job(`/photos/${photo}`), robin)).status).toBe(404);
    expect((await send('POST', job('/repairs'), robin, repair())).status).toBe(201);
    expect((await send('POST', job('/visits'), robin, visit())).status).toBe(201);
    await choose({ afterSales: false, maintenanceRegister: false });
    for (const [path, body] of [
      ['/repairs', repair()],
      ['/visits', visit()],
    ] as const)
      expect(await reasonOf(send('POST', job(path), robin, body))).toEqual([
        409,
        undefined,
        'switched-off',
      ]);
    expect(await reasonOf(link())).toEqual([409, undefined, 'switched-off']);
  });

  it('closes for reading once the order is accepted', async () => {
    expect((await act(orderId, robin, 2, 'start')).status).toBe(200);
    expect((await act(orderId, robin, 3, 'complete')).status).toBe(200);
    expect((await read()).enabled).toBe(true);
    expect((await act(orderId, admin, 4, 'accept')).status).toBe(200);
    expect(await read()).toMatchObject({ enabled: false, complaint: null });
  });

  it('links an appliance only by the office, and only to an order on its own site', async () => {
    expect((await link(applianceId, orderId, robin)).status).toBe(403);
    expect((await link(applianceId, await order(YARD))).status).toBe(404);
    expect((await link(crypto.randomUUID())).status).toBe(404);
    expect((await link(applianceId, 'x')).status).toBe(404);
  });
});
