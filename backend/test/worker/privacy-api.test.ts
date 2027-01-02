import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { SIGN_SCOPE, STREET_SCOPE } from '../../src/worker/adapters/d1-site-log-store';
import { recordSealer } from '../../src/worker/adapters/record-cipher';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const WEATHER_STOP = 'd0e1f2a3-0000-4000-8000-00000000d001';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const VAN = 'c0a80101-0000-4000-8000-00000000a001';
const TRIP = 'c0a80101-0000-4000-8000-00000000b001';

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
    // An economic-unemployment notice naming Robin (BC42 Part B, ADR 0064).
    env.DB.prepare(
      "INSERT INTO economic_unemployment_notices (id, kind, first_day, last_day, form, worksite_id, notice_date, rva_number, rva_date, created_at, updated_at) VALUES ('0e0e0e0e-1111-4222-8333-444455556666', 'full', '2026-06-08', '2026-06-12', 'posting_site', ?, '2026-06-02', 'SYNTH-RVA-0001', '2026-06-08', ?, ?)",
    ).bind(HARBOUR, at, at),
    env.DB.prepare(
      "INSERT INTO economic_unemployment_notice_workers (notice_id, worker_id) VALUES ('0e0e0e0e-1111-4222-8333-444455556666', ?)",
    ).bind(ROBIN),
    env.DB.prepare(
      "INSERT INTO accident_log (id, worker_id, place, happened_on, happened_at, told_on, commuting, activity, event, police, third_party, witnesses, handling, created_at, updated_at) VALUES (?, ?, 'Depot', '2026-06-02', '10:20', '2026-06-02', 0, 'Climbing (demo)', 'Slipped (demo)', 'no', 'no', 'no', 'first-aid', ?, ?)",
    ).bind(crypto.randomUUID(), ROBIN, at, at),
    // Work Robin did on a boiler in service (BC57, ADR 0116).
    env.DB.prepare(
      "INSERT INTO maintained_appliances (id, worksite_id, kind, label, created_at, updated_at) VALUES ('6a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c91', ?, 'boiler', 'Boiler (demo)', ?, ?)",
    ).bind(HARBOUR, at, at),
    env.DB.prepare(
      "INSERT INTO appliance_visits (id, appliance_id, done_on, kind, worker_id, created_at) VALUES (?, '6a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c91', '2026-06-02', 'full-service', ?, ?)",
    ).bind(crypto.randomUUID(), ROBIN, at),
    env.DB.prepare(
      "INSERT INTO vehicles (id, label, odometer_unit, created_at, updated_at) VALUES ('60606060-1111-4222-8333-444455556666', 'Van 60 (demo)', 'km', ?, ?)",
    ).bind(at, at),
    env.DB.prepare(
      "INSERT INTO vehicle_letters (id, vehicle_id, facts_on, sender, holder, worker_id, outcome, created_at, updated_at) VALUES ('60606060-2222-4222-8333-444455556666', '60606060-1111-4222-8333-444455556666', '2026-06-02', 'federal', 'company', ?, 'open', ?, ?)",
    ).bind(ROBIN, at, at),
    env.DB.prepare(
      "INSERT INTO working_time_arrangements (id, kind, worker_id, starts_on, created_at) VALUES (?, 'overtime-agreement', ?, '2026-01-01', ?)",
    ).bind(crypto.randomUUID(), ROBIN, at),
    env.DB.prepare(
      "INSERT INTO wage_categories (id, worker_id, category, starts_on, created_at) VALUES (?, ?, 'III', '2026-01-01', ?)",
    ).bind(crypto.randomUUID(), ROBIN, at),
    env.DB.prepare(
      "INSERT INTO travel_days (id, worker_id, travel_date, role, kilometre_tenths, created_at) VALUES (?, ?, '2026-01-05', 'own', 425, ?)",
    ).bind(crypto.randomUUID(), ROBIN, at),
    // Confirmed team work and part-time terms (BC51 and BC55).
    env.DB.prepare(
      "INSERT INTO team_work_days (id, worksite_id, work_date, outcome, task, confirmed_by, confirmed_at) VALUES (?, ?, '2026-01-05', 'team', 'Formwork (demo)', ?, ?)",
    ).bind(ROBIN, HARBOUR, DEMO.employee, at),
    env.DB.prepare(
      'INSERT INTO team_work_members (team_work_id, worker_id, minutes) VALUES (?1, ?1, 480)',
    ).bind(ROBIN),
    env.DB.prepare(
      "UPDATE engagements SET part_time_schedule = 'variable', part_time_weekly_minutes = 1440 WHERE worker_id = ?",
    ).bind(ROBIN),
    env.DB.prepare(
      "INSERT INTO supplement_hours (id, worker_id, work_date, supplement, case_no, minutes, created_at) VALUES (?, ?, '2026-01-05', 'high-rise', 1, 90, ?)",
    ).bind(crypto.randomUUID(), ROBIN, at),
    env.DB.prepare(
      "INSERT INTO own_tools (id, worker_id, trade, starts_on, created_at) VALUES (?, ?, 'plumbing', '2026-01-01', ?)",
    ).bind(crypto.randomUUID(), ROBIN, at),
    env.DB.prepare(
      "INSERT INTO worker_items (id, worker_id, kind, name, quantity, given_on, created_at, updated_at) VALUES (?1, ?2, 'protective', 'Harness (demo)', 1, '2026-01-05', ?3, ?3)",
    ).bind(crypto.randomUUID(), ROBIN, at),
    env.DB.prepare(
      "INSERT INTO sick_pay_claims (id, worker_id, first_day, kind, created_at, updated_at) VALUES (?, ?, '2026-05-04', 'certificate', ?, ?)",
    ).bind(crypto.randomUUID(), ROBIN, at, at),
    // Encrypted records (ADR 0153); without the key the export says that each one is there.
    ...(
      [
        ['flexi-job', '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02', null],
        ['student-contract', '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02', null],
        ['dimona-reference', '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02', null],
        ['permit-renewal', '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02', null],
        ['nine-points', '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02', null],
        ['fitness-decision', '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02', null],
        ['competent-person', '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02', null],
        ['contract-kind', '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02', null],
        ['long-service', '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02', null],
        ['worker-request', null, '2026-12-31'],
        ['away-stay', null, '2026-12-31'],
        ['wage-claim', null, '2026-12-31'],
        ['driver-card', '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02', null],
        ['weather-notice-number', null, '2026-12-31'],
      ] as const
    ).map(([register, engagement, keptFrom]) =>
      env.DB.prepare(
        "INSERT INTO sealed_worker_records (id, register, worker_id, engagement_id, kept_from, sealed, created_at, updated_at) VALUES (?1, ?2, ?3, ?4, ?5, 'v1.demo.demo', ?6, ?6)",
      ).bind(crypto.randomUUID(), register, ROBIN, engagement, keptFrom, at),
    ),
    env.DB.prepare(
      "INSERT INTO sealed_company_records (id, register, worker_id, sealed, created_at, updated_at) VALUES (?1, 'prevention-contact', ?2, 'v1.demo.demo', ?3, ?3)",
    ).bind(crypto.randomUUID(), ROBIN, at),
    env.DB.prepare(
      'INSERT INTO leave_allowances (id, worker_id, year, half_days, created_at, updated_at) VALUES (?, ?, 2026, 40, ?, ?)',
    ).bind(crypto.randomUUID(), ROBIN, at, at),
    env.DB.prepare(
      "INSERT INTO trainings (id, title, kind, formal, starts_on, ends_on, created_at, updated_at) VALUES (?, 'Height (demo)', 'weekday', 1, '2026-05-06', '2026-05-06', ?, ?)",
    ).bind(order, at, at),
    ...[ROBIN, KIM].map((id) =>
      env.DB.prepare(
        "INSERT INTO training_attendance (training_id, worker_id, training_date, minutes) VALUES (?, ?, '2026-05-06', 240)",
      ).bind(order, id),
    ),
    ...[
      [ROBIN, KIM],
      [KIM, ROBIN],
    ].map(([person, mentor]) =>
      env.DB.prepare(
        "INSERT INTO apprentices (id, worker_id, mentor_worker_id, kind, starts_on, created_at, updated_at) VALUES (?, ?, ?, 'student', '2026-05-04', ?, ?)",
      ).bind(crypto.randomUUID(), person, mentor, at, at),
    ),
    env.DB.prepare(
      "INSERT INTO privacy_log (id, kind, received_on, request_type, worker_id, note, created_at, updated_at) VALUES (?, 'request', '2026-01-05', 'access', ?, 'Asked by letter', ?, ?)",
    ).bind(crypto.randomUUID(), ROBIN, at, at),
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
    // An agency invoice line (BC15, ADR 0038): the hours an agency invoiced for Robin.
    env.DB.prepare(
      "INSERT INTO employers (id, display_name, temporary_agency, created_at, updated_at) VALUES ('4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d09', 'Example Temp Agency (demo)', 1, ?, ?)",
    ).bind(at, at),
    env.DB.prepare(
      "INSERT INTO agency_invoice_lines (id, employer_id, week_start, worker_id, invoice_reference, invoiced_minutes, created_at, updated_at) VALUES (?, '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d09', '2026-06-01', ?, 'SYNTH-INV-1', 2400, ?, ?)",
    ).bind(crypto.randomUUID(), ROBIN, at, at),
    // An invoice line billing Robin's approved week (B3, ADR 0068).
    env.DB.prepare(
      "INSERT INTO invoices (id, kind, project_id, bill_to_name, state, created_by, created_at, updated_at) VALUES ('6a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c01', 'invoice', '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01', 'Example Client (demo)', 'draft', ?, ?, ?)",
    ).bind(DEMO.admin, at, at),
    env.DB.prepare(
      "INSERT INTO invoice_lines (id, invoice_id, position, kind, description, quantity_thousandths, unit, unit_price_cents, net_cents, tax_label, tax_rate_basis_points, source_kind, source_id, source_key, source_quantity, source_revision, created_at) VALUES (?, '6a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c01', 1, 'labour', 'Labour (demo)', 7000, 'hour', 4500, 31500, '21%', 2100, 'approved-week', ?, ?, 420, 1, ?)",
    ).bind(crypto.randomUUID(), ROBIN, `${ROBIN}/2026-06-01`, at),
    // A dossier document (BC4, ADR 0031): a reference and its days, never a copy.
    env.DB.prepare(
      "INSERT INTO dossier_documents (id, worker_id, kind, reference, issuing_country, valid_from, valid_until, created_at, updated_at) VALUES (?, ?, 'a1', 'SYNTH-A1-1', 'PL', '2026-05-01', '2026-10-31', ?, ?)",
    ).bind(crypto.randomUUID(), ROBIN, at, at),
    // A lending note (BC26, ADR 0047 amendment): Robin lent to a company by its number.
    env.DB.prepare(
      "INSERT INTO lending_notes (id, worker_id, borrower_company_number, starts_on, ends_on, reference_kind, reference, created_at, updated_at) VALUES (?, ?, '0812345603', '2026-06-08', '2026-06-12', 'notice', 'SYNTH-NOTICE-1', ?, ?)",
    ).bind(crypto.randomUUID(), ROBIN, at, at),
    // Robin's welcome and a workstation sheet on Robin's engagement (BC44, ADR 0065), and a
    // welcome Robin organised as Kim's accompanying colleague.
    env.DB.prepare(
      "INSERT INTO welcome_records (id, engagement_id, accompanied_by_worker_id, welcomed_on, organiser_user_id, created_at, updated_at) VALUES (?, '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02', '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01', '2026-01-05', ?, ?, ?)",
    ).bind(crypto.randomUUID(), DEMO.admin, at, at),
    env.DB.prepare(
      "INSERT INTO workstation_sheets (engagement_id, sheet_number, health_surveillance, created_at, updated_at) VALUES ('6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02', 'SYNTH-WS-1', 'unknown', ?, ?)",
    ).bind(at, at),
    env.DB.prepare(
      "INSERT INTO welcome_records (id, engagement_id, accompanied_by_worker_id, welcomed_on, organiser_user_id, created_at, updated_at) VALUES (?, '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f03', ?, '2026-01-05', ?, ?, ?)",
    ).bind(crypto.randomUUID(), ROBIN, DEMO.employee, at, at),
    // The company's first-aid card names Robin (BC44, ADR 0065 amendment).
    env.DB.prepare(
      "INSERT INTO first_aid_card (id, reach, box_place, prevention, work_rules_place, version, updated_at) VALUES (1, '', '', '', '', 1, ?)",
    ).bind(at),
    env.DB.prepare('INSERT INTO first_aid_card_workers (worker_id, position) VALUES (?, 0)').bind(
      ROBIN,
    ),
    // A safety qualification (BC8, ADR 0039): a reference and its days, never a copy.
    env.DB.prepare(
      "INSERT INTO safety_qualifications (id, worker_id, kind, issuer, reference, obtained_on, valid_until, created_at, updated_at) VALUES (?, ?, 'work-at-height', 'Synthetic Training Centre', 'SYNTH-H-1', '2026-02-01', '2029-01-31', ?, ?)",
    ).bind(crypto.randomUUID(), ROBIN, at, at),
    // Marked as a PC 124 blue-collar worker (ADR 0039 amendment of 5 December 2026).
    env.DB.prepare(
      "INSERT INTO worker_safety_profiles (worker_id, pc124_blue_collar, sector_entry_on, updated_at) VALUES (?, 1, '2012-09-03', ?)",
    ).bind(ROBIN, at),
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
    // Crew messages (BC20): one Robin received and confirmed, one sent in his name, and one
    // only Kim received, which stays out.
    ...(['received', 'sent', 'kim'] as const).flatMap((which) => {
      const id = crypto.randomUUID();
      return [
        env.DB.prepare(
          "INSERT INTO crew_messages (id, worksite_id, message_date, kind, original_language, requires_confirmation, sent_by, sent_at) VALUES (?, ?, '2026-06-01', 'safety', 'nl', 1, ?, ?)",
        ).bind(id, HARBOUR, which === 'sent' ? DEMO.employee : DEMO.admin, at),
        env.DB.prepare(
          "INSERT INTO crew_message_versions (message_id, language, body, position) VALUES (?, 'nl', 'Helm op (demo)', 0)",
        ).bind(id),
        env.DB.prepare(
          'INSERT INTO crew_message_recipients (message_id, worker_id, confirmed_at, confirmed_language) VALUES (?, ?, ?, ?)',
        ).bind(
          id,
          which === 'received' ? ROBIN : KIM,
          which === 'received' ? at : null,
          which === 'received' ? 'nl' : null,
        ),
      ];
    }),
    // A site diary entry written in Robin's member account (BC7, ADR 0051), as if Robin had
    // been the site's supervisor that day, and one by the administrator, which stays out.
    env.DB.prepare(
      "INSERT INTO site_diary_entries (id, worksite_id, diary_date, weather, note, updated_by, created_at, updated_at) VALUES (?, ?, '2026-06-01', 'rain', 'Roof tiles delivered (demo)', ?, ?, ?)",
    ).bind(crypto.randomUUID(), HARBOUR, DEMO.employee, at, at),
    env.DB.prepare(
      "INSERT INTO site_diary_entries (id, worksite_id, diary_date, weather, note, updated_by, created_at, updated_at) VALUES (?, ?, '2026-06-02', NULL, 'Admin only (demo)', ?, ?, ?)",
    ).bind(crypto.randomUUID(), HARBOUR, DEMO.admin, at, at),
    // A weather stop Robin recorded that also covered them (BC6, ADR 0091).
    env.DB.prepare(
      "INSERT INTO weather_stops (id, worksite_id, stop_date, weather, stopped_at, recorded_by, recorded_at, updated_at) VALUES (?, ?, '2026-06-01', 'rain', '2026-06-01T08:00:00.000Z', ?, ?, ?)",
    ).bind(WEATHER_STOP, HARBOUR, DEMO.employee, at, at),
    // A letter on weekend work Robin recorded (BC22, ADR 0044).
    env.DB.prepare(
      "INSERT INTO weekend_work_notices (letter_id, work_date, worksite_id, day_kind, starts_at, ends_at, crew, notified_on, notified_to, ground, recorded_by, recorded_at) VALUES (?, '2026-06-06', ?, 'saturday', '07:00', '12:00', 2, '2026-06-05', 'Synthetic office', 'Art. 26', ?, ?)",
    ).bind(WEATHER_STOP, HARBOUR, DEMO.employee, at),
    env.DB.prepare(
      "INSERT INTO weather_stop_workers (stop_id, worker_id, planned) VALUES (?, ?, '[]')",
    ).bind(WEATHER_STOP, ROBIN),
    // A snag Robin recorded (BC19), named a party for and photographed.
    env.DB.prepare(
      "INSERT INTO snags (id, worksite_id, location, description, state, version, recorded_by, recorded_at, updated_at) VALUES ('d0e1f2a3-0000-4000-8000-00000000c001', ?, 'Hall (demo)', 'Paint chipped (demo)', 'open', 2, ?, ?, ?)",
    ).bind(HARBOUR, DEMO.employee, at, at),
    env.DB.prepare(
      "INSERT INTO snag_changes (id, snag_id, action, actor_user_id, state_after, version_after, occurred_at) VALUES (?, 'd0e1f2a3-0000-4000-8000-00000000c001', 'assign', ?, 'open', 2, ?)",
    ).bind(crypto.randomUUID(), DEMO.employee, at),
    env.DB.prepare(
      "INSERT INTO snag_photos (id, snag_id, uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at, stored_at) VALUES (?, 'd0e1f2a3-0000-4000-8000-00000000c001', ?, ?, 'image/jpeg', 10, ?, 'stored', ?, ?)",
    ).bind(
      crypto.randomUUID(),
      DEMO.employee,
      `photos/${crypto.randomUUID()}`,
      'a'.repeat(64),
      at,
      at,
    ),
    // A water pipe Robin found where the plans did not show it (BC27, ADR 0066), with a photo,
    // and whom Robin's account recorded telling, as if Robin had been the site's supervisor.
    env.DB.prepare(
      "INSERT INTO ground_findings (id, work_order_id, worksite_id, installation, situation, offset_cm, damaged, note, recorded_by, recorded_at, told_whom, told_at, version, updated_at) VALUES ('d0e1f2a3-0000-4000-8000-00000000f001', ?, ?, 'water', 'elsewhere', 40, 0, NULL, ?, ?, 'Example Water Network (demo)', ?, 2, ?)",
    ).bind(order, HARBOUR, DEMO.employee, at, at, at),
    env.DB.prepare(
      "INSERT INTO ground_finding_changes (id, finding_id, action, actor_user_id, told_whom, told_at, version_after, occurred_at) VALUES (?, 'd0e1f2a3-0000-4000-8000-00000000f001', 'report', ?, 'Example Water Network (demo)', ?, 2, ?)",
    ).bind(crypto.randomUUID(), DEMO.employee, at, at),
    env.DB.prepare(
      "INSERT INTO ground_finding_photos (id, finding_id, uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at, stored_at) VALUES (?, 'd0e1f2a3-0000-4000-8000-00000000f001', ?, ?, 'image/jpeg', 10, ?, 'stored', ?, ?)",
    ).bind(
      crypto.randomUUID(),
      DEMO.employee,
      `photos/${crypto.randomUUID()}`,
      'b'.repeat(64),
      at,
      at,
    ),
    // The company's own asbestos removal on the same order (BC48, ADR 0198).
    env.DB.prepare(
      "INSERT INTO work_order_asbestos_removals (work_order_id, method, version, updated_by, updated_at) SELECT work_order_id, 'simple', 1, ?, ? FROM ground_findings WHERE id = 'd0e1f2a3-0000-4000-8000-00000000f001'",
    ).bind(DEMO.employee, at),
    // The asbestos check on the same order, with what followed a find (BC48, ADR 0096).
    env.DB.prepare(
      "INSERT INTO work_order_asbestos (work_order_id, answer, answered_on, reference, version, updated_by, updated_at) SELECT work_order_id, 'doubt', '2026-06-01', NULL, 1, ?, ? FROM ground_findings WHERE id = 'd0e1f2a3-0000-4000-8000-00000000f001'",
    ).bind(DEMO.employee, at),
    env.DB.prepare(
      "INSERT INTO asbestos_finding_outcomes (finding_id, restart_on, restart_by, version, updated_by, updated_at) VALUES ('d0e1f2a3-0000-4000-8000-00000000f001', '2026-06-02', 'Site management (demo)', 1, ?, ?)",
    ).bind(DEMO.employee, at),
    // A round of photos of the street Robin recorded (BC54, ADR 0127).
    env.DB.prepare(
      "INSERT INTO condition_rounds (id, worksite_id, kind, taken_on, recorded_by, recorded_at, updated_at) VALUES ('d0e1f2a3-0000-4000-8000-00000000c001', ?, 'before', '2026-06-01', ?, ?, ?)",
    ).bind(HARBOUR, DEMO.employee, at, at),
    env.DB.prepare(
      "INSERT INTO condition_places (id, round_id, place, interior, recorded_by, recorded_at) VALUES ('d0e1f2a3-0000-4000-8000-00000000c002', 'd0e1f2a3-0000-4000-8000-00000000c001', 'Number 14 (demo)', 0, ?, ?)",
    ).bind(DEMO.employee, at),
    env.DB.prepare(
      "INSERT INTO condition_photos (id, place_id, uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at, stored_at) VALUES (?, 'd0e1f2a3-0000-4000-8000-00000000c002', ?, ?, 'image/jpeg', 10, ?, 'stored', ?, ?)",
    ).bind(
      crypto.randomUUID(),
      DEMO.employee,
      `photos/${crypto.randomUUID()}`,
      'c'.repeat(64),
      at,
      at,
    ),
    // An expense receipt Robin submitted (BC14, ADR 0037), rejected with a reason, after an
    // earlier rejection Robin corrected (ADR 0037 amendment).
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
    env.DB.prepare(
      "INSERT INTO expense_receipt_rejections (receipt_id, round, worksite_id, spent_on, amount_cents, category, decision_reason, decided_by, decided_at, mutation_id, request_sha256, resubmitted_at) SELECT id, 1, worksite_id, spent_on, 1520, category, 'Wrong amount (demo)', ?, ?, ?, ?, ? FROM expense_receipts WHERE submitted_by = ?",
    ).bind(DEMO.supervisor, at, crypto.randomUUID(), 'f'.repeat(64), at, DEMO.employee),
    // Material Robin asked for, and a delivery Robin recorded (BC13, ADR 0086).
    env.DB.prepare(
      "INSERT INTO purchase_requests (id, worksite_id, note, request_sha256, state, requested_by, requested_at) VALUES ('6a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c81', ?, 'For the quay wall (demo)', ?, 'open', ?, ?)",
    ).bind(HARBOUR, 'a'.repeat(64), DEMO.employee, at),
    env.DB.prepare(
      "INSERT INTO purchase_orders (id, worksite_id, supplier_name, ordered_on, request_sha256, state, ordered_by, created_at) VALUES ('6a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c82', ?, 'Example Supplies (demo)', '2026-06-01', ?, 'ordered', ?, ?)",
    ).bind(HARBOUR, 'a'.repeat(64), DEMO.admin, at),
    env.DB.prepare(
      "INSERT INTO purchase_deliveries (id, order_id, delivered_on, state, recorded_by, recorded_at) VALUES ('6a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c83', '6a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c82', '2026-06-01', 'recorded', ?, ?)",
    ).bind(DEMO.employee, at),
    // Robin reported that something in it was broken (BC116).
    env.DB.prepare(
      "INSERT INTO delivery_damages (delivery_id, found_on, note, kind, reported_by, reported_at, updated_at) VALUES ('6a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c83', '2026-06-01', 'Cracked tile (demo)', 'visible', ?1, ?2, ?2)",
    ).bind(DEMO.employee, at),
    // An agent proposed a paper about Robin that nobody decided yet (ADR 0071).
    env.DB.prepare(
      "INSERT INTO agents (id, display_name, company_papers, worker_papers, key_hash, key_expires_at, key_days, created_by, created_at) VALUES ('6a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c71', 'Assistant (demo)', 0, 1, 'none', ?1, 90, ?2, ?1)",
    ).bind(at, DEMO.admin),
    env.DB.prepare(
      "INSERT INTO agent_proposals (id, agent_id, kind, worker_id, reference, source, created_at) VALUES ('6a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c72', '6a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c71', 'a1', ?, 'A1-DEMO', 'mail (demo)', ?)",
    ).bind(ROBIN, at),
    // Robin is linked as the execution coordinator of the harbour site (BC23, ADR 0046
    // amendment of 6 December 2026).
    env.DB.prepare(
      "INSERT INTO site_coordination (worksite_id, coordinator_company, coordinator_appointed_on, coordinator_worker_id, updated_at) VALUES (?, 'Example Safety Coordination (demo)', '2026-05-20', ?, ?)",
    ).bind(HARBOUR, ROBIN, at),
    // Kim's records, which must not appear in Robin's export.
    env.DB.prepare(
      "INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, 1, 'start', ?, ?, ?, ?)",
    ).bind(crypto.randomUUID(), KIM, at, at, HARBOUR, DEMO.admin),
    env.DB.prepare(
      "INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, note, created_by, created_at) VALUES (?, ?, ?, '2026-06-02', '07:00', '15:00', 'Kim only (demo)', ?, ?)",
    ).bind(crypto.randomUUID(), KIM, HARBOUR, DEMO.admin, at),
    env.DB.prepare(
      "INSERT INTO invoice_lines (id, invoice_id, position, kind, description, quantity_thousandths, unit, unit_price_cents, net_cents, tax_label, tax_rate_basis_points, source_kind, source_id, source_key, source_quantity, source_revision, created_at) VALUES (?, '6a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c01', 2, 'labour', 'Kim only (demo)', 1000, 'hour', 4500, 4500, '21%', 2100, 'approved-week', ?, ?, 60, 1, ?)",
    ).bind(crypto.randomUUID(), KIM, `${KIM}/2026-06-01`, at),
  ]);
}

const KEY = btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, index) => index + 1)));
/** The logs of a site (ADRs 0150 to 0152) with Robin as recorder and as contact for the signs. */
async function siteLogs(): Promise<void> {
  const at = '2026-06-01T08:00:00.000Z';
  const sealer = await recordSealer({ OFFICIAL_ID_KEY: KEY });
  if (sealer === null) throw new Error('no key');
  const [event, contact, round, job, scaffold] = Array.from({ length: 5 }, () =>
    crypto.randomUUID(),
  );
  const seal = (id: string | undefined, fields: object) =>
    sealer.seal(SIGN_SCOPE, String(id), fields);
  const sign =
    'INSERT INTO sign_records (id, worksite_id, kind, worker_id, recorded_by, counts_from, sealed, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';
  const day = at.slice(0, 10);
  const file = crypto.randomUUID();
  const [permit, letter, parking] = Array.from({ length: 3 }, () => crypto.randomUUID());
  const street =
    'INSERT INTO street_records (id, permit_id, worksite_id, kind, worker_id, recorded_by, sealed, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';
  const sealStreet = (id: string | undefined, fields: object) =>
    sealer.seal(STREET_SCOPE, String(id), fields);
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO after_sales_files (id, place, reported_on, description, basis, state, version, created_at, updated_at) VALUES (?, 'Example Street 1', '2026-06-01', 'Draught (demo)', 'undecided', 'new', 1, ?, ?)",
    ).bind(file, at, at),
    env.DB.prepare(
      "INSERT INTO after_sales_repairs (id, file_id, done_on, outcome, note, recorded_by, created_at) VALUES (?, ?, '2026-06-02', 'repaired', 'Seal replaced (demo)', ?, ?)",
    ).bind(crypto.randomUUID(), file, DEMO.employee, at),
    env.DB.prepare(
      "INSERT INTO pollution_events (id, worksite_id, cause, happened_on, place, recorded_by, created_at, updated_at) VALUES (?, ?, 'caused', '2026-06-01', 'By the shed (demo)', ?, ?, ?)",
    ).bind(event, HARBOUR, DEMO.employee, at, at),
    env.DB.prepare(
      "INSERT INTO pollution_notices (id, worksite_id, event_id, party, told_on, how, recorded_by, created_at, updated_at) VALUES (?, ?, ?, 'client', '2026-06-01', 'phone', ?, ?, ?)",
    ).bind(crypto.randomUUID(), HARBOUR, event, DEMO.employee, at, at),
    env.DB.prepare(
      "INSERT INTO scaffold_inspections (id, worksite_id, recorded_by, inspected_on, sealed, created_at, updated_at) VALUES (?1, ?2, ?3, '2026-06-01', ?4, ?5, ?5)",
    ).bind(
      scaffold,
      HARBOUR,
      DEMO.employee,
      await sealer.seal('scaffold_inspections.sealed', String(scaffold), {
        result: 'remark',
        remark: 'Toe board loose (demo)',
      }),
      at,
    ),
    env.DB.prepare(sign).bind(
      contact,
      HARBOUR,
      'contact',
      ROBIN,
      DEMO.admin,
      day,
      await seal(contact, { name: null, phone: '0000 00 00 01', firm: null }),
      at,
      at,
    ),
    env.DB.prepare(sign).bind(
      round,
      HARBOUR,
      'round',
      null,
      DEMO.employee,
      day,
      await seal(round, { madeOn: day, remark: 'Cone moved (demo)' }),
      at,
      at,
    ),
    env.DB.prepare(
      "INSERT INTO site_log_photos (id, pollution_event_id, uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at) VALUES (?, ?, ?, 'site-logs/demo', 'image/jpeg', 100, ?, 'stored', ?)",
    ).bind(crypto.randomUUID(), event, DEMO.employee, 'a'.repeat(64), at),
    env.DB.prepare(
      "INSERT INTO pumping_jobs (id, worksite_id, label, recorded_by, created_at, updated_at) VALUES (?, ?, 'Basement (demo)', ?, ?, ?)",
    ).bind(job, HARBOUR, DEMO.employee, at, at),
    env.DB.prepare(
      "INSERT INTO pumping_readings (id, worksite_id, job_id, meter, read_on, litres, recorded_by, created_at, updated_at) VALUES (?, ?, ?, 'M1', '2026-06-01', 1000, ?, ?, ?)",
    ).bind(crypto.randomUUID(), HARBOUR, job, DEMO.employee, at, at),
    env.DB.prepare(
      "INSERT INTO site_permits (id, worksite_id, kind, valid_from, valid_until, created_at, updated_at) VALUES (?, ?, 'scaffold', '2026-05-01', '2026-07-01', ?, ?)",
    ).bind(permit, HARBOUR, at, at),
    env.DB.prepare(street).bind(
      letter,
      permit,
      HARBOUR,
      'letter',
      ROBIN,
      DEMO.employee,
      await sealStreet(letter, { contactPhone: '0000 00 00 02' }),
      at,
      at,
    ),
    env.DB.prepare(street).bind(
      parking,
      permit,
      HARBOUR,
      'parking',
      null,
      DEMO.employee,
      await sealStreet(parking, { startsOn: '2026-06-03' }),
      at,
      at,
    ),
    env.DB.prepare(
      "INSERT INTO site_power_cards (id, worksite_id, recorded_by, kind, created_at, updated_at) VALUES (?, ?, ?, 'temporary', ?, ?)",
    ).bind(crypto.randomUUID(), HARBOUR, DEMO.employee, at, at),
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
    await siteLogs();
    const response = await call(`/api/v1/privacy/export?workerId=${ROBIN}`, {
      cookie: admin,
      env: { OFFICIAL_ID_KEY: KEY },
    });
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
        'privacyRequests',
        'accidents',
        'agencyInvoiceLines',
        'agentProposals',
        'assignments',
        'auditEvents',
        'crewMessagesReceived',
        'crewMessagesSent',
        'dossierDocuments',
        'economicUnemploymentNotices',
        'engagements',
        'invoicedTime',
        'lendingNotes',
        'materials',
        'member',
        'officialIdentifiers',
        'officialSubmissions',
        'photos',
        'rateLimitRefusals',
        'safetyProfile',
        'safetyQualifications',
        'sessions',
        'shifts',
        'siteDiaryEntries',
        'studentContracts',
        'weatherStops',
        'weatherStopsRecorded',
        'weekendNoticesRecorded',
        'siteLinks',
        'snagChanges',
        'snagPhotos',
        'snagsRecorded',
        'groundFindingsRecorded',
        'groundFindingReports',
        'asbestosAnswers',
        'asbestosRemovals',
        'asbestosOutcomes',
        'groundFindingPhotos',
        'conditionRounds',
        'conditionPlaces',
        'conditionPhotos',
        'pollutionRecorded',
        'pollutionNotices',
        'repairsRecorded',
        'signContact',
        'signRecords',
        'scaffoldInspections',
        'siteLogPhotos',
        'pumpingReadings',
        'pumpingJobs',
        'timeAdjustments',
        'timeEvents',
        'timesheetApprovals',
        'timesheets',
        'worker',
        'workOrders',
        'workerRequests',
        'weatherNoticeNumbers',
        'dimonaReferences',
        'permitRenewals',
        'ninePointsAnswers',
        'fitnessDecisions',
        'awayStays',
        'wageClaims',
        'competentPersons',
        'preventionContacts',
        'contractKinds',
        'longService',
        'driverCards',
        'neighbourLetterContact',
        'neighbourLettersRecorded',
        'parkingSigns',
        'sitePowerCards',
        'workingTimeAgreements',
        'wageCategories',
        'travelDays',
        'supplementHours',
        'ownTools',
        'workerItems',
        'teamWork',
        'teamWorkConfirmed',
        'vehicleAssignments',
        'vehicleLetters',
        'sickPayClaims',
        'leaveAllowances',
        'trainingAttendance',
        'apprenticeships',
        'mentorOf',
        'trips',
        'tripCorrections',
        'expenseReceipts',
        'expenseReceiptRejections',
        'purchaseRequests',
        'purchaseDeliveries',
        'deliveryDamages',
        'siteCoordinatorLinks',
        'welcomeRecords',
        'workstationSheets',
        'welcomesAccompanied',
        'firstAidCard',
        'flexiJobs',
        'applianceVisits',
        'welcomesOrganised',
      ].sort(),
    );
    expect(data.sections['vehicleAssignments']).toHaveLength(1);
    // Readable in the export, encrypted in the database (ADR 0151).
    expect(data.sections['signContact']?.[0]).toMatchObject({ phone: '0000 00 00 01' });
    expect(data.sections['neighbourLetterContact']?.[0]).toMatchObject({
      contactPhone: '0000 00 00 02',
    });
    expect(data.sections['signRecords']).toMatchObject([
      { kind: 'round', remark: 'Cone moved (demo)' },
    ]);
    expect(data.sections['scaffoldInspections']).toMatchObject([
      { result: 'remark', remark: 'Toe board loose (demo)' },
    ]);
    expect(data.sections['siteCoordinatorLinks']).toEqual([
      {
        worksite: 'Harbour Lane 12 (demo)',
        coordinatorCompany: 'Example Safety Coordination (demo)',
        appointedOn: '2026-05-20',
        updatedAt: '2026-06-01T08:00:00.000Z',
      },
    ]);
    expect(data.sections['trips']?.[0]).toMatchObject({
      recordedEndReading: 1042,
      endReading: 1024,
      unit: 'km',
    });
    const text = JSON.stringify(data);
    expect(text).not.toContain(KIM);
    expect(text).not.toContain('Kim only');
    expect(text).not.toContain('Admin only');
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
