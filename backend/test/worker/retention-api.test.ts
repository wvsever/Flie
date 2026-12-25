import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { firstKeptWeek } from '../../src/domain/retention';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const DAY = 86_400_000;

async function runMaintenance(): Promise<void> {
  const controller: ScheduledController = {
    cron: '17 3 * * *',
    scheduledTime: Date.now(),
    noRetry: () => undefined,
  };
  await worker.scheduled(controller, workerEnv());
}

let sequence = 0;

/**
 * One shift on the Tuesday of a week, with a pending site linked later, a
 * reviewer's added break and resume, and (when approved) the approved
 * timesheet and its approval record.
 */
async function week(monday: string, approved: boolean): Promise<{ start: string }> {
  const tuesday = addDays(monday, 1);
  const start = crypto.randomUUID();
  const at = (time: string): string => `${tuesday}T${time}:00.000Z`;
  const event = (id: string, type: string, time: string): D1PreparedStatement => {
    sequence += 1;
    return env.DB.prepare(
      'INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, ?, ?, ?, ?, NULL, ?)',
    ).bind(id, ROBIN, sequence, type, at(time), at(time), DEMO.employee);
  };
  const statements = [
    event(start, 'start', '07:00'),
    event(crypto.randomUUID(), 'stop', '15:00'),
    env.DB.prepare(
      "INSERT INTO time_corrections (id, event_id, kind, worksite_id, actor_user_id, reason, created_at) VALUES (?, ?, 'link-site', ?, ?, '', ?)",
    ).bind(crypto.randomUUID(), start, HARBOUR, DEMO.supervisor, at('16:00')),
    ...['break', 'resume'].map((type, index) =>
      env.DB.prepare(
        "INSERT INTO time_adjustments (id, worker_id, kind, event_type, occurred_at, worksite_id, target_event_id, reason, actor_user_id, created_at) VALUES (?, ?, 'add', ?, ?, NULL, NULL, 'Forgot (demo)', ?, ?)",
      ).bind(
        crypto.randomUUID(),
        ROBIN,
        type,
        at(index === 0 ? '11:00' : '11:30'),
        DEMO.supervisor,
        at('16:00'),
      ),
    ),
    env.DB.prepare(
      "INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata) VALUES (?, ?, 'time.recorded', 'time-event', ?, ?, '{}')",
    ).bind(crypto.randomUUID(), DEMO.employee, start, at('07:00')),
  ];
  if (approved)
    statements.push(
      env.DB.prepare(
        "INSERT INTO timesheets (worker_id, week_start, state, revision, approved_by, approved_at, snapshot, version, updated_at) VALUES (?, ?, 'approved', 'r1', ?, ?, '{}', 1, ?)",
      ).bind(ROBIN, monday, DEMO.admin, at('17:00'), at('17:00')),
      env.DB.prepare(
        "INSERT INTO timesheet_approvals (id, worker_id, week_start, sequence, revision, snapshot, approved_by, approved_at) VALUES (?, ?, ?, 1, 'r1', '{}', ?, ?)",
      ).bind(crypto.randomUUID(), ROBIN, monday, DEMO.admin, at('17:00')),
    );
  await env.DB.batch(statements);
  return { start };
}

async function count(table: string, where = '1 = 1', ...values: unknown[]): Promise<number> {
  const row = await env.DB.prepare(`SELECT count(*) AS n FROM ${table} WHERE ${where}`)
    .bind(...values)
    .first<{ n: number }>();
  return row?.n ?? 0;
}

const weeksOfRobin = async (): Promise<string[]> =>
  (
    await env.DB.prepare(
      'SELECT DISTINCT substr(occurred_at, 1, 10) AS day FROM time_events WHERE worker_id = ? ORDER BY day',
    )
      .bind(ROBIN)
      .all<{ day: string }>()
  ).results.map((row) => addDays(row.day, -1));

async function setYears(admin: string, years: number | null): Promise<void> {
  const { version } = await json<{ version: number }>(
    await call('/api/v1/retention-policy', { cookie: admin }),
  );
  const saved = await call('/api/v1/retention-policy', {
    method: 'PUT',
    cookie: admin,
    body: { timeRecordYears: years, version },
  });
  expect(saved.status).toBe(200);
}

const UNSET = {
  timeRecordYears: null,
  planYears: null,
  workOrderYears: null,
  auditYears: null,
  endedRecordYears: null,
  officialSubmissionYears: null,
  mileageYears: null,
  receiptYears: 7,
  coordinatorLinkDays: 365,
};

let admin = '';
const today = (): string => localDateIn(new Date(), 'Europe/Brussels');

beforeEach(async () => {
  await resetDatabase();
  sequence = 0;
  admin = await signIn(DEMO.admin);
});

describe('retention policy', () => {
  it('is unset by default, saves with a version and an audit event, and can be cleared', async () => {
    const before = await json<{ timeRecordYears: number | null; version: number }>(
      await call('/api/v1/retention-policy', { cookie: admin }),
    );
    expect(before).toEqual({ ...UNSET, version: 0 });
    const saved = await call('/api/v1/retention-policy', {
      method: 'PUT',
      cookie: admin,
      body: { timeRecordYears: 5, version: 0 },
    });
    expect(await json(saved)).toEqual({ ...UNSET, timeRecordYears: 5, version: 1 });
    const stale = await call('/api/v1/retention-policy', {
      method: 'PUT',
      cookie: admin,
      body: { timeRecordYears: 6, version: 0 },
    });
    expect(stale.status).toBe(409);
    await setYears(admin, null);
    expect(await json(await call('/api/v1/retention-policy', { cookie: admin }))).toEqual({
      ...UNSET,
      version: 2,
    });
    expect(await count('audit_events', "action = 'retention-policy.update'")).toBe(2);
  });

  it('refuses periods outside 1 to 30 whole years, and anyone but administrators', async () => {
    for (const timeRecordYears of [0, 31, 2.5, '5', false])
      expect(
        (
          await call('/api/v1/retention-policy', {
            method: 'PUT',
            cookie: admin,
            body: { timeRecordYears, version: 0 },
          })
        ).status,
      ).toBe(422);
    for (const userId of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(userId);
      expect((await call('/api/v1/retention-policy', { cookie })).status).toBe(403);
      expect(
        (
          await call('/api/v1/retention-policy', {
            method: 'PUT',
            cookie,
            body: { timeRecordYears: 1, version: 0 },
          })
        ).status,
      ).toBe(403);
    }
    expect((await call('/api/v1/retention-policy', {})).status).toBe(401);
  });
});

describe('nightly time-record sweep', () => {
  it('deletes nothing while the period is unset, however old the records', async () => {
    const kept = firstKeptWeek(today(), 1);
    await week(addDays(kept, -7 * 520), true);
    await runMaintenance();
    expect(await count('time_events')).toBe(2);
    expect(await count('timesheets')).toBe(1);
    expect(await count('audit_events', "action = 'retention.sweep'")).toBe(0);
  });

  it('deletes the approved week before the boundary with everything about it, and keeps the boundary week', async () => {
    const kept = firstKeptWeek(today(), 1);
    const old = await week(addDays(kept, -7), true);
    await week(kept, true);
    await setYears(admin, 1);
    await runMaintenance();

    expect(await weeksOfRobin()).toEqual([kept]);
    expect(await count('timesheets')).toBe(1);
    expect(await count('timesheets', 'week_start = ?', kept)).toBe(1);
    expect(await count('timesheet_approvals')).toBe(1);
    expect(await count('time_corrections')).toBe(1);
    expect(await count('time_adjustments')).toBe(2);
    expect(await count('audit_events', 'resource_id = ?', old.start)).toBe(0);
    const sweep = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'retention.sweep'",
    ).first<{ metadata: string }>();
    expect(JSON.parse(sweep?.metadata ?? '{}')).toMatchObject({
      events: 2,
      corrections: 1,
      adjustments: 2,
      timesheets: 1,
      approvals: 1,
      auditEvents: 1,
      blockedWorkers: 0,
      firstKeptWeek: kept,
      years: 1,
    });
    // No worker identifiers or times in the sweep record.
    expect(sweep?.metadata).not.toContain(ROBIN);
  });

  it('deletes agency invoice lines of the weeks that go, with their audit events (BC15)', async () => {
    const kept = firstKeptWeek(today(), 1);
    const old = addDays(kept, -7);
    await week(old, true);
    await week(kept, true);
    const agency = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d09';
    const [oldLine, keptLine] = [crypto.randomUUID(), crypto.randomUUID()];
    const at = new Date().toISOString();
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO employers (id, display_name, temporary_agency, created_at, updated_at) VALUES (?, 'Example Temp Agency (demo)', 1, ?, ?)",
      ).bind(agency, at, at),
      ...[
        [oldLine, old],
        [keptLine, kept],
      ].flatMap(([id, monday]) => [
        env.DB.prepare(
          "INSERT INTO agency_invoice_lines (id, employer_id, week_start, worker_id, invoice_reference, invoiced_minutes, created_at, updated_at) VALUES (?, ?, ?, ?, 'SYNTH-INV', 480, ?, ?)",
        ).bind(id, agency, monday, ROBIN, at, at),
        env.DB.prepare(
          "INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata) VALUES (?, ?, 'agency-invoice.line-added', 'agency-invoice-line', ?, ?, '{}')",
        ).bind(crypto.randomUUID(), DEMO.admin, id, at),
        env.DB.prepare(
          "INSERT INTO travel_days (id, worker_id, travel_date, role, kilometre_tenths, created_at) VALUES (?, ?, ?, 'own', 420, ?)",
        ).bind(id, ROBIN, monday, at),
        env.DB.prepare(
          "INSERT INTO supplement_hours (id, worker_id, work_date, supplement, case_no, minutes, created_at) VALUES (?, ?, ?, 'trenches', 0, 60, ?)",
        ).bind(id, ROBIN, monday, at),
        // Confirmed team work of the same weeks (BC51).
        env.DB.prepare(
          "INSERT INTO team_work_days (id, worksite_id, work_date, outcome, task, confirmed_by, confirmed_at) VALUES (?, ?, ?, 'team', 'Formwork (demo)', ?, ?)",
        ).bind(id, HARBOUR, monday, DEMO.admin, at),
        env.DB.prepare(
          'INSERT INTO team_work_members (team_work_id, worker_id, minutes) VALUES (?, ?, 480)',
        ).bind(id, ROBIN),
      ]),
    ]);
    await setYears(admin, 1);
    await runMaintenance();

    expect(await count('travel_days', 'id = ?', oldLine)).toBe(0);
    expect(await count('travel_days', 'id = ?', keptLine)).toBe(1);
    expect(await count('supplement_hours', 'id = ?', oldLine)).toBe(0);
    expect(await count('supplement_hours', 'id = ?', keptLine)).toBe(1);
    expect(await count('team_work_days', 'id = ?', oldLine)).toBe(0);
    expect(await count('team_work_members', 'team_work_id = ?', keptLine)).toBe(1);
    expect(await count('agency_invoice_lines', 'id = ?', oldLine)).toBe(0);
    expect(await count('agency_invoice_lines', 'id = ?', keptLine)).toBe(1);
    expect(await count('audit_events', 'resource_id = ?', oldLine)).toBe(0);
    expect(await count('audit_events', 'resource_id = ?', keptLine)).toBe(1);
    const sweep = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'retention.sweep'",
    ).first<{ metadata: string }>();
    expect(JSON.parse(sweep?.metadata ?? '{}')).toMatchObject({
      agencyInvoiceLines: 1,
      travelDays: 1,
      supplementHours: 1,
      teamWork: 1,
    });
  });

  it('never deletes a week that is not approved, nor anything after it', async () => {
    const kept = firstKeptWeek(today(), 1);
    await week(addDays(kept, -7 * 30), true);
    const unapproved = addDays(kept, -7 * 20);
    await week(unapproved, false);
    await week(addDays(kept, -7 * 10), true);
    await setYears(admin, 1);
    await runMaintenance();

    expect(await weeksOfRobin()).toEqual([unapproved, addDays(kept, -7 * 10)]);
    expect(await count('timesheets')).toBe(1);
    expect(await count('time_adjustments')).toBe(4);
    const sweep = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'retention.sweep'",
    ).first<{ metadata: string }>();
    expect(JSON.parse(sweep?.metadata ?? '{}')).toMatchObject({ events: 2, blockedWorkers: 1 });
  });

  it('is safe to repeat: a second run deletes nothing more and is recorded again', async () => {
    const kept = firstKeptWeek(today(), 1);
    await week(addDays(kept, -14), true);
    await week(kept, true);
    await setYears(admin, 1);
    await runMaintenance();
    const after = await weeksOfRobin();
    await runMaintenance();
    expect(await weeksOfRobin()).toEqual(after);
    const sweeps = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'retention.sweep' ORDER BY rowid",
    ).all<{ metadata: string }>();
    expect(
      sweeps.results.map((row) => (JSON.parse(row.metadata) as { events: number }).events),
    ).toEqual([2, 0]);
  });

  it('keeps today’s time as it was for the worker and the review', async () => {
    const kept = firstKeptWeek(today(), 1);
    await week(addDays(kept, -7), true);
    await setYears(admin, 1);
    const robin = await signIn(DEMO.employee);
    const before = await json(await call('/api/v1/me/time', { cookie: robin }));
    await runMaintenance();
    expect(await json(await call('/api/v1/me/time', { cookie: robin }))).toEqual(before);
  });
});

describe('sessions and invitations', () => {
  it('deletes expired and revoked sessions and spent invitations after 30 days', async () => {
    const past = new Date(Date.now() - DAY).toISOString();
    const future = new Date(Date.now() + DAY).toISOString();
    const longAgo = new Date(Date.now() - 40 * DAY).toISOString();
    const recently = new Date(Date.now() - 5 * DAY).toISOString();
    const session = (expires: string, revoked: string | null): D1PreparedStatement =>
      env.DB.prepare(
        'INSERT INTO sessions (id_hash, user_id, created_at, expires_at, revoked_at) VALUES (?, ?, ?, ?, ?)',
      ).bind(crypto.randomUUID(), DEMO.employee, longAgo, expires, revoked);
    const invitation = (state: string, expires: string, updated: string): D1PreparedStatement =>
      env.DB.prepare(
        "INSERT INTO invitations (id, token_hash, display_name, role, state, expires_at, invited_by, created_at, updated_at) VALUES (?, ?, 'Invitee (demo)', 'employee', ?, ?, ?, ?, ?)",
      ).bind(
        crypto.randomUUID(),
        crypto.randomUUID(),
        state,
        expires,
        DEMO.admin,
        longAgo,
        updated,
      );
    const sessionsBefore = await count('sessions');
    const invitationsBefore = await count('invitations');
    await env.DB.batch([
      session(past, null),
      session(future, past),
      invitation('accepted', future, longAgo),
      invitation('revoked', future, longAgo),
      invitation('pending', longAgo, longAgo),
      invitation('pending', recently, recently),
      invitation('accepted', future, recently),
    ]);
    await runMaintenance();
    expect(await count('sessions')).toBe(sessionsBefore);
    expect(await count('invitations')).toBe(invitationsBefore + 2);
    // The administrator's own live session still works.
    expect((await call('/api/v1/session', { cookie: admin })).status).toBe(200);
  });
});
