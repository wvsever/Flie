import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { daysAfter } from '../../src/domain/project-links';
import { D1RetentionStore } from '../../src/worker/adapters/d1-retention-store';
import { limitFor } from '../../src/worker/rate-limit';
import worker from '../../src/worker/index';
import { call, DEMO, json, ORIGIN, resetDatabase, signIn, workerEnv } from '../support/api';

// BC19 second slice (ADR 0040 amendment): a read-only snag link per subcontractor. Administrators
// make and revoke links for one site and one employer named on its snags; anyone holding a working
// link sees that employer's snags on that site, with their photos, and nothing else.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const OWN = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
const ROOFING = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02';
const TILING = 'c0ffee00-0000-4000-8000-0000000000e1';
const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...new Array<number>(60).fill(7)]);

interface Link {
  id: string;
  worksiteId: string;
  employerId: string;
  employerName: string;
  label: string;
  expiresOn: string;
  state: 'active' | 'expired' | 'revoked';
  createdByName: string;
  revokedAt: string | null;
  openCount: number;
  lastOpenedAt: string | null;
}
interface Created {
  link: Link;
  token: string | null;
}
interface LinkedSnag {
  id: string;
  location: string;
  description: string;
  state: string;
  recordedAt: string;
  stateSince: string;
  photos: { id: string; createdAt: string }[];
}
interface View {
  companyName: string;
  siteLabel: string;
  employerName: string;
  snags: LinkedSnag[];
}

const today = (): string => localDateIn(new Date(), 'Europe/Brussels');

let admin = '';
let sam = '';
let robin = '';

beforeEach(async () => {
  await resetDatabase();
  await env.DB.prepare(
    "INSERT INTO employers (id, display_name, own_company, created_at, updated_at) VALUES (?, 'Example Tiling (demo)', 0, '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z')",
  )
    .bind(TILING)
    .run();
  [admin, sam, robin] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

async function snag(
  employer: string | null,
  site = HARBOUR,
  location = 'First floor, bathroom',
): Promise<string> {
  const id = crypto.randomUUID();
  const response = await call(`/api/v1/worksites/${site}/snags`, {
    method: 'POST',
    cookie: admin,
    body: {
      id,
      location,
      description: 'Grout missing behind the bath.',
      responsibleEmployerId: employer,
    },
  });
  expect(response.status).toBe(201);
  return id;
}

function createLink(
  fields: Record<string, unknown> = {},
  cookie = admin,
  site = HARBOUR,
): Promise<Response> {
  return call(`/api/v1/worksites/${site}/snag-links`, {
    method: 'POST',
    cookie,
    body: {
      id: crypto.randomUUID(),
      employerId: ROOFING,
      label: 'Sent to the roofer',
      expiresOn: daysAfter(today(), 30),
      ...fields,
    },
  });
}

async function newLink(
  fields: Record<string, unknown> = {},
  site = HARBOUR,
): Promise<{ link: Link; token: string }> {
  const response = await createLink(fields, admin, site);
  expect(response.status).toBe(201);
  const created = await json<Created>(response);
  expect(created.token).not.toBeNull();
  return { link: created.link, token: created.token ?? '' };
}

function view(token: unknown, cookie: string | null = null): Promise<Response> {
  return call('/api/v1/snag-link/view', { method: 'POST', body: { token }, cookie });
}

function linkPhoto(token: unknown, photoId: string): Promise<Response> {
  return call(`/api/v1/snag-link/photos/${photoId}`, { method: 'POST', body: { token } });
}

async function putPhoto(snagId: string): Promise<string> {
  const photoId = crypto.randomUUID();
  const request = new Request(`${ORIGIN}/api/v1/snags/${snagId}/photos/${photoId}`, {
    method: 'PUT',
    headers: { cookie: admin, 'content-type': 'image/jpeg', 'sec-fetch-site': 'same-origin' },
    body: JPEG,
  });
  const response = await worker.fetch(
    request as Request<unknown, IncomingRequestCfProperties>,
    workerEnv(),
  );
  expect(response.status).toBe(201);
  return photoId;
}

async function expectUnusable(token: string, why: string): Promise<void> {
  const response = await view(token);
  expect(response.status, why).toBe(404);
  expect((await json<{ reason?: string }>(response)).reason, why).toBe('link-unusable');
}

describe('managing snag links', () => {
  it('makes a link for a subcontractor with snags on the site and shows its token once', async () => {
    await snag(ROOFING);
    const id = crypto.randomUUID();
    const response = await createLink({ id });
    expect(response.status).toBe(201);
    const created = await json<Created>(response);
    expect(created.token).toMatch(/^[A-Za-z0-9_-]{43}$/);
    expect(created.link).toMatchObject({
      id,
      worksiteId: HARBOUR,
      employerId: ROOFING,
      employerName: 'Example Roofing Subcontractor (demo)',
      label: 'Sent to the roofer',
      state: 'active',
      openCount: 0,
      lastOpenedAt: null,
    });
    // Only the hash is stored, and the audit event holds neither token nor hash.
    const row = await env.DB.prepare('SELECT token_hash FROM snag_links WHERE id = ?')
      .bind(id)
      .first<{ token_hash: string }>();
    expect(row?.token_hash).not.toContain(created.token ?? '-');
    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'snag-link'",
    ).all<{ action: string; metadata: string }>();
    expect(audit.results.map((event) => event.action)).toEqual(['snag-link.created']);
    expect(audit.results[0]?.metadata).not.toContain(created.token ?? '-');
    expect(audit.results[0]?.metadata).not.toContain(row?.token_hash ?? '-');

    // The office's list names whom a link can be for: only companies other than ours with snags.
    await snag(OWN);
    const listed = await json<{ links: Link[]; employers: { id: string; snagCount: number }[] }>(
      await call(`/api/v1/worksites/${HARBOUR}/snag-links`, { cookie: admin }),
    );
    expect(listed.links.map((link) => link.id)).toEqual([id]);
    expect(listed.employers).toEqual([
      { id: ROOFING, displayName: 'Example Roofing Subcontractor (demo)', snagCount: 1 },
    ]);
  });

  it('replays a repeated create without the token and refuses the id with other content', async () => {
    await snag(ROOFING);
    const id = crypto.randomUUID();
    const body = { id, label: 'Roofer', expiresOn: daysAfter(today(), 10) };
    expect((await createLink(body)).status).toBe(201);
    const replay = await createLink(body);
    expect(replay.status).toBe(201);
    const replayed = await json<Created>(replay);
    expect(replayed.token).toBeNull();
    expect(replayed.link.id).toBe(id);
    const reused = await createLink({ ...body, label: 'Something else' });
    expect(reused.status).toBe(409);
    expect((await json<{ reason: string }>(reused)).reason).toBe('mutation-reused');
    const rows = await env.DB.prepare('SELECT COUNT(*) AS n FROM snag_links').first<{
      n: number;
    }>();
    expect(rows?.n).toBe(1);
  });

  it('refuses a company without snags on the site, our own company and a bad expiry', async () => {
    await snag(ROOFING, YARD);
    await snag(OWN);
    const reason = async (response: Response): Promise<string | undefined> =>
      (await json<{ reason?: string }>(response)).reason;
    // Roofing has snags on the yard, not on the harbour; our own company never gets a link.
    const elsewhere = await createLink();
    expect(elsewhere.status).toBe(422);
    expect(await reason(elsewhere)).toBe('no-snags');
    expect(await reason(await createLink({ employerId: OWN }))).toBe('no-snags');
    expect(await reason(await createLink({ employerId: crypto.randomUUID() }))).toBe('no-snags');
    await snag(ROOFING);
    expect(await reason(await createLink({ expiresOn: daysAfter(today(), 91) }))).toBe('too-far');
    expect(await reason(await createLink({ expiresOn: daysAfter(today(), -1) }))).toBe('past');
    expect((await createLink({ expiresOn: daysAfter(today(), 90) })).status).toBe(201);
    expect(await reason(await createLink({ label: ' ' }))).toBe('required');
  });

  it('answers 404 to supervisors and workers on every staff route', async () => {
    await snag(ROOFING);
    const { link } = await newLink();
    for (const cookie of [sam, robin]) {
      expect((await call(`/api/v1/worksites/${HARBOUR}/snag-links`, { cookie })).status).toBe(404);
      expect((await createLink({}, cookie)).status).toBe(404);
      expect(
        (await call(`/api/v1/snag-links/${link.id}/revoke`, { method: 'POST', cookie, body: {} }))
          .status,
      ).toBe(404);
    }
    expect((await call(`/api/v1/worksites/${HARBOUR}/snag-links`)).status).toBe(401);
    const stored = await env.DB.prepare('SELECT revoked_at FROM snag_links WHERE id = ?')
      .bind(link.id)
      .first<{ revoked_at: string | null }>();
    expect(stored?.revoked_at).toBeNull();
  });

  it('is turned off on a public demo, as the customer link is', async () => {
    await snag(ROOFING);
    const refused = await call(`/api/v1/worksites/${HARBOUR}/snag-links`, {
      method: 'POST',
      cookie: admin,
      body: { id: crypto.randomUUID(), employerId: ROOFING, label: 'Demo', expiresOn: today() },
      env: { DEMO_MODE: 'public-demo' },
    });
    expect(refused.status).toBe(403);
    expect((await json<{ reason: string }>(refused)).reason).toBe('demo-disabled');
  });

  it('refuses a link on an archived site', async () => {
    await snag(ROOFING);
    await env.DB.prepare("UPDATE worksites SET state = 'archived' WHERE id = ?")
      .bind(HARBOUR)
      .run();
    const refused = await createLink();
    expect(refused.status).toBe(409);
    expect((await json<{ reason: string }>(refused)).reason).toBe('site-archived');
  });
});

describe('opening a snag link', () => {
  it('shows only that company’s snags on that site, without people, and counts openings', async () => {
    const roofing = await snag(ROOFING, HARBOUR, 'Roof, north side');
    await snag(TILING, HARBOUR, 'Bathroom');
    await snag(OWN, HARBOUR, 'Hallway');
    await snag(null, HARBOUR, 'Garden');
    await snag(ROOFING, YARD, 'Yard shed');
    const { link, token } = await newLink();

    const response = await view(token);
    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toContain('no-store');
    const shown = await json<View>(response);
    expect(shown).toMatchObject({
      companyName: 'Flie Demo',
      siteLabel: 'Harbour Lane 12 (demo)',
      employerName: 'Example Roofing Subcontractor (demo)',
    });
    expect(shown.snags.map((item) => item.id)).toEqual([roofing]);
    expect(Object.keys(shown.snags[0] ?? {}).sort()).toEqual(
      [
        'description',
        'fixBy',
        'id',
        'location',
        'photos',
        'recordedAt',
        'state',
        'stateSince',
      ].sort(),
    );
    // No member or worker name, no address and no other company anywhere in the answer.
    const text = JSON.stringify(shown);
    const names = await env.DB.prepare(
      'SELECT display_name AS name FROM users UNION SELECT display_name FROM workers',
    ).all<{ name: string }>();
    for (const { name } of names.results) expect(text).not.toContain(name);
    const site = await env.DB.prepare('SELECT address FROM worksites WHERE id = ?')
      .bind(HARBOUR)
      .first<{ address: string }>();
    expect(text).not.toContain(site?.address ?? '-');
    expect(text).not.toContain('Tiling');
    expect(text).not.toContain('Yard shed');

    // A session adds nothing; each successful opening is counted.
    expect(await json(await view(token, robin))).toEqual(shown);
    const listed = await json<{ links: Link[] }>(
      await call(`/api/v1/worksites/${HARBOUR}/snag-links`, { cookie: admin }),
    );
    const counted = listed.links.find((item) => item.id === link.id);
    expect(counted?.openCount).toBe(2);
    expect(counted?.lastOpenedAt).not.toBeNull();
  });

  it('keeps one link per company: another company’s link shows only its own snags', async () => {
    await snag(ROOFING);
    const tiling = await snag(TILING);
    const { token } = await newLink({ employerId: TILING });
    const shown = await json<View>(await view(token));
    expect(shown.snags.map((item) => item.id)).toEqual([tiling]);
    expect(shown.employerName).toBe('Example Tiling (demo)');
  });

  it('answers the same 404 for a wrong, revoked or expired token and an archived site', async () => {
    await snag(ROOFING);
    await snag(ROOFING, YARD);
    await expectUnusable('A'.repeat(43), 'unknown token');
    await expectUnusable('short', 'implausible token');

    const revoked = await newLink();
    const revoke = await call(`/api/v1/snag-links/${revoked.link.id}/revoke`, {
      method: 'POST',
      cookie: admin,
      body: {},
    });
    expect(revoke.status).toBe(200);
    expect((await json<Link>(revoke)).state).toBe('revoked');
    // Revoking again changes nothing.
    expect(
      (
        await call(`/api/v1/snag-links/${revoked.link.id}/revoke`, {
          method: 'POST',
          cookie: admin,
          body: {},
        })
      ).status,
    ).toBe(200);
    await expectUnusable(revoked.token, 'revoked');

    const expired = await newLink();
    await env.DB.prepare('UPDATE snag_links SET expires_on = ? WHERE id = ?')
      .bind(daysAfter(today(), -1), expired.link.id)
      .run();
    await expectUnusable(expired.token, 'expired');
    const lastDay = await newLink();
    await env.DB.prepare('UPDATE snag_links SET expires_on = ? WHERE id = ?')
      .bind(today(), lastDay.link.id)
      .run();
    expect((await view(lastDay.token)).status).toBe(200);

    const archived = await newLink({}, YARD);
    await env.DB.prepare("UPDATE worksites SET state = 'archived' WHERE id = ?").bind(YARD).run();
    await expectUnusable(archived.token, 'archived site');

    expect((await view(undefined)).status).toBe(422);
    const counts = await env.DB.prepare(
      'SELECT SUM(open_count) AS n FROM snag_links WHERE id IN (?, ?, ?)',
    )
      .bind(revoked.link.id, expired.link.id, archived.link.id)
      .first<{ n: number }>();
    expect(counts?.n).toBe(0);
    const audit = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM audit_events WHERE action = 'snag-link.revoked'",
    ).first<{ n: number }>();
    expect(audit?.n).toBe(1);
  });

  it('serves a photo only of that company’s snags on that site, while the link works', async () => {
    const roofing = await snag(ROOFING);
    const tiling = await snag(TILING);
    const yard = await snag(ROOFING, YARD);
    const own = await putPhoto(roofing);
    const other = await putPhoto(tiling);
    const elsewhere = await putPhoto(yard);
    const { link, token } = await newLink();

    const shown = await json<View>(await view(token));
    expect(shown.snags[0]?.photos.map((photo) => photo.id)).toEqual([own]);
    const image = await linkPhoto(token, own);
    expect(image.status).toBe(200);
    expect(image.headers.get('content-type')).toBe('image/jpeg');
    expect(image.headers.get('cache-control')).toBe('private, no-store');
    expect(new Uint8Array(await image.arrayBuffer())).toEqual(JPEG);

    for (const photoId of [other, elsewhere, crypto.randomUUID()]) {
      const refused = await linkPhoto(token, photoId);
      expect(refused.status, photoId).toBe(404);
      expect((await json<{ reason: string }>(refused)).reason, photoId).toBe('link-unusable');
    }
    expect((await linkPhoto(token, 'not-an-id')).status).toBe(404);
    expect((await linkPhoto('B'.repeat(43), own)).status).toBe(404);
    // Photo requests are not openings; a token is never accepted in the address.
    const listed = await json<{ links: Link[] }>(
      await call(`/api/v1/worksites/${HARBOUR}/snag-links`, { cookie: admin }),
    );
    expect(listed.links[0]?.openCount).toBe(1);
    expect(
      (await call(`/api/v1/snag-link/photos/${own}?token=${token}`, { method: 'GET' })).status,
    ).toBe(405);

    await call(`/api/v1/snag-links/${link.id}/revoke`, { method: 'POST', cookie: admin, body: {} });
    expect((await linkPhoto(token, own)).status).toBe(404);
  });

  it('is limited per client address like a sign-in step', () => {
    for (const route of ['snagLink.view', 'snagLink.photo'] as const)
      expect(limitFor(route, 'POST', null, '192.0.2.7')).toEqual({
        kind: 'auth',
        key: 'auth:192.0.2.7',
      });
  });
});

describe('retention of snag links', () => {
  it('deletes links 30 days after they ended and those of a site archived long ago', async () => {
    await snag(ROOFING);
    await snag(ROOFING, YARD);
    const working = await newLink();
    const revokedLong = await newLink();
    const revokedRecently = await newLink();
    const expiredLong = await newLink();
    const yard = await newLink({}, YARD);
    const now = Date.now();
    const daysAgo = (days: number): string => new Date(now - days * 86_400_000).toISOString();
    await env.DB.batch([
      env.DB.prepare('UPDATE snag_links SET revoked_at = ?, revoked_by = ? WHERE id = ?').bind(
        daysAgo(31),
        DEMO.admin,
        revokedLong.link.id,
      ),
      env.DB.prepare('UPDATE snag_links SET revoked_at = ?, revoked_by = ? WHERE id = ?').bind(
        daysAgo(2),
        DEMO.admin,
        revokedRecently.link.id,
      ),
      env.DB.prepare('UPDATE snag_links SET expires_on = ? WHERE id = ?').bind(
        daysAfter(today(), -32),
        expiredLong.link.id,
      ),
      env.DB.prepare(
        "UPDATE worksites SET state = 'archived', updated_at = '2000-01-01T00:00:00.000Z' WHERE id = ?",
      ).bind(YARD),
    ]);
    const graceStart = daysAgo(30);
    const store = new D1RetentionStore(env.DB);
    expect(
      await store.deleteSpentSnagLinks(
        graceStart,
        localDateIn(new Date(graceStart), 'Europe/Brussels'),
        500,
      ),
    ).toBe(3);
    const left = await env.DB.prepare('SELECT id FROM snag_links').all<{ id: string }>();
    expect(left.results.map((row) => row.id).sort()).toEqual(
      [working.link.id, revokedRecently.link.id].sort(),
    );
    expect(yard.link.id).not.toBe(working.link.id);
  });
});
