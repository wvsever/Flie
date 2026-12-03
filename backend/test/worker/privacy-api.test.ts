import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const VAN = 'c0a80101-0000-4000-8000-00000000a001';
const TRIP = 'c0a80101-0000-4000-8000-00000000b001';

const CREW_RECEIVED = 'c0a80101-0000-4000-8000-00000000c001';
const CREW_SENT = 'c0a80101-0000-4000-8000-00000000c002';

/** A crew message with one Dutch text, sent to the given workers (BC20, ADR 0034). */
function crewMessage(
  id: string,
  sentBy: string,
  workers: readonly string[],
  at: string,
): D1PreparedStatement[] {
  return [
    env.DB.prepare(
      "INSERT INTO crew_messages (id, worksite_id, message_date, kind, original_language, ask_confirmation, sent_by, sent_at) VALUES (?, ?, '2026-06-01', 'safety', 'nl', 1, ?, ?)",
    ).bind(id, HARBOUR, sentBy, at),
    env.DB.prepare(
      "INSERT INTO crew_message_texts (message_id, language, body) VALUES (?, 'nl', 'Helm op (demo)')",
    ).bind(id),
    ...workers.map((worker) =>
      env.DB.prepare(
        'INSERT INTO crew_message_recipients (message_id, worker_id) VALUES (?, ?)',
      ).bind(id, worker),
    ),
  ];
}

interface Export {
  subject: { userId: string | null; workerId: string | null };
  sections: Record<string, Record<string, unknown>[]>;
}

/** Robin gets a record in every table that can hold personal data; Kim gets some too, which must stay out. */
async function fixture(): Promise<void> {
  const at = '2026-06-01T08:00:00.000Z';
  const start = crypto.randomUUID();
  const order = crypto.randomUUID();
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, 1, 'start', ?, ?, NULL, ?)",
    ).bind(start, ROBIN, at, at, DEMO.employee),
    env.DB.prepare(
      "INSERT INTO time_corrections (id, event_id, kind, worksite_id, actor_user_id, reason, created_at) VALUES (?, ?, 'link-site', ?, ?, '', ?)",
    ).bind(crypto.randomUUID(), start, HARBOUR, DEMO.employee, at),
    env.DB.prepare(
      "INSERT INTO time_adjustments (id, worker_id, kind, event_type, occurred_at, worksite_id, target_event_id, reason, actor_user_id, created_at) VALUES (?, ?, 'add', 'stop', ?, NULL, NULL, 'Forgot to stop (demo)', ?, ?)",
    ).bind(crypto.randomUUID(), ROBIN, '2026-06-01T15:00:00.000Z', DEMO.admin, at),
    env.DB.prepare(
      "INSERT INTO timesheets (worker_id, week_start, state, revision, approved_by, approved_at, snapshot, version, updated_at) VALUES (?, '2026-06-01', 'approved', '1.1.1', ?, ?, '{\"totalMs\":25200000}', 1, ?)",
    ).bind(ROBIN, DEMO.admin, at, at),
    env.DB.prepare(
      "INSERT INTO timesheet_approvals (id, worker_id, week_start, sequence, revision, snapshot, approved_by, approved_at) VALUES (?, ?, '2026-06-01', 1, '1.1.1', '{\"totalMs\":25200000}', ?, ?)",
    ).bind(crypto.randomUUID(), ROBIN, DEMO.admin, at),
    env.DB.prepare(
      "INSERT INTO work_orders (id, worksite_id, title, planned_on, assignee_worker_id, state, created_by, created_at, updated_at) VALUES (?, ?, 'Gutter (demo)', '2026-06-01', ?, 'accepted', ?, ?, ?)",
    ).bind(order, HARBOUR, ROBIN, DEMO.admin, at, at),
    env.DB.prepare(
      "INSERT INTO work_order_materials (id, work_order_id, item, quantity_thousandths, unit, reverses_id, booked_by, booked_at) VALUES (?, ?, 'Gutter bracket (demo)', 6000, 'piece', NULL, ?, ?)",
    ).bind(crypto.randomUUID(), order, DEMO.employee, at),
    env.DB.prepare(
      "INSERT INTO work_order_photos (id, work_order_id, uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at, stored_at) VALUES (?, ?, ?, ?, 'image/jpeg', 100, ?, 'stored', ?, ?)",
    ).bind(
      crypto.randomUUID(),
      order,
      DEMO.employee,
      `photos/${crypto.randomUUID()}`,
      'c'.repeat(64),
      at,
      at,
    ),
    env.DB.prepare(
      "INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, created_by, created_at) VALUES (?, ?, ?, '2026-06-02', '07:00', '15:00', ?, ?)",
    ).bind(crypto.randomUUID(), ROBIN, HARBOUR, DEMO.admin, at),
    env.DB.prepare(
      "INSERT INTO absences (id, worker_id, absence_date, starts_at, ends_at, reason, created_by, created_at) VALUES (?, ?, '2026-06-03', '13:00', '15:00', 'Doctor (demo)', ?, ?)",
    ).bind(crypto.randomUUID(), ROBIN, DEMO.admin, at),
    env.DB.prepare(
      "INSERT INTO absence_requests (id, worker_id, category, first_date, last_date, minutes, state, version, requested_by, created_at, updated_at) VALUES (?, ?, 'holiday', '2026-06-04', '2026-06-04', 1440, 'pending', 1, ?, ?, ?)",
    ).bind(ROBIN, ROBIN, DEMO.employee, at, at),
    env.DB.prepare(
      "INSERT INTO absence_request_days (request_id, day_date, starts_at, ends_at, minutes) VALUES (?, '2026-06-04', '00:00', '24:00', 1440)",
    ).bind(ROBIN),
    env.DB.prepare(
      "INSERT INTO official_submissions (id, provider, worker_id, worksite_id, declaration_reference, action, occurred_at, registration_date, state, receipt_reference, created_by, created_at, updated_at) VALUES (?, 'ciao', ?, ?, '1Y1SYNTHETXC0', 'in', ?, '2026-06-01', 'received', 'MOCK-1', ?, ?, ?)",
    ).bind(crypto.randomUUID(), ROBIN, HARBOUR, at, DEMO.employee, at, at),
    // A sealed national number (ADR 0019); the export shows only its last four digits.
    env.DB.prepare(
      "INSERT INTO worker_official_ids (worker_id, national_number_ciphertext, national_number_last4, updated_by, updated_at) VALUES (?, 'v1.c3ludGhldGlj.c2VhbGVk', '8901', ?, ?)",
    ).bind(ROBIN, DEMO.admin, at),
    // A dossier document (BC4, ADR 0031): a reference and its days, never a copy.
    env.DB.prepare(
      "INSERT INTO dossier_documents (id, worker_id, kind, reference, issuing_country, valid_from, valid_until, created_at, updated_at) VALUES (?, ?, 'a1', 'SYNTH-A1-1', 'PL', '2026-05-01', '2026-10-31', ?, ?)",
    ).bind(crypto.randomUUID(), ROBIN, at, at),
    env.DB.prepare(
      "INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at) VALUES (?, ?, 'timesheet.approved', 'timesheet', ?, ?)",
    ).bind(crypto.randomUUID(), DEMO.admin, `${ROBIN}/2026-06-01`, at),
    // A shared van: Robin's assignment, trip and its correction; Kim's later assignment stays out.
    env.DB.prepare(
      "INSERT INTO vehicles (id, label, plate, odometer_unit, created_at, updated_at) VALUES (?, 'Van 1 (demo)', '1-ABC-123', 'km', ?, ?)",
    ).bind(VAN, at, at),
    env.DB.prepare(
      "INSERT INTO vehicle_assignments (id, vehicle_id, worker_id, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, '2026-05-01', '2026-06-30', ?, ?)",
    ).bind(crypto.randomUUID(), VAN, ROBIN, at, at),
    env.DB.prepare(
      "INSERT INTO vehicle_assignments (id, vehicle_id, worker_id, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, '2026-07-01', NULL, ?, ?)",
    ).bind(crypto.randomUUID(), VAN, KIM, at, at),
    env.DB.prepare(
      "INSERT INTO vehicle_trips (id, vehicle_id, worker_id, trip_date, recorded_start_reading, recorded_end_reading, start_reading, end_reading, purpose, worksite_id, recorded_by, recorded_at, updated_at) VALUES (?, ?, ?, '2026-06-01', 1000, 1042, 1000, 1024, 'site', ?, ?, ?, ?)",
    ).bind(TRIP, VAN, ROBIN, HARBOUR, DEMO.employee, at, at),
    env.DB.prepare(
      "INSERT INTO vehicle_trip_corrections (id, trip_id, previous_start_reading, previous_end_reading, start_reading, end_reading, reason, corrected_by, corrected_at) VALUES (?, ?, 1000, 1042, 1000, 1024, 'Typing error (demo)', ?, ?)",
    ).bind(crypto.randomUUID(), TRIP, DEMO.admin, at),
    // A minute in which Robin's changes hit the rate limit, and one for the sign-in limit.
    env.DB.prepare(
      "INSERT INTO rate_limit_refusals (minute, kind, subject) VALUES ('2026-06-02T07:01:00.000Z', 'mutation', ?), ('2026-06-02T07:01:00.000Z', 'auth', '')",
    ).bind(DEMO.employee),
    // An expense receipt Robin submitted (BC14, ADR 0036), rejected with a reason.
    env.DB.prepare(
      "INSERT INTO expense_receipts (id, submitted_by, worksite_id, spent_on, amount_cents, category, object_key, content_type, size_bytes, sha256, state, decision_reason, decided_by, decided_at, created_at, submitted_at) VALUES (?, ?, ?, '2026-06-01', 1250, 'parking', ?, 'image/jpeg', 100, ?, 'rejected', 'Private trip (demo)', ?, ?, ?, ?)",
    ).bind(
      crypto.randomUUID(),
      DEMO.employee,
      HARBOUR,
      `receipts/${crypto.randomUUID()}`,
      'e'.repeat(64),
      DEMO.supervisor,
      at,
      at,
      at,
    ),
    // Crew messages (BC20): one sent to Robin and Kim, which Kim confirmed, and one Robin sent
    // in an earlier role as a supervisor, to Kim.
    ...crewMessage(CREW_RECEIVED, DEMO.admin, [ROBIN, KIM], at),
    env.DB.prepare(
      'UPDATE crew_message_recipients SET confirmed_at = ?, confirmation_id = ? WHERE worker_id = ?',
    ).bind(at, crypto.randomUUID(), KIM),
    ...crewMessage(CREW_SENT, DEMO.employee, [KIM], at),
    // Kim's records, which must not appear in Robin's export.
    env.DB.prepare(
      "INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, 1, 'start', ?, ?, ?, ?)",
    ).bind(crypto.randomUUID(), KIM, at, at, HARBOUR, DEMO.admin),
    env.DB.prepare(
      "INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, note, created_by, created_at) VALUES (?, ?, ?, '2026-06-02', '07:00', '15:00', 'Kim only (demo)', ?, ?)",
    ).bind(crypto.randomUUID(), KIM, HARBOUR, DEMO.admin, at),
  ]);
}

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  await fixture();
  await signIn(DEMO.employee); // a session for Robin
  admin = await signIn(DEMO.admin);
});

describe('personal data export', () => {
  it('contains every section for the person, and nothing of anyone else', async () => {
    const response = await call(`/api/v1/privacy/export?workerId=${ROBIN}`, { cookie: admin });
    expect(response.status).toBe(200);
    expect(response.headers.get('content-disposition')).toContain('attachment');
    const data = await json<Export>(response);
    expect(data.subject).toEqual({ userId: DEMO.employee, workerId: ROBIN });
    for (const [name, rows] of Object.entries(data.sections)) {
      expect(rows.length, name).toBeGreaterThan(0);
    }
    expect(Object.keys(data.sections).sort()).toEqual(
      [
        'absenceRequests',
        'absences',
        'assignments',
        'auditEvents',
        'dossierDocuments',
        'engagements',
        'materials',
        'member',
        'officialIdentifiers',
        'officialSubmissions',
        'photos',
        'rateLimitRefusals',
        'sessions',
        'shifts',
        'siteLinks',
        'timeAdjustments',
        'timeEvents',
        'timesheetApprovals',
        'timesheets',
        'worker',
        'workOrders',
        'vehicleAssignments',
        'trips',
        'tripCorrections',
        'expenseReceipts',
        'crewMessagesReceived',
        'crewMessagesSent',
      ].sort(),
    );
    // Robin's own message only, without Kim's confirmation; the one Robin sent, by count.
    expect(data.sections['crewMessagesReceived']).toEqual([
      expect.objectContaining({ id: CREW_RECEIVED, confirmedAt: null, kind: 'safety' }),
    ]);
    expect(JSON.stringify(data.sections['crewMessagesReceived'])).not.toContain(KIM);
    expect(data.sections['crewMessagesSent']).toEqual([
      expect.objectContaining({ id: CREW_SENT, recipients: 1, confirmed: 0 }),
    ]);
    expect(data.sections['vehicleAssignments']).toHaveLength(1);
    expect(data.sections['trips']?.[0]).toMatchObject({
      recordedEndReading: 1042,
      endReading: 1024,
      unit: 'km',
    });
    const text = JSON.stringify(data);
    expect(text).not.toContain(KIM);
    expect(text).not.toContain('Kim only');
    expect(text).not.toContain('id_hash');
    expect(text).not.toContain('oidc_subject');
    expect(data.sections['officialIdentifiers']?.[0]?.['nationalNumber']).toBe('•••••••8901');
    expect(text).not.toContain('v1.c3ludGhldGlj');
    expect(data.sections['photos']?.[0]?.['download']).toMatch(
      /^\/api\/v1\/work-orders\/.+\/photos\/.+$/,
    );
  });

  it('finds the same person by member id, and records each export', async () => {
    const byUser = await json<Export>(
      await call(`/api/v1/privacy/export?userId=${DEMO.employee}`, { cookie: admin }),
    );
    expect(byUser.subject).toEqual({ userId: DEMO.employee, workerId: ROBIN });
    const kim = await json<Export>(
      await call(`/api/v1/privacy/export?workerId=${KIM}`, { cookie: admin }),
    );
    expect(kim.subject).toEqual({ userId: null, workerId: KIM });
    expect(kim.sections['member']).toEqual([]);
    const audit = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM audit_events WHERE action = 'privacy.export'",
    ).first<{ n: number }>();
    expect(audit?.n).toBe(2);
  });

  it('is for administrators only, and refuses unknown or missing people', async () => {
    for (const userId of [DEMO.supervisor, DEMO.employee]) {
      expect(
        (await call(`/api/v1/privacy/export?workerId=${ROBIN}`, { cookie: await signIn(userId) }))
          .status,
      ).toBe(403);
    }
    expect((await call(`/api/v1/privacy/export?workerId=${ROBIN}`)).status).toBe(401);
    expect(
      (await call(`/api/v1/privacy/export?workerId=${crypto.randomUUID()}`, { cookie: admin }))
        .status,
    ).toBe(404);
    expect((await call('/api/v1/privacy/export', { cookie: admin })).status).toBe(422);
  });
});
