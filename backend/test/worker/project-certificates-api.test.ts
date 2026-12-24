import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC40, ADR 0079: which certificates others issued for a project, by reference. Administrators
// only; a kind without a line is not recorded, never "missing" by law.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const PATH = `/api/v1/projects/${PROJECT}/certificates`;

const line = (overrides: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  kind: 'electrical-inspection',
  label: null,
  state: 'present',
  reference: 'SYNTH-EL-1',
  issuer: 'Inspection body (demo)',
  issuedOn: '2026-05-04',
  endsOn: null,
  ...overrides,
});

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const post = (body: unknown, cookie = admin, path = PATH) =>
  call(path, { method: 'POST', cookie, body });
const list = async () =>
  (await json<{ certificates: unknown[] }>(await call(PATH, { cookie: admin }))).certificates;

describe('project certificates', () => {
  it('records references, warranties by name and what does not apply', async () => {
    const present = line();
    const none = line({
      kind: 'asbestos',
      state: 'not-applicable',
      reference: null,
      issuer: null,
      issuedOn: null,
    });
    const roof = line({ kind: 'warranty', label: ' Roof  covering ', issuedOn: null });
    const lift = line({ kind: 'warranty', label: 'Lift' });
    for (const body of [present, none, roof, lift]) expect((await post(body)).status).toBe(201);
    expect(await list()).toEqual([
      { ...none, projectId: PROJECT },
      { ...present, projectId: PROJECT },
      { ...lift, projectId: PROJECT },
      { ...roof, projectId: PROJECT, label: 'Roof covering' },
    ]);

    expect((await post(present)).status).toBe(200);
    const reused = await post({ ...present, reference: 'SYNTH-EL-2' });
    expect(reused.status).toBe(409);
    expect(await json(reused)).toMatchObject({ reason: 'mutation-reused' });
    const taken = await post(line());
    expect(taken.status).toBe(409);
    expect(await json(taken)).toMatchObject({ reason: 'kind-taken' });

    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'project.certificate-added'",
    ).all<{ metadata: string }>();
    expect(audit.results).toHaveLength(4);
    for (const { metadata } of audit.results)
      expect(Object.keys(JSON.parse(metadata) as object)).toEqual([
        'certificateId',
        'kind',
        'state',
      ]);
  });

  it('explains the electrical check for an active site in Belgium, once switched on', async () => {
    const shown = async () =>
      (await json<{ electricalCheck: unknown }>(await call(PATH, { cookie: admin })))
        .electricalCheck;
    const site = (country: string, state = 'active') =>
      env.DB.batch([
        env.DB.prepare('UPDATE worksites SET project_id = NULL'),
        env.DB.prepare(
          `UPDATE worksites SET project_id = ?, country = ?, region = NULL, state = ?
           WHERE id = (SELECT MIN(id) FROM worksites)`,
        ).bind(PROJECT, country, state),
      ]);
    await site('BE');
    expect(await shown()).toBe(false);
    const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
    const saved = await call('/api/v1/company-choices', {
      method: 'PUT',
      cookie: admin,
      body: { ...current, federalElectricalCheck: true },
    });
    expect(saved.status).toBe(200);
    expect(
      (await json<{ changes: { regionalRules: unknown } }>(saved)).changes.regionalRules,
    ).not.toBeNull();
    expect(await shown()).toBe(true);
    await site('NL');
    expect(await shown()).toBe(false);
    await site('BE', 'archived');
    expect(await shown()).toBe(false);
  });

  it('names the regions of the active sites once the company wants the gas lines', async () => {
    const regions = async () =>
      (await json<{ gasRegions: unknown }>(await call(PATH, { cookie: admin }))).gasRegions;
    const sites = await env.DB.prepare('SELECT id FROM worksites LIMIT 3').all<{ id: string }>();
    const [one, two, three] = sites.results.map((row) => row.id);
    const place = (id: string | undefined, region: string | null, state = 'active') =>
      env.DB.prepare('UPDATE worksites SET project_id = ?, region = ?, state = ? WHERE id = ?')
        .bind(PROJECT, region, state, id)
        .run();
    await env.DB.prepare('UPDATE worksites SET region = NULL').run();
    await place(one, 'wallonia');
    await place(two, 'flanders');
    await place(three, 'brussels', 'archived');
    expect(await regions()).toEqual([]);

    const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
    const saved = await call('/api/v1/company-choices', {
      method: 'PUT',
      cookie: admin,
      body: { ...current, regionalGasProof: true },
    });
    expect(saved.status).toBe(200);
    const { changes } = await json<{ changes: { regionalRules: unknown } }>(saved);
    expect(changes.regionalRules).not.toBeNull();
    expect(await regions()).toEqual(['flanders', 'wallonia']);
    // The energy papers have a choice of their own, for the same regions.
    const energy = async () =>
      (await json<{ energyRegions: unknown }>(await call(PATH, { cookie: admin }))).energyRegions;
    expect(await energy()).toEqual([]);
    const next = await json(await call('/api/v1/company-choices', { cookie: admin }));
    await call('/api/v1/company-choices', {
      method: 'PUT',
      cookie: admin,
      body: { ...next, regionalGasProof: false, regionalEnergyPapers: true },
    });
    expect([await regions(), await energy()]).toEqual([[], ['flanders', 'wallonia']]);
    const last = await json(await call('/api/v1/company-choices', { cookie: admin }));
    await call('/api/v1/company-choices', {
      method: 'PUT',
      cookie: admin,
      body: { ...last, regionalGasProof: true },
    });
    await place(two, 'wallonia');
    expect(await regions()).toEqual(['wallonia']);
    await place(one, null);
    await place(two, null);
    expect(await regions()).toEqual([]);
  });

  it('refuses unknown kinds, a missing or extra name, and details of what does not apply', async () => {
    const problem = async (body: unknown): Promise<unknown[]> => {
      const response = await post(body);
      expect(response.status).toBe(422);
      const { field, reason } = await json<{ field: string; reason: string }>(response);
      return [field, reason];
    };
    expect(await problem(line({ kind: 'rcd-seal' }))).toEqual(['kind', 'unknown']);
    expect(await problem(line({ state: 'missing' }))).toEqual(['state', 'unknown']);
    expect(await problem(line({ kind: 'warranty' }))).toEqual(['label', 'required']);
    expect(await problem(line({ label: 'Main board' }))).toEqual(['label', 'not-allowed']);
    expect(await problem(line({ state: 'not-applicable' }))).toEqual(['state', 'not-allowed']);
    expect(await problem(line({ reference: 'x'.repeat(61) }))).toEqual(['reference', 'length']);
    expect(await problem(line({ issuedOn: '2026-02-30' }))).toEqual(['issuedOn', 'date']);
    expect(await list()).toEqual([]);
  });

  it('refuses supervisors, workers and visitors, an unknown project, and removes once', async () => {
    const stored = line();
    await post(stored);
    const path = `/api/v1/project-certificates/${stored.id}`;
    for (const who of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(who);
      expect((await call(PATH, { cookie })).status).toBe(403);
      expect((await post(line({ kind: 'airtightness' }), cookie)).status).toBe(403);
      expect((await call(path, { method: 'DELETE', cookie })).status).toBe(403);
    }
    expect((await call(PATH)).status).toBe(401);
    const unknown = `/api/v1/projects/${crypto.randomUUID()}/certificates`;
    expect((await call(unknown, { cookie: admin })).status).toBe(404);
    expect((await post(line(), admin, unknown)).status).toBe(404);
    expect((await call(path, { method: 'DELETE', cookie: admin })).status).toBe(200);
    expect((await call(path, { method: 'DELETE', cookie: admin })).status).toBe(404);
    expect(await list()).toEqual([]);
  });
});
