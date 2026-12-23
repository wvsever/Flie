import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC35, ADR 0077: a worker's wage category from a date, recorded by administrators and repeated in
// the payroll week. No wage is stored.
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const PATH = '/api/v1/payroll/wage-categories';

interface Value {
  id: string;
  workerId: string;
  category: string | null;
  crewLeader: boolean;
  startsOn: string;
}

const value = (overrides: Partial<Value> = {}): Value => ({
  id: crypto.randomUUID(),
  workerId: ROBIN,
  category: 'II',
  crewLeader: false,
  startsOn: '2026-01-05',
  ...overrides,
});

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const post = (body: unknown, cookie = admin) => call(PATH, { method: 'POST', cookie, body });
const list = async () =>
  (await json<{ categories: Value[] }>(await call(PATH, { cookie: admin }))).categories;

describe('wage categories', () => {
  it('records dated values, replays a repeated request and audits without the category', async () => {
    const first = value();
    const second = value({ category: 'II-A', crewLeader: true, startsOn: '2026-06-10' });
    expect((await post(second)).status).toBe(201);
    expect((await post(first)).status).toBe(201);
    expect(await list()).toEqual([first, second]);

    expect((await post(first)).status).toBe(200);
    const reused = await post({ ...first, category: 'IV' });
    expect(reused.status).toBe(409);
    expect(await json(reused)).toMatchObject({ reason: 'mutation-reused' });
    const taken = await post(value({ category: 'III' }));
    expect(taken.status).toBe(409);
    expect(await json(taken)).toMatchObject({ reason: 'date-taken' });

    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'wage-category'",
    ).all<{ action: string; metadata: string }>();
    expect(audit.results.map((r) => r.action)).toEqual(['wage-category.add', 'wage-category.add']);
    expect(audit.results.map((r) => Object.keys(JSON.parse(r.metadata) as object))).toEqual([
      ['workerId', 'startsOn'],
      ['workerId', 'startsOn'],
    ]);
  });

  it('refuses unknown workers and categories, and a crew leader without a category', async () => {
    const problem = async (body: unknown): Promise<unknown[]> => {
      const response = await post(body);
      expect(response.status).toBe(422);
      const { field, reason } = await json<{ field: string; reason: string }>(response);
      return [field, reason];
    };
    expect(await problem(value({ workerId: crypto.randomUUID() }))).toEqual([
      'workerId',
      'unknown',
    ]);
    expect(await problem(value({ category: 'V' }))).toEqual(['category', 'unknown']);
    expect(await problem(value({ category: 'foreman', crewLeader: true }))).toEqual([
      'crewLeader',
      'not-allowed',
    ]);
    expect(await problem(value({ category: null, crewLeader: true }))).toEqual([
      'crewLeader',
      'not-allowed',
    ]);
    expect(await problem(value({ startsOn: '2026-02-30' }))).toEqual(['startsOn', 'date']);
  });

  it('refuses supervisors, workers and visitors on every route', async () => {
    const stored = value();
    await post(stored);
    for (const who of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(who);
      expect((await call(PATH, { cookie })).status).toBe(403);
      expect((await post(value({ startsOn: '2026-03-02' }), cookie)).status).toBe(403);
      expect((await call(`${PATH}/${stored.id}`, { method: 'DELETE', cookie })).status).toBe(403);
    }
    expect((await call(PATH)).status).toBe(401);
    expect(await list()).toEqual([stored]);
  });

  it('removes a value once', async () => {
    const stored = value();
    await post(stored);
    const remove = () => call(`${PATH}/${stored.id}`, { method: 'DELETE', cookie: admin });
    expect((await remove()).status).toBe(200);
    expect((await remove()).status).toBe(404);
    expect(await list()).toEqual([]);
  });

  it('gives the payroll week the values that count in it, a change mid-week included', async () => {
    await post(value({ category: 'I', startsOn: '2025-01-06' }));
    await post(value({ category: 'II', startsOn: '2026-01-05' }));
    await post(value({ category: 'II-A', startsOn: '2026-06-10' }));
    await post(value({ category: 'III', startsOn: '2026-06-15' }));
    await env.DB.prepare(
      "INSERT INTO absence_requests (id, worker_id, category, first_date, last_date, minutes, state, version, requested_by, created_at, updated_at) VALUES (?1, ?2, 'holiday', '2026-06-08', '2026-06-08', 480, 'approved', 1, ?3, '2026-06-01T07:00:00.000Z', '2026-06-01T07:00:00.000Z')",
    )
      .bind(ROBIN, ROBIN, DEMO.employee)
      .run();
    await env.DB.prepare(
      "INSERT INTO absence_request_days (request_id, day_date, starts_at, ends_at, minutes) VALUES (?, '2026-06-08', '08:00', '16:00', 480)",
    )
      .bind(ROBIN)
      .run();
    const week = await json<{
      workers: { workerId: string; wageCategories: unknown[] }[];
    }>(await call('/api/v1/payroll/week?week=2026-06-08', { cookie: admin }));
    expect(week.workers.find((w) => w.workerId === ROBIN)?.wageCategories).toEqual([
      { category: 'II', crewLeader: false, startsOn: '2026-01-05' },
      { category: 'II-A', crewLeader: false, startsOn: '2026-06-10' },
    ]);
  });
});
