import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import worker from '../../src/worker/index';
import { call, DEMO, json, ORIGIN, resetDatabase, signIn, workerEnv } from '../support/api';

// BC19 snag list (ADR 0040): administrators see every site's snags, a supervisor those of the
// sites they supervise today and anyone assigned to a site today those of that site. Accepting
// and reopening are for managers. Everyone else gets 404, through every path.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const DEPOT = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03';
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const OWN = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
const ROOFING = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02';
/** A second supervisor, of the yard only, and a worker assigned to the yard only. */
const ALI = {
  user: 'c1d2e3f4-0000-4000-8000-0000000000a1',
  worker: 'c1d2e3f4-0000-4000-8000-0000000000b1',
};
const LEE = {
  user: 'c1d2e3f4-0000-4000-8000-0000000000a2',
  worker: 'c1d2e3f4-0000-4000-8000-0000000000b2',
};

const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...new Array<number>(60).fill(7)]);

interface Snag {
  id: string;
  worksiteId: string;
  siteLabel: string;
  projectId: string | null;
  workOrderId: string | null;
  workOrderTitle: string | null;
  location: string;
  description: string;
  responsibleEmployerId: string | null;
  responsibleName: string | null;
  fixBy: string | null;
  state: 'open' | 'fixed' | 'accepted';
  version: number;
  recordedByName: string;
  photos: { id: string; createdAt: string }[];
}
interface SiteSnags {
  snags: Snag[];
  parties: { id: string; displayName: string; ownCompany: boolean }[];
  canManage: boolean;
  workOrders: { id: string; title: string }[];
}

let admin = '';
let sam = '';
let robin = '';
let ali = '';
let lee = '';

beforeEach(async () => {
  await resetDatabase();
  const at = '2026-01-05T08:00:00Z';
  await env.DB.batch([
    ...[
      [ALI, 'Ali Yard (demo)', 'supervisor', 'supervisor'],
      [LEE, 'Lee Yard (demo)', 'employee', 'crew'],
    ].flatMap(([who, name, role, siteRole]) => {
      const person = who as typeof ALI;
      return [
        env.DB.prepare(
          "INSERT INTO users (id, display_name, role, status, created_at, updated_at) VALUES (?, ?, ?, 'active', ?, ?)",
        ).bind(person.user, name, role, at, at),
        env.DB.prepare(
          'INSERT INTO workers (id, display_name, user_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?)',
        ).bind(person.worker, name, person.user, at, at),
        env.DB.prepare(
          "INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, '2026-01-05', NULL, ?, ?)",
        ).bind(crypto.randomUUID(), person.worker, OWN, at, at),
        env.DB.prepare(
          "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, ?, '2026-01-05', NULL, ?, ?)",
        ).bind(crypto.randomUUID(), person.worker, YARD, siteRole, at, at),
      ];
    }),
  ]);
  [admin, sam, robin, ali, lee] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
    signIn(ALI.user),
    signIn(LEE.user),
  ]);
});

function record(
  fields: Record<string, unknown> = {},
  cookie = robin,
  site = HARBOUR,
): Promise<Response> {
  return call(`/api/v1/worksites/${site}/snags`, {
    method: 'POST',
    cookie,
    body: {
      id: crypto.randomUUID(),
      location: 'Ground floor, kitchen',
      description: 'Tile cracked next to the sink.',
      ...fields,
    },
  });
}

function act(
  snag: Snag,
  action: string,
  cookie: string,
  fields: Record<string, unknown> = {},
): Promise<Response> {
  return call(`/api/v1/snags/${snag.id}/actions`, {
    method: 'POST',
    cookie,
    body: { mutationId: crypto.randomUUID(), action, version: snag.version, ...fields },
  });
}

async function reason(response: Response): Promise<string | undefined> {
  return (await json<{ reason?: string }>(response)).reason;
}

function putPhoto(cookie: string, snagId: string, photoId: string): Promise<Response> {
  const request = new Request(`${ORIGIN}/api/v1/snags/${snagId}/photos/${photoId}`, {
    method: 'PUT',
    headers: { cookie, 'content-type': 'image/jpeg', 'sec-fetch-site': 'same-origin' },
    body: JPEG,
  });
  return worker.fetch(request as Request<unknown, IncomingRequestCfProperties>, workerEnv());
}

describe('recording a snag', () => {
  it('records on a site the worker is assigned to today, and replays a repeated send', async () => {
    const id = crypto.randomUUID();
    const created = await record({ id, responsibleEmployerId: ROOFING });
    expect(created.status).toBe(201);
    const snag = await json<Snag>(created);
    expect(snag).toMatchObject({
      id,
      worksiteId: HARBOUR,
      projectId: PROJECT,
      state: 'open',
      version: 1,
      responsibleName: 'Example Roofing Subcontractor (demo)',
      recordedByName: 'Robin Worker (demo)',
      photos: [],
    });

    const replay = await record({ id, responsibleEmployerId: ROOFING });
    expect(replay.status).toBe(200);
    expect((await json<Snag>(replay)).id).toBe(id);
    const reused = await record({ id, description: 'Something else.' });
    expect(reused.status).toBe(409);
    expect(await reason(reused)).toBe('mutation-reused');

    const rows = await env.DB.prepare('SELECT count(*) AS n FROM snags').first<{ n: number }>();
    expect(rows?.n).toBe(1);
    const audit = await env.DB.prepare(
      "SELECT action FROM audit_events WHERE resource_type = 'snag' AND resource_id = ?",
    )
      .bind(id)
      .all<{ action: string }>();
    expect(audit.results.map((row) => row.action)).toEqual(['snag.record']);
  });

  it('refuses empty text, an unknown party and a work order from a worker', async () => {
    const empty = await record({ location: '   ' });
    expect(empty.status).toBe(422);
    expect(await json(empty)).toMatchObject({ field: 'location' });
    const party = await record({ responsibleEmployerId: crypto.randomUUID() });
    expect(party.status).toBe(422);
    expect(await json(party)).toMatchObject({ field: 'responsibleEmployerId' });
    const order = await record({ workOrderId: crypto.randomUUID() });
    expect(order.status).toBe(422);
    expect(await json(order)).toMatchObject({ field: 'workOrderId' });
  });

  it('refuses an archived site and gives 404 for a site the person is not on', async () => {
    expect((await record({}, admin, DEPOT)).status).toBe(409);
    expect((await record({}, robin, YARD)).status).toBe(404);
    expect((await record({}, ali, HARBOUR)).status).toBe(404);
    expect((await record({}, lee, HARBOUR)).status).toBe(404);
    expect((await record({}, robin, crypto.randomUUID())).status).toBe(404);
  });
});

describe('who sees which snags', () => {
  it('shows a site to its crew, its supervisor and administrators, and 404 to everyone else', async () => {
    const snag = await json<Snag>(await record());
    for (const cookie of [admin, sam, robin]) {
      const list = await json<SiteSnags>(
        await call(`/api/v1/worksites/${HARBOUR}/snags`, { cookie }),
      );
      expect(list.snags.map((s) => s.id)).toEqual([snag.id]);
      expect(list.parties.map((p) => p.id)).toEqual([OWN, ROOFING]);
    }
    const manage = async (cookie: string): Promise<boolean> =>
      (await json<SiteSnags>(await call(`/api/v1/worksites/${HARBOUR}/snags`, { cookie })))
        .canManage;
    expect([await manage(admin), await manage(sam), await manage(robin)]).toEqual([
      true,
      true,
      false,
    ]);

    // Another supervisor and another worker: the site, the snag and its photos are not there.
    for (const cookie of [ali, lee]) {
      expect((await call(`/api/v1/worksites/${HARBOUR}/snags`, { cookie })).status).toBe(404);
      expect((await act(snag, 'fix', cookie)).status).toBe(404);
      expect((await putPhoto(cookie, snag.id, crypto.randomUUID())).status).toBe(404);
      expect(
        (await call(`/api/v1/snags/${snag.id}/photos/${crypto.randomUUID()}`, { cookie })).status,
      ).toBe(404);
    }
    // The project list is for administrators.
    expect((await call(`/api/v1/projects/${PROJECT}/snags`, { cookie: sam })).status).toBe(403);
    const project = await json<{ snags: Snag[] }>(
      await call(`/api/v1/projects/${PROJECT}/snags`, { cookie: admin }),
    );
    expect(project.snags.map((s) => s.id)).toEqual([snag.id]);
  });

  it('hides the linked work order title from workers', async () => {
    const orderId = crypto.randomUUID();
    const at = new Date().toISOString();
    await env.DB.prepare(
      "INSERT INTO work_orders (id, worksite_id, title, planned_on, assignee_worker_id, state, created_by, created_at, updated_at) VALUES (?, ?, 'Kitchen tiles (demo)', '2026-01-05', NULL, 'draft', ?, ?, ?)",
    )
      .bind(orderId, HARBOUR, DEMO.admin, at, at)
      .run();
    const created = await record({ workOrderId: orderId }, sam);
    expect(created.status).toBe(201);
    expect(await json(created)).toMatchObject({ workOrderTitle: 'Kitchen tiles (demo)' });
    const seen = await json<SiteSnags>(
      await call(`/api/v1/worksites/${HARBOUR}/snags`, { cookie: robin }),
    );
    expect(seen.snags[0]).toMatchObject({ workOrderId: orderId, workOrderTitle: null });
    expect(seen.workOrders).toEqual([]);
  });
});

describe('fixing and accepting', () => {
  it('moves open, fixed, accepted and back, with managers alone accepting', async () => {
    let snag = await json<Snag>(await record());
    const assign = await act(snag, 'assign', robin, { responsibleEmployerId: ROOFING });
    expect(assign.status).toBe(200);
    snag = await json<Snag>(assign);
    expect(snag).toMatchObject({ state: 'open', version: 2, responsibleEmployerId: ROOFING });

    const fixed = await act(snag, 'fix', robin);
    expect(fixed.status).toBe(200);
    snag = await json<Snag>(fixed);
    expect(snag.state).toBe('fixed');

    expect((await act(snag, 'accept', robin)).status).toBe(403);
    expect((await act(snag, 'fix', sam)).status).toBe(409);
    const accepted = await act(snag, 'accept', sam);
    expect(accepted.status).toBe(200);
    snag = await json<Snag>(accepted);
    expect(snag).toMatchObject({ state: 'accepted', version: 4 });
    const late = await act(snag, 'assign', robin, { responsibleEmployerId: OWN });
    expect(late.status).toBe(409);
    expect(await reason(late)).toBe('invalid-transition');

    const reopened = await act(snag, 'reopen', admin);
    expect(reopened.status).toBe(200);
    expect(await json(reopened)).toMatchObject({ state: 'open', version: 5 });
  });

  it('keeps the day a snag must be ready by until someone changes it', async () => {
    const bad = await record({ fixBy: '2026-02-30' });
    expect(bad.status).toBe(422);
    let snag = await json<Snag>(await record());
    expect(snag.fixBy).toBeNull();
    snag = await json<Snag>(await record({ fixBy: '2026-06-12' }));
    expect(snag.fixBy).toBe('2026-06-12');
    // A phone with the previous version names a company and sends no day.
    snag = await json<Snag>(await act(snag, 'assign', robin, { responsibleEmployerId: ROOFING }));
    expect(snag).toMatchObject({ responsibleEmployerId: ROOFING, fixBy: '2026-06-12' });
    const wrong = { responsibleEmployerId: ROOFING, fixBy: 'soon' };
    expect((await act(snag, 'assign', robin, wrong)).status).toBe(422);
    snag = await json<Snag>(
      await act(snag, 'assign', robin, { responsibleEmployerId: ROOFING, fixBy: '2026-06-19' }),
    );
    expect(snag.fixBy).toBe('2026-06-19');
    // Only naming takes a day; reporting it fixed leaves it.
    snag = await json<Snag>(await act(snag, 'fix', robin, { fixBy: '2026-07-01' }));
    expect(snag).toMatchObject({ state: 'fixed', fixBy: '2026-06-19' });
    snag = await json<Snag>(
      await act(snag, 'assign', robin, { responsibleEmployerId: ROOFING, fixBy: null }),
    );
    expect(snag.fixBy).toBeNull();
  });

  it('refuses a stale version and replays a repeated mutation', async () => {
    const snag = await json<Snag>(await record());
    const mutationId = crypto.randomUUID();
    const body = { mutationId, action: 'fix', version: 1 };
    const first = await call(`/api/v1/snags/${snag.id}/actions`, {
      method: 'POST',
      cookie: robin,
      body,
    });
    expect(first.status).toBe(200);
    const again = await call(`/api/v1/snags/${snag.id}/actions`, {
      method: 'POST',
      cookie: robin,
      body,
    });
    expect(again.status).toBe(200);
    expect(await json(again)).toMatchObject({ state: 'fixed', version: 2 });
    const stale = await act(snag, 'reopen', sam);
    expect(stale.status).toBe(409);
    expect(await reason(stale)).toBe('stale-version');
    // The same mutation id for another action is not a replay.
    const reused = await call(`/api/v1/snags/${snag.id}/actions`, {
      method: 'POST',
      cookie: sam,
      body: { ...body, action: 'accept', version: 2 },
    });
    expect(reused.status).toBe(409);
    expect(await reason(reused)).toBe('mutation-reused');
    const history = await env.DB.prepare('SELECT count(*) AS n FROM snag_changes WHERE snag_id = ?')
      .bind(snag.id)
      .first<{ n: number }>();
    expect(history?.n).toBe(2);
  });
});

describe('snag photos', () => {
  it('stores a photo, counts it in the budget and serves it to the site only', async () => {
    const snag = await json<Snag>(await record());
    const photoId = crypto.randomUUID();
    const stored = await putPhoto(robin, snag.id, photoId);
    expect(stored.status).toBe(201);
    expect((await putPhoto(robin, snag.id, photoId)).status).toBe(200);
    const image = await call(`/api/v1/snags/${snag.id}/photos/${photoId}`, { cookie: sam });
    expect(image.status).toBe(200);
    expect(image.headers.get('cache-control')).toBe('private, no-store');
    const list = await json<SiteSnags>(
      await call(`/api/v1/worksites/${HARBOUR}/snags`, { cookie: admin }),
    );
    expect(list.snags[0]?.photos.map((p) => p.id)).toEqual([photoId]);
    const policy = await json<{ photoCount: number; storedBytes: number }>(
      await call('/api/v1/photo-policy', { cookie: admin }),
    );
    expect(policy).toMatchObject({ photoCount: 1, storedBytes: JPEG.byteLength });
  });

  it('treats the same photo sent twice at once as one upload', async () => {
    const snag = await json<Snag>(await record());
    const photoId = crypto.randomUUID();
    const answers = await Promise.all([
      putPhoto(robin, snag.id, photoId),
      putPhoto(robin, snag.id, photoId),
    ]);
    expect(answers.map((answer) => answer.status).sort()).toEqual([200, 201]);
    const policy = await json<{ photoCount: number }>(
      await call('/api/v1/photo-policy', { cookie: admin }),
    );
    expect(policy.photoCount).toBe(1);
  });

  it('refuses a photo once the snag is accepted', async () => {
    let snag = await json<Snag>(await record());
    snag = await json<Snag>(await act(snag, 'fix', robin));
    snag = await json<Snag>(await act(snag, 'accept', sam));
    const late = await putPhoto(robin, snag.id, crypto.randomUUID());
    expect(late.status).toBe(409);
    expect(await reason(late)).toBe('snag-accepted');
  });

  it('lists what is not accepted on all active sites, for a supervisor on the sites they lead', async () => {
    const open = async (cookie: string) =>
      json<{
        snags: { location: string; state: string }[];
        more: boolean;
        ownCompanyId: string;
      }>(await call('/api/v1/open-snags', { cookie }));
    const places = async (cookie: string) => (await open(cookie)).snags.map((s) => s.location);
    await record({ location: 'No day' }, admin);
    await record({ location: 'Later', fixBy: '2027-02-01', responsibleEmployerId: ROOFING }, admin);
    await record({ location: 'Sooner', fixBy: '2027-01-01' }, admin);
    const fixed = await json<Snag>(await record({ location: 'Yard, fixed' }, lee, YARD));
    await act(fixed, 'fix', lee);
    let accepted = await json<Snag>(await record({ location: 'Accepted' }, admin));
    accepted = await json<Snag>(await act(accepted, 'fix', admin));
    await act(accepted, 'accept', admin);

    const all = await open(admin);
    expect(all.more).toBe(false);
    expect(all.ownCompanyId).toBe('4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01');
    expect(all.snags.map((s) => s.location)).toEqual(['Sooner', 'Later', 'No day', 'Yard, fixed']);
    expect(all.snags[1]).toEqual({
      id: expect.any(String) as string,
      worksiteId: HARBOUR,
      siteLabel: expect.any(String) as string,
      location: 'Later',
      description: 'Tile cracked next to the sink.',
      responsibleEmployerId: ROOFING,
      responsibleName: expect.any(String) as string,
      fixBy: '2027-02-01',
      state: 'open',
    });
    expect(await places(sam)).toEqual(['Sooner', 'Later', 'No day']);
    expect(await places(ali)).toEqual(['Yard, fixed']);
    expect((await call('/api/v1/open-snags', { cookie: robin })).status).toBe(404);
    expect((await call('/api/v1/open-snags')).status).toBe(401);
    await env.DB.prepare("UPDATE worksites SET state = 'archived' WHERE id = ?")
      .bind(HARBOUR)
      .run();
    expect(await places(admin)).toEqual(['Yard, fixed']);
  });
});
