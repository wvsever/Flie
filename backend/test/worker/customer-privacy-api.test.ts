import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn, startOfLocalDay } from '../../src/domain/dates';
import { yearsBefore } from '../../src/domain/retention';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { DEMO, call, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC18, ADR 0029 amendment "Ending access, export and erasure": customers deactivated when no
// access is left, exported and erased by an administrator, and deleted with their visits'
// notes under ended-record retention. Synthetic rows only.

const ZONE = 'Europe/Brussels';
const SEED_PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const SEED_SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const NAME = 'Morgan Verlaten (synthetic customer)';
const EMAIL = 'morgan.verlaten@example.invalid';
const NOTE = 'Away at the coast (synthetic note)';
const DAY = 86_400_000;

const today = (offset = 0): string => localDateIn(new Date(Date.now() + offset * DAY), ZONE);
const on = (date: string, hours = 10): string =>
  new Date(Date.parse(startOfLocalDay(date, ZONE)) + hours * 3_600_000).toISOString();

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

async function runMaintenance(): Promise<void> {
  await worker.scheduled(
    { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
    workerEnv(),
  );
}

async function count(sql: string, ...values: unknown[]): Promise<number> {
  return (
    (
      await env.DB.prepare(`SELECT count(*) AS n FROM ${sql}`)
        .bind(...values)
        .first<{ n: number }>()
    )?.n ?? 0
  );
}

async function exists(table: string, id: string): Promise<boolean> {
  return (await count(`${table} WHERE id = ?`, id)) > 0;
}

/** Every row that mentions a text, in any column of any table. */
async function mentions(text: string): Promise<number> {
  const tables = (
    await env.DB.prepare(
      "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%' AND name <> 'd1_migrations'",
    ).all<{ name: string }>()
  ).results.map((row) => row.name);
  let total = 0;
  for (const table of tables) {
    const columns = (
      await env.DB.prepare(`SELECT name FROM pragma_table_info('${table}')`).all<{ name: string }>()
    ).results.map((row) => row.name);
    const where = columns.map((column) => `CAST("${column}" AS TEXT) LIKE ?1`).join(' OR ');
    total += await count(`"${table}" WHERE ${where}`, `%${text}%`);
  }
  return total;
}

async function createCustomer(name = NAME, email = EMAIL): Promise<string> {
  const id = crypto.randomUUID();
  const response = await call('/api/v1/customers', {
    method: 'POST',
    cookie: admin,
    body: { id, displayName: name, email },
  });
  expect(response.status).toBe(201);
  return id;
}

async function grant(
  customerId: string,
  startsOn: string,
  endsOn: string | null = null,
  projectId = SEED_PROJECT,
): Promise<Response> {
  return call(`/api/v1/customers/${customerId}/projects`, {
    method: 'POST',
    cookie: admin,
    body: { id: crypto.randomUUID(), projectId, startsOn, endsOn },
  });
}

async function customerSignIn(customerId: string): Promise<string> {
  const response = await call('/api/v1/dev/customer-sign-in', {
    method: 'POST',
    body: { customerId },
  });
  expect(response.status).toBe(204);
  return (response.headers.get('set-cookie') ?? '').split(';')[0] ?? '';
}

async function deactivate(customerId: string): Promise<void> {
  const version = (
    await env.DB.prepare('SELECT version FROM customers WHERE id = ?')
      .bind(customerId)
      .first<{ version: number }>()
  )?.version;
  const response = await call(`/api/v1/customers/${customerId}/deactivate`, {
    method: 'POST',
    cookie: admin,
    body: { expectedVersion: version },
  });
  expect(response.status).toBe(200);
}

async function state(customerId: string): Promise<string | undefined> {
  return (
    await env.DB.prepare('SELECT state FROM customers WHERE id = ?')
      .bind(customerId)
      .first<{ state: string }>()
  )?.state;
}

/** A visit on the seeded site with this customer's note, an invitation and a sign-in attempt. */
async function holdings(customerId: string): Promise<{ visitId: string; invitationId: string }> {
  const visitId = crypto.randomUUID();
  const invitationId = crypto.randomUUID();
  const at = on(today(-3));
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO visits (id, project_id, worksite_id, visit_date, time_window, state, version, created_by, created_at, updated_at) VALUES (?, ?, ?, ?, 'morning', 'confirmed', 1, ?, ?, ?)",
    ).bind(visitId, SEED_PROJECT, SEED_SITE, today(2), DEMO.admin, at, at),
    env.DB.prepare(
      'INSERT INTO visit_flags (id, visit_id, customer_id, note, created_at) VALUES (?, ?, ?, ?, ?)',
    ).bind(crypto.randomUUID(), visitId, customerId, NOTE, at),
    env.DB.prepare(
      "INSERT INTO customer_invitations (id, customer_id, token_hash, state, expires_at, invited_by, created_at, updated_at) VALUES (?, ?, ?, 'accepted', ?, ?, ?, ?)",
    ).bind(invitationId, customerId, crypto.randomUUID(), at, DEMO.admin, at, at),
    env.DB.prepare(
      "INSERT INTO auth_flows (state_hash, code_verifier, nonce, invitation_id, expires_at, customer_invitation_id) VALUES (?, 'verifier', 'nonce', NULL, ?, ?)",
    ).bind(crypto.randomUUID(), new Date(Date.now() + DAY).toISOString(), invitationId),
    env.DB.prepare(
      "INSERT INTO rate_limit_refusals (minute, kind, subject) VALUES (?, 'mutation', ?)",
    ).bind(at.slice(0, 16), `customer:${customerId}`),
    env.DB.prepare(
      "UPDATE customers SET oidc_issuer = 'https://id.example.invalid', oidc_subject = ? WHERE id = ?",
    ).bind(`subject-${customerId}`, customerId),
  ]);
  return { visitId, invitationId };
}

describe('deactivating customers whose access has ended (nightly)', () => {
  it('deactivates a customer whose access ended, revoking sessions and invitations as a system action', async () => {
    const ended = await createCustomer();
    expect((await grant(ended, today(-30), today(-1))).status).toBe(201);
    const session = await customerSignIn(ended);
    const invitation = await call(`/api/v1/customers/${ended}/invitations`, {
      method: 'POST',
      cookie: admin,
      body: {},
    });
    expect(invitation.status).toBe(201);

    await runMaintenance();
    expect(await state(ended)).toBe('deactivated');
    expect((await call('/api/v1/customer/session', { cookie: session })).status).toBe(401);
    expect(
      await count("customer_invitations WHERE customer_id = ? AND state = 'pending'", ended),
    ).toBe(0);
    expect(
      await count(
        "audit_events WHERE action = 'customer.deactivated' AND resource_id = ? AND actor_user_id IS NULL AND json_extract(metadata, '$.reason') = 'no-access-left'",
        ended,
      ),
    ).toBe(1);

    // Safe to repeat: nothing more happens.
    await runMaintenance();
    expect(await count("audit_events WHERE action = 'customer.deactivated'")).toBe(1);
  });

  it('keeps customers with access today or later, and a new customer without access yet', async () => {
    const current = await createCustomer('Current (demo)');
    expect((await grant(current, today(-10))).status).toBe(201);
    const future = await createCustomer('Future (demo)');
    expect((await grant(future, today(5), today(30))).status).toBe(201);
    const lastDay = await createCustomer('Last day (demo)');
    expect((await grant(lastDay, today(-10), today())).status).toBe(201);
    const fresh = await createCustomer('Fresh (demo)');
    await runMaintenance();
    for (const id of [current, future, lastDay, fresh]) expect(await state(id)).toBe('active');
  });

  it('deactivates a customer added long ago who never got access, and one whose only project is archived', async () => {
    const forgotten = await createCustomer('Forgotten (demo)');
    await env.DB.prepare('UPDATE customers SET created_at = ? WHERE id = ?')
      .bind(new Date(Date.now() - 8 * DAY).toISOString(), forgotten)
      .run();
    const archived = await createCustomer('Archived project (demo)');
    expect((await grant(archived, today(-10))).status).toBe(201);
    await env.DB.prepare("UPDATE projects SET state = 'archived' WHERE id = ?")
      .bind(SEED_PROJECT)
      .run();
    await runMaintenance();
    expect(await state(forgotten)).toBe('deactivated');
    expect(await state(archived)).toBe('deactivated');
  });

  it('lets an administrator make a deactivated customer active again by giving access', async () => {
    const id = await createCustomer();
    expect((await grant(id, today(-30), today(-1))).status).toBe(201);
    await runMaintenance();
    expect(await state(id)).toBe('deactivated');
    expect(
      (await call('/api/v1/dev/customer-sign-in', { method: 'POST', body: { customerId: id } }))
        .status,
    ).toBe(403);

    const again = await grant(id, today());
    expect(again.status).toBe(201);
    expect(await state(id)).toBe('active');
    expect(
      await count("audit_events WHERE action = 'customer.reactivated' AND resource_id = ?", id),
    ).toBe(1);
    await customerSignIn(id);
    await runMaintenance();
    expect(await state(id)).toBe('active');
  });
});

describe("a customer's data export", () => {
  it('lists everything held about the customer, without token hashes, and records the export', async () => {
    const id = await createCustomer();
    expect((await grant(id, today(-5))).status).toBe(201);
    await customerSignIn(id);
    const { visitId, invitationId } = await holdings(id);
    const other = await createCustomer('Other customer (demo)', 'other@example.invalid');
    await holdings(other);

    const response = await call(`/api/v1/customers/${id}/export`, { cookie: admin });
    expect(response.status).toBe(200);
    expect(response.headers.get('content-disposition')).toContain(`flie-customer-data-${id}.json`);
    const body = await json<{
      subject: { customerId: string };
      sections: Record<string, Record<string, unknown>[]>;
    }>(response);
    expect(body.subject).toEqual({ customerId: id });
    expect(body.sections['customer']).toEqual([
      expect.objectContaining({ id, displayName: NAME, email: EMAIL, state: 'active' }),
    ]);
    expect(body.sections['projectAccess']).toEqual([
      expect.objectContaining({ projectId: SEED_PROJECT, startsOn: today(-5), endsOn: null }),
    ]);
    expect(body.sections['projectAccess']?.[0]?.['project']).toEqual(expect.any(String));
    expect(body.sections['invitations']).toEqual([
      expect.objectContaining({ id: invitationId, state: 'accepted' }),
    ]);
    expect(body.sections['sessions']).toHaveLength(1);
    expect(body.sections['visitFlags']).toEqual([
      expect.objectContaining({ visitId, visitDate: today(2), visitWindow: 'morning', note: NOTE }),
    ]);
    expect(body.sections['rateLimitRefusals']).toHaveLength(1);
    const actions = (body.sections['auditEvents'] ?? []).map((event) => event['action']);
    expect(actions).toEqual(
      expect.arrayContaining([
        'customer.created',
        'customer-access.granted',
        'customer.session-created',
      ]),
    );
    const text = JSON.stringify(body);
    expect(text).not.toContain('token_hash');
    expect(text).not.toContain('tokenHash');
    expect(text).not.toContain('other@example.invalid');
    expect(text).not.toContain('subject-');
    expect(
      await count(
        "audit_events WHERE action = 'privacy.export-customer' AND actor_user_id = ? AND resource_id = ?",
        DEMO.admin,
        id,
      ),
    ).toBe(1);
  });

  it('is for administrators only, and answers 404 for an unknown customer', async () => {
    const id = await createCustomer();
    for (const userId of [DEMO.supervisor, DEMO.employee])
      expect(
        (await call(`/api/v1/customers/${id}/export`, { cookie: await signIn(userId) })).status,
      ).toBe(403);
    expect((await call(`/api/v1/customers/${id}/export`)).status).toBe(401);
    // A customer's own session is refused on this staff route too.
    expect(
      (await call(`/api/v1/customers/${id}/export`, { cookie: await customerSignIn(id) })).status,
    ).toBe(401);
    expect(
      (await call(`/api/v1/customers/${crypto.randomUUID()}/export`, { cookie: admin })).status,
    ).toBe(404);
    expect(await count("audit_events WHERE action = 'privacy.export-customer'")).toBe(0);
  });
});

describe('erasing a customer', () => {
  async function erase(id: string, body: unknown, cookie = admin): Promise<Response> {
    return call(`/api/v1/customers/${id}/erase`, { method: 'POST', cookie, body });
  }

  it('replaces the name everywhere and removes everything else held about them', async () => {
    const id = await createCustomer();
    expect((await grant(id, today(-5))).status).toBe(201);
    await customerSignIn(id);
    const { visitId } = await holdings(id);
    await deactivate(id);
    expect(await mentions(NAME)).toBeGreaterThan(0);
    expect(await mentions(EMAIL)).toBeGreaterThan(0);

    const response = await erase(id, { confirmName: ` ${NAME.toUpperCase()} ` });
    expect(response.status).toBe(200);
    expect(await json(response)).toEqual({ customerLabel: 'Former customer 1' });

    expect(await mentions(NAME)).toBe(0);
    expect(await mentions('Morgan')).toBe(0);
    expect(await mentions(EMAIL)).toBe(0);
    expect(await mentions(NOTE)).toBe(0);
    expect(await mentions(`subject-${id}`)).toBe(0);
    for (const table of [
      'customer_sessions',
      'customer_invitations',
      'customer_project_access',
      'visit_flags',
    ])
      expect(await count(`${table} WHERE customer_id = ?`, id), table).toBe(0);
    expect(await count('rate_limit_refusals WHERE subject = ?', `customer:${id}`)).toBe(0);
    expect(await count('auth_flows WHERE customer_invitation_id IS NOT NULL')).toBe(0);
    // The visit is the office's record and stays.
    expect(await exists('visits', visitId)).toBe(true);
    const list = await json<{
      customers: { id: string; displayName: string; email: string; erased: boolean }[];
    }>(await call('/api/v1/customers', { cookie: admin }));
    expect(list.customers.find((c) => c.id === id)).toMatchObject({
      displayName: 'Former customer 1',
      email: '',
      erased: true,
    });
    const audit = await env.DB.prepare(
      "SELECT actor_user_id, metadata FROM audit_events WHERE action = 'privacy.erase-customer'",
    ).first<{ actor_user_id: string; metadata: string }>();
    expect(audit?.actor_user_id).toBe(DEMO.admin);
    expect(JSON.parse(audit?.metadata ?? '{}')).toEqual({
      customerId: id,
      customerLabel: 'Former customer 1',
    });
  });

  it("leaves another customer's records exactly as they were", async () => {
    const id = await createCustomer();
    await holdings(id);
    const other = await createCustomer('Other customer (demo)', 'other@example.invalid');
    expect((await grant(other, today(-5))).status).toBe(201);
    await holdings(other);
    await deactivate(id);
    const snapshot = async (): Promise<string> =>
      JSON.stringify(
        await env.DB.batch(
          [
            'SELECT * FROM customers WHERE id = ?1',
            'SELECT * FROM customer_invitations WHERE customer_id = ?1 ORDER BY id',
            'SELECT * FROM customer_project_access WHERE customer_id = ?1 ORDER BY id',
            'SELECT * FROM visit_flags WHERE customer_id = ?1 ORDER BY id',
            "SELECT * FROM rate_limit_refusals WHERE subject = 'customer:' || ?1",
          ].map((sql) => env.DB.prepare(sql).bind(other)),
        ).then((results) => results.map((result) => result.results)),
      );
    const before = await snapshot();
    expect((await erase(id, { confirmName: NAME })).status).toBe(200);
    expect(await snapshot()).toBe(before);
  });

  it('refuses an active customer, a wrong name and a repeat, and numbers each erasure', async () => {
    const id = await createCustomer();
    const active = await erase(id, { confirmName: NAME });
    expect(active.status).toBe(409);
    expect(await json(active)).toMatchObject({
      reason: 'erasure-blocked',
      blockers: ['active-customer'],
    });
    await deactivate(id);
    for (const confirmName of [undefined, '', 'Someone else', 42])
      expect((await erase(id, { confirmName })).status).toBe(422);
    expect(await mentions(NAME)).toBeGreaterThan(0);

    expect((await erase(id, { confirmName: NAME })).status).toBe(200);
    const again = await erase(id, { confirmName: 'Former customer 1' });
    expect(again.status).toBe(409);
    expect(await json(again)).toMatchObject({ reason: 'already-erased' });
    expect(await count("audit_events WHERE action = 'privacy.erase-customer'")).toBe(1);
    // An erased customer stays erased: no access, invitation or edit brings them back.
    const back = await grant(id, today());
    expect(back.status).toBe(409);
    expect(await json(back)).toMatchObject({ reason: 'already-erased' });
    expect(await state(id)).toBe('deactivated');

    const second = await createCustomer('Second (demo)', 'second@example.invalid');
    await deactivate(second);
    expect(await json(await erase(second, { confirmName: 'Second (demo)' }))).toEqual({
      customerLabel: 'Former customer 2',
    });
  });

  it('is for administrators only, and needs a known customer', async () => {
    const id = await createCustomer();
    await deactivate(id);
    for (const userId of [DEMO.supervisor, DEMO.employee])
      expect((await erase(id, { confirmName: NAME }, await signIn(userId))).status).toBe(403);
    expect(
      (await call(`/api/v1/customers/${id}/erase`, { method: 'POST', body: { confirmName: NAME } }))
        .status,
    ).toBe(401);
    expect((await erase(crypto.randomUUID(), { confirmName: NAME })).status).toBe(404);
    expect(await mentions(NAME)).toBeGreaterThan(0);
  });
});

describe('retention of customers and visits', () => {
  const cutoff = (): string => yearsBefore(today(), 1);

  async function setEndedYears(endedRecordYears: number | null): Promise<void> {
    const { version } = await json<{ version: number }>(
      await call('/api/v1/retention-policy', { cookie: admin }),
    );
    const saved = await call('/api/v1/retention-policy', {
      method: 'PUT',
      cookie: admin,
      body: { endedRecordYears, version },
    });
    expect(saved.status).toBe(200);
  }

  /** A deactivated customer with notes, sessions, invitations, a sign-in attempt and access. */
  async function deactivatedOn(date: string, name: string): Promise<string> {
    const id = await createCustomer(name, `${crypto.randomUUID()}@example.invalid`);
    expect((await grant(id, addDays(date, -30), date)).status).toBe(201);
    await customerSignIn(id);
    await holdings(id);
    await deactivate(id);
    await env.DB.prepare('UPDATE customers SET deactivated_at = ? WHERE id = ?')
      .bind(on(date), id)
      .run();
    return id;
  }

  /** An archived project and site with an old visit, its history and another customer's flag. */
  async function archivedVisit(
    date: string,
    flaggedBy: string,
  ): Promise<{ project: string; site: string; visit: string }> {
    const ids = {
      project: crypto.randomUUID(),
      site: crypto.randomUUID(),
      visit: crypto.randomUUID(),
    };
    const at = on(date);
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO projects (id, label, state, created_at, updated_at) VALUES (?, 'Old kitchen (demo)', 'archived', ?, ?)",
      ).bind(ids.project, at, at),
      env.DB.prepare(
        "INSERT INTO worksites (id, project_id, label, timezone, state, created_at, updated_at) VALUES (?, ?, 'Old kitchen site (demo)', ?, 'archived', ?, ?)",
      ).bind(ids.site, ids.project, ZONE, at, at),
      env.DB.prepare(
        "INSERT INTO visits (id, project_id, worksite_id, visit_date, time_window, state, version, created_by, created_at, updated_at) VALUES (?, ?, ?, ?, 'day', 'done', 2, ?, ?, ?)",
      ).bind(ids.visit, ids.project, ids.site, addDays(date, -3), DEMO.admin, at, at),
      env.DB.prepare(
        "INSERT INTO visit_changes (id, visit_id, action, actor_user_id, version_after, state_before, state_after, date_after, window_after, occurred_at) VALUES (?, ?, 'create', ?, 1, NULL, 'confirmed', ?, 'day', ?)",
      ).bind(ids.visit, ids.visit, DEMO.admin, addDays(date, -3), at),
      env.DB.prepare(
        "INSERT INTO visit_changes (id, visit_id, action, actor_user_id, version_after, state_before, state_after, date_after, window_after, occurred_at) VALUES (?, ?, 'done', ?, 2, 'confirmed', 'done', ?, 'day', ?)",
      ).bind(crypto.randomUUID(), ids.visit, DEMO.admin, addDays(date, -3), at),
      env.DB.prepare(
        "INSERT INTO visit_flags (id, visit_id, customer_id, note, created_at, resolved_at, resolved_by, resolve_mutation_id) VALUES (?, ?, ?, 'Cannot open the gate (demo)', ?, ?, ?, ?)",
      ).bind(crypto.randomUUID(), ids.visit, flaggedBy, at, at, DEMO.admin, crypto.randomUUID()),
      env.DB.prepare(
        "INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata) VALUES (?, ?, 'visit.create', 'visit', ?, ?, '{}')",
      ).bind(crypto.randomUUID(), DEMO.admin, ids.visit, at),
    ]);
    return ids;
  }

  it('keeps every customer and visit while the period is unset', async () => {
    const id = await deactivatedOn(addDays(cutoff(), -10), 'Old customer (demo)');
    const current = await createCustomer('Current (demo)');
    const old = await archivedVisit(addDays(cutoff(), -10), current);
    await runMaintenance();
    expect(await exists('customers', id)).toBe(true);
    expect(await exists('visits', old.visit)).toBe(true);
    expect(await exists('worksites', old.site)).toBe(true);
  });

  it('deletes a customer deactivated before the cutoff with everything held about them, and old visits with their site and project, in one run', async () => {
    await setEndedYears(1);
    const gone = await deactivatedOn(addDays(cutoff(), -1), 'Long gone (demo)');
    const recent = await deactivatedOn(addDays(cutoff(), 1), 'Recently left (demo)');
    const current = await createCustomer('Current (demo)');
    expect((await grant(current, today(-5))).status).toBe(201);
    const old = await archivedVisit(addDays(cutoff(), -10), current);

    await runMaintenance();

    expect(await exists('customers', gone)).toBe(false);
    for (const table of [
      'customer_sessions',
      'customer_invitations',
      'customer_project_access',
      'visit_flags',
    ])
      expect(await count(`${table} WHERE customer_id = ?`, gone), table).toBe(0);
    expect(await mentions('Long gone (demo)')).toBe(0);
    // A customer deactivated after the cutoff, and an active one, stay with their records.
    expect(await exists('customers', recent)).toBe(true);
    expect(await count('visit_flags WHERE customer_id = ?', recent)).toBe(1);
    expect(await state(current)).toBe('active');
    expect(await count('customer_project_access WHERE customer_id = ?', current)).toBe(1);
    // The old visit goes with its history and flags, and so do its site and project.
    expect(await exists('visits', old.visit)).toBe(false);
    expect(await count('visit_changes WHERE visit_id = ?', old.visit)).toBe(0);
    expect(await count('visit_flags WHERE visit_id = ?', old.visit)).toBe(0);
    expect(await exists('worksites', old.site)).toBe(false);
    expect(await exists('projects', old.project)).toBe(false);
    const sweep = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'retention.records-sweep' ORDER BY rowid DESC LIMIT 1",
    ).first<{ metadata: string }>();
    expect(JSON.parse(sweep?.metadata ?? '{}')).toMatchObject({
      ended: { customers: 1, visits: 1, worksites: 1, projects: 1 },
    });
  });

  it('deletes an erased customer after the period, and access to a long-archived project so the project can go', async () => {
    await setEndedYears(1);
    const erased = await deactivatedOn(addDays(cutoff(), -3), 'Erased earlier (demo)');
    const erasure = await call(`/api/v1/customers/${erased}/erase`, {
      method: 'POST',
      cookie: admin,
      body: { confirmName: 'Erased earlier (demo)' },
    });
    expect(erasure.status).toBe(200);
    // An active customer whose old project was archived long ago keeps their account.
    const active = await createCustomer('Still here (demo)');
    expect((await grant(active, today(-5))).status).toBe(201);
    const archivedProject = crypto.randomUUID();
    const at = on(addDays(cutoff(), -20));
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO projects (id, label, state, created_at, updated_at) VALUES (?, 'Archived job (demo)', 'archived', ?, ?)",
      ).bind(archivedProject, at, at),
      env.DB.prepare(
        'INSERT INTO customer_project_access (id, customer_id, project_id, starts_on, ends_on, granted_by, version, created_at, updated_at) VALUES (?, ?, ?, ?, NULL, ?, 1, ?, ?)',
      ).bind(
        crypto.randomUUID(),
        active,
        archivedProject,
        addDays(cutoff(), -60),
        DEMO.admin,
        at,
        at,
      ),
    ]);

    await runMaintenance();
    expect(await exists('customers', erased)).toBe(false);
    expect(await exists('projects', archivedProject)).toBe(false);
    expect(await state(active)).toBe('active');
    expect(await count('customer_project_access WHERE customer_id = ?', active)).toBe(1);
    // The erasure's own audit event stays, without the name.
    expect(await count("audit_events WHERE action = 'privacy.erase-customer'")).toBe(1);
  });

  it('is safe to repeat, and never fails on a reference', async () => {
    await setEndedYears(1);
    const current = await createCustomer('Current (demo)');
    for (let index = 0; index < 3; index += 1) {
      await deactivatedOn(addDays(cutoff(), -index - 1), `Old customer ${String(index)} (demo)`);
      await archivedVisit(addDays(cutoff(), -index - 5), current);
    }
    await runMaintenance();
    await runMaintenance();
    expect(await count("customers WHERE display_name LIKE 'Old customer%'")).toBe(0);
    expect(
      await count(
        "visits WHERE worksite_id NOT IN (SELECT id FROM worksites WHERE state = 'active')",
      ),
    ).toBe(0);
    const foreignKeys = await env.DB.prepare('PRAGMA foreign_key_check').all();
    expect(foreignKeys.results).toEqual([]);
  });
});
