import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC53, ADR 0199: a person says that an approved week was given to payroll. Synthetic data only.
const SAM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const WEEK = '2026-06-01';
const NEXT = '2026-06-08';
const PATH = '/api/v1/payroll/given';

interface Given {
  since: string | null;
  weeks: {
    workerId: string;
    weekStart: string;
    approvedAt: string | null;
    givenAt: string | null;
    givenBefore: string | null;
  }[];
}

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  let sequence = 0;
  const event = (workerId: string, type: string, at: string) =>
    env.DB.prepare(
      'INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    ).bind(
      crypto.randomUUID(),
      workerId,
      ++sequence,
      type,
      at,
      at,
      type === 'start' ? HARBOUR : null,
      DEMO.admin,
    );
  await env.DB.batch(
    [SAM, ROBIN].flatMap((worker) =>
      ['2026-06-01', '2026-06-08'].flatMap((day) => [
        event(worker, 'start', `${day}T06:00:00.000Z`),
        event(worker, 'stop', `${day}T14:00:00.000Z`),
      ]),
    ),
  );
});

async function approve(workerId: string, week = WEEK): Promise<string> {
  const { timesheets } = await json<{ timesheets: { workerId: string; revision: string }[] }>(
    await call(`/api/v1/timesheets?week=${week}`, { cookie: admin }),
  );
  const revision = timesheets.find((row) => row.workerId === workerId)?.revision;
  const response = await call('/api/v1/timesheets/approve', {
    method: 'POST',
    cookie: admin,
    body: { workerId, week, revision },
  });
  expect(response.status).toBe(200);
  const row = await env.DB.prepare(
    'SELECT approved_at FROM timesheets WHERE worker_id = ? AND week_start = ?',
  )
    .bind(workerId, week)
    .first<{ approved_at: string }>();
  return row?.approved_at ?? '';
}
const reopen = (workerId: string) =>
  call('/api/v1/timesheets/reopen', {
    method: 'POST',
    cookie: admin,
    body: { workerId, week: WEEK, reason: 'Break forgotten (demo)' },
  });
const read = async (query = `week=${WEEK}`): Promise<Given> =>
  json<Given>(await call(`${PATH}?${query}`, { cookie: admin }));
const mark = (approvals: unknown, given: unknown = true, cookie = admin) =>
  call(PATH, { method: 'POST', cookie, body: { given, approvals } });
const audits = async () =>
  (
    await env.DB.prepare(
      "SELECT action, resource_id, metadata FROM audit_events WHERE resource_type = 'payroll-week' ORDER BY rowid",
    ).all<{ action: string; resource_id: string; metadata: string }>()
  ).results.map((row) => [row.action, row.resource_id, JSON.parse(row.metadata) as unknown]);

describe('weeks given to payroll', () => {
  it('marks several weeks once, keeps the first date and takes the mark away', async () => {
    const approvals = [
      { workerId: SAM, weekStart: NEXT, approvedAt: await approve(SAM, NEXT) },
      { workerId: SAM, weekStart: WEEK, approvedAt: await approve(SAM) },
      { workerId: ROBIN, weekStart: WEEK, approvedAt: await approve(ROBIN) },
    ];
    expect(await read()).toMatchObject({
      since: null,
      weeks: [
        { workerId: SAM, givenAt: null },
        { workerId: ROBIN, givenAt: null },
      ],
    });
    const first = await mark(approvals);
    expect([first.status, await json(first)]).toEqual([200, { given: true, count: 3 }]);
    const { since, weeks } = await read();
    expect(since).toBe(WEEK);
    expect(weeks.every((week) => week.givenAt !== null && week.givenBefore === null)).toBe(true);
    // The same again changes nothing: the date stays and no second event is written.
    expect((await mark(approvals)).status).toBe(200);
    expect((await read()).weeks).toEqual(weeks);
    expect(await audits()).toEqual([
      ['payroll-week.given', WEEK, { weeks: [WEEK, NEXT], approvals: 3 }],
    ]);
    // One worker's weeks, for the page of somebody who leaves.
    expect((await read(`worker=${SAM}&from=${WEEK}&to=${NEXT}`)).weeks).toMatchObject([
      { workerId: SAM, weekStart: WEEK },
      { workerId: SAM, weekStart: NEXT },
    ]);
    expect((await mark(approvals.slice(0, 1), false)).status).toBe(200);
    expect((await read(`week=${NEXT}`)).weeks).toMatchObject([{ givenAt: null }]);
    expect((await audits()).at(-1)).toEqual([
      'payroll-week.not-given',
      NEXT,
      { weeks: [NEXT], approvals: 1 },
    ]);
  });

  it('starts without a mark after a correction, and refuses all when one approval changed', async () => {
    const sam = { workerId: SAM, weekStart: WEEK, approvedAt: await approve(SAM) };
    const robin = { workerId: ROBIN, weekStart: WEEK, approvedAt: await approve(ROBIN) };
    expect((await mark([sam])).status).toBe(200);
    expect((await reopen(SAM)).status).toBe(200);
    const [reopened] = (await read()).weeks;
    expect(reopened).toMatchObject({ approvedAt: null, givenAt: null });
    expect(reopened?.givenBefore).not.toBeNull();
    const stale = await mark([sam, robin]);
    expect([stale.status, (await json(stale))['reason']]).toEqual([409, 'week-changed']);
    expect((await read()).weeks.map((week) => week.givenAt)).toEqual([null, null]);
    const again = { ...sam, approvedAt: await approve(SAM) };
    expect((await read()).weeks[0]).toMatchObject({
      approvedAt: again.approvedAt,
      givenAt: null,
      givenBefore: reopened?.givenBefore,
    });
    expect((await mark([again, robin])).status).toBe(200);
  });

  it('lists what changed after the mark, until payroll knows it', async () => {
    const approvals = [
      { workerId: SAM, weekStart: NEXT, approvedAt: await approve(SAM, NEXT) },
      { workerId: SAM, weekStart: WEEK, approvedAt: await approve(SAM) },
      { workerId: ROBIN, weekStart: WEEK, approvedAt: await approve(ROBIN) },
    ];
    const changes = async () =>
      json<{ at: string; weeks: { workerId: string; weekStart: string; kinds: string[] }[] }>(
        await call(`${PATH}/changes`, { cookie: admin }),
      );
    const lines = async () =>
      (await changes()).weeks.map((one) => [one.workerId, one.weekStart, one.kinds]);
    const add = async (path: string, body: object) => {
      const response = await call(`/api/v1/payroll/${path}`, {
        method: 'POST',
        cookie: admin,
        body: { id: crypto.randomUUID(), ...body },
      });
      expect(response.status).toBe(201);
    };
    const travel = (workerId: string, date: string) =>
      add('travel-days', { workerId, date, role: 'own', kilometres: 20 });
    const category = (startsOn: string) =>
      add('wage-categories', { workerId: SAM, category: 'I', crewLeader: false, startsOn });
    // Before the mark, and in a week that is not marked: neither is a later change.
    await travel(SAM, '2026-06-02');
    // The mark as of a minute ago, so what follows is later whatever the clock's step.
    expect((await mark(approvals)).status).toBe(200);
    await env.DB.prepare(
      "UPDATE timesheet_approvals SET payroll_given_at = strftime('%Y-%m-%dT%H:%M:%fZ', payroll_given_at, '-1 minute')",
    ).run();
    await env.DB.prepare(
      "UPDATE audit_events SET occurred_at = strftime('%Y-%m-%dT%H:%M:%fZ', occurred_at, '-2 minutes') WHERE action = 'travel-day.add'",
    ).run();
    expect(await lines()).toEqual([]);
    await travel(ROBIN, '2026-06-15');
    expect(await lines()).toEqual([]);
    await travel(ROBIN, '2026-06-07');
    // Two dated values: the first counted until the day before the second week.
    await category(NEXT);
    await category('2026-05-01');
    expect(await lines()).toEqual([
      [SAM, NEXT, ['wage-category']],
      [SAM, WEEK, ['wage-category']],
      [ROBIN, WEEK, ['travel-day']],
    ]);
    const leave = async (action: string) =>
      env.DB.prepare(
        "INSERT INTO absence_request_changes (id, request_id, action, actor_user_id, version_after, occurred_at) VALUES (?, 'r1', ?, ?, 1, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))",
      )
        .bind(crypto.randomUUID(), action, DEMO.admin)
        .run();
    await env.DB.prepare(
      "INSERT INTO absence_requests (id, worker_id, category, first_date, last_date, minutes, state, requested_by, created_at, updated_at) VALUES ('r1', ?, 'holiday', '2026-06-05', '2026-06-05', 480, 'approved', ?, '2026-06-01T08:00:00Z', '2026-06-01T08:00:00Z')",
    )
      .bind(ROBIN, DEMO.admin)
      .run();
    // Asked for, or cancelled before a decision, was never in a file.
    await leave('request');
    await leave('cancel');
    expect((await lines()).at(-1)).toEqual([ROBIN, WEEK, ['travel-day']]);
    await leave('approve');
    expect((await lines()).at(-1)).toEqual([ROBIN, WEEK, ['leave', 'travel-day']]);

    const { at } = await changes();
    const told = (value: unknown, list: unknown = approvals) =>
      call(PATH, {
        method: 'POST',
        cookie: admin,
        body: { given: true, told: value, approvals: list },
      });
    for (const value of ['soon', 5, new Date(Date.now() + 3_600_000).toISOString()])
      expect((await told(value)).status).toBe(422);
    expect((await told(at, approvals.slice(0, 2))).status).toBe(200);
    expect(await lines()).toEqual([[ROBIN, WEEK, ['leave', 'travel-day']]]);
    expect((await read()).weeks[0]).toMatchObject({ workerId: SAM, givenAt: at });
    // An older moment never moves a mark back, and without `told` a mark keeps its date.
    expect((await told('2026-06-10T08:00:00.000Z', approvals.slice(0, 2))).status).toBe(200);
    expect((await mark(approvals)).status).toBe(200);
    expect((await read()).weeks[0]).toMatchObject({ workerId: SAM, givenAt: at });
    expect((await lines()).length).toBe(1);
    expect((await reopen(ROBIN)).status).toBe(200);
    expect(await lines()).toEqual([]);
    for (const role of [DEMO.supervisor, DEMO.employee])
      expect((await call(`${PATH}/changes`, { cookie: await signIn(role) })).status).toBe(403);
  });

  it('is for administrators, and checks what it is sent', async () => {
    const sam = { workerId: SAM, weekStart: WEEK, approvedAt: await approve(SAM) };
    for (const role of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(role);
      expect((await call(`${PATH}?week=${WEEK}`, { cookie })).status).toBe(403);
      expect((await mark([sam], true, cookie)).status).toBe(403);
    }
    expect((await call(`${PATH}?week=${WEEK}`)).status).toBe(401);
    for (const query of ['', 'week=2026-06-02', 'worker=x', `worker=${SAM}&from=${WEEK}`])
      expect((await call(`${PATH}?${query}`, { cookie: admin })).status).toBe(422);
    for (const approvals of [
      [],
      'x',
      [sam, sam],
      [{ ...sam, workerId: 'x' }],
      [{ ...sam, weekStart: '2026-06-02' }],
      [{ ...sam, approvedAt: 'yesterday' }],
    ])
      expect((await mark(approvals)).status).toBe(422);
    expect((await mark([sam], 'yes')).status).toBe(422);
    expect(await audits()).toEqual([]);
  });

  it('is in the data export of the worker', async () => {
    await mark([{ workerId: SAM, weekStart: WEEK, approvedAt: await approve(SAM) }]);
    const [row] = (await read()).weeks;
    const exported = await call(`/api/v1/privacy/export?workerId=${SAM}`, { cookie: admin });
    expect(exported.status).toBe(200);
    expect(await exported.text()).toMatch(
      new RegExp(`"givenToPayrollAt": ?"${row?.givenAt ?? 'none'}"`),
    );
  });
});
