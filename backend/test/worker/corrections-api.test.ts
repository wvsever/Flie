import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';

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
const addStop = (cookie: string, occurredAt: string, id = uuid()) =>
  correct(cookie, {
    id,
    workerId: WORKER.robin,
    kind: 'add',
    type: 'stop',
    occurredAt,
    reason: 'Forgot to tap stop',
  });

async function robinRow(cookie: string) {
  const list = await json<{
    timesheets: { workerId: string; revision: string; totalMs: number; openSessions: number }[];
  }>(await call(`/api/v1/timesheets?week=${WEEK}`, { cookie }));
  return list.timesheets.find((row) => row.workerId === WORKER.robin);
}

beforeEach(resetDatabase);

describe('adding a forgotten stop', () => {
  it('lets the supervisor fix the week, which then becomes approvable, without editing the recorded event', async () => {
    const [startId] = await insert(WORKER.robin, DEMO.employee, [
      ['start', '2026-06-01T06:00:00.000Z', SITE.harbour],
    ]);
    const sam = await signIn(DEMO.supervisor);
    const before = await robinRow(sam);
    expect(before?.openSessions).toBe(1);

    const response = await addStop(sam, '2026-06-01T14:30:00.000Z');
    expect(response.status).toBe(201);
    const after = await robinRow(sam);
    expect(after).toMatchObject({ openSessions: 0, totalMs: 8.5 * 3_600_000 });
    expect(after?.revision).not.toBe(before?.revision);
    const approve = await call('/api/v1/timesheets/approve', {
      method: 'POST',
      body: { workerId: WORKER.robin, week: WEEK, revision: before?.revision },
      cookie: sam,
    });
    expect(await json(approve)).toMatchObject({ reason: 'stale-revision' });
    const approved = await call('/api/v1/timesheets/approve', {
      method: 'POST',
      body: { workerId: WORKER.robin, week: WEEK, revision: after?.revision },
      cookie: sam,
    });
    expect(approved.status).toBe(200);

    expect(await env.DB.prepare('SELECT COUNT(*) AS n FROM time_events').first()).toEqual({ n: 1 });
    expect(
      await env.DB.prepare('SELECT occurred_at FROM time_events WHERE id = ?')
        .bind(startId)
        .first(),
    ).toEqual({ occurred_at: '2026-06-01T06:00:00.000Z' });
    const audit = await env.DB.prepare(
      "SELECT actor_user_id AS actor, json_extract(metadata, '$.reason') AS reason FROM audit_events WHERE action = 'time.added'",
    ).first();
    expect(audit).toEqual({ actor: DEMO.supervisor, reason: 'Forgot to tap stop' });
  });

  it('replays the same correction and refuses a reused id with another payload', async () => {
    await insert(WORKER.robin, DEMO.employee, [
      ['start', '2026-06-01T06:00:00.000Z', SITE.harbour],
    ]);
    const admin = await signIn(DEMO.admin);
    const id = uuid();
    expect((await addStop(admin, '2026-06-01T14:30:00.000Z', id)).status).toBe(201);
    expect((await addStop(admin, '2026-06-01T14:30:00.000Z', id)).status).toBe(201);
    const reused = await correct(admin, {
      id,
      workerId: WORKER.robin,
      kind: 'void',
      targetEventId: uuid(),
      reason: 'Other',
    });
    expect(await json(reused)).toMatchObject({ reason: 'mutation-reused' });
    expect(await env.DB.prepare('SELECT COUNT(*) AS n FROM time_adjustments').first()).toEqual({
      n: 1,
    });
  });

  it('refuses a correction that would leave an inconsistent timeline', async () => {
    await insert(WORKER.robin, DEMO.employee, [
      ['start', '2026-06-01T06:00:00.000Z', SITE.harbour],
      ['stop', '2026-06-01T14:00:00.000Z', null],
    ]);
    const admin = await signIn(DEMO.admin);
    expect(await json(await addStop(admin, '2026-06-01T15:00:00.000Z'))).toMatchObject({
      reason: 'inconsistent-timeline',
    });
    // A stop before the next shift's start does not close it; the earlier shift had already stopped.
    await insert(WORKER.robin, DEMO.employee, [
      ['start', '2026-06-02T06:00:00.000Z', SITE.harbour],
    ]);
    expect(await json(await addStop(admin, '2026-06-02T05:59:00.000Z'))).toMatchObject({
      reason: 'inconsistent-timeline',
    });
    const lateBreak = await correct(admin, {
      id: uuid(),
      workerId: WORKER.robin,
      kind: 'add',
      type: 'break',
      occurredAt: '2026-06-01T16:00:00.000Z',
      reason: 'x'.repeat(5),
    });
    expect(await json(lateBreak)).toMatchObject({ reason: 'inconsistent-timeline' });
  });

  it('lets the worker start again live once a reviewer closed the forgotten session', async () => {
    const robin = await signIn(DEMO.employee);
    const startedAt = new Date(Date.now() - 3 * 3_600_000).toISOString();
    await call('/api/v1/me/time-events', {
      method: 'POST',
      body: { id: uuid(), type: 'start', occurredAt: startedAt, worksiteId: SITE.harbour },
      cookie: robin,
    });
    const blocked = await call('/api/v1/me/time-events', {
      method: 'POST',
      body: {
        id: uuid(),
        type: 'start',
        occurredAt: new Date().toISOString(),
        worksiteId: SITE.harbour,
      },
      cookie: robin,
    });
    expect(await json(blocked)).toMatchObject({ reason: 'invalid-transition' });
    await addStop(await signIn(DEMO.admin), new Date(Date.now() - 2 * 3_600_000).toISOString());
    const time = await json<{ state: string }>(await call('/api/v1/me/time', { cookie: robin }));
    expect(time.state).toBe('off');
    const again = await call('/api/v1/me/time-events', {
      method: 'POST',
      body: {
        id: uuid(),
        type: 'start',
        occurredAt: new Date().toISOString(),
        worksiteId: SITE.harbour,
      },
      cookie: robin,
    });
    expect(again.status).toBe(201);
  });
});

describe('voiding a mistaken event', () => {
  it('removes it from the totals; a supervisor cannot touch time at a site they do not supervise', async () => {
    const [start, stop] = await insert(WORKER.robin, DEMO.employee, [
      ['start', '2026-06-02T06:00:00.000Z', SITE.yard],
      ['stop', '2026-06-02T08:00:00.000Z', null],
    ]);
    const sam = await signIn(DEMO.supervisor);
    const voidStart = {
      workerId: WORKER.robin,
      kind: 'void',
      targetEventId: start,
      reason: 'Tapped by mistake',
    };
    expect((await correct(sam, { id: uuid(), ...voidStart })).status).toBe(404);

    const admin = await signIn(DEMO.admin);
    expect(await json(await correct(admin, { id: uuid(), ...voidStart }))).toMatchObject({
      reason: 'inconsistent-timeline',
    });
    expect(
      (
        await correct(admin, {
          id: uuid(),
          workerId: WORKER.robin,
          kind: 'void',
          targetEventId: stop,
          reason: 'Tapped by mistake',
        })
      ).status,
    ).toBe(201);
    expect((await correct(admin, { id: uuid(), ...voidStart })).status).toBe(201);
    expect((await robinRow(admin))?.totalMs).toBe(0);
    expect(await json(await correct(admin, { id: uuid(), ...voidStart }))).toMatchObject({
      reason: 'already-voided',
    });
  });

  it('treats another worker’s event as not found', async () => {
    const [samStart] = await insert(WORKER.sam, DEMO.supervisor, [
      ['start', '2026-06-01T06:00:00.000Z', SITE.harbour],
    ]);
    const response = await correct(await signIn(DEMO.admin), {
      id: uuid(),
      workerId: WORKER.robin,
      kind: 'void',
      targetEventId: samStart,
      reason: 'Wrong person',
    });
    expect(response.status).toBe(404);
  });
});

describe('who may correct', () => {
  it('refuses workers, one’s own time, approved weeks until reopened, and invalid input', async () => {
    await insert(WORKER.robin, DEMO.employee, [
      ['start', '2026-06-01T06:00:00.000Z', SITE.harbour],
    ]);
    expect((await addStop(await signIn(DEMO.employee), '2026-06-01T14:00:00.000Z')).status).toBe(
      403,
    );
    const sam = await signIn(DEMO.supervisor);
    await insert(WORKER.sam, DEMO.supervisor, [
      ['start', '2026-06-01T06:00:00.000Z', SITE.harbour],
    ]);
    const own = await correct(sam, {
      id: uuid(),
      workerId: WORKER.sam,
      kind: 'add',
      type: 'stop',
      occurredAt: '2026-06-01T14:00:00.000Z',
      reason: 'My own stop',
    });
    expect(await json(own)).toMatchObject({ reason: 'self-correction' });

    const admin = await signIn(DEMO.admin);
    await addStop(admin, '2026-06-01T14:00:00.000Z');
    const row = await robinRow(admin);
    await call('/api/v1/timesheets/approve', {
      method: 'POST',
      body: { workerId: WORKER.robin, week: WEEK, revision: row?.revision },
      cookie: admin,
    });
    const extra = {
      id: uuid(),
      workerId: WORKER.robin,
      kind: 'add',
      type: 'start',
      occurredAt: '2026-06-03T06:00:00.000Z',
      worksiteId: SITE.harbour,
      reason: 'Missed start',
    };
    expect(await json(await correct(admin, extra))).toMatchObject({ reason: 'week-approved' });
    await call('/api/v1/timesheets/reopen', {
      method: 'POST',
      body: { workerId: WORKER.robin, week: WEEK, reason: 'Add Wednesday' },
      cookie: admin,
    });
    expect((await correct(admin, extra)).status).toBe(201);

    for (const body of [
      {
        id: uuid(),
        workerId: WORKER.robin,
        kind: 'add',
        type: 'stop',
        occurredAt: new Date(Date.now() + 3_600_000).toISOString(),
        reason: 'Future',
      },
      {
        id: uuid(),
        workerId: WORKER.robin,
        kind: 'add',
        type: 'start',
        occurredAt: '2026-06-04T06:00:00.000Z',
        reason: 'No site',
      },
      {
        id: uuid(),
        workerId: WORKER.robin,
        kind: 'add',
        type: 'stop',
        occurredAt: '2026-06-04T06:00:00.000Z',
        reason: 'no',
      },
      { id: uuid(), workerId: WORKER.robin, kind: 'edit', reason: 'Edits are not allowed' },
    ]) {
      expect((await correct(admin, body)).status).toBe(422);
    }
  });
});

describe('week entries for review', () => {
  it('lists effective entries with their origin, scoped like the week view', async () => {
    await insert(WORKER.robin, DEMO.employee, [
      ['start', '2026-06-01T06:00:00.000Z', SITE.harbour],
    ]);
    const admin = await signIn(DEMO.admin);
    await addStop(admin, '2026-06-01T14:00:00.000Z');
    const path = `/api/v1/timesheets/entries?workerId=${WORKER.robin}&week=${WEEK}`;
    const entries = await json<{ entries: { type: string; origin: string }[] }>(
      await call(path, { cookie: admin }),
    );
    expect(entries.entries.map((entry) => `${entry.type}:${entry.origin}`)).toEqual([
      'start:recorded',
      'stop:added',
    ]);
    expect((await call(path, { cookie: await signIn(DEMO.supervisor) })).status).toBe(200);
    expect((await call(path, { cookie: await signIn(DEMO.employee) })).status).toBe(403);

    await insert(WORKER.robin, DEMO.employee, [
      ['start', '2026-06-02T06:00:00.000Z', SITE.yard],
      ['stop', '2026-06-02T07:00:00.000Z', null],
    ]);
    expect((await call(path, { cookie: await signIn(DEMO.supervisor) })).status).toBe(404);
  });
});
