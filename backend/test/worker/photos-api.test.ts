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

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const LEE = {
  user: 'b1c2d3e4-0000-4000-8000-0000000000a1',
  worker: 'b1c2d3e4-0000-4000-8000-0000000000b1',
};

/** Real signatures with filler: the server checks types from the bytes and never decodes them. */
const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...new Array<number>(60).fill(7)]);
const PNG = new Uint8Array([
  0x89,
  0x50,
  0x4e,
  0x47,
  0x0d,
  0x0a,
  0x1a,
  0x0a,
  ...new Array<number>(40).fill(1),
]);
const WEBP = new Uint8Array([
  ...new TextEncoder().encode('RIFF'),
  40,
  0,
  0,
  0,
  ...new TextEncoder().encode('WEBPVP8 '),
  ...new Array<number>(32).fill(2),
]);

async function put(
  cookie: string,
  orderId: string,
  photoId: string,
  bytes: Uint8Array,
  type: string,
  overrides: EnvOverrides = {},
): Promise<Response> {
  const request = new Request(`${ORIGIN}/api/v1/work-orders/${orderId}/photos/${photoId}`, {
    method: 'PUT',
    headers: { cookie, 'content-type': type, 'sec-fetch-site': 'same-origin' },
    body: bytes,
  });
  return worker.fetch(
    request as Request<unknown, IncomingRequestCfProperties>,
    workerEnv(overrides),
  );
}

async function reason(response: Response): Promise<string | undefined> {
  return (await json<{ reason?: string }>(response)).reason;
}

/** A work order at Harbour Lane assigned to Robin, in the given state. */
async function order(
  state: 'assigned' | 'in-progress' | 'completed' = 'in-progress',
): Promise<string> {
  const id = crypto.randomUUID();
  const today = localDateIn(new Date(), 'Europe/Brussels');
  const at = new Date().toISOString();
  await env.DB.prepare(
    'INSERT INTO work_orders (id, worksite_id, title, planned_on, assignee_worker_id, state, created_by, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
  )
    .bind(id, HARBOUR, 'Gutter (demo)', today, ROBIN, state, DEMO.admin, at, at)
    .run();
  return id;
}

let robin = '';
beforeEach(async () => {
  await resetDatabase();
  const at = '2026-01-05T08:00:00Z';
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO users (id, display_name, role, status, created_at, updated_at) VALUES (?, 'Lee Yard (demo)', 'employee', 'active', ?, ?)",
    ).bind(LEE.user, at, at),
    env.DB.prepare(
      "INSERT INTO workers (id, display_name, user_id, created_at, updated_at) VALUES (?, 'Lee Yard (demo)', ?, ?, ?)",
    ).bind(LEE.worker, LEE.user, at, at),
  ]);
  robin = await signIn(DEMO.employee);
});

describe('work-order photos', () => {
  it('stores a photo privately and shows it only to people who may see the order', async () => {
    const orderId = await order();
    const photoId = crypto.randomUUID();
    const created = await put(robin, orderId, photoId, JPEG, 'image/jpeg');
    expect(created.status).toBe(201);
    expect(await json(created)).toMatchObject({
      replayed: false,
      photo: { id: photoId, contentType: 'image/jpeg', sizeBytes: JPEG.byteLength },
    });

    const row = await env.DB.prepare(
      'SELECT object_key, sha256, state FROM work_order_photos WHERE id = ?',
    )
      .bind(photoId)
      .first<{ object_key: string; sha256: string; state: string }>();
    expect(row?.state).toBe('stored');
    expect(row?.object_key).toMatch(/^photos\/[0-9a-f-]{36}$/);
    expect(row?.object_key).not.toContain(orderId);
    expect(row?.sha256).toMatch(/^[0-9a-f]{64}$/);
    expect(await env.FILES.head(row?.object_key ?? '')).not.toBeNull();

    for (const userId of [DEMO.admin, DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(userId);
      const list = await json<{ photos: { id: string }[] }>(
        await call(`/api/v1/work-orders/${orderId}/photos`, { cookie }),
      );
      expect(list.photos.map((photo) => photo.id)).toEqual([photoId]);
      const image = await call(`/api/v1/work-orders/${orderId}/photos/${photoId}`, { cookie });
      expect(image.status).toBe(200);
      expect(image.headers.get('content-type')).toBe('image/jpeg');
      expect(image.headers.get('cache-control')).toBe('private, no-store');
      expect(image.headers.get('x-content-type-options')).toBe('nosniff');
      expect(new Uint8Array(await image.arrayBuffer())).toEqual(JPEG);
    }
    const lee = await signIn(LEE.user);
    expect((await call(`/api/v1/work-orders/${orderId}/photos`, { cookie: lee })).status).toBe(404);
    expect(
      (await call(`/api/v1/work-orders/${orderId}/photos/${photoId}`, { cookie: lee })).status,
    ).toBe(404);
    expect((await call(`/api/v1/work-orders/${orderId}/photos/${photoId}`)).status).toBe(401);
    // The photo is not reachable through another order the viewer may see.
    const other = await order();
    expect(
      (await call(`/api/v1/work-orders/${other}/photos/${photoId}`, { cookie: robin })).status,
    ).toBe(404);
  });

  it('replays a repeated upload and refuses the same id with other bytes', async () => {
    const orderId = await order();
    const photoId = crypto.randomUUID();
    expect((await put(robin, orderId, photoId, WEBP, 'image/webp')).status).toBe(201);
    const again = await put(robin, orderId, photoId, WEBP, 'image/webp');
    expect(again.status).toBe(200);
    expect((await json<{ replayed: boolean }>(again)).replayed).toBe(true);
    const clash = await put(robin, orderId, photoId, PNG, 'image/png');
    expect(clash.status).toBe(409);
    expect(await reason(clash)).toBe('mutation-reused');
    const count = await env.DB.prepare('SELECT COUNT(*) AS n FROM work_order_photos').first<{
      n: number;
    }>();
    expect(count?.n).toBe(1);
  });

  it('checks the real type and size from the bytes', async () => {
    const orderId = await order();
    const cases: [Uint8Array, string, number][] = [
      [JPEG, 'image/png', 422],
      [new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg"/>'), 'image/svg+xml', 422],
      [new TextEncoder().encode('not an image at all'), 'image/jpeg', 422],
      [new Uint8Array(0), 'image/jpeg', 422],
      [
        new Uint8Array([0xff, 0xd8, 0xff, ...new Array<number>(2 * 1024 * 1024).fill(0)]),
        'image/jpeg',
        413,
      ],
    ];
    for (const [bytes, type, status] of cases) {
      expect((await put(robin, orderId, crypto.randomUUID(), bytes, type)).status, type).toBe(
        status,
      );
    }
    const count = await env.DB.prepare('SELECT COUNT(*) AS n FROM work_order_photos').first<{
      n: number;
    }>();
    expect(count?.n).toBe(0);
  });

  it('lets only the assigned worker add photos, and only while the work is in progress', async () => {
    const assigned = await order('assigned');
    const response = await put(robin, assigned, crypto.randomUUID(), JPEG, 'image/jpeg');
    expect(response.status).toBe(409);
    expect(await reason(response)).toBe('not-in-progress');
    const inProgress = await order();
    expect(
      (
        await put(
          await signIn(DEMO.supervisor),
          inProgress,
          crypto.randomUUID(),
          JPEG,
          'image/jpeg',
        )
      ).status,
    ).toBe(403);
    expect(
      (await put(await signIn(LEE.user), inProgress, crypto.randomUUID(), JPEG, 'image/jpeg'))
        .status,
    ).toBe(404);
    for (let index = 0; index < 20; index += 1) {
      expect((await put(robin, inProgress, crypto.randomUUID(), JPEG, 'image/jpeg')).status).toBe(
        201,
      );
    }
    const tooMany = await put(robin, inProgress, crypto.randomUUID(), JPEG, 'image/jpeg');
    expect(await reason(tooMany)).toBe('too-many-photos');
  });

  it('finishes an interrupted upload on retry, and sweeps abandoned reservations', async () => {
    const orderId = await order();
    const photoId = crypto.randomUUID();
    const failing = {
      ...env.FILES,
      put: () => Promise.reject(new Error('storage unavailable')),
    } as unknown as R2Bucket;
    expect(
      (await put(robin, orderId, photoId, JPEG, 'image/jpeg', { FILES: failing })).status,
    ).toBe(500);
    const reserved = await env.DB.prepare('SELECT state FROM work_order_photos WHERE id = ?')
      .bind(photoId)
      .first<{ state: string }>();
    expect(reserved?.state).toBe('reserved');
    expect(
      (
        await json<{ photos: unknown[] }>(
          await call(`/api/v1/work-orders/${orderId}/photos`, { cookie: robin }),
        )
      ).photos,
    ).toEqual([]);
    const retried = await put(robin, orderId, photoId, JPEG, 'image/jpeg');
    expect(retried.status).toBe(200);
    expect(
      (
        await json<{ photos: unknown[] }>(
          await call(`/api/v1/work-orders/${orderId}/photos`, { cookie: robin }),
        )
      ).photos,
    ).toHaveLength(1);

    // A reservation abandoned two days ago, with an object it managed to write.
    const abandoned = crypto.randomUUID();
    const key = `photos/${crypto.randomUUID()}`;
    await env.FILES.put(key, JPEG);
    await env.DB.prepare(
      "INSERT INTO work_order_photos (id, work_order_id, uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at) VALUES (?, ?, ?, ?, 'image/jpeg', ?, ?, 'reserved', ?)",
    )
      .bind(
        abandoned,
        orderId,
        DEMO.employee,
        key,
        JPEG.byteLength,
        'a'.repeat(64),
        new Date(Date.now() - 2 * 86_400_000).toISOString(),
      )
      .run();
    expect((await put(robin, orderId, crypto.randomUUID(), PNG, 'image/png')).status).toBe(201);
    expect(
      await env.DB.prepare('SELECT id FROM work_order_photos WHERE id = ?').bind(abandoned).first(),
    ).toBeNull();
    expect(await env.FILES.head(key)).toBeNull();
  });

  it('refuses a cross-site upload', async () => {
    const orderId = await order();
    const request = new Request(
      `${ORIGIN}/api/v1/work-orders/${orderId}/photos/${crypto.randomUUID()}`,
      {
        method: 'PUT',
        headers: { cookie: robin, 'content-type': 'image/jpeg', 'sec-fetch-site': 'cross-site' },
        body: JPEG,
      },
    );
    const response = await worker.fetch(
      request as Request<unknown, IncomingRequestCfProperties>,
      workerEnv(),
    );
    expect(response.status).toBe(403);
  });
});
