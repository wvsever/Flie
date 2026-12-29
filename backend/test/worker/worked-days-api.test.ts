import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC35, ADR 0118 amendment: the days worked, for counting meal vouchers. Synthetic data only.
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const PATH = '/api/v1/payroll/worked-days?month=2026-06';

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

async function work(sessions: readonly [string, string][]): Promise<void> {
  let sequence = 0;
  const event = (type: string, at: string, site: string | null) =>
    env.DB.prepare(
      'INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    ).bind(crypto.randomUUID(), ROBIN, ++sequence, type, at, at, site, DEMO.admin);
  await env.DB.batch(
    sessions.flatMap(([from, to]) => [
      event('start', `${from}:00.000Z`, HARBOUR),
      event('stop', `${to}:00.000Z`, null),
    ]),
  );
}

async function approve(week: string): Promise<void> {
  const { timesheets } = await json<{ timesheets: { workerId: string; revision: string }[] }>(
    await call(`/api/v1/timesheets?week=${week}`, { cookie: admin }),
  );
  const revision = timesheets.find((row) => row.workerId === ROBIN)?.revision;
  const response = await call('/api/v1/timesheets/approve', {
    method: 'POST',
    cookie: admin,
    body: { workerId: ROBIN, week, revision },
  });
  expect([response.status, await response.text()]).toEqual([200, expect.any(String)]);
}

const read = async () =>
  json<{ days: { date: string; minutes: number; waiting: boolean }[]; people: unknown[] }>(
    await call(PATH, { cookie: admin }),
  );

describe('the days worked in a month', () => {
  it('counts a day once, on the local day it started, and marks days that wait for approval', async () => {
    await work([
      ['2026-05-29T06:00', '2026-05-29T14:00'],
      ['2026-06-01T06:00', '2026-06-01T10:00'],
      ['2026-06-01T11:00', '2026-06-01T14:30'],
      // Past midnight in Belgium: one day, the one it started.
      ['2026-06-02T18:00', '2026-06-03T02:00'],
      ['2026-06-09T06:00', '2026-06-09T14:00'],
    ]);
    await approve('2026-06-01');
    const { days, people } = await read();
    expect(days).toEqual([
      { workerId: ROBIN, date: '2026-06-01', minutes: 450, waiting: false },
      { workerId: ROBIN, date: '2026-06-02', minutes: 480, waiting: false },
      { workerId: ROBIN, date: '2026-06-09', minutes: 0, waiting: true },
    ]);
    expect(people).toEqual([expect.objectContaining({ workerId: ROBIN, employer: 'own' })]);
  });

  it('is for administrators, and needs a month', async () => {
    expect((await call(PATH)).status).toBe(401);
    for (const who of [DEMO.supervisor, DEMO.employee])
      expect((await call(PATH, { cookie: await signIn(who) })).status).toBe(403);
    for (const month of ['', '?month=2026-13', '?month=2026'])
      expect((await call(`/api/v1/payroll/worked-days${month}`, { cookie: admin })).status).toBe(
        422,
      );
  });
});
