import { beforeEach, describe, expect, it } from 'vitest';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';

// BC1, ADR 0025 third amendment: two choices each company makes for itself. Whether supervisors
// see a project's contract value, and whether a person's data export lists the kept evaluations
// they kept or recorded a status on. Both are off until an administrator turns them on.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const START = { CIAO_START_DATE: '2099-01-01' } as const;

interface Policy {
  supervisorsSeeContractValue: boolean;
  exportIncludesEvidence: boolean;
  version: number;
}
interface Overview {
  contractValueShown: boolean;
  sites: {
    worksiteId: string;
    inputs: Record<string, unknown>;
    kept: { id: string; stale: boolean; inputs: Record<string, unknown> }[];
  }[];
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

async function policy(cookie = admin): Promise<Response> {
  return call('/api/v1/compliance-policy', { cookie });
}

async function setPolicy(body: Record<string, unknown>, cookie = admin): Promise<Response> {
  return call('/api/v1/compliance-policy', { method: 'PUT', cookie, body });
}

async function projectVersion(): Promise<number> {
  const { projects } = await json<{ projects: { id: string; version: number }[] }>(
    await call('/api/v1/projects', { cookie: admin }),
  );
  return projects.find((p) => p.id === PROJECT)?.version ?? 0;
}

describe('compliance policy', () => {
  it('is off until an administrator saves it, and saves against the version read', async () => {
    expect(await json<Policy>(await policy())).toEqual({
      supervisorsSeeContractValue: false,
      exportIncludesEvidence: false,
      version: 0,
    });
    const saved = await setPolicy({
      supervisorsSeeContractValue: true,
      exportIncludesEvidence: false,
      version: 0,
    });
    expect(saved.status).toBe(200);
    expect(await json(saved)).toEqual({
      supervisorsSeeContractValue: true,
      exportIncludesEvidence: false,
      version: 1,
    });
    // The same version again is stale: someone saved in between.
    const stale = await setPolicy({
      supervisorsSeeContractValue: false,
      exportIncludesEvidence: true,
      version: 0,
    });
    expect(stale.status).toBe(409);
    expect(await json<Policy>(await policy())).toMatchObject({
      supervisorsSeeContractValue: true,
      version: 1,
    });
  });

  it('takes only booleans and a version', async () => {
    const refused: [Record<string, unknown>, string][] = [
      [{ exportIncludesEvidence: false, version: 0 }, 'supervisorsSeeContractValue'],
      [
        { supervisorsSeeContractValue: 'yes', exportIncludesEvidence: false, version: 0 },
        'supervisorsSeeContractValue',
      ],
      [
        { supervisorsSeeContractValue: true, exportIncludesEvidence: 1, version: 0 },
        'exportIncludesEvidence',
      ],
      [{ supervisorsSeeContractValue: true, exportIncludesEvidence: true, version: -1 }, 'version'],
    ];
    for (const [body, field] of refused) {
      const response = await setPolicy(body);
      expect(response.status, JSON.stringify(body)).toBe(422);
      expect(await json(response)).toMatchObject({ field });
    }
    expect((await json<Policy>(await policy())).version).toBe(0);
  });

  it('is read and changed by administrators only', async () => {
    for (const cookie of [supervisor, worker]) {
      expect((await policy(cookie)).status).toBe(403);
      const body = { supervisorsSeeContractValue: true, exportIncludesEvidence: true, version: 0 };
      expect((await setPolicy(body, cookie)).status).toBe(403);
    }
    expect((await call('/api/v1/compliance-policy')).status).toBe(401);
    expect((await json<Policy>(await policy())).version).toBe(0);
  });

  it('shows supervisors the contract value only when the company chose so', async () => {
    await call(`/api/v1/projects/${PROJECT}`, {
      method: 'PATCH',
      cookie: admin,
      body: { version: await projectVersion(), contractValueExclVatEur: 900_000 },
    });
    const id = crypto.randomUUID();
    await call('/api/v1/compliance/evidence', {
      method: 'POST',
      cookie: admin,
      env: START,
      body: { id, worksiteId: HARBOUR, date: '2026-12-01', obligation: 'attendance-ciaw' },
    });
    const read = async (cookie: string): Promise<Overview> =>
      json<Overview>(await call('/api/v1/compliance?date=2026-12-01', { cookie, env: START }));
    const harbour = (overview: Overview) => overview.sites.find((s) => s.worksiteId === HARBOUR);

    // The administrator always sees it.
    const own = await read(admin);
    expect(own.contractValueShown).toBe(true);
    expect(harbour(own)?.inputs['contractValueExclVatCents']).toBe(90_000_000);

    // By default the supervisor sees the other facts, but not the value, current or kept.
    const hidden = await read(supervisor);
    expect(hidden.contractValueShown).toBe(false);
    expect(harbour(hidden)?.inputs).toMatchObject({ projectId: PROJECT });
    expect(harbour(hidden)?.inputs).not.toHaveProperty('contractValueExclVatCents');
    expect(harbour(hidden)?.kept[0]?.inputs).not.toHaveProperty('contractValueExclVatCents');
    expect(JSON.stringify(hidden)).not.toContain('90000000');

    // Staleness is still decided on the value the supervisor does not see.
    await call(`/api/v1/projects/${PROJECT}`, {
      method: 'PATCH',
      cookie: admin,
      body: { version: await projectVersion(), contractValueExclVatEur: 950_000 },
    });
    expect(harbour(await read(supervisor))?.kept[0]?.stale).toBe(true);

    await setPolicy({
      supervisorsSeeContractValue: true,
      exportIncludesEvidence: false,
      version: 0,
    });
    const shown = await read(supervisor);
    expect(shown.contractValueShown).toBe(true);
    expect(harbour(shown)?.inputs['contractValueExclVatCents']).toBe(95_000_000);
    expect(harbour(shown)?.kept[0]?.inputs['contractValueExclVatCents']).toBe(90_000_000);
  });

  it('lists kept evaluations in a person’s export only when the company chose so', async () => {
    await call(`/api/v1/worksites/${HARBOUR}/declarations`, {
      method: 'POST',
      cookie: admin,
      body: {
        activity: 'construction',
        declarationReference: 'SYNTH0000001A',
        amountExclVatEur: 750_000,
        startsOn: '2026-01-01',
        endsOn: null,
      },
    });
    const id = crypto.randomUUID();
    const kept = await json<{ kept: { version: number } }>(
      await call('/api/v1/compliance/evidence', {
        method: 'POST',
        cookie: admin,
        env: START,
        body: { id, worksiteId: HARBOUR, date: '2026-12-01', obligation: 'attendance-ciaw' },
      }),
    );
    await call(`/api/v1/compliance/evidence/${id}/status`, {
      method: 'POST',
      cookie: admin,
      body: {
        mutationId: crypto.randomUUID(),
        version: kept.kept.version,
        status: 'confirmed',
        reference: 'SYNTH-7',
      },
    });
    const exported = async (userId: string) =>
      json<{ sections: Record<string, Record<string, unknown>[]> }>(
        await call(`/api/v1/privacy/export?userId=${userId}`, { cookie: admin }),
      );

    expect((await exported(DEMO.admin)).sections).not.toHaveProperty('complianceEvidence');

    await setPolicy({
      supervisorsSeeContractValue: false,
      exportIncludesEvidence: true,
      version: 0,
    });
    const rows = (await exported(DEMO.admin)).sections['complianceEvidence'];
    expect(rows).toHaveLength(1);
    expect(rows?.[0]).toMatchObject({
      id,
      date: '2026-12-01',
      obligation: 'attendance-ciaw',
      state: 'required',
      status: 'confirmed',
      statusReference: 'SYNTH-7',
    });
    expect(String(rows?.[0]?.['keptAt'])).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    // Someone who neither kept nor recorded it has an empty section.
    expect((await exported(DEMO.employee)).sections['complianceEvidence']).toEqual([]);
  });
});
