import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { daysAfter } from '../../src/domain/project-links';
import { D1PrivacyStore } from '../../src/worker/adapters/d1-privacy-store';
import { D1RetentionStore } from '../../src/worker/adapters/d1-retention-store';
import { limitFor } from '../../src/worker/rate-limit';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC18 slice 3 (ADR 0029): progress photos an administrator shares with a project's customers.
// Customers with access and holders of a working read-only link see them; nobody else does.

const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const OTHER = {
  project: 'c0ffee00-0000-4000-8000-0000000000e1',
  site: 'c0ffee00-0000-4000-8000-0000000000e2',
};
const LOOSE_SITE = 'c0ffee00-0000-4000-8000-0000000000e3';
const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...new Array<number>(60).fill(7)]);
const DAY = 86_400_000;
/** Words a customer answer must never hold: the uploader and the work order's text. */
const PRIVATE_WORDS = ['Robin Worker', 'Gutter repair (demo)', 'Ladder at the back door'];

interface CustomerPhoto {
  id: string;
  siteLabel: string;
  uploadedAt: string;
}
interface ListedPhoto {
  id: string;
  sharedAt: string | null;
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
      "INSERT INTO worksites (id, project_id, label, address, timezone, created_at, updated_at) VALUES (?, NULL, 'Loose site (demo)', '1 Loose Road', 'Europe/Brussels', ?, ?)",
    ).bind(LOOSE_SITE, at, at),
  ]);
  [admin, sam, robin] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

/** A work order at a site, with a description a customer must never see. */
async function order(site = HARBOUR, state = 'in-progress', updatedAt?: string): Promise<string> {
  const id = crypto.randomUUID();
  const at = updatedAt ?? new Date().toISOString();
  await env.DB.prepare(
    "INSERT INTO work_orders (id, worksite_id, title, description, planned_on, assignee_worker_id, state, created_by, created_at, updated_at) VALUES (?, ?, 'Gutter repair (demo)', 'Ladder at the back door', ?, ?, ?, ?, ?, ?)",
  )
    .bind(id, site, today(), ROBIN, state, DEMO.admin, at, at)
    .run();
  return id;
}

/** A stored photo by Robin with its object, uploaded `ageDays` ago. */
async function photo(
  orderId: string,
  ageDays = 0,
  state: 'stored' | 'reserved' = 'stored',
): Promise<string> {
  const id = crypto.randomUUID();
  const key = `photos/${crypto.randomUUID()}`;
  const at = new Date(Date.now() - ageDays * DAY).toISOString();
  await env.FILES.put(key, JPEG);
  await env.DB.prepare(
    "INSERT INTO work_order_photos (id, work_order_id, uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at, stored_at) VALUES (?, ?, ?, ?, 'image/jpeg', ?, ?, ?, ?, ?)",
  )
    .bind(
      id,
      orderId,
      DEMO.employee,
      key,
      JPEG.byteLength,
      'd'.repeat(64),
      state,
      at,
      state === 'stored' ? at : null,
    )
    .run();
  return id;
}

function share(orderId: string, photoId: string, cookie = admin, method = 'PUT') {
  return call(`/api/v1/work-orders/${orderId}/photos/${photoId}/share`, { method, cookie });
}

async function shared(orderId: string, photoId: string): Promise<void> {
  expect((await share(orderId, photoId)).status).toBe(200);
}

/** A customer with access to the seeded project only, signed in. Returns the session cookie. */
async function customer(project = PROJECT): Promise<string> {
  const customerId = crypto.randomUUID();
  expect(
    (
      await call('/api/v1/customers', {
        method: 'POST',
        cookie: admin,
        body: { id: customerId, displayName: 'Jo Homeowner (demo)', email: 'jo@example.invalid' },
      })
    ).status,
  ).toBe(201);
  expect(
    (
      await call(`/api/v1/customers/${customerId}/projects`, {
        method: 'POST',
        cookie: admin,
        body: { id: crypto.randomUUID(), projectId: project, startsOn: '2000-01-01' },
      })
    ).status,
  ).toBe(201);
  const signedIn = await call('/api/v1/dev/customer-sign-in', {
    method: 'POST',
    body: { customerId },
  });
  expect(signedIn.status).toBe(204);
  return (signedIn.headers.get('set-cookie') ?? '').split(';')[0] ?? '';
}

async function customerPhotos(cookie: string, project = PROJECT): Promise<Response> {
  return call(`/api/v1/customer/projects/${project}/photos`, { cookie });
}

async function newLink(): Promise<{ id: string; token: string }> {
  const response = await call(`/api/v1/projects/${PROJECT}/links`, {
    method: 'POST',
    cookie: admin,
    body: { id: crypto.randomUUID(), label: 'Homeowner', expiresOn: daysAfter(today(), 30) },
  });
  expect(response.status).toBe(201);
  const created = await json<{ link: { id: string }; token: string }>(response);
  return { id: created.link.id, token: created.token };
}

function linkPhoto(token: unknown, photoId: string): Promise<Response> {
  return call(`/api/v1/project-link/photos/${photoId}`, { method: 'POST', body: { token } });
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

describe('sharing photos with customers', () => {
  it('lets only administrators share and unshare, records who and when, and audits both', async () => {
    const orderId = await order();
    const photoId = await photo(orderId);
    for (const cookie of [sam, robin]) {
      expect((await share(orderId, photoId, cookie)).status).toBe(403);
      expect((await share(orderId, photoId, cookie, 'DELETE')).status).toBe(403);
    }
    expect((await share(orderId, photoId, '')).status).toBe(401);
    expect(await count('shared_photos')).toBe(0);

    const first = await share(orderId, photoId);
    expect(first.status).toBe(200);
    const sharedPhoto = await json<ListedPhoto>(first);
    expect(sharedPhoto).toMatchObject({ id: photoId, workOrderId: orderId });
    expect(sharedPhoto.sharedAt).not.toBeNull();
    const row = await env.DB.prepare(
      'SELECT project_id, shared_by, shared_at FROM shared_photos WHERE photo_id = ?',
    )
      .bind(photoId)
      .first<{ project_id: string; shared_by: string; shared_at: string }>();
    expect(row).toEqual({
      project_id: PROJECT,
      shared_by: DEMO.admin,
      shared_at: sharedPhoto.sharedAt,
    });

    // Again: nothing changes, and the first time stays.
    const again = await json<ListedPhoto>(await share(orderId, photoId));
    expect(again.sharedAt).toBe(sharedPhoto.sharedAt);
    expect(await count("audit_events WHERE action = 'work-order.photo-shared'")).toBe(1);

    // Everyone who may see the order sees whether a photo is shared.
    for (const cookie of [admin, sam, robin]) {
      const { photos } = await json<{ photos: ListedPhoto[] }>(
        await call(`/api/v1/work-orders/${orderId}/photos`, { cookie }),
      );
      expect(photos).toEqual([expect.objectContaining({ id: photoId, sharedAt: row?.shared_at })]);
    }

    const off = await share(orderId, photoId, admin, 'DELETE');
    expect(off.status).toBe(200);
    expect((await json<ListedPhoto>(off)).sharedAt).toBeNull();
    expect(await count('shared_photos')).toBe(0);
    expect((await share(orderId, photoId, admin, 'DELETE')).status).toBe(200);
    const audit = await env.DB.prepare(
      "SELECT action, actor_user_id, resource_id, metadata FROM audit_events WHERE action LIKE 'work-order.photo-%shared' ORDER BY rowid",
    ).all<{ action: string; actor_user_id: string; resource_id: string; metadata: string }>();
    expect(audit.results).toEqual([
      {
        action: 'work-order.photo-shared',
        actor_user_id: DEMO.admin,
        resource_id: orderId,
        metadata: JSON.stringify({ photo: photoId, project: PROJECT }),
      },
      {
        action: 'work-order.photo-unshared',
        actor_user_id: DEMO.admin,
        resource_id: orderId,
        metadata: JSON.stringify({ photo: photoId, project: PROJECT }),
      },
    ]);
  });

  it('shares only stored photos of the order named, on a site of an active project', async () => {
    const orderId = await order();
    const otherOrder = await order(OTHER.site);
    const otherPhoto = await photo(otherOrder);
    // A photo of another order, of another project, through this order's path.
    expect((await share(orderId, otherPhoto)).status).toBe(404);
    expect((await share(crypto.randomUUID(), otherPhoto)).status).toBe(404);
    // Not uploaded yet.
    expect((await share(orderId, await photo(orderId, 0, 'reserved'))).status).toBe(404);
    // A site without a project has no customers to share with.
    const looseOrder = await order(LOOSE_SITE);
    const loose = await share(looseOrder, await photo(looseOrder));
    expect(loose.status).toBe(409);
    expect(await json(loose)).toMatchObject({ reason: 'no-project' });
    // An archived project.
    const depotOrder = await order('8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03');
    const archived = await share(depotOrder, await photo(depotOrder));
    expect(archived.status).toBe(409);
    expect(await json(archived)).toMatchObject({ reason: 'project-archived' });
    expect(await count('shared_photos')).toBe(0);
  });

  it('is unavailable without photo storage and on demo installations, as uploads are', async () => {
    const orderId = await order();
    const photoId = await photo(orderId);
    const path = `/api/v1/work-orders/${orderId}/photos/${photoId}/share`;
    const noBucket = await call(path, { method: 'PUT', cookie: admin, env: { FILES: undefined } });
    expect(noBucket.status).toBe(503);
    expect(await json(noBucket)).toMatchObject({ reason: 'no-photo-storage' });
    const demo = await call('/api/v1/dev/sign-in', {
      method: 'POST',
      body: { userId: DEMO.admin },
      env: { DEMO_MODE: 'public-demo', DEV_SIGN_IN: undefined },
    });
    const demoCookie = (demo.headers.get('set-cookie') ?? '').split(';')[0] ?? '';
    const refused = await call(path, {
      method: 'PUT',
      cookie: demoCookie,
      env: { DEMO_MODE: 'public-demo', DEV_SIGN_IN: undefined },
    });
    expect(refused.status).toBe(403);
    expect(await count('shared_photos')).toBe(0);
  });
});

describe('what customers see', () => {
  it("lists only their project's shared photos, newest first, with nothing about who or what", async () => {
    const orderId = await order();
    const older = await photo(orderId, 3);
    const newer = await photo(orderId, 1);
    const notShared = await photo(orderId, 0);
    const otherOrder = await order(OTHER.site);
    const otherPhoto = await photo(otherOrder);
    await shared(orderId, older);
    await shared(orderId, newer);
    await shared(otherOrder, otherPhoto);

    const jo = await customer();
    const response = await customerPhotos(jo);
    expect(response.status).toBe(200);
    const text = await response.text();
    for (const word of PRIVATE_WORDS) expect(text).not.toContain(word);
    const { photos } = JSON.parse(text) as { photos: CustomerPhoto[] };
    expect(photos.map((p) => p.id)).toEqual([newer, older]);
    expect(Object.keys(photos[0] ?? {}).sort()).toEqual(['id', 'siteLabel', 'uploadedAt']);
    expect(photos[0]?.siteLabel).toBe('Harbour Lane 12 (demo)');

    const bytes = await call(`/api/v1/customer/projects/${PROJECT}/photos/${newer}`, {
      cookie: jo,
    });
    expect(bytes.status).toBe(200);
    expect(bytes.headers.get('content-type')).toBe('image/jpeg');
    expect(bytes.headers.get('cache-control')).toBe('private, no-store');
    expect(bytes.headers.get('x-content-type-options')).toBe('nosniff');
    expect(new Uint8Array(await bytes.arrayBuffer())).toEqual(JPEG);

    // Another project, a photo of another project through their own, and an unshared photo.
    expect((await customerPhotos(jo, OTHER.project)).status).toBe(404);
    for (const id of [otherPhoto, notShared, crypto.randomUUID()]) {
      const refused = await call(`/api/v1/customer/projects/${PROJECT}/photos/${id}`, {
        cookie: jo,
      });
      expect(refused.status).toBe(404);
    }
    expect(
      (
        await call(`/api/v1/customer/projects/${OTHER.project}/photos/${otherPhoto}`, {
          cookie: jo,
        })
      ).status,
    ).toBe(404);
    // Members never get the customer routes; customers never get the staff photo route.
    expect((await customerPhotos(admin)).status).toBe(401);
    expect(
      (await call(`/api/v1/work-orders/${orderId}/photos/${newer}`, { cookie: jo })).status,
    ).toBe(401);
  });

  it('stops showing a photo the moment it is unshared', async () => {
    const orderId = await order();
    const photoId = await photo(orderId);
    await shared(orderId, photoId);
    const jo = await customer();
    expect(
      (await call(`/api/v1/customer/projects/${PROJECT}/photos/${photoId}`, { cookie: jo })).status,
    ).toBe(200);
    expect((await share(orderId, photoId, admin, 'DELETE')).status).toBe(200);
    expect(await json(await customerPhotos(jo))).toEqual({ photos: [] });
    expect(
      (await call(`/api/v1/customer/projects/${PROJECT}/photos/${photoId}`, { cookie: jo })).status,
    ).toBe(404);
  });

  it('hides shared photos of a site that moved to another project', async () => {
    const orderId = await order(OTHER.site);
    const photoId = await photo(orderId);
    await shared(orderId, photoId);
    const other = await customer(OTHER.project);
    expect(
      (await json<{ photos: unknown[] }>(await customerPhotos(other, OTHER.project))).photos,
    ).toHaveLength(1);
    await env.DB.prepare('UPDATE worksites SET project_id = ? WHERE id = ?')
      .bind(PROJECT, OTHER.site)
      .run();
    expect(await json(await customerPhotos(other, OTHER.project))).toEqual({ photos: [] });
    const jo = await customer();
    expect(await json(await customerPhotos(jo))).toEqual({ photos: [] });
  });
});

describe('photos on the read-only link', () => {
  it('shows the shared photos and serves them with the token in the body only', async () => {
    const orderId = await order();
    const photoId = await photo(orderId);
    const unshared = await photo(orderId);
    const otherOrder = await order(OTHER.site);
    const otherPhoto = await photo(otherOrder);
    await shared(orderId, photoId);
    await shared(otherOrder, otherPhoto);
    const { token } = await newLink();

    const view = await call('/api/v1/project-link/view', { method: 'POST', body: { token } });
    expect(view.status).toBe(200);
    const text = await view.text();
    for (const word of PRIVATE_WORDS) expect(text).not.toContain(word);
    const { photos } = JSON.parse(text) as { photos: CustomerPhoto[] };
    expect(photos.map(({ id, siteLabel }) => ({ id, siteLabel }))).toEqual([
      { id: photoId, siteLabel: 'Harbour Lane 12 (demo)' },
    ]);
    expect(Date.parse(photos[0]?.uploadedAt ?? '')).not.toBeNaN();

    const bytes = await linkPhoto(token, photoId);
    expect(bytes.status).toBe(200);
    expect(bytes.headers.get('cache-control')).toBe('private, no-store');
    expect(bytes.headers.get('cross-origin-resource-policy')).toBe('same-origin');
    expect(new Uint8Array(await bytes.arrayBuffer())).toEqual(JPEG);
    // Fetching a photo is not an opening.
    expect(await count('project_links WHERE open_count = 1')).toBe(1);

    for (const [t, id] of [
      [token, unshared],
      [token, otherPhoto],
      ['A'.repeat(43), photoId],
    ] as const) {
      const refused = await linkPhoto(t, id);
      expect(refused.status).toBe(404);
      expect(await json(refused)).toMatchObject({ reason: 'link-unusable' });
    }
    expect((await linkPhoto(undefined, photoId)).status).toBe(422);
    // Only the body carries the token: the same path by GET is not served.
    expect(
      (await call(`/api/v1/project-link/photos/${photoId}?token=${token}`, { method: 'GET' }))
        .status,
    ).toBe(405);
    // Opening a photo is counted like opening the link.
    expect(limitFor('projectLink.photo', 'POST', null, '192.0.2.1')).toEqual({
      kind: 'auth',
      key: 'auth:192.0.2.1',
    });
  });

  it('serves nothing once the link is revoked or expired, or the photo unshared', async () => {
    const orderId = await order();
    const photoId = await photo(orderId);
    await shared(orderId, photoId);
    const revoked = await newLink();
    const expired = await newLink();
    const unsharing = await newLink();
    expect((await linkPhoto(revoked.token, photoId)).status).toBe(200);

    expect(
      (
        await call(`/api/v1/project-links/${revoked.id}/revoke`, {
          method: 'POST',
          cookie: admin,
          body: {},
        })
      ).status,
    ).toBe(200);
    expect((await linkPhoto(revoked.token, photoId)).status).toBe(404);

    await env.DB.prepare('UPDATE project_links SET expires_on = ? WHERE id = ?')
      .bind(daysAfter(today(), -1), expired.id)
      .run();
    expect((await linkPhoto(expired.token, photoId)).status).toBe(404);

    expect((await linkPhoto(unsharing.token, photoId)).status).toBe(200);
    await share(orderId, photoId, admin, 'DELETE');
    expect((await linkPhoto(unsharing.token, photoId)).status).toBe(404);
    const view = await call('/api/v1/project-link/view', {
      method: 'POST',
      body: { token: unsharing.token },
    });
    expect((await json<{ photos: unknown[] }>(view)).photos).toEqual([]);
  });
});

describe('deleting shared photos', () => {
  it('removes the share with the photo when photo retention runs', async () => {
    const orderId = await order(HARBOUR, 'accepted');
    const old = await photo(orderId, 800);
    await env.DB.prepare(
      "INSERT INTO shared_photos (photo_id, project_id, shared_by, shared_at) VALUES (?, ?, ?, '2024-01-01T00:00:00.000Z')",
    )
      .bind(old, PROJECT, DEMO.admin)
      .run();
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );
    expect(await count('work_order_photos WHERE id = ?', old)).toBe(0);
    expect(await count('shared_photos')).toBe(0);
  });

  it("removes the share with the order's photos when work-order retention deletes the order", async () => {
    const longAgo = new Date(Date.now() - 3 * 365 * DAY).toISOString();
    const orderId = await order(HARBOUR, 'accepted', longAgo);
    const photoId = await photo(orderId, 0);
    await env.DB.prepare(
      'INSERT INTO shared_photos (photo_id, project_id, shared_by, shared_at) VALUES (?, ?, ?, ?)',
    )
      .bind(photoId, PROJECT, DEMO.admin, longAgo)
      .run();
    const deleted = await new D1RetentionStore(env.DB).deleteWorkOrders(
      [orderId],
      new Date(Date.now() - 365 * DAY).toISOString(),
    );
    expect(deleted).toMatchObject({ workOrders: 1, photos: 1 });
    expect(await count('shared_photos')).toBe(0);
  });

  it('removes the share when the uploader is erased', async () => {
    const orderId = await order();
    const photoId = await photo(orderId);
    await shared(orderId, photoId);
    const outcome = await new D1PrivacyStore(env.DB).erase(
      {
        userId: DEMO.employee,
        workerId: null,
        userName: 'Robin Worker (demo)',
        workerName: null,
        erased: false,
      },
      DEMO.admin,
      new Date().toISOString(),
    );
    expect(outcome.photosDeleted).toBe(1);
    expect(outcome.memberLabel).toMatch(/^Former member \d+$/);
    expect(await count('shared_photos')).toBe(0);
  });

  it('lets an archived project go once its leftover shares are removed', async () => {
    // A share left on an old project by a site that later moved elsewhere.
    const longAgo = new Date(Date.now() - 3 * 365 * DAY).toISOString();
    const orderId = await order(OTHER.site);
    const photoId = await photo(orderId);
    await shared(orderId, photoId);
    await env.DB.batch([
      env.DB.prepare('UPDATE worksites SET project_id = ? WHERE id = ?').bind(PROJECT, OTHER.site),
      env.DB.prepare("UPDATE projects SET state = 'archived', updated_at = ? WHERE id = ?").bind(
        longAgo,
        OTHER.project,
      ),
    ]);
    const cutoff = new Date(Date.now() - 365 * DAY);
    const deleted = await new D1RetentionStore(env.DB).deleteEndedRecords(
      localDateIn(cutoff, 'Europe/Brussels'),
      cutoff.toISOString(),
      50,
    );
    expect(deleted.projects).toBeGreaterThanOrEqual(1);
    expect(await count('projects WHERE id = ?', OTHER.project)).toBe(0);
    expect(await count('shared_photos')).toBe(0);
    expect(await count('work_order_photos WHERE id = ?', photoId)).toBe(1);
  });
});
