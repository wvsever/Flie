import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { D1RetentionStore } from '../../src/worker/adapters/d1-retention-store';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC37, ADR 0111: the register of equipment inspections, a company choice that is off by default.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const PATH = '/api/v1/equipment-inspections';
const today = localDateIn(new Date(), 'Europe/Brussels');

const crane = (over: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  kind: 'lifting',
  equipment: ' Tower  crane 2 ',
  identifier: 'SYNTH-TC-2',
  worksiteId: HARBOUR,
  inspectedOn: addDays(today, -10),
  inspectedBy: 'Example Inspections (demo)',
  result: 'remarks',
  reference: 'SYNTH-EI-1',
  nextOn: addDays(today, 80),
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
const post = (body: unknown, cookie = admin) => call(PATH, { method: 'POST', cookie, body });
const list = async () =>
  json<{ enabled: boolean; inspections: Record<string, unknown>[] }>(
    await call(PATH, { cookie: admin }),
  );
const reasonOf = async (response: Response): Promise<unknown[]> => {
  const problem = await json<{ field?: string; reason?: string }>(response);
  return [response.status, problem.field, problem.reason];
};
async function choose(equipmentRegister: boolean): Promise<void> {
  const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
  const saved = await call('/api/v1/company-choices', {
    method: 'PUT',
    cookie: admin,
    body: { ...current, equipmentRegister },
  });
  expect(saved.status).toBe(200);
}

describe('register of equipment inspections', () => {
  it('is off until an administrator switches it on, and hides but keeps what is there', async () => {
    expect(await list()).toEqual({ enabled: false, inspections: [] });
    expect(await reasonOf(await post(crane()))).toEqual([409, undefined, 'switched-off']);
    await choose(true);
    expect((await post(crane())).status).toBe(201);
    await choose(false);
    expect(await list()).toEqual({ enabled: false, inspections: [] });
    await choose(true);
    expect((await list()).inspections).toHaveLength(1);
  });

  it('shows a supervisor of a site the latest report per piece of equipment', async () => {
    const path = `/api/v1/worksites/${HARBOUR}/equipment-inspections`;
    const read = async () =>
      json<{ enabled: boolean; inspections: Record<string, unknown>[] }>(
        await call(path, { cookie: supervisor }),
      );
    expect(await read()).toEqual({ enabled: false, inspections: [] });
    await choose(true);
    const latest = crane({ inspectedOn: addDays(today, -2), result: 'out-of-use' });
    await post(crane());
    await post(latest);
    // Its latest inspection was somewhere else, so it is not here any more.
    await post(crane({ equipment: 'Hoist', identifier: null }));
    await post(
      crane({ equipment: 'hoist', identifier: null, worksiteId: null, inspectedOn: today }),
    );
    expect(await read()).toEqual({
      enabled: true,
      inspections: [
        {
          id: latest.id,
          kind: 'lifting',
          equipment: 'Tower crane 2',
          identifier: 'SYNTH-TC-2',
          inspectedOn: latest.inspectedOn,
          result: 'out-of-use',
          nextOn: latest.nextOn,
        },
      ],
    });
    expect((await call(path, { cookie: employee })).status).toBe(403);
    expect((await call(path)).status).toBe(401);
    await env.DB.prepare("DELETE FROM assignments WHERE site_role = 'supervisor'").run();
    expect((await call(path, { cookie: supervisor })).status).toBe(404);
    expect((await call(path, { cookie: admin })).status).toBe(200);
  });

  it('takes a report along to the site where the tool is now', async () => {
    await choose(true);
    const sites = await json<{ worksites: { id: string }[] }>(
      await call('/api/v1/worksites', { cookie: admin }),
    );
    const other = sites.worksites.find(({ id }) => id !== HARBOUR)?.id ?? '';
    expect((await post(crane({ worksiteId: other, result: 'out-of-use' }))).status).toBe(201);
    const read = async () =>
      (
        await json<{ inspections: { equipment: string; result: string }[] }>(
          await call(`/api/v1/worksites/${HARBOUR}/equipment-inspections`, { cookie: supervisor }),
        )
      ).inspections.map(({ equipment, result }) => [equipment, result]);
    expect(await read()).toEqual([]);
    const added = await call('/api/v1/tools', {
      method: 'POST',
      cookie: admin,
      body: {
        id: crypto.randomUUID(),
        kind: 'machine',
        name: 'Tower crane 2',
        identifier: 'SYNTH-TC-2',
        ownership: 'own',
        worksiteId: HARBOUR,
        placedOn: today,
        conformity: 'unknown',
      },
    });
    expect(added.status).toBe(201);
    expect(await read()).toEqual([['Tower crane 2', 'out-of-use']]);
  });

  it('records, replays a repeat, removes, and audits without the text', async () => {
    await choose(true);
    const one = crane();
    expect((await post(one)).status).toBe(201);
    expect((await post(one)).status).toBe(200);
    expect(await reasonOf(await post({ ...one, result: 'clear' }))).toEqual([
      409,
      undefined,
      'mutation-reused',
    ]);
    const { inspections } = await list();
    expect(inspections).toMatchObject([{ ...one, equipment: 'Tower crane 2' }]);
    const remove = () => call(`${PATH}/${one.id}`, { method: 'DELETE', cookie: admin });
    expect((await remove()).status).toBe(200);
    expect((await remove()).status).toBe(404);
    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'equipment-inspection' ORDER BY rowid",
    ).all<{ action: string; metadata: string }>();
    const what = { kind: 'lifting', inspectedOn: one.inspectedOn, result: 'remarks' };
    expect(audit.results.map((r) => [r.action, JSON.parse(r.metadata) as unknown])).toEqual([
      ['equipment-inspection.added', what],
      ['equipment-inspection.removed', what],
    ]);
  });

  it.each([
    [{ id: 'x' }, 'id', 'uuid'],
    [{ kind: 'boat' }, 'kind', 'unknown'],
    [{ equipment: ' ' }, 'equipment', 'required'],
    [{ equipment: 'x'.repeat(81) }, 'equipment', 'length'],
    [{ worksiteId: '00000000-0000-4000-8000-000000000000' }, 'worksiteId', 'unknown'],
    [{ inspectedOn: addDays(today, 1) }, 'inspectedOn', 'not-after-today'],
    [{ inspectedBy: null }, 'inspectedBy', 'required'],
    [{ result: 'approved' }, 'result', 'unknown'],
    [{ nextOn: addDays(today, -10) }, 'nextOn', 'order'],
  ])('refuses %j', async (over, field, reason) => {
    await choose(true);
    expect(await reasonOf(await post(crane(over)))).toEqual([422, field, reason]);
  });

  it('is for administrators only', async () => {
    await choose(true);
    const one = crane();
    await post(one);
    for (const [cookie, status] of [
      [supervisor, 403],
      [employee, 403],
      [undefined, 401],
    ] as const) {
      const as = cookie === undefined ? {} : { cookie };
      expect((await call(PATH, as)).status).toBe(status);
      expect((await call(PATH, { ...as, method: 'POST', body: crane() })).status).toBe(status);
      expect((await call(`${PATH}/${one.id}`, { ...as, method: 'DELETE' })).status).toBe(status);
    }
  });

  it('shows this site’s inspections in its dossier only while the register is on', async () => {
    const dossier = async (inspector: string) =>
      (
        await json<{ equipment: { equipment: string }[] | null }>(
          await call(`/api/v1/worksites/${HARBOUR}/inspection-dossiers`, {
            method: 'POST',
            cookie: admin,
            body: { inspector, from: addDays(today, -6), to: today },
          }),
        )
      ).equipment;
    expect(await dossier('social')).toBeNull();
    await choose(true);
    await post(crane());
    await post(crane({ id: crypto.randomUUID(), equipment: 'Forklift', worksiteId: null }));
    for (const inspector of ['social', 'well-being'])
      expect((await dossier(inspector))?.map((line) => line.equipment)).toEqual(['Tower crane 2']);
  });

  it('goes with ended records by its next day, also while switched off', async () => {
    await choose(true);
    for (const nextOn of ['2015-04-05', null])
      expect((await post(crane({ inspectedOn: '2015-01-05', nextOn }))).status).toBe(201);
    const kept = crane({ inspectedOn: '2015-01-05', nextOn: addDays(today, 30) });
    await post(kept);
    await choose(false);
    await new D1RetentionStore(env.DB).deleteEndedRecords(
      '2020-01-01',
      '2020-01-01T00:00:00Z',
      100,
    );
    const rows = await env.DB.prepare('SELECT id FROM equipment_inspections').all<{ id: string }>();
    expect(rows.results.map((row) => row.id)).toEqual([kept.id]);
  });
});
