import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC35, ADR 0077 amendment: how a worker travelled on a day and how far, recorded by
// administrators. No address, route or amount.
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const PATH = '/api/v1/payroll/travel-days';

interface Day {
  id: string;
  workerId: string;
  date: string;
  role: string;
  kilometres: number;
}

const day = (overrides: Partial<Day> = {}): Day => ({
  id: crypto.randomUUID(),
  workerId: ROBIN,
  date: '2025-06-10',
  role: 'own',
  kilometres: 42.5,
  ...overrides,
});

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const post = (body: unknown, cookie = admin) => call(PATH, { method: 'POST', cookie, body });
const list = async (month: string) =>
  (await json<{ days: Day[] }>(await call(`${PATH}?month=${month}`, { cookie: admin }))).days;

describe('daily travel', () => {
  it('records a mixed trip, lists one month and audits without the role or distance', async () => {
    const train = day({ role: 'train', kilometres: 80 });
    const own = day();
    const next = day({ date: '2025-07-01' });
    for (const value of [train, own, next]) expect((await post(value)).status).toBe(201);
    expect(await list('2025-06')).toEqual([own, train]);
    expect(await list('2025-07')).toEqual([next]);

    expect((await post(own)).status).toBe(200);
    const reused = await post({ ...own, kilometres: 43 });
    expect(reused.status).toBe(409);
    expect(await json(reused)).toMatchObject({ reason: 'mutation-reused' });
    const taken = await post(day({ kilometres: 10 }));
    expect(taken.status).toBe(409);
    expect(await json(taken)).toMatchObject({ reason: 'role-taken' });

    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE resource_type = 'travel-day'",
    ).all<{ metadata: string }>();
    expect(audit.results.map((r) => Object.keys(JSON.parse(r.metadata) as object))).toEqual([
      ['workerId', 'date'],
      ['workerId', 'date'],
      ['workerId', 'date'],
    ]);
  });

  it('refuses an unknown worker, role, distance or month, and a day to come', async () => {
    const problem = async (body: unknown): Promise<unknown[]> => {
      const response = await post(body);
      expect(response.status).toBe(422);
      const { field, reason } = await json<{ field: string; reason: string }>(response);
      return [field, reason];
    };
    expect(await problem(day({ workerId: crypto.randomUUID() }))).toEqual(['workerId', 'unknown']);
    expect(await problem(day({ role: 'boat' }))).toEqual(['role', 'unknown']);
    for (const kilometres of [0, -1, 12.34, 2000.1])
      expect(await problem(day({ kilometres }))).toEqual(['kilometres', 'range']);
    expect(await problem(day({ date: '2025-02-30' }))).toEqual(['date', 'date']);
    expect(await problem(day({ date: '2099-01-01' }))).toEqual(['date', 'future']);
    for (const query of ['', '?month=2025-13'])
      expect((await call(`${PATH}${query}`, { cookie: admin })).status).toBe(422);
  });

  it('adds up a year only once the company switched it on, from the tenths stored', async () => {
    const YEAR = '/api/v1/payroll/travel-year';
    const read = async (year = '2026') =>
      json(await call(`${YEAR}?year=${year}`, { cookie: admin }));
    // Written straight to the table: the route refuses a day still to come.
    const put = (date: string, role: string, tenths: number, worker = ROBIN) =>
      env.DB.prepare(
        `INSERT INTO travel_days (id, worker_id, travel_date, role, kilometre_tenths, created_at)
         VALUES (?, ?, ?, ?, ?, '2026-12-31T00:00:00Z')`,
      )
        .bind(crypto.randomUUID(), worker, date, role, tenths)
        .run();
    await put('2026-01-01', 'own', 60);
    await put('2026-01-01', 'train', 40); // together 10 km: counts
    await put('2026-01-02', 'own', 99); // 9.9 km: does not
    await put('2026-01-03', 'driver-staff', 42); // driving staff counts from the first kilometre
    await put('2026-01-03', 'own', 10); // the day stays under 10 km: only the driving counts
    await put('2026-01-04', 'bicycle', 300); // never
    await put('2026-12-31', 'passenger', 1001);
    await put('2025-12-31', 'own', 500);
    await put('2027-01-01', 'own', 500);
    const off = { year: 2026, thresholdKilometres: 28500, enabled: false, workers: [] };
    expect(await read()).toEqual(off);

    const choices = await json(await call('/api/v1/company-choices', { cookie: admin }));
    const saved = await call('/api/v1/company-choices', {
      method: 'PUT',
      cookie: admin,
      body: { ...choices, mobilityCount: true },
    });
    expect(saved.status).toBe(200);
    expect(await read()).toEqual({
      ...off,
      enabled: true,
      workers: [{ workerId: ROBIN, kilometres: 114.3 }],
    });

    for (const query of ['', '?year=2025', '?year=26', '?year=2026x'])
      expect((await call(`${YEAR}${query}`, { cookie: admin })).status).toBe(422);
    for (const who of [DEMO.supervisor, DEMO.employee])
      expect((await call(`${YEAR}?year=2026`, { cookie: await signIn(who) })).status).toBe(403);
    expect((await call(`${YEAR}?year=2026`)).status).toBe(401);
  });

  it('refuses supervisors, workers and visitors on every route, and removes once', async () => {
    const stored = day();
    await post(stored);
    const path = `${PATH}/${stored.id}`;
    for (const who of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(who);
      expect((await call(`${PATH}?month=2025-06`, { cookie })).status).toBe(403);
      expect((await post(day({ role: 'train' }), cookie)).status).toBe(403);
      expect((await call(path, { method: 'DELETE', cookie })).status).toBe(403);
    }
    expect((await call(`${PATH}?month=2025-06`)).status).toBe(401);
    expect(await list('2025-06')).toEqual([stored]);
    expect((await call(path, { method: 'DELETE', cookie: admin })).status).toBe(200);
    expect((await call(path, { method: 'DELETE', cookie: admin })).status).toBe(404);
    expect(await list('2025-06')).toEqual([]);
  });
});
