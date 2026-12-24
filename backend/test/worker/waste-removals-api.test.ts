import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, ORIGIN, resetDatabase, signIn, workerEnv } from '../support/api';

// BC52, ADR 0115: waste removals per site, a company choice that is off by default.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const NOWHERE = '00000000-0000-4000-8000-000000000000';
const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...new Array<number>(60).fill(7)]);
const today = localDateIn(new Date(), 'Europe/Brussels');

interface Removal {
  id: string;
  version: number;
  hasPhoto: boolean;
  supplierInvoiceId: string | null;
}
interface Waste {
  enabled: boolean;
  removals: Removal[];
  invoices?: { id: string }[];
}
const rubble = (over: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  removedOn: addDays(today, -3),
  stream: 'rubble',
  description: ' Concrete  and brick ',
  wasteCode: '17 01 07',
  kilograms: 6400,
  carrier: 'collector',
  transportMode: 'road',
  collectorRole: 'collector',
  collectorName: 'Example Containers (demo)',
  collectorAddress: 'Example Quay 1, 2000 Antwerpen (demo)',
  collectorNumber: '0123.456.749',
  destinationName: 'Example Recycling Park (demo)',
  destinationAddress: null,
  destinationNumber: null,
  processing: 'recycling',
  documentKind: null,
  documentNumber: null,
  paperPlace: null,
  supplierInvoiceId: null,
  ...over,
});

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
const send = (method: string, path: string, body?: unknown, cookie = admin) =>
  call(`/api/v1${path}`, { method, cookie, body });
const add = (body: unknown, cookie = admin, site = HARBOUR) =>
  send('POST', `/worksites/${site}/waste-removals`, body, cookie);
const read = async (cookie = admin, site = HARBOUR) =>
  json<Waste>(await send('GET', `/worksites/${site}/waste-removals`, undefined, cookie));
const photo = (id: string, bytes = JPEG, cookie = admin, type = 'image/jpeg') =>
  worker.fetch(
    new Request(`${ORIGIN}/api/v1/waste-removals/${id}/photo`, {
      method: 'PUT',
      headers: { cookie, 'content-type': type, 'sec-fetch-site': 'same-origin' },
      body: bytes,
    }),
    workerEnv(),
  );
const reasonOf = async (response: Response): Promise<unknown[]> => {
  const problem = await json<{ field?: string; reason?: string }>(response);
  return [response.status, problem.field, problem.reason];
};
async function choose(fields: Record<string, unknown>): Promise<void> {
  const current = await json(await send('GET', '/company-choices'));
  expect((await send('PUT', '/company-choices', { ...current, ...fields })).status).toBe(200);
}
async function invoice(): Promise<string> {
  const id = crypto.randomUUID();
  await env.DB.prepare(
    `INSERT INTO supplier_invoices (id, kind, company_number, supplier_name, number, issued_on,
       net_cents, vat_cents, recorded_by, recorded_at)
     VALUES (?, 'invoice', '0123456749', 'Example Containers (demo)', ?, '2026-03-02', 10000, 2100, ?,
       '2026-03-03T08:00:00Z')`,
  )
    .bind(id, `SYNTH-${id.slice(0, 8)}`, DEMO.admin)
    .run();
  return id;
}

describe('waste removals', () => {
  it('are off until an administrator switches them on, and stay stored when switched off', async () => {
    expect(await read()).toEqual({ enabled: false, removals: [] });
    expect(await reasonOf(await add(rubble()))).toEqual([409, undefined, 'switched-off']);
    await choose({ wasteRegister: true });
    const one = rubble();
    expect((await add(one)).status).toBe(201);
    await choose({ wasteRegister: false });
    expect(await read()).toEqual({ enabled: false, removals: [] });
    const path = `/waste-removals/${one.id}`;
    expect(await reasonOf(await send('PUT', path, { ...one, version: 1 }))).toEqual([
      409,
      undefined,
      'switched-off',
    ]);
    await choose({ wasteRegister: true });
    expect((await read()).removals).toHaveLength(1);
  });

  it('records, replays, takes a receipt later, and audits without what was typed', async () => {
    await choose({ wasteRegister: true });
    const one = rubble();
    expect((await add(one, supervisor)).status).toBe(201);
    expect((await add(one, supervisor)).status).toBe(200);
    expect(await reasonOf(await add({ ...one, kilograms: 1 }))).toEqual([
      409,
      undefined,
      'mutation-reused',
    ]);
    expect((await read()).removals).toMatchObject([
      { description: 'Concrete and brick', wasteCode: '170107', documentKind: null, version: 1 },
    ]);
    const path = `/waste-removals/${one.id}`;
    const later = { ...one, documentKind: 'receipt', documentNumber: 'SYNTH-W1', version: 1 };
    expect(await json(await send('PUT', path, later, supervisor))).toMatchObject({
      documentNumber: 'SYNTH-W1',
      version: 2,
    });
    expect(await json(await send('PUT', path, later, supervisor))).toMatchObject({ version: 2 });
    expect(await reasonOf(await send('PUT', path, { ...one, version: 1 }))).toEqual([
      409,
      undefined,
      'stale-version',
    ]);
    expect((await send('DELETE', path, undefined, supervisor)).status).toBe(403);
    expect((await send('DELETE', path)).status).toBe(200);
    expect((await send('DELETE', path)).status).toBe(404);
    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'waste-removal' ORDER BY rowid",
    ).all<{ action: string; metadata: string }>();
    const what = { worksiteId: HARBOUR, removedOn: one.removedOn, stream: 'rubble' };
    expect(audit.results.map((row) => [row.action, JSON.parse(row.metadata) as unknown])).toEqual([
      ['waste-removal.added', what],
      ['waste-removal.changed', what],
      ['waste-removal.removed', what],
    ]);
  });

  it.each([
    [{ id: 'x' }, 'id', 'uuid'],
    [{ removedOn: addDays(today, 1) }, 'removedOn', 'not-after-today'],
    [{ stream: 'soil' }, 'stream', 'unknown'],
    [{ carrier: null }, 'carrier', 'unknown'],
    [{ wasteCode: '1701' }, 'wasteCode', 'format'],
    [{ kilograms: 0.5 }, 'kilograms', 'range'],
    [{ kilograms: 1_000_001 }, 'kilograms', 'range'],
    [{ processing: 'magic' }, 'processing', 'unknown'],
    [{ documentNumber: 'SYNTH-W1' }, 'documentKind', 'required'],
    [{ collectorNumber: 'x'.repeat(21) }, 'collectorNumber', 'length'],
    [{ supplierInvoiceId: NOWHERE }, 'supplierInvoiceId', 'unknown'],
  ])('refuses %j', async (over, field, reason) => {
    await choose({ wasteRegister: true });
    expect(await reasonOf(await add(rubble(over)))).toEqual([422, field, reason]);
  });

  it('keeps no collector for the company’s own transport', async () => {
    await choose({ wasteRegister: true });
    await add(rubble({ carrier: 'own' }));
    expect((await read()).removals).toMatchObject([
      { carrier: 'own', collectorName: null, collectorRole: null },
    ]);
  });

  it('belongs to the office and the site’s own supervisor', async () => {
    await choose({ wasteRegister: true });
    const one = rubble();
    await add(one);
    await photo(one.id);
    // A supervisor of another site finds nothing here.
    await env.DB.prepare(
      `UPDATE assignments SET ends_on = '2026-01-06', starts_on = '2026-01-05'
       WHERE worksite_id = ? AND worker_id = (SELECT id FROM workers WHERE user_id = ?)`,
    )
      .bind(HARBOUR, DEMO.supervisor)
      .run();
    for (const [cookie, status] of [
      [supervisor, 404],
      [employee, 403],
    ] as const) {
      const list = `/worksites/${HARBOUR}/waste-removals`;
      expect((await send('GET', list, undefined, cookie)).status).toBe(status);
      expect((await add(rubble(), cookie)).status).toBe(status);
      const path = `/waste-removals/${one.id}`;
      expect((await send('PUT', path, { ...one, version: 1 }, cookie)).status).toBe(status);
      expect((await send('GET', `${path}/photo`, undefined, cookie)).status).toBe(status);
      expect((await photo(one.id, JPEG, cookie)).status).toBe(status);
    }
    expect((await send('GET', `/worksites/${NOWHERE}/waste-removals`)).status).toBe(404);
  });

  it('stores one photo per line and replaces it in place', async () => {
    await choose({ wasteRegister: true });
    const one = rubble();
    await add(one);
    const path = `/waste-removals/${one.id}/photo`;
    expect((await send('GET', path)).status).toBe(404);
    expect(await reasonOf(await photo(one.id, JPEG, admin, 'image/png'))).toEqual([
      422,
      'image',
      'type',
    ]);
    expect(await json(await photo(one.id))).toMatchObject({ hasPhoto: true });
    const key = () =>
      env.DB.prepare('SELECT object_key AS k FROM waste_removals').first<string>('k');
    const first = (await key()) ?? '';
    expect(first).toMatch(/^waste-receipts\//);
    await photo(one.id);
    expect(await key()).toBe(first);
    const image = await send('GET', path);
    expect(new Uint8Array(await image.arrayBuffer())).toEqual(JPEG);
    await send('DELETE', `/waste-removals/${one.id}`);
    expect(await env.FILES.head(first)).toBeNull();
  });

  it('links received invoices for administrators, and never shows them to a supervisor', async () => {
    await choose({ wasteRegister: true });
    const id = await invoice();
    const path = `/worksites/${HARBOUR}/waste-invoices/${id}`;
    expect((await send('PUT', path, undefined, supervisor)).status).toBe(403);
    expect((await send('PUT', `/worksites/${HARBOUR}/waste-invoices/${NOWHERE}`)).status).toBe(404);
    expect(await json(await send('PUT', path))).toMatchObject({ invoices: [{ id }] });
    expect((await send('PUT', path)).status).toBe(200);
    // An invoice linked to one site is not one for another.
    expect(await reasonOf(await add(rubble({ supplierInvoiceId: id }), admin, YARD))).toEqual([
      422,
      'supplierInvoiceId',
      'unknown',
    ]);
    const one = rubble({ supplierInvoiceId: id });
    expect((await add(one)).status).toBe(201);
    const seen = await read(supervisor);
    expect(seen.invoices).toBeUndefined();
    expect(seen.removals[0]?.supplierInvoiceId).toBeNull();
    const change = { ...one, supplierInvoiceId: null, kilograms: 6500, version: 1 };
    const changed = await send('PUT', `/waste-removals/${one.id}`, change, supervisor);
    expect(await json(changed)).toMatchObject({ supplierInvoiceId: null, version: 2 });
    expect((await read()).removals[0]?.supplierInvoiceId).toBe(id);
    expect(await json(await send('DELETE', path))).toMatchObject({
      invoices: [],
      removals: [{ supplierInvoiceId: null }],
    });
    expect((await send('DELETE', path)).status).toBe(404);
  });

  it('go with ended records, but never within five years, with their photos', async () => {
    await choose({ wasteRegister: true });
    const year = Number(today.slice(0, 4));
    const old = rubble({ removedOn: `${String(year - 6)}-01-05` });
    const recent = rubble({ removedOn: `${String(year - 4)}-01-05` });
    await add(old);
    await add(recent);
    await photo(old.id);
    const key = await env.DB.prepare('SELECT object_key AS k FROM waste_removals WHERE id = ?')
      .bind(old.id)
      .first<string>('k');
    await choose({ wasteRegister: false });
    const maintain = () =>
      worker.scheduled(
        { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
        workerEnv(),
      );
    const left = async () =>
      (
        await env.DB.prepare('SELECT id FROM waste_removals ORDER BY removed_on').all<{
          id: string;
        }>()
      ).results.map((row) => row.id);
    const policy = async (endedRecordYears: number | null) => {
      const { version } = await json<{ version: number }>(await send('GET', '/retention-policy'));
      const saved = await send('PUT', '/retention-policy', { endedRecordYears, version });
      expect(saved.status).toBe(200);
    };
    await policy(null);
    await maintain();
    expect(await left()).toEqual([old.id, recent.id]);
    await policy(1);
    await maintain();
    expect(await left()).toEqual([recent.id]);
    expect(await env.FILES.head(key ?? '')).toBeNull();
  });
});
