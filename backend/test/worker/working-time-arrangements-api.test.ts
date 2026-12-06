import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC22, ADR 0044 amendment of 6 December 2026: the company's working-time arrangements.
// Administrators add and remove them; supervisors read the company's own choices only.
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const PATH = '/api/v1/working-time/arrangements';

interface Arrangement {
  id: string;
  kind: string;
  workerId: string | null;
  startsOn: string;
  endsOn: string | null;
  weeklyMinutes: number | null;
  reference: string | null;
}

const normalWeek = (overrides: Partial<Arrangement> = {}): Arrangement => ({
  id: crypto.randomUUID(),
  kind: 'normal-week',
  workerId: null,
  startsOn: '2027-01-04',
  endsOn: null,
  weeklyMinutes: 38 * 60,
  reference: 'Work rules, office binder (synthetic)',
  ...overrides,
});

const overtime = (overrides: Partial<Arrangement> = {}): Arrangement => ({
  id: crypto.randomUUID(),
  kind: 'overtime-agreement',
  workerId: ROBIN,
  startsOn: '2027-01-04',
  endsOn: '2027-12-31',
  weeklyMinutes: null,
  reference: null,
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
  return (await json<{ arrangements: Arrangement[] }>(response)).arrangements;
};

describe('working-time arrangements', () => {
  it('adds a normal week and an agreement, replays a repeated request and audits each', async () => {
    const week = normalWeek();
    const agreement = overtime();
    expect((await post(week)).status).toBe(201);
    expect((await post(agreement)).status).toBe(201);
    expect(await list()).toEqual([week, agreement].sort((a, b) => a.kind.localeCompare(b.kind)));

    const again = await post(week);
    expect(again.status).toBe(200);
    expect(await json<{ replayed: boolean }>(again)).toMatchObject({ replayed: true });
    const reused = await post({ ...week, weeklyMinutes: 37 * 60 });
    expect(reused.status).toBe(409);
    expect(await json<{ reason: string }>(reused)).toMatchObject({ reason: 'mutation-reused' });

    const audit = await env.DB.prepare(
      `SELECT action, metadata FROM audit_events
       WHERE resource_type = 'working-time-arrangement' ORDER BY action, resource_id`,
    ).all<{ action: string; metadata: string }>();
    expect(audit.results.map((r) => r.action)).toEqual([
      'working-time-arrangement.add',
      'working-time-arrangement.add',
    ]);
    // The audit names the kind and the worker, never where the document is kept.
    expect(audit.results.some((r) => r.metadata.includes('binder'))).toBe(false);
  });

  it('refuses a missing or misplaced worker, a week of 40 hours and an end before the start', async () => {
    const field = async (body: unknown): Promise<[string | undefined, string | undefined]> => {
      const response = await post(body);
      expect(response.status).toBe(422);
      const problem = await json<{ field?: string; reason?: string }>(response);
      return [problem.field, problem.reason];
    };
    expect(await field(overtime({ workerId: null }))).toEqual(['workerId', 'required']);
    expect(await field(normalWeek({ workerId: ROBIN }))).toEqual(['workerId', 'not-allowed']);
    expect(await field(normalWeek({ weeklyMinutes: 40 * 60 }))).toEqual(['weeklyMinutes', 'range']);
    expect(await field(overtime({ weeklyMinutes: 60 }))).toEqual(['weeklyMinutes', 'not-allowed']);
    expect(await field(overtime({ endsOn: '2027-01-03' }))).toEqual(['endsOn', 'before-start']);
    expect(await field(overtime({ reference: 'x'.repeat(161) }))).toEqual([
      'reference',
      'too-long',
    ]);
    expect(await field(overtime({ workerId: crypto.randomUUID() }))).toEqual([
      'workerId',
      'unknown',
    ]);
    expect(await field({ ...overtime(), kind: 'ten-hour-day' })).toEqual(['kind', 'unknown']);
  });

  it('shows supervisors the company choices only and refuses workers and their changes', async () => {
    const week = normalWeek();
    await post(week);
    await post(overtime());
    const supervisor = await signIn(DEMO.supervisor);
    expect(await list(supervisor)).toEqual([week]);
    expect((await post(normalWeek(), supervisor)).status).toBe(403);
    expect(
      (await call(`${PATH}/${week.id}`, { method: 'DELETE', cookie: supervisor })).status,
    ).toBe(403);
    const employee = await signIn(DEMO.employee);
    expect((await call(PATH, { cookie: employee })).status).toBe(403);
    expect((await call(PATH)).status).toBe(401);
  });

  it('removes an arrangement once, with an audit event that still says what it was', async () => {
    const agreement = overtime();
    await post(agreement);
    const remove = () => call(`${PATH}/${agreement.id}`, { method: 'DELETE', cookie: admin });
    expect((await remove()).status).toBe(200);
    expect((await remove()).status).toBe(404);
    expect(await list()).toEqual([]);
    const removed = await env.DB.prepare(
      `SELECT metadata FROM audit_events WHERE action = 'working-time-arrangement.remove'`,
    ).first<{ metadata: string }>();
    expect(JSON.parse(removed?.metadata ?? '{}')).toEqual({
      kind: 'overtime-agreement',
      workerId: ROBIN,
    });
  });
});
