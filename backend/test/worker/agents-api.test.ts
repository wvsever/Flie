import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { MemoryRateLimiter } from '../../src/worker/rate-limit';
import { ROUTE_TABLE, isAgentRoute, isCustomerRoute, type RouteId } from '../../src/worker/routes';
import { call, DEMO, json, resetDatabase, signIn, type EnvOverrides } from '../support/api';

// ADR 0071, step 1: the company's agents, their keys and the few fields they may read.
const EMPLOYER = {
  own: '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01',
  roofing: '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02',
};
const WORKER = {
  sam: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01',
  robin: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02',
};
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const WORKSITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

interface Agent {
  id: string;
  state: string;
  version: number;
  lastUsedAt: string | null;
  keyExpiresAt: string;
}
interface Created {
  agent: Agent;
  key: string | null;
}

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const fields = {
  displayName: 'Office assistant',
  companyPapers: true,
  workerPapers: false,
  keyDays: 90,
  sharingConfirmed: true,
};
const make = (body: Record<string, unknown> = {}, cookie: string | null = admin) =>
  call('/api/v1/agents', {
    method: 'POST',
    cookie,
    body: { id: crypto.randomUUID(), ...fields, ...body },
  });
async function made(body: Record<string, unknown> = {}): Promise<{ agent: Agent; key: string }> {
  const response = await make(body);
  expect(response.status, await response.clone().text()).toBe(201);
  const created = await json<Created>(response);
  if (created.key === null) throw new Error('no key');
  return { agent: created.agent, key: created.key };
}
const as = (key: string, path = '/api/v1/agent/self', overrides?: EnvOverrides) =>
  call(path, {
    headers: { authorization: `Bearer ${key}` },
    ...(overrides === undefined ? {} : { env: overrides }),
  });
const post = (path: string, body: unknown, cookie: string | null = admin) =>
  call(path, { method: 'POST', cookie, body });
const reason = async (response: Response): Promise<string | undefined> =>
  (await json<{ reason?: string }>(response)).reason;

describe('making and ending an agent', () => {
  it('shows the key once, keeps only its hash and audits no key', async () => {
    const id = crypto.randomUUID();
    const first = await make({ id });
    expect(first.status).toBe(201);
    const { agent, key } = await json<Created>(first);
    expect(key).toMatch(/^flie_agent_[A-Za-z0-9_-]{43}$/);
    expect(agent).toMatchObject({ state: 'active', version: 1, lastUsedAt: null });

    const again = await make({ id });
    expect(again.status).toBe(200);
    expect((await json<Created>(again)).key).toBeNull();
    const other = await make({ id, workerPapers: true });
    expect(other.status).toBe(409);
    expect(await reason(other)).toBe('mutation-reused');

    const list = await call('/api/v1/agents', { cookie: admin });
    const rows = await env.DB.prepare('SELECT * FROM agents').all();
    const audit = await env.DB.prepare(
      "SELECT * FROM audit_events WHERE resource_type = 'agent'",
    ).all();
    expect(audit.results).toHaveLength(1);
    const hash = (rows.results[0] as { key_hash: string }).key_hash;
    expect(hash).toMatch(/^[0-9a-f]{64}$/);
    const stored = JSON.stringify([rows.results, audit.results]);
    expect(stored).not.toContain((key ?? '').slice('flie_agent_'.length));
    expect(await list.text()).not.toContain(hash);
  });

  it('is for administrators only', async () => {
    const { agent } = await made();
    for (const role of ['supervisor', 'employee'] as const) {
      const cookie = await signIn(DEMO[role]);
      expect((await call('/api/v1/agents', { cookie })).status).toBe(403);
      expect((await make({}, cookie)).status).toBe(403);
      expect((await post(`/api/v1/agents/${agent.id}/key`, { version: 1 }, cookie)).status).toBe(
        403,
      );
      expect((await post(`/api/v1/agents/${agent.id}/revoke`, {}, cookie)).status).toBe(403);
    }
    expect((await make({}, null)).status).toBe(401);
  });

  it('refuses an agent without a permission, a confirmation or a sensible period', async () => {
    const wrong: Record<string, unknown>[] = [
      { displayName: ' ' },
      { displayName: 'x'.repeat(61) },
      { companyPapers: false },
      { companyPapers: 'yes' },
      { keyDays: 0 },
      { keyDays: 366 },
      { keyDays: 1.5 },
      { sharingConfirmed: false },
      { id: 'nope' },
    ];
    for (const body of wrong) expect((await make(body)).status, JSON.stringify(body)).toBe(422);
    const { agent } = await made({ keyDays: undefined });
    const days = (Date.parse(agent.keyExpiresAt) - Date.now()) / 86_400_000;
    expect(Math.round(days)).toBe(90);
  });

  it('allows five agents, also when six are asked for at once', async () => {
    const answers = await Promise.all(Array.from({ length: 6 }, () => make()));
    expect(answers.map((a) => a.status).sort()).toEqual([201, 201, 201, 201, 201, 409]);
    const { agents } = await json<{ agents: Agent[] }>(
      await call('/api/v1/agents', { cookie: admin }),
    );
    await post(`/api/v1/agents/${agents[0]?.id ?? ''}/revoke`, {});
    expect((await make()).status).toBe(201);
  });

  it('stops an old key, a revoked agent and an ended key on the next request', async () => {
    const { agent, key } = await made();
    expect((await as(key)).status).toBe(200);
    const replaced = await post(`/api/v1/agents/${agent.id}/key`, { version: 1, keyDays: 30 });
    expect(replaced.status).toBe(200);
    const next = (await json<Created>(replaced)).key ?? '';
    expect((await as(key)).status).toBe(401);
    expect((await as(next)).status).toBe(200);
    const stale = await post(`/api/v1/agents/${agent.id}/key`, { version: 1 });
    expect(await reason(stale)).toBe('stale-version');

    await env.DB.prepare('UPDATE agents SET key_expires_at = ?')
      .bind(new Date(Date.now() - 1000).toISOString())
      .run();
    expect((await as(next)).status).toBe(401);
    const list = await json<{ agents: Agent[] }>(await call('/api/v1/agents', { cookie: admin }));
    expect(list.agents[0]?.state).toBe('expired');

    const third =
      (await json<Created>(await post(`/api/v1/agents/${agent.id}/key`, { version: 2 }))).key ?? '';
    expect((await as(third)).status).toBe(200);
    const revoked = await post(`/api/v1/agents/${agent.id}/revoke`, {});
    expect(await json<Agent>(revoked)).toMatchObject({ state: 'revoked', version: 4 });
    expect((await as(third)).status).toBe(401);
    const twice = await post(`/api/v1/agents/${agent.id}/revoke`, {});
    expect(await json<Agent>(twice)).toMatchObject({ state: 'revoked', version: 4 });
    const afterwards = await post(`/api/v1/agents/${agent.id}/key`, { version: 4 });
    expect(await reason(afterwards)).toBe('agent-revoked');

    const audit = await env.DB.prepare(
      "SELECT action FROM audit_events WHERE resource_type = 'agent' ORDER BY rowid",
    ).all<{ action: string }>();
    expect(audit.results.map((row) => row.action)).toEqual([
      'agent.created',
      'agent.key-replaced',
      'agent.key-replaced',
      'agent.revoked',
    ]);
  });

  it('makes no agent and honours no key on a demo', async () => {
    const { agent, key } = await made();
    for (const DEMO_MODE of ['public-demo', 'authenticated-demo']) {
      const overrides = { DEMO_MODE };
      const body = { id: crypto.randomUUID(), ...fields };
      const create = await call('/api/v1/agents', {
        method: 'POST',
        cookie: admin,
        body,
        env: overrides,
      });
      expect(create.status).toBe(403);
      const rekey = await call(`/api/v1/agents/${agent.id}/key`, {
        method: 'POST',
        cookie: admin,
        body: { version: 1 },
        env: overrides,
      });
      expect(rekey.status).toBe(403);
      expect((await as(key, '/api/v1/agent/self', overrides)).status).toBe(401);
    }
  });
});

describe('the agent boundary', () => {
  const PUBLIC_2XX: ReadonlySet<RouteId> = new Set<RouteId>([
    'health',
    'company.get',
    'session.get',
    'session.delete',
    'auth.methods',
    'dev.members',
  ]);
  const concrete = (path: string, agentId: string): string => {
    const ids: Readonly<Record<string, string>> = {
      agents: agentId,
      projects: PROJECT,
      worksites: WORKSITE,
      workers: WORKER.robin,
      employers: EMPLOYER.roofing,
      members: DEMO.employee,
    };
    return `/api/v1${path
      .replace(':id', ids[path.split('/')[1] ?? ''] ?? crypto.randomUUID())
      .replace(/:\w+/g, () => crypto.randomUUID())}`;
  };

  it('gives a key nothing on any other route that an anonymous request lacks', async () => {
    const { agent, key } = await made({ workerPapers: true });
    const others = ROUTE_TABLE.filter((entry) => !isAgentRoute(entry.route));
    expect(others.length).toBeGreaterThan(200);
    const answers = await Promise.all(
      others.map(async (entry) => {
        const path = concrete(entry.path, agent.id);
        const body = entry.method === 'GET' ? undefined : {};
        const headers = { authorization: `Bearer ${key}` };
        const [asAgent, anonymous] = await Promise.all([
          call(path, { method: entry.method, body, headers }),
          call(path, { method: entry.method, body }),
        ]);
        return { entry, asAgent, anonymous };
      }),
    );
    for (const { entry, asAgent, anonymous } of answers) {
      const label = `${entry.method} ${entry.path} (${entry.route})`;
      expect(asAgent.status, label).toBe(anonymous.status);
      expect(asAgent.ok, label).toBe(PUBLIC_2XX.has(entry.route));
      if (entry.route === 'session.get') expect(await json(asAgent)).toEqual({ user: null });
    }
    expect((await as(key)).status).toBe(200);
  });

  it('keeps agent routes apart, and refuses every session on them', async () => {
    const { agent } = await made();
    const agentRoutes = ROUTE_TABLE.filter((entry) => isAgentRoute(entry.route));
    // The whole list: a new one is a decision (ADR 0071), never a side effect.
    expect(agentRoutes.map((entry) => `${entry.method} ${entry.path}`).sort()).toEqual([
      'GET /agent/papers',
      'GET /agent/proposals',
      'GET /agent/self',
      'POST /agent/mcp',
      'POST /agent/proposals',
      'POST /agent/proposals/:id/withdraw',
    ]);
    for (const entry of ROUTE_TABLE)
      expect(isAgentRoute(entry.route), entry.path).toBe(entry.path.startsWith('/agent/'));
    for (const entry of agentRoutes) {
      expect(isCustomerRoute(entry.route)).toBe(false);
      const path = concrete(entry.path, agent.id);
      const body = entry.method === 'GET' ? undefined : {};
      expect((await call(path, { method: entry.method, body })).status).toBe(401);
      for (const role of ['admin', 'supervisor', 'employee'] as const) {
        const cookie = await signIn(DEMO[role]);
        expect((await call(path, { method: entry.method, body, cookie })).status, role).toBe(401);
      }
    }
  });

  it('refuses a wrong, malformed or misplaced key', async () => {
    const { key } = await made();
    const wrong = `flie_agent_${'A'.repeat(43)}`;
    for (const authorization of [`Bearer ${wrong}`, 'Bearer x', key, `Basic ${key}`, 'Bearer'])
      expect(
        (await call('/api/v1/agent/self', { headers: { authorization } })).status,
        authorization.slice(0, 8),
      ).toBe(401);
    expect((await call(`/api/v1/agent/self?key=${key}`)).status).toBe(401);
    expect(
      (await call('/api/v1/agent/self', { cookie: `__Host-flie_session=${key}` })).status,
    ).toBe(401);
  });

  it('limits an agent, reads included, each on its own, also without the third binding', async () => {
    const [one, two] = [await made(), await made()];
    const limiter = new MemoryRateLimiter(
      {
        auth: { limit: 3, periodSeconds: 60 },
        mutation: { limit: 3, periodSeconds: 60 },
        agent: { limit: 3, periodSeconds: 60 },
      },
      () => 0,
    );
    const AGENT_RATE_LIMIT: RateLimit = {
      limit: async ({ key }) => ({ success: await limiter.allow('agent', key) }),
    };
    for (let i = 0; i < 3; i += 1)
      expect((await as(one.key, undefined, { AGENT_RATE_LIMIT })).status).toBe(200);
    const refused = await as(one.key, undefined, { AGENT_RATE_LIMIT });
    expect(refused.status).toBe(429);
    expect(refused.headers.get('retry-after')).toBe('60');
    expect((await as(two.key, undefined, { AGENT_RATE_LIMIT })).status).toBe(200);
    const noted = await env.DB.prepare('SELECT count(*) AS n FROM rate_limit_refusals').first();
    expect(noted).toEqual({ n: 0 });

    const fallback = { AGENT_RATE_LIMIT: undefined };
    const statuses: number[] = [];
    // 121 requests cannot fit in two minute windows of 60.
    for (let i = 0; i < 121; i += 1) statuses.push((await as(two.key, undefined, fallback)).status);
    expect(statuses).toContain(429);
  });

  it('notes the use of a key at most once an hour', async () => {
    const { agent, key } = await made();
    const used = async (): Promise<string | null> =>
      (await env.DB.prepare('SELECT last_used_at AS at FROM agents WHERE id = ?')
        .bind(agent.id)
        .first<string>('at')) ?? null;
    await as(key);
    const first = await used();
    expect(first).not.toBeNull();
    await as(key);
    expect(await used()).toBe(first);
    const earlier = new Date(Date.now() - 3_700_000).toISOString();
    await env.DB.prepare('UPDATE agents SET last_used_at = ?').bind(earlier).run();
    await as(key);
    expect(await used()).not.toBe(earlier);
  });
});

describe('what an agent reads', () => {
  interface Papers {
    today: string;
    companies: { id: string; name: string }[];
    workers: { id: string; name: string; employerName: string }[];
    papers: Record<string, unknown>[];
  }
  const papers = async (key: string): Promise<Papers> => {
    const response = await as(key, '/api/v1/agent/papers');
    expect(response.status).toBe(200);
    return json<Papers>(response);
  };
  const add = async (body: Record<string, unknown>): Promise<void> => {
    const response = await post('/api/v1/dossier-documents', {
      id: crypto.randomUUID(),
      validFrom: '2026-01-01',
      note: 'SECRET NOTE',
      checkedOn: '2026-01-02',
      ...body,
    });
    expect(response.status, await response.clone().text()).toBe(201);
  };

  beforeEach(async () => {
    await add({ employerId: EMPLOYER.roofing, kind: 'liability-insurance', reference: 'POLICY-1' });
    await add({ employerId: EMPLOYER.own, kind: 'liability-insurance', reference: 'OWN-POLICY' });
    await add({ workerId: WORKER.robin, kind: 'a1', reference: 'A1-1', issuingCountry: 'PL' });
  });

  it('shows only subcontractors and their papers for company papers', async () => {
    // Kinds added after ADR 0071 was accepted stay with people (BC36).
    await add({ employerId: EMPLOYER.roofing, kind: 'recognition', reference: 'RECOGNITION-1' });
    const { key } = await made();
    const seen = await papers(key);
    expect(seen.companies.map((c) => c.id)).toContain(EMPLOYER.roofing);
    expect(seen.companies.map((c) => c.id)).not.toContain(EMPLOYER.own);
    expect(seen.workers).toEqual([]);
    expect(seen.papers).toEqual([
      {
        id: expect.any(String) as string,
        companyId: EMPLOYER.roofing,
        workerId: null,
        kind: 'liability-insurance',
        label: null,
        reference: 'POLICY-1',
        issuingCountry: null,
        validFrom: '2026-01-01',
        validUntil: null,
      },
    ]);
    expect(JSON.stringify(seen)).not.toMatch(/SECRET|checked/);
  });

  it('shows only workers and their papers for worker papers', async () => {
    const { key } = await made({ companyPapers: false, workerPapers: true });
    const seen = await papers(key);
    expect(seen.companies).toEqual([]);
    const robin = seen.workers.find((w) => w.id === WORKER.robin);
    expect(Object.keys(robin ?? {}).sort()).toEqual(['employerName', 'id', 'name']);
    expect(seen.papers.map((p) => p['reference'])).toEqual(['A1-1']);
    expect(JSON.stringify(seen)).not.toMatch(/SECRET|checked/);
  });

  it('leaves out workers who left, and includes those who start within 30 days', async () => {
    const { key } = await made({ workerPapers: true });
    const { today } = await papers(key);
    const day = (n: number): string =>
      new Date(Date.parse(today) + n * 86_400_000).toISOString().slice(0, 10);
    const engage = (from: string, to: string | null): Promise<unknown> =>
      env.DB.prepare('UPDATE engagements SET starts_on = ?, ends_on = ? WHERE worker_id = ?')
        .bind(from, to, WORKER.robin)
        .run();
    const listed = async (): Promise<boolean> =>
      (await papers(key)).workers.some((w) => w.id === WORKER.robin);
    await engage(day(30), null);
    expect(await listed()).toBe(true);
    await engage(day(31), null);
    expect(await listed()).toBe(false);
    await engage(day(-90), day(-1));
    expect(await listed()).toBe(false);
    expect((await papers(key)).papers.map((p) => p['reference'])).toEqual(['POLICY-1']);
  });
});
