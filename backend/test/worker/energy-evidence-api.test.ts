import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { D1RetentionStore } from '../../src/worker/adapters/d1-retention-store';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC62, ADR 0117: what a project used that counts for its energy performance declaration.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const OTHER = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a02';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const DEPOT = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03';
const PATH = `/api/v1/projects/${PROJECT}/energy-evidence`;
const AT = '2026-01-05T08:00:00Z';
const today = localDateIn(new Date(), 'Europe/Brussels');

type Fields = Record<string, unknown>;
interface View {
  enabled: boolean;
  file: Fields | null;
  records: { kind: string; recordId: string; line: number; label: string }[];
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
const save = (body: Fields, path = PATH) => call(path, { method: 'PUT', cookie: admin, body });
const read = async () => json<View>(await call(PATH, { cookie: admin }));
const reasonOf = async (response: Response): Promise<unknown[]> => {
  const problem = await json<{ field?: string; reason?: string }>(response);
  return [response.status, problem.field, problem.reason];
};
async function choose(values: Fields): Promise<void> {
  const current = await json<Fields>(await call('/api/v1/company-choices', { cookie: admin }));
  const saved = await call('/api/v1/company-choices', {
    method: 'PUT',
    cookie: admin,
    body: { ...current, ...values },
  });
  expect(saved.status).toBe(200);
}
/** A work order with a stored photo, booked material and a reversed booking. */
async function workOrder(worksiteId: string) {
  const [order, photo, material, undone] = [1, 2, 3, 4].map(() => crypto.randomUUID()) as [
    string,
    string,
    string,
    string,
  ];
  const book = (id: string, item: string, quantity: number, reverses: string | null) =>
    env.DB.prepare(
      `INSERT INTO work_order_materials (id, work_order_id, item, quantity_thousandths, unit, reverses_id, booked_by, booked_at)
       VALUES (?, ?, ?, ?, 'pack', ?, ?, ?)`,
    ).bind(id, order, item, quantity, reverses, DEMO.employee, AT);
  await env.DB.batch([
    env.DB.prepare(
      `INSERT INTO work_orders (id, worksite_id, title, planned_on, state, created_by, created_at, updated_at)
       VALUES (?, ?, 'Insulate the roof (demo)', '2026-01-05', 'draft', ?, ?, ?)`,
    ).bind(order, worksiteId, DEMO.admin, AT, AT),
    env.DB.prepare(
      `INSERT INTO work_order_photos (id, work_order_id, uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at, stored_at)
       VALUES (?, ?, ?, ?, 'image/jpeg', 7, ?, 'stored', ?, ?)`,
    ).bind(photo, order, DEMO.employee, `photos/${photo}`, 'c'.repeat(64), AT, AT),
    book(material, 'Mineral wool 160 mm (demo)', 6000, null),
    book(undone, 'Wrong board (demo)', 1000, null),
    book(crypto.randomUUID(), 'Wrong board (demo)', -1000, undone),
  ]);
  return { order, photo, material };
}
/** A delivery with one line that arrived and one that did not. */
async function delivery(): Promise<string> {
  const [order, id] = [crypto.randomUUID(), crypto.randomUUID()];
  const line = (position: number, item: string) =>
    env.DB.prepare(
      `INSERT INTO purchase_order_lines (order_id, position, item, quantity_thousandths, unit, unit_price_cents)
       VALUES (?, ?, ?, 10000, 'pack', 4321)`,
    ).bind(order, position, item);
  await env.DB.batch([
    env.DB.prepare(
      `INSERT INTO purchase_orders (id, worksite_id, supplier_name, ordered_on, request_sha256, state, ordered_by, created_at)
       VALUES (?, ?, 'Example Building Supplies (demo)', '2026-01-05', ?, 'ordered', ?, ?)`,
    ).bind(order, HARBOUR, 'a'.repeat(64), DEMO.admin, AT),
    line(1, 'PIR board 100 mm (demo)'),
    line(2, 'Never arrived (demo)'),
    env.DB.prepare(
      `INSERT INTO purchase_deliveries (id, order_id, delivered_on, state, recorded_by, recorded_at)
       VALUES (?, ?, '2026-01-06', 'recorded', ?, ?)`,
    ).bind(id, order, DEMO.employee, AT),
    env.DB.prepare(
      'INSERT INTO purchase_delivery_lines (delivery_id, order_line, quantity_thousandths) VALUES (?1, 1, 8000), (?1, 2, 0)',
    ).bind(id),
  ]);
  return id;
}

describe('energy evidence of a project', () => {
  it('is off until an administrator switches it on, and hides but keeps what is there', async () => {
    const off = { enabled: false, file: null, records: [] };
    expect(await read()).toEqual(off);
    expect(await reasonOf(await save({ version: 0, parts: [] }))).toEqual([
      409,
      undefined,
      'switched-off',
    ]);
    await choose({ energyEvidence: true });
    expect(await read()).toEqual({ ...off, enabled: true });
    expect((await save({ version: 0, parts: [{ part: 'glazing' }] })).status).toBe(200);
    await choose({ energyEvidence: false });
    expect(await read()).toEqual(off);
    await choose({ energyEvidence: true });
    expect((await read()).file).toMatchObject({ version: 1 });
  });

  it('offers what the project used, and links it to a part', async () => {
    await choose({ energyEvidence: true });
    const [work, delivered, elsewhere] = await Promise.all([
      workOrder(HARBOUR),
      delivery(),
      workOrder(DEPOT),
    ]);
    const { records } = await read();
    expect(records.map((one) => [one.kind, one.recordId, one.line, one.label])).toEqual([
      ['delivery', delivered, 1, 'PIR board 100 mm (demo)'],
      ['material', work.material, 0, 'Mineral wool 160 mm (demo)'],
      ['photo', work.photo, 0, 'Insulate the roof (demo)'],
    ]);
    // Neither a price nor who booked it travels along. A random id may hold the same digits.
    expect(JSON.stringify(records)).not.toMatch(/:"?4321\b|price|Robin/);
    const links = [
      { kind: 'delivery', recordId: delivered, line: 1 },
      { kind: 'photo', recordId: work.photo, line: 0 },
    ];
    const insulation = { part: 'insulation', product: 'Mineral wool', thicknessMm: 160, links };
    const body = { askedOn: today, givenOn: null, parts: [insulation], version: 0 };
    expect((await save(body)).status).toBe(200);
    expect((await read()).file).toEqual({ ...body, version: 1 });
    // The same content again changes nothing; other content needs the version read.
    expect((await save(body)).status).toBe(200);
    expect(await reasonOf(await save({ ...body, givenOn: today }))).toEqual([
      409,
      undefined,
      'stale-version',
    ]);
    const foreign = { ...insulation, links: [{ kind: 'photo', recordId: elsewhere.photo }] };
    expect(await reasonOf(await save({ ...body, parts: [foreign], version: 1 }))).toEqual([
      422,
      'links',
      'unknown',
    ]);
    // A link whose record has gone stays until somebody takes it off.
    await env.DB.prepare('DELETE FROM work_order_photos WHERE id = ?').bind(work.photo).run();
    expect((await save({ ...body, givenOn: today, version: 1 })).status).toBe(200);
    expect((await read()).file).toEqual({ ...body, givenOn: today, version: 2 });
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'project.energy-evidence-saved' ORDER BY rowid",
    ).all<{ metadata: string }>();
    expect(audit.results.map((row) => JSON.parse(row.metadata) as unknown)).toEqual([
      { parts: ['insulation'], askedOn: today, givenOn: null, version: 1 },
      { parts: ['insulation'], askedOn: today, givenOn: today, version: 2 },
    ]);
  });

  it.each([
    [{ askedOn: addDays(today, 1) }, 'askedOn', 'not-after-today'],
    [{ parts: undefined }, 'parts', 'required'],
    [{ parts: [{ part: 'roof' }] }, 'parts', 'unknown'],
    [{ parts: [{ part: 'glazing' }, { part: 'glazing' }] }, 'parts', 'unknown'],
    [{ parts: [{ part: 'insulation', thicknessMm: 0 }] }, 'thicknessMm', 'range'],
    [{ parts: [{ part: 'insulation', links: [{ kind: 'invoice' }] }] }, 'links', 'unknown'],
    [{ version: undefined }, 'version', 'required'],
  ])('refuses %j', async (over, field, reason) => {
    await choose({ energyEvidence: true });
    expect(await reasonOf(await save({ version: 0, parts: [], ...over }))).toEqual([
      422,
      field,
      reason,
    ]);
  });

  it('is for administrators only, on a project that exists', async () => {
    await choose({ energyEvidence: true });
    for (const [cookie, status] of [
      [supervisor, 403],
      [employee, 403],
      [undefined, 401],
    ] as const) {
      const as = cookie === undefined ? {} : { cookie };
      expect((await call(PATH, as)).status).toBe(status);
      const body = { version: 0, parts: [] };
      expect((await call(PATH, { ...as, method: 'PUT', body })).status).toBe(status);
      expect((await call(PATH, { ...as, method: 'DELETE' })).status).toBe(status);
    }
    const none = PATH.replace(PROJECT, '00000000-0000-4000-8000-000000000000');
    expect((await call(none, { cookie: admin })).status).toBe(404);
  });

  it('shows the supervisors of a site what is still missing, without quotations', async () => {
    const path = (site: string) => `/api/v1/worksites/${site}/energy-evidence`;
    const site = async (cookie = supervisor) =>
      json<{ parts: unknown }>(await call(path(HARBOUR), { cookie }));
    expect((await site()).parts).toBeNull();
    await choose({ energyEvidence: true });
    expect((await site()).parts).toBeNull();
    const [work, delivered] = await Promise.all([workOrder(HARBOUR), delivery()]);
    const links = [
      { kind: 'delivery', recordId: delivered, line: 1 },
      { kind: 'photo', recordId: work.photo, line: 0 },
    ];
    const insulation = { part: 'insulation', product: 'Mineral wool', thicknessMm: 160, links };
    await save({ version: 0, parts: [insulation, { part: 'glazing' }] });
    const glazing = {
      part: 'glazing',
      product: null,
      thicknessMm: null,
      deliveries: 0,
      materials: 0,
      photos: 0,
    };
    const shown = { ...glazing, part: 'insulation', product: 'Mineral wool', thicknessMm: 160 };
    expect((await site()).parts).toEqual([{ ...shown, deliveries: 1, photos: 1 }, glazing]);
    // A photo that is gone shows nothing any more.
    await env.DB.prepare('DELETE FROM work_order_photos WHERE id = ?').bind(work.photo).run();
    expect((await site(admin)).parts).toEqual([{ ...shown, deliveries: 1 }, glazing]);
    expect((await call(path(HARBOUR), { cookie: employee })).status).toBe(403);
    expect((await call(path(HARBOUR))).status).toBe(401);
    await env.DB.prepare("DELETE FROM assignments WHERE site_role = 'supervisor'").run();
    expect((await call(path(HARBOUR), { cookie: supervisor })).status).toBe(404);
  });

  it('is removed with its parts, also while switched off', async () => {
    await choose({ energyEvidence: true });
    await save({ version: 0, parts: [{ part: 'lighting' }] });
    await choose({ energyEvidence: false });
    const remove = () => call(PATH, { method: 'DELETE', cookie: admin });
    expect((await remove()).status).toBe(200);
    expect((await remove()).status).toBe(404);
  });

  it('asks for a photo of the insulation on the phone only when both choices are on', async () => {
    const sites = async () =>
      (
        await json<{ energyPhotoSites: string[] }>(
          await call('/api/v1/me/day', { cookie: employee }),
        )
      ).energyPhotoSites;
    await choose({ energyEvidence: true, workerEnergyPhoto: true });
    expect(await sites()).toEqual([]);
    await save({ version: 0, parts: [{ part: 'insulation' }] });
    expect(await sites()).toEqual([HARBOUR]);
    await choose({ workerEnergyPhoto: false });
    expect(await sites()).toEqual([]);
    await choose({ workerEnergyPhoto: true, energyEvidence: false });
    expect(await sites()).toEqual([]);
  });

  it('goes with its archived project', async () => {
    await choose({ energyEvidence: true });
    for (const project of [PROJECT, OTHER]) {
      const body = { version: 0, parts: [{ part: 'heating' }] };
      expect((await save(body, PATH.replace(PROJECT, project))).status).toBe(200);
    }
    await env.DB.prepare("UPDATE projects SET updated_at = '2020-01-01T00:00:00Z'").run();
    await env.DB.batch([
      env.DB.prepare('DELETE FROM assignments WHERE worksite_id = ?').bind(DEPOT),
      env.DB.prepare('DELETE FROM worksites WHERE id = ?').bind(DEPOT),
    ]);
    await new D1RetentionStore(env.DB).deleteEndedRecords(
      '2021-01-01',
      '2021-01-01T00:00:00Z',
      100,
    );
    const left = await env.DB.prepare('SELECT project_id FROM project_energy_files').all();
    expect(left.results).toEqual([{ project_id: PROJECT }]);
    const projects = await env.DB.prepare('SELECT id FROM projects').all();
    expect(projects.results).toEqual([{ id: PROJECT }]);
  });
});
