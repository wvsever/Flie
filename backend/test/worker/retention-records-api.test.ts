import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn, startOfLocalDay } from '../../src/domain/dates';
import { AUDIT_WINDOW } from '../../src/application/retention';
import { yearsBefore } from '../../src/domain/retention';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import {
  call,
  DEMO,
  json,
  resetDatabase,
  signIn,
  workerEnv,
  type EnvOverrides,
} from '../support/api';

const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const ZONE = 'Europe/Brussels';
const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3]);

const today = (): string => localDateIn(new Date(), ZONE);
/** The first day still kept with a one-year period. */
const cutoff = (): string => yearsBefore(today(), 1);
/** An instant on the given company day. */
const on = (date: string, hours = 10): string =>
  new Date(Date.parse(startOfLocalDay(date, ZONE)) + hours * 3_600_000).toISOString();

async function runMaintenance(overrides: EnvOverrides = {}): Promise<void> {
  await worker.scheduled(
    { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
    workerEnv(overrides),
  );
}

async function count(table: string, where = '1 = 1', ...values: unknown[]): Promise<number> {
  const row = await env.DB.prepare(`SELECT count(*) AS n FROM ${table} WHERE ${where}`)
    .bind(...values)
    .first<{ n: number }>();
  return row?.n ?? 0;
}

function auditStatement(
  auditId: string,
  action: string,
  type: string,
  id: string,
  at: string,
): D1PreparedStatement {
  return env.DB.prepare(
    "INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata) VALUES (?, ?, ?, ?, ?, ?, '{}')",
  ).bind(auditId, DEMO.admin, action, type, id, at);
}

async function audit(action: string, type: string, id: string, at: string): Promise<string> {
  const auditId = crypto.randomUUID();
  await auditStatement(auditId, action, type, id, at).run();
  return auditId;
}

async function shift(date: string): Promise<string> {
  const id = crypto.randomUUID();
  await env.DB.prepare(
    "INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, created_by, created_at) VALUES (?, ?, ?, ?, '07:00', '15:00', ?, ?)",
  )
    .bind(id, ROBIN, HARBOUR, date, DEMO.admin, on(date, -24))
    .run();
  await audit('shift.add', 'shift', id, on(date, -24));
  return id;
}

async function absence(date: string): Promise<string> {
  const id = crypto.randomUUID();
  await env.DB.prepare(
    "INSERT INTO absences (id, worker_id, absence_date, starts_at, ends_at, reason, created_by, created_at) VALUES (?, ?, ?, '08:00', '12:00', 'Unavailable', ?, ?)",
  )
    .bind(id, ROBIN, date, DEMO.admin, on(date, -24))
    .run();
  return id;
}

async function revision(number: number, publishedOn: string): Promise<void> {
  await env.DB.prepare(
    "INSERT INTO schedule_revisions (number, mutation_id, published_by, published_at, from_date, shifts) VALUES (?, ?, ?, ?, ?, '[]')",
  )
    .bind(number, crypto.randomUUID(), DEMO.admin, on(publishedOn), publishedOn)
    .run();
  await audit('schedule.publish', 'schedule', String(number), on(publishedOn));
}

/** A work order in the given state, last changed on `changedOn`, with one photo and its object. */
async function workOrder(state: string, changedOn: string): Promise<{ id: string; key: string }> {
  const id = crypto.randomUUID();
  const at = on(changedOn);
  const key = `photos/${crypto.randomUUID()}`;
  await env.FILES.put(key, JPEG);
  await env.DB.batch([
    env.DB.prepare(
      'INSERT INTO work_orders (id, worksite_id, title, planned_on, assignee_worker_id, state, created_by, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    ).bind(id, HARBOUR, 'Gutter (demo)', changedOn, ROBIN, state, DEMO.admin, at, at),
    env.DB.prepare(
      "INSERT INTO work_order_changes (id, work_order_id, action, actor_user_id, version_after, note, occurred_at) VALUES (?, ?, 'create', ?, 1, NULL, ?)",
    ).bind(crypto.randomUUID(), id, DEMO.admin, at),
    env.DB.prepare(
      "INSERT INTO work_order_photos (id, work_order_id, uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at, stored_at) VALUES (?, ?, ?, ?, 'image/jpeg', ?, ?, 'stored', ?, ?)",
    ).bind(crypto.randomUUID(), id, DEMO.employee, key, JPEG.byteLength, 'c'.repeat(64), at, at),
  ]);
  await audit('work-order.accept', 'work-order', id, at);
  return { id, key };
}

async function policy(
  cookie: string,
): Promise<{ timeRecordYears: number | null; planYears: number | null; version: number }> {
  return json(await call('/api/v1/retention-policy', { cookie }));
}

async function setPeriods(cookie: string, periods: Record<string, number | null>): Promise<void> {
  const { version } = await policy(cookie);
  const saved = await call('/api/v1/retention-policy', {
    method: 'PUT',
    cookie,
    body: { ...periods, version },
  });
  expect(saved.status).toBe(200);
}

async function lastSweep(): Promise<Record<string, unknown> | null> {
  const row = await env.DB.prepare(
    "SELECT metadata FROM audit_events WHERE action = 'retention.records-sweep' ORDER BY rowid DESC LIMIT 1",
  ).first<{ metadata: string }>();
  return row === null ? null : (JSON.parse(row.metadata) as Record<string, unknown>);
}

let admin = '';

beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

describe('retention periods for plans, work orders and audit events', () => {
  it('are unset by default; setting one keeps the others, and each change is audited', async () => {
    expect(await policy(admin)).toEqual({
      timeRecordYears: null,
      planYears: null,
      workOrderYears: null,
      auditYears: null,
      endedRecordYears: null,
      officialSubmissionYears: null,
      mileageYears: null,
      receiptYears: 7,
      coordinatorLinkDays: 365,
      version: 0,
    });
    await setPeriods(admin, { timeRecordYears: 7 });
    await setPeriods(admin, { planYears: 2, workOrderYears: 5 });
    await setPeriods(admin, { auditYears: 3 });
    expect(await policy(admin)).toEqual({
      timeRecordYears: 7,
      planYears: 2,
      workOrderYears: 5,
      auditYears: 3,
      endedRecordYears: null,
      officialSubmissionYears: null,
      mileageYears: null,
      receiptYears: 7,
      coordinatorLinkDays: 365,
      version: 3,
    });
    await setPeriods(admin, { planYears: null });
    expect((await policy(admin)).planYears).toBeNull();
    const last = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'retention-policy.update' ORDER BY rowid DESC LIMIT 1",
    ).first<{ metadata: string }>();
    expect(JSON.parse(last?.metadata ?? '{}')).toEqual({
      timeRecordYears: 7,
      planYears: null,
      workOrderYears: 5,
      auditYears: 3,
      endedRecordYears: null,
      officialSubmissionYears: null,
      mileageYears: null,
      receiptYears: 7,
      coordinatorLinkDays: 365,
    });
  });

  it('refuses periods outside 1 to 30 whole years for each kind, and anyone but administrators', async () => {
    for (const field of [
      'planYears',
      'workOrderYears',
      'auditYears',
      'endedRecordYears',
      'officialSubmissionYears',
      'mileageYears',
      'receiptYears',
    ])
      for (const value of [0, 31, 1.5, '2', true]) {
        const response = await call('/api/v1/retention-policy', {
          method: 'PUT',
          cookie: admin,
          body: { [field]: value, version: 0 },
        });
        expect(response.status).toBe(422);
        expect((await json<{ field?: string }>(response)).field).toBe(field);
      }
    for (const userId of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(userId);
      const response = await call('/api/v1/retention-policy', {
        method: 'PUT',
        cookie,
        body: { planYears: 1, workOrderYears: 1, auditYears: 1, version: 0 },
      });
      expect(response.status).toBe(403);
    }
    expect(
      (
        await call('/api/v1/retention-policy', {
          method: 'PUT',
          body: { auditYears: 1, version: 0 },
        })
      ).status,
    ).toBe(401);
    expect(await count('retention_policy')).toBe(0);
  });
});

describe('nightly sweep of plans, work orders and audit events', () => {
  it('deletes nothing while the periods are unset, however old the records', async () => {
    const ancient = addDays(today(), -365 * 20);
    await shift(ancient);
    await absence(ancient);
    await revision(1, ancient);
    await revision(2, ancient);
    await revision(3, ancient);
    const order = await workOrder('accepted', ancient);
    const signIn = await audit('session.created', 'user', DEMO.employee, on(ancient));
    const goneShift = await audit('shift.delete', 'shift', crypto.randomUUID(), on(ancient));
    await setPeriods(admin, { timeRecordYears: 30 });
    await runMaintenance();
    expect(await count('shifts')).toBe(1);
    expect(await count('absences')).toBe(1);
    expect(await count('schedule_revisions')).toBe(3);
    // The photo itself is past the photo period and goes by that rule; the order stays.
    expect(await count('work_orders', 'id = ?', order.id)).toBe(1);
    expect(await count('work_order_changes', 'work_order_id = ?', order.id)).toBe(1);
    expect(await count('audit_events', 'id IN (?, ?)', signIn, goneShift)).toBe(2);
    expect(await lastSweep()).toBeNull();
  });

  it('deletes plans dated before the boundary day with their audit events, keeping the boundary day and the newest revisions', async () => {
    const boundary = cutoff();
    const old = await shift(addDays(boundary, -1));
    const kept = await shift(boundary);
    const future = await shift(addDays(today(), 3));
    await absence(addDays(boundary, -1));
    const keptAbsence = await absence(boundary);
    // Four revisions, all old: the newest two stay, because workers' plans are read from them.
    for (const number of [1, 2, 3, 4]) await revision(number, addDays(boundary, -30 + number));
    // A large plan's further parts (migration 0120) go and stay with their revision.
    await env.DB.prepare(
      "INSERT INTO schedule_revision_parts (revision_number, position, shifts) VALUES (2, 2, '[]'), (4, 2, '[]')",
    ).run();
    await setPeriods(admin, { planYears: 1 });
    await runMaintenance();

    const shifts = (
      await env.DB.prepare('SELECT id FROM shifts').all<{ id: string }>()
    ).results.map((row) => row.id);
    expect(shifts.sort()).toEqual([kept, future].sort());
    expect(await count('absences')).toBe(1);
    expect(await count('absences', 'id = ?', keptAbsence)).toBe(1);
    expect(
      (
        await env.DB.prepare('SELECT number FROM schedule_revisions ORDER BY number').all<{
          number: number;
        }>()
      ).results.map((row) => row.number),
    ).toEqual([3, 4]);
    expect(await count('schedule_revision_parts')).toBe(1);
    expect(await count('schedule_revision_parts', 'revision_number = 4')).toBe(1);
    expect(await count('audit_events', "resource_type = 'shift' AND resource_id = ?", old)).toBe(0);
    expect(await count('audit_events', "resource_type = 'shift' AND resource_id = ?", kept)).toBe(
      1,
    );
    expect(await count('audit_events', "resource_type = 'schedule'")).toBe(2);
    expect(await lastSweep()).toMatchObject({
      plans: { shifts: 1, absences: 1, revisions: 2, absenceRequests: 0, auditEvents: 3 },
      workOrders: null,
      audit: null,
      years: { planYears: 1, workOrderYears: null, auditYears: null },
    });
  });

  it('deletes crew messages dated before the boundary day with versions, recipients and audit events', async () => {
    const boundary = cutoff();
    const message = async (date: string): Promise<string> => {
      const id = crypto.randomUUID();
      await env.DB.batch([
        env.DB.prepare(
          "INSERT INTO crew_messages (id, worksite_id, message_date, kind, original_language, requires_confirmation, sent_by, sent_at) VALUES (?, ?, ?, 'safety', 'nl', 1, ?, ?)",
        ).bind(id, HARBOUR, date, DEMO.admin, on(date)),
        env.DB.prepare(
          "INSERT INTO crew_message_versions (message_id, language, body, position) VALUES (?, 'nl', 'Helm op (demo)', 0)",
        ).bind(id),
        env.DB.prepare(
          "INSERT INTO crew_message_recipients (message_id, worker_id, confirmed_at, confirmed_language) VALUES (?, ?, ?, 'nl')",
        ).bind(id, ROBIN, on(date, 11)),
      ]);
      await audit('crew-message.send', 'crew-message', id, on(date));
      return id;
    };
    const old = await message(addDays(boundary, -1));
    const kept = await message(boundary);
    await setPeriods(admin, { planYears: 1 });
    await runMaintenance();

    expect(await count('crew_messages')).toBe(1);
    expect(await count('crew_messages', 'id = ?', kept)).toBe(1);
    expect(await count('crew_message_versions', 'message_id = ?', old)).toBe(0);
    expect(await count('crew_message_recipients', 'message_id = ?', old)).toBe(0);
    expect(await count('crew_message_recipients', 'message_id = ?', kept)).toBe(1);
    expect(
      await count('audit_events', "resource_type = 'crew-message' AND resource_id = ?", old),
    ).toBe(0);
    expect(await lastSweep()).toMatchObject({
      plans: { crewMessages: 1, auditEvents: 1 },
    });
  });

  it('deletes site diary entries dated before the boundary day with their audit events', async () => {
    const boundary = cutoff();
    const entry = async (date: string): Promise<string> => {
      const id = crypto.randomUUID();
      await env.DB.prepare(
        "INSERT INTO site_diary_entries (id, worksite_id, diary_date, weather, note, updated_by, created_at, updated_at) VALUES (?, ?, ?, 'rain', 'Concrete poured (demo)', ?, ?, ?)",
      )
        .bind(id, HARBOUR, date, DEMO.admin, on(date), on(date))
        .run();
      await audit('site-diary.write', 'site-diary', id, on(date));
      return id;
    };
    const old = await entry(addDays(boundary, -1));
    const kept = await entry(boundary);
    await setPeriods(admin, { planYears: 1 });
    await runMaintenance();

    expect(await count('site_diary_entries', 'id = ?', old)).toBe(0);
    expect(await count('site_diary_entries', 'id = ?', kept)).toBe(1);
    expect(
      await count('audit_events', "resource_type = 'site-diary' AND resource_id = ?", old),
    ).toBe(0);
    expect(
      await count('audit_events', "resource_type = 'site-diary' AND resource_id = ?", kept),
    ).toBe(1);
    expect(await lastSweep()).toMatchObject({
      plans: { siteDiaryEntries: 1, auditEvents: 1 },
    });
  });

  it('deletes a letter on weekend work whole, once its last day is before the boundary', async () => {
    const boundary = cutoff();
    const letter = async (dates: readonly string[]): Promise<string> => {
      const id = crypto.randomUUID();
      await env.DB.batch(
        dates.map((date) =>
          env.DB.prepare(
            "INSERT INTO weekend_work_notices (letter_id, work_date, worksite_id, day_kind, starts_at, ends_at, crew, notified_on, notified_to, ground, recorded_by, recorded_at) VALUES (?, ?, ?, 'public-holiday', '07:00', '15:00', 3, ?, 'Synthetic office', 'Art. 26', ?, ?)",
          ).bind(id, date, HARBOUR, date, DEMO.admin, on(date)),
        ),
      );
      await audit('weekend-notice.record', 'weekend-notice', id, on(dates[0] ?? boundary));
      return id;
    };
    const old = await letter([addDays(boundary, -2), addDays(boundary, -1)]);
    const kept = await letter([addDays(boundary, -1), boundary]);
    await setPeriods(admin, { planYears: 1 });
    await runMaintenance();
    expect(await count('weekend_work_notices', 'letter_id = ?', old)).toBe(0);
    expect(await count('weekend_work_notices', 'letter_id = ?', kept)).toBe(2);
    for (const [id, left] of [
      [old, 0],
      [kept, 1],
    ] as const)
      expect(
        await count('audit_events', "resource_type = 'weekend-notice' AND resource_id = ?", id),
      ).toBe(left);
    expect(await lastSweep()).toMatchObject({ plans: { weekendNotices: 2, auditEvents: 1 } });
  });

  it('deletes weather stops dated before the boundary day with their crew, history and audit events', async () => {
    const boundary = cutoff();
    const entry = async (date: string): Promise<string> => {
      const id = crypto.randomUUID();
      await env.DB.batch([
        env.DB.prepare(
          "INSERT INTO weather_stops (id, worksite_id, stop_date, weather, stopped_at, recorded_by, recorded_at, updated_at) VALUES (?, ?, ?, 'rain', ?, ?, ?, ?)",
        ).bind(id, HARBOUR, date, on(date), DEMO.admin, on(date), on(date)),
        env.DB.prepare(
          "INSERT INTO weather_stop_workers (stop_id, worker_id, planned) SELECT ?, id, '[]' FROM workers LIMIT 1",
        ).bind(id),
        env.DB.prepare(
          "INSERT INTO weather_stop_changes (id, stop_id, action, actor_user_id, version_after, occurred_at) VALUES (?, ?, 'keep-available', ?, 2, ?)",
        ).bind(crypto.randomUUID(), id, DEMO.admin, on(date)),
      ]);
      await audit('weather-stop.record', 'weather-stop', id, on(date));
      return id;
    };
    const old = await entry(addDays(boundary, -1));
    const kept = await entry(boundary);
    await setPeriods(admin, { planYears: 1 });
    await runMaintenance();

    for (const [id, left] of [
      [old, 0],
      [kept, 1],
    ] as const) {
      expect(await count('weather_stops', 'id = ?', id)).toBe(left);
      expect(await count('weather_stop_workers', 'stop_id = ?', id)).toBe(left);
      expect(await count('weather_stop_changes', 'stop_id = ?', id)).toBe(left);
      expect(
        await count('audit_events', "resource_type = 'weather-stop' AND resource_id = ?", id),
      ).toBe(left);
    }
    expect(await lastSweep()).toMatchObject({ plans: { weatherStops: 1, auditEvents: 1 } });
  });

  it('deletes accepted work orders past the period with photos, objects, history and audit events, and never open ones', async () => {
    const boundary = cutoff();
    const old = await workOrder('accepted', addDays(boundary, -1));
    const atBoundary = await workOrder('accepted', boundary);
    const openOld = await workOrder('completed', addDays(boundary, -400));
    const assignedOld = await workOrder('assigned', addDays(boundary, -400));
    await setPeriods(admin, { workOrderYears: 1 });
    await runMaintenance();

    expect(await count('work_orders', 'id = ?', old.id)).toBe(0);
    expect(await count('work_order_photos', 'work_order_id = ?', old.id)).toBe(0);
    expect(await count('work_order_changes', 'work_order_id = ?', old.id)).toBe(0);
    expect(await count('audit_events', 'resource_id = ?', old.id)).toBe(0);
    expect(await env.FILES.head(old.key)).toBeNull();
    for (const keptOrder of [atBoundary, openOld, assignedOld]) {
      expect(await count('work_orders', 'id = ?', keptOrder.id)).toBe(1);
      expect(await count('work_order_photos', 'work_order_id = ?', keptOrder.id)).toBe(1);
      expect(await env.FILES.head(keptOrder.key)).not.toBeNull();
    }
    expect(await lastSweep()).toMatchObject({
      workOrders: { workOrders: 1, changes: 1, photos: 1, auditEvents: 1, objects: 1 },
    });
  });

  it('deletes accepted snags past the work-order period with photos and objects, before the order they name', async () => {
    const boundary = cutoff();
    const order = await workOrder('accepted', addDays(boundary, -1));
    const snag = async (
      state: string,
      changedOn: string,
      orderId: string | null,
    ): Promise<{ id: string; key: string }> => {
      const id = crypto.randomUUID();
      const at = on(changedOn);
      const key = `photos/${crypto.randomUUID()}`;
      await env.FILES.put(key, JPEG);
      await env.DB.batch([
        env.DB.prepare(
          "INSERT INTO snags (id, worksite_id, work_order_id, location, description, state, recorded_by, recorded_at, updated_at) VALUES (?, ?, ?, 'Hall (demo)', 'Paint chipped (demo)', ?, ?, ?, ?)",
        ).bind(id, HARBOUR, orderId, state, DEMO.employee, at, at),
        env.DB.prepare(
          "INSERT INTO snag_changes (id, snag_id, action, actor_user_id, state_after, version_after, occurred_at) VALUES (?, ?, 'record', ?, 'open', 1, ?)",
        ).bind(id, id, DEMO.employee, at),
        env.DB.prepare(
          "INSERT INTO snag_photos (id, snag_id, uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at, stored_at) VALUES (?, ?, ?, ?, 'image/jpeg', ?, ?, 'stored', ?, ?)",
        ).bind(
          crypto.randomUUID(),
          id,
          DEMO.employee,
          key,
          JPEG.byteLength,
          'e'.repeat(64),
          at,
          at,
        ),
      ]);
      await audit('snag.accept', 'snag', id, at);
      return { id, key };
    };
    const old = await snag('accepted', addDays(boundary, -1), order.id);
    const atBoundary = await snag('accepted', boundary, null);
    const openOld = await snag('fixed', addDays(boundary, -400), null);
    await setPeriods(admin, { workOrderYears: 1 });
    await runMaintenance();

    expect(await count('snags', 'id = ?', old.id)).toBe(0);
    expect(await count('snag_photos', 'snag_id = ?', old.id)).toBe(0);
    expect(await count('snag_changes', 'snag_id = ?', old.id)).toBe(0);
    expect(await count('audit_events', 'resource_id = ?', old.id)).toBe(0);
    expect(await env.FILES.head(old.key)).toBeNull();
    for (const kept of [atBoundary, openOld]) {
      expect(await count('snags', 'id = ?', kept.id)).toBe(1);
      expect(await env.FILES.head(kept.key)).not.toBeNull();
    }
    // The order the old snag named goes in the same run, once the snag is gone.
    expect(await count('work_orders', 'id = ?', order.id)).toBe(0);
    expect(await lastSweep()).toMatchObject({
      snags: { snags: 1, changes: 1, photos: 1, auditEvents: 1, objects: 1 },
      workOrders: { workOrders: 1 },
    });
  });

  it("drains an old order's material a few rows a night, reversals first, before deleting the order", async () => {
    const old = await workOrder('accepted', addDays(cutoff(), -1));
    const open = await workOrder('completed', addDays(cutoff(), -400));
    const at = on(addDays(cutoff(), -1));
    // 13 bookings, each reversed, with their audit events: 26 rows, more than one night's 12.
    // Written in one batch: a call to the database per row made 78 calls in a row.
    const rows: D1PreparedStatement[] = [];
    for (const order of [old.id, open.id]) {
      for (let index = 0; index < 13; index += 1) {
        const booked = crypto.randomUUID();
        const reversal = crypto.randomUUID();
        rows.push(
          env.DB.prepare(
            "INSERT INTO work_order_materials (id, work_order_id, item, quantity_thousandths, unit, reverses_id, booked_by, booked_at) VALUES (?, ?, 'Tile adhesive (demo)', 2000, 'bag', NULL, ?, ?)",
          ).bind(booked, order, DEMO.employee, at),
          env.DB.prepare(
            "INSERT INTO work_order_materials (id, work_order_id, item, quantity_thousandths, unit, reverses_id, booked_by, booked_at) VALUES (?, ?, 'Tile adhesive (demo)', -2000, 'bag', ?, ?, ?)",
          ).bind(reversal, order, booked, DEMO.employee, at),
          auditStatement(
            crypto.randomUUID(),
            'work-order.material',
            'work-order-material',
            booked,
            at,
          ),
          auditStatement(
            crypto.randomUUID(),
            'work-order.material-reversal',
            'work-order-material',
            reversal,
            at,
          ),
        );
      }
    }
    await env.DB.batch(rows);
    await setPeriods(admin, { workOrderYears: 1 });

    // An installation may set its own nightly amount: 5 rows here.
    await runMaintenance({ MATERIAL_ROWS_PER_NIGHT: '5' });
    expect(await count('work_order_materials', 'work_order_id = ?', old.id)).toBe(21);
    await runMaintenance({ MATERIAL_ROWS_PER_NIGHT: '7' });
    expect(await count('work_order_materials', 'work_order_id = ?', old.id)).toBe(14);
    // Only reversals went first, so nothing left refers to a deleted row.
    expect(
      await count('work_order_materials', 'work_order_id = ? AND reverses_id IS NULL', old.id),
    ).toBe(13);
    expect(await count('work_orders', 'id = ?', old.id)).toBe(1);
    expect(await lastSweep()).toMatchObject({
      workOrders: { workOrders: 0, materials: 7, auditEvents: 7 },
    });

    await runMaintenance();
    expect(await count('work_order_materials', 'work_order_id = ?', old.id)).toBe(2);
    await runMaintenance();
    // The last rows go; the order itself waits for the next night, once nothing is booked on it.
    expect(await count('work_order_materials', 'work_order_id = ?', old.id)).toBe(0);
    expect(await count('work_orders', 'id = ?', old.id)).toBe(1);
    await runMaintenance();
    expect(await count('work_orders', 'id = ?', old.id)).toBe(0);
    expect(await count('work_order_materials', 'work_order_id = ?', old.id)).toBe(0);
    expect(await count('audit_events', "resource_type = 'work-order-material'")).toBe(26);
    // The open order keeps every row.
    expect(await count('work_order_materials', 'work_order_id = ?', open.id)).toBe(26);
  });

  it('deletes old sign-ins, sweep records and events about deleted records, and keeps events about kept records', async () => {
    const before = on(addDays(cutoff(), -1));
    const recent = on(addDays(today(), -1));
    const signInOld = await audit('session.created', 'user', DEMO.employee, before);
    const signInRecent = await audit('session.created', 'user', DEMO.employee, recent);
    const goneShift = await audit('shift.delete', 'shift', crypto.randomUUID(), before);
    const goneOrder = await audit('work-order.accept', 'work-order', crypto.randomUUID(), before);
    const keptWorker = await audit('worker.created', 'worker', ROBIN, before);
    const keptSite = await audit('worksite.created', 'worksite', HARBOUR, before);
    const company = await audit('company.updated', 'company', '1', before);
    const erasure = await audit('privacy.erase', 'person', crypto.randomUUID(), before);
    const timesheet = await audit('timesheet.approved', 'timesheet', `${ROBIN}/2020-01-06`, before);
    await setPeriods(admin, { auditYears: 1 });
    await runMaintenance();

    const left = new Set(
      (await env.DB.prepare('SELECT id FROM audit_events').all<{ id: string }>()).results.map(
        (row) => row.id,
      ),
    );
    for (const id of [signInOld, goneShift, goneOrder]) expect(left.has(id), id).toBe(false);
    for (const id of [signInRecent, keptWorker, keptSite, company, erasure, timesheet])
      expect(left.has(id), id).toBe(true);
    expect(await lastSweep()).toMatchObject({ audit: { deleted: 3, passComplete: true } });
  });

  it('reads a bounded window of old audit events per night and starts a new pass at the end', async () => {
    const before = addDays(cutoff(), -5);
    // More old events about a kept worker than one window, then one about a deleted shift.
    const kept = Array.from({ length: AUDIT_WINDOW + 100 }, () => crypto.randomUUID());
    await env.DB.batch(
      kept.map((id, index) =>
        env.DB.prepare(
          "INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata) VALUES (?, ?, 'worker.updated', 'worker', ?, ?, '{}')",
        ).bind(
          id,
          DEMO.admin,
          ROBIN,
          new Date(Date.parse(on(before)) + index * 1000).toISOString(),
        ),
      ),
    );
    const orphan = await audit('shift.delete', 'shift', crypto.randomUUID(), on(before, 20));
    await setPeriods(admin, { auditYears: 1 });

    await runMaintenance();
    expect(await lastSweep()).toMatchObject({
      audit: { deleted: 0, scanned: AUDIT_WINDOW, passComplete: false },
    });
    expect(await count('audit_events', 'id = ?', orphan)).toBe(1);

    await runMaintenance();
    expect(await lastSweep()).toMatchObject({ audit: { deleted: 1, passComplete: true } });
    expect(await count('audit_events', 'id = ?', orphan)).toBe(0);
    expect(await count('audit_events', "action = 'worker.updated'")).toBe(kept.length);
  });

  it('is safe to repeat: a second run deletes nothing more and keeps the same records', async () => {
    const boundary = cutoff();
    await shift(addDays(boundary, -10));
    await shift(boundary);
    await workOrder('accepted', addDays(boundary, -10));
    await audit('session.created', 'user', DEMO.employee, on(addDays(boundary, -10)));
    await setPeriods(admin, { planYears: 1, workOrderYears: 1, auditYears: 1 });
    await runMaintenance();
    const afterFirst = {
      shifts: await count('shifts'),
      orders: await count('work_orders'),
      audit: await count(
        'audit_events',
        "action <> 'retention.records-sweep' AND action <> 'session.created'",
      ),
    };
    await runMaintenance();
    expect(await count('shifts')).toBe(afterFirst.shifts);
    expect(await count('work_orders')).toBe(afterFirst.orders);
    expect(
      await count(
        'audit_events',
        "action <> 'retention.records-sweep' AND action <> 'session.created'",
      ),
    ).toBe(afterFirst.audit);
    expect(await lastSweep()).toMatchObject({
      plans: { shifts: 0, absences: 0, revisions: 0, absenceRequests: 0, auditEvents: 0 },
      workOrders: { workOrders: 0, objects: 0 },
      audit: { deleted: 0 },
    });
  });
});
