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
    const body = (await json(response)) as Overview;
    expect(body.date).toBe('2026-12-01');
    // Archived sites are left out; both sites of the active project are in.
    expect(body.sites.map((s) => s.worksiteId).sort()).toEqual([HARBOUR, YARD].sort());
    expect(body.sites.every((s) => s.projectId === PROJECT && s.projectLabel !== null)).toBe(true);
    expect(body.sites.map((s) => s.worksiteId)).not.toContain(DEPOT);

    expect(find(body, HARBOUR, 'attendance-ciaw')).toMatchObject({
      state: 'required',
      ruleVersion: 1,
      nextAction: 'register-ciaw-before-work',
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

  it('stays unknown without a configured CIaO start, never a guess', async () => {
    await call(`/api/v1/worksites/${HARBOUR}/declarations`, {
      method: 'POST',
      cookie: admin,
      body: construction,
    });
    const body = (await json(await overview(admin, '?date=2026-12-01', {}))) as Overview;
    expect(find(body, HARBOUR, 'attendance-ciaw')).toMatchObject({
      state: 'unknown',
      reason: 'start-date-unknown',
      nextAction: 'configure-ciao-start',
    });
  });

  it('says a day before the rules were validated is unknown', async () => {
    await call(`/api/v1/worksites/${HARBOUR}/declarations`, {
      method: 'POST',
      cookie: admin,
      body: construction,
    });
    const body = (await json(await overview(admin, '?date=2026-06-01'))) as Overview;
    expect(find(body, HARBOUR, 'attendance-ciaw')).toMatchObject({
      state: 'unknown',
      reason: 'period-not-validated',
      ruleVersion: null,
    });
  });

  it('shows a supervisor only the sites they supervise that day', async () => {
    const body = (await json(await overview(supervisor, '?date=2026-12-01'))) as Overview;
    expect(body.sites.map((s) => s.worksiteId)).toEqual([HARBOUR]);
    // Before the supervisor's assignment starts, nothing.
    const before = (await json(await overview(supervisor, '?date=2026-01-01'))) as Overview;
    expect(before.sites).toEqual([]);
  });

  it('refuses workers and anonymous callers, and an invalid day', async () => {
    expect((await overview(worker)).status).toBe(403);
    expect((await call('/api/v1/compliance')).status).toBe(401);
    const invalid = await overview(admin, '?date=tomorrow');
    expect(invalid.status).toBe(422);
    expect(await json(invalid)).toMatchObject({ field: 'date' });
  });

  it('reads nothing from the request but the day', async () => {
    const response = await call('/api/v1/compliance?date=2026-12-01&activity=construction', {
      cookie: admin,
      env: START,
    });
    const body = (await json(response)) as Overview;
    expect(find(body, YARD, 'attendance-ciaw')).toMatchObject({ state: 'unknown' });
    expect(
      (await call('/api/v1/compliance', { method: 'POST', cookie: admin, body: {} })).status,
    ).toBe(405);
  });
});
