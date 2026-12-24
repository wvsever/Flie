import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';
import { mentions } from '../support/mentions';

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const EMPLOYER = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const NAME = 'Jordan Leaver (synthetic)';
// A Monday long enough ago to be safely in the past, with a Tuesday shift in it.
const WEEK = '2026-03-02';
const DAY = 86_400_000;

interface Person {
  readonly userId: string;
  readonly workerId: string;
  readonly orderId: string;
  readonly photoKey: string;
}

/** A former worker with a record in every table that can hold personal data, all of it settled. */
async function formerWorker(): Promise<Person> {
  const userId = crypto.randomUUID();
  const workerId = crypto.randomUUID();
  const orderId = crypto.randomUUID();
  const photoKey = `photos/${crypto.randomUUID()}`;
  const start = crypto.randomUUID();
  const at = '2026-03-03T07:00:00.000Z';
  const past = new Date(Date.now() - DAY).toISOString();
  await env.FILES.put(photoKey, new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3]));
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO users (id, display_name, role, status, oidc_issuer, oidc_subject, created_at, updated_at, deactivated_at) VALUES (?, ?, 'employee', 'deactivated', 'https://id.example.invalid', ?, ?, ?, ?)",
    ).bind(userId, NAME, `subject-${userId}`, at, at, at),
    env.DB.prepare(
      'INSERT INTO workers (id, display_name, user_id, active, created_at, updated_at) VALUES (?, ?, ?, 0, ?, ?)',
    ).bind(workerId, NAME, userId, at, at),
    env.DB.prepare(
      "INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, '2026-01-05', '2026-03-31', ?, ?)",
    ).bind(crypto.randomUUID(), workerId, EMPLOYER, at, at),
    env.DB.prepare(
      "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, 'crew', '2026-01-05', '2026-03-31', ?, ?)",
    ).bind(crypto.randomUUID(), workerId, HARBOUR, at, at),
    env.DB.prepare(
      'INSERT INTO sessions (id_hash, user_id, created_at, expires_at, revoked_at) VALUES (?, ?, ?, ?, NULL)',
    ).bind(crypto.randomUUID(), userId, at, past),
    env.DB.prepare(
      "INSERT INTO invitations (id, token_hash, display_name, role, state, expires_at, invited_by, accepted_user_id, created_at, updated_at) VALUES (?, ?, ?, 'employee', 'accepted', ?, ?, ?, ?, ?)",
    ).bind(crypto.randomUUID(), crypto.randomUUID(), NAME, at, DEMO.admin, userId, at, at),
    env.DB.prepare(
      "INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, 1, 'start', ?, ?, NULL, ?)",
    ).bind(start, workerId, at, at, userId),
    env.DB.prepare(
      "INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, 2, 'stop', '2026-03-03T15:00:00.000Z', '2026-03-03T15:00:00.000Z', NULL, ?)",
    ).bind(crypto.randomUUID(), workerId, userId),
    env.DB.prepare(
      "INSERT INTO time_corrections (id, event_id, kind, worksite_id, actor_user_id, reason, created_at) VALUES (?, ?, 'link-site', ?, ?, '', ?)",
    ).bind(crypto.randomUUID(), start, HARBOUR, DEMO.supervisor, at),
    env.DB.prepare(
      "INSERT INTO time_adjustments (id, worker_id, kind, event_type, occurred_at, worksite_id, target_event_id, reason, actor_user_id, created_at) VALUES (?, ?, 'add', 'break', '2026-03-03T11:00:00.000Z', NULL, NULL, 'Forgot (demo)', ?, ?)",
    ).bind(crypto.randomUUID(), workerId, DEMO.supervisor, at),
    env.DB.prepare(
      "INSERT INTO timesheets (worker_id, week_start, state, revision, approved_by, approved_at, snapshot, version, updated_at) VALUES (?, ?, 'approved', 'r1', ?, ?, ?, 1, ?)",
    ).bind(
      workerId,
      WEEK,
      DEMO.admin,
      at,
      JSON.stringify({
        dailyMs: [0, 28_800_000, 0, 0, 0, 0, 0],
        totalMs: 28_800_000,
        workerName: NAME,
      }),
      at,
    ),
    env.DB.prepare(
      "INSERT INTO timesheet_approvals (id, worker_id, week_start, sequence, revision, snapshot, approved_by, approved_at) VALUES (?, ?, ?, 1, 'r1', ?, ?, ?)",
    ).bind(
      crypto.randomUUID(),
      workerId,
      WEEK,
      JSON.stringify({ totalMs: 28_800_000, workerName: NAME }),
      DEMO.admin,
      at,
    ),
    env.DB.prepare(
      "INSERT INTO work_orders (id, worksite_id, title, planned_on, assignee_worker_id, state, created_by, created_at, updated_at) VALUES (?, ?, 'Gutter (demo)', '2026-03-03', ?, 'accepted', ?, ?, ?)",
    ).bind(orderId, HARBOUR, workerId, DEMO.admin, at, at),
    env.DB.prepare(
      "INSERT INTO work_order_photos (id, work_order_id, uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at, stored_at) VALUES (?, ?, ?, ?, 'image/jpeg', 7, ?, 'stored', ?, ?)",
    ).bind(crypto.randomUUID(), orderId, userId, photoKey, 'c'.repeat(64), at, at),
    env.DB.prepare(
      "INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, note, created_by, created_at) VALUES (?, ?, ?, '2026-03-03', '07:00', '15:00', '', ?, ?)",
    ).bind(crypto.randomUUID(), workerId, HARBOUR, DEMO.admin, at),
    env.DB.prepare(
      "INSERT INTO absences (id, worker_id, absence_date, starts_at, ends_at, reason, created_by, created_at) VALUES (?, ?, '2026-03-04', '08:00', '12:00', 'Unavailable', ?, ?)",
    ).bind(crypto.randomUUID(), workerId, DEMO.admin, at),
  ]);
  return { userId, workerId, orderId, photoKey };
}

async function erase(cookie: string, body: Record<string, unknown>): Promise<Response> {
  return call('/api/v1/privacy/erase', { method: 'POST', cookie, body });
}

async function count(sql: string, ...values: unknown[]): Promise<number> {
  return (
    (
      await env.DB.prepare(`SELECT count(*) AS n FROM ${sql}`)
        .bind(...values)
        .first<{ n: number }>()
    )?.n ?? 0
  );
}

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

describe('erasing a person', () => {
  it('removes the office’s records about them and ends their link as a mentor (ADRs 0141 to 0144)', async () => {
    const { workerId } = await formerWorker();
    const [claim, training] = [crypto.randomUUID(), crypto.randomUUID()];
    const at = '2026-03-03T07:00:00.000Z';
    const apprentice =
      "INSERT INTO apprentices (id, worker_id, mentor_worker_id, kind, starts_on, created_at, updated_at) VALUES (?, ?, ?, 'alternating', '2026-03-02', ?, ?)";
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO sick_pay_claims (id, worker_id, first_day, kind, created_at, updated_at) VALUES (?, ?, '2026-03-02', 'one-day', ?, ?)",
      ).bind(claim, workerId, at, at),
      env.DB.prepare(
        "INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata) VALUES (?, ?, 'sick-pay-claim.add', 'sick-pay-claim', ?, ?, '{}')",
      ).bind(crypto.randomUUID(), DEMO.admin, claim, at),
      env.DB.prepare(
        'INSERT INTO leave_allowances (id, worker_id, year, half_days, created_at, updated_at) VALUES (?, ?, 2026, 40, ?, ?)',
      ).bind(crypto.randomUUID(), workerId, at, at),
      env.DB.prepare(
        "INSERT INTO trainings (id, title, kind, formal, starts_on, ends_on, created_at, updated_at) VALUES (?, 'Height (demo)', 'weekday', 1, '2026-03-02', '2026-03-02', ?, ?)",
      ).bind(training, at, at),
      ...[workerId, ROBIN].map((id) =>
        env.DB.prepare(
          "INSERT INTO training_attendance (training_id, worker_id, training_date, minutes) VALUES (?, ?, '2026-03-02', 240)",
        ).bind(training, id),
      ),
      env.DB.prepare(apprentice).bind(crypto.randomUUID(), workerId, ROBIN, at, at),
      env.DB.prepare(apprentice).bind(crypto.randomUUID(), ROBIN, workerId, at, at),
    ]);
    expect((await erase(admin, { workerId, confirmName: NAME })).status).toBe(200);
    for (const table of ['sick_pay_claims', 'leave_allowances']) expect(await count(table)).toBe(0);
    expect(await count("audit_events WHERE resource_type = 'sick-pay-claim'")).toBe(0);
    expect(await count('trainings')).toBe(1);
    expect(await count('training_attendance WHERE worker_id = ?', ROBIN)).toBe(1);
    expect(await count('training_attendance')).toBe(1);
    expect(await count('apprentices')).toBe(1);
    expect(await count('apprentices WHERE worker_id = ? AND mentor_worker_id IS NULL', ROBIN)).toBe(
      1,
    );
  });

  it('replaces the name everywhere and removes what is only about them', async () => {
    const person = await formerWorker();
    expect(await mentions(NAME)).toBeGreaterThan(0);
    await env.DB.prepare(
      "INSERT INTO rate_limit_refusals (minute, kind, subject) VALUES ('2026-03-03T07:00:00.000Z', 'mutation', ?), ('2026-03-03T07:00:00.000Z', 'mutation', ?)",
    )
      .bind(person.userId, DEMO.employee)
      .run();
    await env.DB.prepare(
      "INSERT INTO worker_official_ids (worker_id, national_number_ciphertext, national_number_last4, updated_by, updated_at) VALUES (?, 'v1.c3ludGhldGlj.c2VhbGVk', '0172', ?, '2026-03-03T07:00:00.000Z')",
    )
      .bind(person.workerId, DEMO.admin)
      .run();
    await env.DB.prepare(
      "INSERT INTO working_time_arrangements (id, kind, worker_id, starts_on, reference, created_at) VALUES (?, 'saturday-agreement', ?, '2026-03-02', 'Signed copy on site (synthetic)', '2026-03-03T07:00:00.000Z')",
    )
      .bind(crypto.randomUUID(), person.workerId)
      .run();
    await env.DB.prepare(
      "INSERT INTO wage_categories (id, worker_id, category, starts_on, created_at) VALUES (?, ?, 'II', '2026-03-02', '2026-03-03T07:00:00.000Z')",
    )
      .bind(crypto.randomUUID(), person.workerId)
      .run();
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO supplement_hours (id, worker_id, work_date, supplement, case_no, minutes, created_at) VALUES (?, ?, '2026-03-02', 'trenches', 0, 90, '2026-03-03T07:00:00.000Z')",
      ).bind(crypto.randomUUID(), person.workerId),
      env.DB.prepare(
        "INSERT INTO own_tools (id, worker_id, trade, starts_on, created_at) VALUES (?, ?, 'bricklaying', '2026-03-02', '2026-03-03T07:00:00.000Z')",
      ).bind(crypto.randomUUID(), person.workerId),
      env.DB.prepare(
        "INSERT INTO worker_items (id, worker_id, kind, name, quantity, given_on, created_at, updated_at) VALUES (?, ?, 'key', 'Shed key (demo)', 1, '2026-03-02', '2026-03-03T07:00:00.000Z', '2026-03-03T07:00:00.000Z')",
      ).bind(crypto.randomUUID(), person.workerId),
      env.DB.prepare(
        "INSERT INTO privacy_log (id, kind, received_on, request_type, worker_id, note, created_at, updated_at) VALUES (?, 'request', '2026-03-02', 'erasure', ?, 'Asked by letter', '2026-03-03T07:00:00.000Z', '2026-03-03T07:00:00.000Z')",
      ).bind(crypto.randomUUID(), person.workerId),
    ]);
    await env.DB.prepare(
      "INSERT INTO travel_days (id, worker_id, travel_date, role, kilometre_tenths, created_at) VALUES (?, ?, '2026-03-02', 'train', 420, '2026-03-03T07:00:00.000Z')",
    )
      .bind(crypto.randomUUID(), person.workerId)
      .run();
    // Confirmed team work (BC51): a day with someone else stays without them, one alone goes.
    const [shared, alone] = [crypto.randomUUID(), crypto.randomUUID()];
    await env.DB.batch([
      ...[shared, alone].flatMap((id) => [
        env.DB.prepare(
          "INSERT INTO team_work_days (id, worksite_id, work_date, outcome, task, confirmed_by, confirmed_at) VALUES (?, ?, '2026-03-02', 'team', 'Formwork (demo)', ?, '2026-03-03T07:00:00.000Z')",
        ).bind(id, HARBOUR, DEMO.admin),
        env.DB.prepare(
          'INSERT INTO team_work_members (team_work_id, worker_id, minutes) VALUES (?, ?, 480)',
        ).bind(id, person.workerId),
      ]),
      env.DB.prepare(
        "INSERT INTO team_work_members (team_work_id, worker_id, minutes) VALUES (?, '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02', 480)",
      ).bind(shared),
      // What the company recorded of a part-time contract (BC55).
      env.DB.prepare(
        "UPDATE engagements SET part_time_schedule = 'variable', part_time_weekly_minutes = 1440, part_time_reference_months = 3 WHERE worker_id = ?",
      ).bind(person.workerId),
    ]);
    await env.DB.prepare(
      "INSERT INTO dossier_documents (id, worker_id, kind, reference, valid_from, created_at, updated_at) VALUES (?, ?, 'limosa', 'SYNTH-L1', '2026-03-02', '2026-03-03T07:00:00.000Z', '2026-03-03T07:00:00.000Z')",
    )
      .bind(crypto.randomUUID(), person.workerId)
      .run();
    // A snag they recorded and photographed (BC19): the photo goes, the snag stays.
    const snagId = crypto.randomUUID();
    const snagKey = `photos/${crypto.randomUUID()}`;
    await env.FILES.put(snagKey, new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 4, 5, 6]));
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO snags (id, worksite_id, location, description, state, recorded_by, recorded_at, updated_at) VALUES (?, ?, 'Hall (demo)', 'Paint chipped (demo)', 'open', ?, '2026-03-03T07:00:00.000Z', '2026-03-03T07:00:00.000Z')",
      ).bind(snagId, HARBOUR, person.userId),
      env.DB.prepare(
        "INSERT INTO snag_photos (id, snag_id, uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at, stored_at) VALUES (?, ?, ?, ?, 'image/jpeg', 7, ?, 'stored', '2026-03-03T07:00:00.000Z', '2026-03-03T07:00:00.000Z')",
      ).bind(crypto.randomUUID(), snagId, person.userId, snagKey, 'd'.repeat(64)),
    ]);
    await env.DB.prepare(
      "INSERT INTO safety_qualifications (id, worker_id, kind, reference, obtained_on, created_at, updated_at) VALUES (?, ?, 'first-aid', 'SYNTH-FA1', '2026-03-02', '2026-03-03T07:00:00.000Z', '2026-03-03T07:00:00.000Z')",
    )
      .bind(crypto.randomUUID(), person.workerId)
      .run();
    await env.DB.prepare(
      "INSERT INTO worker_safety_profiles (worker_id, pc124_blue_collar, sector_entry_on, updated_at) VALUES (?, 1, NULL, '2026-03-03T07:00:00.000Z')",
    )
      .bind(person.workerId)
      .run();
    // A weather stop they recorded and were stopped by (BC6): it stays, without them in its crew.
    const stopId = crypto.randomUUID();
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO weather_stops (id, worksite_id, stop_date, weather, stopped_at, recorded_by, recorded_at, updated_at) VALUES (?1, ?2, '2026-03-03', 'rain', '2026-03-03T09:00:00.000Z', ?3, '2026-03-03T09:00:00.000Z', '2026-03-03T09:00:00.000Z')",
      ).bind(stopId, HARBOUR, person.userId),
      env.DB.prepare(
        "INSERT INTO weather_stop_workers (stop_id, worker_id, planned) VALUES (?, ?, '[]')",
      ).bind(stopId, person.workerId),
    ]);
    const response = await erase(admin, {
      workerId: person.workerId,
      confirmName: ` ${NAME.toUpperCase()} `,
    });
    expect(response.status).toBe(200);
    expect(await json(response)).toEqual({
      workerLabel: 'Former worker 1',
      memberLabel: 'Former member 1',
      photosDeleted: 2,
    });
    expect(await count('snag_photos WHERE uploader_user_id = ?', person.userId)).toBe(0);
    expect(await count('snags WHERE id = ?', snagId)).toBe(1);
    expect(await env.FILES.get(snagKey)).toBeNull();

    expect(await mentions(NAME)).toBe(0);
    expect(await mentions('Jordan')).toBe(0);
    expect(
      await count(
        'users WHERE id = ? AND oidc_subject IS NULL AND erased_at IS NOT NULL',
        person.userId,
      ),
    ).toBe(1);
    expect(await count('sessions WHERE user_id = ?', person.userId)).toBe(0);
    expect(await count('invitations WHERE accepted_user_id = ?', person.userId)).toBe(0);
    expect(await count('absences WHERE worker_id = ?', person.workerId)).toBe(0);
    expect(await count('worker_official_ids WHERE worker_id = ?', person.workerId)).toBe(0);
    expect(await count('dossier_documents WHERE worker_id = ?', person.workerId)).toBe(0);
    expect(await count('working_time_arrangements WHERE worker_id = ?', person.workerId)).toBe(0);
    expect(await count('wage_categories WHERE worker_id = ?', person.workerId)).toBe(0);
    expect(await count('travel_days WHERE worker_id = ?', person.workerId)).toBe(0);
    expect(await count('supplement_hours WHERE worker_id = ?', person.workerId)).toBe(0);
    expect(await count('own_tools WHERE worker_id = ?', person.workerId)).toBe(0);
    expect(await count('worker_items WHERE worker_id = ?', person.workerId)).toBe(0);
    // Their privacy request keeps its dates, without what the office noted.
    expect(await count('privacy_log WHERE worker_id = ? AND note IS NULL', person.workerId)).toBe(
      1,
    );
    expect(await count('team_work_members WHERE worker_id = ?', person.workerId)).toBe(0);
    expect(await count('team_work_days WHERE id = ?', shared)).toBe(1);
    expect(await count('team_work_days WHERE id = ?', alone)).toBe(0);
    expect(
      await count(
        'engagements WHERE worker_id = ? AND (part_time_schedule IS NOT NULL OR part_time_weekly_minutes IS NOT NULL OR part_time_reference_months IS NOT NULL)',
        person.workerId,
      ),
    ).toBe(0);
    expect(await count('safety_qualifications WHERE worker_id = ?', person.workerId)).toBe(0);
    expect(await count('weather_stop_workers WHERE worker_id = ?', person.workerId)).toBe(0);
    expect(await count('weather_stops WHERE id = ?', stopId)).toBe(1);
    expect(await count('worker_safety_profiles WHERE worker_id = ?', person.workerId)).toBe(0);
    expect(await count('work_order_photos WHERE uploader_user_id = ?', person.userId)).toBe(0);
    // Minutes their changes hit a rate limit go; another member's stay.
    expect(await count('rate_limit_refusals WHERE subject = ?', person.userId)).toBe(0);
    expect(await count('rate_limit_refusals WHERE subject = ?', DEMO.employee)).toBe(1);
    expect(await env.FILES.get(person.photoKey)).toBeNull();
    // What others depend on stays, under the label.
    expect(await count('timesheets WHERE worker_id = ?', person.workerId)).toBe(1);
    expect(await count('timesheet_approvals WHERE worker_id = ?', person.workerId)).toBe(1);
    expect(await count('time_events WHERE worker_id = ?', person.workerId)).toBe(2);
    expect(await count('work_orders WHERE id = ?', person.orderId)).toBe(1);
    const csv = await (
      await call(`/api/v1/timesheets/export?week=${WEEK}`, { cookie: admin })
    ).text();
    expect(csv).toContain('Former worker 1');
    // The audit event says who erased whom by id and label, never by the old name.
    const audit = await env.DB.prepare(
      "SELECT actor_user_id, metadata FROM audit_events WHERE action = 'privacy.erase'",
    ).first<{ actor_user_id: string; metadata: string }>();
    expect(audit?.actor_user_id).toBe(DEMO.admin);
    expect(JSON.parse(audit?.metadata ?? '{}')).toEqual({
      userId: person.userId,
      workerId: person.workerId,
      workerLabel: 'Former worker 1',
      memberLabel: 'Former member 1',
    });
  });

  it("leaves other people's records exactly as they were", async () => {
    const person = await formerWorker();
    const snapshot = async (): Promise<string> =>
      JSON.stringify(
        await env.DB.batch(
          [
            'SELECT * FROM users WHERE id <> ?1 ORDER BY id',
            'SELECT * FROM workers WHERE id <> ?1 ORDER BY id',
            'SELECT * FROM time_events WHERE worker_id <> ?1 ORDER BY id',
            'SELECT * FROM timesheets WHERE worker_id <> ?1 ORDER BY worker_id, week_start',
            'SELECT * FROM shifts WHERE worker_id <> ?1 ORDER BY id',
          ].map((sql) =>
            env.DB.prepare(sql).bind(sql.includes('users') ? person.userId : person.workerId),
          ),
        ).then((results) => results.map((result) => result.results)),
      );
    const before = await snapshot();
    expect((await erase(admin, { workerId: person.workerId, confirmName: NAME })).status).toBe(200);
    expect(await snapshot()).toBe(before);
  });

  it('numbers each erased person, and refuses a repeat without changing anything', async () => {
    const first = await formerWorker();
    expect((await erase(admin, { userId: first.userId, confirmName: NAME })).status).toBe(200);
    const again = await erase(admin, { workerId: first.workerId, confirmName: 'Former worker 1' });
    expect(again.status).toBe(409);
    expect(await json(again)).toMatchObject({ reason: 'already-erased' });
    const second = await formerWorker();
    expect(
      await json(await erase(admin, { workerId: second.workerId, confirmName: NAME })),
    ).toMatchObject({
      workerLabel: 'Former worker 2',
    });
  });

  it("clears a site coordinator's link to them and keeps the company (BC23)", async () => {
    const person = await formerWorker();
    const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
    const at = '2026-03-03T07:00:00.000Z';
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO site_coordination (worksite_id, coordinator_company, coordinator_appointed_on, coordinator_worker_id, updated_at) VALUES (?, 'Example Safety Coordination (demo)', '2026-03-01', ?, ?)",
      ).bind(HARBOUR, person.workerId, at),
      env.DB.prepare(
        "INSERT INTO site_coordination (worksite_id, coordinator_company, coordinator_user_id, updated_at) VALUES (?, 'Example Safety Coordination (demo)', ?, ?)",
      ).bind(YARD, person.userId, at),
    ]);
    expect((await erase(admin, { workerId: person.workerId, confirmName: NAME })).status).toBe(200);
    const rows = await env.DB.prepare(
      'SELECT worksite_id, coordinator_company, coordinator_appointed_on, coordinator_worker_id, coordinator_user_id, version FROM site_coordination ORDER BY worksite_id',
    ).all();
    expect(rows.results).toEqual([
      {
        worksite_id: HARBOUR,
        coordinator_company: 'Example Safety Coordination (demo)',
        coordinator_appointed_on: '2026-03-01',
        coordinator_worker_id: null,
        coordinator_user_id: null,
        version: 2,
      },
      {
        worksite_id: YARD,
        coordinator_company: 'Example Safety Coordination (demo)',
        coordinator_appointed_on: null,
        coordinator_worker_id: null,
        coordinator_user_id: null,
        version: 2,
      },
    ]);
    // An erased person cannot be linked again.
    const relink = await call(`/api/v1/worksites/${HARBOUR}/coordination`, {
      method: 'PUT',
      cookie: admin,
      body: { version: 2, coordinatorWorkerId: person.workerId },
    });
    expect(relink.status).toBe(422);
    expect(await json(relink)).toMatchObject({
      field: 'coordinatorWorkerId',
      reason: 'unknown-person',
    });
  });

  it('keeps an erased worker and member read-only', async () => {
    const person = await formerWorker();
    await erase(admin, { workerId: person.workerId, confirmName: NAME });
    const rename = await call(`/api/v1/workers/${person.workerId}`, {
      method: 'PATCH',
      cookie: admin,
      body: { displayName: NAME, version: 2 },
    });
    expect(rename.status).toBe(409);
    const reactivate = await call(`/api/v1/members/${person.userId}/reactivate`, {
      method: 'POST',
      cookie: admin,
      body: { version: 2 },
    });
    expect(reactivate.status).toBe(409);
    const workers = await json<{ workers: { id: string; erased: boolean }[] }>(
      await call('/api/v1/workers', { cookie: admin }),
    );
    expect(workers.workers.find((worker) => worker.id === person.workerId)?.erased).toBe(true);
  });

  it('requires the name to be typed', async () => {
    const person = await formerWorker();
    for (const confirmName of [undefined, '', 'Someone else', 42]) {
      const response = await erase(admin, { workerId: person.workerId, confirmName });
      expect(response.status).toBe(422);
    }
    expect(await mentions(NAME)).toBeGreaterThan(0);
  });

  it('is for administrators only, and needs a known person', async () => {
    const person = await formerWorker();
    for (const userId of [DEMO.supervisor, DEMO.employee])
      expect(
        (await erase(await signIn(userId), { workerId: person.workerId, confirmName: NAME }))
          .status,
      ).toBe(403);
    expect(
      (await call('/api/v1/privacy/erase', { method: 'POST', body: { workerId: person.workerId } }))
        .status,
    ).toBe(401);
    expect((await erase(admin, { workerId: crypto.randomUUID(), confirmName: NAME })).status).toBe(
      404,
    );
    expect((await erase(admin, { workerId: 'not-a-uuid', confirmName: NAME })).status).toBe(422);
    expect(await mentions(NAME)).toBeGreaterThan(0);
  });
});

describe('what stops an erasure', () => {
  const today = new Date().toISOString().slice(0, 10);
  const cases: readonly [string, (person: Person) => D1PreparedStatement][] = [
    [
      'active-member',
      (p) => env.DB.prepare("UPDATE users SET status = 'active' WHERE id = ?").bind(p.userId),
    ],
    [
      'live-session',
      (p) =>
        env.DB.prepare(
          'INSERT INTO sessions (id_hash, user_id, created_at, expires_at, revoked_at) VALUES (?, ?, ?, ?, NULL)',
        ).bind(crypto.randomUUID(), p.userId, today, new Date(Date.now() + DAY).toISOString()),
    ],
    [
      'active-engagement',
      (p) =>
        env.DB.prepare('UPDATE engagements SET ends_on = NULL WHERE worker_id = ?').bind(
          p.workerId,
        ),
    ],
    [
      'active-assignment',
      (p) =>
        env.DB.prepare('UPDATE assignments SET ends_on = NULL WHERE worker_id = ?').bind(
          p.workerId,
        ),
    ],
    [
      'future-shift',
      (p) =>
        env.DB.prepare(
          "INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, note, created_by, created_at) VALUES (?, ?, ?, '2099-01-05', '07:00', '15:00', '', ?, ?)",
        ).bind(crypto.randomUUID(), p.workerId, HARBOUR, DEMO.admin, today),
    ],
    [
      'open-work-order',
      (p) =>
        env.DB.prepare("UPDATE work_orders SET state = 'completed' WHERE id = ?").bind(p.orderId),
    ],
    [
      'unapproved-week',
      (p) =>
        env.DB.prepare("UPDATE timesheets SET state = 'submitted' WHERE worker_id = ?").bind(
          p.workerId,
        ),
    ],
    [
      'unapproved-week',
      (p) =>
        env.DB.prepare(
          "INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, 3, 'start', '2026-03-10T07:00:00.000Z', '2026-03-10T07:00:00.000Z', NULL, ?)",
        ).bind(crypto.randomUUID(), p.workerId, p.userId),
    ],
  ];

  for (const [blocker, add] of cases)
    it(`refuses with ${blocker}, and changes nothing`, async () => {
      const person = await formerWorker();
      await add(person).run();
      const response = await erase(admin, { workerId: person.workerId, confirmName: NAME });
      expect(response.status).toBe(409);
      expect(await json(response)).toMatchObject({
        reason: 'erasure-blocked',
        blockers: [blocker],
      });
      expect(await env.FILES.get(person.photoKey)).not.toBeNull();
      expect(await count('workers WHERE id = ? AND display_name = ?', person.workerId, NAME)).toBe(
        1,
      );
    });

  it('lists every reason at once', async () => {
    const response = await erase(admin, { workerId: ROBIN, confirmName: 'Robin Worker' });
    expect(response.status).toBe(409);
    const body = await json<{ blockers: string[] }>(response);
    expect(body.blockers).toEqual(
      expect.arrayContaining(['active-member', 'active-engagement', 'active-assignment']),
    );
  });
});
