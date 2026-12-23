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
