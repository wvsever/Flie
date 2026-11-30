import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';

// T4: change the time of a recorded entry, or the site of a start, in one correction.

const WEEK = '2026-06-01';
const SITE = {
  harbour: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
  yard: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02',
};
const WORKER = {
  sam: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01',
  robin: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02',
};
const uuid = (): string => crypto.randomUUID();

async function insert(
  workerId: string,
  userId: string,
  events: readonly [string, string, string | null][],
): Promise<string[]> {
  const ids: string[] = [];
  const last = await env.DB.prepare(
    'SELECT COALESCE(MAX(sequence), 0) AS n FROM time_events WHERE worker_id = ?',
  )
    .bind(workerId)
    .first<{ n: number }>();
  let sequence = last?.n ?? 0;
  for (const [type, at, site] of events) {
    sequence += 1;
    const id = uuid();
    ids.push(id);
    await env.DB.prepare(
      'INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    )
      .bind(id, workerId, sequence, type, at, at, site, userId)
      .run();
  }
  return ids;
}

const correct = (cookie: string, body: Record<string, unknown>) =>
  call('/api/v1/timesheets/corrections', { method: 'POST', body, cookie });

async function row(cookie: string, week = WEEK) {
  const list = await json<{
    timesheets: { workerId: string; revision: string; totalMs: number; openSessions: number }[];
  }>(await call(`/api/v1/timesheets?week=${week}`, { cookie }));
  return list.timesheets.find((candidate) => candidate.workerId === WORKER.robin);
}

async function count(sql: string): Promise<number> {
  return (await env.DB.prepare(sql).first<{ n: number }>())?.n ?? -1;
}

let sam = '';

beforeEach(async () => {
  await resetDatabase();
  sam = await signIn(DEMO.supervisor);
});

describe('changing the time of a recorded entry', () => {
  // Friday 5 June: started 07:00 and tapped stop at 21:47 instead of 14:04 (Brussels, UTC+2).
  // The next start is on Monday 8 June, so the late stop can no longer be voided or doubled.
  async function lateStop(): Promise<{ stopId: string }> {
    const [, stopId] = await insert(WORKER.robin, DEMO.employee, [
      ['start', '2026-06-05T05:00:00.000Z', SITE.harbour],
      ['stop', '2026-06-05T19:47:00.000Z', null],
      ['start', '2026-06-08T05:00:00.000Z', SITE.harbour],
    ]);
    return { stopId: stopId ?? '' };
  }

  it('moves a late stop in one action once a later day follows, keeping the recorded event as voided', async () => {
    const { stopId } = await lateStop();
    // What T3 offered could not fix it: voiding leaves the shift open into Monday,
    // and adding the right stop first gives two stops.
    expect(
      (
        await correct(sam, {
          id: uuid(),
          workerId: WORKER.robin,
          kind: 'void',
          targetEventId: stopId,
          reason: 'Stop tapped late',
        })
      ).status,
    ).toBe(409);
    expect(
      (
        await correct(sam, {
          id: uuid(),
          workerId: WORKER.robin,
          kind: 'add',
          type: 'stop',
          occurredAt: '2026-06-05T12:04:00.000Z',
          reason: 'Stop tapped late',
        })
      ).status,
    ).toBe(409);

    const before = await row(sam);
    expect(before?.totalMs).toBe((14 * 60 + 47) * 60_000);
    const id = uuid();
    const body = {
      id,
      workerId: WORKER.robin,
      kind: 'replace',
      targetEventId: stopId,
      occurredAt: '2026-06-05T12:04:00.000Z',
      reason: 'Stop tapped late; left the site at 14:04',
    };
    const changed = await correct(sam, body);
    expect(changed.status).toBe(201);
    expect(await json(changed)).toMatchObject({
      id,
      kind: 'add',
      eventType: 'stop',
      occurredAt: '2026-06-05T12:04:00.000Z',
    });

    const after = await row(sam);
    expect(after?.totalMs).toBe((7 * 60 + 4) * 60_000);
    expect(after?.revision).not.toBe(before?.revision);
    const entries = await json<{
      entries: { id: string; type: string; occurredAt: string; origin: string }[];
      voided: { id: string }[];
    }>(
      await call(`/api/v1/timesheets/entries?workerId=${WORKER.robin}&week=${WEEK}`, {
        cookie: sam,
      }),
    );
    expect(entries.voided.map((entry) => entry.id)).toEqual([stopId]);
    expect(entries.entries.find((entry) => entry.id === id)).toMatchObject({
      type: 'stop',
      occurredAt: '2026-06-05T12:04:00.000Z',
      origin: 'added',
    });
    // The recorded event itself is unchanged, and the audit shows one correction.
    expect(
      await env.DB.prepare('SELECT occurred_at FROM time_events WHERE id = ?')
        .bind(stopId)
        .first('occurred_at'),
    ).toBe('2026-06-05T19:47:00.000Z');
    expect(
      await count("SELECT count(*) AS n FROM audit_events WHERE action = 'time.changed'"),
    ).toBe(1);
    expect(
      await count(
        "SELECT count(*) AS n FROM audit_events WHERE action IN ('time.added', 'time.voided')",
      ),
    ).toBe(0);

    // A replay returns the same outcome and stores nothing more.
    const replay = await correct(sam, body);
    expect(replay.status).toBe(201);
    expect(await json(replay)).toMatchObject({ id, occurredAt: '2026-06-05T12:04:00.000Z' });
    expect(await count('SELECT count(*) AS n FROM time_adjustments')).toBe(2);
    expect(
      await count("SELECT count(*) AS n FROM audit_events WHERE action = 'time.changed'"),
    ).toBe(1);
    // The same id for another entry is refused.
    const reused = await correct(sam, { ...body, targetEventId: uuid() });
    expect(reused.status).toBe(409);
    expect(await json(reused)).toMatchObject({ reason: 'mutation-reused' });
  });

  it('refuses a change that would still overlap, and a change that changes nothing', async () => {
    const { stopId } = await lateStop();
    const overlapping = await correct(sam, {
      id: uuid(),
      workerId: WORKER.robin,
      kind: 'replace',
      targetEventId: stopId,
      // After Monday's start: the Friday shift would run into it.
      occurredAt: '2026-06-08T06:00:00.000Z',
      reason: 'Wrong day',
    });
    expect(overlapping.status).toBe(409);
    expect(await json(overlapping)).toMatchObject({ reason: 'inconsistent-timeline' });

    const same = await correct(sam, {
      id: uuid(),
      workerId: WORKER.robin,
      kind: 'replace',
      targetEventId: stopId,
      occurredAt: '2026-06-05T19:47:00.000Z',
      reason: 'Nothing to change',
    });
    expect(same.status).toBe(422);
    expect(await json(same)).toMatchObject({ field: 'occurredAt', reason: 'no-change' });
    expect(await count('SELECT count(*) AS n FROM time_adjustments')).toBe(0);
  });

  it('refuses a change on an approved week until it is reopened', async () => {
    const { stopId } = await lateStop();
    const admin = await signIn(DEMO.admin);
    const before = await row(admin);
    expect(
      (
        await call('/api/v1/timesheets/approve', {
          method: 'POST',
          body: { workerId: WORKER.robin, week: WEEK, revision: before?.revision },
          cookie: admin,
        })
      ).status,
    ).toBe(200);
    const refused = await correct(sam, {
      id: uuid(),
      workerId: WORKER.robin,
      kind: 'replace',
      targetEventId: stopId,
      occurredAt: '2026-06-05T12:04:00.000Z',
      reason: 'Stop tapped late',
    });
    expect(refused.status).toBe(409);
    expect(await json(refused)).toMatchObject({ reason: 'week-approved' });
  });

  it("answers 404 for another worker's entry, and for a supervisor outside the site", async () => {
    const { stopId } = await lateStop();
    const [samStop] = await insert(WORKER.sam, DEMO.supervisor, [
      ['start', '2026-06-02T05:00:00.000Z', SITE.harbour],
      ['stop', '2026-06-02T13:00:00.000Z', null],
    ]);
    const admin = await signIn(DEMO.admin);
    // Robin's id with Sam's event: looks like an unknown event.
    expect(
      (
        await correct(admin, {
          id: uuid(),
          workerId: WORKER.robin,
          kind: 'replace',
          targetEventId: samStop,
          occurredAt: '2026-06-02T12:00:00.000Z',
          reason: 'Not Robin',
        })
      ).status,
    ).toBe(404);
    // Moving the Friday shift's start to the yard, which Sam does not supervise.
    const startId = (
      await env.DB.prepare(
        "SELECT id FROM time_events WHERE worker_id = ? AND occurred_at = '2026-06-05T05:00:00.000Z'",
      )
        .bind(WORKER.robin)
        .first<{ id: string }>()
    )?.id;
    expect(
      (
        await correct(sam, {
          id: uuid(),
          workerId: WORKER.robin,
          kind: 'replace',
          targetEventId: startId,
          worksiteId: SITE.yard,
          reason: 'Was at the yard',
        })
      ).status,
    ).toBe(404);
    expect(stopId).not.toBe('');
    expect(await count('SELECT count(*) AS n FROM time_adjustments')).toBe(0);
  });
});

describe('setting the site of a start without a site', () => {
  it('lets the supervisor of the planned site set it, so the week can be approved', async () => {
    const [startId] = await insert(WORKER.robin, DEMO.employee, [
      ['start', '2026-06-03T05:00:00.000Z', null],
      ['stop', '2026-06-03T13:00:00.000Z', null],
    ]);
    // A week with a start without a site is stuck: the supervisor's approval finds it out of scope.
    const stuck = await row(sam);
    const refused = await call('/api/v1/timesheets/approve', {
      method: 'POST',
      body: { workerId: WORKER.robin, week: WEEK, revision: stuck?.revision },
      cookie: sam,
    });
    expect(refused.status).toBe(404);

    const yard = await correct(sam, {
      id: uuid(),
      workerId: WORKER.robin,
      kind: 'replace',
      targetEventId: startId,
      worksiteId: SITE.yard,
      reason: 'Worked at the yard',
    });
    expect(yard.status).toBe(404);

    const set = await correct(sam, {
      id: uuid(),
      workerId: WORKER.robin,
      kind: 'replace',
      targetEventId: startId,
      worksiteId: SITE.harbour,
      reason: 'Planned at Harbour Lane that day',
    });
    expect(set.status).toBe(201);
    expect(await json(set)).toMatchObject({
      eventType: 'start',
      occurredAt: '2026-06-03T05:00:00.000Z',
      worksiteId: SITE.harbour,
    });

    const week = await row(sam);
    expect(week).toMatchObject({ totalMs: 8 * 3_600_000, openSessions: 0 });
    const approve = await call('/api/v1/timesheets/approve', {
      method: 'POST',
      body: { workerId: WORKER.robin, week: WEEK, revision: week?.revision },
      cookie: sam,
    });
    expect(approve.status).toBe(200);
  });

  it('accepts a site only on a start', async () => {
    const [, stopId] = await insert(WORKER.robin, DEMO.employee, [
      ['start', '2026-06-03T05:00:00.000Z', SITE.harbour],
      ['stop', '2026-06-03T13:00:00.000Z', null],
    ]);
    const response = await correct(await signIn(DEMO.admin), {
      id: uuid(),
      workerId: WORKER.robin,
      kind: 'replace',
      targetEventId: stopId,
      worksiteId: SITE.harbour,
      reason: 'Stops have no site',
    });
    expect(response.status).toBe(422);
    expect(await json(response)).toMatchObject({ field: 'worksiteId', reason: 'start-only' });
  });
});
