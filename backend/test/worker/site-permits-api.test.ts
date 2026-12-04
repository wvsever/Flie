import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn, startOfLocalDay } from '../../src/domain/dates';
import { yearsBefore } from '../../src/domain/retention';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC16, ADR 0036: municipal and road-authority permits per site. Administrators record them;
// the site's supervisor reads them; workers see nothing. References, never copies.
const SITE = {
  /** Supervised by the demo supervisor. */
  harbour: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
  /** Not supervised by the demo supervisor. */
  yard: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02',
  archived: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03',
};
const UNKNOWN = '00000000-0000-4000-8000-000000000000';
const ZONE = 'Europe/Brussels';

interface Permit {
  id: string;
  worksiteId: string;
  kind: string;
  label: string | null;
  authority: string;
  reference: string | null;
  validFrom: string;
  validUntil: string;
  conditions: string | null;
  version: number;
}
interface Listing {
  permits: Permit[];
  reminderDays: number;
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

const container = {
  worksiteId: SITE.harbour,
  kind: 'container',
  authority: 'Exampletown road authority',
  reference: 'SYNTH-PERMIT-0001',
  validFrom: '2026-11-30',
  validUntil: '2026-12-04',
  conditions: 'Weekdays from 7:00 to 18:00.',
};

async function add(body: Record<string, unknown>, cookie = admin, id = crypto.randomUUID()) {
  return call('/api/v1/site-permits', { method: 'POST', cookie, body: { id, ...body } });
}

async function permit(response: Response, status = 201): Promise<Permit> {
  expect(response.status, await response.clone().text()).toBe(status);
  return (await json<{ permit: Permit }>(response)).permit;
}

async function list(cookie: string, query = ''): Promise<Response> {
  return call(`/api/v1/site-permits${query}`, { cookie });
}

const reason = async (response: Response): Promise<string | undefined> =>
  (await json<{ reason?: string }>(response)).reason;

describe('site permits', () => {
  it('records a permit, lists it with the default reminder, and audits without the values', async () => {
    const created = await permit(await add(container));
    expect(created).toMatchObject({ ...container, label: null, version: 1 });
    const listing = await json<Listing>(await list(admin));
    expect(listing.reminderDays).toBe(14);
    expect(listing.permits.map((p) => p.id)).toEqual([created.id]);

    const audit = await env.DB.prepare(
      "SELECT action, resource_id, metadata FROM audit_events WHERE resource_type = 'site-permit'",
    ).all<{ action: string; resource_id: string; metadata: string }>();
    expect(audit.results).toHaveLength(1);
    expect(audit.results[0]).toMatchObject({
      action: 'site-permit.added',
      resource_id: created.id,
    });
    const metadata = audit.results[0]?.metadata ?? '';
    for (const value of [container.reference, container.authority, container.validUntil])
      expect(metadata).not.toContain(value);
  });

  it('extends a permit by changing its last day, and audits it as an extension', async () => {
    const created = await permit(await add(container));
    const extended = await call(`/api/v1/site-permits/${created.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { validUntil: '2026-12-11', version: created.version },
    });
    expect(extended.status).toBe(200);
    expect(await json<Permit>(extended)).toMatchObject({ validUntil: '2026-12-11', version: 2 });
    const corrected = await call(`/api/v1/site-permits/${created.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { reference: 'SYNTH-PERMIT-0002', version: 2 },
    });
    expect(corrected.status).toBe(200);
    const actions = await env.DB.prepare(
      "SELECT action FROM audit_events WHERE resource_type = 'site-permit' ORDER BY rowid",
    ).all<{ action: string }>();
    expect(actions.results.map((row) => row.action)).toEqual([
      'site-permit.added',
      'site-permit.extended',
      'site-permit.changed',
    ]);
  });

  it('refuses a stale version, another kind or site, and invalid fields', async () => {
    const created = await permit(await add(container));
    const path = `/api/v1/site-permits/${created.id}`;
    const stale = await call(path, {
      method: 'PATCH',
      cookie: admin,
      body: { validUntil: '2026-12-11', version: 7 },
    });
    expect(stale.status).toBe(409);
    expect(await reason(stale)).toBe('stale-version');
    const otherKind = await call(path, {
      method: 'PATCH',
      cookie: admin,
      body: { kind: 'crane', version: 1 },
    });
    expect(otherKind.status).toBe(422);
    const otherSite = await call(path, {
      method: 'PATCH',
      cookie: admin,
      body: { worksiteId: SITE.yard, version: 1 },
    });
    expect(otherSite.status).toBe(422);
    const early = await call(path, {
      method: 'PATCH',
      cookie: admin,
      body: { validUntil: '2026-11-01', version: 1 },
    });
    expect(early.status).toBe(422);
    expect(await reason(early)).toBe('before-start');
    expect((await add({ ...container, kind: 'other' })).status).toBe(422);
    expect((await add({ ...container, authority: 'x'.repeat(81) })).status).toBe(422);
    // No duty asks who issued the permit: it is kept without one (migration 0060).
    const bare = await permit(await add({ ...container, authority: '' }));
    expect(bare.authority).toBeNull();
    expect((await add({ ...container, validUntil: undefined })).status).toBe(422);
  });

  it('replays the same request, and refuses an id reused for another permit', async () => {
    const id = crypto.randomUUID();
    const first = await permit(await add(container, admin, id));
    const again = await permit(await add(container, admin, id), 200);
    expect(again).toEqual(first);
    const reused = await add({ ...container, worksiteId: SITE.yard }, admin, id);
    expect(reused.status).toBe(409);
    expect(await reason(reused)).toBe('mutation-reused');
    const count = await env.DB.prepare('SELECT count(*) AS n FROM site_permits').first<{
      n: number;
    }>();
    expect(count?.n).toBe(1);
  });

  it('refuses an unknown site with 404 and an archived one with 409', async () => {
    expect((await add({ ...container, worksiteId: UNKNOWN })).status).toBe(404);
    const archived = await add({ ...container, worksiteId: SITE.archived });
    expect(archived.status).toBe(409);
    expect(await reason(archived)).toBe('site-archived');
  });

  it('removes a permit against its version', async () => {
    const created = await permit(await add(container));
    const path = `/api/v1/site-permits/${created.id}`;
    const stale = await call(path, { method: 'DELETE', cookie: admin, body: { version: 3 } });
    expect(stale.status).toBe(409);
    const removed = await call(path, { method: 'DELETE', cookie: admin, body: { version: 1 } });
    expect(removed.status).toBe(200);
    expect((await json<Listing>(await list(admin))).permits).toEqual([]);
    const again = await call(path, { method: 'DELETE', cookie: admin, body: { version: 1 } });
    expect(again.status).toBe(404);
    const actions = await env.DB.prepare(
      "SELECT action FROM audit_events WHERE resource_type = 'site-permit' ORDER BY rowid",
    ).all<{ action: string }>();
    expect(actions.results.map((row) => row.action)).toEqual([
      'site-permit.added',
      'site-permit.removed',
    ]);
  });
});

describe('who sees site permits', () => {
  it("shows a supervisor their own site's permits only, and answers 404 for another site", async () => {
    const own = await permit(await add(container));
    await permit(await add({ ...container, worksiteId: SITE.yard, kind: 'scaffold' }));

    const mine = await json<Listing>(await list(supervisor));
    expect(mine.permits.map((p) => p.id)).toEqual([own.id]);
    const ownSite = await list(supervisor, `?worksiteId=${SITE.harbour}`);
    expect(ownSite.status).toBe(200);
    expect((await json<Listing>(ownSite)).permits.map((p) => p.id)).toEqual([own.id]);
    // Another site's identifier answers like an unknown one.
    expect((await list(supervisor, `?worksiteId=${SITE.yard}`)).status).toBe(404);
    expect((await list(supervisor, `?worksiteId=${UNKNOWN}`)).status).toBe(404);
    expect((await list(supervisor, '?worksiteId=not-an-id')).status).toBe(422);

    const all = await json<Listing>(await list(admin));
    expect(all.permits).toHaveLength(2);
  });

  it('refuses workers every read and change, and supervisors every change', async () => {
    const created = await permit(await add(container));
    expect((await list(employee)).status).toBe(403);
    expect((await list(employee, `?worksiteId=${SITE.harbour}`)).status).toBe(403);
    for (const cookie of [supervisor, employee]) {
      expect((await add(container, cookie)).status).toBe(403);
      const path = `/api/v1/site-permits/${created.id}`;
      expect(
        (
          await call(path, {
            method: 'PATCH',
            cookie,
            body: { validUntil: '2027-01-01', version: 1 },
          })
        ).status,
      ).toBe(403);
      expect((await call(path, { method: 'DELETE', cookie, body: { version: 1 } })).status).toBe(
        403,
      );
      expect((await call('/api/v1/site-permit-settings', { cookie })).status).toBe(403);
      expect(
        (
          await call('/api/v1/site-permit-settings', {
            method: 'PUT',
            cookie,
            body: { reminderDays: 3, version: 0 },
          })
        ).status,
      ).toBe(403);
    }
    expect((await call('/api/v1/site-permits')).status).toBe(401);
  });
});

describe('the reminder setting', () => {
  it('starts at 14 days, saves a new value against its version, and refuses a stale one', async () => {
    const path = '/api/v1/site-permit-settings';
    expect(await json(await call(path, { cookie: admin }))).toEqual({
      reminderDays: 14,
      version: 0,
    });
    const saved = await call(path, {
      method: 'PUT',
      cookie: admin,
      body: { reminderDays: 7, version: 0 },
    });
    expect(saved.status).toBe(200);
    expect(await json(saved)).toEqual({ reminderDays: 7, version: 1 });
    const stale = await call(path, {
      method: 'PUT',
      cookie: admin,
      body: { reminderDays: 10, version: 0 },
    });
    expect(stale.status).toBe(409);
    const out = await call(path, {
      method: 'PUT',
      cookie: admin,
      body: { reminderDays: 120, version: 1 },
    });
    expect(out.status).toBe(422);
    expect((await json<Listing>(await list(supervisor))).reminderDays).toBe(7);
  });
});

describe('retention of site permits', () => {
  const today = (): string => localDateIn(new Date(), ZONE);

  it('deletes permits that ended before the ended-record cutoff, keeps later ones, and lets the archived site go', async () => {
    const { version } = await json<{ version: number }>(
      await call('/api/v1/retention-policy', { cookie: admin }),
    );
    expect(
      (
        await call('/api/v1/retention-policy', {
          method: 'PUT',
          cookie: admin,
          body: { endedRecordYears: 1, version },
        })
      ).status,
    ).toBe(200);
    const cutoff = yearsBefore(today(), 1);
    const site = crypto.randomUUID();
    const archivedAt = new Date(
      Date.parse(startOfLocalDay(addDays(cutoff, -5), ZONE)) + 36_000_000,
    ).toISOString();
    const old = crypto.randomUUID();
    const kept = crypto.randomUUID();
    const insert =
      "INSERT INTO site_permits (id, worksite_id, kind, authority, valid_from, valid_until, created_at, updated_at) VALUES (?, ?, 'container', 'Exampletown (demo)', ?, ?, ?, ?)";
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO worksites (id, label, timezone, state, created_at, updated_at) VALUES (?, 'Old site (demo)', ?, 'archived', ?, ?)",
      ).bind(site, ZONE, archivedAt, archivedAt),
      env.DB.prepare(insert).bind(
        old,
        site,
        addDays(cutoff, -30),
        addDays(cutoff, -1),
        archivedAt,
        archivedAt,
      ),
      env.DB.prepare(insert).bind(
        kept,
        SITE.harbour,
        addDays(cutoff, -30),
        cutoff,
        archivedAt,
        archivedAt,
      ),
    ]);
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );
    const exists = async (table: string, id: string): Promise<boolean> =>
      (await env.DB.prepare(`SELECT 1 FROM ${table} WHERE id = ?`).bind(id).first()) !== null;
    expect(await exists('site_permits', old)).toBe(false);
    expect(await exists('site_permits', kept)).toBe(true);
    expect(await exists('worksites', site)).toBe(false);
    const sweep = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'retention.records-sweep' ORDER BY rowid DESC LIMIT 1",
    ).first<{ metadata: string }>();
    expect(JSON.parse(sweep?.metadata ?? '{}')).toMatchObject({ ended: { sitePermits: 1 } });
  });
});
