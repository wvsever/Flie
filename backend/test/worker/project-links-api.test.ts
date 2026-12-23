import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { daysAfter } from '../../src/domain/project-links';
import { D1RetentionStore } from '../../src/worker/adapters/d1-retention-store';
import { limitFor, MemoryRateLimiter, type LimitKind } from '../../src/worker/rate-limit';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC18 slice 2 (ADR 0029): read-only project links. Administrators share and revoke them;
// anyone holding a working link sees the project's visits as a customer does, minus flags.

const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const ARCHIVED_PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a02';
const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const OTHER = {
  project: 'c0ffee00-0000-4000-8000-0000000000d1',
  site: 'c0ffee00-0000-4000-8000-0000000000d2',
};
const CUSTOMER = 'c0ffee00-0000-4000-8000-0000000000d3';

interface Link {
  id: string;
  projectId: string;
  label: string;
  expiresOn: string;
  state: 'active' | 'expired' | 'revoked';
  createdAt: string;
  createdByName: string;
  revokedAt: string | null;
  openCount: number;
  lastOpenedAt: string | null;
}
interface Created {
  link: Link;
  token: string | null;
}
interface LinkVisit {
  id: string;
  siteLabel: string;
  date: string;
  window: string;
  state: string;
  prepareNote: string | null;
  movedFrom: { date: string; window: string } | null;
}
interface View {
  projectLabel: string;
  companyName: string;
  visits: LinkVisit[];
  photos: unknown[];
}

const today = (): string => localDateIn(new Date(), 'Europe/Brussels');

let admin = '';
let sam = '';
let robin = '';

beforeEach(async () => {
  await resetDatabase();
  const at = '2026-01-01T00:00:00.000Z';
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO projects (id, label, created_at, updated_at) VALUES (?, 'Other project (demo)', ?, ?)",
    ).bind(OTHER.project, at, at),
    env.DB.prepare(
      "INSERT INTO worksites (id, project_id, label, address, timezone, created_at, updated_at) VALUES (?, ?, 'Other site (demo)', '9 Other Road', 'Europe/Brussels', ?, ?)",
    ).bind(OTHER.site, OTHER.project, at, at),
    env.DB.prepare(
      "INSERT INTO customers (id, display_name, email, state, created_by, created_at, updated_at) VALUES (?, 'Ann Customer (demo)', 'ann@example.invalid', 'active', ?, ?, ?)",
    ).bind(CUSTOMER, DEMO.admin, at, at),
  ]);
  [admin, sam, robin] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

function createLink(
  fields: Record<string, unknown> = {},
  cookie = admin,
  project = PROJECT,
): Promise<Response> {
  return call(`/api/v1/projects/${project}/links`, {
    method: 'POST',
    cookie,
    body: {
      id: crypto.randomUUID(),
      label: 'Sent to the homeowner',
      expiresOn: daysAfter(today(), 30),
      ...fields,
    },
  });
}

async function newLink(project = PROJECT): Promise<{ link: Link; token: string }> {
  const response = await createLink({}, admin, project);
  expect(response.status).toBe(201);
  const created = await json<Created>(response);
  expect(created.token).not.toBeNull();
  return { link: created.link, token: created.token ?? '' };
}

function view(token: unknown, cookie: string | null = null): Promise<Response> {
  return call('/api/v1/project-link/view', { method: 'POST', body: { token }, cookie });
}

/** A confirmed visit with a "what to prepare" note, on a site of the given project. */
async function confirmedVisit(
  project = PROJECT,
  site = SITE,
  date = daysAfter(today(), 7),
): Promise<string> {
  const id = crypto.randomUUID();
  const response = await call(`/api/v1/projects/${project}/visits`, {
    method: 'POST',
    cookie: admin,
    body: {
      id,
      worksiteId: site,
      date,
      window: 'morning',
      state: 'confirmed',
      prepareNote: 'Please clear the hallway.',
    },
  });
  expect(response.status).toBe(201);
  return id;
}

describe('managing read-only project links', () => {
  it('lets only administrators list, make and revoke links', async () => {
    const { link } = await newLink();
    for (const cookie of [sam, robin]) {
      expect((await call(`/api/v1/projects/${PROJECT}/links`, { cookie })).status).toBe(403);
      expect((await createLink({}, cookie)).status).toBe(403);
      expect(
        (
          await call(`/api/v1/project-links/${link.id}/revoke`, {
            method: 'POST',
            cookie,
            body: {},
          })
        ).status,
      ).toBe(403);
    }
    expect((await call(`/api/v1/projects/${PROJECT}/links`)).status).toBe(401);
    expect((await createLink({}, '')).status).toBe(401);
  });

  it('returns the token once, stores only its hash, and audits the creation', async () => {
    const id = crypto.randomUUID();
    const expiresOn = daysAfter(today(), 30);
    const first = await createLink({ id, expiresOn });
    expect(first.status).toBe(201);
    const created = await json<Created>(first);
    expect(created.token).toMatch(/^[A-Za-z0-9_-]{43}$/);
    expect(created.link).toMatchObject({
      id,
      projectId: PROJECT,
      label: 'Sent to the homeowner',
      expiresOn,
      state: 'active',
      createdByName: 'Alex Admin (demo)',
      revokedAt: null,
      openCount: 0,
      lastOpenedAt: null,
    });
    expect(Object.keys(created.link)).not.toContain('tokenHash');

    // The same request again: the same link, never the token a second time.
    const replay = await createLink({ id, expiresOn });
    expect(replay.status).toBe(201);
    expect(await json<Created>(replay)).toEqual({ link: created.link, token: null });
    // The same id with another body is refused.
    const reused = await createLink({ id, expiresOn, label: 'Something else' });
    expect(reused.status).toBe(409);
    expect(await json(reused)).toMatchObject({ reason: 'mutation-reused' });

    const stored = await env.DB.prepare('SELECT token_hash FROM project_links WHERE id = ?')
      .bind(id)
      .first<{ token_hash: string }>();
    expect(stored?.token_hash).toMatch(/^[0-9a-f]{64}$/);
    expect(stored?.token_hash).not.toContain(created.token ?? '-');
    const audit = await env.DB.prepare(
      "SELECT action, actor_user_id, metadata FROM audit_events WHERE resource_type = 'project-link' AND resource_id = ?",
    )
      .bind(id)
      .all();
    expect(audit.results).toEqual([
      {
        action: 'project-link.created',
        actor_user_id: DEMO.admin,
        metadata: JSON.stringify({ projectId: PROJECT }),
      },
    ]);
    const everything = await env.DB.prepare('SELECT metadata FROM audit_events').all<{
      metadata: string;
    }>();
    for (const row of everything.results) expect(row.metadata).not.toContain(created.token ?? '-');

    const list = await call(`/api/v1/projects/${PROJECT}/links`, { cookie: admin });
    expect(list.status).toBe(200);
    expect(await json(list)).toEqual({ links: [created.link] });
  });

  it('takes an expiry from today through 90 days ahead, and a label of 1 to 80 characters', async () => {
    expect((await createLink({ expiresOn: today() })).status).toBe(201);
    expect((await createLink({ expiresOn: daysAfter(today(), 90) })).status).toBe(201);
    for (const [expiresOn, reason] of [
      [daysAfter(today(), 91), 'too-far'],
      [daysAfter(today(), -1), 'past'],
      ['2026-02-30', 'date'],
      [null, 'date'],
    ] as const) {
      const refused = await createLink({ expiresOn });
      expect(refused.status, String(expiresOn)).toBe(422);
      expect(await json(refused)).toMatchObject({ field: 'expiresOn', reason });
    }
    for (const label of ['', '   ', 'x'.repeat(81), 7]) {
      const refused = await createLink({ label });
      expect(refused.status).toBe(422);
      expect(await json(refused)).toMatchObject({ field: 'label' });
    }
    expect((await createLink({ id: 'not-a-uuid' })).status).toBe(422);
  });

  it('refuses a link to an archived project, and answers not found for an unknown project', async () => {
    const archived = await createLink({}, admin, ARCHIVED_PROJECT);
    expect(archived.status).toBe(409);
    expect(await json(archived)).toMatchObject({ reason: 'project-archived' });
    expect((await createLink({}, admin, crypto.randomUUID())).status).toBe(404);
    expect(
      (await call(`/api/v1/projects/${crypto.randomUUID()}/links`, { cookie: admin })).status,
    ).toBe(404);
  });

  it('revokes a link once, audits it, and returns a revoked link unchanged', async () => {
    const { link } = await newLink();
    const revoke = (): Promise<Response> =>
      call(`/api/v1/project-links/${link.id}/revoke`, { method: 'POST', cookie: admin, body: {} });
    const first = await revoke();
    expect(first.status).toBe(200);
    const revoked = await json<Link>(first);
    expect(revoked).toMatchObject({ id: link.id, state: 'revoked' });
    expect(revoked.revokedAt).not.toBeNull();
    const again = await revoke();
    expect(again.status).toBe(200);
    expect(await json(again)).toEqual(revoked);
    const audit = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM audit_events WHERE action = 'project-link.revoked' AND resource_id = ?",
    )
      .bind(link.id)
      .first<{ n: number }>();
    expect(audit?.n).toBe(1);
    expect(
      (
        await call(`/api/v1/project-links/${crypto.randomUUID()}/revoke`, {
          method: 'POST',
          cookie: admin,
          body: {},
        })
      ).status,
    ).toBe(404);
  });

  it('is turned off on a public demo, as customer invitations are', async () => {
    const refused = await call(`/api/v1/projects/${PROJECT}/links`, {
      method: 'POST',
      cookie: admin,
      body: { id: crypto.randomUUID(), label: 'Demo', expiresOn: today() },
      env: { DEMO_MODE: 'public-demo' },
    });
    expect(refused.status).toBe(403);
  });
});

describe('opening a read-only project link', () => {
  it('shows the company, the project and the visits a customer sees, without anything else', async () => {
    const visitId = await confirmedVisit();
    // A planned visit is the office's draft: never shown.
    await call(`/api/v1/projects/${PROJECT}/visits`, {
      method: 'POST',
      cookie: admin,
      body: {
        id: crypto.randomUUID(),
        worksiteId: SITE,
        date: daysAfter(today(), 8),
        window: 'afternoon',
        state: 'planned',
      },
    });
    // A customer's flag on the visit stays with the office and the account holder.
    await env.DB.prepare(
      "INSERT INTO visit_flags (id, visit_id, customer_id, note, created_at) VALUES (?, ?, ?, 'Away that week', '2026-12-01T08:00:00Z')",
    )
      .bind(crypto.randomUUID(), visitId, CUSTOMER)
      .run();
    const { token } = await newLink();

    const response = await view(token);
    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toContain('no-store');
    const body = await json<View>(response);
    expect(body).toEqual({
      projectLabel: 'Harbour Lane renovation (demo)',
      companyName: 'Flie Demo',
      visits: [
        {
          id: visitId,
          siteLabel: 'Harbour Lane 12 (demo)',
          date: daysAfter(today(), 7),
          window: 'morning',
          state: 'confirmed',
          prepareNote: 'Please clear the hallway.',
          movedFrom: null,
        },
      ],
      // No photo is shared yet (slice 3, shared-photos-api.test.ts).
      photos: [],
    });
    const text = JSON.stringify(body);
    for (const hidden of [
      'Harbour Lane, 9999',
      'Away that week',
      'Ann Customer',
      'Robin',
      'Sam',
      'Alex',
      'flag',
      'version',
      'worksiteId',
    ])
      expect(text).not.toContain(hidden);
  });

  it('counts each opening and shows it to the office', async () => {
    const { link, token } = await newLink();
    expect((await view(token)).status).toBe(200);
    expect((await view(token)).status).toBe(200);
    const list = await json<{ links: Link[] }>(
      await call(`/api/v1/projects/${PROJECT}/links`, { cookie: admin }),
    );
    const listed = list.links.find((entry) => entry.id === link.id);
    expect(listed?.openCount).toBe(2);
    expect(listed?.lastOpenedAt).not.toBeNull();
  });

  it('never shows another project’s visits', async () => {
    await confirmedVisit(OTHER.project, OTHER.site);
    const ours = await confirmedVisit();
    const { token } = await newLink();
    const body = await json<View>(await view(token));
    expect(body.visits.map((visit) => visit.id)).toEqual([ours]);
    expect(JSON.stringify(body)).not.toContain('Other');
  });

  it('answers the same not found for unknown, revoked and expired links and archived projects', async () => {
    const expectUnusable = async (token: string, label: string): Promise<void> => {
      const response = await view(token);
      expect(response.status, label).toBe(404);
      expect(await json(response), label).toMatchObject({ reason: 'link-unusable' });
    };
    await expectUnusable('a'.repeat(43), 'unknown');
    await expectUnusable('short', 'implausible');

    const revoked = await newLink();
    await call(`/api/v1/project-links/${revoked.link.id}/revoke`, {
      method: 'POST',
      cookie: admin,
      body: {},
    });
    await expectUnusable(revoked.token, 'revoked');

    const expired = await newLink();
    await env.DB.prepare('UPDATE project_links SET expires_on = ? WHERE id = ?')
      .bind(daysAfter(today(), -1), expired.link.id)
      .run();
    await expectUnusable(expired.token, 'expired');
    const listed = await json<{ links: Link[] }>(
      await call(`/api/v1/projects/${PROJECT}/links`, { cookie: admin }),
    );
    expect(listed.links.find((link) => link.id === expired.link.id)?.state).toBe('expired');

    const lastDay = await newLink();
    await env.DB.prepare('UPDATE project_links SET expires_on = ? WHERE id = ?')
      .bind(today(), lastDay.link.id)
      .run();
    expect((await view(lastDay.token)).status).toBe(200);

    const archived = await newLink(OTHER.project);
    await env.DB.prepare("UPDATE projects SET state = 'archived' WHERE id = ?")
      .bind(OTHER.project)
      .run();
    await expectUnusable(archived.token, 'archived project');

    const missing = await view(undefined);
    expect(missing.status).toBe(422);
    // Unusable openings are not counted.
    const counts = await env.DB.prepare(
      'SELECT SUM(open_count) AS n FROM project_links WHERE id IN (?, ?, ?)',
    )
      .bind(revoked.link.id, expired.link.id, archived.link.id)
      .first<{ n: number }>();
    expect(counts?.n).toBe(0);
  });

  it('needs no session, and a member or customer session adds nothing', async () => {
    const { token } = await newLink();
    const anonymous = await json(await view(token));
    expect(await json(await view(token, robin))).toEqual(anonymous);
  });

  it('is limited per client address like a sign-in step', async () => {
    expect(limitFor('projectLink.view', 'POST', null, '192.0.2.7')).toEqual({
      kind: 'auth',
      key: 'auth:192.0.2.7',
    });
    const { token } = await newLink();
    const limiter = new MemoryRateLimiter(
      {
        auth: { limit: 2, periodSeconds: 60 },
        mutation: { limit: 100, periodSeconds: 60 },
        agent: { limit: 100, periodSeconds: 60 },
      },
      () => 0,
    );
    const binding = (kind: LimitKind): RateLimit => ({
      limit: async ({ key }) => ({ success: await limiter.allow(kind, key) }),
    });
    const limited = { AUTH_RATE_LIMIT: binding('auth'), MUTATION_RATE_LIMIT: binding('mutation') };
    const open = (address: string): Promise<Response> =>
      call('/api/v1/project-link/view', {
        method: 'POST',
        body: { token },
        headers: { 'cf-connecting-ip': address },
        env: limited,
      });
    const statuses = [];
    for (let i = 0; i < 3; i += 1) statuses.push((await open('192.0.2.7')).status);
    expect(statuses).toEqual([200, 200, 429]);
    expect((await open('192.0.2.8')).status).toBe(200);
  });
});

describe('retention of read-only project links', () => {
  it('deletes links 30 days after they were revoked or expired, and keeps working ones', async () => {
    const working = await newLink();
    const revokedLong = await newLink();
    const revokedRecently = await newLink();
    const expiredLong = await newLink();
    const now = Date.now();
    const daysAgo = (days: number): string => new Date(now - days * 86_400_000).toISOString();
    await env.DB.batch([
      env.DB.prepare('UPDATE project_links SET revoked_at = ?, revoked_by = ? WHERE id = ?').bind(
        daysAgo(31),
        DEMO.admin,
        revokedLong.link.id,
      ),
      env.DB.prepare('UPDATE project_links SET revoked_at = ?, revoked_by = ? WHERE id = ?').bind(
        daysAgo(2),
        DEMO.admin,
        revokedRecently.link.id,
      ),
      env.DB.prepare('UPDATE project_links SET expires_on = ? WHERE id = ?').bind(
        daysAfter(today(), -32),
        expiredLong.link.id,
      ),
    ]);
    const graceStart = daysAgo(30);
    const store = new D1RetentionStore(env.DB);
    expect(
      await store.deleteSpentProjectLinks(
        graceStart,
        localDateIn(new Date(graceStart), 'Europe/Brussels'),
        500,
      ),
    ).toBe(2);
    const left = await env.DB.prepare('SELECT id FROM project_links ORDER BY id').all<{
      id: string;
    }>();
    expect(left.results.map((row) => row.id).sort()).toEqual(
      [working.link.id, revokedRecently.link.id].sort(),
    );
  });

  it('deletes an archived project’s links, so the project itself can go later', async () => {
    const link = await newLink(OTHER.project);
    // Archived long ago, with no site left: the ended-records sweep may delete the project.
    await env.DB.batch([
      env.DB.prepare('DELETE FROM worksites WHERE id = ?').bind(OTHER.site),
      env.DB.prepare(
        "UPDATE projects SET state = 'archived', updated_at = '2000-01-01T00:00:00.000Z' WHERE id = ?",
      ).bind(OTHER.project),
    ]);
    const store = new D1RetentionStore(env.DB);
    // While the link exists the project stays, and the night does not fail.
    const before = await store.deleteEndedRecords('2010-01-01', '2010-01-01T00:00:00.000Z', 500);
    expect(before.projects).toBe(0);
    const graceStart = new Date(Date.now() - 30 * 86_400_000).toISOString();
    expect(await store.deleteSpentProjectLinks(graceStart, '2000-01-01', 500)).toBe(1);
    expect(
      (
        await env.DB.prepare('SELECT COUNT(*) AS n FROM project_links WHERE id = ?')
          .bind(link.link.id)
          .first<{ n: number }>()
      )?.n,
    ).toBe(0);
    const after = await store.deleteEndedRecords('2010-01-01', '2010-01-01T00:00:00.000Z', 500);
    expect(after.projects).toBe(1);
  });
});
