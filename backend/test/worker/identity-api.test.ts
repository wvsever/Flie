import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';

beforeEach(resetDatabase);

type Role = 'anonymous' | 'employee' | 'supervisor' | 'admin';

async function cookieFor(role: Role): Promise<string | null> {
  return role === 'anonymous' ? null : signIn(DEMO[role]);
}

async function memberVersion(id: string): Promise<number> {
  const row = await env.DB.prepare('SELECT version FROM users WHERE id = ?')
    .bind(id)
    .first<{ version: number }>();
  return row?.version ?? -1;
}

describe('session', () => {
  it('reports no user without a cookie and returns the member for each active role', async () => {
    expect(await json(await call('/api/v1/session'))).toEqual({ user: null });
    for (const role of ['employee', 'supervisor', 'admin'] as const) {
      const response = await call('/api/v1/session', { cookie: await signIn(DEMO[role]) });
      expect(response.status).toBe(200);
      expect(await json(response)).toEqual({
        user: { id: DEMO[role], displayName: expect.any(String) as string, role },
      });
    }
  });

  it('sets a host-only, HttpOnly, Secure, SameSite=Lax cookie and stores only its hash', async () => {
    const response = await call('/api/v1/dev/sign-in', {
      method: 'POST',
      body: { userId: DEMO.employee },
    });
    const header = response.headers.get('set-cookie') ?? '';
    expect(header).toMatch(/^__Host-flie_session=[A-Za-z0-9_-]{43};/);
    expect(header).toContain('HttpOnly');
    expect(header).toContain('Secure');
    expect(header).toContain('SameSite=Lax');
    expect(header).toContain('Path=/');
    const token = header.split(';')[0]?.split('=')[1] ?? '';
    const stored = await env.DB.prepare('SELECT COUNT(*) AS n FROM sessions WHERE id_hash = ?')
      .bind(token)
      .first<{ n: number }>();
    expect(stored?.n).toBe(0);
  });

  it('refuses sign-in for a deactivated member', async () => {
    const response = await call('/api/v1/dev/sign-in', {
      method: 'POST',
      body: { userId: DEMO.deactivated },
    });
    expect(response.status).toBe(403);
  });

  it('ends the session on sign-out so the old cookie stops working', async () => {
    const cookie = await signIn(DEMO.employee);
    const signOut = await call('/api/v1/session', { method: 'DELETE', cookie });
    expect(signOut.status).toBe(204);
    expect(signOut.headers.get('set-cookie')).toContain('Max-Age=0');
    expect(await json(await call('/api/v1/session', { cookie }))).toEqual({ user: null });
  });

  it('clears the cookie and says so when the session cannot be ended', async () => {
    const cookie = await signIn(DEMO.employee);
    // Stands in for D1 refusing writes, as it does over the free plan's daily limit.
    await env.DB.prepare(
      "CREATE TRIGGER refuse_revoke BEFORE UPDATE ON sessions BEGIN SELECT RAISE(ABORT, 'write refused'); END",
    ).run();
    try {
      const signOut = await call('/api/v1/session', { method: 'DELETE', cookie });
      expect(signOut.status).toBe(503);
      expect(signOut.headers.get('set-cookie')).toContain('Max-Age=0');
      expect(signOut.headers.get('cache-control')).toBe('no-store');
      expect(await json(signOut)).toMatchObject({ reason: 'session-not-ended' });
    } finally {
      await env.DB.prepare('DROP TRIGGER refuse_revoke').run();
    }
  });

  it('rejects forged, malformed and expired session cookies', async () => {
    for (const cookie of [
      '__Host-flie_session=forged-value-that-is-long-enough-to-hash-0000',
      '__Host-flie_session=',
      'other=1',
    ]) {
      expect(await json(await call('/api/v1/session', { cookie }))).toEqual({ user: null });
    }
    const cookie = await signIn(DEMO.employee);
    await env.DB.prepare("UPDATE sessions SET expires_at = '2000-01-01T00:00:00.000Z'").run();
    expect(await json(await call('/api/v1/session', { cookie }))).toEqual({ user: null });
  });
});

describe('role matrix', () => {
  const cases: readonly { name: string; method: string; path: string; body?: unknown }[] = [
    { name: 'list members', method: 'GET', path: '/api/v1/members' },
    { name: 'list invitations', method: 'GET', path: '/api/v1/invitations' },
    {
      name: 'create invitation',
      method: 'POST',
      path: '/api/v1/invitations',
      body: { displayName: 'New Worker', role: 'employee' },
    },
    {
      name: 'update company',
      method: 'PATCH',
      path: '/api/v1/company',
      body: { displayName: 'Renamed Demo', version: 1 },
    },
    {
      name: 'change a role',
      method: 'PUT',
      path: `/api/v1/members/${DEMO.employee}/role`,
      body: { role: 'supervisor', version: 1 },
    },
    {
      name: 'deactivate a member',
      method: 'POST',
      path: `/api/v1/members/${DEMO.employee}/deactivate`,
      body: { version: 1 },
    },
    {
      name: 'reactivate a member',
      method: 'POST',
      path: `/api/v1/members/${DEMO.deactivated}/reactivate`,
      body: { version: 1 },
    },
  ];
  const expected: Readonly<Record<Role, readonly number[]>> = {
    anonymous: [401],
    employee: [403],
    supervisor: [403],
    admin: [200, 201],
  };

  for (const role of ['anonymous', 'employee', 'supervisor', 'admin'] as const) {
    it.each(cases)(`${role}: $name`, async ({ method, path, body }) => {
      const response = await call(path, { method, body, cookie: await cookieFor(role) });
      expect(expected[role]).toContain(response.status);
      if (response.status >= 400) {
        expect(response.headers.get('content-type')).toContain('application/problem+json');
      }
    });
  }

  it('keeps the public company profile readable without signing in', async () => {
    const response = await call('/api/v1/company');
    expect(response.status).toBe(200);
    expect(await json(response)).toEqual({
      displayName: 'Flie Demo',
      locale: 'en',
      timezone: 'Europe/Brussels',
      version: 1,
    });
  });
});

describe('deactivation and replay', () => {
  it('revokes all sessions of a deactivated member immediately', async () => {
    const workerCookie = await signIn(DEMO.employee);
    const adminCookie = await signIn(DEMO.admin);
    const response = await call(`/api/v1/members/${DEMO.employee}/deactivate`, {
      method: 'POST',
      body: { version: await memberVersion(DEMO.employee) },
      cookie: adminCookie,
    });
    expect(response.status).toBe(200);
    expect(await json(response)).toMatchObject({ status: 'deactivated', version: 2 });
    expect(await json(await call('/api/v1/session', { cookie: workerCookie }))).toEqual({
      user: null,
    });
  });

  it('denies a write replayed by a revoked administrator', async () => {
    // Promote the supervisor so there are two administrators, then remove one.
    const admin = await signIn(DEMO.admin);
    await call(`/api/v1/members/${DEMO.supervisor}/role`, {
      method: 'PUT',
      body: { role: 'admin', version: 1 },
      cookie: admin,
    });
    const second = await signIn(DEMO.supervisor);
    const write = {
      method: 'PATCH',
      body: { displayName: 'Hijacked', version: 1 },
      cookie: second,
    } as const;

    const deactivate = await call(`/api/v1/members/${DEMO.supervisor}/deactivate`, {
      method: 'POST',
      body: { version: await memberVersion(DEMO.supervisor) },
      cookie: admin,
    });
    expect(deactivate.status).toBe(200);

    const replay = await call('/api/v1/company', write);
    expect(replay.status).toBe(401);
    const company = await json(await call('/api/v1/company'));
    expect(company['displayName']).toBe('Flie Demo');
  });

  it('denies a role change made with a session issued before demotion', async () => {
    const admin = await signIn(DEMO.admin);
    await call(`/api/v1/members/${DEMO.supervisor}/role`, {
      method: 'PUT',
      body: { role: 'admin', version: 1 },
      cookie: admin,
    });
    const formerAdmin = await signIn(DEMO.supervisor);
    await call(`/api/v1/members/${DEMO.supervisor}/role`, {
      method: 'PUT',
      body: { role: 'employee', version: 2 },
      cookie: admin,
    });
    // The role is read from the database on every request, so the old session has no admin rights.
    const response = await call('/api/v1/members', { cookie: formerAdmin });
    expect(response.status).toBe(403);
  });

  it('records an audit event for each access change', async () => {
    const admin = await signIn(DEMO.admin);
    await call(`/api/v1/members/${DEMO.employee}/role`, {
      method: 'PUT',
      body: { role: 'supervisor', version: 1 },
      cookie: admin,
    });
    await call(`/api/v1/members/${DEMO.employee}/deactivate`, {
      method: 'POST',
      body: { version: 2 },
      cookie: admin,
    });
    const rows = await env.DB.prepare(
      'SELECT action, actor_user_id AS actor FROM audit_events WHERE resource_id = ? ORDER BY occurred_at, action',
    )
      .bind(DEMO.employee)
      .all<{ action: string; actor: string }>();
    expect(rows.results.map((row) => row.action)).toEqual(
      expect.arrayContaining(['member.role-changed', 'member.deactivated']),
    );
    expect(
      rows.results.every((row) => row.actor === DEMO.admin || row.action === 'session.created'),
    ).toBe(true);
  });
});

describe('member rules over HTTP', () => {
  it('refuses to remove the last administrator', async () => {
    const admin = await signIn(DEMO.admin);
    const self = await call(`/api/v1/members/${DEMO.admin}/deactivate`, {
      method: 'POST',
      body: { version: 1 },
      cookie: admin,
    });
    expect(self.status).toBe(409);
    expect(await json(self)).toMatchObject({ reason: 'self-deactivation' });
    const demote = await call(`/api/v1/members/${DEMO.admin}/role`, {
      method: 'PUT',
      body: { role: 'employee', version: 1 },
      cookie: admin,
    });
    expect(await json(demote)).toMatchObject({ reason: 'self-demotion' });
  });

  it('rejects stale versions with 409', async () => {
    const admin = await signIn(DEMO.admin);
    const first = await call(`/api/v1/members/${DEMO.employee}/role`, {
      method: 'PUT',
      body: { role: 'supervisor', version: 1 },
      cookie: admin,
    });
    expect(first.status).toBe(200);
    const stale = await call(`/api/v1/members/${DEMO.employee}/role`, {
      method: 'PUT',
      body: { role: 'admin', version: 1 },
      cookie: admin,
    });
    expect(stale.status).toBe(409);
    expect(await json(stale)).toMatchObject({ reason: 'version-mismatch' });
  });

  it('returns 404 for an unknown member and 422 for an unknown role', async () => {
    const admin = await signIn(DEMO.admin);
    const unknown = await call('/api/v1/members/00000000-0000-4000-8000-000000000000/deactivate', {
      method: 'POST',
      body: { version: 1 },
      cookie: admin,
    });
    expect(unknown.status).toBe(404);
    const badRole = await call(`/api/v1/members/${DEMO.employee}/role`, {
      method: 'PUT',
      body: { role: 'owner', version: 1 },
      cookie: admin,
    });
    expect(badRole.status).toBe(422);
    expect(await json(badRole)).toMatchObject({ field: 'role' });
  });
});

describe('first-administrator bootstrap', () => {
  const SETUP = '00000000-0000-4000-8000-0000000b0075';

  it('accepts an invitation in the format bootstrap:admin writes, and keeps the setup record unchangeable', async () => {
    // What scripts/bootstrap-admin.ts writes: a deactivated setup record and an admin invitation
    // stored as the SHA-256 hex of a 32-byte base64url token.
    const bytes = crypto.getRandomValues(new Uint8Array(32));
    const token = btoa(String.fromCharCode(...bytes))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
    const digest = new Uint8Array(
      await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token)),
    );
    const hash = [...digest].map((byte) => byte.toString(16).padStart(2, '0')).join('');
    const now = new Date().toISOString();
    const later = new Date(Date.now() + 86_400_000).toISOString();
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO users (id, display_name, role, status, created_at, updated_at, deactivated_at) VALUES (?, 'Installation setup (not a person)', 'employee', 'deactivated', ?, ?, ?)",
      ).bind(SETUP, now, now, now),
      env.DB.prepare(
        "INSERT INTO invitations (id, token_hash, display_name, role, state, expires_at, invited_by, created_at, updated_at) VALUES (?, ?, 'Dana Owner (synthetic)', 'admin', 'pending', ?, ?, ?, ?)",
      ).bind(crypto.randomUUID(), hash, later, SETUP, now, now),
    ]);
    const preview = await call('/api/v1/invitations/preview', { method: 'POST', body: { token } });
    expect(await json(preview)).toMatchObject({
      displayName: 'Dana Owner (synthetic)',
      role: 'admin',
    });

    const admin = await signIn(DEMO.admin);
    const reactivate = await call(`/api/v1/members/${SETUP}/reactivate`, {
      method: 'POST',
      body: { version: 1 },
      cookie: admin,
    });
    expect(await json(reactivate)).toMatchObject({ reason: 'setup-record' });
    const promote = await call(`/api/v1/members/${SETUP}/role`, {
      method: 'PUT',
      body: { role: 'admin', version: 1 },
      cookie: admin,
    });
    expect(promote.status).toBe(409);
  });
});

describe('company settings', () => {
  it('updates with the current version and rejects invalid values', async () => {
    const admin = await signIn(DEMO.admin);
    const updated = await call('/api/v1/company', {
      method: 'PATCH',
      body: {
        displayName: '  Example Renovation (demo) ',
        locale: 'nl',
        timezone: 'Europe/Amsterdam',
        version: 1,
      },
      cookie: admin,
    });
    expect(updated.status).toBe(200);
    expect(await json(updated)).toEqual({
      displayName: 'Example Renovation (demo)',
      locale: 'nl',
      timezone: 'Europe/Amsterdam',
      version: 2,
    });

    for (const body of [
      { timezone: 'Mars/Base', version: 2 },
      { locale: 'de', version: 2 },
      { displayName: '', version: 2 },
      { locale: 'en' },
    ]) {
      expect((await call('/api/v1/company', { method: 'PATCH', body, cookie: admin })).status).toBe(
        422,
      );
    }
    expect(
      (
        await call('/api/v1/company', {
          method: 'PATCH',
          body: { locale: 'fr', version: 1 },
          cookie: admin,
        })
      ).status,
    ).toBe(409);
  });

  it('rejects non-JSON and oversized bodies', async () => {
    const admin = await signIn(DEMO.admin);
    const text = await call('/api/v1/company', {
      method: 'PATCH',
      body: 'displayName=x',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      cookie: admin,
    });
    expect(text.status).toBe(415);
    const large = await call('/api/v1/company', {
      method: 'PATCH',
      body: { displayName: 'x'.repeat(20_000), version: 1 },
      cookie: admin,
    });
    expect(large.status).toBe(413);
    const broken = await call('/api/v1/company', {
      method: 'PATCH',
      body: '{"version":',
      cookie: admin,
    });
    expect(broken.status).toBe(400);
  });
});

describe('cross-site request protection', () => {
  it.each([
    { 'sec-fetch-site': 'cross-site' },
    { 'sec-fetch-site': 'same-site' },
    { 'sec-fetch-site': 'none' },
  ])('refuses a mutation with %j', async (headers) => {
    const admin = await signIn(DEMO.admin);
    const response = await call('/api/v1/company', {
      method: 'PATCH',
      body: { displayName: 'X', version: 1 },
      cookie: admin,
      headers,
    });
    expect(response.status).toBe(403);
    expect(await json(response)).toMatchObject({ reason: 'cross-site-request' });
  });

  it('refuses a mutation from another origin when Sec-Fetch-Site is absent', async () => {
    const admin = await signIn(DEMO.admin);
    const request = new Request('http://127.0.0.1:8787/api/v1/session', {
      method: 'DELETE',
      headers: { cookie: admin, origin: 'https://attacker.example.invalid' },
    });
    const { default: worker } = await import('../../src/worker/index');
    const { workerEnv } = await import('../support/api');
    const response = await worker.fetch(
      request as Request<unknown, IncomingRequestCfProperties>,
      workerEnv(),
    );
    expect(response.status).toBe(403);
    expect(await json(await call('/api/v1/session', { cookie: admin }))).toMatchObject({
      user: { id: DEMO.admin },
    });
  });
});

describe('development sign-in gate', () => {
  it('is unavailable when the local flag is not set', async () => {
    const response = await call('/api/v1/dev/sign-in', {
      method: 'POST',
      body: { userId: DEMO.admin },
      env: { DEV_SIGN_IN: undefined },
    });
    expect(response.status).toBe(404);
    expect((await call('/api/v1/dev/members', { env: { DEV_SIGN_IN: undefined } })).status).toBe(
      404,
    );
  });

  it('is unavailable on a non-loopback host even with the flag set', async () => {
    const response = await call('/api/v1/dev/sign-in', {
      method: 'POST',
      body: { userId: DEMO.admin },
      origin: 'https://flie.example.invalid',
      headers: { 'sec-fetch-site': 'same-origin' },
    });
    expect(response.status).toBe(404);
  });

  it('reports the available sign-in methods', async () => {
    expect(await json(await call('/api/v1/auth/methods'))).toEqual({
      oidc: false,
      providers: [],
      development: true,
      demo: false,
      demoSignIn: null,
      developmentReviewer: false,
    });
    expect(
      await json(await call('/api/v1/auth/methods', { env: { DEV_SIGN_IN: undefined } })),
    ).toEqual({
      oidc: false,
      providers: [],
      development: false,
      demo: false,
      demoSignIn: null,
      developmentReviewer: false,
    });
  });

  const TWO_PROVIDERS = JSON.stringify([
    { id: 'first', name: 'First ID', issuer: 'https://first.example.invalid', clientId: 'a' },
    { id: 'second', name: 'Second ID', issuer: 'https://second.example.invalid', clientId: 'b' },
  ]);

  it('lists several configured providers by id, name and brand only', async () => {
    const methods = await json(
      await call('/api/v1/auth/methods', {
        env: { OIDC_PROVIDERS: TWO_PROVIDERS, OIDC_CLIENT_SECRETS: '{"first":"synthetic"}' },
      }),
    );
    expect(methods).toEqual({
      oidc: true,
      providers: [
        { id: 'first', name: 'First ID', brand: null, kind: null },
        { id: 'second', name: 'Second ID', brand: null, kind: null },
      ],
      development: true,
      demo: false,
      demoSignIn: null,
      developmentReviewer: false,
    });
  });

  it('offers a single unnamed provider from the three single variables', async () => {
    const methods = await json(
      await call('/api/v1/auth/methods', {
        env: { OIDC_ISSUER: 'https://id.example.invalid', OIDC_CLIENT_ID: 'flie' },
      }),
    );
    expect(methods).toMatchObject({ oidc: true, providers: [{ id: 'default', name: null }] });
  });

  it('names a Google or Microsoft brand from the issuer, and an email-code kind from the list', async () => {
    const providers = JSON.stringify([
      { id: 'google', name: 'Google', issuer: 'https://accounts.google.com', clientId: 'g' },
      {
        id: 'microsoft',
        name: 'Microsoft',
        issuer: 'https://login.microsoftonline.com/common/v2.0',
        clientId: 'm',
        tenantIssuer: true,
      },
      { id: 'other', name: 'Google', issuer: 'https://id.example.invalid', clientId: 'o' },
      {
        id: 'code',
        name: 'Email code',
        issuer: 'https://code.example.invalid/',
        clientId: 'c',
        kind: 'email-code',
      },
    ]);
    const methods = await json<{ providers: unknown[] }>(
      await call('/api/v1/auth/methods', { env: { OIDC_PROVIDERS: providers } }),
    );
    expect(methods.providers).toEqual([
      { id: 'google', name: 'Google', brand: 'google', kind: null },
      { id: 'microsoft', name: 'Microsoft', brand: 'microsoft', kind: null },
      { id: 'other', name: 'Google', brand: null, kind: null },
      { id: 'code', name: 'Email code', brand: null, kind: 'email-code' },
    ]);
  });

  it('asks for a choice when several providers are offered, and refuses an unknown one', async () => {
    for (const body of [{}, { provider: 'third' }]) {
      const response = await call('/api/v1/auth/login', {
        method: 'POST',
        body,
        env: { OIDC_PROVIDERS: TWO_PROVIDERS },
      });
      expect(response.status).toBe(422);
      expect(await json(response)).toMatchObject({ field: 'provider' });
    }
  });

  it('offers no provider when the provider list cannot be read', async () => {
    for (const OIDC_PROVIDERS of ['not json', '[{"id":"first"}]']) {
      const response = await call('/api/v1/auth/methods', { env: { OIDC_PROVIDERS } });
      expect(await json(response)).toMatchObject({ oidc: false, providers: [] });
    }
  });

  it('reports OIDC sign-in as not configured instead of guessing a provider', async () => {
    const response = await call('/api/v1/auth/login', { method: 'POST', body: {} });
    expect(response.status).toBe(503);
    expect(await json(response)).toMatchObject({ reason: 'sign-in-not-configured' });
  });
});

describe('invitations', () => {
  it('creates a one-time link with the token only in the fragment, previews and revokes it', async () => {
    const admin = await signIn(DEMO.admin);
    const created = await call('/api/v1/invitations', {
      method: 'POST',
      body: { displayName: 'Casey New (demo)', role: 'employee' },
      cookie: admin,
    });
    expect(created.status).toBe(201);
    const body = await json<{ invitation: { id: string; status: string }; invitationUrl: string }>(
      created,
    );
    expect(body.invitation.status).toBe('pending');
    const url = new URL(body.invitationUrl);
    expect(url.pathname).toBe('/invite');
    expect(url.search).toBe('');
    const token = new URLSearchParams(url.hash.slice(1)).get('token') ?? '';
    expect(token).toMatch(/^[A-Za-z0-9_-]{43}$/);

    const stored = await env.DB.prepare('SELECT token_hash FROM invitations WHERE id = ?')
      .bind(body.invitation.id)
      .first<{ token_hash: string }>();
    expect(stored?.token_hash).not.toBe(token);
    expect(stored?.token_hash).toMatch(/^[0-9a-f]{64}$/);

    const preview = await call('/api/v1/invitations/preview', { method: 'POST', body: { token } });
    expect(await json(preview)).toEqual({
      displayName: 'Casey New (demo)',
      role: 'employee',
      status: 'pending',
    });

    expect(
      (await call(`/api/v1/invitations/${body.invitation.id}`, { method: 'DELETE', cookie: admin }))
        .status,
    ).toBe(204);
    expect(
      await json(await call('/api/v1/invitations/preview', { method: 'POST', body: { token } })),
    ).toMatchObject({ status: 'revoked' });
    expect(
      (await call(`/api/v1/invitations/${body.invitation.id}`, { method: 'DELETE', cookie: admin }))
        .status,
    ).toBe(409);
  });

  it('does not reveal anything for an unknown token', async () => {
    const response = await call('/api/v1/invitations/preview', {
      method: 'POST',
      body: { token: 'x'.repeat(43) },
    });
    expect(response.status).toBe(404);
  });

  it('lists invitations with derived expiry', async () => {
    const admin = await signIn(DEMO.admin);
    await call('/api/v1/invitations', {
      method: 'POST',
      body: { displayName: 'Old Invite', role: 'employee' },
      cookie: admin,
    });
    await env.DB.prepare("UPDATE invitations SET expires_at = '2000-01-01T00:00:00.000Z'").run();
    const list = await json<{ invitations: { status: string }[] }>(
      await call('/api/v1/invitations', { cookie: admin }),
    );
    expect(list.invitations.map((invitation) => invitation.status)).toEqual(['expired']);
  });
});
