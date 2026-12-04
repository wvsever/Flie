import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';

// BC21, ADR 0035: low-emission zones the company records, vehicle emission facts, sites in a
// zone and plans kept against a warning. Administrators only. Synthetic zones and sources.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const DEPOT = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03';
const UNKNOWN = '00000000-0000-4000-8000-0000000000ff';

interface Zone {
  id: string;
  name: string;
  state: string;
  version: number;
  rules: { id: string; effectiveFrom: string; criteria: unknown[] }[];
  worksiteIds: string[];
}
interface Rule {
  id: string;
  effectiveFrom: string;
}
interface Kept {
  exception: { id: string; reason: string; ruleId: string };
  replayed: boolean;
}

let admin = '';
let supervisor = '';
let worker = '';

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, worker] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

const CRITERIA = [
  { fuel: 'diesel', categories: ['m1', 'n1'], access: 'minimum', minimumEuro: 'euro-6' },
  { fuel: 'electric', categories: ['m1', 'n1', 'n2', 'n3'], access: 'allowed' },
];

async function zone(name = 'Exampletown (synthetic)'): Promise<Zone> {
  const response = await call('/api/v1/low-emission-zones', {
    method: 'POST',
    cookie: admin,
    body: { name },
  });
  expect(response.status, await response.clone().text()).toBe(201);
  return json<Zone>(response);
}

async function addRule(zoneId: string, overrides: Record<string, unknown> = {}) {
  return call(`/api/v1/low-emission-zones/${zoneId}/rules`, {
    method: 'POST',
    cookie: admin,
    body: {
      effectiveFrom: '2026-01-01',
      sourceTitle: 'Exampletown low-emission zone notice (synthetic)',
      sourceUrl: 'https://exampletown.example.invalid/lez',
      sourceCheckedOn: '2026-11-02',
      criteria: CRITERIA,
      ...overrides,
    },
  });
}

async function rule(zoneId: string, overrides: Record<string, unknown> = {}): Promise<Rule> {
  const response = await addRule(zoneId, overrides);
  expect(response.status, await response.clone().text()).toBe(201);
  return json<Rule>(response);
}

async function setZone(siteId: string, zoneId: string | null, cookie = admin) {
  return call(`/api/v1/worksites/${siteId}/low-emission-zone`, {
    method: 'PUT',
    cookie,
    body: { zoneId },
  });
}

async function van(): Promise<string> {
  const response = await call('/api/v1/vehicles', {
    method: 'POST',
    cookie: admin,
    body: {
      label: 'Old van (demo)',
      unit: 'km',
      fuel: 'diesel',
      category: 'n1',
      euroStandard: 'euro-4',
    },
  });
  expect(response.status).toBe(201);
  return (await json<{ id: string }>(response)).id;
}

async function keep(body: Record<string, unknown>, cookie = admin) {
  return call('/api/v1/low-emission-exceptions', { method: 'POST', cookie, body });
}

const reason = async (response: Response): Promise<string | undefined> =>
  (await json<{ reason?: string }>(response)).reason;

async function zones(): Promise<Zone[]> {
  const response = await call('/api/v1/low-emission-zones', { cookie: admin });
  expect(response.status).toBe(200);
  return (await json<{ zones: Zone[] }>(response)).zones;
}

describe('zones and their rule versions', () => {
  it('records a zone, versions of its criteria and the sites in it', async () => {
    const created = await zone();
    const first = await rule(created.id);
    const second = await rule(created.id, { effectiveFrom: '2028-01-01' });
    expect((await setZone(HARBOUR, created.id)).status).toBe(200);

    const [listed] = await zones();
    expect(listed).toMatchObject({ id: created.id, worksiteIds: [HARBOUR] });
    expect(listed?.rules.map((r) => r.id)).toEqual([first.id, second.id]);
    expect(listed?.rules[0]?.criteria).toEqual([
      { fuel: 'diesel', categories: ['m1', 'n1'], access: 'minimum', minimumEuro: 'euro-6' },
      {
        fuel: 'electric',
        categories: ['m1', 'n1', 'n2', 'n3'],
        access: 'allowed',
        minimumEuro: null,
      },
    ]);
    // Who recorded a version is in the audit trail, not in the list.
    expect(listed?.rules[0]).not.toHaveProperty('recordedBy');
  });

  it('refuses a version without an https source, read in the future, or with overlapping criteria', async () => {
    const created = await zone();
    expect(await reason(await addRule(created.id, { sourceUrl: 'http://x.example.invalid' }))).toBe(
      'https',
    );
    expect(await reason(await addRule(created.id, { sourceCheckedOn: '2999-01-01' }))).toBe(
      'in-the-future',
    );
    const overlapping = await addRule(created.id, {
      criteria: [
        { fuel: 'diesel', categories: ['n1'], access: 'banned' },
        { fuel: 'diesel', categories: ['n1'], access: 'allowed' },
      ],
    });
    expect(overlapping.status).toBe(422);
    expect(await reason(overlapping)).toBe('overlapping-criteria');
    expect((await addRule(UNKNOWN)).status).toBe(404);
  });

  it('archives a zone only once no active site lies in it', async () => {
    const created = await zone();
    await setZone(HARBOUR, created.id);
    const refused = await call(`/api/v1/low-emission-zones/${created.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { state: 'archived', version: created.version },
    });
    expect(refused.status).toBe(409);
    expect(await reason(refused)).toBe('zone-in-use');

    expect((await setZone(HARBOUR, null)).status).toBe(200);
    const archived = await call(`/api/v1/low-emission-zones/${created.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { state: 'archived', version: created.version },
    });
    expect(archived.status).toBe(200);
    expect(await reason(await setZone(YARD, created.id))).toBe('zone-archived');
    expect(await reason(await addRule(created.id))).toBe('zone-archived');
  });

  it('lets a site in an archived state keep its zone without blocking the archive', async () => {
    const created = await zone();
    await setZone(DEPOT, created.id);
    const archived = await call(`/api/v1/low-emission-zones/${created.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { state: 'archived', version: created.version },
    });
    expect(archived.status).toBe(200);
  });

  it('refuses an unknown site or zone', async () => {
    expect((await setZone(UNKNOWN, null)).status).toBe(404);
    expect(await reason(await setZone(HARBOUR, UNKNOWN))).toBe('unknown');
  });
});

describe('vehicle emission facts', () => {
  it('are recorded, changed with the version and cleared with null', async () => {
    const id = await van();
    const list = await call('/api/v1/vehicles', { cookie: admin });
    const [vehicle] = (
      await json<{
        vehicles: {
          id: string;
          fuel: string;
          category: string;
          euroStandard: string;
          version: number;
        }[];
      }>(list)
    ).vehicles.filter((v) => v.id === id);
    expect(vehicle).toMatchObject({ fuel: 'diesel', category: 'n1', euroStandard: 'euro-4' });

    const changed = await call(`/api/v1/vehicles/${id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { euroStandard: 'euro-6d', fuel: null, version: vehicle?.version },
    });
    expect(changed.status).toBe(200);
    expect(await json(changed)).toMatchObject({
      fuel: null,
      category: 'n1',
      euroStandard: 'euro-6d',
    });
    const unknown = await call(`/api/v1/vehicles/${id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { category: 'bus', version: 2 },
    });
    expect(unknown.status).toBe(422);
    expect(await json(unknown)).toMatchObject({ field: 'category', reason: 'unknown-value' });
  });
});

describe('keeping a plan against a warning', () => {
  async function setup() {
    const created = await zone();
    const current = await rule(created.id);
    await setZone(HARBOUR, created.id);
    const vehicleId = await van();
    const body = {
      id: crypto.randomUUID(),
      vehicleId,
      worksiteId: HARBOUR,
      date: '2026-12-08',
      ruleId: current.id,
      reason: 'Day permit DP-0001 (synthetic)',
    };
    return { created, current, vehicleId, body };
  }

  it('is kept once with its reason; a replay answers 200, a reused id 409', async () => {
    const { body } = await setup();
    const first = await keep(body);
    expect(first.status).toBe(201);
    expect((await json<Kept>(first)).exception.reason).toBe(body.reason);

    const replay = await keep(body);
    expect(replay.status).toBe(200);
    expect((await json<Kept>(replay)).replayed).toBe(true);

    const reused = await keep({ ...body, reason: 'Something else entirely' });
    expect(reused.status).toBe(409);
    expect(await reason(reused)).toBe('mutation-reused');

    const list = await call('/api/v1/low-emission-exceptions?from=2026-12-07&to=2026-12-13', {
      cookie: admin,
    });
    const { exceptions } = await json<{ exceptions: { id: string }[] }>(list);
    expect(exceptions.map((e) => e.id)).toEqual([body.id]);

    // The audit trail names the records, never the reason.
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'low-emission-exception.recorded'",
    ).all<{ metadata: string }>();
    expect(audit.results).toHaveLength(1);
    expect(audit.results[0]?.metadata).not.toContain('DP-0001');
  });

  it('answers only the version in force: a newer version warns again', async () => {
    const { created, body } = await setup();
    await rule(created.id, { effectiveFrom: '2026-12-01' });
    const stale = await keep(body);
    expect(stale.status).toBe(409);
    expect(await reason(stale)).toBe('stale-rule');
    // Before the newer version applies, the first one is still in force.
    expect((await keep({ ...body, id: crypto.randomUUID(), date: '2026-11-30' })).status).toBe(201);
  });

  it('is refused for a site outside the version zone, and for unknown records', async () => {
    const { body } = await setup();
    const outside = await keep({ ...body, worksiteId: YARD });
    expect(outside.status).toBe(409);
    expect(await reason(outside)).toBe('site-not-in-zone');
    expect(await reason(await keep({ ...body, vehicleId: UNKNOWN }))).toBe('unknown');
    expect(await reason(await keep({ ...body, ruleId: UNKNOWN }))).toBe('unknown');
    expect(await reason(await keep({ ...body, reason: 'no' }))).toBe('length');
  });

  it('limits the list period', async () => {
    const response = await call('/api/v1/low-emission-exceptions?from=2026-01-01&to=2027-06-01', {
      cookie: admin,
    });
    expect(response.status).toBe(422);
    expect(await reason(response)).toBe('too-long');
  });
});

describe('who may use it', () => {
  it('refuses supervisors and workers on every route', async () => {
    const created = await zone();
    const current = await rule(created.id);
    const vehicleId = await van();
    for (const cookie of [supervisor, worker]) {
      const responses = await Promise.all([
        call('/api/v1/low-emission-zones', { cookie }),
        call('/api/v1/low-emission-zones', { method: 'POST', cookie, body: { name: 'X zone' } }),
        call(`/api/v1/low-emission-zones/${created.id}`, {
          method: 'PATCH',
          cookie,
          body: { name: 'Renamed', version: 1 },
        }),
        addRule(created.id).then(() =>
          call(`/api/v1/low-emission-zones/${created.id}/rules`, {
            method: 'POST',
            cookie,
            body: {},
          }),
        ),
        setZone(HARBOUR, created.id, cookie),
        call('/api/v1/low-emission-exceptions?from=2026-12-01&to=2026-12-07', { cookie }),
        keep(
          {
            id: crypto.randomUUID(),
            vehicleId,
            worksiteId: HARBOUR,
            date: '2026-12-08',
            ruleId: current.id,
            reason: 'Not mine to keep',
          },
          cookie,
        ),
      ]);
      expect(responses.map((r) => r.status)).toEqual([403, 403, 403, 403, 403, 403, 403]);
    }
    expect((await call('/api/v1/low-emission-zones')).status).toBe(401);
  });
});

describe('retention', () => {
  it('deletes kept plans dated before the ended-record cutoff, then lets their site and vehicle go', async () => {
    const created = await zone();
    const current = await rule(created.id);
    const vehicleId = await van();
    await setZone(DEPOT, created.id);
    const kept = await keep({
      id: crypto.randomUUID(),
      vehicleId,
      worksiteId: DEPOT,
      date: '2026-01-06',
      ruleId: current.id,
      reason: 'An old kept plan (synthetic)',
    });
    expect(kept.status).toBe(201);
    // The depot is archived in the seed; age it and the vehicle past the cutoff.
    await env.DB.batch([
      env.DB.prepare("UPDATE worksites SET updated_at = '2020-01-01T00:00:00Z' WHERE id = ?").bind(
        DEPOT,
      ),
      env.DB.prepare(
        "UPDATE vehicles SET state = 'archived', updated_at = '2020-01-01T00:00:00Z' WHERE id = ?",
      ).bind(vehicleId),
      env.DB.prepare("UPDATE low_emission_exceptions SET day = '2020-01-06' WHERE id IS NOT NULL"),
    ]);
    const { D1RetentionStore } = await import('../../src/worker/adapters/d1-retention-store');
    const store = new D1RetentionStore(env.DB);
    // After the seed's ended crew assignment to the depot (31 March 2026), so nothing else keeps it.
    await store.deleteEndedRecords('2026-06-01', '2026-06-01T00:00:00Z', 100);
    const left = await env.DB.prepare(
      `SELECT (SELECT count(*) FROM low_emission_exceptions) AS exceptions,
              (SELECT count(*) FROM worksites WHERE id = ?1) AS sites,
              (SELECT count(*) FROM vehicles WHERE id = ?2) AS vehicles`,
    )
      .bind(DEPOT, vehicleId)
      .first<{ exceptions: number; sites: number; vehicles: number }>();
    expect(left).toEqual({ exceptions: 0, sites: 0, vehicles: 0 });
  });
});
