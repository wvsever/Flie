/**
 * Host conformance suite (REL2, ADR 0022). One set of HTTP-level checks, written once against a
 * host-agnostic `fetch`, and run on every host Flie claims: the Worker in workerd with D1 and R2
 * (test/worker/conformance.test.ts) and the Node.js host with SQLite and an S3-compatible bucket
 * (test/node/conformance.test.ts). Nothing here reads or writes the database directly; each
 * host starts from the migrated database with the synthetic demo seed.
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { weekStart } from '../../src/domain/timesheets';

export interface ConformanceHost {
  /** Sends one request to the host under test, as a client on the network would. */
  fetch(request: Request): Promise<Response>;
  /** The origin requests are addressed to, e.g. http://127.0.0.1:8787. */
  readonly origin: string;
  /** One run of the daily maintenance (the Worker's cron trigger). */
  maintenance(): Promise<void>;
}

const DEMO = {
  admin: '8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a01',
  supervisor: '8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a02',
  employee: '8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a03',
} as const;
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const DEPOT = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const JPEG = new Uint8Array([
  0xff,
  0xd8,
  0xff,
  0xe0,
  ...Array.from({ length: 2048 }, (_, i) => i % 251),
]);

interface CallOptions {
  readonly method?: string;
  readonly body?: unknown;
  readonly cookie?: string;
  readonly headers?: Record<string, string>;
}

export function conformanceSuite(name: string, host: () => ConformanceHost): void {
  const call = (path: string, options: CallOptions = {}): Promise<Response> => {
    const method = options.method ?? 'GET';
    const headers = new Headers(options.headers);
    if (method !== 'GET' && !headers.has('sec-fetch-site'))
      headers.set('sec-fetch-site', 'same-origin');
    if (options.cookie !== undefined) headers.set('cookie', options.cookie);
    let body: BodyInit | undefined;
    if (options.body instanceof Uint8Array) body = options.body;
    else if (options.body !== undefined) {
      headers.set('content-type', 'application/json');
      body = JSON.stringify(options.body);
    }
    return host().fetch(
      new Request(`${host().origin}${path}`, {
        method,
        headers,
        ...(body === undefined ? {} : { body }),
      }),
    );
  };
  const json = <T = Record<string, unknown>>(response: Response): Promise<T> => response.json();
  const signIn = async (userId: string): Promise<string> => {
    const response = await call('/api/v1/dev/sign-in', { method: 'POST', body: { userId } });
    expect(response.status).toBe(204);
    return (response.headers.get('set-cookie') ?? '').split(';')[0] ?? '';
  };

  describe(`host conformance: ${name}`, () => {
    let admin = '';
    let sam = '';
    let robin = '';
    let recordedWeek = '';
    beforeAll(async () => {
      [admin, sam, robin] = [
        await signIn(DEMO.admin),
        await signIn(DEMO.supervisor),
        await signIn(DEMO.employee),
      ];
    });

    it('reports health and answers unknown or disallowed API requests with problem JSON', async () => {
      const health = await call('/api/v1/health');
      expect(health.status).toBe(200);
      expect(health.headers.get('cache-control')).toBe('no-store');
      expect(await health.json()).toEqual({
        status: 'ok',
        checks: { database: 'ok' },
        apiVersion: 'v1',
      });
      const unknown = await call('/api/v1/unknown');
      expect(unknown.status).toBe(404);
      expect(unknown.headers.get('content-type')).toBe('application/problem+json; charset=utf-8');
      const wrongMethod = await call('/api/v1/health', { method: 'DELETE' });
      expect(wrongMethod.status).toBe(405);
      expect(wrongMethod.headers.get('allow')).toBe('GET');
    });

    it('serves the app for any page path', async () => {
      const page = await call('/today');
      expect(page.status).toBe(200);
      expect(await page.text()).toContain('flie-root');
    });

    it('signs in, keeps the session in a host-only cookie and refuses cross-site changes', async () => {
      const response = await call('/api/v1/dev/sign-in', {
        method: 'POST',
        body: { userId: DEMO.employee },
      });
      const cookie = response.headers.get('set-cookie') ?? '';
      expect(cookie).toMatch(/^__Host-flie_session=[^;]+; Path=\/; HttpOnly; Secure; SameSite=Lax/);
      expect(await json(await call('/api/v1/session'))).toEqual({ user: null });
      expect((await call('/api/v1/members')).status).toBe(401);
      const session = await json<{ user: { id: string; role: string } }>(
        await call('/api/v1/session', { cookie: robin }),
      );
      expect(session.user).toMatchObject({ id: DEMO.employee, role: 'employee' });
      const crossSite = await call('/api/v1/me/time-events', {
        method: 'POST',
        cookie: robin,
        headers: { 'sec-fetch-site': 'cross-site' },
        body: {},
      });
      expect(crossSite.status).toBe(403);
    });

    it('decides access from the signed-in member’s role, never from the request', async () => {
      const all = await json<{ worksites: { id: string }[] }>(
        await call('/api/v1/worksites', { cookie: admin }),
      );
      expect(all.worksites.map((site) => site.id)).toEqual(
        expect.arrayContaining([HARBOUR, DEPOT]),
      );
      expect((await call(`/api/v1/worksites/${HARBOUR}`, { cookie: admin })).status).toBe(200);
      expect((await call(`/api/v1/worksites/${HARBOUR}`, { cookie: robin })).status).toBe(403);
      expect((await call('/api/v1/members', { cookie: robin })).status).toBe(403);
      const promote = await call(`/api/v1/members/${DEMO.employee}/role`, {
        method: 'PUT',
        cookie: robin,
        body: { role: 'admin', version: 1 },
      });
      expect(promote.status).toBe(403);
    });

    it('records time once per mutation id, replays the outcome and refuses a changed replay', async () => {
      const start = {
        id: crypto.randomUUID(),
        type: 'start',
        occurredAt: new Date(Date.now() - 3 * 60_000).toISOString(),
        worksiteId: HARBOUR,
      };
      const created = await call('/api/v1/me/time-events', {
        method: 'POST',
        cookie: robin,
        body: start,
      });
      expect(created.status).toBe(201);
      const first = await json(created);
      const replay = await call('/api/v1/me/time-events', {
        method: 'POST',
        cookie: robin,
        body: start,
      });
      expect(replay.status).toBe(200);
      expect(await json(replay)).toEqual({ ...first, replayed: true });
      const changed = await call('/api/v1/me/time-events', {
        method: 'POST',
        cookie: robin,
        body: { ...start, worksiteId: DEPOT },
      });
      expect(changed.status).toBe(409);
      expect(await json(changed)).toMatchObject({ reason: 'mutation-reused' });
      const stop = await call('/api/v1/me/time-events', {
        method: 'POST',
        cookie: robin,
        body: {
          id: crypto.randomUUID(),
          type: 'stop',
          occurredAt: new Date(Date.now() - 60_000).toISOString(),
        },
      });
      expect(stop.status).toBe(201);
      const time = await json<{ state: string; sessions: unknown[] }>(
        await call('/api/v1/me/time', { cookie: robin }),
      );
      expect(time.state).toBe('off');

      // The supervisor reviews the week and approves it once, at the revision they saw.
      const week = weekStart(localDateIn(new Date(start.occurredAt), 'Europe/Brussels'));
      recordedWeek = week;
      const list = await json<{
        timesheets: { workerId: string; revision: string; totalMs: number }[];
      }>(await call(`/api/v1/timesheets?week=${week}`, { cookie: sam }));
      const row = list.timesheets.find((entry) => entry.workerId === ROBIN);
      expect(row?.totalMs).toBeGreaterThan(0);
      const approve = (): Promise<Response> =>
        call('/api/v1/timesheets/approve', {
          method: 'POST',
          cookie: sam,
          body: { workerId: ROBIN, week, revision: row?.revision ?? '' },
        });
      const approved = await approve();
      expect(approved.status, await approved.clone().text()).toBe(200);
      expect(await json(approved)).toMatchObject({ state: 'approved', revision: row?.revision });
      expect(await json(await approve())).toMatchObject({ reason: 'already-approved' });
      const csv = await call(`/api/v1/timesheets/export?week=${week}`, { cookie: admin });
      expect(csv.headers.get('content-type')).toBe('text/csv; charset=utf-8');
      expect(await csv.text()).toContain(ROBIN);
    });

    it('stores a work-order photo privately, returns the same bytes and replays an upload', async () => {
      const today = localDateIn(new Date(), 'Europe/Brussels');
      const created = await call(`/api/v1/worksites/${HARBOUR}/work-orders`, {
        method: 'POST',
        cookie: admin,
        body: { id: crypto.randomUUID(), title: 'Conformance gutter (demo)', plannedOn: today },
      });
      expect(created.status).toBe(201);
      let order = (await json<{ workOrder: { id: string; version: number } }>(created)).workOrder;
      for (const [action, cookie, extra] of [
        ['assign', admin, { workerId: ROBIN }],
        ['start', robin, {}],
      ] as const) {
        const acted = await call(`/api/v1/work-orders/${order.id}/actions`, {
          method: 'POST',
          cookie,
          body: { mutationId: crypto.randomUUID(), action, version: order.version, ...extra },
        });
        expect(acted.status).toBe(200);
        order = (await json<{ workOrder: { id: string; version: number } }>(acted)).workOrder;
      }

      const photoId = crypto.randomUUID();
      const path = `/api/v1/work-orders/${order.id}/photos/${photoId}`;
      const upload = (): Promise<Response> =>
        call(path, {
          method: 'PUT',
          cookie: robin,
          headers: { 'content-type': 'image/jpeg' },
          body: JPEG,
        });
      const stored = await upload();
      expect(stored.status, await stored.clone().text()).toBe(201);
      expect(await json(stored)).toMatchObject({
        replayed: false,
        photo: { id: photoId, contentType: 'image/jpeg', sizeBytes: JPEG.byteLength },
      });
      const again = await upload();
      expect(again.status).toBe(200);
      expect(await json(again)).toMatchObject({ replayed: true });

      for (const cookie of [admin, sam, robin]) {
        const image = await call(path, { cookie });
        expect(image.status).toBe(200);
        expect(image.headers.get('content-type')).toBe('image/jpeg');
        expect(image.headers.get('cache-control')).toBe('private, no-store');
        expect(new Uint8Array(await image.arrayBuffer())).toEqual(JPEG);
      }
      expect((await call(path)).status).toBe(401);
      expect(
        (
          await call(`/api/v1/work-orders/${order.id}/photos/${crypto.randomUUID()}`, {
            cookie: admin,
          })
        ).status,
      ).toBe(404);
    });

    it('exports one person’s data, and only to an administrator', async () => {
      const response = await call(`/api/v1/privacy/export?workerId=${ROBIN}`, { cookie: admin });
      expect(response.status).toBe(200);
      expect(response.headers.get('content-disposition')).toContain('attachment');
      const data = await json<{ subject: unknown; sections: Record<string, unknown[]> }>(response);
      expect(data.subject).toEqual({ userId: DEMO.employee, workerId: ROBIN });
      expect(data.sections['timeEvents']?.length).toBeGreaterThan(0);
      expect(data.sections['photos']?.length).toBeGreaterThan(0);
      expect(
        (await call(`/api/v1/privacy/export?workerId=${ROBIN}`, { cookie: robin })).status,
      ).toBe(403);
    });

    it('saves a retention policy with its version and runs the daily maintenance', async () => {
      const policy = await json<{ version: number; timeRecordYears: number | null }>(
        await call('/api/v1/retention-policy', { cookie: admin }),
      );
      const saved = await call('/api/v1/retention-policy', {
        method: 'PUT',
        cookie: admin,
        body: { timeRecordYears: 10, version: policy.version },
      });
      expect(saved.status).toBe(200);
      const stale = await call('/api/v1/retention-policy', {
        method: 'PUT',
        cookie: admin,
        body: { timeRecordYears: 9, version: policy.version },
      });
      expect(stale.status).toBe(409);

      await host().maintenance();
      // The run kept current records and sessions, and the app still answers.
      expect((await call('/api/v1/session', { cookie: robin })).status).toBe(200);
      // Read by week: "my time" shows today only, and the hours may have been recorded before midnight.
      const list = await json<{ timesheets: { workerId: string; totalMs: number }[] }>(
        await call(`/api/v1/timesheets?week=${recordedWeek}`, { cookie: sam }),
      );
      const row = list.timesheets.find((entry) => entry.workerId === ROBIN);
      expect(row?.totalMs).toBeGreaterThan(0);
    });
  });
}
