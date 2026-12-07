import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC29, ADR 0050: the joint committee the company's social secretariat uses, per staff group and
// from a date. Company settings for administrators only; no worker or engagement is named.
const PATH = '/api/v1/joint-committees';

interface Value {
  id: string;
  staffGroup: 'manual' | 'other';
  committee: string | null;
  startsOn: string;
}

const manual = (overrides: Partial<Value> = {}): Value => ({
  id: crypto.randomUUID(),
  staffGroup: 'manual',
  committee: '124',
  startsOn: '2026-01-01',
  ...overrides,
});

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const post = (body: unknown, cookie = admin) => call(PATH, { method: 'POST', cookie, body });
const list = async (cookie = admin) => {
  const response = await call(PATH, { cookie });
  expect(response.status).toBe(200);
  return (await json<{ committees: Value[] }>(response)).committees;
};
const problem = async (response: Response) => {
  const body = await json<{ field?: string; reason?: string }>(response);
  return [response.status, body.field, body.reason];
};

describe('joint committee per staff group', () => {
  it('records dated values, replays a repeated request and audits each change', async () => {
    const pc124 = manual();
    const cleared = manual({ committee: null, startsOn: '2027-01-01' });
    const office = manual({ staffGroup: 'other', committee: 'PC 200', startsOn: '2026-01-01' });
    expect((await post(pc124)).status).toBe(201);
    expect((await post(cleared)).status).toBe(201);
    expect((await post(office)).status).toBe(201);
    // Sorted by staff group, then date; "PC 200" is stored as 200.
    expect(await list()).toEqual([pc124, cleared, { ...office, committee: '200' }]);

    const again = await post(pc124);
    expect(again.status).toBe(200);
    expect(await json<{ replayed: boolean }>(again)).toMatchObject({ replayed: true });
    expect(await problem(await post({ ...pc124, committee: '200' }))).toEqual([
      409,
      undefined,
      'mutation-reused',
    ]);

    const audit = await env.DB.prepare(
      `SELECT action, metadata FROM audit_events WHERE resource_type = 'joint-committee'
       ORDER BY occurred_at, rowid`,
    ).all<{ action: string; metadata: string }>();
    expect(audit.results.map((r) => r.action)).toEqual([
      'joint-committee.add',
      'joint-committee.add',
      'joint-committee.add',
    ]);
    expect(JSON.parse(audit.results[0]?.metadata ?? '{}')).toEqual({
      staffGroup: 'manual',
      committee: '124',
      startsOn: '2026-01-01',
    });
  });

  it('keeps one value per staff group and date, and refuses a malformed value', async () => {
    expect((await post(manual())).status).toBe(201);
    expect(await problem(await post(manual({ committee: '200' })))).toEqual([
      409,
      undefined,
      'date-taken',
    ]);
    // The other staff group may start the same day.
    expect((await post(manual({ staffGroup: 'other', committee: null }))).status).toBe(201);
    expect(await problem(await post(manual({ committee: 'construction' })))).toEqual([
      422,
      'committee',
      'format',
    ]);
    expect(await problem(await post({ ...manual(), staffGroup: 'office' }))).toEqual([
      422,
      'staffGroup',
      'unknown',
    ]);
    expect(await problem(await post(manual({ startsOn: '2026-13-01' })))).toEqual([
      422,
      'startsOn',
      'date',
    ]);
    expect(await list()).toHaveLength(2);
  });

  it('is for administrators only: supervisors and workers are refused, strangers unauthenticated', async () => {
    const value = manual();
    await post(value);
    const supervisor = await signIn(DEMO.supervisor);
    expect((await call(PATH, { cookie: supervisor })).status).toBe(403);
    expect((await post(manual({ startsOn: '2026-06-01' }), supervisor)).status).toBe(403);
    expect(
      (await call(`${PATH}/${value.id}`, { method: 'DELETE', cookie: supervisor })).status,
    ).toBe(403);
    const employee = await signIn(DEMO.employee);
    expect((await call(PATH, { cookie: employee })).status).toBe(403);
    expect((await post(manual({ startsOn: '2026-07-01' }), employee)).status).toBe(403);
    expect((await call(PATH)).status).toBe(401);
    expect(await list()).toEqual([value]);
  });

  it('removes a value once, with an audit event that still says what it was', async () => {
    const value = manual();
    await post(value);
    const remove = (id = value.id) => call(`${PATH}/${id}`, { method: 'DELETE', cookie: admin });
    expect((await remove()).status).toBe(200);
    expect((await remove()).status).toBe(404);
    expect((await remove('not-a-uuid')).status).toBe(404);
    expect(await list()).toEqual([]);
    const removed = await env.DB.prepare(
      `SELECT metadata FROM audit_events WHERE action = 'joint-committee.remove'`,
    ).first<{ metadata: string }>();
    expect(JSON.parse(removed?.metadata ?? '{}')).toEqual({
      staffGroup: 'manual',
      committee: '124',
      startsOn: '2026-01-01',
    });
  });
});
