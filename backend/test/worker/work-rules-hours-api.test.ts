import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC41, ADR 0063: the hours the company's work rules state, from a date. Administrators add and
// remove values; supervisors read them; workers read none. Synthetic values only.
const PATH = '/api/v1/working-time/work-rules';

interface Value {
  id: string;
  startsOn: string;
  hours: {
    days: number[];
    windowStart: string;
    windowEnd: string;
    dayWindows: { day: number; windowStart: string; windowEnd: string }[];
    minDailyMinutes: number | null;
    maxDailyMinutes: number | null;
    normalWeeklyMinutes: number | null;
    maxWeeklyMinutes: number | null;
  } | null;
  reference: string | null;
}

const framework = (overrides: Partial<Value> = {}): Value => ({
  id: crypto.randomUUID(),
  startsOn: '2026-06-01',
  hours: {
    days: [1, 2, 3, 4, 5],
    windowStart: '06:00',
    windowEnd: '19:00',
    dayWindows: [{ day: 5, windowStart: '06:00', windowEnd: '13:00' }],
    minDailyMinutes: 240,
    maxDailyMinutes: 540,
    normalWeeklyMinutes: 2400,
    maxWeeklyMinutes: 2700,
  },
  reference: 'Work rules, office binder (synthetic)',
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
  return (await json<{ workRules: Value[] }>(response)).workRules;
};

describe('work rules hours', () => {
  it('records a framework and a later "none stated", replays a repeat and audits each', async () => {
    const stated = framework();
    const cleared = framework({ startsOn: '2027-01-01', hours: null, reference: null });
    expect((await post(stated)).status).toBe(201);
    expect((await post(cleared)).status).toBe(201);
    expect(await list()).toEqual([stated, cleared]);

    const again = await post(stated);
    expect(again.status).toBe(200);
    expect(await json<{ replayed: boolean }>(again)).toMatchObject({ replayed: true });
    const reused = await post({ ...stated, reference: null });
    expect(reused.status).toBe(409);
    expect(await json<{ reason: string }>(reused)).toMatchObject({ reason: 'mutation-reused' });
    const sameDay = await post(framework());
    expect(sameDay.status).toBe(409);
    expect(await json<{ reason: string }>(sameDay)).toMatchObject({ reason: 'date-taken' });

    const audit = await env.DB.prepare(
      `SELECT action, metadata FROM audit_events
       WHERE resource_type = 'work-rules-hours' ORDER BY occurred_at, metadata`,
    ).all<{ action: string; metadata: string }>();
    expect(audit.results.map((r) => [r.action, JSON.parse(r.metadata) as unknown])).toEqual([
      ['work-rules-hours.add', { startsOn: '2026-06-01', stated: true }],
      ['work-rules-hours.add', { startsOn: '2027-01-01', stated: false }],
    ]);
    // The audit never repeats where the work rules are kept.
    expect(audit.results.some((r) => r.metadata.includes('binder'))).toBe(false);
  });

  it('refuses malformed values with the field and the reason', async () => {
    const field = async (body: unknown): Promise<[string | undefined, string | undefined]> => {
      const response = await post(body);
      expect(response.status).toBe(422);
      const problem = await json<{ field?: string; reason?: string }>(response);
      return [problem.field, problem.reason];
    };
    const hours = framework().hours;
    expect(await field(framework({ startsOn: '2026-13-01' }))).toEqual(['startsOn', 'date']);
    expect(await field({ ...framework(), hours: { ...hours, days: [] } })).toEqual([
      'days',
      'format',
    ]);
    expect(await field({ ...framework(), hours: { ...hours, windowEnd: '05:00' } })).toEqual([
      'windowEnd',
      'before-start',
    ]);
    const friday = { day: 5, windowStart: '06:00', windowEnd: '13:00' };
    for (const dayWindows of [
      'friday',
      [{ ...friday, day: 6 }],
      [friday, friday],
      [{ ...friday, windowEnd: '05:00' }],
    ])
      expect(await field({ ...framework(), hours: { ...hours, dayWindows } })).toEqual([
        'dayWindows',
        'format',
      ]);
    expect(await field({ ...framework(), hours: { ...hours, maxDailyMinutes: 120 } })).toEqual([
      'maxDailyMinutes',
      'below-minimum',
    ]);
    expect(await field({ ...framework(), hours: { ...hours, maxWeeklyMinutes: 99999 } })).toEqual([
      'maxWeeklyMinutes',
      'range',
    ]);
    expect(await field(framework({ reference: 'x'.repeat(161) }))).toEqual([
      'reference',
      'too-long',
    ]);
    expect(await list()).toEqual([]);
  });

  it('lets supervisors read but not change, and refuses workers and anonymous callers', async () => {
    const stated = framework();
    await post(stated);
    const supervisor = await signIn(DEMO.supervisor);
    expect(await list(supervisor)).toEqual([stated]);
    expect((await post(framework({ startsOn: '2026-09-01' }), supervisor)).status).toBe(403);
    expect(
      (await call(`${PATH}/${stated.id}`, { method: 'DELETE', cookie: supervisor })).status,
    ).toBe(403);
    const employee = await signIn(DEMO.employee);
    expect((await call(PATH, { cookie: employee })).status).toBe(403);
    expect((await post(framework({ startsOn: '2026-09-01' }), employee)).status).toBe(403);
    expect((await call(PATH)).status).toBe(401);
    expect(await list()).toEqual([stated]);
  });

  it('removes a value once, with an audit event that still says what it was', async () => {
    const stated = framework();
    await post(stated);
    const remove = () => call(`${PATH}/${stated.id}`, { method: 'DELETE', cookie: admin });
    expect((await remove()).status).toBe(200);
    expect((await remove()).status).toBe(404);
    expect((await call(`${PATH}/not-a-uuid`, { method: 'DELETE', cookie: admin })).status).toBe(
      404,
    );
    expect(await list()).toEqual([]);
    const removed = await env.DB.prepare(
      `SELECT metadata FROM audit_events WHERE action = 'work-rules-hours.remove'`,
    ).first<{ metadata: string }>();
    expect(JSON.parse(removed?.metadata ?? '{}')).toEqual({ startsOn: '2026-06-01', stated: true });
  });
});
