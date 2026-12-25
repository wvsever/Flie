import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC51, ADR 0125: the office confirms who worked as a team on a site. Synthetic data only.
const SAM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const WEEK = '2026-06-01';
const PATH = '/api/v1/payroll/team-work';

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  await choose(true);
});

async function choose(teamWork: boolean): Promise<void> {
  const choices = await json(await call('/api/v1/company-choices', { cookie: admin }));
  await call('/api/v1/company-choices', {
    method: 'PUT',
    cookie: admin,
    body: { ...choices, teamWork },
  });
}

async function work(
  workerId: string,
  sessions: readonly [string, string, string | null][],
): Promise<void> {
  let sequence = 0;
  const event = (type: string, at: string, site: string | null) =>
    env.DB.prepare(
      'INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    ).bind(crypto.randomUUID(), workerId, ++sequence, type, at, at, site, DEMO.admin);
  await env.DB.batch(
    sessions.flatMap(([from, to, site]) => [
      event('start', `${from}:00.000Z`, site),
      event('stop', `${to}:00.000Z`, null),
    ]),
  );
}

async function approve(workerId: string): Promise<void> {
  const { timesheets } = await json<{ timesheets: { workerId: string; revision: string }[] }>(
    await call(`/api/v1/timesheets?week=${WEEK}`, { cookie: admin }),
  );
  const revision = timesheets.find((row) => row.workerId === workerId)?.revision;
  const response = await call('/api/v1/timesheets/approve', {
    method: 'POST',
    cookie: admin,
    body: { workerId, week: WEEK, revision },
  });
  expect(response.status).toBe(200);
}

const team = (overrides: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  worksiteId: HARBOUR,
  date: '2026-06-01',
  outcome: 'team',
  task: 'Formwork (demo)',
  partner: null,
  members: [
    { workerId: SAM, minutes: 240, learner: false },
    { workerId: ROBIN, minutes: 240, learner: false },
  ],
  ...overrides,
});
const post = (body: unknown, cookie = admin) => call(PATH, { method: 'POST', cookie, body });
const month = async () =>
  json<Record<string, unknown> & { days: { id: string }[] }>(
    await call(`${PATH}?month=2026-06`, { cookie: admin }),
  );
const problem = async (body: unknown): Promise<unknown[]> => {
  const read = await json(await post(body));
  return [read['status'], read['field'] ?? null, read['reason']];
};

describe('approved time beside hours with a supplement (BC35, ADR 0118)', () => {
  it('adds up the day of the listed worker once the week is approved', async () => {
    const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
    await call('/api/v1/company-choices', {
      method: 'PUT',
      cookie: admin,
      body: { ...current, paySpecialWork: true },
    });
    await work(SAM, [
      ['2026-06-01T06:00', '2026-06-01T10:00', HARBOUR],
      ['2026-06-01T10:30', '2026-06-01T13:00', YARD],
      ['2026-06-02T06:00', '2026-06-02T10:00', HARBOUR],
    ]);
    await work(KIM, [['2026-06-01T06:00', '2026-06-01T10:00', HARBOUR]]);
    const hours = {
      id: crypto.randomUUID(),
      workerId: SAM,
      date: '2026-06-01',
      supplement: 'trenches',
      caseNo: 0,
      minutes: 400,
    };
    const path = '/api/v1/payroll/supplement-hours';
    expect((await call(path, { method: 'POST', cookie: admin, body: hours })).status).toBe(201);
    const approved = async () =>
      (await json(await call(`${path}?month=2026-06`, { cookie: admin })))['approved'];
    expect(await approved()).toEqual([]);
    await approve(SAM);
    await approve(KIM);
    expect(await approved()).toEqual([{ workerId: SAM, date: '2026-06-01', minutes: 390 }]);
  });
});

describe('team work on site', () => {
  it('lists the sessions of approved weeks, who employs whom and the proof per site', async () => {
    // Sam: 8 hours, then a night shift that belongs to the day it started.
    await work(SAM, [
      ['2026-06-01T06:00', '2026-06-01T14:00', HARBOUR],
      ['2026-06-02T20:00', '2026-06-03T04:00', YARD],
    ]);
    await work(KIM, [['2026-06-01T06:00', '2026-06-01T10:00', HARBOUR]]);
    await work(ROBIN, [['2026-06-01T06:00', '2026-06-01T10:30', HARBOUR]]);
    await approve(SAM);
    await approve(KIM);
    await env.DB.prepare(
      "INSERT INTO site_declarations (id, worksite_id, starts_on, activity, declaration_reference, amount_excl_vat_cents, created_by, created_at, updated_at) VALUES (?, ?, '2026-01-05', 'construction', '1Y1SYNTHETXC0', 5000000, ?, '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z')",
    )
      .bind(crypto.randomUUID(), HARBOUR, DEMO.admin)
      .run();
    // The agency's name goes along, for the statement it needs for its own claim.
    await env.DB.prepare(
      'UPDATE employers SET temporary_agency = 1 WHERE id = (SELECT employer_id FROM engagements WHERE worker_id = ?)',
    )
      .bind(KIM)
      .run();
    expect(await month()).toMatchObject({
      month: '2026-06',
      enabled: true,
      timeZone: 'Europe/Brussels',
      sessions: [
        { workerId: SAM, date: '2026-06-01', worksiteId: HARBOUR, minutes: 480 },
        { workerId: KIM, date: '2026-06-01', worksiteId: HARBOUR, minutes: 240 },
        { workerId: SAM, date: '2026-06-02', worksiteId: YARD, minutes: 480 },
      ],
      people: [
        { workerId: KIM, employer: 'agency', agency: { id: expect.any(String) as unknown } },
        { workerId: ROBIN, employer: 'own', agency: null },
        { workerId: SAM, employer: 'own' },
      ],
      sites: [
        { worksiteId: HARBOUR, declarations: [{ reference: '1Y1SYNTHETXC0' }], notRequired: [] },
        { worksiteId: YARD, declarations: [], notRequired: [] },
      ],
      waiting: [{ workerId: ROBIN, minutes: 270 }],
      days: [],
    });
  });

  it('confirms a team once, up to the approved time at the site, and removes it', async () => {
    await work(SAM, [['2026-06-01T06:00', '2026-06-01T14:00', HARBOUR]]);
    await work(ROBIN, [['2026-06-01T06:00', '2026-06-01T10:30', HARBOUR]]);
    await approve(SAM);
    expect(await problem(team())).toEqual([409, null, 'week-not-approved']);
    await approve(ROBIN);
    const value = team();
    expect((await post(value)).status).toBe(201);
    expect((await post(value)).status).toBe(200);
    expect(await problem({ ...value, task: 'Other (demo)' })).toEqual([
      409,
      null,
      'mutation-reused',
    ]);
    expect((await month()).days).toMatchObject([
      { id: value.id, outcome: 'team', task: 'Formwork (demo)', members: value.members },
    ]);
    // Sam has 240 minutes left there and Robin 30, over all teams of the day.
    expect(await problem(team())).toEqual([422, 'members', 'more-than-worked']);
    const rest = team({
      members: [
        { workerId: SAM, minutes: 240, learner: false },
        { workerId: ROBIN, minutes: 30, learner: true },
      ],
    });
    expect((await post(rest)).status).toBe(201);
    expect(await problem(team({ worksiteId: YARD }))).toEqual([422, 'members', 'no-time']);
    expect(await problem(team({ worksiteId: crypto.randomUUID() }))).toEqual([
      422,
      'worksiteId',
      'unknown',
    ]);

    const remove = () => call(`${PATH}/${value.id}`, { method: 'DELETE', cookie: admin });
    expect((await remove()).status).toBe(200);
    expect((await remove()).status).toBe(404);
    expect((await month()).days.map((day) => day.id)).toEqual([rest.id]);
    const audit = await env.DB.prepare(
      'SELECT action, metadata FROM audit_events WHERE resource_id = ? ORDER BY action',
    )
      .bind(value.id)
      .all<{ action: string; metadata: string }>();
    const metadata = JSON.stringify({ worksiteId: HARBOUR, date: '2026-06-01', members: 2 });
    expect(audit.results).toEqual([
      { action: 'team-work.confirm', metadata },
      { action: 'team-work.remove', metadata },
    ]);
  });

  it('records and reads nothing while the choice is off, but still removes', async () => {
    await work(SAM, [['2026-06-01T06:00', '2026-06-01T14:00', HARBOUR]]);
    await approve(SAM);
    const value = team({
      partner: 'manager',
      members: [{ workerId: SAM, minutes: 480, learner: false }],
    });
    expect((await post(value)).status).toBe(201);
    await choose(false);
    expect(await month()).toMatchObject({ enabled: false, sessions: [], people: [], days: [] });
    expect(await problem(team())).toEqual([409, null, 'choice-off']);
    expect((await call(`${PATH}/${value.id}`, { method: 'DELETE', cookie: admin })).status).toBe(
      200,
    );
  });

  it('refuses supervisors, workers and visitors on every route', async () => {
    const one = `${PATH}/${crypto.randomUUID()}`;
    for (const who of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(who);
      expect((await call(`${PATH}?month=2026-06`, { cookie })).status).toBe(403);
      expect((await post(team(), cookie)).status).toBe(403);
      expect((await call(one, { method: 'DELETE', cookie })).status).toBe(403);
    }
    expect((await call(`${PATH}?month=2026-06`)).status).toBe(401);
    for (const query of ['', '?month=2026-13'])
      expect((await call(`${PATH}${query}`, { cookie: admin })).status).toBe(422);
  });
});
