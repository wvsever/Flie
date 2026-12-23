import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { D1CustomerAccess } from '../../src/worker/adapters/d1-customer-access';
import { D1RetentionStore } from '../../src/worker/adapters/d1-retention-store';
import { limitFor, MemoryRateLimiter, type LimitKind } from '../../src/worker/rate-limit';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';

beforeEach(resetDatabase);

const SEED_PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const ARCHIVED_PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a02';

interface CustomerJson {
  id: string;
  displayName: string;
  email: string;
  state: string;
  version: number;
  signedIn: boolean;
  pendingInvitation: { id: string; expiresAt: string } | null;
  projects: {
    accessId: string;
    projectId: string;
    projectLabel: string;
    startsOn: string;
    endsOn: string | null;
    version: number;
  }[];
}

function today(offsetDays = 0): string {
  return localDateIn(new Date(Date.now() + offsetDays * 86_400_000), 'Europe/Brussels');
}

async function admin(): Promise<string> {
  return signIn(DEMO.admin);
}

async function createCustomer(
  cookie: string,
  displayName = 'Jo Homeowner (demo)',
  email = 'jo@example.invalid',
): Promise<CustomerJson> {
  const response = await call('/api/v1/customers', {
    method: 'POST',
    cookie,
    body: { id: crypto.randomUUID(), displayName, email },
  });
  expect(response.status).toBe(201);
  return json<CustomerJson>(response);
}

async function createProject(cookie: string, label: string): Promise<string> {
  const response = await call('/api/v1/projects', { method: 'POST', cookie, body: { label } });
  expect(response.status).toBe(201);
  return (await json<{ id: string }>(response)).id;
}

async function grant(
  cookie: string,
  customerId: string,
  projectId: string,
  startsOn: string,
  endsOn: string | null = null,
): Promise<Response> {
  return call(`/api/v1/customers/${customerId}/projects`, {
    method: 'POST',
    cookie,
    body: { id: crypto.randomUUID(), projectId, startsOn, endsOn },
  });
}

async function customerSignIn(customerId: string): Promise<string> {
  const response = await call('/api/v1/dev/customer-sign-in', {
    method: 'POST',
    body: { customerId },
  });
  if (response.status !== 204) throw new Error(`customer sign-in failed with ${response.status}`);
  return (response.headers.get('set-cookie') ?? '').split(';')[0] ?? '';
}

async function invite(cookie: string, customerId: string): Promise<{ id: string; token: string }> {
  const response = await call(`/api/v1/customers/${customerId}/invitations`, {
    method: 'POST',
    cookie,
    body: {},
  });
  expect(response.status).toBe(201);
  const body = await json<{ invitationId: string; token: string; expiresAt: string }>(response);
  return { id: body.invitationId, token: body.token };
}

async function preview(token: string): Promise<Response> {
  return call('/api/v1/customer-invitations/preview', { method: 'POST', body: { token } });
}

async function visibleProjects(cookie: string): Promise<{ id: string; label: string }[]> {
  const response = await call('/api/v1/customer/projects', { cookie });
  expect(response.status).toBe(200);
  return (await json<{ projects: { id: string; label: string }[] }>(response)).projects;
}

async function auditCount(action: string): Promise<number> {
  const row = await env.DB.prepare('SELECT COUNT(*) AS n FROM audit_events WHERE action = ?')
    .bind(action)
    .first<{ n: number }>();
  return row?.n ?? 0;
}

describe('customer management (administrators only)', () => {
  it('refuses supervisors and employees, and anonymous requests', async () => {
    const adminCookie = await admin();
    const customer = await createCustomer(adminCookie);
    const access = await json<{ accessId: string }>(
      await grant(adminCookie, customer.id, SEED_PROJECT, today()),
    );
    const invitation = await invite(adminCookie, customer.id);
    const cases: { method: string; path: string; body?: unknown }[] = [
      { method: 'GET', path: '/api/v1/customers' },
      {
        method: 'POST',
        path: '/api/v1/customers',
        body: { id: crypto.randomUUID(), displayName: 'X (demo)', email: 'x@example.invalid' },
      },
      {
        method: 'PATCH',
        path: `/api/v1/customers/${customer.id}`,
        body: { expectedVersion: 1, displayName: 'Y (demo)' },
      },
      {
        method: 'POST',
        path: `/api/v1/customers/${customer.id}/deactivate`,
        body: { expectedVersion: 1 },
      },
      { method: 'POST', path: `/api/v1/customers/${customer.id}/invitations`, body: {} },
      {
        method: 'POST',
        path: `/api/v1/customers/${customer.id}/projects`,
        body: { id: crypto.randomUUID(), projectId: SEED_PROJECT, startsOn: today() },
      },
      { method: 'DELETE', path: `/api/v1/customer-invitations/${invitation.id}` },
      {
        method: 'PATCH',
        path: `/api/v1/customer-project-access/${access.accessId}`,
        body: { expectedVersion: 1, endsOn: null },
      },
    ];
    for (const role of ['employee', 'supervisor'] as const) {
      const cookie = await signIn(DEMO[role]);
      for (const request of cases) {
        const response = await call(request.path, { ...request, cookie });
        expect(response.status, `${role} ${request.method} ${request.path}`).toBe(403);
      }
    }
    for (const request of cases) {
      const response = await call(request.path, { ...request, cookie: null });
      expect(response.status, `anonymous ${request.method} ${request.path}`).toBe(401);
    }
    // Nothing changed.
    const list = await json<{ customers: CustomerJson[] }>(
      await call('/api/v1/customers', { cookie: adminCookie }),
    );
    expect(list.customers).toHaveLength(1);
    expect(list.customers[0]).toMatchObject({ version: 1, state: 'active' });
    expect(list.customers[0]?.projects).toHaveLength(1);
  });

  it('creates idempotently under the client id, and refuses the id with another body', async () => {
    const cookie = await admin();
    const body = { id: crypto.randomUUID(), displayName: 'Jo (demo)', email: 'jo@example.invalid' };
    const first = await call('/api/v1/customers', { method: 'POST', cookie, body });
    const again = await call('/api/v1/customers', { method: 'POST', cookie, body });
    expect(first.status).toBe(201);
    expect(again.status).toBe(201);
    const created = await json<CustomerJson>(first);
    expect(await json(again)).toEqual(created);
    expect(created).toEqual({
      id: body.id,
      displayName: 'Jo (demo)',
      email: 'jo@example.invalid',
      state: 'active',
      version: 1,
      signedIn: false,
      erased: false,
      pendingInvitation: null,
      projects: [],
    });
    const reused = await call('/api/v1/customers', {
      method: 'POST',
      cookie,
      body: { ...body, email: 'other@example.invalid' },
    });
    expect(reused.status).toBe(409);
    expect(await json(reused)).toMatchObject({ reason: 'mutation-reused' });
    expect(await auditCount('customer.created')).toBe(1);
  });

  it('validates the name, the address and the id', async () => {
    const cookie = await admin();
    for (const [body, field] of [
      [{ id: 'not-a-uuid', displayName: 'A', email: 'a@b.c' }, 'id'],
      [{ id: crypto.randomUUID(), displayName: '', email: 'a@b.c' }, 'displayName'],
      [{ id: crypto.randomUUID(), displayName: 'A', email: 'no-at-sign' }, 'email'],
    ] as const) {
      const response = await call('/api/v1/customers', { method: 'POST', cookie, body });
      expect(response.status).toBe(422);
      expect(await json(response)).toMatchObject({ field });
    }
  });

  it('updates with the expected version and refuses a stale one', async () => {
    const cookie = await admin();
    const customer = await createCustomer(cookie);
    const updated = await call(`/api/v1/customers/${customer.id}`, {
      method: 'PATCH',
      cookie,
      body: { expectedVersion: 1, displayName: 'Jo Renamed (demo)' },
    });
    expect(updated.status).toBe(200);
    expect(await json(updated)).toMatchObject({ displayName: 'Jo Renamed (demo)', version: 2 });
    const stale = await call(`/api/v1/customers/${customer.id}`, {
      method: 'PATCH',
      cookie,
      body: { expectedVersion: 1, email: 'late@example.invalid' },
    });
    expect(stale.status).toBe(409);
    expect(await json(stale)).toMatchObject({ reason: 'version-mismatch' });
    const missing = await call(`/api/v1/customers/${crypto.randomUUID()}`, {
      method: 'PATCH',
      cookie,
      body: { expectedVersion: 1, displayName: 'Nobody' },
    });
    expect(missing.status).toBe(404);
    expect(await auditCount('customer.updated')).toBe(1);
  });
});

describe('customer invitations', () => {
  it('previews a pending link, replaces an earlier one, and stops working when revoked', async () => {
    const cookie = await admin();
    const customer = await createCustomer(cookie);
    const first = await invite(cookie, customer.id);
    const shown = await preview(first.token);
    expect(shown.status).toBe(200);
    expect(await json(shown)).toEqual({
      displayName: 'Jo Homeowner (demo)',
      expiresAt: expect.any(String) as string,
    });
    const stored = await env.DB.prepare(
      'SELECT COUNT(*) AS n FROM customer_invitations WHERE token_hash = ?',
    )
      .bind(first.token)
      .first<{ n: number }>();
    expect(stored?.n).toBe(0);

    const second = await invite(cookie, customer.id);
    expect((await preview(first.token)).status).toBe(404);
    expect((await preview(second.token)).status).toBe(200);
    const view = await json<{ customers: CustomerJson[] }>(
      await call('/api/v1/customers', { cookie }),
    );
    expect(view.customers[0]?.pendingInvitation?.id).toBe(second.id);

    const revoked = await call(`/api/v1/customer-invitations/${second.id}`, {
      method: 'DELETE',
      cookie,
    });
    expect(revoked.status).toBe(204);
    expect((await preview(second.token)).status).toBe(404);
    const again = await call(`/api/v1/customer-invitations/${second.id}`, {
      method: 'DELETE',
      cookie,
    });
    expect(again.status).toBe(409);
    const unknown = await call(`/api/v1/customer-invitations/${crypto.randomUUID()}`, {
      method: 'DELETE',
      cookie,
    });
    expect(unknown.status).toBe(404);
    expect(await auditCount('customer-invitation.created')).toBe(2);
    expect(await auditCount('customer-invitation.revoked')).toBe(1);
  });

  it('expires after its lifetime', async () => {
    const cookie = await admin();
    const customer = await createCustomer(cookie);
    const invitation = await invite(cookie, customer.id);
    await env.DB.prepare(
      "UPDATE customer_invitations SET expires_at = '2000-01-01T00:00:00.000Z' WHERE id = ?",
    )
      .bind(invitation.id)
      .run();
    expect((await preview(invitation.token)).status).toBe(404);
    const view = await json<{ customers: CustomerJson[] }>(
      await call('/api/v1/customers', { cookie }),
    );
    expect(view.customers[0]?.pendingInvitation).toBeNull();
    const revoke = await call(`/api/v1/customer-invitations/${invitation.id}`, {
      method: 'DELETE',
      cookie,
    });
    expect(revoke.status).toBe(409);
  });

  it('answers 404 for a malformed or unknown token, and is refused on a demo', async () => {
    expect((await preview('short')).status).toBe(404);
    expect((await preview('x'.repeat(43))).status).toBe(404);
    const cookie = await admin();
    const customer = await createCustomer(cookie);
    const demo = await call(`/api/v1/customers/${customer.id}/invitations`, {
      method: 'POST',
      cookie,
      body: {},
      env: { DEMO_MODE: 'public-demo' },
    });
    expect(demo.status).toBe(403);
    expect(await json(demo)).toMatchObject({ reason: 'demo-disabled' });
  });
});

describe('deactivating a customer', () => {
  it('revokes its sessions and pending invitations in the same change', async () => {
    const cookie = await admin();
    const customer = await createCustomer(cookie);
    const invitation = await invite(cookie, customer.id);
    const session = await customerSignIn(customer.id);
    expect((await call('/api/v1/customer/session', { cookie: session })).status).toBe(200);

    const stale = await call(`/api/v1/customers/${customer.id}/deactivate`, {
      method: 'POST',
      cookie,
      body: { expectedVersion: 7 },
    });
    expect(stale.status).toBe(409);
    const response = await call(`/api/v1/customers/${customer.id}/deactivate`, {
      method: 'POST',
      cookie,
      body: { expectedVersion: 1 },
    });
    expect(response.status).toBe(200);
    expect(await json(response)).toMatchObject({
      state: 'deactivated',
      version: 2,
      pendingInvitation: null,
    });

    expect((await call('/api/v1/customer/session', { cookie: session })).status).toBe(401);
    expect((await preview(invitation.token)).status).toBe(404);
    const sessions = await env.DB.prepare(
      'SELECT COUNT(*) AS n FROM customer_sessions WHERE customer_id = ? AND revoked_at IS NULL',
    )
      .bind(customer.id)
      .first<{ n: number }>();
    expect(sessions?.n).toBe(0);
    const state = await env.DB.prepare('SELECT state FROM customer_invitations WHERE id = ?')
      .bind(invitation.id)
      .first<{ state: string }>();
    expect(state?.state).toBe('revoked');
    expect(
      (
        await call('/api/v1/dev/customer-sign-in', {
          method: 'POST',
          body: { customerId: customer.id },
        })
      ).status,
    ).toBe(403);
    // A deactivated customer gets no new invitation, edit or access only in the past.
    const reinvite = await call(`/api/v1/customers/${customer.id}/invitations`, {
      method: 'POST',
      cookie,
      body: {},
    });
    expect(reinvite.status).toBe(409);
    const past = await grant(cookie, customer.id, SEED_PROJECT, today(-5), today(-1));
    expect(past.status).toBe(409);
    expect(await json(past)).toMatchObject({ reason: 'customer-deactivated' });
    expect(await auditCount('customer.deactivated')).toBe(1);
    expect(await auditCount('customer.reactivated')).toBe(0);
  });
});

describe('project access', () => {
  it('shows a project only from its start, until its end, and while it is not archived', async () => {
    const cookie = await admin();
    const customer = await createCustomer(cookie);
    const current = await createProject(cookie, 'Current kitchen (demo)');
    const future = await createProject(cookie, 'Future roof (demo)');
    const ended = await createProject(cookie, 'Ended garden (demo)');
    const toArchive = await createProject(cookie, 'Archived shed (demo)');
    expect((await grant(cookie, customer.id, current, today(-3), today())).status).toBe(201);
    expect((await grant(cookie, customer.id, future, today(1))).status).toBe(201);
    expect((await grant(cookie, customer.id, ended, today(-10), today(-1))).status).toBe(201);
    expect((await grant(cookie, customer.id, toArchive, today(-1))).status).toBe(201);
    const archive = await call(`/api/v1/projects/${toArchive}`, {
      method: 'PATCH',
      cookie,
      body: { version: 1, state: 'archived' },
    });
    expect(archive.status).toBe(200);

    const session = await customerSignIn(customer.id);
    expect(await visibleProjects(session)).toEqual([
      { id: current, label: 'Current kitchen (demo)' },
    ]);
    const port = new D1CustomerAccess(env.DB);
    expect(await port.canSeeProject(customer.id, current, today())).toBe(true);
    expect(await port.canSeeProject(customer.id, future, today())).toBe(false);
    expect(await port.canSeeProject(customer.id, future, today(1))).toBe(true);
    expect(await port.canSeeProject(customer.id, ended, today())).toBe(false);
    expect(await port.canSeeProject(customer.id, toArchive, today())).toBe(false);
  });

  it('never shows another customer the projects of a customer', async () => {
    const cookie = await admin();
    const first = await createCustomer(cookie, 'First (demo)', 'first@example.invalid');
    const second = await createCustomer(cookie, 'Second (demo)', 'second@example.invalid');
    const own = await createProject(cookie, 'Second’s bathroom (demo)');
    expect((await grant(cookie, first.id, SEED_PROJECT, today(-1))).status).toBe(201);
    expect((await grant(cookie, second.id, own, today(-1))).status).toBe(201);
    expect((await visibleProjects(await customerSignIn(first.id))).map((p) => p.id)).toEqual([
      SEED_PROJECT,
    ]);
    expect((await visibleProjects(await customerSignIn(second.id))).map((p) => p.id)).toEqual([
      own,
    ]);
    const port = new D1CustomerAccess(env.DB);
    expect(await port.canSeeProject(second.id, SEED_PROJECT, today())).toBe(false);
  });

  it('hides every project from a deactivated customer', async () => {
    const cookie = await admin();
    const customer = await createCustomer(cookie);
    expect((await grant(cookie, customer.id, SEED_PROJECT, today(-1))).status).toBe(201);
    await call(`/api/v1/customers/${customer.id}/deactivate`, {
      method: 'POST',
      cookie,
      body: { expectedVersion: 1 },
    });
    expect(
      await new D1CustomerAccess(env.DB).canSeeProject(customer.id, SEED_PROJECT, today()),
    ).toBe(false);
  });

  it('grants idempotently and refuses archived, unknown and badly dated projects', async () => {
    const cookie = await admin();
    const customer = await createCustomer(cookie);
    const body = { id: crypto.randomUUID(), projectId: SEED_PROJECT, startsOn: today() };
    const first = await call(`/api/v1/customers/${customer.id}/projects`, {
      method: 'POST',
      cookie,
      body,
    });
    const again = await call(`/api/v1/customers/${customer.id}/projects`, {
      method: 'POST',
      cookie,
      body,
    });
    expect(first.status).toBe(201);
    expect(again.status).toBe(201);
    expect(await json(again)).toEqual(await json(first));
    const reused = await call(`/api/v1/customers/${customer.id}/projects`, {
      method: 'POST',
      cookie,
      body: { ...body, startsOn: today(-1) },
    });
    expect(reused.status).toBe(409);
    expect(await auditCount('customer-access.granted')).toBe(1);

    const archived = await grant(cookie, customer.id, ARCHIVED_PROJECT, today());
    expect(archived.status).toBe(409);
    expect(await json(archived)).toMatchObject({ reason: 'project-archived' });
    const unknown = await grant(cookie, customer.id, crypto.randomUUID(), today());
    expect(unknown.status).toBe(422);
    const backwards = await grant(cookie, customer.id, SEED_PROJECT, today(), today(-1));
    expect(backwards.status).toBe(422);
    const noCustomer = await grant(cookie, crypto.randomUUID(), SEED_PROJECT, today());
    expect(noCustomer.status).toBe(404);
  });

  it('ends access with the expected version, and refuses a stale one or an end before the start', async () => {
    const cookie = await admin();
    const customer = await createCustomer(cookie);
    const granted = await json<{ accessId: string; version: number }>(
      await grant(cookie, customer.id, SEED_PROJECT, today(-5)),
    );
    const session = await customerSignIn(customer.id);
    expect(await visibleProjects(session)).toHaveLength(1);

    const backwards = await call(`/api/v1/customer-project-access/${granted.accessId}`, {
      method: 'PATCH',
      cookie,
      body: { expectedVersion: 1, endsOn: today(-6) },
    });
    expect(backwards.status).toBe(422);
    const ended = await call(`/api/v1/customer-project-access/${granted.accessId}`, {
      method: 'PATCH',
      cookie,
      body: { expectedVersion: 1, endsOn: today(-1) },
    });
    expect(ended.status).toBe(200);
    expect(await json(ended)).toMatchObject({
      accessId: granted.accessId,
      projectId: SEED_PROJECT,
      projectLabel: 'Harbour Lane renovation (demo)',
      endsOn: today(-1),
      version: 2,
    });
    expect(await visibleProjects(session)).toEqual([]);
    const stale = await call(`/api/v1/customer-project-access/${granted.accessId}`, {
      method: 'PATCH',
      cookie,
      body: { expectedVersion: 1, endsOn: null },
    });
    expect(stale.status).toBe(409);
    expect(await auditCount('customer-access.changed')).toBe(1);
  });
});

describe('customer sessions', () => {
  it('names the customer, ends on sign-out, and is refused to members', async () => {
    const cookie = await admin();
    const customer = await createCustomer(cookie);
    const session = await customerSignIn(customer.id);
    expect(session).toMatch(/^__Host-flie_session=[A-Za-z0-9_-]{43}$/);
    const who = await call('/api/v1/customer/session', { cookie: session });
    expect(await json(who)).toEqual({
      customerId: customer.id,
      displayName: 'Jo Homeowner (demo)',
    });

    for (const role of ['admin', 'supervisor', 'employee'] as const) {
      const member = await signIn(DEMO[role]);
      expect((await call('/api/v1/customer/session', { cookie: member })).status).toBe(401);
      expect((await call('/api/v1/customer/projects', { cookie: member })).status).toBe(401);
      expect(
        (await call('/api/v1/customer/session', { method: 'DELETE', cookie: member })).status,
      ).toBe(401);
    }
    expect((await call('/api/v1/customer/session')).status).toBe(401);
    expect((await call('/api/v1/customer/projects')).status).toBe(401);

    const out = await call('/api/v1/customer/session', { method: 'DELETE', cookie: session });
    expect(out.status).toBe(204);
    expect(out.headers.get('set-cookie')).toContain('Max-Age=0');
    expect((await call('/api/v1/customer/session', { cookie: session })).status).toBe(401);
  });

  it('refuses an expired customer session', async () => {
    const cookie = await admin();
    const customer = await createCustomer(cookie);
    const session = await customerSignIn(customer.id);
    await env.DB.prepare(
      "UPDATE customer_sessions SET expires_at = '2000-01-01T00:00:00.000Z'",
    ).run();
    expect((await call('/api/v1/customer/session', { cookie: session })).status).toBe(401);
  });

  it('offers development customer sign-in only where member one-click sign-in is offered', async () => {
    const cookie = await admin();
    const customer = await createCustomer(cookie);
    for (const options of [
      { env: { DEV_SIGN_IN: undefined } },
      { origin: 'https://flie.example.invalid' },
    ]) {
      const response = await call('/api/v1/dev/customer-sign-in', {
        method: 'POST',
        body: { customerId: customer.id },
        ...options,
      });
      expect(response.status).toBe(404);
    }
    const unknown = await call('/api/v1/dev/customer-sign-in', {
      method: 'POST',
      body: { customerId: crypto.randomUUID() },
    });
    expect(unknown.status).toBe(404);
  });

  it('deletes spent customer sessions and invitations in the nightly run', async () => {
    const cookie = await admin();
    const customer = await createCustomer(cookie);
    const session = await customerSignIn(customer.id);
    await call('/api/v1/customer/session', { method: 'DELETE', cookie: session });
    const invitation = await invite(cookie, customer.id);
    await call(`/api/v1/customer-invitations/${invitation.id}`, { method: 'DELETE', cookie });
    const store = new D1RetentionStore(env.DB);
    const later = new Date(Date.now() + 60_000).toISOString();
    expect(await store.deleteSpentSessions(later, 500)).toBeGreaterThanOrEqual(1);
    expect(await store.deleteSpentInvitations(later, 500)).toBe(1);
    const left = await env.DB.prepare(
      'SELECT (SELECT COUNT(*) FROM customer_sessions) AS s, (SELECT COUNT(*) FROM customer_invitations) AS i',
    ).first<{ s: number; i: number }>();
    expect(left).toEqual({ s: 0, i: 0 });
  });
});

describe('customer rate limits', () => {
  it('counts every customer request under the customer, not under a member or the address', () => {
    const customerId = '00000000-0000-4000-8000-0000000000c1';
    expect(limitFor('customer.projects.list', 'GET', null, '192.0.2.1', null, customerId)).toEqual({
      kind: 'mutation',
      key: `customer:${customerId}`,
    });
    expect(limitFor('customer.session.delete', 'DELETE', null, null, null, customerId)).toEqual({
      kind: 'mutation',
      key: `customer:${customerId}`,
    });
    expect(limitFor('customer.projects.list', 'GET', null, '192.0.2.1')).toBeNull();
    expect(limitFor('customerInvitations.preview', 'POST', null, '192.0.2.1')).toEqual({
      kind: 'auth',
      key: 'auth:192.0.2.1',
    });
    expect(limitFor('dev.customerSignIn', 'POST', null, '192.0.2.1')?.kind).toBe('auth');
  });

  it('refuses a customer over the limit with 429, and leaves other customers alone', async () => {
    const cookie = await admin();
    const first = await createCustomer(cookie, 'First (demo)', 'first@example.invalid');
    const second = await createCustomer(cookie, 'Second (demo)', 'second@example.invalid');
    const firstSession = await customerSignIn(first.id);
    const secondSession = await customerSignIn(second.id);
    const limiter = new MemoryRateLimiter(
      {
        auth: { limit: 100, periodSeconds: 60 },
        mutation: { limit: 3, periodSeconds: 60 },
        agent: { limit: 3, periodSeconds: 60 },
      },
      () => 60_000 * 1000,
    );
    const binding = (kind: LimitKind): RateLimit => ({
      limit: async ({ key }) => ({ success: await limiter.allow(kind, key) }),
    });
    const limited = {
      AUTH_RATE_LIMIT: binding('auth'),
      MUTATION_RATE_LIMIT: binding('mutation'),
    };
    const statuses: number[] = [];
    for (let index = 0; index < 4; index += 1)
      statuses.push(
        (await call('/api/v1/customer/projects', { cookie: firstSession, env: limited })).status,
      );
    expect(statuses).toEqual([200, 200, 200, 429]);
    expect(
      (await call('/api/v1/customer/projects', { cookie: secondSession, env: limited })).status,
    ).toBe(200);
  });
});
