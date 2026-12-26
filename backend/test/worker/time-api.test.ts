import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn, startOfLocalDay } from '../../src/domain/dates';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';

const SITE = {
  harbour: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
  yard: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02',
  depot: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03',
};
const WORKER = { robin: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02' };
const ENGAGEMENT = { robin: '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02' };

const minutesAgo = (minutes: number, base = Date.now()): string =>
  new Date(base - minutes * 60_000).toISOString();
const uuid = (): string => crypto.randomUUID();

async function record(cookie: string, body: Record<string, unknown>) {
  return call('/api/v1/me/time-events', { method: 'POST', body, cookie });
}

beforeEach(resetDatabase);

describe('recording events', () => {
  it('starts at the assigned site, reports the state and records device and server times', async () => {
    const cookie = await signIn(DEMO.employee);
    const id = uuid();
    const occurredAt = minutesAgo(30);
    const response = await record(cookie, {
      id,
      type: 'start',
      occurredAt,
      worksiteId: SITE.harbour,
    });
    expect(response.status).toBe(201);
    expect(await json(response)).toMatchObject({
      id,
      sequence: 1,
      type: 'start',
      occurredAt,
      worksiteId: SITE.harbour,
      replayed: false,
    });

    const time = await json<{
      state: string;
      sessions: { worksiteLabel: string; workedMs: number }[];
    }>(await call('/api/v1/me/time', { cookie }));
    expect(time.state).toBe('working');
    expect(time.sessions[0]?.worksiteLabel).toBe('Harbour Lane 12 (demo)');
    expect(time.sessions[0]?.workedMs).toBeGreaterThanOrEqual(30 * 60_000 - 1000);

    const row = await env.DB.prepare(
      'SELECT worker_id, recorded_by, received_at FROM time_events WHERE id = ?',
    )
      .bind(id)
      .first<Record<string, string>>();
    expect(row?.['worker_id']).toBe(WORKER.robin);
    expect(row?.['recorded_by']).toBe(DEMO.employee);
    expect(Date.parse(row?.['received_at'] ?? '')).toBeGreaterThan(Date.parse(occurredAt));
  });

  it('runs a full day: start, break, resume, stop', async () => {
    const cookie = await signIn(DEMO.employee);
    // One base instant, so the expected durations are exact. A finished session counts on the
    // day it started, so shortly after local midnight the same day is played faster.
    const base = Date.now();
    const midnight = Date.parse(
      startOfLocalDay(localDateIn(new Date(base), 'Europe/Brussels'), 'Europe/Brussels'),
    );
    const unit = Math.min(60_000, Math.max(1, Math.floor((base - midnight) / 250)));
    for (const [type, units] of [
      ['start', 240],
      ['break', 120],
      ['resume', 90],
      ['stop', 10],
    ] as const) {
      expect(
        (
          await record(cookie, {
            id: uuid(),
            type,
            occurredAt: new Date(base - units * unit).toISOString(),
            worksiteId: SITE.harbour,
          })
        ).status,
      ).toBe(201);
    }
    const time = await json<{ state: string; sessions: { workedMs: number; breakMs: number }[] }>(
      await call('/api/v1/me/time', { cookie }),
    );
    expect(time.state).toBe('off');
    expect(time.sessions[0]?.workedMs).toBe(200 * unit);
    expect(time.sessions[0]?.breakMs).toBe(30 * unit);
  });

  it('returns the original outcome for a replay and stores one event', async () => {
    const cookie = await signIn(DEMO.employee);
    const body = { id: uuid(), type: 'start', occurredAt: minutesAgo(5), worksiteId: SITE.harbour };
    const first = await json(await record(cookie, body));
    const again = await record(cookie, body);
    expect(again.status).toBe(200);
    expect(await json(again)).toEqual({ ...first, replayed: true });
    const count = await env.DB.prepare('SELECT COUNT(*) AS n FROM time_events').first<{
      n: number;
    }>();
    expect(count?.n).toBe(1);
  });

  it('refuses a reused id with a different payload, also from another worker, without revealing it', async () => {
    const robin = await signIn(DEMO.employee);
    const id = uuid();
    await record(robin, { id, type: 'start', occurredAt: minutesAgo(5), worksiteId: SITE.harbour });
    const changed = await record(robin, {
      id,
      type: 'start',
      occurredAt: minutesAgo(5),
      worksiteId: SITE.yard,
    });
    expect(await json(changed)).toMatchObject({ status: 409, reason: 'mutation-reused' });
    const sam = await signIn(DEMO.supervisor);
    const other = await record(sam, {
      id,
      type: 'start',
      occurredAt: minutesAgo(5),
      worksiteId: SITE.harbour,
    });
    expect(other.status).toBe(409);
    const body = await other.text();
    expect(body).toContain('mutation-reused');
    expect(body).not.toContain(WORKER.robin);
  });

  it.each([
    [[], 'break', 'invalid-transition'],
    [[], 'stop', 'invalid-transition'],
    [['start'], 'start', 'invalid-transition'],
    [['start', 'stop'], 'stop', 'invalid-transition'],
  ] as const)('after %j refuses %s with %s', async (previous, next, reason) => {
    const cookie = await signIn(DEMO.employee);
    let minutes = 60;
    for (const type of previous)
      await record(cookie, {
        id: uuid(),
        type,
        occurredAt: minutesAgo((minutes -= 10)),
        worksiteId: SITE.harbour,
      });
    expect(
      await json(await record(cookie, { id: uuid(), type: next, occurredAt: minutesAgo(1) })),
    ).toMatchObject({ reason });
  });

  it('refuses out-of-order, future and too-old device times instead of rewriting them', async () => {
    const cookie = await signIn(DEMO.employee);
    await record(cookie, {
      id: uuid(),
      type: 'start',
      occurredAt: minutesAgo(10),
      worksiteId: SITE.harbour,
    });
    expect(
      await json(await record(cookie, { id: uuid(), type: 'stop', occurredAt: minutesAgo(20) })),
    ).toMatchObject({ reason: 'out-of-order' });
    expect(
      await json(await record(cookie, { id: uuid(), type: 'stop', occurredAt: minutesAgo(-10) })),
    ).toMatchObject({ reason: 'in-the-future' });
    const fresh = await signIn(DEMO.supervisor);
    expect(
      await json(
        await record(fresh, { id: uuid(), type: 'start', occurredAt: minutesAgo(8 * 24 * 60) }),
      ),
    ).toMatchObject({ reason: 'too-old' });
  });

  it.each([
    [{ id: 'not-a-uuid', type: 'start', occurredAt: '2026-06-10T08:00:00Z' }, 'id'],
    [
      {
        id: '7f9c2ba4-e88f-4c1e-9b1a-2b0c3d4e5f60',
        type: 'lunch',
        occurredAt: '2026-06-10T08:00:00Z',
      },
      'type',
    ],
    [
      { id: '7f9c2ba4-e88f-4c1e-9b1a-2b0c3d4e5f60', type: 'start', occurredAt: '10 June' },
      'occurredAt',
    ],
    [
      {
        id: '7f9c2ba4-e88f-4c1e-9b1a-2b0c3d4e5f60',
        type: 'start',
        occurredAt: '2026-06-10T08:00:00Z',
        worksiteId: 'x',
      },
      'worksiteId',
    ],
  ])('validates %j', async (body, field) => {
    const response = await record(await signIn(DEMO.employee), body);
    expect(response.status).toBe(422);
    expect(await json(response)).toMatchObject({ field });
  });

  it('lets only one of two devices start at the same moment', async () => {
    const cookie = await signIn(DEMO.employee);
    const responses = await Promise.all(
      [1, 2].map(() =>
        record(cookie, {
          id: uuid(),
          type: 'start',
          occurredAt: minutesAgo(1),
          worksiteId: SITE.harbour,
        }),
      ),
    );
    expect(responses.map((response) => response.status).sort()).toEqual([201, 409]);
    const count = await env.DB.prepare('SELECT COUNT(*) AS n FROM time_events').first<{
      n: number;
    }>();
    expect(count?.n).toBe(1);
  });
});

describe('who may record', () => {
  it('needs a session; a deactivated member replaying a start is refused', async () => {
    const body = { id: uuid(), type: 'start', occurredAt: minutesAgo(1), worksiteId: SITE.harbour };
    expect((await record('__Host-flie_session=none', body)).status).toBe(401);
    const cookie = await signIn(DEMO.employee);
    const admin = await signIn(DEMO.admin);
    await call(`/api/v1/members/${DEMO.employee}/deactivate`, {
      method: 'POST',
      body: { version: 1 },
      cookie: admin,
    });
    expect((await record(cookie, body)).status).toBe(401);
  });

  it('refuses members without a worker record, inactive workers and workers without an engagement', async () => {
    expect(
      await json(
        await record(await signIn(DEMO.admin), {
          id: uuid(),
          type: 'start',
          occurredAt: minutesAgo(1),
        }),
      ),
    ).toMatchObject({ reason: 'no-worker' });

    const admin = await signIn(DEMO.admin);
    const robin = await signIn(DEMO.employee);
    const yesterday = localDateIn(new Date(Date.now() - 86_400_000), 'Europe/Brussels');
    await call(`/api/v1/engagements/${ENGAGEMENT.robin}/end`, {
      method: 'POST',
      body: { endsOn: yesterday, version: 1 },
      cookie: admin,
    });
    expect(
      await json(await record(robin, { id: uuid(), type: 'start', occurredAt: minutesAgo(1) })),
    ).toMatchObject({ reason: 'not-engaged' });

    await resetDatabase();
    const admin2 = await signIn(DEMO.admin);
    const robin2 = await signIn(DEMO.employee);
    await call(`/api/v1/workers/${WORKER.robin}`, {
      method: 'PATCH',
      body: { active: false, version: 1 },
      cookie: admin2,
    });
    expect(
      await json(await record(robin2, { id: uuid(), type: 'start', occurredAt: minutesAgo(1) })),
    ).toMatchObject({ reason: 'worker-inactive' });
  });

  it('accepts any open company site but refuses an archived one', async () => {
    const cookie = await signIn(DEMO.employee);
    expect(
      (
        await record(cookie, {
          id: uuid(),
          type: 'start',
          occurredAt: minutesAgo(1),
          worksiteId: SITE.depot,
        })
      ).status,
    ).toBe(422);
    expect(
      (
        await record(cookie, {
          id: uuid(),
          type: 'start',
          occurredAt: minutesAgo(1),
          worksiteId: SITE.yard,
        })
      ).status,
    ).toBe(201);
  });
});

describe('site pending and linking later', () => {
  async function pendingStart(
    cookie: string,
    minutes = 45,
  ): Promise<{ id: string; occurredAt: string }> {
    const start = { id: uuid(), type: 'start', occurredAt: minutesAgo(minutes) };
    expect((await record(cookie, start)).status).toBe(201);
    return start;
  }

  it('starts with the site pending and links it without changing the recorded start', async () => {
    const cookie = await signIn(DEMO.employee);
    const start = await pendingStart(cookie);
    const before = await json<{ sessions: { worksiteLabel: string | null }[] }>(
      await call('/api/v1/me/time', { cookie }),
    );
    expect(before.sessions[0]?.worksiteLabel).toBeNull();

    const link = { id: uuid(), worksiteId: SITE.yard, reason: 'Started before choosing' };
    const linked = await call(`/api/v1/me/time-events/${start.id}/site`, {
      method: 'POST',
      body: link,
      cookie,
    });
    expect(linked.status).toBe(201);
    const replay = await call(`/api/v1/me/time-events/${start.id}/site`, {
      method: 'POST',
      body: link,
      cookie,
    });
    expect(replay.status).toBe(201);

    const after = await json<{
      sessions: { worksiteLabel: string; siteLinked: boolean; startedAt: string }[];
    }>(await call('/api/v1/me/time', { cookie }));
    expect(after.sessions[0]).toMatchObject({
      worksiteLabel: 'Harbour Lane yard (demo)',
      siteLinked: true,
      startedAt: start.occurredAt,
    });
    const raw = await env.DB.prepare(
      'SELECT occurred_at, worksite_id FROM time_events WHERE id = ?',
    )
      .bind(start.id)
      .first();
    expect(raw).toEqual({ occurred_at: start.occurredAt, worksite_id: null });
    const audit = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM audit_events WHERE action = 'time.site-linked'",
    ).first<{ n: number }>();
    expect(audit?.n).toBe(1);

    const second = await call(`/api/v1/me/time-events/${start.id}/site`, {
      method: 'POST',
      body: { id: uuid(), worksiteId: SITE.harbour },
      cookie,
    });
    expect(await json(second)).toMatchObject({ reason: 'already-linked' });
  });

  it('treats another worker’s event as not found', async () => {
    const start = await pendingStart(await signIn(DEMO.employee));
    const sam = await signIn(DEMO.supervisor);
    const response = await call(`/api/v1/me/time-events/${start.id}/site`, {
      method: 'POST',
      body: { id: uuid(), worksiteId: SITE.yard },
      cookie: sam,
    });
    expect(response.status).toBe(404);
    expect(await env.DB.prepare('SELECT COUNT(*) AS n FROM time_corrections').first()).toEqual({
      n: 0,
    });
  });

  it('refuses linking a site to a start that already has one, to a stop, or to an archived site', async () => {
    const cookie = await signIn(DEMO.employee);
    const withSite = {
      id: uuid(),
      type: 'start',
      occurredAt: minutesAgo(50),
      worksiteId: SITE.harbour,
    };
    await record(cookie, withSite);
    const stop = { id: uuid(), type: 'stop', occurredAt: minutesAgo(40) };
    await record(cookie, stop);
    const link = (eventId: string, worksiteId: string) =>
      call(`/api/v1/me/time-events/${eventId}/site`, {
        method: 'POST',
        body: { id: uuid(), worksiteId },
        cookie,
      });
    expect(await json(await link(withSite.id, SITE.yard))).toMatchObject({
      reason: 'already-linked',
    });
    expect(await json(await link(stop.id, SITE.yard))).toMatchObject({ reason: 'not-a-start' });
    // After the earlier stop, so the timeline accepts it.
    const pending = await pendingStart(cookie, 5);
    expect((await link(pending.id, SITE.depot)).status).toBe(422);
  });
});

describe('today view', () => {
  it('includes a shift still open from before midnight', async () => {
    const cookie = await signIn(DEMO.employee);
    const today = localDateIn(new Date(), 'Europe/Brussels');
    const beforeMidnight = new Date(
      Date.parse(startOfLocalDay(today, 'Europe/Brussels')) - 2 * 3_600_000,
    ).toISOString();
    await record(cookie, {
      id: uuid(),
      type: 'start',
      occurredAt: beforeMidnight,
      worksiteId: SITE.harbour,
    });
    const time = await json<{
      state: string;
      sessions: { startedAt: string; endedAt: string | null }[];
    }>(await call('/api/v1/me/time', { cookie }));
    expect(time.state).toBe('working');
    expect(time.sessions).toHaveLength(1);
    expect(time.sessions[0]).toMatchObject({ startedAt: beforeMidnight, endedAt: null });
  });

  it('shows a worker only their own events', async () => {
    await record(await signIn(DEMO.employee), {
      id: uuid(),
      type: 'start',
      occurredAt: minutesAgo(30),
      worksiteId: SITE.harbour,
    });
    const sam = await json<{ state: string; events: unknown[] }>(
      await call('/api/v1/me/time', { cookie: await signIn(DEMO.supervisor) }),
    );
    expect(sam).toMatchObject({ state: 'off', events: [] });
  });
});
