import { beforeEach, describe, expect, it } from 'vitest';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';

// BC1: the owner's compliance overview. Evaluated on the server from stored declarations only;
// supervisors see their own sites, workers nothing.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const DEPOT = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03';
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const START = { CIAO_START_DATE: '2099-01-01' } as const;

interface Evaluation {
  obligation: string;
  ruleVersion: number | null;
  state: string;
  reason: string;
  nextAction: string | null;
}
interface Site {
  worksiteId: string;
  projectId: string | null;
  projectLabel: string | null;
  inputs: Record<string, unknown>;
  evaluations: Evaluation[];
}
interface Overview {
  date: string;
  rules: { obligation: string; version: number; validated: boolean }[];
  sites: Site[];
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

async function overview(cookie: string, query = '', env: object = START) {
  return call(`/api/v1/compliance${query}`, { cookie, env });
}

const construction = {
  activity: 'construction',
  declarationReference: 'SYNTH0000001A',
  amountExclVatEur: 750_000,
  startsOn: '2026-01-01',
  endsOn: null,
};

const find = (body: Overview, site: string, obligation: string): Evaluation | undefined =>
  body.sites
    .find((s) => s.worksiteId === site)
    ?.evaluations.find((e) => e.obligation === obligation);

describe('compliance overview', () => {
  it('evaluates every active site of a mixed project; the undeclared site stays unknown', async () => {
    const declared = await call(`/api/v1/worksites/${HARBOUR}/declarations`, {
      method: 'POST',
      cookie: admin,
      body: construction,
    });
    expect(declared.status).toBe(201);
    const response = await overview(admin, '?date=2026-12-01');
    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toContain('no-store');
    const body = await json<Overview>(response);
    expect(body.date).toBe('2026-12-01');
    // Archived sites are left out; both sites of the active project are in.
    expect(body.sites.map((s) => s.worksiteId).sort()).toEqual([HARBOUR, YARD].sort());
    expect(body.sites.every((s) => s.projectId === PROJECT && s.projectLabel !== null)).toBe(true);
    expect(body.sites.map((s) => s.worksiteId)).not.toContain(DEPOT);

    expect(find(body, HARBOUR, 'attendance-ciaw')).toMatchObject({
      state: 'required',
      ruleVersion: 1,
      nextAction: 'register-ciaw-before-work',
      timing: 'before-work-each-day',
    });
    expect(body.sites.find((s) => s.worksiteId === HARBOUR)?.inputs).toMatchObject({
      activity: 'construction',
      amountExclVatCents: 75_000_000,
      declarationVersion: 1,
      ciaoStartDate: '2099-01-01',
    });
    for (const obligation of ['attendance-ciaw', 'attendance-ciao-construction'])
      expect(find(body, YARD, obligation)).toMatchObject({
        state: 'unknown',
        reason: 'activity-unknown',
        nextAction: 'record-declaration',
      });
    // The declaration-of-works rule has no recorded instrument: unknown everywhere.
    expect(find(body, HARBOUR, 'declaration-of-works')).toMatchObject({
      state: 'unknown',
      reason: 'rule-not-validated',
    });
    expect(body.rules.find((r) => r.obligation === 'declaration-of-works')?.validated).toBe(false);
  });

  it('follows the law’s 1 January 2027 without a configured CIaO start', async () => {
    // Royal decree of 16 September 2026, art. 8 (rule check, 6 December 2026).
    await call(`/api/v1/worksites/${HARBOUR}/declarations`, {
      method: 'POST',
      cookie: admin,
      body: construction,
    });
    const body = await json<Overview>(await overview(admin, '?date=2026-12-01', {}));
    expect(find(body, HARBOUR, 'attendance-ciaw')).toMatchObject({
      state: 'required',
      nextAction: 'register-ciaw-before-work',
    });
    expect(find(body, HARBOUR, 'attendance-ciao-construction')).toMatchObject({
      state: 'not-applicable',
      reason: 'before-ciao-start',
    });
  });

  it('says a day before the rules were validated is unknown', async () => {
    await call(`/api/v1/worksites/${HARBOUR}/declarations`, {
      method: 'POST',
      cookie: admin,
      body: construction,
    });
    const body = await json<Overview>(await overview(admin, '?date=2026-06-01'));
    expect(find(body, HARBOUR, 'attendance-ciaw')).toMatchObject({
      state: 'unknown',
      reason: 'period-not-validated',
      ruleVersion: null,
    });
  });

  it('shows a supervisor only the sites they supervise that day', async () => {
    const body = await json<Overview>(await overview(supervisor, '?date=2026-12-01'));
    expect(body.sites.map((s) => s.worksiteId)).toEqual([HARBOUR]);
    // Before the supervisor's assignment starts, nothing.
    const before = await json<Overview>(await overview(supervisor, '?date=2026-01-01'));
    expect(before.sites).toEqual([]);
  });

  it('refuses workers and anonymous callers, and an invalid day', async () => {
    expect((await overview(worker)).status).toBe(403);
    expect((await call('/api/v1/compliance')).status).toBe(401);
    const invalid = await overview(admin, '?date=tomorrow');
    expect(invalid.status).toBe(422);
    expect(await json(invalid)).toMatchObject({ field: 'date' });
  });

  it('evaluates no Belgian rule for a site abroad, for the company or its people (BC28, ADR 0048 amendment)', async () => {
    const site = await json<{ version: number }>(
      await call(`/api/v1/worksites/${HARBOUR}`, { cookie: admin }),
    );
    const moved = await call(`/api/v1/worksites/${HARBOUR}`, {
      method: 'PATCH',
      cookie: admin,
      body: { version: site.version, country: 'NL' },
    });
    expect(moved.status, await moved.clone().text()).toBe(200);
    type Abroad = Site & { country: string; people: { evaluations: unknown[] }[] };
    const body = await json<Overview>(await overview(admin, '?date=2026-12-01'));
    const harbour = body.sites.find((s) => s.worksiteId === HARBOUR) as Abroad | undefined;
    expect(harbour).toMatchObject({ country: 'NL', evaluations: [] });
    for (const person of harbour?.people ?? []) expect(person.evaluations).toEqual([]);
    // The Belgian sites are evaluated as before.
    expect(body.sites.find((s) => s.worksiteId === YARD)).toMatchObject({ country: 'BE' });
    expect(find(body, YARD, 'attendance-ciaw')).toBeDefined();
    // Nothing to keep for a site abroad.
    const kept = await call('/api/v1/compliance/evidence', {
      method: 'POST',
      cookie: admin,
      env: START,
      body: {
        id: crypto.randomUUID(),
        worksiteId: HARBOUR,
        date: '2026-11-29',
        obligation: 'attendance-ciaw',
      },
    });
    expect(kept.status).toBe(422);
    expect(await json(kept)).toMatchObject({ field: 'worksiteId', reason: 'outside-belgium' });
  });

  it('reads nothing from the request but the day', async () => {
    const response = await call('/api/v1/compliance?date=2026-12-01&activity=construction', {
      cookie: admin,
      env: START,
    });
    const body = await json<Overview>(response);
    expect(find(body, YARD, 'attendance-ciaw')).toMatchObject({ state: 'unknown' });
    expect(
      (await call('/api/v1/compliance', { method: 'POST', cookie: admin, body: {} })).status,
    ).toBe(405);
  });
});

interface Kept {
  id: string;
  evaluation: { obligation: string; state: string; ruleVersion: number | null };
  inputs: Record<string, unknown>;
  status: string;
  statusReference: string | null;
  version: number;
  recordedByName?: string;
  statusByName?: string | null;
  stale?: boolean;
}
interface KeptResult {
  kept: Kept;
  replayed: boolean;
}

describe('kept evaluations', () => {
  async function declareHarbour(amount = 750_000) {
    const response = await call(`/api/v1/worksites/${HARBOUR}/declarations`, {
      method: 'POST',
      cookie: admin,
      body: { ...construction, amountExclVatEur: amount },
    });
    return json<{ id: string; version: number }>(response);
  }

  async function keep(body: Record<string, unknown>, cookie = admin, env: object = START) {
    return call('/api/v1/compliance/evidence', { method: 'POST', cookie, body, env });
  }

  const ciaw = (overrides: Record<string, unknown> = {}) => ({
    id: crypto.randomUUID(),
    worksiteId: HARBOUR,
    date: '2026-11-29',
    obligation: 'attendance-ciaw',
    ...overrides,
  });

  async function setStatus(id: string, body: Record<string, unknown>, cookie = admin) {
    return call(`/api/v1/compliance/evidence/${id}/status`, {
      method: 'POST',
      cookie,
      body: { mutationId: crypto.randomUUID(), ...body },
      env: START,
    });
  }

  async function keptOn(cookie = admin, env: object = START): Promise<Kept[]> {
    const body = await json<{ sites: { worksiteId: string; kept: Kept[] }[] }>(
      await overview(cookie, '?date=2026-11-29', env),
    );
    return body.sites.find((s) => s.worksiteId === HARBOUR)?.kept ?? [];
  }

  it('are evaluated on the server from stored facts, kept once and replayed', async () => {
    await declareHarbour();
    const body = ciaw({ state: 'not-applicable', inputs: { activity: 'other' } });
    const created = await keep(body);
    expect(created.status).toBe(201);
    const result = await json<KeptResult>(created);
    expect(result.kept).toMatchObject({
      evaluation: { obligation: 'attendance-ciaw', state: 'required', ruleVersion: 1 },
      inputs: { activity: 'construction', amountExclVatCents: 75_000_000 },
      status: 'pending',
      version: 1,
    });
    const again = await keep(body);
    expect(again.status).toBe(200);
    expect(await json<KeptResult>(again)).toMatchObject({ replayed: true });
    const reused = await keep({ ...body, obligation: 'attendance-ciao-construction' });
    expect(reused.status).toBe(409);
    expect(await json(reused)).toMatchObject({ reason: 'mutation-reused' });
    const listed = await keptOn();
    expect(listed).toHaveLength(1);
    expect(listed[0]).toMatchObject({ stale: false });
    expect(typeof listed[0]?.recordedByName).toBe('string');
  });

  it('stay as kept when the facts change, and are then shown as stale', async () => {
    const declaration = await declareHarbour();
    const { kept } = await json<KeptResult>(await keep(ciaw()));
    await call(`/api/v1/declarations/${declaration.id}`, {
      method: 'DELETE',
      cookie: admin,
      body: { version: declaration.version },
    });
    const [after] = await keptOn();
    expect(after).toMatchObject({
      id: kept.id,
      evaluation: { state: 'required' },
      inputs: { activity: 'construction' },
      stale: true,
    });
    // Another configured start date also makes it stale, without changing it.
    await declareHarbour();
    expect((await keptOn(admin, {}))[0]).toMatchObject({
      stale: true,
      evaluation: { state: 'required' },
    });
  });

  it('take a status from a person, once per change, only when required', async () => {
    await declareHarbour();
    const { kept } = await json<KeptResult>(await keep(ciaw()));
    const mutationId = crypto.randomUUID();
    const remarks = await setStatus(kept.id, {
      mutationId,
      version: 1,
      status: 'remarks',
      reference: ' R-2026/17 ',
    });
    expect(remarks.status).toBe(200);
    expect(await json<KeptResult>(remarks)).toMatchObject({
      kept: { status: 'remarks', statusReference: 'R-2026/17', version: 2 },
    });
    const replay = await setStatus(kept.id, {
      mutationId,
      version: 1,
      status: 'remarks',
      reference: 'R-2026/17',
    });
    expect(await json<KeptResult>(replay)).toMatchObject({ replayed: true });
    expect(
      await json(await setStatus(kept.id, { mutationId, version: 1, status: 'refused' })),
    ).toMatchObject({ reason: 'mutation-reused' });
    expect(await json(await setStatus(kept.id, { version: 1, status: 'confirmed' }))).toMatchObject(
      {
        reason: 'stale-version',
      },
    );
    expect((await setStatus(kept.id, { version: 2, status: 'confirmed' })).status).toBe(200);
    expect(await json(await setStatus(kept.id, { version: 3, status: 'refused' }))).toMatchObject({
      reason: 'status-not-allowed',
    });
    expect((await setStatus(kept.id, { version: 3, status: 'pending' })).status).toBe(422);
    expect(
      (await setStatus(kept.id, { version: 3, status: 'refused', reference: 'x\ny' })).status,
    ).toBe(422);
    const confirmed = (await keptOn())[0];
    expect(confirmed?.status).toBe('confirmed');
    expect(typeof confirmed?.statusByName).toBe('string');

    // An unknown obligation cannot be confirmed.
    const unknown = await json<KeptResult>(
      await keep(ciaw({ obligation: 'declaration-of-works' })),
    );
    expect(unknown.kept.evaluation.state).toBe('unknown');
    expect(
      await json(await setStatus(unknown.kept.id, { version: 1, status: 'confirmed' })),
    ).toMatchObject({ reason: 'not-required' });
  });

  it('are refused for a future day, an unknown site or obligation, and anyone but administrators', async () => {
    expect((await keep(ciaw({ date: '2999-01-01' }))).status).toBe(422);
    expect((await keep(ciaw({ worksiteId: '00000000-0000-4000-8000-0000000000ff' }))).status).toBe(
      404,
    );
    expect((await keep(ciaw({ obligation: 'anything' }))).status).toBe(422);
    expect((await keep(ciaw({ id: 'not-a-uuid' }))).status).toBe(422);
    expect((await keep(ciaw(), supervisor)).status).toBe(403);
    expect((await keep(ciaw(), worker)).status).toBe(403);
    expect(
      (await call('/api/v1/compliance/evidence', { method: 'POST', body: ciaw() })).status,
    ).toBe(401);
    const { kept } = await json<KeptResult>(await keep(ciaw()));
    expect((await setStatus(kept.id, { version: 1, status: 'confirmed' }, supervisor)).status).toBe(
      403,
    );
    expect(
      (await setStatus('00000000-0000-4000-8000-0000000000ff', { version: 1, status: 'confirmed' }))
        .status,
    ).toBe(404);
  });

  it('are visible to the supervisor of the site only', async () => {
    await json<KeptResult>(await keep(ciaw()));
    await json<KeptResult>(await keep(ciaw({ worksiteId: YARD })));
    expect(await keptOn(supervisor)).toHaveLength(1);
    const body = await json<{ sites: { worksiteId: string }[] }>(
      await overview(supervisor, '?date=2026-11-29'),
    );
    expect(body.sites.map((s) => s.worksiteId)).not.toContain(YARD);
  });
});
