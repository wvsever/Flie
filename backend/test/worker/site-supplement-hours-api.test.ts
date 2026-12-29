import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC35, ADR 0118: a supervisor records the crew's hours with a sector supplement from the site, a
// company choice that is off by default. Every site and person here is invented.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const SITE_HOURS = `/api/v1/worksites/${HARBOUR}/supplement-hours`;
const today = localDateIn(new Date(), 'Europe/Brussels');

let admin = '';
let supervisor = '';
let employee = '';
let sam = '';

const choose = async (values: Record<string, boolean>): Promise<void> => {
  const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
  const saved = await call('/api/v1/company-choices', {
    method: 'PUT',
    cookie: admin,
    body: { ...current, ...values },
  });
  expect(saved.status).toBe(200);
};
const run = (sql: string, ...values: unknown[]) =>
  env.DB.prepare(sql)
    .bind(...values)
    .run();
/** Robin and Sam at the Harbour site from the day given, on top of whatever the seed plans. */
const plan = async (from = addDays(today, -30)): Promise<void> => {
  await run('DELETE FROM assignments WHERE worksite_id = ?', HARBOUR);
  const insert = (role: string, workerId: string) =>
    run(
      `INSERT INTO assignments (id, worksite_id, worker_id, site_role, starts_on, ends_on, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, NULL, '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z')`,
      crypto.randomUUID(),
      HARBOUR,
      workerId,
      role,
      from,
    );
  const own = await env.DB.prepare('SELECT id FROM workers WHERE user_id = ?')
    .bind(DEMO.supervisor)
    .first<{ id: string }>();
  sam = own?.id ?? '';
  await insert('crew', ROBIN);
  await insert('supervisor', sam);
};

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, employee] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
  await plan();
  await choose({ paySpecialWork: true, siteSupplementEntry: true });
});

const hours = (over: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  workerId: ROBIN,
  date: addDays(today, -1),
  supplement: 'trenches',
  caseNo: 0,
  minutes: 90,
  ...over,
});
const post = (body: unknown, cookie = supervisor) =>
  call(SITE_HOURS, { method: 'POST', cookie, body });
const refusal = async (response: Response) => {
  const { field, reason } = await json<{ field?: string; reason?: string }>(response);
  return [response.status, field, reason];
};
const month = async () =>
  json<{ hours: { id: string }[]; fromSite: { id: string; by: string }[] }>(
    await call(`/api/v1/payroll/supplement-hours?month=${addDays(today, -1).slice(0, 7)}`, {
      cookie: admin,
    }),
  );

describe('hours with a supplement from the site', () => {
  it('gives the crew of the day without the supervisor, and only what is switched on', async () => {
    const form = await json(await call(SITE_HOURS, { cookie: supervisor }));
    expect(form).toMatchObject({ today, specialWork: true, shiftHours: false });
    expect(form['crew']).toContainEqual({ id: ROBIN, displayName: 'Robin Worker (demo)' });
    expect(JSON.stringify(form)).not.toContain(sam);
    await choose({ siteSupplementEntry: false });
    expect(await json(await call(SITE_HOURS, { cookie: supervisor }))).toMatchObject({
      specialWork: false,
      shiftHours: false,
      crew: [],
    });
    for (const [day, reason] of [
      ['2020-01-06', 'diary-window'],
      ['yesterday', 'date'],
    ])
      expect(
        await refusal(await call(`${SITE_HOURS}?day=${day ?? ''}`, { cookie: supervisor })),
      ).toEqual([422, 'day', reason]);
  });

  it('records a total once, and tells the office who did', async () => {
    const value = hours();
    const first = await post(value);
    expect([first.status, await json(first)]).toEqual([201, { recorded: true, replayed: false }]);
    expect((await post(value)).status).toBe(200);
    expect(await refusal(await post({ ...value, minutes: 60 }))).toEqual([
      409,
      undefined,
      'mutation-reused',
    ]);
    expect(await refusal(await post(hours()))).toEqual([409, undefined, 'kind-taken']);
    const office = hours({ supplement: 'torch' });
    expect(
      (
        await call('/api/v1/payroll/supplement-hours', {
          method: 'POST',
          cookie: admin,
          body: office,
        })
      ).status,
    ).toBe(201);
    const stored = await month();
    expect(stored.hours).toHaveLength(2);
    expect(stored.hours).toContainEqual(value);
    expect(stored.fromSite).toEqual([
      { id: value.id, by: expect.stringContaining('Sam') as string },
    ]);
    const event = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'supplement-hours.reported'",
    ).first<{ metadata: string }>();
    // The audit names neither the kind of work nor the time.
    expect(JSON.parse(event?.metadata ?? '')).toEqual({ workerId: ROBIN, date: value.date });
    // The supervisor neither reads nor removes what is recorded.
    const list = '/api/v1/payroll/supplement-hours';
    expect((await call(`${list}?month=2026-01`, { cookie: supervisor })).status).toBe(403);
    expect(
      (await call(`${list}/${value.id}`, { method: 'DELETE', cookie: supervisor })).status,
    ).toBe(403);
  });

  it('is for the supervisors of the site only', async () => {
    expect((await call(SITE_HOURS)).status).toBe(401);
    for (const cookie of [admin, employee]) {
      expect((await call(SITE_HOURS, { cookie })).status).toBe(403);
      expect((await post(hours(), cookie)).status).toBe(403);
    }
    await run('DELETE FROM assignments WHERE worksite_id = ?', HARBOUR);
    expect((await call(SITE_HOURS, { cookie: supervisor })).status).toBe(404);
    expect((await post(hours())).status).toBe(404);
    expect((await month()).hours).toEqual([]);
  });

  it('refuses own hours, somebody who was not there, another day and a kind that is off', async () => {
    const other = await env.DB.prepare(
      'SELECT id FROM workers WHERE user_id IS NULL ORDER BY id LIMIT 1',
    ).first<{ id: string }>();
    for (const [over, expected] of [
      [{ workerId: sam }, [422, 'workerId', 'own-hours']],
      [{ workerId: other?.id }, [422, 'workerId', 'not-on-site']],
      [{ date: addDays(today, 1) }, [422, 'date', 'diary-window']],
      [{ date: addDays(today, -7) }, [422, 'date', 'diary-window']],
      [{ minutes: 0 }, [422, 'minutes', 'range']],
      [{ supplement: 'night' }, [409, undefined, 'switched-off']],
    ] as const)
      expect(await refusal(await post(hours(over)))).toEqual(expected);
    await choose({ siteSupplementEntry: false });
    expect(await refusal(await post(hours()))).toEqual([409, undefined, 'switched-off']);
    await choose({ siteSupplementEntry: true });
    // Supervisor of the site today, but not on the day of the work.
    await plan(today);
    expect(await refusal(await post(hours()))).toEqual([422, 'date', 'not-supervised']);
    await plan();
    await run("UPDATE worksites SET state = 'archived' WHERE id = ?", HARBOUR);
    expect(await refusal(await post(hours()))).toEqual([409, undefined, 'site-archived']);
    expect((await month()).hours).toEqual([]);
  });
});
