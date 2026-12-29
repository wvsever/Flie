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

async function pass(body: Record<string, unknown>, cookie = admin) {
  return call('/api/v1/low-emission-day-passes', { method: 'POST', cookie, body });
}

async function withdraw(id: string, body: Record<string, unknown>, cookie = admin) {
  return call(`/api/v1/low-emission-day-passes/${id}`, { method: 'PATCH', cookie, body });
}

async function grant(body: Record<string, unknown>, cookie = admin) {
  return call('/api/v1/low-emission-derogations', { method: 'POST', cookie, body });
}

async function granted(from: string, to: string): Promise<{ id: string }[]> {
  const response = await call(`/api/v1/low-emission-derogations?from=${from}&to=${to}`, {
    cookie: admin,
  });
  expect(response.status).toBe(200);
  return (await json<{ derogations: { id: string }[] }>(response)).derogations;
}

async function passIds(): Promise<string[]> {
  const response = await call('/api/v1/low-emission-day-passes?from=2026-01-01&to=2027-12-31', {
    cookie: admin,
  });
  expect(response.status).toBe(200);
  return (await json<{ dayPasses: { id: string }[] }>(response)).dayPasses.map((p) => p.id);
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

describe('the amendment of 5 December 2026: region, passes per year and vehicle facts', () => {
  it('records a zone region, changes and clears it', async () => {
    const created = await call('/api/v1/low-emission-zones', {
      method: 'POST',
      cookie: admin,
      body: { name: 'Region town (synthetic)', region: 'brussels' },
    });
    expect(created.status).toBe(201);
    const zoneCreated = await json<Zone & { region: string | null }>(created);
    expect(zoneCreated.region).toBe('brussels');
    const changed = await call(`/api/v1/low-emission-zones/${zoneCreated.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { region: null, version: zoneCreated.version },
    });
    expect(changed.status).toBe(200);
    expect(await json(changed)).toMatchObject({ region: null, version: 2 });
    const refused = await call('/api/v1/low-emission-zones', {
      method: 'POST',
      cookie: admin,
      body: { name: 'Nowhere (synthetic)', region: 'atlantis' },
    });
    expect(refused.status).toBe(422);
    expect(await json(refused)).toMatchObject({ field: 'region', reason: 'unknown-value' });
  });

  it('keeps the number of day passes per year and weight classes in a rule version', async () => {
    const created = await zone();
    const recorded = await addRule(created.id, {
      dayPassesPerYear: 12,
      criteria: [
        {
          fuel: 'diesel',
          categories: ['n1'],
          access: 'minimum',
          minimumEuro: 'euro-6',
          n1Classes: ['i'],
        },
        {
          fuel: 'diesel',
          categories: ['n1'],
          access: 'minimum',
          minimumEuro: 'euro-5',
          n1Classes: ['ii', 'iii'],
        },
      ],
    });
    expect(recorded.status).toBe(201);
    const [listed] = await zones();
    expect(listed?.rules[0]).toMatchObject({
      dayPassesPerYear: 12,
      criteria: [{ n1Classes: ['i'] }, { n1Classes: ['ii', 'iii'] }],
    });
    // Without a number the limit is unknown, never a built-in one.
    await rule(created.id, { effectiveFrom: '2027-01-01' });
    expect((await zones())[0]?.rules[1]).toMatchObject({ dayPassesPerYear: null });
    expect(await reason(await addRule(created.id, { dayPassesPerYear: 400 }))).toBe('range');
    expect(
      await reason(
        await addRule(created.id, {
          criteria: [
            { fuel: 'diesel', categories: ['m1', 'n1'], access: 'banned', n1Classes: ['i'] },
          ],
        }),
      ),
    ).toBe('only-for-n1');
  });

  it('records the N1 class and the first registration date of a vehicle', async () => {
    const response = await call('/api/v1/vehicles', {
      method: 'POST',
      cookie: admin,
      body: {
        label: 'Heavy van (demo)',
        unit: 'km',
        fuel: 'diesel',
        category: 'n1',
        n1Class: 'iii',
        firstRegisteredOn: '2014-05-12',
      },
    });
    expect(response.status).toBe(201);
    const created = await json<{ id: string; version: number }>(response);
    expect(created).toMatchObject({
      n1Class: 'iii',
      firstRegisteredOn: '2014-05-12',
      euroStandard: null,
    });
    const future = await call(`/api/v1/vehicles/${created.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { firstRegisteredOn: '2999-01-01', version: created.version },
    });
    expect(future.status).toBe(422);
    expect(await json(future)).toMatchObject({
      field: 'firstRegisteredOn',
      reason: 'in-the-future',
    });
    const unknownClass = await call(`/api/v1/vehicles/${created.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { n1Class: 'iv', version: created.version },
    });
    expect(await json(unknownClass)).toMatchObject({ field: 'n1Class', reason: 'unknown-value' });
    const cleared = await call(`/api/v1/vehicles/${created.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { n1Class: null, firstRegisteredOn: null, version: created.version },
    });
    expect(await json(cleared)).toMatchObject({ n1Class: null, firstRegisteredOn: null });
  });

  // Migration 0312: the light steps after 6d have a column of their own, beside 'euro-6d'.
  it('records Euro 6e and 6e-bis, and another standard clears the step', async () => {
    const response = await call('/api/v1/vehicles', {
      method: 'POST',
      cookie: admin,
      body: { label: 'New van (demo)', unit: 'km', euroStandard: 'euro-6e' },
    });
    expect(response.status, await response.clone().text()).toBe(201);
    const { id, version } = await json<{ id: string; version: number }>(response);
    const standards: unknown[] = [];
    for (const [index, euroStandard] of [
      'euro-6e-bis',
      'euro-vi-d',
      'euro-6e',
      'euro-6d',
      null,
    ].entries()) {
      const body = { euroStandard, version: version + index };
      expect(
        (await call(`/api/v1/vehicles/${id}`, { method: 'PATCH', cookie: admin, body })).status,
      ).toBe(200);
      const { vehicles } = await json<{ vehicles: { id: string; euroStandard: unknown }[] }>(
        await call('/api/v1/vehicles', { cookie: admin }),
      );
      standards.push(vehicles.find((vehicle) => vehicle.id === id)?.euroStandard);
    }
    expect(standards).toEqual(['euro-6e-bis', 'euro-vi-d', 'euro-6e', 'euro-6d', null]);
    // As an older Worker leaves it after a rollback: another standard, the step still there.
    await env.DB.prepare(
      "UPDATE vehicles SET euro_standard = 'euro-5', euro_6e_step = '6e' WHERE id = ?",
    )
      .bind(id)
      .run();
    const after = await json<{ vehicles: { id: string; euroStandard: unknown }[] }>(
      await call('/api/v1/vehicles', { cookie: admin }),
    );
    expect(after.vehicles.find((vehicle) => vehicle.id === id)?.euroStandard).toBe('euro-5');
  });

  // Migration 0258: the letter of a heavy Euro VI has its own column.
  it('records a lorry’s mass, a crane, a hybrid’s CO₂ and the letter of its Euro VI', async () => {
    const response = await call('/api/v1/vehicles', {
      method: 'POST',
      cookie: admin,
      body: { label: 'Crane (demo)', unit: 'km', euroStandard: 'euro-vi-e', mobileCrane: true },
    });
    expect(response.status, await response.clone().text()).toBe(201);
    const { id, version } = await json<{ id: string; version: number }>(response);
    const stored = async () => {
      const list = await json<{ vehicles: { id: string }[] }>(
        await call('/api/v1/vehicles', { cookie: admin }),
      );
      return list.vehicles.find((vehicle) => vehicle.id === id);
    };
    expect(await stored()).toMatchObject({
      euroStandard: 'euro-vi-e',
      mobileCrane: true,
      n2Mass: null,
      hybridCo2: null,
    });
    const patch = (body: object) =>
      call(`/api/v1/vehicles/${id}`, { method: 'PATCH', cookie: admin, body });
    expect((await patch({ n2Mass: 'heavy', hybridCo2: 48, version })).status).toBe(200);
    expect(await stored()).toMatchObject({ euroStandard: 'euro-vi-e', n2Mass: 'heavy' });
    // Another standard clears the letter; null clears a crane.
    const next = { euroStandard: 'euro-6', mobileCrane: null, version: version + 1 };
    expect((await patch(next)).status).toBe(200);
    expect(await stored()).toMatchObject({
      euroStandard: 'euro-6',
      mobileCrane: false,
      hybridCo2: 48,
    });
    for (const [field, value] of [
      ['n2Mass', 'middle'],
      ['mobileCrane', 1],
      ['hybridCo2', 1000],
    ] as const)
      expect(await json(await patch({ [field]: value, version: version + 2 }))).toMatchObject({
        field,
        reason: 'unknown-value',
      });
  });
});

describe('day passes', () => {
  async function setup() {
    const created = await zone();
    const vehicleId = await van();
    const body = {
      id: crypto.randomUUID(),
      vehicleId,
      zoneId: created.id,
      date: '2026-12-08',
      reference: 'DP-0001 (synthetic)',
    };
    return { created, vehicleId, body };
  }

  it('is recorded once; a replay answers 200, a reused id 409, a second pass that day 409', async () => {
    const { body } = await setup();
    const first = await pass(body);
    expect(first.status).toBe(201);
    expect(await json(first)).toMatchObject({
      dayPass: { id: body.id, reference: body.reference, date: body.date },
      replayed: false,
    });

    const replay = await pass(body);
    expect(replay.status).toBe(200);
    expect(await json(replay)).toMatchObject({ replayed: true });

    const reused = await pass({ ...body, date: '2026-12-09' });
    expect(reused.status).toBe(409);
    expect(await reason(reused)).toBe('mutation-reused');

    const again = await pass({ ...body, id: crypto.randomUUID() });
    expect(again.status).toBe(409);
    expect(await reason(again)).toBe('day-pass-exists');

    const list = await call('/api/v1/low-emission-day-passes?from=2026-01-01&to=2027-12-31', {
      cookie: admin,
    });
    expect(list.status).toBe(200);
    const { dayPasses } = await json<{ dayPasses: { id: string }[] }>(list);
    expect(dayPasses.map((p) => p.id)).toEqual([body.id]);
    expect(dayPasses[0]).not.toHaveProperty('recordedBy');

    // The audit trail names the records, never the reference.
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'low-emission-day-pass.recorded'",
    ).all<{ metadata: string }>();
    expect(audit.results).toHaveLength(1);
    expect(audit.results[0]?.metadata).not.toContain('DP-0001');
  });

  it('is never refused for a limit: more passes than the version allows are still recorded', async () => {
    const { created, vehicleId } = await setup();
    await rule(created.id, { dayPassesPerYear: 1 });
    for (const date of ['2026-12-08', '2026-12-09']) {
      const response = await pass({ id: crypto.randomUUID(), vehicleId, zoneId: created.id, date });
      expect(response.status).toBe(201);
    }
  });

  it('is refused for an unknown vehicle or zone, an archived zone and a long reference', async () => {
    const { created, body } = await setup();
    const unknownVehicle = await pass({ ...body, vehicleId: UNKNOWN });
    expect(unknownVehicle.status).toBe(422);
    expect(await json(unknownVehicle)).toMatchObject({ field: 'vehicleId', reason: 'unknown' });
    expect(await json(await pass({ ...body, zoneId: UNKNOWN }))).toMatchObject({
      field: 'zoneId',
      reason: 'unknown',
    });
    expect(await reason(await pass({ ...body, reference: 'x'.repeat(101) }))).toBe('length');
    expect(await reason(await pass({ ...body, date: '08/12/2026' }))).toBe('date');
    await call(`/api/v1/low-emission-zones/${created.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { state: 'archived', version: created.version },
    });
    expect(await reason(await pass(body))).toBe('zone-archived');
  });

  it('limits the list period to two years', async () => {
    const response = await call('/api/v1/low-emission-day-passes?from=2026-01-01&to=2028-01-02', {
      cookie: admin,
    });
    expect(response.status).toBe(422);
    expect(await reason(response)).toBe('too-long');
  });
});

describe('withdrawing a day pass', () => {
  async function recorded() {
    const created = await zone();
    const vehicleId = await van();
    const body = {
      id: crypto.randomUUID(),
      vehicleId,
      zoneId: created.id,
      date: '2026-12-08',
      reference: 'DP-0002 (synthetic)',
    };
    expect((await pass(body)).status).toBe(201);
    return { created, vehicleId, body };
  }

  it('takes the pass out of the count, audits it once and answers a replay with the stored pass', async () => {
    const { body } = await recorded();
    const other = { ...body, id: crypto.randomUUID(), date: '2026-12-09' };
    expect((await pass(other)).status).toBe(201);
    expect(await passIds()).toEqual([body.id, other.id]);

    const first = await withdraw(body.id, {
      withdrawn: true,
      reason: '  Typed for the wrong van  ',
    });
    expect(first.status).toBe(200);
    const stored = await json<{ withdrawnAt: string | null; withdrawalReason: string }>(first);
    expect(stored).toMatchObject({ id: body.id, withdrawalReason: 'Typed for the wrong van' });
    expect(stored.withdrawnAt).not.toBeNull();
    expect(stored).not.toHaveProperty('recordedBy');
    // The year's count now holds the other pass only.
    expect(await passIds()).toEqual([other.id]);

    const replay = await withdraw(body.id, { withdrawn: true, reason: 'Typed for the wrong van' });
    expect(replay.status).toBe(200);
    expect(await json(replay)).toEqual(stored);
    const otherReason = await withdraw(body.id, { withdrawn: true, reason: 'Something else' });
    expect(otherReason.status).toBe(409);
    expect(await reason(otherReason)).toBe('withdrawn');

    // Withdrawn once, audited once, by identifiers only.
    const audit = await env.DB.prepare(
      "SELECT actor_user_id AS actor, metadata FROM audit_events WHERE action = 'low-emission-day-pass.withdrawn'",
    ).all<{ actor: string; metadata: string }>();
    expect(audit.results).toHaveLength(1);
    expect(audit.results[0]?.metadata).not.toContain('wrong van');
    expect(JSON.parse(audit.results[0]?.metadata ?? '{}')).toEqual({
      vehicleId: body.vehicleId,
      zoneId: body.zoneId,
      day: body.date,
    });

    // Replaying the original record does not bring the pass back.
    const recordAgain = await pass(body);
    expect(recordAgain.status).toBe(409);
    expect(await reason(recordAgain)).toBe('withdrawn');
  });

  it('needs no reason, and lets the same vehicle, zone and day have a new pass afterwards', async () => {
    const { body } = await recorded();
    const withdrawn = await withdraw(body.id, { withdrawn: true });
    expect(withdrawn.status).toBe(200);
    expect(await json(withdrawn)).toMatchObject({ withdrawalReason: null });
    expect(await json(await withdraw(body.id, { withdrawn: true, reason: '' }))).toMatchObject({
      id: body.id,
    });

    const again = { ...body, id: crypto.randomUUID(), reference: 'DP-0003 (synthetic)' };
    const recordedAgain = await pass(again);
    expect(recordedAgain.status).toBe(201);
    expect(await passIds()).toEqual([again.id]);
    // Still one pass not withdrawn per vehicle, zone and day.
    const third = await pass({ ...again, id: crypto.randomUUID() });
    expect(third.status).toBe(409);
    expect(await reason(third)).toBe('day-pass-exists');
  });

  it('answers 404 for an unknown pass and refuses a malformed request', async () => {
    const { body } = await recorded();
    const unknown = await withdraw(UNKNOWN, { withdrawn: true });
    expect(unknown.status).toBe(404);
    expect((await withdraw('not-a-uuid', { withdrawn: true })).status).toBe(404);
    const missing = await withdraw(body.id, {});
    expect(missing.status).toBe(422);
    expect(await json(missing)).toMatchObject({ field: 'withdrawn', reason: 'only-true' });
    const long = await withdraw(body.id, { withdrawn: true, reason: 'x'.repeat(201) });
    expect(await json(long)).toMatchObject({ field: 'reason', reason: 'length' });
    expect(await passIds()).toEqual([body.id]);
  });

  it('is refused for supervisors and workers, and leaves the pass counted', async () => {
    const { body } = await recorded();
    for (const cookie of [supervisor, worker]) {
      expect((await withdraw(body.id, { withdrawn: true }, cookie)).status).toBe(403);
      expect((await withdraw(UNKNOWN, { withdrawn: true }, cookie)).status).toBe(403);
    }
    expect(
      (
        await call(`/api/v1/low-emission-day-passes/${body.id}`, {
          method: 'PATCH',
          body: { withdrawn: true },
        })
      ).status,
    ).toBe(401);
    expect(await passIds()).toEqual([body.id]);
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
        call('/api/v1/low-emission-day-passes?from=2026-01-01&to=2026-12-31', { cookie }),
        pass(
          { id: crypto.randomUUID(), vehicleId, zoneId: created.id, date: '2026-12-08' },
          cookie,
        ),
      ]);
      expect(responses.map((r) => r.status)).toEqual([403, 403, 403, 403, 403, 403, 403, 403, 403]);
    }
    expect((await call('/api/v1/low-emission-zones')).status).toBe(401);
  });
});

describe('derogations and permits', () => {
  async function setup() {
    const created = await zone();
    const vehicleId = await van();
    const body = {
      id: crypto.randomUUID(),
      vehicleId,
      zoneId: created.id,
      firstDay: '2026-12-08',
      lastDay: '2027-03-31',
      reference: 'LEZ-0001 (synthetic)',
    };
    return { created, vehicleId, body };
  }

  it('is recorded once and listed for every period it touches', async () => {
    const { body } = await setup();
    const first = await grant(body);
    expect(first.status).toBe(201);
    expect(await json(first)).toMatchObject({ derogation: body, replayed: false });
    const replay = await grant(body);
    expect(replay.status).toBe(200);
    expect(await json(replay)).toMatchObject({ replayed: true });
    expect(await reason(await grant({ ...body, lastDay: '2027-04-01' }))).toBe('mutation-reused');

    for (const [from, to, count] of [
      ['2026-12-01', '2026-12-07', 0],
      ['2026-12-02', '2026-12-08', 1],
      ['2027-01-04', '2027-01-10', 1],
      ['2027-03-31', '2027-04-06', 1],
      ['2027-04-01', '2027-04-07', 0],
    ] as const)
      expect(await granted(from, to)).toHaveLength(count);
    expect((await granted('2027-01-04', '2027-01-10'))[0]).not.toHaveProperty('recordedBy');

    // The audit trail names the records, never the reference.
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'low-emission-derogation.recorded'",
    ).all<{ metadata: string }>();
    expect(audit.results).toHaveLength(1);
    expect(audit.results[0]?.metadata).not.toContain('LEZ-0001');
  });

  it('refuses days the wrong way round, unknown records and an archived zone', async () => {
    const { created, body } = await setup();
    const reversed = await grant({ ...body, lastDay: '2026-12-07' });
    expect(reversed.status).toBe(422);
    expect(await json(reversed)).toMatchObject({ field: 'lastDay', reason: 'before-first' });
    expect(await json(await grant({ ...body, firstDay: 'soon' }))).toMatchObject({
      field: 'firstDay',
    });
    expect(await json(await grant({ ...body, vehicleId: UNKNOWN }))).toMatchObject({
      field: 'vehicleId',
      reason: 'unknown',
    });
    expect(await json(await grant({ ...body, zoneId: UNKNOWN }))).toMatchObject({
      field: 'zoneId',
      reason: 'unknown',
    });
    // One day is a period too.
    expect((await grant({ ...body, lastDay: body.firstDay })).status).toBe(201);
    await call(`/api/v1/low-emission-zones/${created.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { state: 'archived', version: created.version },
    });
    expect(await reason(await grant({ ...body, id: crypto.randomUUID() }))).toBe('zone-archived');
  });

  it('is withdrawn once, stays stored, and a replay does not bring it back', async () => {
    const { body } = await setup();
    await grant(body);
    const undo = (value: unknown, id = body.id) =>
      call(`/api/v1/low-emission-derogations/${id}`, {
        method: 'PATCH',
        cookie: admin,
        body: value,
      });
    expect((await undo({ withdrawn: false })).status).toBe(422);
    expect((await undo({ withdrawn: true }, UNKNOWN)).status).toBe(404);
    expect((await undo({ withdrawn: true, reason: 'Wrong van' })).status).toBe(200);
    expect((await undo({ withdrawn: true, reason: 'Wrong van' })).status).toBe(200);
    expect(await reason(await undo({ withdrawn: true, reason: 'Other' }))).toBe('withdrawn');
    expect(await granted('2026-12-07', '2026-12-13')).toHaveLength(0);
    expect(await reason(await grant(body))).toBe('withdrawn');
    const stored = await env.DB.prepare(
      'SELECT count(*) AS n FROM low_emission_derogations',
    ).first<{ n: number }>();
    expect(stored?.n).toBe(1);
  });

  it('is for administrators only', async () => {
    const { body } = await setup();
    await grant(body);
    for (const cookie of [supervisor, worker]) {
      const responses = await Promise.all([
        grant({ ...body, id: crypto.randomUUID() }, cookie),
        call('/api/v1/low-emission-derogations?from=2026-12-07&to=2026-12-13', { cookie }),
        call(`/api/v1/low-emission-derogations/${body.id}`, {
          method: 'PATCH',
          cookie,
          body: { withdrawn: true },
        }),
      ]);
      expect(responses.map((r) => r.status)).toEqual([403, 403, 403]);
    }
  });
});

describe('retention', () => {
  it('deletes kept plans and day passes dated before the ended-record cutoff, then lets their site and vehicle go', async () => {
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
    const dayPass = await pass({
      id: crypto.randomUUID(),
      vehicleId,
      zoneId: created.id,
      date: '2026-01-07',
    });
    expect(dayPass.status).toBe(201);
    const derogation = await grant({
      id: crypto.randomUUID(),
      vehicleId,
      zoneId: created.id,
      firstDay: '2026-01-01',
      lastDay: '2026-01-31',
    });
    expect(derogation.status).toBe(201);
    // The depot is archived in the seed; age it and the vehicle past the cutoff.
    await env.DB.batch([
      env.DB.prepare("UPDATE worksites SET updated_at = '2020-01-01T00:00:00Z' WHERE id = ?").bind(
        DEPOT,
      ),
      env.DB.prepare(
        "UPDATE vehicles SET state = 'archived', updated_at = '2020-01-01T00:00:00Z' WHERE id = ?",
      ).bind(vehicleId),
      env.DB.prepare("UPDATE low_emission_exceptions SET day = '2020-01-06' WHERE id IS NOT NULL"),
      env.DB.prepare("UPDATE low_emission_day_passes SET day = '2020-01-07' WHERE id IS NOT NULL"),
      env.DB.prepare(
        "UPDATE low_emission_derogations SET first_day = '2020-01-01', last_day = '2020-01-31' WHERE id IS NOT NULL",
      ),
    ]);
    const { D1RetentionStore } = await import('../../src/worker/adapters/d1-retention-store');
    const store = new D1RetentionStore(env.DB);
    // After the seed's ended crew assignment to the depot (31 March 2026), so nothing else keeps it.
    await store.deleteEndedRecords('2026-06-01', '2026-06-01T00:00:00Z', 100);
    const left = await env.DB.prepare(
      `SELECT (SELECT count(*) FROM low_emission_exceptions) AS exceptions,
              (SELECT count(*) FROM low_emission_day_passes) AS passes,
              (SELECT count(*) FROM low_emission_derogations) AS derogations,
              (SELECT count(*) FROM worksites WHERE id = ?1) AS sites,
              (SELECT count(*) FROM vehicles WHERE id = ?2) AS vehicles`,
    )
      .bind(DEPOT, vehicleId)
      .first<{
        exceptions: number;
        passes: number;
        derogations: number;
        sites: number;
        vehicles: number;
      }>();
    expect(left).toEqual({ exceptions: 0, passes: 0, derogations: 0, sites: 0, vehicles: 0 });
  });
});
