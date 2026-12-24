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
  noticePostedOn: string | null;
  startLetterSentOn: string | null;
  mustStartBy: string | null;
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

  it('stores a signalling authorisation in the database (migration 0077)', async () => {
    const created = await permit(await add({ ...container, kind: 'signalling' }));
    expect(created).toMatchObject({ kind: 'signalling', label: null, version: 1 });
    const listing = await json<Listing>(await list(admin));
    expect(listing.permits.map((p) => p.kind)).toEqual(['signalling']);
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

describe("the office's own dates", () => {
  it('records, changes and clears the three dates, and audits none of them', async () => {
    const created = await permit(
      await add({
        ...container,
        noticePostedOn: '2026-11-20',
        mustStartBy: '2028-11-15',
        gipodReference: 'SYNTH-GIPOD-0001',
        gipodEnteredOn: '2026-10-28',
      }),
    );
    expect(created).toMatchObject({
      noticePostedOn: '2026-11-20',
      startLetterSentOn: null,
      mustStartBy: '2028-11-15',
    });
    const changed = await call(`/api/v1/site-permits/${created.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: {
        startLetterSentOn: '2026-11-22',
        mustStartBy: null,
        gipodRequestedOn: '2026-09-10',
        version: 1,
      },
    });
    expect(changed.status).toBe(200);
    expect(await json<Permit>(changed)).toMatchObject({
      noticePostedOn: '2026-11-20',
      startLetterSentOn: '2026-11-22',
      mustStartBy: null,
      gipodReference: 'SYNTH-GIPOD-0001',
      gipodRequestedOn: '2026-09-10',
      gipodEnteredOn: '2026-10-28',
      validUntil: container.validUntil,
      version: 2,
    });
    const bad = await add({ ...container, noticePostedOn: '20-11-2026' });
    expect(bad.status).toBe(422);
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE resource_type = 'site-permit'",
    ).all<{ metadata: string }>();
    for (const row of audit.results)
      for (const value of ['2026-11-20', '2026-11-22', '2028-11-15', '2026-09-10', 'SYNTH-GIPOD'])
        expect(row.metadata).not.toContain(value);
  });
});

describe("the crew's view on Today", () => {
  const today = (): string => localDateIn(new Date(), ZONE);
  const current = (): Record<string, unknown> => ({
    ...container,
    validFrom: addDays(today(), -7),
    validUntil: addDays(today(), 7),
    noticePostedOn: addDays(today(), -30),
    startLetterSentOn: addDays(today(), -20),
    mustStartBy: addDays(today(), 700),
    gipodReference: 'SYNTH-GIPOD-0001',
    gipodRequestedOn: addDays(today(), -70),
    gipodEnteredOn: addDays(today(), -40),
  });

  interface CrewListing {
    date: string;
    permits: Record<string, unknown>[];
  }
  async function mine(cookie: string, query = ''): Promise<Response> {
    return call(`/api/v1/me/site-permits${query}`, { cookie });
  }
  async function ids(cookie: string): Promise<unknown[]> {
    const response = await mine(cookie);
    expect(response.status).toBe(200);
    return (await json<CrewListing>(response)).permits.map((p) => p['id']);
  }

  it("shows the crew today's site permits, without who issued them or the office's dates", async () => {
    const own = await permit(await add(current()));
    const answer = await mine(employee);
    expect(answer.status).toBe(200);
    const listing = await json<CrewListing>(answer);
    expect(listing.date).toBe(today());
    expect(listing.permits).toEqual([
      {
        id: own.id,
        worksiteId: SITE.harbour,
        kind: 'container',
        label: null,
        reference: container.reference,
        validFrom: addDays(today(), -7),
        validUntil: addDays(today(), 7),
        conditions: container.conditions,
        region: null,
      },
    ]);
    await env.DB.prepare("UPDATE worksites SET region = 'flanders' WHERE id = ?")
      .bind(SITE.harbour)
      .run();
    const flemish = await json<CrewListing>(await mine(employee));
    expect(flemish.permits).toEqual([expect.objectContaining({ region: 'flanders' })]);
    const one = await mine(employee, `?worksiteId=${SITE.harbour}`);
    expect(one.status).toBe(200);
    expect((await json<CrewListing>(one)).permits).toHaveLength(1);
    // The site's supervisor, assigned there today, reads the same view on Today.
    expect(await ids(supervisor)).toEqual([own.id]);
    // The crew still changes nothing and still reads no office listing.
    expect((await list(employee, `?worksiteId=${SITE.harbour}`)).status).toBe(403);
    const patch = await call(`/api/v1/site-permits/${own.id}`, {
      method: 'PATCH',
      cookie: employee,
      body: { validUntil: addDays(today(), 30), version: 1 },
    });
    expect(patch.status).toBe(403);
  });

  it('leaves out ended permits, and those of an unassigned site and of another worker', async () => {
    await permit(
      await add({
        ...current(),
        validFrom: addDays(today(), -20),
        validUntil: addDays(today(), -1),
      }),
    );
    // The yard: no assignment for the demo worker.
    const yard = await permit(await add({ ...current(), worksiteId: SITE.yard }));
    // Another worker's site: only the roofer is assigned there.
    const other = crypto.randomUUID();
    const now = new Date().toISOString();
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO worksites (id, label, timezone, created_at, updated_at) VALUES (?, 'Other crew site (demo)', ?, ?, ?)",
      ).bind(other, ZONE, now, now),
      env.DB.prepare(
        "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES (?, '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03', ?, 'crew', '2026-01-05', NULL, ?, ?)",
      ).bind(crypto.randomUUID(), other, now, now),
    ]);
    const othersPermit = await permit(await add({ ...current(), worksiteId: other }));

    expect(await ids(employee)).toEqual([]);
    for (const site of [SITE.yard, other, UNKNOWN])
      expect((await mine(employee, `?worksiteId=${site}`)).status).toBe(404);
    expect((await mine(employee, '?worksiteId=not-an-id')).status).toBe(422);
    // The office still sees them all.
    const all = (await json<Listing>(await list(admin))).permits.map((p) => p.id);
    expect(all).toEqual(expect.arrayContaining([yard.id, othersPermit.id]));
  });

  it('shows nothing for a site assigned from tomorrow or archived, and nothing without a worker record', async () => {
    const yard = await permit(await add({ ...current(), worksiteId: SITE.yard }));
    const now = new Date().toISOString();
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES (?, '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02', ?, 'crew', ?, NULL, ?, ?)",
      ).bind(crypto.randomUUID(), SITE.yard, addDays(today(), 1), now, now),
      // The demo worker's assignment at the archived depot runs on, but the site is archived.
      env.DB.prepare(
        "UPDATE assignments SET ends_on = NULL WHERE id = '9d6a5b8f-2c7e-4f4a-8b5d-6e7f8a9b0c04'",
      ),
      env.DB.prepare(
        "INSERT INTO site_permits (id, worksite_id, kind, valid_from, valid_until, created_at, updated_at) VALUES (?, ?, 'scaffold', ?, ?, ?, ?)",
      ).bind(
        crypto.randomUUID(),
        SITE.archived,
        addDays(today(), -5),
        addDays(today(), 5),
        now,
        now,
      ),
    ]);
    expect(await ids(employee)).toEqual([]);
    expect((await mine(employee, `?worksiteId=${SITE.yard}`)).status).toBe(404);
    expect((await mine(employee, `?worksiteId=${SITE.archived}`)).status).toBe(404);
    expect(yard.id).toBeTruthy();

    expect(await json<CrewListing>(await mine(admin))).toEqual({
      date: today(),
      permits: [],
      signalChecklist: false,
    });
    expect((await call('/api/v1/me/site-permits')).status).toBe(401);
  });
});

describe('the reminder setting', () => {
  it('starts at 14 days, saves a new value against its version, and refuses a stale one', async () => {
    const path = '/api/v1/site-permit-settings';
    expect(await json(await call(path, { cookie: admin }))).toEqual({
      reminderDays: 14,
      emailReminders: false,
      vehiclePaperEmailReminders: false,
      version: 0,
      mail: 'not-configured',
    });
    const saved = await call(path, {
      method: 'PUT',
      cookie: admin,
      body: { reminderDays: 7, version: 0 },
    });
    expect(saved.status).toBe(200);
    expect(await json(saved)).toEqual({
      reminderDays: 7,
      emailReminders: false,
      vehiclePaperEmailReminders: false,
      version: 1,
    });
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
