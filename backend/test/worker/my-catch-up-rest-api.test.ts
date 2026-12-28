import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { addDays, weekStart } from '../../src/domain/timesheets';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';

// BC22, ADR 0044 amendment of 24 December 2026: a worker's own catch-up rest; synthetic data.
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const HOUR = 3_600_000;

interface Mine {
  enabled: boolean;
  today: string;
  weeks: { monday: string; dailyMs: number[] }[];
  restDays: string[];
  halfRestDays: string[];
  holidays: { name: string; startsOn: string; endsOn: string; replaces: string[] }[];
}

const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(new Date());
const thisMonday = weekStart(today);
const lastSunday = addDays(thisMonday, -1);
let admin = '';

const mine = async (cookie: string): Promise<Mine> => {
  const response = await call('/api/v1/me/catch-up-rest', { cookie });
  expect(response.status).toBe(200);
  return json<Mine>(response);
};
const post = async (path: string, body: unknown): Promise<void> => {
  const response = await call(`/api/v1${path}`, { method: 'POST', cookie: admin, body });
  expect(response.status, await response.clone().text()).toBe(201);
};
async function show(workerCatchUp: boolean): Promise<void> {
  const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
  const saved = await call('/api/v1/company-choices', {
    method: 'PUT',
    cookie: admin,
    body: { ...current, workerCatchUp },
  });
  expect(saved.status).toBe(200);
}
/** Test fixture: writes past events directly, bypassing the live recording window. */
async function worked(workerId: string, userId: string, date: string, hours: number) {
  const start = Date.parse(`${date}T08:00:00Z`);
  const events = [
    ['start', start, HARBOUR],
    ['stop', start + hours * HOUR, null],
  ] as const;
  const last = await env.DB.prepare(
    'SELECT COALESCE(MAX(sequence), 0) AS n FROM time_events WHERE worker_id = ?',
  )
    .bind(workerId)
    .first<{ n: number }>();
  for (const [index, [type, ms, site]] of events.entries()) {
    const at = new Date(ms).toISOString();
    await env.DB.prepare(
      'INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    )
      .bind(crypto.randomUUID(), workerId, (last?.n ?? 0) + index + 1, type, at, at, site, userId)
      .run();
  }
}

beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

describe('GET /me/catch-up-rest', () => {
  it('gives nothing while the company does not show it, and asks for a session', async () => {
    await worked(ROBIN, DEMO.employee, lastSunday, 5);
    expect((await call('/api/v1/me/catch-up-rest')).status).toBe(401);
    expect(await mine(await signIn(DEMO.employee))).toEqual({
      enabled: false,
      today,
      weeks: [],
      restDays: [],
      halfRestDays: [],
      holidays: [],
    });
  });

  it('gives a worker their own seven weeks and rest days, and nobody else’s', async () => {
    await show(true);
    const oldest = addDays(thisMonday, -42);
    await worked(ROBIN, DEMO.employee, oldest, 2);
    await worked(ROBIN, DEMO.employee, lastSunday, 5);
    await worked(KIM, DEMO.admin, addDays(lastSunday, -7), 3);
    const rest = (
      workerId: string,
      date: string,
      catchUpRest?: boolean,
      [startsAt, endsAt] = ['08:00', '16:00'],
    ) =>
      post('/plan/absences', {
        id: crypto.randomUUID(),
        workerId,
        date,
        startsAt,
        endsAt,
        reason: 'Private note (demo)',
        ...(catchUpRest === undefined ? {} : { catchUpRest }),
      });
    await rest(ROBIN, addDays(today, 2), true);
    await rest(ROBIN, addDays(today, 3));
    // An afternoon is half a day; a morning and an afternoon together are a full one.
    await rest(ROBIN, addDays(today, 5), true, ['13:00', '16:00']);
    await rest(ROBIN, addDays(today, 6), true, ['08:00', '12:00']);
    await rest(ROBIN, addDays(today, 6), true, ['12:30', '16:00']);
    await rest(KIM, addDays(today, 4), true);

    const answer = await mine(await signIn(DEMO.employee));
    expect(answer.enabled).toBe(true);
    expect(answer.weeks).toHaveLength(7);
    expect(answer.weeks[0]).toEqual({ monday: oldest, dailyMs: [2 * HOUR, 0, 0, 0, 0, 0, 0] });
    expect(answer.weeks[5]?.dailyMs).toEqual([0, 0, 0, 0, 0, 0, 5 * HOUR]);
    expect(answer.weeks[4]?.dailyMs).toEqual([0, 0, 0, 0, 0, 0, 0]);
    // An ordinary absence is no catch-up rest, and no reason is sent along.
    expect(answer.restDays).toEqual([2, 5, 6].map((days) => addDays(today, days)));
    expect(answer.halfRestDays).toEqual([addDays(today, 5)]);
    expect(JSON.stringify(answer)).not.toContain('Private note');
  });

  it('names the date a replacement day replaces, without the rest of its origin', async () => {
    await show(true);
    const replaced = addDays(lastSunday, -7);
    await post('/calendar/entries', {
      entries: [
        {
          id: crypto.randomUUID(),
          kind: 'public-holiday',
          name: 'Replacement day (demo)',
          startsOn: lastSunday,
          endsOn: lastSunday,
          origin: `Replaces ${replaced}, decided by the works council (demo)`,
        },
      ],
    });
    const answer = await mine(await signIn(DEMO.employee));
    expect(answer.holidays).toEqual([
      {
        name: 'Replacement day (demo)',
        startsOn: lastSunday,
        endsOn: lastSunday,
        replaces: [replaced],
      },
    ]);
    expect(JSON.stringify(answer)).not.toContain('works council');
  });
});
