import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { D1RetentionStore } from '../../src/worker/adapters/d1-retention-store';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC57, ADR 0116: boilers and cooling in service, a company choice that is off by default.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const PATH = '/api/v1/maintained-appliances';
const VISITS = '/api/v1/appliance-visits';
const today = localDateIn(new Date(), 'Europe/Brussels');

type Fields = Record<string, unknown>;
const boiler = (over: Fields = {}) => ({
  id: crypto.randomUUID(),
  worksiteId: HARBOUR,
  kind: 'boiler',
  label: 'Gas boiler (demo)',
  identifier: 'SYNTH-B-1',
  buildYear: 2020,
  fuel: 'gas',
  powerWatts: 24_000,
  ...over,
});
const cooler = (over: Fields = {}) => ({
  id: crypto.randomUUID(),
  worksiteId: HARBOUR,
  kind: 'air-conditioner',
  label: 'Office cooling (demo)',
  refrigerant: 'R-32',
  gasGroup: 'hfc',
  chargeGrams: 1200,
  ...over,
});
const service = (over: Fields = {}) => ({
  id: crypto.randomUUID(),
  doneOn: addDays(today, -40),
  kind: 'full-service',
  workerId: ROBIN,
  workerNumber: 'SYNTH-T-1',
  reference: 'SYNTH-C-1',
  ...over,
});
const topUp = (over: Fields = {}) => ({
  id: crypto.randomUUID(),
  doneOn: today,
  kind: 'refrigerant-added',
  refrigerant: 'R-32',
  quantityGrams: 300,
  gasOrigin: 'reclaimed',
  gasSource: 'Example Gas, Exampletown, SYNTH-G-1',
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
const post = (path: string, body: Fields, cookie = admin) =>
  call(path, { method: 'POST', cookie, body });
const put = (path: string, body: Fields) => call(path, { method: 'PUT', cookie: admin, body });
const remove = (path: string) => call(path, { method: 'DELETE', cookie: admin });
const list = async () =>
  json<{ enabled: boolean; appliances: (Fields & { visits: Fields[] })[] }>(
    await call(PATH, { cookie: admin }),
  );
const reasonOf = async (response: Response): Promise<unknown[]> => {
  const problem = await json<{ field?: string; reason?: string }>(response);
  return [response.status, problem.field, problem.reason];
};
async function choose(maintenanceRegister: boolean): Promise<void> {
  const current = await json<Fields>(await call('/api/v1/company-choices', { cookie: admin }));
  expect((await put('/api/v1/company-choices', { ...current, maintenanceRegister })).status).toBe(
    200,
  );
}
async function add(fields: Fields = boiler()): Promise<string> {
  const response = await post(PATH, fields);
  expect(response.status, await response.clone().text()).toBe(201);
  return String(fields['id']);
}
async function visit(applianceId: string, fields: Fields = service()): Promise<string> {
  const response = await post(`${PATH}/${applianceId}/visits`, fields);
  expect(response.status, await response.clone().text()).toBe(201);
  return String(fields['id']);
}

describe('appliances in service', () => {
  it('is off until an administrator switches it on, and hides but keeps what is there', async () => {
    expect(await list()).toEqual({ enabled: false, appliances: [] });
    expect(await reasonOf(await post(PATH, boiler()))).toEqual([409, undefined, 'switched-off']);
    await choose(true);
    const id = await add();
    const done = await visit(id);
    await choose(false);
    expect(await list()).toEqual({ enabled: false, appliances: [] });
    for (const refused of [
      post(`${PATH}/${id}/visits`, service()),
      put(`${PATH}/${id}`, { ...boiler(), version: 1 }),
      put(`${VISITS}/${done}/report`, { reportedOn: today }),
    ])
      expect(await reasonOf(await refused)).toEqual([409, undefined, 'switched-off']);
    await choose(true);
    expect((await list()).appliances[0]?.visits).toHaveLength(1);
    await choose(false);
    // What was recorded by mistake can still go.
    expect((await remove(`${PATH}/${id}`)).status).toBe(200);
  });

  it('records, replays a repeat, changes against the version, and audits without the text', async () => {
    await choose(true);
    const one = boiler();
    const id = await add(one);
    expect((await post(PATH, one)).status).toBe(200);
    expect(await reasonOf(await post(PATH, { ...one, powerWatts: 30_000 }))).toEqual([
      409,
      undefined,
      'mutation-reused',
    ]);
    const changed = { ...one, powerWatts: 30_000 };
    expect((await put(`${PATH}/${id}`, { ...changed, version: 1 })).status).toBe(200);
    expect(await reasonOf(await put(`${PATH}/${id}`, { ...one, version: 1 }))).toEqual([
      409,
      undefined,
      'stale-version',
    ]);
    const act = service();
    await visit(id, act);
    expect((await post(`${PATH}/${id}/visits`, act)).status).toBe(200);
    expect(await reasonOf(await put(`${PATH}/${id}`, { ...cooler(), id, version: 2 }))).toEqual([
      422,
      'kind',
      'has-visits',
    ]);
    const { appliances } = await list();
    expect(appliances).toMatchObject([
      {
        ...changed,
        version: 2,
        refrigerant: null,
        visits: [{ ...act, workerName: 'Robin Worker (demo)', reportedOn: null }],
      },
    ]);
    expect((await remove(`${VISITS}/${act.id}`)).status).toBe(200);
    expect((await remove(`${VISITS}/${act.id}`)).status).toBe(404);
    expect((await remove(`${PATH}/${id}`)).status).toBe(200);
    expect((await remove(`${PATH}/${id}`)).status).toBe(404);
    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'maintained-appliance' ORDER BY rowid",
    ).all<{ action: string; metadata: string }>();
    expect(audit.results).toHaveLength(5);
    expect(JSON.stringify(audit.results)).not.toMatch(/SYNTH|demo|Robin/);
  });

  it('notes the day the company reported a boiler visit, and takes it back', async () => {
    await choose(true);
    const id = await add();
    const done = await visit(id);
    const report = (reportedOn: unknown) => put(`${VISITS}/${done}/report`, { reportedOn });
    expect(await reasonOf(await report(addDays(today, 1)))).toEqual([
      422,
      'reportedOn',
      'not-after-today',
    ]);
    expect(await reasonOf(await report(addDays(today, -41)))).toEqual([422, 'reportedOn', 'order']);
    for (const day of [today, null]) {
      expect((await report(day)).status).toBe(200);
      expect((await list()).appliances[0]?.visits[0]?.['reportedOn']).toBe(day);
    }
    const partial = await visit(id, service({ kind: 'partial-service' }));
    expect(await reasonOf(await put(`${VISITS}/${partial}/report`, { reportedOn: today }))).toEqual(
      [422, 'reportedOn', 'not-allowed'],
    );
  });

  it('keeps where the proof is that a heat pump was on the market before', async () => {
    await choose(true);
    const facts = cooler({ kind: 'heat-pump' });
    const id = await add(facts);
    expect((await list()).appliances[0]?.['marketProof']).toBeNull();
    const marketProof = 'Supplier letter SYNTH-9, folder 3';
    expect((await put(`${PATH}/${id}`, { ...facts, marketProof, version: 1 })).status).toBe(200);
    expect((await list()).appliances[0]).toMatchObject({ marketProof, version: 2 });
    expect(
      await reasonOf(
        await put(`${PATH}/${id}`, { ...facts, marketProof: 'x'.repeat(121), version: 2 }),
      ),
    ).toEqual([422, 'marketProof', 'length']);
  });

  it('keeps a refrigerant top-up with an unknown reason as unknown', async () => {
    await choose(true);
    const id = await add(cooler());
    await visit(id, topUp());
    expect((await list()).appliances[0]).toMatchObject({
      co2eKg: null,
      visits: [{ quantityGrams: 300, reason: null, gasOrigin: 'reclaimed', workerName: null }],
    });
  });

  it.each([
    [{ id: 'x' }, 'id', 'uuid'],
    [{ kind: 'boat' }, 'kind', 'unknown'],
    [{ label: ' ' }, 'label', 'required'],
    [{ worksiteId: '00000000-0000-4000-8000-000000000000' }, 'worksiteId', 'unknown'],
    [{ refrigerant: 'R-32' }, 'refrigerant', 'not-allowed'],
    [{ marketProof: 'SYNTH-INV-9' }, 'marketProof', 'not-allowed'],
    [{ powerWatts: 0 }, 'powerWatts', 'range'],
    [{ endedOn: addDays(today, 1) }, 'endedOn', 'not-after-today'],
  ])('refuses the appliance %j', async (over, field, reason) => {
    await choose(true);
    expect(await reasonOf(await post(PATH, boiler(over)))).toEqual([422, field, reason]);
  });

  it.each([
    [{ doneOn: addDays(today, 1) }, 'doneOn', 'not-after-today'],
    [{ kind: 'leak-check' }, 'kind', 'unknown'],
    [{ quantityGrams: 5 }, 'quantityGrams', 'not-allowed'],
    [{ parts: 'x'.repeat(501) }, 'parts', 'length'],
    [{ workerId: '00000000-0000-4000-8000-000000000000' }, 'workerId', 'unknown'],
  ])('refuses the visit %j', async (over, field, reason) => {
    await choose(true);
    const id = await add();
    expect(await reasonOf(await post(`${PATH}/${id}/visits`, service(over)))).toEqual([
      422,
      field,
      reason,
    ]);
  });

  it('is for administrators only', async () => {
    await choose(true);
    const id = await add();
    const done = await visit(id);
    for (const [cookie, status] of [
      [supervisor, 403],
      [employee, 403],
      [undefined, 401],
    ] as const) {
      const as = cookie === undefined ? {} : { cookie };
      const answers = await Promise.all([
        call(PATH, as),
        call(PATH, { ...as, method: 'POST', body: boiler() }),
        call(`${PATH}/${id}`, { ...as, method: 'PUT', body: { ...boiler(), version: 1 } }),
        call(`${PATH}/${id}`, { ...as, method: 'DELETE' }),
        call(`${PATH}/${id}/visits`, { ...as, method: 'POST', body: service() }),
        call(`${VISITS}/${done}`, { ...as, method: 'DELETE' }),
        call(`${VISITS}/${done}/report`, { ...as, method: 'PUT', body: { reportedOn: today } }),
      ]);
      expect(answers.map((answer) => answer.status)).toEqual(answers.map(() => status));
    }
  });

  it('exports a technician’s visits, and keeps them without the person after erasure', async () => {
    await choose(true);
    const id = await add();
    await visit(id);
    const exported = await json<{ sections: Record<string, Fields[]> }>(
      await call(`/api/v1/privacy/export?workerId=${ROBIN}`, { cookie: admin }),
    );
    expect(exported.sections['applianceVisits']).toMatchObject([
      { applianceId: id, kind: 'full-service', workerNumber: 'SYNTH-T-1' },
    ]);
    // Nothing else holds them: a former worker without a login, sites or plans.
    const former = [
      'DELETE FROM shifts WHERE worker_id = ?1',
      "UPDATE engagements SET starts_on = '2020-01-01', ends_on = '2020-01-01' WHERE worker_id = ?1",
      "UPDATE assignments SET starts_on = '2020-01-01', ends_on = '2020-01-01' WHERE worker_id = ?1",
      'UPDATE workers SET active = 0, user_id = NULL WHERE id = ?1',
    ];
    await env.DB.batch(former.map((sql) => env.DB.prepare(sql).bind(ROBIN)));
    const erased = await post('/api/v1/privacy/erase', {
      workerId: ROBIN,
      confirmName: 'Robin Worker (demo)',
    });
    expect(erased.status, await erased.clone().text()).toBe(200);
    expect((await list()).appliances[0]?.visits).toMatchObject([
      { workerId: null, workerName: null, workerNumber: null, reference: 'SYNTH-C-1' },
    ]);
  });

  it('deletes old visits and ended appliances, never within five years', async () => {
    await choose(true);
    const inService = await add();
    for (const doneOn of ['2012-03-01', '2014-03-01', '2016-03-01'])
      await visit(inService, service({ doneOn }));
    const gone = await add(cooler({ endedOn: '2015-01-01' }));
    await visit(gone, topUp({ doneOn: '2014-06-01' }));
    const recent = await add(cooler({ endedOn: addDays(today, -400) }));
    await visit(recent, topUp({ doneOn: addDays(today, -500) }));
    await choose(false);
    // A cutoff of yesterday: the five years still hold.
    const yesterday = addDays(today, -1);
    await new D1RetentionStore(env.DB).deleteEndedRecords(yesterday, `${yesterday}T00:00:00Z`, 100);
    await choose(true);
    const { appliances } = await list();
    expect(appliances.map((one) => one['id']).sort()).toEqual([inService, recent].sort());
    expect(
      appliances.find((one) => one['id'] === inService)?.visits.map((one) => one['doneOn']),
    ).toEqual(['2016-03-01', '2014-03-01']);
  });

  it('tells the Overview how many appliances there are while the choice is on', async () => {
    const count = async (): Promise<unknown> =>
      (await json<Fields>(await call('/api/v1/office-reminders', { cookie: admin })))[
        'maintainedAppliances'
      ];
    expect(await count()).toBe(0);
    await choose(true);
    await call(PATH, { method: 'POST', cookie: admin, body: boiler() });
    expect(await count()).toBe(1);
    await choose(false);
    expect(await count()).toBe(0);
  });
});
