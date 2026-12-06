import { beforeEach, describe, expect, it } from 'vitest';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';

// BC1, ADR 0025 second amendment: a site's region and a project's contract value, place in the
// chain and subcontracting levels. Administrators record them; supervisors read the region of
// the sites they supervise and nothing of the project; workers see neither. Synthetic only.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const START = { CIAO_START_DATE: '2099-01-01' } as const;

interface Site {
  id: string;
  region: string | null;
  country: string;
  version: number;
}
interface Project {
  id: string;
  contractValueExclVatCents: number | null;
  contractRole: string | null;
  subcontractingLevels: number | null;
  version: number;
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

async function site(id: string): Promise<Site> {
  return json<Site>(await call(`/api/v1/worksites/${id}`, { cookie: admin }));
}

async function project(): Promise<Project> {
  const list = await json<{ projects: Project[] }>(
    await call('/api/v1/projects', { cookie: admin }),
  );
  const found = list.projects.find((candidate) => candidate.id === PROJECT);
  if (found === undefined) throw new Error('demo project missing');
  return found;
}

async function patchSite(id: string, body: Record<string, unknown>, cookie = admin) {
  return call(`/api/v1/worksites/${id}`, {
    method: 'PATCH',
    cookie,
    body: { version: (await site(id)).version, ...body },
  });
}

async function patchProject(body: Record<string, unknown>, cookie = admin) {
  return call(`/api/v1/projects/${PROJECT}`, {
    method: 'PATCH',
    cookie,
    body: { version: (await project()).version, ...body },
  });
}

describe('site region', () => {
  it('is unknown until an administrator records it, and can be cleared again', async () => {
    expect((await site(HARBOUR)).region).toBeNull();
    const saved = await patchSite(HARBOUR, { region: 'flanders' });
    expect(saved.status).toBe(200);
    expect(await json(saved)).toMatchObject({ region: 'flanders' });
    const cleared = await patchSite(HARBOUR, { region: null });
    expect(await json(cleared)).toMatchObject({ region: null });
  });

  it('accepts only the three regions', async () => {
    for (const region of ['Flanders', 'belgium', '', 3]) {
      const response = await patchSite(HARBOUR, { region });
      expect(response.status, String(region)).toBe(422);
      expect(await json(response)).toMatchObject({ field: 'region', reason: 'unknown-region' });
    }
    expect((await site(HARBOUR)).region).toBeNull();
  });

  it('is set on a new site when given', async () => {
    const created = await call('/api/v1/worksites', {
      method: 'POST',
      cookie: admin,
      body: { label: 'Synthetic Walloon site', region: 'wallonia' },
    });
    expect(created.status).toBe(201);
    expect(await json(created)).toMatchObject({ region: 'wallonia' });
  });

  it('is recorded only by administrators; a supervisor reads it on their own site only', async () => {
    await patchSite(HARBOUR, { region: 'brussels' });
    await patchSite(YARD, { region: 'wallonia' });
    for (const cookie of [supervisor, worker]) {
      expect((await patchSite(HARBOUR, { region: 'flanders' }, cookie)).status).toBe(403);
    }
    const own = await call(`/api/v1/worksites/${HARBOUR}`, { cookie: supervisor });
    expect(await json(own)).toMatchObject({ region: 'brussels' });
    // Another site's identifier reveals nothing to the supervisor.
    expect((await call(`/api/v1/worksites/${YARD}`, { cookie: supervisor })).status).toBe(404);
    expect((await call(`/api/v1/worksites/${HARBOUR}`, { cookie: worker })).status).toBe(403);
  });

  it('does not reach the worker through their own day', async () => {
    await patchSite(HARBOUR, { region: 'flanders' });
    const day = await call('/api/v1/me/day', { cookie: worker });
    expect(day.status).toBe(200);
    expect(JSON.stringify(await json(day))).not.toContain('flanders');
  });
});

describe('site country (BC28, ADR 0048)', () => {
  it('is Belgium by default, takes another A1 country and clears the Belgian region', async () => {
    await patchSite(HARBOUR, { region: 'flanders' });
    expect(await site(HARBOUR)).toMatchObject({ country: 'BE', region: 'flanders' });
    const moved = await patchSite(HARBOUR, { country: 'NL' });
    expect(moved.status, await moved.clone().text()).toBe(200);
    expect(await json(moved)).toMatchObject({ country: 'NL', region: null });
    const back = await patchSite(HARBOUR, { country: 'BE', region: 'wallonia' });
    expect(await json(back)).toMatchObject({ country: 'BE', region: 'wallonia' });
  });

  it('refuses an unknown country and a Belgian region for a site abroad', async () => {
    for (const country of ['nl', 'XX', 'NLD', '', null, 3]) {
      const response = await patchSite(HARBOUR, { country });
      expect(response.status, String(country)).toBe(422);
      expect(await json(response)).toMatchObject({ field: 'country', reason: 'unknown-country' });
    }
    await patchSite(HARBOUR, { country: 'FR' });
    const refused = await patchSite(HARBOUR, { region: 'brussels' });
    expect(refused.status).toBe(422);
    expect(await json(refused)).toMatchObject({ field: 'region', reason: 'outside-belgium' });
    const created = await call('/api/v1/worksites', {
      method: 'POST',
      cookie: admin,
      body: { label: 'Synthetic Lille site', country: 'FR', region: 'wallonia' },
    });
    expect(created.status).toBe(422);
    const abroad = await call('/api/v1/worksites', {
      method: 'POST',
      cookie: admin,
      body: { label: 'Synthetic Breda site', country: 'NL' },
    });
    expect(await json(abroad)).toMatchObject({ country: 'NL', region: null });
  });

  it('is recorded only by administrators', async () => {
    for (const cookie of [supervisor, worker])
      expect((await patchSite(HARBOUR, { country: 'NL' }, cookie)).status).toBe(403);
    expect((await site(HARBOUR)).country).toBe('BE');
  });
});

describe('project scope', () => {
  it('is unknown until recorded, takes the value in euro and keeps it in cents', async () => {
    expect(await project()).toMatchObject({
      contractValueExclVatCents: null,
      contractRole: null,
      subcontractingLevels: null,
    });
    const saved = await patchProject({
      contractValueExclVatEur: 1_250_000.5,
      contractRole: 'subcontractor',
      subcontractingLevels: 2,
    });
    expect(saved.status).toBe(200);
    expect(await json(saved)).toMatchObject({
      contractValueExclVatCents: 125_000_050,
      contractRole: 'subcontractor',
      subcontractingLevels: 2,
    });
    // Fields left out stay as they were; null clears one.
    const partial = await patchProject({ contractValueExclVatEur: null });
    expect(await json(partial)).toMatchObject({
      contractValueExclVatCents: null,
      contractRole: 'subcontractor',
      subcontractingLevels: 2,
    });
  });

  it('refuses values out of range and leaves the project unchanged', async () => {
    const refused: [Record<string, unknown>, string, string][] = [
      [{ contractValueExclVatEur: -1 }, 'contractValueExclVatEur', 'range'],
      [{ contractValueExclVatEur: 10_000_000_001 }, 'contractValueExclVatEur', 'range'],
      [{ contractValueExclVatEur: '500000' }, 'contractValueExclVatEur', 'range'],
      [{ contractValueExclVatEur: 10.005 }, 'contractValueExclVatEur', 'cents'],
      [{ contractRole: 'client' }, 'contractRole', 'unknown-role'],
      [{ subcontractingLevels: 3 }, 'subcontractingLevels', 'range'],
      [{ subcontractingLevels: 1.5 }, 'subcontractingLevels', 'range'],
    ];
    for (const [body, field, reason] of refused) {
      const response = await patchProject(body);
      expect(response.status, JSON.stringify(body)).toBe(422);
      expect(await json(response)).toMatchObject({ field, reason });
    }
    expect(await project()).toMatchObject({ contractValueExclVatCents: null, version: 1 });
  });

  it('is recorded and read only by administrators', async () => {
    for (const cookie of [supervisor, worker]) {
      expect((await call('/api/v1/projects', { cookie })).status).toBe(403);
      expect((await patchProject({ contractRole: 'main-contractor' }, cookie)).status).toBe(403);
    }
    expect((await project()).contractRole).toBeNull();
  });

  it('refuses a stale version', async () => {
    const before = await project();
    await patchProject({ contractRole: 'main-contractor' });
    const stale = await call(`/api/v1/projects/${PROJECT}`, {
      method: 'PATCH',
      cookie: admin,
      body: { version: before.version, contractRole: 'subcontractor' },
    });
    expect(stale.status).toBe(409);
    expect((await project()).contractRole).toBe('main-contractor');
  });
});

interface Overview {
  sites: {
    worksiteId: string;
    inputs: Record<string, unknown>;
    kept: { id: string; stale: boolean; inputs: Record<string, unknown> }[];
  }[];
}

describe('compliance inputs', () => {
  const overview = async (cookie: string): Promise<Overview> =>
    json<Overview>(await call('/api/v1/compliance?date=2026-12-01', { cookie, env: START }));

  it('name the region and project scope, and a kept evaluation goes stale when they change', async () => {
    await patchSite(HARBOUR, { region: 'flanders' });
    await patchProject({ contractValueExclVatEur: 900_000, contractRole: 'main-contractor' });
    const harbour = (await overview(admin)).sites.find((s) => s.worksiteId === HARBOUR);
    expect(harbour?.inputs).toMatchObject({
      region: 'flanders',
      projectId: PROJECT,
      contractValueExclVatCents: 90_000_000,
      contractRole: 'main-contractor',
      projectSubcontractingLevels: null,
    });

    const id = crypto.randomUUID();
    const kept = await call('/api/v1/compliance/evidence', {
      method: 'POST',
      cookie: admin,
      env: START,
      body: { id, worksiteId: HARBOUR, date: '2026-12-01', obligation: 'attendance-ciaw' },
    });
    expect(kept.status).toBe(201);
    const keptOf = async (cookie: string) =>
      (await overview(cookie)).sites
        .find((s) => s.worksiteId === HARBOUR)
        ?.kept.find((k) => k.id === id);
    expect(await keptOf(admin)).toMatchObject({ stale: false, inputs: { region: 'flanders' } });

    await patchProject({ subcontractingLevels: 1 });
    expect((await keptOf(admin))?.stale).toBe(true);
    await patchProject({ subcontractingLevels: null });
    expect((await keptOf(admin))?.stale).toBe(false);
    await patchSite(HARBOUR, { region: 'brussels' });
    // The supervisor of this site sees the same record, unchanged and stale.
    expect(await keptOf(supervisor)).toMatchObject({
      stale: true,
      inputs: { region: 'flanders' },
    });
  });

  it('show a supervisor only their own sites, and workers nothing', async () => {
    await patchSite(YARD, { region: 'wallonia' });
    const body = await overview(supervisor);
    expect(body.sites.map((s) => s.worksiteId)).toEqual([HARBOUR]);
    expect(JSON.stringify(body)).not.toContain('wallonia');
    expect(
      (await call('/api/v1/compliance?date=2026-12-01', { cookie: worker, env: START })).status,
    ).toBe(403);
  });
});
