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
