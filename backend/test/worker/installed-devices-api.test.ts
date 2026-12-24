import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC56 installer notices (ADR 0122): a company choice, off by default, for administrators only.
// Flie sends nothing; every customer here is invented.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const today = (): string => localDateIn(new Date(), 'Europe/Brussels');

interface Device {
  id: string;
  ean: string | null;
  panelsWp: number | null;
  sentOn: string | null;
  changedAfterSent: boolean;
  version: number;
}

let admin = '';
let supervisor = '';
let robin = '';
let orderId = '';

const send = (method: string, path: string, body?: unknown, cookie = admin): Promise<Response> =>
  call(`/api/v1${path}`, { method, cookie, ...(body === undefined ? {} : { body }) });

async function choose(values: Record<string, unknown>): Promise<void> {
  const current = await json<Record<string, unknown>>(await send('GET', '/company-choices'));
  const saved = await send('PUT', '/company-choices', { ...current, ...values });
  expect(saved.status, await saved.clone().text()).toBe(200);
}

const SOLAR = {
  device: 'solar',
  placement: 'new',
  ean: '541448820060591126',
  installedOn: '2026-11-12',
  customerName: 'Janssens (synthetic)',
  customerEmail: 'customer@example.invalid',
};

const add = (fields: Record<string, unknown> = {}, cookie = admin): Promise<Response> =>
  send(
    'POST',
    `/work-orders/${orderId}/installed-devices`,
    { id: crypto.randomUUID(), ...SOLAR, ...fields },
    cookie,
  );
const added = async (fields: Record<string, unknown> = {}): Promise<Device> => {
  const response = await add(fields);
  expect(response.status, await response.clone().text()).toBe(201);
  return (await json<{ device: Device }>(response)).device;
};
const notices = async (): Promise<{ enabled: boolean; devices: Device[] }> =>
  json(await send('GET', '/installer-notices'));

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, robin] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
  orderId = crypto.randomUUID();
  const order = await send('POST', `/worksites/${HARBOUR}/work-orders`, {
    id: orderId,
    title: 'Solar panels (synthetic)',
    plannedOn: today(),
  });
  expect(order.status).toBe(201);
});

describe('installed devices', () => {
  it('lists and takes nothing until the company switches it on, and hides without deleting', async () => {
    expect((await add()).status).toBe(409);
    expect(await notices()).toMatchObject({ enabled: false, years: 5, devices: [] });
    await choose({ installerNotices: true });
    const device = await added();
    expect((await notices()).devices).toHaveLength(1);
    await choose({ installerNotices: false });
    expect((await notices()).devices).toEqual([]);
    expect((await send('PUT', `/installed-devices/${device.id}`, SOLAR)).status).toBe(409);
    // What is there can still be removed.
    expect((await send('DELETE', `/installed-devices/${device.id}`)).status).toBe(200);
    expect((await send('DELETE', `/installed-devices/${device.id}`)).status).toBe(404);
  });

  it('is for administrators only', async () => {
    await choose({ installerNotices: true });
    const device = await added();
    for (const cookie of [supervisor, robin]) {
      expect((await add({}, cookie)).status).toBe(403);
      for (const [method, path] of [
        ['GET', `/work-orders/${orderId}/installed-devices`],
        ['GET', '/installer-notices'],
        ['DELETE', `/installed-devices/${device.id}`],
      ] as const)
        expect((await send(method, path, undefined, cookie)).status, path).toBe(403);
      for (const [method, path] of [
        ['PUT', `/installed-devices/${device.id}`],
        ['POST', '/installer-notices/sent'],
      ] as const)
        expect((await send(method, path, {}, cookie)).status, path).toBe(403);
    }
    expect((await call('/api/v1/installer-notices')).status).toBe(401);
  });

  it('takes a repeated request once, and tells what the notice names about the place', async () => {
    await choose({ installerNotices: true });
    const id = crypto.randomUUID();
    expect((await add({ id })).status).toBe(201);
    expect((await add({ id })).status).toBe(200);
    expect((await add({ id, ean: null })).status).toBe(409);
    expect((await notices()).devices).toMatchObject([
      {
        id,
        ean: '541448820060591126',
        title: 'Solar panels (synthetic)',
        worksiteId: HARBOUR,
        address: expect.any(String) as string,
        country: 'BE',
      },
    ]);
    const page = await json<{ enabled: boolean; devices: Device[] }>(
      await send('GET', `/work-orders/${orderId}/installed-devices`),
    );
    expect(page).toMatchObject({ enabled: true, devices: [{ id }] });
  });

  it('marks a whole list as sent, or none of it when one device changed', async () => {
    await choose({ installerNotices: true });
    const [solar, battery] = [await added(), await added({ device: 'battery', ean: null })];
    const mark = (versions: readonly [number, number], sentOn = today()): Promise<Response> =>
      send('POST', '/installer-notices/sent', {
        sentOn,
        reference: 'Demo list',
        devices: [
          { id: solar.id, version: versions[0] },
          { id: battery.id, version: versions[1] },
        ],
      });
    expect((await mark([1, 2])).status).toBe(409);
    expect((await notices()).devices.map((each) => each.sentOn)).toEqual([null, null]);
    expect((await mark([1, 1], addDays(today(), 1))).status).toBe(422);
    expect(await json(await mark([1, 1]))).toEqual({ marked: 2 });

    // A fact that changes afterwards is noticed; sending again clears that.
    const change = await send('PUT', `/installed-devices/${solar.id}`, {
      ...SOLAR,
      panelsWp: 4500,
      sentOn: today(),
      sentReference: 'Demo list',
      version: 2,
    });
    expect(await json(change)).toMatchObject({
      device: { version: 3, panelsWp: 4500, changedAfterSent: true },
    });
    expect((await mark([3, 2])).status).toBe(200);
    expect((await notices()).devices.map((each) => each.changedAfterSent)).toEqual([false, false]);

    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE action LIKE 'installed-device.%'",
    ).all<{ action: string; metadata: string }>();
    expect(audit.results.filter((row) => row.action === 'installed-device.sent')).toHaveLength(4);
    expect(JSON.stringify(audit.results)).not.toContain('Janssens');
    expect(JSON.stringify(audit.results)).not.toContain('541448820060591126');
  });

  it('refuses a national register number and stores no column for one', async () => {
    await choose({ installerNotices: true });
    expect((await add({ nationalNumber: '00000000097' })).status).toBe(422);
    const columns = await env.DB.prepare('PRAGMA table_info(installed_devices)').all<{
      name: string;
    }>();
    expect(columns.results.some(({ name }) => /national|register_number/.test(name))).toBe(false);
  });

  it("deletes a device past the company's years at night, also while it is off", async () => {
    await choose({ installerNotices: true, installerNoticeYears: 1 });
    const year = Number(today().slice(0, 4));
    const old = await added({ installedOn: `${String(year - 2)}-12-31` });
    const kept = await added({ installedOn: `${String(year - 1)}-01-01` });
    await choose({ installerNotices: false });
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );
    const rows = await env.DB.prepare('SELECT id FROM installed_devices').all<{ id: string }>();
    expect(rows.results.map(({ id }) => id)).toEqual([kept.id]);
    expect(rows.results.map(({ id }) => id)).not.toContain(old.id);
  });
});
