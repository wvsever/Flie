import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';

const WEEK = '2026-06-01';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const WORKER = {
  sam: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01',
  robin: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02',
  kim: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03',
};

interface Mapping {
  version: number;
  effectiveFrom: string;
  formatName: string;
  codes: Record<string, string | null>;
  createdAt: string;
}

interface PayrollWorker {
  workerId: string;
  workerName: string;
  timesheet: string;
  dailyMs: number[] | null;
  night: { from20Ms: number[]; from22Ms: number[] } | null;
  totalMs: number | null;
  revision: string | null;
  absences: { requestId: string; date: string; category: string; minutes: number }[];
  pc124BlueCollar: boolean;
}

interface PayrollWeek {
  week: string;
  timeZone: string;
  mapping: Mapping | null;
  workers: PayrollWorker[];
  daysOff: Record<string, unknown>[];
}

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const save = (cookie: string, body: Record<string, unknown>) =>
  call('/api/v1/payroll/mappings', { method: 'POST', cookie, body });

const mapping = (overrides: Record<string, unknown> = {}) => ({
  mutationId: crypto.randomUUID(),
  basedOnVersion: 0,
  effectiveFrom: '2026-05-25',
  formatName: 'Example payroll CSV',
  codes: { worked: 'EX-WORK', holiday: 'EX-HOL' },
  ...overrides,
});

async function saved(body: Record<string, unknown>): Promise<Mapping> {
  const response = await save(admin, body);
  expect(response.status).toBe(201);
  return (await json<{ mapping: Mapping }>(response)).mapping;
}

async function problem(response: Response): Promise<Record<string, unknown>> {
  return { status: response.status, ...(await json(response)) };
}

const week = (query: string, cookie = admin) => call(`/api/v1/payroll/week?${query}`, { cookie });

/** Test fixture: past events written directly, bypassing the live recording window. */
async function insertEvents(
  workerId: string,
  events: readonly [string, string, string | null][],
): Promise<void> {
  let sequence = 0;
  for (const [type, at, site] of events) {
    sequence += 1;
    await env.DB.prepare(
      'INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    )
      .bind(crypto.randomUUID(), workerId, sequence, type, at, at, site, DEMO.admin)
      .run();
  }
}

/** Test fixture: an absence request in a past week, in the given state, with its days. */
async function insertRequest(
  workerId: string,
  state: string,
  category: string,
  days: readonly [string, string, string, number][],
): Promise<string> {
  const id = crypto.randomUUID();
  const minutes = days.reduce((sum, day) => sum + day[3], 0);
  await env.DB.prepare(
    `INSERT INTO absence_requests (id, worker_id, category, first_date, last_date, minutes, state,
       requested_by, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, '2026-05-01T08:00:00.000Z', '2026-05-01T08:00:00.000Z')`,
  )
    .bind(id, workerId, category, days[0]?.[0], days.at(-1)?.[0], minutes, state, DEMO.employee)
    .run();
  for (const [date, startsAt, endsAt, dayMinutes] of days)
    await env.DB.prepare(
      'INSERT INTO absence_request_days (request_id, day_date, starts_at, ends_at, minutes) VALUES (?, ?, ?, ?, ?)',
    )
      .bind(id, date, startsAt, endsAt, dayMinutes)
      .run();
  return id;
}

describe('payroll mapping versions', () => {
  it('lets only administrators read and save mappings, and only administrators read a week', async () => {
    for (const cookie of [await signIn(DEMO.supervisor), await signIn(DEMO.employee)]) {
      expect((await call('/api/v1/payroll/mappings', { cookie })).status).toBe(403);
      expect((await save(cookie, mapping())).status).toBe(403);
      expect((await week(`week=${WEEK}`, cookie)).status).toBe(403);
    }
    expect((await call('/api/v1/payroll/mappings')).status).toBe(401);
    expect((await call(`/api/v1/payroll/week?week=${WEEK}`)).status).toBe(401);
    const list = await json<{ mappings: Mapping[] }>(
      await call('/api/v1/payroll/mappings', { cookie: admin }),
    );
    expect(list.mappings).toEqual([]);
  });

  it('numbers versions, replays a repeated save, refuses a reused id and audits each version', async () => {
    const body = mapping();
    const response = await save(admin, body);
    expect(response.status).toBe(201);
    const first = await json<{ mapping: Mapping; replayed: boolean }>(response);
    expect(first).toMatchObject({
      replayed: false,
      mapping: {
        version: 1,
        effectiveFrom: '2026-05-25',
        formatName: 'Example payroll CSV',
        codes: { worked: 'EX-WORK', holiday: 'EX-HOL', training: null },
      },
    });

    const again = await save(admin, body);
    expect(again.status).toBe(200);
    expect(await json(again)).toMatchObject({ replayed: true, mapping: { version: 1 } });
    expect(
      await problem(await save(admin, { ...body, codes: { worked: 'EX-OTHER' } })),
    ).toMatchObject({ status: 409, reason: 'mutation-reused' });

    await saved(mapping({ basedOnVersion: 1, effectiveFrom: '2026-06-08' }));
    const list = await json<{ mappings: Mapping[] }>(
      await call('/api/v1/payroll/mappings', { cookie: admin }),
    );
    expect(list.mappings.map((m) => [m.version, m.effectiveFrom])).toEqual([
      [2, '2026-06-08'],
      [1, '2026-05-25'],
    ]);
    const audit = await env.DB.prepare(
      `SELECT actor_user_id, resource_id FROM audit_events WHERE action = 'payroll-mapping.create' ORDER BY resource_id`,
    ).all<{ actor_user_id: string; resource_id: string }>();
    expect(audit.results).toEqual([
      { actor_user_id: DEMO.admin, resource_id: '1' },
      { actor_user_id: DEMO.admin, resource_id: '2' },
    ]);
  });

  it('refuses a save based on an older version, and an effective date not after the latest', async () => {
    await saved(mapping());
    // Another administrator saved version 1 while this one still saw none.
    expect(
      await problem(await save(admin, mapping({ effectiveFrom: '2026-06-08' }))),
    ).toMatchObject({
      status: 409,
      reason: 'stale-version',
    });
    expect(
      await problem(await save(admin, mapping({ basedOnVersion: 2, effectiveFrom: '2026-06-08' }))),
    ).toMatchObject({ status: 409, reason: 'stale-version' });
    expect(
      await problem(await save(admin, mapping({ basedOnVersion: 1, effectiveFrom: '2026-05-25' }))),
    ).toMatchObject({ status: 422, field: 'effectiveFrom', reason: 'not-after-latest' });
    expect(
      await problem(await save(admin, mapping({ basedOnVersion: 1, effectiveFrom: '2026-06-09' }))),
    ).toMatchObject({ status: 422, field: 'effectiveFrom', reason: 'monday' });
    expect(
      await problem(
        await save(
          admin,
          mapping({
            basedOnVersion: 1,
            effectiveFrom: '2026-06-08',
            codes: { worked: '=SUM(A1)' },
          }),
        ),
      ),
    ).toMatchObject({ status: 422, field: 'codes.worked', reason: 'characters' });
    expect(
      await problem(await save(admin, mapping({ mutationId: 'not-a-uuid', basedOnVersion: 1 }))),
    ).toMatchObject({ status: 422, field: 'mutationId' });
    const count = await env.DB.prepare('SELECT count(*) AS n FROM payroll_mappings').first<{
      n: number;
    }>();
    expect(count?.n).toBe(1);
  });
});

describe('a payroll week', () => {
  it('uses the version in force on its Monday, or a named one to build an earlier file again', async () => {
    await saved(mapping());
    await saved(mapping({ basedOnVersion: 1, effectiveFrom: '2026-06-08', formatName: 'Second' }));
    const at = async (query: string) =>
      (await json<PayrollWeek>(await week(query))).mapping?.version ?? null;
    expect(await at('week=2026-05-18')).toBeNull();
    expect(await at('week=2026-05-25')).toBe(1);
    expect(await at('week=2026-06-01')).toBe(1);
    expect(await at('week=2026-06-08')).toBe(2);
    expect(await at('week=2026-06-08&version=1')).toBe(1);
    expect((await week('week=2026-06-08&version=9')).status).toBe(404);
    expect((await week('week=2026-06-08&version=one')).status).toBe(422);
    expect((await week('week=2026-06-02')).status).toBe(422);
  });

  it('carries approved snapshots and approved absence days, and holds back weeks not approved', async () => {
    // Robin: Monday 08:00–16:30 and Tuesday 22:00–06:00 at Harbour Lane, approved.
    await insertEvents(WORKER.robin, [
      ['start', '2026-06-01T06:00:00.000Z', HARBOUR],
      ['stop', '2026-06-01T14:30:00.000Z', null],
      ['start', '2026-06-02T20:00:00.000Z', HARBOUR],
      ['stop', '2026-06-03T04:00:00.000Z', null],
    ]);
    // Kim: two hours on Monday, not approved.
    await insertEvents(WORKER.kim, [
      ['start', '2026-06-01T06:00:00.000Z', HARBOUR],
      ['stop', '2026-06-01T08:00:00.000Z', null],
    ]);
    const list = await json<{ timesheets: { workerId: string; revision: string }[] }>(
      await call(`/api/v1/timesheets?week=${WEEK}`, { cookie: admin }),
    );
    const robinRow = list.timesheets.find((row) => row.workerId === WORKER.robin);
    expect(
      (
        await call('/api/v1/timesheets/approve', {
          method: 'POST',
          cookie: admin,
          body: { workerId: WORKER.robin, week: WEEK, revision: robinRow?.revision },
        })
      ).status,
    ).toBe(200);
    const robinHoliday = await insertRequest(WORKER.robin, 'approved', 'holiday', [
      ['2026-06-05', '00:00', '24:00', 1440],
    ]);
    const samTraining = await insertRequest(WORKER.sam, 'approved', 'training', [
      ['2026-06-03', '08:00', '12:00', 240],
      ['2026-06-04', '00:00', '24:00', 1440],
    ]);
    // Refused and cancelled requests, and days outside the week, are not payroll.
    await insertRequest(WORKER.sam, 'refused', 'holiday', [['2026-06-02', '00:00', '24:00', 1440]]);
    await insertRequest(WORKER.kim, 'cancelled', 'holiday', [
      ['2026-06-02', '00:00', '24:00', 1440],
    ]);
    await insertRequest(WORKER.sam, 'approved', 'holiday', [
      ['2026-06-08', '00:00', '24:00', 1440],
    ]);

    const response = await week(`week=${WEEK}`);
    expect(response.status).toBe(200);
    const body = await json<PayrollWeek>(response);
    expect(body).toMatchObject({ week: WEEK, timeZone: 'Europe/Brussels', mapping: null });
    const by = new Map(body.workers.map((worker) => [worker.workerId, worker]));
    expect(by.get(WORKER.robin)).toMatchObject({
      workerName: 'Robin Worker (demo)',
      timesheet: 'approved',
      revision: robinRow?.revision,
      dailyMs: [8.5 * 3_600_000, 8 * 3_600_000, 0, 0, 0, 0, 0],
      totalMs: 16.5 * 3_600_000,
      // Tuesday 22:00 to 06:00 counts on Tuesday.
      night: { from20Ms: [0, 0, 0, 0, 0, 0, 0], from22Ms: [0, 8 * 3_600_000, 0, 0, 0, 0, 0] },
      absences: [
        {
          requestId: robinHoliday,
          date: '2026-06-05',
          category: 'holiday',
          constructionCatchUp: false,
          startsAt: '00:00',
          endsAt: '24:00',
          minutes: 1440,
        },
      ],
    });
    expect(by.get(WORKER.kim)).toMatchObject({
      timesheet: 'not-approved',
      dailyMs: null,
      totalMs: null,
      absences: [],
    });
    expect(by.get(WORKER.sam)).toMatchObject({
      timesheet: 'no-time',
      dailyMs: null,
      absences: [
        { requestId: samTraining, date: '2026-06-03', category: 'training', minutes: 240 },
        { requestId: samTraining, date: '2026-06-04', category: 'training', minutes: 1440 },
      ],
    });
  });
});

describe('the agency-worker choice (ADR 0038, amendment of 3 December 2026)', () => {
  const policy = (cookie: string, body?: Record<string, unknown>) =>
    call(
      '/api/v1/payroll-policy',
      body === undefined ? { cookie } : { method: 'PUT', cookie, body },
    );

  it('is for administrators only, starts on leave-out and is saved against the version read', async () => {
    for (const cookie of [await signIn(DEMO.supervisor), await signIn(DEMO.employee)]) {
      expect((await policy(cookie)).status).toBe(403);
      expect((await policy(cookie, { agencyWorkers: 'include', version: 0 })).status).toBe(403);
    }
    expect((await call('/api/v1/payroll-policy')).status).toBe(401);
    expect(await json(await policy(admin))).toEqual({ agencyWorkers: 'leave-out', version: 0 });

    expect(await problem(await policy(admin, { agencyWorkers: 'drop', version: 0 }))).toMatchObject(
      { status: 422, field: 'agencyWorkers' },
    );
    expect(await problem(await policy(admin, { agencyWorkers: 'mark' }))).toMatchObject({
      status: 422,
      field: 'version',
    });

    const saved = await policy(admin, { agencyWorkers: 'mark', version: 0 });
    expect(saved.status).toBe(200);
    expect(await json(saved)).toEqual({ agencyWorkers: 'mark', version: 1 });
    // A second save on the version first read is refused; the stored choice stays.
    expect(
      await problem(await policy(admin, { agencyWorkers: 'include', version: 0 })),
    ).toMatchObject({ status: 409, reason: 'stale-version' });
    expect(await json(await policy(admin))).toEqual({ agencyWorkers: 'mark', version: 1 });
    expect((await policy(admin, { agencyWorkers: 'include', version: 1 })).status).toBe(200);

    const audits = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'payroll-policy.update' ORDER BY occurred_at, metadata",
    ).all<{ metadata: string }>();
    expect(audits.results.map((row) => JSON.parse(row.metadata) as unknown)).toEqual([
      { agencyWorkers: 'mark', version: 1 },
      { agencyWorkers: 'include', version: 2 },
    ]);
  });

  it('sends the choice in force and each worker’s engagements with the agency flag', async () => {
    const created = await call('/api/v1/employers', {
      method: 'POST',
      cookie: admin,
      body: { displayName: 'Example Temp Agency (demo)', temporaryAgency: true },
    });
    expect(created.status).toBe(201);
    const agency = (await json<{ id: string }>(created)).id;
    const hired = await call('/api/v1/workers', {
      method: 'POST',
      cookie: admin,
      body: {
        displayName: 'Pat Placed (demo, no login)',
        employerId: agency,
        startsOn: '2026-05-04',
      },
    });
    expect(hired.status).toBe(201);
    const placed = (await json<{ id: string }>(hired)).id;
    const snapshot = JSON.stringify({ dailyMs: [8 * 3_600_000], totalMs: 8 * 3_600_000 });
    await env.DB.prepare(
      `INSERT INTO timesheets (worker_id, week_start, state, revision, approved_by, approved_at, snapshot, version, updated_at)
       VALUES (?, ?, 'approved', 'r1', ?, '2026-06-08T07:00:00.000Z', ?, 1, '2026-06-08T07:00:00.000Z')`,
    )
      .bind(placed, WEEK, DEMO.admin, snapshot)
      .run();

    const first = await json<PayrollWeek & { agencyWorkers: string }>(await week(`week=${WEEK}`));
    expect(first.agencyWorkers).toBe('leave-out');
    const pat = first.workers.find((w) => w.workerId === placed) as
      (PayrollWorker & { engagements: unknown[] }) | undefined;
    expect(pat?.engagements).toEqual([
      {
        employerId: agency,
        employerName: 'Example Temp Agency (demo)',
        temporaryAgency: true,
        startsOn: '2026-05-04',
        endsOn: null,
      },
    ]);

    await policy(admin, { agencyWorkers: 'include', version: 0 });
    const second = await json<{ agencyWorkers: string }>(await week(`week=${WEEK}`));
    expect(second.agencyWorkers).toBe('include');
  });
});

// ADR 0024 and ADR 0023, amendments of 5 December 2026: public holidays and rest days inside a
// holiday. The server sends the calendar and the PC 124 mark; the browser decides each line.
describe('days that are not holiday days', () => {
  const dayOff = (kind: string, name: string, date: string) => ({
    id: crypto.randomUUID(),
    kind,
    name,
    startsOn: date,
    endsOn: date,
    origin: 'Synthetic calendar (test)',
  });

  it('sends the week’s company days off without their origin, and each worker’s PC 124 mark', async () => {
    await insertRequest(WORKER.robin, 'approved', 'holiday', [
      ['2026-06-04', '00:00', '24:00', 1440],
      ['2026-06-05', '00:00', '24:00', 1440],
    ]);
    await insertRequest(WORKER.kim, 'approved', 'holiday', [
      ['2026-06-05', '00:00', '24:00', 1440],
    ]);
    const added = await call('/api/v1/calendar/entries', {
      method: 'POST',
      cookie: admin,
      body: {
        entries: [
          dayOff('public-holiday', 'Example holiday', '2026-06-04'),
          dayOff('rest-day', 'Example rest day', '2026-06-05'),
          dayOff('rest-day', 'Next week', '2026-06-08'),
        ],
      },
    });
    expect(added.status).toBe(201);
    const marked = await call(`/api/v1/workers/${WORKER.robin}/safety-profile`, {
      method: 'PUT',
      cookie: admin,
      body: { pc124BlueCollar: true },
    });
    expect(marked.status).toBe(200);

    const read = await json<PayrollWeek>(await week(`week=${WEEK}`));
    expect(read.daysOff.map(({ kind, name, startsOn }) => [kind, name, startsOn])).toEqual([
      ['public-holiday', 'Example holiday', '2026-06-04'],
      ['rest-day', 'Example rest day', '2026-06-05'],
    ]);
    expect(read.daysOff.every((entry) => !('origin' in entry))).toBe(true);
    const byId = new Map(read.workers.map((w) => [w.workerId, w]));
    expect(byId.get(WORKER.robin)?.pc124BlueCollar).toBe(true);
    expect(byId.get(WORKER.kim)?.pc124BlueCollar).toBe(false);
    // The stored days keep their category: the browser moves a day to its line kind.
    expect(byId.get(WORKER.robin)?.absences.map((day) => day.category)).toEqual([
      'holiday',
      'holiday',
    ]);
    // Still for administrators only.
    for (const cookie of [await signIn(DEMO.supervisor), await signIn(DEMO.employee)])
      expect((await week(`week=${WEEK}`, cookie)).status).toBe(403);
  });

  it('saves codes for the public-holiday and rest-day kinds and replays the same save', async () => {
    const body = mapping({
      codes: {
        worked: 'EX-WORK',
        holiday: 'EX-HOL',
        'public-holiday': 'EX-PH',
        'rest-day': 'EX-RD',
      },
    });
    const first = await saved(body);
    expect(first.codes).toMatchObject({
      holiday: 'EX-HOL',
      'public-holiday': 'EX-PH',
      'rest-day': 'EX-RD',
      training: null,
    });
    const again = await save(admin, body);
    expect(again.status).toBe(200);
    expect(await json(again)).toMatchObject({ mapping: { version: 1 }, replayed: true });
    expect(
      await problem(
        await save(admin, { ...body, codes: { worked: 'EX-WORK', 'rest-day': 'EX-OTHER' } }),
      ),
    ).toMatchObject({ status: 409, reason: 'mutation-reused' });
    expect(
      await problem(await save(admin, mapping({ codes: { 'rest-day': '=SUM(A1)' } }))),
    ).toMatchObject({ status: 422, field: 'codes.rest-day' });
  });

  it('reads a version saved before the new kinds existed as leaving them unmapped', async () => {
    await env.DB.prepare(
      `INSERT INTO payroll_mappings (version, effective_from, format_name, codes, mutation_id, created_at)
       VALUES (1, '2026-05-25', 'Older format', ?, ?, '2026-05-20T09:00:00.000Z')`,
    )
      .bind(JSON.stringify({ worked: 'EX-WORK', holiday: 'EX-HOL' }), crypto.randomUUID())
      .run();
    const read = await json<PayrollWeek>(await week(`week=${WEEK}`));
    expect(read.mapping?.codes).toMatchObject({
      worked: 'EX-WORK',
      holiday: 'EX-HOL',
      'public-holiday': null,
      'rest-day': null,
    });
  });
});
