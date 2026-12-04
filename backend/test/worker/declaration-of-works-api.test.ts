import { beforeEach, describe, expect, it } from 'vitest';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';

// ADR 0042: version 2 of the declaration of works, evaluated on the server from the stored
// project, its chain and the site's declaration. Nothing from the request feeds it.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const DAY = '2026-12-10';
const START = { CIAO_START_DATE: '2099-01-01' } as const;

interface Evaluation {
  obligation: string;
  ruleVersion: number | null;
  state: string;
  reason: string;
  nextAction: string | null;
  timing?: string;
}
interface Overview {
  sites: { worksiteId: string; inputs: Record<string, unknown>; evaluations: Evaluation[] }[];
  rules: { obligation: string; version: number; validated: boolean }[];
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
  const declared = await call(`/api/v1/worksites/${HARBOUR}/declarations`, {
    method: 'POST',
    cookie: admin,
    body: {
      activity: 'construction',
      declarationReference: 'SYNTH0000001A',
      amountExclVatEur: 4_000,
      startsOn: '2026-01-01',
      endsOn: null,
    },
  });
  expect(declared.status).toBe(201);
});

async function patchProject(body: Record<string, unknown>, cookie = admin) {
  const list = await json<{ projects: { id: string; version: number }[] }>(
    await call('/api/v1/projects', { cookie: admin }),
  );
  const version = list.projects.find((p) => p.id === PROJECT)?.version;
  return call(`/api/v1/projects/${PROJECT}`, {
    method: 'PATCH',
    cookie,
    body: { version, ...body },
  });
}

async function addParty(body: Record<string, unknown>): Promise<string> {
  const id = crypto.randomUUID();
  const response = await call(`/api/v1/projects/${PROJECT}/chain`, {
    method: 'POST',
    cookie: admin,
    body: { id, ...body },
  });
  expect(response.status, await response.clone().text()).toBe(201);
  return id;
}

async function declaration(cookie = admin): Promise<Evaluation | undefined> {
  const response = await call(`/api/v1/compliance?date=${DAY}`, { cookie, env: START });
  expect(response.status).toBe(200);
  const body = await json<Overview>(response);
  return body.sites
    .find((site) => site.worksiteId === HARBOUR)
    ?.evaluations.find((e) => e.obligation === 'declaration-of-works');
}

describe('the declaration of works, version 2', () => {
  it('stays unknown until the role and value are recorded', async () => {
    expect(await declaration()).toMatchObject({
      ruleVersion: 2,
      state: 'unknown',
      reason: 'contract-role-unknown',
      nextAction: 'record-contract-and-chain',
    });
  });

  it('decides from the stored project and its prior-notice fact', async () => {
    const saved = await patchProject({
      contractRole: 'main-contractor',
      contractValueExclVatEur: 4_999.99,
      subcontractingLevels: 0,
    });
    expect(saved.status, await saved.clone().text()).toBe(200);
    expect(await declaration()).toMatchObject({ reason: 'prior-notice-unknown' });

    const no = await patchProject({ priorNotice: false });
    expect(await json(no)).toMatchObject({ priorNotice: false });
    expect(await declaration()).toMatchObject({
      state: 'not-applicable',
      reason: 'below-threshold',
    });

    await patchProject({ priorNotice: true });
    expect(await declaration()).toMatchObject({
      state: 'required',
      reason: 'prior-notice-works',
      nextAction: 'declare-works-before-start',
      timing: 'fifteen-days-before-works-start',
    });

    await patchProject({ priorNotice: false, contractValueExclVatEur: 30_000 });
    expect(await declaration()).toMatchObject({ state: 'required', reason: 'threshold-reached' });
  });

  it('refuses a prior-notice value that is not yes, no or cleared', async () => {
    const bad = await patchProject({ priorNotice: 'yes' });
    expect(bad.status).toBe(422);
    expect(await json(bad)).toMatchObject({ field: 'priorNotice' });
    const cleared = await patchProject({ priorNotice: null });
    expect(await json(cleared)).toMatchObject({ priorNotice: null });
  });

  it('counts the subcontractors in the chain over the recorded levels', async () => {
    await patchProject({
      contractRole: 'main-contractor',
      contractValueExclVatEur: 4_000,
      subcontractingLevels: 0,
      priorNotice: false,
    });
    const client = await addParty({ role: 'client', name: 'Owner (synthetic)' });
    const own = await addParty({
      role: 'main-contractor',
      parentId: client,
      name: 'Synthetic Builders',
      ownCompany: true,
    });
    expect(await declaration()).toMatchObject({ reason: 'below-threshold' });

    // One direct subcontractor below €5,000: still exempt.
    const direct = await addParty({ role: 'subcontractor', parentId: own, name: 'Roofer (synth)' });
    expect(await declaration()).toMatchObject({ state: 'not-applicable' });

    // One direct subcontractor with its own: unclear below €5,000.
    await addParty({ role: 'subcontractor', parentId: direct, name: 'Gutters (synth)' });
    expect(await declaration()).toMatchObject({
      state: 'unknown',
      reason: 'subcontractor-count-unclear',
      nextAction: 'ask-adviser',
    });

    // Two direct subcontractors: no exemption at any amount.
    await addParty({ role: 'subcontractor', parentId: own, name: 'Electrics (synth)' });
    expect(await declaration()).toMatchObject({
      state: 'required',
      reason: 'several-subcontractors',
    });
  });

  it('keeps counting a subcontractor whose contract ended', async () => {
    await patchProject({
      contractRole: 'main-contractor',
      contractValueExclVatEur: 4_000,
      priorNotice: false,
    });
    const client = await addParty({ role: 'client', name: 'Owner (synthetic)' });
    const own = await addParty({
      role: 'main-contractor',
      parentId: client,
      name: 'Synthetic Builders',
      ownCompany: true,
    });
    for (const name of ['Old (synth)', 'Older (synth)'])
      await addParty({ role: 'subcontractor', parentId: own, name, endsOn: '2026-12-01' });
    expect(await declaration()).toMatchObject({ reason: 'several-subcontractors' });
  });

  it('reads the role from the chain when it records the company, not the project field', async () => {
    // ADR 0042 amendment of 4 December 2026: the project's role is hidden once the chain records
    // the company, so a value left in it is no conflict to reconcile.
    await patchProject({ contractRole: 'subcontractor', contractValueExclVatEur: 50_000 });
    const client = await addParty({ role: 'client', name: 'Owner (synthetic)' });
    await addParty({
      role: 'main-contractor',
      parentId: client,
      name: 'Synthetic Builders',
      ownCompany: true,
    });
    expect(await declaration()).toMatchObject({
      state: 'required',
      reason: 'threshold-reached',
    });
  });

  it('stays unknown when the chain records the company as the client', async () => {
    await patchProject({ contractRole: 'main-contractor', contractValueExclVatEur: 50_000 });
    await addParty({ role: 'client', name: 'Synthetic Builders', ownCompany: true });
    expect(await declaration()).toMatchObject({
      state: 'unknown',
      reason: 'contract-role-conflict',
      nextAction: 'record-contract-and-chain',
    });
  });

  it('does not fall back to the levels when the chain does not record the company', async () => {
    await patchProject({
      contractRole: 'main-contractor',
      contractValueExclVatEur: 4_000,
      subcontractingLevels: 0,
      priorNotice: false,
    });
    const client = await addParty({ role: 'client', name: 'Owner (synthetic)' });
    await addParty({ role: 'main-contractor', parentId: client, name: 'Other builder (synth)' });
    expect(await declaration()).toMatchObject({ reason: 'subcontractors-unknown' });
  });

  it('gives the company as subcontractor the duty to inform its contractor', async () => {
    await patchProject({ contractRole: 'subcontractor', subcontractingLevels: 1 });
    expect(await declaration()).toMatchObject({
      state: 'required',
      reason: 'engaged-subcontractor',
      nextAction: 'inform-contractor-before-subcontracting',
    });
  });

  it('shows supervisors their own sites only and refuses workers', async () => {
    await patchProject({ contractRole: 'main-contractor', contractValueExclVatEur: 50_000 });
    expect(await declaration(supervisor)).toMatchObject({ state: 'required' });
    expect((await call(`/api/v1/compliance?date=${DAY}`, { cookie: worker })).status).toBe(403);
    // Only administrators record the project facts.
    expect((await patchProject({ priorNotice: true }, supervisor)).status).toBe(403);
    expect((await patchProject({ priorNotice: true }, worker)).status).toBe(403);
  });
});
