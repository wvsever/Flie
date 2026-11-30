import { beforeEach, describe, expect, it } from 'vitest';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';

// BC1: the owner's view of obligations per site. Synthetic data; nothing is sent anywhere.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const DEPOT = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03';

interface Overview {
  date: string;
  sites: {
    worksiteId: string;
    evaluations: { obligation: string; state: string; reason: string; nextAction: string }[];
  }[];
  rules: { version: string; instrument: string | null }[];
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

const overview = async (cookie: string) =>
  json<Overview>(await call('/api/v1/compliance', { cookie }));

describe('obligations per site', () => {
  it('cover every open site for an administrator, unknown until a declaration says otherwise', async () => {
    const all = await overview(admin);
    expect(all.sites.map((s) => s.worksiteId).sort()).toEqual([HARBOUR, YARD].sort());
    expect(all.sites.map((s) => s.worksiteId)).not.toContain(DEPOT);
    const harbour = all.sites.find((s) => s.worksiteId === HARBOUR);
    expect(harbour?.evaluations).toEqual([
      expect.objectContaining({
        obligation: 'official-attendance',
        state: 'unknown',
        nextAction: 'record-declaration',
      }),
      expect.objectContaining({
        obligation: 'declaration-of-works',
        state: 'unknown',
        reason: 'rule-not-validated',
      }),
    ]);
    expect(all.rules.map((r) => r.version)).toContain('official-attendance/2024-09-01');

    await call(`/api/v1/worksites/${HARBOUR}/declarations`, {
      method: 'POST',
      cookie: admin,
      body: {
        activity: 'cleaning',
        declarationReference: '1Y1SYNTHETXC0',
        amountExclVatEur: 40_000,
        subcontractingLevels: 0,
        startsOn: '2024-09-01',
      },
    });
    const after = (await overview(admin)).sites.find((s) => s.worksiteId === HARBOUR);
    expect(after?.evaluations[0]).toMatchObject({
      state: 'required',
      reason: 'ciao',
      nextAction: 'workers-register-in-ciao',
    });
  });

  it('show a supervisor only the sites they supervise, and a worker nothing', async () => {
    const sam = await overview(supervisor);
    expect(sam.sites.map((s) => s.worksiteId)).toEqual([HARBOUR]);
    expect((await call('/api/v1/compliance', { cookie: worker })).status).toBe(403);
    expect((await call('/api/v1/compliance')).status).toBe(401);
  });
});
