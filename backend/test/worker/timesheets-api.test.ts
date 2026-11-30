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
  kim: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03',
};

/** Test fixture: writes past events directly, bypassing the live recording window. */
async function insertEvents(
  workerId: string,
  userId: string,
  events: readonly [string, string, string | null][],
): Promise<void> {
  const last = await env.DB.prepare(
    'SELECT COALESCE(MAX(sequence), 0) AS n FROM time_events WHERE worker_id = ?',
  )
    .bind(workerId)
    .first<{ n: number }>();
  let sequence = last?.n ?? 0;
  for (const [type, at, site] of events) {
    sequence += 1;
    await env.DB.prepare(
      'INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    )
      .bind(crypto.randomUUID(), workerId, sequence, type, at, at, site, userId)
      .run();
  }
}

/** Robin: Monday 08:00–16:30 and an overnight shift Tuesday 22:00 to Wednesday 06:00, Brussels time, at Harbour Lane. */
async function robinsWeek(): Promise<void> {
  await insertEvents(WORKER.robin, DEMO.employee, [
    ['start', '2026-06-01T06:00:00.000Z', SITE.harbour],
    ['stop', '2026-06-01T14:30:00.000Z', null],
    ['start', '2026-06-02T20:00:00.000Z', SITE.harbour],
    ['stop', '2026-06-03T04:00:00.000Z', null],
  ]);
}

interface Row {
  workerId: string;
  state: string;
  revision: string;
  dailyMs: number[];
  totalMs: number;
  complete: boolean;
}

async function rows(cookie: string): Promise<Row[]> {
  return (
    await json<{ timesheets: Row[] }>(await call(`/api/v1/timesheets?week=${WEEK}`, { cookie }))
  ).timesheets;
}

const approve = (cookie: string, workerId: string, revision: string) =>
  call('/api/v1/timesheets/approve', {
    method: 'POST',
    body: { workerId, week: WEEK, revision },
    cookie,
  });

beforeEach(resetDatabase);

describe('weekly review', () => {
  it('shows a supervisor the crew of the sites they supervise, with overnight time on the start day', async () => {
    await robinsWeek();
    const list = await rows(await signIn(DEMO.supervisor));
    expect(list.map((row) => row.workerId).sort()).toEqual(
      [WORKER.kim, WORKER.robin, WORKER.sam].sort(),
    );
    const robin = list.find((row) => row.workerId === WORKER.robin);
    expect(robin?.dailyMs.map((ms) => ms / 3_600_000)).toEqual([8.5, 8, 0, 0, 0, 0, 0]);
    expect(robin).toMatchObject({ totalMs: 16.5 * 3_600_000, state: 'draft', complete: true });
  });

  it('refuses workers, anonymous visitors and a week that does not start on Monday', async () => {
    expect((await call(`/api/v1/timesheets?week=${WEEK}`)).status).toBe(401);
    expect(
      (await call(`/api/v1/timesheets?week=${WEEK}`, { cookie: await signIn(DEMO.employee) }))
        .status,
    ).toBe(403);
    expect(
      (await call('/api/v1/timesheets?week=2026-06-02', { cookie: await signIn(DEMO.admin) }))
        .status,
    ).toBe(422);
  });

  it('hides time at sites the supervisor does not supervise, and leaves that week to an administrator', async () => {
    await robinsWeek();
    await insertEvents(WORKER.robin, DEMO.employee, [
      ['start', '2026-06-04T06:00:00.000Z', SITE.yard],
      ['stop', '2026-06-04T10:00:00.000Z', null],
    ]);
    const sam = await signIn(DEMO.supervisor);
    const robin = (await rows(sam)).find((row) => row.workerId === WORKER.robin);
    expect(robin).toMatchObject({ totalMs: 16.5 * 3_600_000, complete: false });
    expect((await approve(sam, WORKER.robin, robin?.revision ?? '')).status).toBe(403);

    const admin = await signIn(DEMO.admin);
    const full = (await rows(admin)).find((row) => row.workerId === WORKER.robin);
    expect(full).toMatchObject({ totalMs: 20.5 * 3_600_000, complete: true });
    expect((await approve(admin, WORKER.robin, full?.revision ?? '')).status).toBe(200);
  });
});

describe('approval', () => {
  it('approves at the reviewed revision, once, and exports the snapshot as CSV', async () => {
    await robinsWeek();
    const sam = await signIn(DEMO.supervisor);
    const robin = (await rows(sam)).find((row) => row.workerId === WORKER.robin);
    const approved = await approve(sam, WORKER.robin, robin?.revision ?? '');
    expect(approved.status).toBe(200);
    const approval = await json<{ approvedAt: string }>(approved);
    expect(approval).toMatchObject({ state: 'approved', revision: robin?.revision });
    expect(await json(await approve(sam, WORKER.robin, robin?.revision ?? ''))).toMatchObject({
      reason: 'already-approved',
    });

    expect((await call(`/api/v1/timesheets/export?week=${WEEK}`, { cookie: sam })).status).toBe(
      403,
    );
    const csv = await call(`/api/v1/timesheets/export?week=${WEEK}`, {
      cookie: await signIn(DEMO.admin),
    });
    expect(csv.headers.get('content-type')).toBe('text/csv; charset=utf-8');
    expect(csv.headers.get('content-disposition')).toContain(`flie-timesheets-${WEEK}.csv`);
    const lines = (await csv.text()).trim().split('\r\n');
    expect(lines[0]).toContain('"worker_id","worker_name","week_start","time_zone","mon_minutes"');
    expect(lines[1]).toBe(
      `"${WORKER.robin}","Robin Worker (demo)","${WEEK}","Europe/Brussels","510","480","0","0","0","0","0","990","${robin?.revision ?? ''}","${approval.approvedAt}"`,
    );
  });

  it('refuses a stale revision after the records changed', async () => {
    await robinsWeek();
    const admin = await signIn(DEMO.admin);
    const before = (await rows(admin)).find((row) => row.workerId === WORKER.robin);
    await insertEvents(WORKER.robin, DEMO.employee, [
      ['start', '2026-06-05T06:00:00.000Z', SITE.harbour],
      ['stop', '2026-06-05T07:00:00.000Z', null],
    ]);
    expect(await json(await approve(admin, WORKER.robin, before?.revision ?? ''))).toMatchObject({
      reason: 'stale-revision',
    });
  });

  it('refuses a week with an open session or a site still pending', async () => {
    const admin = await signIn(DEMO.admin);
    await insertEvents(WORKER.kim, DEMO.admin, [
      ['start', '2026-06-01T06:00:00.000Z', null],
      ['stop', '2026-06-01T08:00:00.000Z', null],
    ]);
    const kim = (await rows(admin)).find((row) => row.workerId === WORKER.kim);
    expect(await json(await approve(admin, WORKER.kim, kim?.revision ?? ''))).toMatchObject({
      reason: 'site-pending',
    });
    await insertEvents(WORKER.robin, DEMO.employee, [
      ['start', '2026-06-01T06:00:00.000Z', SITE.harbour],
    ]);
    const robin = (await rows(admin)).find((row) => row.workerId === WORKER.robin);
    expect(await json(await approve(admin, WORKER.robin, robin?.revision ?? ''))).toMatchObject({
      reason: 'open-session',
    });
  });

  it('never lets anyone approve their own time', async () => {
    await insertEvents(WORKER.sam, DEMO.supervisor, [
      ['start', '2026-06-01T06:00:00.000Z', SITE.harbour],
      ['stop', '2026-06-01T14:00:00.000Z', null],
    ]);
    const sam = await signIn(DEMO.supervisor);
    const own = (await rows(sam)).find((row) => row.workerId === WORKER.sam);
    expect(await json(await approve(sam, WORKER.sam, own?.revision ?? ''))).toMatchObject({
      reason: 'self-approval',
    });
  });

  it('answers 404 to a supervisor approving a worker they cannot see', async () => {
    await insertEvents(WORKER.kim, DEMO.admin, [
      ['start', '2026-06-01T06:00:00.000Z', SITE.yard],
      ['stop', '2026-06-01T08:00:00.000Z', null],
    ]);
    const response = await approve(await signIn(DEMO.supervisor), WORKER.kim, '2.0');
    expect(response.status).toBe(404);
  });

  it('keeps the export reproducible: later records do not change an approved week', async () => {
    await robinsWeek();
    const admin = await signIn(DEMO.admin);
    const robin = (await rows(admin)).find((row) => row.workerId === WORKER.robin);
    await approve(admin, WORKER.robin, robin?.revision ?? '');
    const first = await (
      await call(`/api/v1/timesheets/export?week=${WEEK}`, { cookie: admin })
    ).text();
    await insertEvents(WORKER.robin, DEMO.employee, [
      ['start', '2026-06-06T06:00:00.000Z', SITE.harbour],
      ['stop', '2026-06-06T09:00:00.000Z', null],
    ]);
    const second = await (
      await call(`/api/v1/timesheets/export?week=${WEEK}`, { cookie: admin })
    ).text();
    expect(second).toBe(first);
  });

  it('keeps an approved week in the export after its site and project are archived and the engagement ends (I2)', async () => {
    await robinsWeek();
    const admin = await signIn(DEMO.admin);
    const robin = (await rows(admin)).find((row) => row.workerId === WORKER.robin);
    await approve(admin, WORKER.robin, robin?.revision ?? '');
    const before = await (
      await call(`/api/v1/timesheets/export?week=${WEEK}`, { cookie: admin })
    ).text();
    await call(`/api/v1/worksites/${SITE.harbour}`, {
      method: 'PATCH',
      body: { state: 'archived', version: 1 },
      cookie: admin,
    });
    await call('/api/v1/projects/7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01', {
      method: 'PATCH',
      body: { state: 'archived', version: 1 },
      cookie: admin,
    });
    await call('/api/v1/engagements/6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02/end', {
      method: 'POST',
      body: { endsOn: '2026-06-30', version: 1 },
      cookie: admin,
    });
    const after = await (
      await call(`/api/v1/timesheets/export?week=${WEEK}`, { cookie: admin })
    ).text();
    expect(after).toBe(before);
    expect(after).toContain('"Robin Worker (demo)"');
  });

  it('reopens an approved week with a reason, removing it from the export', async () => {
    await robinsWeek();
    const admin = await signIn(DEMO.admin);
    const robin = (await rows(admin)).find((row) => row.workerId === WORKER.robin);
    await approve(admin, WORKER.robin, robin?.revision ?? '');
    const noReason = await call('/api/v1/timesheets/reopen', {
      method: 'POST',
      body: { workerId: WORKER.robin, week: WEEK },
      cookie: admin,
    });
    expect(noReason.status).toBe(422);
    const reopened = await call('/api/v1/timesheets/reopen', {
      method: 'POST',
      body: { workerId: WORKER.robin, week: WEEK, reason: 'Missing Friday morning' },
      cookie: admin,
    });
    expect(await json(reopened)).toMatchObject({ state: 'draft' });
    expect(
      (await (await call(`/api/v1/timesheets/export?week=${WEEK}`, { cookie: admin })).text())
        .trim()
        .split('\r\n'),
    ).toHaveLength(1);
    const audit = await env.DB.prepare(
      "SELECT action FROM audit_events WHERE resource_type = 'timesheet' ORDER BY occurred_at",
    ).all<{ action: string }>();
    expect(audit.results.map((row) => row.action)).toEqual([
      'timesheet.approved',
      'timesheet.reopened: Missing Friday morning',
    ]);
  });

  it('neutralises spreadsheet formulas in exported names', async () => {
    await env.DB.prepare(
      'UPDATE workers SET display_name = \'=HYPERLINK("http://evil.example.invalid")\' WHERE id = ?',
    )
      .bind(WORKER.robin)
      .run();
    await robinsWeek();
    const admin = await signIn(DEMO.admin);
    const robin = (await rows(admin)).find((row) => row.workerId === WORKER.robin);
    await approve(admin, WORKER.robin, robin?.revision ?? '');
    const csv = await (
      await call(`/api/v1/timesheets/export?week=${WEEK}`, { cookie: admin })
    ).text();
    expect(csv).toContain(`"'=HYPERLINK(""http://evil.example.invalid"")"`);
  });
});

describe('submitting a week', () => {
  it('lets the worker submit their own week, which the reviewer then sees as submitted', async () => {
    await robinsWeek();
    const robin = await signIn(DEMO.employee);
    const submitted = await call('/api/v1/me/timesheets/submit', {
      method: 'POST',
      body: { week: WEEK },
      cookie: robin,
    });
    expect(await json(submitted)).toMatchObject({ state: 'submitted', workerId: WORKER.robin });
    const row = (await rows(await signIn(DEMO.supervisor))).find(
      (candidate) => candidate.workerId === WORKER.robin,
    );
    expect(row?.state).toBe('submitted');
  });

  it('refuses to submit an empty week', async () => {
    const response = await call('/api/v1/me/timesheets/submit', {
      method: 'POST',
      body: { week: WEEK },
      cookie: await signIn(DEMO.employee),
    });
    expect(await json(response)).toMatchObject({ reason: 'nothing-to-approve' });
  });
});

describe('approval history', () => {
  interface Approval {
    id: string;
    sequence: number;
    totalMs: number;
    approvedByName: string | null;
    reopenedByName: string | null;
    reopenReason: string | null;
  }
  const history = async (cookie: string, workerId = WORKER.robin): Promise<Response> =>
    call(`/api/v1/timesheets/approvals?workerId=${workerId}&week=${WEEK}`, { cookie });
  const reopen = (cookie: string, reason: string) =>
    call('/api/v1/timesheets/reopen', {
      method: 'POST',
      body: { workerId: WORKER.robin, week: WEEK, reason },
      cookie,
    });
  const exported = async (cookie: string, approval?: string): Promise<string> =>
    (
      await call(
        `/api/v1/timesheets/export?week=${WEEK}${approval === undefined ? '' : `&approval=${approval}`}`,
        { cookie },
      )
    ).text();
  const robinRow = async (cookie: string) =>
    (await rows(cookie)).find((row) => row.workerId === WORKER.robin);

  it('keeps every approval unchanged through reopening and reapproving, and exports any of them', async () => {
    await robinsWeek();
    const admin = await signIn(DEMO.admin);
    expect(
      (await approve(admin, WORKER.robin, (await robinRow(admin))?.revision ?? '')).status,
    ).toBe(200);
    const firstSnapshot = await env.DB.prepare(
      'SELECT snapshot FROM timesheet_approvals WHERE worker_id = ? AND sequence = 1',
    )
      .bind(WORKER.robin)
      .first<{ snapshot: string }>();

    expect((await reopen(admin, 'Friday morning missing')).status).toBe(200);
    await insertEvents(WORKER.robin, DEMO.employee, [
      ['start', '2026-06-05T06:00:00.000Z', SITE.harbour],
      ['stop', '2026-06-05T10:00:00.000Z', null],
    ]);
    expect(
      (await approve(admin, WORKER.robin, (await robinRow(admin))?.revision ?? '')).status,
    ).toBe(200);
    // A repeated approval is refused and records nothing.
    const replay = await approve(admin, WORKER.robin, (await robinRow(admin))?.revision ?? '');
    expect(replay.status).toBe(409);
    expect((await reopen(admin, 'Check the site of Friday')).status).toBe(200);
    expect(
      (await approve(admin, WORKER.robin, (await robinRow(admin))?.revision ?? '')).status,
    ).toBe(200);

    const approvals = (await json<{ approvals: Approval[] }>(await history(admin))).approvals;
    expect(approvals.map((a) => [a.sequence, a.totalMs / 3_600_000, a.reopenReason])).toEqual([
      [1, 16.5, 'Friday morning missing'],
      [2, 20.5, 'Check the site of Friday'],
      [3, 20.5, null],
    ]);
    expect(approvals[0]).toMatchObject({
      approvedByName: 'Alex Admin (demo)',
      reopenedByName: 'Alex Admin (demo)',
    });

    const afterwards = await env.DB.prepare(
      'SELECT snapshot FROM timesheet_approvals WHERE worker_id = ? AND sequence = 1',
    )
      .bind(WORKER.robin)
      .first<{ snapshot: string }>();
    expect(afterwards?.snapshot).toBe(firstSnapshot?.snapshot);

    // The default export is the latest approval; a named one exports that approval's figures.
    const latest = await exported(admin);
    expect(latest).toContain('"1230"');
    const first = await exported(admin, approvals[0]?.id);
    expect(first).toContain('"990"');
    expect(first).not.toContain('"1230"');
    const unknown = await call(
      `/api/v1/timesheets/export?week=2026-06-08&approval=${approvals[0]?.id ?? ''}`,
      {
        cookie: admin,
      },
    );
    expect(unknown.status).toBe(404);
  });

  it('shows the history to the supervisor of the site, and to nobody else', async () => {
    await robinsWeek();
    const admin = await signIn(DEMO.admin);
    await approve(admin, WORKER.robin, (await robinRow(admin))?.revision ?? '');
    const sam = await signIn(DEMO.supervisor);
    expect((await history(sam)).status).toBe(200);
    // Kim has no time this week, so the supervisor cannot see a history for that worker.
    expect((await history(sam, WORKER.kim)).status).toBe(404);
    expect((await history(await signIn(DEMO.employee))).status).toBe(403);
    expect((await history('')).status).toBe(401);
  });
});
