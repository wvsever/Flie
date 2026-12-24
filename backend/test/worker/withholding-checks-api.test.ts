import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC3, ADR 0041: counterparty withholding checks recorded by hand. Administrators record what
// the official service reported; supervisors and workers are refused. Append-only, audited, and
// nothing is computed, cleared or sent to any service.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const ROOFER = '0876543270';
const ELECTRICIAN = '0102030439';
const OWN = '0123456749';

interface Check {
  id: string;
  companyNumber: string;
  counterpartyName: string | null;
  checkedAt: string;
  outcome: string;
  evidenceReference: string | null;
  projectId: string | null;
  checkedBy: string;
  checkedByName: string;
  recordedAt: string;
}
interface Listing {
  checks: Check[];
  counterparties: { companyNumber: string; name: string; projectIds: string[] }[];
  projects: { id: string; label: string; active: boolean }[];
  staleAfterDays: number;
  settingsVersion: number;
}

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

/** A minutes-ago instant, so the check is never in the server's future. */
const ago = (minutes: number): string => new Date(Date.now() - minutes * 60_000).toISOString();

const roofer = {
  companyNumber: '0876.543.270',
  counterpartyName: 'Roofing Example (synthetic)',
  outcome: 'no-obligation',
  evidenceReference: 'SYNTH-CHECK-0001',
};

async function record(body: Record<string, unknown>, cookie = admin, id = crypto.randomUUID()) {
  return call('/api/v1/withholding-checks', {
    method: 'POST',
    cookie,
    body: { id, checkedAt: ago(10), ...body },
  });
}

async function created(response: Response, status = 201): Promise<Check> {
  expect(response.status, await response.clone().text()).toBe(status);
  return (await json<{ check: Check }>(response)).check;
}

const reason = async (response: Response): Promise<string | undefined> =>
  (await json<{ reason?: string }>(response)).reason;

async function chain(): Promise<void> {
  const now = '2026-11-01T08:00:00Z';
  const party = (
    id: string,
    parent: string | null,
    role: string,
    name: string,
    number: string | null,
    own: number,
  ) =>
    env.DB.prepare(
      `INSERT INTO project_chain_parties (id, project_id, parent_id, role, name, company_number,
         own_company, declaration_status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    ).bind(
      id,
      PROJECT,
      parent,
      role,
      name,
      number,
      own,
      role === 'client' ? null : 'not-declared',
      now,
      now,
    );
  const client = crypto.randomUUID();
  const main = crypto.randomUUID();
  const sub = crypto.randomUUID();
  await env.DB.batch([
    party(client, null, 'client', 'Client (synthetic)', '0202239951', 0),
    party(main, client, 'main-contractor', 'Own company (synthetic)', OWN, 1),
    party(sub, main, 'subcontractor', 'Roofing Example (synthetic)', ROOFER, 0),
    party(
      crypto.randomUUID(),
      main,
      'subcontractor',
      'Electrics Example (synthetic)',
      ELECTRICIAN,
      0,
    ),
    // Hired by a subcontractor, not by the company: not the company's counterparty.
    party(
      crypto.randomUUID(),
      sub,
      'subcontractor',
      'Gutters Example (synthetic)',
      '0417497106',
      0,
    ),
  ]);
}

describe('withholding checks', () => {
  it('records a check with who checked and when it was stored, and audits without the evidence', async () => {
    const before = new Date().toISOString();
    const check = await created(await record(roofer));
    expect(check).toMatchObject({
      companyNumber: ROOFER,
      outcome: 'no-obligation',
      evidenceReference: 'SYNTH-CHECK-0001',
      checkedBy: DEMO.admin,
      checkedByName: 'Alex Admin (demo)',
    });
    expect(check.recordedAt >= before).toBe(true);
    // The response carries no amount and no payment status.
    expect(Object.keys(check).sort()).toEqual(
      [
        'checkedAt',
        'checkedBy',
        'checkedByName',
        'companyNumber',
        'counterpartyName',
        'evidenceReference',
        'id',
        'outcome',
        'projectId',
        'recordedAt',
      ].sort(),
    );

    const audit = await env.DB.prepare(
      "SELECT action, actor_user_id, resource_id, metadata FROM audit_events WHERE resource_type = 'withholding-check'",
    ).all<{ action: string; actor_user_id: string; resource_id: string; metadata: string }>();
    expect(audit.results).toHaveLength(1);
    expect(audit.results[0]).toMatchObject({
      action: 'withholding-check.recorded',
      actor_user_id: DEMO.admin,
      resource_id: check.id,
    });
    const metadata = JSON.parse(audit.results[0]?.metadata ?? '{}') as Record<string, unknown>;
    expect(metadata).toEqual({ companyNumber: ROOFER, outcome: 'no-obligation', projectId: null });
  });

  it('records a one-tap check that reported an answer without evidence', async () => {
    const check = await created(
      await record({ ...roofer, outcome: 'obligation', evidenceReference: null }),
    );
    expect(check).toMatchObject({ outcome: 'obligation', evidenceReference: null });
  });

  it('takes who checked from the session, never from the body', async () => {
    const check = await created(
      await record({ ...roofer, checkedBy: DEMO.supervisor, recordedAt: '2020-01-01T00:00:00Z' }),
    );
    expect(check.checkedBy).toBe(DEMO.admin);
    expect(check.recordedAt).not.toBe('2020-01-01T00:00:00Z');
  });

  it('lists the latest check per counterparty, the hired companies and the default stale period', async () => {
    await chain();
    await created(
      await record({
        ...roofer,
        outcome: 'unavailable',
        evidenceReference: null,
        checkedAt: ago(90),
      }),
    );
    const newest = await created(await record({ ...roofer, checkedAt: ago(30) }));
    // Recorded later, but checked earlier: not the latest.
    await created(
      await record({
        ...roofer,
        outcome: 'obligation',
        evidenceReference: 'SYNTH-OLD',
        checkedAt: ago(600),
      }),
    );
    const listing = await json<Listing>(
      await call('/api/v1/withholding-checks', { cookie: admin }),
    );
    // The law looks at the day of payment, so the default marks a check stale after one day.
    expect(listing.staleAfterDays).toBe(1);
    expect(listing.settingsVersion).toBe(0);
    expect(listing.checks.map((c) => c.id)).toEqual([newest.id]);
    // The companies the company hired; not the client, not itself, not a sub-subcontractor.
    // With each, the project whose chain holds it, which a check can name as its purpose.
    expect(listing.counterparties).toEqual([
      { companyNumber: ELECTRICIAN, name: 'Electrics Example (synthetic)', projectIds: [PROJECT] },
      { companyNumber: ROOFER, name: 'Roofing Example (synthetic)', projectIds: [PROJECT] },
    ]);
    expect(listing.projects.find((project) => project.id === PROJECT)).toMatchObject({
      active: true,
    });

    const history = await json<Listing>(
      await call(`/api/v1/withholding-checks?companyNumber=${ROOFER}`, { cookie: admin }),
    );
    expect(history.checks.map((c) => c.outcome)).toEqual([
      'no-obligation',
      'unavailable',
      'obligation',
    ]);
    const malformed = await call('/api/v1/withholding-checks?companyNumber=123', { cookie: admin });
    expect(malformed.status).toBe(422);
  });

  it('lists employers with an enterprise number as counterparties, not the own company', async () => {
    // ADR 0041 amendment of 4 December 2026: a number recorded once for official attendance.
    const SUB_EMPLOYER = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02';
    const OWN_EMPLOYER = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
    for (const [employer, number] of [
      [SUB_EMPLOYER, ROOFER],
      [OWN_EMPLOYER, OWN],
    ] as const) {
      const saved = await call(`/api/v1/employers/${employer}/official-number`, {
        method: 'PUT',
        cookie: admin,
        body: { kind: 'enterprise', number },
      });
      expect(saved.status).toBe(200);
    }
    const listing = await json<Listing>(
      await call('/api/v1/withholding-checks', { cookie: admin }),
    );
    // Known only as an employer: no project links it, which the page notes.
    expect(listing.counterparties).toEqual([
      { companyNumber: ROOFER, name: 'Example Roofing Subcontractor (demo)', projectIds: [] },
    ]);
    // Supervisors and workers never see them.
    for (const cookie of [supervisor, employee])
      expect((await call('/api/v1/withholding-checks', { cookie })).status).toBe(403);
  });

  it('records the project a check is for, which must exist, and audits it', async () => {
    // ADR 0041 update of 5 December 2026: from 1 January 2027 a consultation must be justified.
    const check = await created(await record({ ...roofer, projectId: PROJECT }));
    expect(check.projectId).toBe(PROJECT);
    const audit = await env.DB.prepare('SELECT metadata FROM audit_events WHERE resource_id = ?')
      .bind(check.id)
      .first<{ metadata: string }>();
    expect(JSON.parse(audit?.metadata ?? '{}')).toMatchObject({ projectId: PROJECT });
    const listing = await json<Listing>(
      await call(`/api/v1/withholding-checks?companyNumber=${ROOFER}`, { cookie: admin }),
    );
    expect(listing.checks[0]?.projectId).toBe(PROJECT);

    // An unknown project is refused as an invalid field, and nothing is stored.
    const unknown = await record({ ...roofer, projectId: crypto.randomUUID() });
    expect(unknown.status).toBe(422);
    expect(await json(unknown)).toMatchObject({ field: 'projectId', reason: 'unknown' });
    const malformed = await record({ ...roofer, projectId: 'not a project' });
    expect(malformed.status).toBe(422);
    expect(await json(malformed)).toMatchObject({ field: 'projectId', reason: 'format' });

    // Without a project, a check is still recorded: advice, never a block.
    expect((await created(await record({ ...roofer, projectId: null }))).projectId).toBeNull();
    const count = await env.DB.prepare('SELECT count(*) AS n FROM withholding_checks').first<{
      n: number;
    }>();
    expect(count?.n).toBe(2);
  });

  it('answers a replay with its project, and refuses the same id for another project', async () => {
    const id = crypto.randomUUID();
    const body = { ...roofer, checkedAt: ago(5), projectId: PROJECT };
    const first = await created(await record(body, admin, id));
    const again = await created(await record(body, admin, id), 200);
    expect(again).toEqual(first);
    const without = await record({ ...body, projectId: null }, admin, id);
    expect(without.status).toBe(409);
    expect(await reason(without)).toBe('mutation-reused');
    const count = await env.DB.prepare(
      "SELECT count(*) AS n FROM audit_events WHERE action = 'withholding-check.recorded'",
    ).first<{ n: number }>();
    expect(count?.n).toBe(1);
  });

  it('answers a replay with the stored check and refuses an id reused for another check', async () => {
    const id = crypto.randomUUID();
    const body = { ...roofer, checkedAt: ago(5) };
    const first = await created(await record(body, admin, id));
    const again = await created(await record(body, admin, id), 200);
    expect(again).toEqual(first);
    const reused = await record({ ...body, outcome: 'obligation' }, admin, id);
    expect(reused.status).toBe(409);
    expect(await reason(reused)).toBe('mutation-reused');
    const count = await env.DB.prepare('SELECT count(*) AS n FROM withholding_checks').first<{
      n: number;
    }>();
    expect(count?.n).toBe(1);
  });

  it('refuses invalid checks: company number, future time, unknown outcome', async () => {
    const cases: [Record<string, unknown>, string, string][] = [
      [{ companyNumber: '0876543271' }, 'companyNumber', 'company-number'],
      [{ checkedAt: new Date(Date.now() + 3_600_000).toISOString() }, 'checkedAt', 'future'],
      [{ checkedAt: '2026-12-03 10:00' }, 'checkedAt', 'instant'],
      [{ evidenceReference: 'x'.repeat(201) }, 'evidenceReference', 'length'],
      [{ outcome: 'cleared' }, 'outcome', 'unknown-outcome'],
    ];
    for (const [change, field, why] of cases) {
      const response = await record({ ...roofer, ...change });
      expect(response.status, JSON.stringify(change)).toBe(422);
      expect(await json(response)).toMatchObject({ field, reason: why });
    }
    const bad = await call('/api/v1/withholding-checks', {
      method: 'POST',
      cookie: admin,
      body: { ...roofer, id: 'not-a-uuid', checkedAt: ago(1) },
    });
    expect(bad.status).toBe(422);
  });

  it('is append-only: no route changes or removes a check', async () => {
    const check = await created(await record(roofer));
    for (const method of ['PATCH', 'DELETE', 'PUT']) {
      const response = await call(`/api/v1/withholding-checks/${check.id}`, {
        method,
        cookie: admin,
        body: { outcome: 'obligation' },
      });
      expect(response.status, method).toBe(404);
    }
    const collection = await call('/api/v1/withholding-checks', {
      method: 'DELETE',
      cookie: admin,
      body: {},
    });
    expect(collection.status).toBe(405);
    const stored = await env.DB.prepare('SELECT outcome FROM withholding_checks WHERE id = ?')
      .bind(check.id)
      .first<{ outcome: string }>();
    expect(stored?.outcome).toBe('no-obligation');
  });

  it('saves the stale period against its version, audited', async () => {
    const path = '/api/v1/withholding-check-settings';
    expect(await json(await call(path, { cookie: admin }))).toEqual({
      staleAfterDays: 1,
      version: 0,
    });
    const saved = await call(path, {
      method: 'PUT',
      cookie: admin,
      body: { staleAfterDays: 30, version: 0 },
    });
    expect(saved.status).toBe(200);
    expect(await json(saved)).toEqual({ staleAfterDays: 30, version: 1 });
    const stale = await call(path, {
      method: 'PUT',
      cookie: admin,
      body: { staleAfterDays: 14, version: 0 },
    });
    expect(stale.status).toBe(409);
    const outOfRange = await call(path, {
      method: 'PUT',
      cookie: admin,
      body: { staleAfterDays: 0, version: 1 },
    });
    expect(outOfRange.status).toBe(422);
    const listing = await json<Listing>(
      await call('/api/v1/withholding-checks', { cookie: admin }),
    );
    expect(listing).toMatchObject({ staleAfterDays: 30, settingsVersion: 1 });
    const audit = await env.DB.prepare(
      "SELECT count(*) AS n FROM audit_events WHERE action = 'withholding-check-settings.update'",
    ).first<{ n: number }>();
    expect(audit?.n).toBe(1);
  });

  it('refuses supervisors and workers on every route, and answers 401 signed out', async () => {
    const existing = await created(await record(roofer));
    for (const cookie of [supervisor, employee]) {
      const requests: [string, string, unknown][] = [
        ['GET', '/api/v1/withholding-checks', undefined],
        ['GET', `/api/v1/withholding-checks?companyNumber=${ROOFER}`, undefined],
        [
          'POST',
          '/api/v1/withholding-checks',
          { ...roofer, id: crypto.randomUUID(), checkedAt: ago(1) },
        ],
        [
          'POST',
          '/api/v1/withholding-checks',
          { ...roofer, id: crypto.randomUUID(), checkedAt: ago(1), projectId: PROJECT },
        ],
        // Replaying another member's check id is refused like any other write.
        [
          'POST',
          '/api/v1/withholding-checks',
          { ...roofer, id: existing.id, checkedAt: existing.checkedAt },
        ],
        ['GET', '/api/v1/withholding-check-settings', undefined],
        ['PUT', '/api/v1/withholding-check-settings', { staleAfterDays: 3, version: 0 }],
      ];
      for (const [method, path, body] of requests) {
        const response = await call(path, { method, cookie, body });
        expect(response.status, `${method} ${path}`).toBe(403);
      }
    }
    for (const path of ['/api/v1/withholding-checks', '/api/v1/withholding-check-settings'])
      expect((await call(path)).status).toBe(401);
    const count = await env.DB.prepare('SELECT count(*) AS n FROM withholding_checks').first<{
      n: number;
    }>();
    expect(count?.n).toBe(1);
    const settings = await env.DB.prepare(
      'SELECT count(*) AS n FROM withholding_check_settings',
    ).first<{
      n: number;
    }>();
    expect(settings?.n).toBe(0);
  });
});

describe('asking RSZ’s service (BC34, ADR 0081)', () => {
  const MOCK = { env: { OFFICIAL_ATTENDANCE_MOCK: 'enabled' } } as const;
  const consult = (body: unknown, cookie = admin, overrides: object = MOCK): Promise<Response> =>
    call('/api/v1/withholding-consultations', { method: 'POST', cookie, body, ...overrides });
  const service = async (overrides: object): Promise<string | null> =>
    (
      await json<{ service: string | null }>(
        await call('/api/v1/withholding-checks', { cookie: admin, ...overrides }),
      )
    ).service;

  it('is off unless configured, and the listing says so', async () => {
    expect(await service({})).toBeNull();
    expect(await service(MOCK)).toBe('mock');
    const off = await consult({ companyNumber: ROOFER }, admin, {});
    expect(off.status).toBe(409);
    expect(await reason(off)).toBe('billretainment-off');
  });

  it('answers for one company and stores nothing', async () => {
    const count = async (): Promise<unknown> =>
      env.DB.prepare(
        'SELECT (SELECT count(*) FROM withholding_checks) AS checks, (SELECT count(*) FROM audit_events) AS audits',
      ).first();
    const before = await count();
    const answer = await json(await consult({ companyNumber: 'BE 0123.456.749' }));
    expect(answer).toMatchObject({
      mode: 'mock',
      companyNumber: OWN,
      outcome: 'read',
      status: { social: { situation: 'obligation', percentage: 35 }, tax: { percentage: 15 } },
    });
    expect(await count()).toEqual(before);
    expect((await consult({ companyNumber: '0123456700' })).status).toBe(422);
    expect((await consult(null)).status).toBe(422);
  });

  it('is for administrators only', async () => {
    for (const cookie of [supervisor, employee])
      expect((await consult({ companyNumber: ROOFER }, cookie)).status).toBe(403);
    expect((await consult({ companyNumber: ROOFER }, '')).status).toBe(401);
  });
});
