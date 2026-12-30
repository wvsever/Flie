import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { recoveryYearStart } from '../../src/application/hours-statement';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';

// BC125, ADR 0244: the figures behind a statement of hours; synthetic data.
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const HOUR = 3_600_000;
const PERIOD = 'from=2026-05-04&to=2026-05-31';

interface Answer {
  enabled: boolean;
  statement: {
    workerId: string;
    workerName: string;
    yearFrom: string;
    employments: { startsOn: string; endsOn: string | null; partTime: boolean }[];
    approved: { monday: string; dailyMs: number[] }[];
    waiting: string[];
    off: { date: string; kind: string; startsAt: string | null; endsAt: string | null }[];
    normalWeeks: { weeklyMinutes: number }[];
    workRules: unknown[];
  } | null;
}
let admin = '';

async function choose(change: Record<string, unknown>): Promise<void> {
  const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
  const saved = await call('/api/v1/company-choices', {
    method: 'PUT',
    cookie: admin,
    body: { ...current, ...change },
  });
  expect(saved.status).toBe(200);
}
/** Test fixtures: written directly, past the live recording window. */
async function approve(workerId: string, monday: string, hours: number[]): Promise<void> {
  await env.DB.prepare(
    `INSERT INTO timesheets (worker_id, week_start, state, revision, approved_by, approved_at, snapshot, version, updated_at)
     VALUES (?, ?, 'approved', '1.0.0', ?, '2026-06-01T08:00:00.000Z', ?, 1, '2026-06-01T08:00:00.000Z')`,
  )
    .bind(
      workerId,
      monday,
      DEMO.admin,
      JSON.stringify({ dailyMs: hours.map((one) => one * HOUR), workerName: 'Demo' }),
    )
    .run();
}
async function start(workerId: string, at: string): Promise<void> {
  await env.DB.prepare(
    `INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by)
     VALUES (?1, ?2, (SELECT COALESCE(MAX(sequence), 0) + 1 FROM time_events WHERE worker_id = ?2), 'start', ?3, ?3, ?4, ?5)`,
  )
    .bind(crypto.randomUUID(), workerId, at, HARBOUR, DEMO.admin)
    .run();
}
const office = (workerId: string, period = PERIOD): Promise<Response> =>
  call(`/api/v1/payroll/hours-statement?workerId=${workerId}&${period}`, { cookie: admin });
const own = async (cookie: string, period = PERIOD): Promise<Answer> => {
  const response = await call(`/api/v1/me/hours-statement?${period}`, { cookie });
  expect(response.status).toBe(200);
  return json<Answer>(response);
};

beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  // The seed's engagements begin when the demo does; these weeks lie before.
  await env.DB.prepare("UPDATE engagements SET starts_on = '2020-01-01'").run();
});

describe('statement of hours', () => {
  it('counts the recovery year from 1 April, or 1 July', () => {
    expect(recoveryYearStart('2026-03-31', false)).toBe('2025-04-01');
    expect(recoveryYearStart('2026-04-01', false)).toBe('2026-04-01');
    expect(recoveryYearStart('2026-06-30', true)).toBe('2025-07-01');
  });

  it('reads nothing while the choice is off', async () => {
    const answer = { enabled: false, statement: null };
    expect(await json(await office(ROBIN))).toEqual(answer);
    expect(await own(await signIn(DEMO.employee))).toEqual(answer);
  });

  it('gives the office one worker’s approved weeks, waiting weeks and days off', async () => {
    await choose({ hoursStatement: true });
    await approve(ROBIN, '2026-05-04', [9, 9, 9, 9, 8, 0, 0]);
    await approve(KIM, '2026-05-04', [1, 0, 0, 0, 0, 0, 0]);
    await start(ROBIN, '2026-05-04T06:00:00.000Z');
    await start(ROBIN, '2026-05-12T06:00:00.000Z');
    // A Sunday evening in UTC that is already Monday in Belgium.
    await start(ROBIN, '2026-05-24T22:30:00.000Z');
    const plan = async (date: string, extra: Record<string, unknown>): Promise<void> => {
      const response = await call('/api/v1/plan/absences', {
        method: 'POST',
        cookie: admin,
        body: {
          id: crypto.randomUUID(),
          workerId: ROBIN,
          date,
          startsAt: '08:00',
          endsAt: '16:00',
          reason: 'Private note (demo)',
          ...extra,
        },
      });
      expect(response.status, await response.clone().text()).toBe(201);
    };
    await plan('2026-05-19', { catchUpRest: true });
    await plan('2026-05-20', {});
    const response = await office(ROBIN);
    expect(response.status).toBe(200);
    const text = await response.clone().text();
    const { enabled, statement } = await json<Answer>(response);
    expect(enabled).toBe(true);
    expect(statement).toMatchObject({
      workerId: ROBIN,
      yearFrom: '2026-04-01',
      employments: [{ startsOn: '2020-01-01', partTime: false }],
      approved: [
        { monday: '2026-05-04', dailyMs: [9, 9, 9, 9, 8, 0, 0].map((hours) => hours * HOUR) },
      ],
      waiting: ['2026-05-11', '2026-05-25'],
    });
    expect(
      statement?.off.filter(({ date }) => date >= '2026-05-18' && date <= '2026-05-21'),
    ).toEqual([
      { date: '2026-05-19', kind: 'rest', startsAt: '08:00', endsAt: '16:00' },
      { date: '2026-05-20', kind: 'other', startsAt: '08:00', endsAt: '16:00' },
    ]);
    expect(text).not.toContain('Private note');
  });

  it('refuses a period that is wrong, too long or in two recovery years', async () => {
    await choose({ hoursStatement: true });
    for (const [period, reason] of [
      ['from=x&to=2026-05-31', 'date'],
      ['from=2026-05-31&to=2026-05-01', 'date'],
      ['from=2026-05-01&to=2026-06-05', 'too-long'],
      ['from=2026-03-20&to=2026-04-10', 'other-year'],
    ] as const) {
      const response = await office(ROBIN, period);
      expect(response.status, period).toBe(422);
      expect(await response.text()).toContain(reason);
    }
    expect((await office('nobody')).status).toBe(422);
    expect((await office(crypto.randomUUID())).status).toBe(404);
  });

  it('gives a worker only their own, and no other role the office’s', async () => {
    await choose({ hoursStatement: true });
    await approve(ROBIN, '2026-05-04', [8, 0, 0, 0, 0, 0, 0]);
    await approve(KIM, '2026-05-04', [1, 0, 0, 0, 0, 0, 0]);
    const robin = await signIn(DEMO.employee);
    // Naming somebody else changes nothing.
    const { statement } = await own(robin, `${PERIOD}&workerId=${KIM}`);
    expect(statement?.workerId).toBe(ROBIN);
    expect(statement?.approved[0]?.dailyMs[0]).toBe(8 * HOUR);
    expect(await own(robin, '')).toEqual({ enabled: true, statement: null });
    for (const cookie of [robin, await signIn(DEMO.supervisor)])
      expect(
        (await call(`/api/v1/payroll/hours-statement?workerId=${KIM}&${PERIOD}`, { cookie }))
          .status,
      ).toBe(403);
    expect((await call(`/api/v1/me/hours-statement?${PERIOD}`)).status).toBe(401);
    expect((await call(`/api/v1/payroll/hours-statement?${PERIOD}`)).status).toBe(401);
  });
});
