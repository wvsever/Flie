import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import worker from '../../src/worker/index';
import {
  call,
  DEMO,
  json,
  ORIGIN,
  resetDatabase,
  signIn,
  workerEnv,
  type EnvOverrides,
} from '../support/api';

// BC54 (ADR 0127): the street and the neighbours before and after the work, for administrators and
// the site's supervisor today, while the company choice is on. Everyone else gets 404.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const OWN = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
/** A second supervisor, of the yard only. */
const ALI = {
  user: 'c1d2e3f4-0000-4000-8000-0000000000a1',
  worker: 'c1d2e3f4-0000-4000-8000-0000000000b1',
};

interface Photo {
  id: string;
  takenAt: string | null;
  receivedAt: string;
}
interface Place {
  id: string;
  place: string;
  photos: Photo[];
}
interface Round {
  id: string;
  kind: string;
  takenOn: string;
  remarks: string | null;
  version: number;
  recordedByName: string;
  places: Place[];
}
interface Access {
  id: string;
  answer: string | null;
  version: number;
}
interface Condition {
  enabled: boolean;
  years: number;
  interiors: boolean;
  firstOn: string | null;
  rounds: Round[];
  access: Access[];
}

let admin = '';
let sam = '';
let robin = '';
let ali = '';

const switchTo = async (fields: Record<string, unknown>): Promise<void> => {
  const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
  const response = await call('/api/v1/company-choices', {
    method: 'PUT',
    cookie: admin,
    body: { ...current, ...fields },
  });
  expect(response.status).toBe(200);
};

beforeEach(async () => {
  await resetDatabase();
  const at = '2026-01-05T08:00:00Z';
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO users (id, display_name, role, status, created_at, updated_at) VALUES (?, 'Ali Yard (demo)', 'supervisor', 'active', ?, ?)",
    ).bind(ALI.user, at, at),
    env.DB.prepare(
      "INSERT INTO workers (id, display_name, user_id, created_at, updated_at) VALUES (?, 'Ali Yard (demo)', ?, ?, ?)",
    ).bind(ALI.worker, ALI.user, at, at),
    env.DB.prepare(
      "INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, '2026-01-05', NULL, ?, ?)",
    ).bind(crypto.randomUUID(), ALI.worker, OWN, at, at),
    env.DB.prepare(
      "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, 'supervisor', '2026-01-05', NULL, ?, ?)",
    ).bind(crypto.randomUUID(), ALI.worker, YARD, at, at),
  ]);
  [admin, sam, robin, ali] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
    signIn(ALI.user),
  ]);
  await switchTo({ neighbourPhotos: true });
});

const post = (path: string, cookie: string, body: Record<string, unknown>): Promise<Response> =>
  call(`/api/v1${path}`, { method: 'POST', cookie, body: { id: crypto.randomUUID(), ...body } });
const put = (path: string, cookie: string, body: Record<string, unknown>): Promise<Response> =>
  call(`/api/v1${path}`, { method: 'PUT', cookie, body });
const remove = (path: string, cookie: string): Promise<Response> =>
  call(`/api/v1${path}`, { method: 'DELETE', cookie });
const read = async (cookie = admin, site = HARBOUR): Promise<Condition> =>
  json<Condition>(await call(`/api/v1/worksites/${site}/condition`, { cookie }));
const reason = async (response: Response): Promise<unknown> => ({
  status: response.status,
  ...(({ field, reason: why }) => ({ ...(field === undefined ? {} : { field }), reason: why }))(
    await json<{ field?: string; reason?: string }>(response),
  ),
});

const ROUND = { kind: 'before', takenOn: '2026-03-03', remarks: 'Dry, clear light (synthetic)' };
const round = async (cookie = sam, fields: Record<string, unknown> = {}): Promise<Round> =>
  json<Round>(
    await post(`/worksites/${HARBOUR}/condition-rounds`, cookie, { ...ROUND, ...fields }),
  );
const place = async (roundId: string, cookie = sam, name = 'Number 14, front'): Promise<Place> =>
  json<Place>(await post(`/condition-rounds/${roundId}/places`, cookie, { place: name }));

const image = (fill: number): Uint8Array =>
  new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...new Array<number>(60).fill(fill)]);
function photo(
  placeId: string,
  cookie = sam,
  options: { id?: string; fill?: number; takenAt?: string; env?: EnvOverrides } = {},
): Promise<Response> {
  const query = options.takenAt === undefined ? '' : `?takenAt=${options.takenAt}`;
  const request = new Request(
    `${ORIGIN}/api/v1/condition-places/${placeId}/photos/${options.id ?? crypto.randomUUID()}${query}`,
    {
      method: 'PUT',
      headers: { cookie, 'content-type': 'image/jpeg', 'sec-fetch-site': 'same-origin' },
      body: image(options.fill ?? 7),
    },
  );
  return worker.fetch(
    request as Request<unknown, IncomingRequestCfProperties>,
    workerEnv(options.env),
  );
}
const rows = async (sql: string): Promise<number> =>
  (await env.DB.prepare(`SELECT count(*) AS n FROM ${sql}`).first<{ n: number }>())?.n ?? -1;
const objects = async (): Promise<number> => (await env.FILES.list()).objects.length;
const nightly = (): Promise<void> =>
  worker.scheduled(
    { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
    workerEnv({ DEV_SIGN_IN: undefined }),
  );

describe('photos before and after the work', () => {
  it('stores a round with six photos, each once, also when a send is repeated', async () => {
    const before = await round();
    const front = await place(before.id);
    const pavement = await place(before.id, sam, 'Pavement and kerb');
    const start = await objects();
    const ids = Array.from({ length: 6 }, () => crypto.randomUUID());
    const send = async (): Promise<number[]> => {
      const statuses: number[] = [];
      for (const [n, id] of ids.entries())
        statuses.push(
          (
            await photo(n < 4 ? front.id : pavement.id, sam, {
              id,
              fill: n,
              takenAt: '2026-03-03T09:15:00.000Z',
            })
          ).status,
        );
      return statuses;
    };
    expect(await send()).toEqual(ids.map(() => 201));
    expect(await send()).toEqual(ids.map(() => 200));
    expect(await objects()).toBe(start + 6);

    const { rounds } = await read(sam);
    expect(rounds).toMatchObject([{ kind: 'before', takenOn: '2026-03-03', version: 1 }]);
    expect(rounds[0]?.places.map((p) => [p.place, p.photos.length])).toEqual([
      ['Number 14, front', 4],
      ['Pavement and kerb', 2],
    ]);
    expect(rounds[0]?.places[0]?.photos[0]?.takenAt).toBe('2026-03-03T09:15:00.000Z');
    const one = rounds[0]?.places[0]?.photos[0]?.id ?? '';
    const served = await call(`/api/v1/condition-places/${front.id}/photos/${one}`, {
      cookie: sam,
    });
    expect(served.status).toBe(200);
    expect(served.headers.get('cache-control')).toContain('no-store');
    // They count in the one storage budget, and a full budget refuses the next.
    const policy = await json<{ photoCount: number }>(
      await call('/api/v1/photo-policy', { cookie: admin }),
    );
    expect(policy.photoCount).toBe(6);
    await env.DB.prepare(
      "INSERT INTO photo_policy (id, retention_days, budget_bytes, version, updated_at) VALUES (1, 730, 104857600, 1, '2026-01-05T08:00:00Z') ON CONFLICT (id) DO UPDATE SET budget_bytes = 104857600",
    ).run();
    await env.DB.prepare(
      `INSERT INTO condition_photos (id, place_id, uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at, stored_at)
       SELECT lower(hex(randomblob(16))), ?, ?, 'photos/' || lower(hex(randomblob(16))), 'image/jpeg', 2097152, ?, 'stored', '2026-03-03T09:00:00Z', '2026-03-03T09:00:00Z'
       FROM json_each(?)`,
    )
      .bind(
        (await place(before.id, sam, 'Filler')).id,
        DEMO.supervisor,
        'a'.repeat(64),
        JSON.stringify(Array.from({ length: 50 }, (_, n) => n)),
      )
      .run();
    expect(await reason(await photo(pavement.id, sam))).toEqual({
      status: 409,
      reason: 'storage-budget',
    });
  });

  it('keeps no moment the phone cannot have meant, and at most five photos per place', async () => {
    const front = await place((await round()).id);
    await photo(front.id, sam, { takenAt: '2199-01-01T00:00:00.000Z' });
    await photo(front.id, sam, { takenAt: 'yesterday', fill: 1 });
    expect((await read()).rounds[0]?.places[0]?.photos.map((p) => p.takenAt)).toEqual([null, null]);
    for (const fill of [2, 3, 4]) expect((await photo(front.id, sam, { fill })).status).toBe(201);
    expect(await reason(await photo(front.id, sam, { fill: 5 }))).toEqual({
      status: 409,
      reason: 'too-many-photos',
    });
  });

  it('answers 404 to a worker and to another site’s supervisor, on every path', async () => {
    const before = await round();
    const front = await place(before.id);
    const id = crypto.randomUUID();
    await photo(front.id, sam, { id });
    const notice = await json<Access>(
      await post(`/worksites/${HARBOUR}/access-notices`, sam, {
        address: 'Example street 14',
        purpose: 'Scaffold',
        fromOn: '2026-03-08',
        untilOn: '2026-03-19',
      }),
    );
    for (const cookie of [robin, ali]) {
      const answers = await Promise.all([
        call(`/api/v1/worksites/${HARBOUR}/condition`, { cookie }),
        post(`/worksites/${HARBOUR}/condition-rounds`, cookie, ROUND),
        put(`/condition-rounds/${before.id}`, cookie, { ...ROUND, version: 1 }),
        post(`/condition-rounds/${before.id}/places`, cookie, { place: 'X' }),
        call(`/api/v1/condition-places/${front.id}/photos/${id}`, { cookie }),
        photo(front.id, cookie),
        remove(`/condition-rounds/${before.id}`, cookie),
        remove(`/condition-places/${front.id}`, cookie),
        remove(`/condition-places/${front.id}/photos/${id}`, cookie),
        post(`/worksites/${HARBOUR}/access-notices`, cookie, {}),
        remove(`/access-notices/${notice.id}`, cookie),
      ]);
      expect(answers.map((answer) => answer.status)).toEqual(answers.map(() => 404));
    }
    expect((await call(`/api/v1/worksites/${HARBOUR}/condition`)).status).toBe(401);
    // The photo is only there under its own place.
    const other = await place(before.id, sam, 'Garage');
    expect(
      (await call(`/api/v1/condition-places/${other.id}/photos/${id}`, { cookie: admin })).status,
    ).toBe(404);
  });

  it('changes a round only from the version read, and refuses what cannot be', async () => {
    const before = await round();
    const signed = {
      ...ROUND,
      invitedOn: '2026-02-24',
      otherPresent: true,
      signedOn: '2026-03-04',
    };
    const path = `/condition-rounds/${before.id}`;
    expect(await json(await put(path, admin, { ...signed, version: 1 }))).toMatchObject({
      otherPresent: true,
      signedOn: '2026-03-04',
      version: 2,
    });
    // The same save again is a replay; another from the old version is refused.
    expect((await put(path, admin, { ...signed, version: 1 })).status).toBe(200);
    expect(await reason(await put(path, sam, { ...ROUND, version: 1 }))).toEqual({
      status: 409,
      reason: 'stale-version',
    });
    const add = (fields: Record<string, unknown>): Promise<Response> =>
      post(`/worksites/${HARBOUR}/condition-rounds`, sam, { ...ROUND, ...fields });
    for (const [fields, field, why] of [
      [{ kind: 'during' }, 'kind', 'unknown'],
      [{ takenOn: '2199-01-01' }, 'takenOn', 'future'],
      [{ takenOn: null }, 'takenOn', 'required'],
      [{ remarks: 'x'.repeat(501) }, 'remarks', 'too-long'],
      [{ otherPresent: 'yes' }, 'otherPresent', 'boolean'],
    ] as const)
      expect(await reason(await add(fields))).toEqual({ status: 422, field, reason: why });
  });

  it('takes a place inside a home only where the company allows it', async () => {
    const before = await round();
    const inside = { place: 'Number 14, hall', interior: true };
    const path = `/condition-rounds/${before.id}/places`;
    expect(await reason(await post(path, sam, inside))).toEqual({
      status: 422,
      field: 'interior',
      reason: 'switched-off',
    });
    await switchTo({ neighbourInteriors: true });
    expect((await post(path, sam, inside)).status).toBe(201);
  });

  it('lets a supervisor remove only their own, and an administrator anything, objects included', async () => {
    const before = await round();
    const own = await place(before.id);
    const office = await place(before.id, admin, 'Number 16');
    const start = await objects();
    const id = crypto.randomUUID();
    await photo(own.id, sam, { id });
    await photo(office.id, admin, { fill: 1 });
    expect((await remove(`/condition-places/${office.id}`, sam)).status).toBe(403);
    expect((await remove(`/condition-rounds/${before.id}`, sam)).status).toBe(403);
    expect((await remove(`/condition-places/${own.id}/photos/${id}`, sam)).status).toBe(200);
    expect(await objects()).toBe(start + 1);
    expect((await remove(`/condition-rounds/${before.id}`, admin)).status).toBe(200);
    expect(await objects()).toBe(start);
    expect((await read()).rounds).toEqual([]);
    expect(await rows('condition_places')).toBe(0);
    expect((await remove(`/condition-rounds/${before.id}`, admin)).status).toBe(404);
  });

  it('writes audit events without a place, a remark or an address', async () => {
    const before = await round();
    const front = await place(before.id);
    await photo(front.id);
    await remove(`/condition-places/${front.id}`, sam);
    const events = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'condition-round' ORDER BY rowid",
    ).all<{ action: string; metadata: string }>();
    expect(events.results.map((event) => event.action)).toEqual([
      'condition-round.add',
      'condition-round.place',
      'condition-round.photo',
      'condition-round.remove-place',
    ]);
    expect(JSON.stringify(events.results)).not.toMatch(/Number 14|clear light/);
  });
});

describe('access over a neighbour’s land', () => {
  it('follows a notice from draft to answer, and refuses half an answer', async () => {
    const draft = {
      address: 'Example street 14',
      purpose: 'Scaffold for the side wall',
      fromOn: '2026-03-08',
      untilOn: '2026-03-19',
      area: 'Two metres along the wall',
      protection: 'Boards under the feet',
    };
    const id = crypto.randomUUID();
    const path = `/worksites/${HARBOUR}/access-notices`;
    expect((await post(path, sam, { ...draft, id })).status).toBe(201);
    expect((await post(path, sam, { ...draft, id })).status).toBe(200);
    expect(await reason(await post(path, sam, { ...draft, id, area: 'All' }))).toEqual({
      status: 409,
      reason: 'mutation-reused',
    });
    const agreed = { ...draft, sentOn: '2026-03-01', answer: 'agreed', answeredOn: '2026-03-04' };
    expect(
      await json(await put(`/access-notices/${id}`, admin, { ...agreed, version: 1 })),
    ).toEqual({
      id,
      worksiteId: HARBOUR,
      ...agreed,
      restoredOn: null,
      version: 2,
    });
    for (const [fields, field, why] of [
      [{ answeredOn: null }, 'answeredOn', 'required'],
      [{ answer: null }, 'answer', 'required'],
      [{ untilOn: '2026-03-07' }, 'untilOn', 'before-start'],
      [{ address: ' ' }, 'address', 'required'],
    ] as const)
      expect(
        await reason(
          await put(`/access-notices/${id}`, admin, { ...agreed, ...fields, version: 2 }),
        ),
      ).toEqual({ status: 422, field, reason: why });
    expect((await remove(`/access-notices/${id}`, sam)).status).toBe(200);
    expect((await read()).access).toEqual([]);
  });
});

describe('the company choice and the years', () => {
  it('lists and takes nothing while off, keeps what is there and still lets it be removed', async () => {
    const before = await round();
    const front = await place(before.id);
    const id = crypto.randomUUID();
    await photo(front.id, sam, { id });
    await switchTo({ neighbourPhotos: false });
    expect(await read()).toMatchObject({ enabled: false, rounds: [], access: [] });
    const off = { status: 409, reason: 'switched-off' };
    expect(await reason(await post(`/worksites/${HARBOUR}/condition-rounds`, sam, ROUND))).toEqual(
      off,
    );
    expect(await reason(await photo(front.id, sam, { fill: 3 }))).toEqual(off);
    const path = `/api/v1/condition-places/${front.id}/photos/${id}`;
    expect((await call(path, { cookie: sam })).status).toBe(404);
    // An administrator still opens a photo a data export names, and removes one on request.
    expect((await call(path, { cookie: admin })).status).toBe(200);
    expect((await call(path, { cookie: admin, method: 'DELETE' })).status).toBe(200);
  });

  it('takes nothing new on an archived site, except a photo that still waited on the phone', async () => {
    const before = await round();
    const front = await place(before.id);
    await env.DB.prepare("UPDATE worksites SET state = 'archived' WHERE id = ?")
      .bind(HARBOUR)
      .run();
    const closed = { status: 409, reason: 'site-archived' };
    expect(
      await reason(await post(`/worksites/${HARBOUR}/condition-rounds`, admin, ROUND)),
    ).toEqual(closed);
    expect(
      await reason(await post(`/condition-rounds/${before.id}/places`, admin, { place: 'X' })),
    ).toEqual(closed);
    expect((await photo(front.id, admin)).status).toBe(201);
  });

  it('deletes a site’s rounds, photos and notices once its latest day is past the years', async () => {
    // The company's year, which starts before the UTC one.
    const year = Number(localDateIn(new Date(), 'Europe/Brussels').slice(0, 4));
    await switchTo({ neighbourPhotoYears: 2, neighbourPhotos: true });
    const old = await round(admin, { takenOn: `${String(year - 3)}-12-31` });
    const front = await place(old.id, admin);
    const start = await objects();
    await photo(front.id, admin);
    const later = await round(admin, { kind: 'after', takenOn: `${String(year - 2)}-01-01` });
    await post(`/worksites/${HARBOUR}/access-notices`, admin, {
      address: 'Example street 14',
      purpose: 'Scaffold',
      fromOn: `${String(year - 4)}-03-08`,
      untilOn: `${String(year - 4)}-03-19`,
    });
    // The round after the work is one day inside the period, so it holds everything of the site.
    await nightly();
    expect((await read()).rounds).toHaveLength(2);
    expect((await read()).access).toHaveLength(1);
    await remove(`/condition-rounds/${later.id}`, admin);
    await switchTo({ neighbourPhotos: false });
    await nightly();
    expect(await rows('condition_rounds')).toBe(0);
    expect(await rows('condition_photos')).toBe(0);
    expect(await rows('site_access_notices')).toBe(0);
    expect(await objects()).toBe(start);
    expect(await rows(`audit_events WHERE resource_id = '${old.id}'`)).toBe(0);
  });

  it('sweeps an upload that never finished', async () => {
    const front = await place((await round()).id);
    await env.DB.prepare(
      `INSERT INTO condition_photos (id, place_id, uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at)
       VALUES (?, ?, ?, 'photos/abandoned', 'image/jpeg', 64, ?, 'reserved', '2026-03-03T09:00:00.000Z')`,
    )
      .bind(crypto.randomUUID(), front.id, DEMO.supervisor, 'a'.repeat(64))
      .run();
    await nightly();
    expect(await rows('condition_photos')).toBe(0);
  });

  it('keeps the photos under the label when the person who took them is erased', async () => {
    const before = await round();
    await photo((await place(before.id)).id);
    const { sections } = await json<{ sections: Record<string, unknown[]> }>(
      await call(`/api/v1/privacy/export?userId=${DEMO.supervisor}`, { cookie: admin }),
    );
    expect(sections['conditionRounds']).toHaveLength(1);
    expect(sections['conditionPlaces']).toHaveLength(1);
    expect(sections['conditionPhotos']).toHaveLength(1);
    await env.DB.prepare(
      "UPDATE users SET display_name = 'Former member 1', erased_at = '2026-06-01T00:00:00Z' WHERE id = ?",
    )
      .bind(DEMO.supervisor)
      .run();
    const [kept] = (await read()).rounds;
    expect(kept?.recordedByName).toBe('Former member 1');
    expect(kept?.places[0]?.photos).toHaveLength(1);
  });
});
