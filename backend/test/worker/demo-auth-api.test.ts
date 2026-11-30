import { env } from 'cloudflare:workers';
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import worker from '../../src/worker/index';
import { markDemoEntry } from '../../src/worker/demo';
import { DEMO, call, json, resetDatabase, workerEnv, type EnvOverrides } from '../support/api';

// The authenticated shared demo (DEMO-AUTH, ADR 0016 amendment). Reviewers here sign in through
// the loopback development route; provider sign-in itself is covered in oidc-flow.test.ts.
const AUTH_DEMO: EnvOverrides = { DEMO_MODE: 'authenticated-demo' };
const PUBLIC_HOST = 'https://flie-demo.example.invalid';
const VERSION = 'x-flie-persona-version';

function demoCall(path: string, options: Parameters<typeof call>[1] = {}): Promise<Response> {
  return call(path, { ...options, env: { ...AUTH_DEMO, ...options.env } });
}

async function reviewer(): Promise<string> {
  const response = await demoCall('/api/v1/dev/reviewer', { method: 'POST' });
  expect(response.status).toBe(204);
  return (response.headers.get('set-cookie') ?? '').split(';')[0] ?? '';
}

async function choose(
  cookie: string,
  userId: string,
  expectedVersion: number,
  extra: Record<string, unknown> = {},
): Promise<Response> {
  return demoCall('/api/v1/demo/persona', {
    method: 'POST',
    cookie,
    body: { userId, expectedVersion, ...extra },
  });
}

async function session(cookie: string): Promise<Record<string, unknown>> {
  return json(await demoCall('/api/v1/session', { cookie }));
}

beforeAll(() => {
  // As demo-entry.ts does: only the demo's own entry may run the authenticated demo.
  markDemoEntry();
});
beforeEach(resetDatabase);

describe('authenticated demo sign-in methods', () => {
  it('asks for provider sign-in and offers no one-click members, even on loopback', async () => {
    expect(await json(await demoCall('/api/v1/auth/methods'))).toEqual({
      oidc: false,
      providers: [],
      development: false,
      demo: true,
      demoSignIn: 'reviewer',
      developmentReviewer: true,
    });
    expect((await demoCall('/api/v1/dev/members')).status).toBe(404);
    const oneClick = await demoCall('/api/v1/dev/sign-in', {
      method: 'POST',
      body: { userId: DEMO.admin },
    });
    expect(oneClick.status).toBe(404);
  });

  it('offers the development reviewer only on loopback with the development flag', async () => {
    const hosted = await call('/api/v1/dev/reviewer', {
      method: 'POST',
      origin: PUBLIC_HOST,
      env: AUTH_DEMO,
    });
    expect(hosted.status).toBe(404);
    const flagless = await demoCall('/api/v1/dev/reviewer', {
      method: 'POST',
      env: { DEV_SIGN_IN: undefined },
    });
    expect(flagless.status).toBe(404);
    expect(
      await json(await call('/api/v1/auth/methods', { origin: PUBLIC_HOST, env: AUTH_DEMO })),
    ).toMatchObject({ developmentReviewer: false, demoSignIn: 'reviewer' });
  });

  it('does not offer persona routes outside the authenticated demo', async () => {
    expect((await call('/api/v1/demo/personas')).status).toBe(404);
    expect((await call('/api/v1/dev/reviewer', { method: 'POST' })).status).toBe(404);
  });

  it('refuses a sign-in that carries an invitation', async () => {
    const response = await demoCall('/api/v1/auth/login', {
      method: 'POST',
      body: { invitationToken: 'x'.repeat(43) },
      env: { OIDC_ISSUER: 'https://id.example.invalid', OIDC_CLIENT_ID: 'synthetic-client' },
    });
    expect(response.status).toBe(403);
    expect(await json(response)).toMatchObject({ reason: 'demo-disabled' });
  });
});

describe('a reviewer before choosing a persona', () => {
  it('has a session but no business actor', async () => {
    const cookie = await reviewer();
    expect(await session(cookie)).toEqual({
      user: null,
      demo: { reviewer: true, personaVersion: 0 },
    });
    expect((await demoCall('/api/v1/me/day', { cookie })).status).toBe(401);
    expect((await demoCall('/api/v1/members', { cookie })).status).toBe(401);
  });

  it('lists only active synthetic members, and only to a reviewer', async () => {
    expect((await demoCall('/api/v1/demo/personas')).status).toBe(401);
    const cookie = await reviewer();
    const listed = await json<{ personas: { id: string }[]; current: unknown }>(
      await demoCall('/api/v1/demo/personas', { cookie }),
    );
    expect(listed.personas.map((persona) => persona.id)).toEqual([
      DEMO.admin,
      DEMO.supervisor,
      DEMO.employee,
    ]);
    expect(listed).toMatchObject({ current: null, personaVersion: 0 });
  });

  it('is never recorded in the company audit log', async () => {
    const before = await env.DB.prepare('SELECT COUNT(*) AS n FROM audit_events').first('n');
    const cookie = await reviewer();
    expect((await choose(cookie, DEMO.employee, 0)).status).toBe(200);
    expect(await env.DB.prepare('SELECT COUNT(*) AS n FROM audit_events').first('n')).toBe(before);
    // Only a hash of the identity is kept; a development reviewer has none to keep.
    const stored = await env.DB.prepare('SELECT * FROM demo_reviewers').all();
    expect(Object.keys(stored.results[0] ?? {}).sort()).toEqual([
      'created_at',
      'id',
      'identity_hash',
    ]);
  });
});

describe('choosing a persona', () => {
  it('acts as the chosen member, with the role read from the database', async () => {
    const cookie = await reviewer();
    const chosen = await choose(cookie, DEMO.employee, 0, { role: 'admin' });
    expect(chosen.status).toBe(200);
    expect(await json(chosen)).toEqual({
      user: { id: DEMO.employee, displayName: expect.any(String) as string, role: 'employee' },
      personaVersion: 1,
    });
    expect(await session(cookie)).toMatchObject({
      user: { id: DEMO.employee, role: 'employee' },
      demo: { personaVersion: 1 },
    });
    expect((await demoCall('/api/v1/members', { cookie })).status).toBe(403);
    expect((await demoCall('/api/v1/me/day', { cookie })).status).toBe(200);
  });

  it('switches without signing in again, and the new role applies at once', async () => {
    const cookie = await reviewer();
    await choose(cookie, DEMO.employee, 0);
    const admin = await choose(cookie, DEMO.admin, 1);
    expect(await json(admin)).toMatchObject({ personaVersion: 2, user: { role: 'admin' } });
    expect((await demoCall('/api/v1/members', { cookie })).status).toBe(200);
  });

  it('refuses a deactivated, unknown or malformed choice', async () => {
    const cookie = await reviewer();
    expect((await choose(cookie, DEMO.deactivated, 0)).status).toBe(403);
    expect((await choose(cookie, crypto.randomUUID(), 0)).status).toBe(404);
    const missing = await demoCall('/api/v1/demo/persona', {
      method: 'POST',
      cookie,
      body: { userId: DEMO.admin },
    });
    expect(missing.status).toBe(422);
    expect(await session(cookie)).toMatchObject({ user: null });
  });

  it('refuses a choice made from a tab that missed a newer one', async () => {
    const cookie = await reviewer();
    await choose(cookie, DEMO.employee, 0);
    const stale = await choose(cookie, DEMO.admin, 0);
    expect(stale.status).toBe(409);
    expect(await json(stale)).toMatchObject({ reason: 'persona-changed' });
    expect(await session(cookie)).toMatchObject({ user: { id: DEMO.employee } });
  });

  it('refuses a cross-site choice', async () => {
    const cookie = await reviewer();
    const response = await demoCall('/api/v1/demo/persona', {
      method: 'POST',
      cookie,
      body: { userId: DEMO.admin, expectedVersion: 0 },
      headers: { 'sec-fetch-site': 'cross-site' },
    });
    expect(response.status).toBe(403);
  });

  it('drops the persona when that member is deactivated', async () => {
    const cookie = await reviewer();
    await choose(cookie, DEMO.supervisor, 0);
    await env.DB.prepare(`UPDATE users SET status = 'deactivated' WHERE id = ?`)
      .bind(DEMO.supervisor)
      .run();
    expect(await session(cookie)).toEqual({
      user: null,
      demo: { reviewer: true, personaVersion: 1 },
    });
    expect((await demoCall('/api/v1/me/day', { cookie })).status).toBe(401);
  });
});

describe('requests made for an earlier persona', () => {
  async function asAdminAfterEmployee(): Promise<string> {
    const cookie = await reviewer();
    await choose(cookie, DEMO.employee, 0);
    await choose(cookie, DEMO.admin, 1);
    return cookie;
  }

  it('refuses a change that names an earlier version or none', async () => {
    const cookie = await asAdminAfterEmployee();
    for (const headers of [{ [VERSION]: '1' }, {}]) {
      const response = await demoCall('/api/v1/company', {
        method: 'PATCH',
        cookie,
        headers,
        body: { displayName: 'Changed by a stale tab', version: 1 },
      });
      expect(response.status).toBe(409);
      expect(await json(response)).toMatchObject({ reason: 'persona-changed' });
    }
    expect(
      await env.DB.prepare('SELECT display_name FROM company_settings').first('display_name'),
    ).toBe('Flie Demo');
  });

  it('lets a change that names the current version through to the normal rules', async () => {
    const cookie = await asAdminAfterEmployee();
    const response = await demoCall('/api/v1/company', {
      method: 'PATCH',
      cookie,
      headers: { [VERSION]: '2' },
      body: { displayName: 'Shared demo edit', version: 1 },
    });
    expect(response.status).toBe(200);
    expect(
      await env.DB.prepare('SELECT display_name FROM company_settings').first('display_name'),
    ).toBe('Shared demo edit');
  });

  it('refuses a read that names an earlier version, but serves one that names none', async () => {
    const cookie = await asAdminAfterEmployee();
    expect((await demoCall('/api/v1/me/day', { cookie, headers: { [VERSION]: '1' } })).status).toBe(
      409,
    );
    expect((await demoCall('/api/v1/me/day', { cookie })).status).toBe(200);
  });
});

describe('reviewer sessions', () => {
  it('are independent: two reviewers share data but not personas', async () => {
    const first = await reviewer();
    const second = await reviewer();
    await choose(first, DEMO.admin, 0);
    await choose(second, DEMO.employee, 0);
    expect(await session(first)).toMatchObject({ user: { id: DEMO.admin } });
    expect(await session(second)).toMatchObject({ user: { id: DEMO.employee } });
    // The second reviewer's session version is its own; the first cannot move it.
    expect((await choose(first, DEMO.supervisor, 1)).status).toBe(200);
    expect(await session(second)).toMatchObject({
      user: { id: DEMO.employee },
      demo: { personaVersion: 1 },
    });
  });

  it('end at sign-out', async () => {
    const cookie = await reviewer();
    await choose(cookie, DEMO.admin, 0);
    const out = await demoCall('/api/v1/session', { method: 'DELETE', cookie });
    expect(out.status).toBe(204);
    expect(await session(cookie)).toEqual({ user: null });
    expect((await demoCall('/api/v1/demo/personas', { cookie })).status).toBe(401);
  });

  it('expire after at most eight hours', async () => {
    const cookie = await reviewer();
    const row = await env.DB.prepare('SELECT created_at, expires_at FROM demo_sessions').first<{
      created_at: string;
      expires_at: string;
    }>();
    expect(Date.parse(row?.expires_at ?? '') - Date.parse(row?.created_at ?? '')).toBe(
      8 * 60 * 60 * 1000,
    );
    expect(cookie).toMatch(/^__Host-flie_session=/);
  });

  it('end with the nightly reset, which also forgets every reviewer', async () => {
    const cookie = await reviewer();
    await choose(cookie, DEMO.admin, 0);
    await worker.scheduled(
      { scheduledTime: Date.now(), cron: '17 3 * * *', noRetry: () => undefined },
      workerEnv(AUTH_DEMO),
    );
    expect(await session(cookie)).toEqual({ user: null });
    expect(await env.DB.prepare('SELECT COUNT(*) AS n FROM demo_reviewers').first('n')).toBe(0);
  });

  it('cannot invite anyone, even as the administrator persona', async () => {
    const cookie = await reviewer();
    await choose(cookie, DEMO.admin, 0);
    const response = await demoCall('/api/v1/invitations', {
      method: 'POST',
      cookie,
      headers: { [VERSION]: '1' },
      body: { displayName: 'Invented Person', role: 'employee' },
    });
    expect(response.status).toBe(403);
    expect(await json(response)).toMatchObject({ reason: 'demo-disabled' });
  });

  it('a member session from outside the demo is not honoured', async () => {
    const member = await call('/api/v1/dev/sign-in', {
      method: 'POST',
      body: { userId: DEMO.admin },
    });
    const cookie = (member.headers.get('set-cookie') ?? '').split(';')[0] ?? '';
    expect(await session(cookie)).toEqual({ user: null });
  });
});
