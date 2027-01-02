import { SIGN_SCOPE, STREET_SCOPE } from './d1-site-log-store';
import type {
  ErasureOutcome,
  ErasureStore,
  ErasureSubject,
  PersonalDataExport,
  PrivacyStore,
} from '../../application/privacy-ports';
import type { RecordSealer } from '../../application/sealed-records';
import { ACCIDENT_SCOPE, UNSEALED_FACTS } from './d1-accident-store';
import type { ErasureFacts } from '../../domain/erasure';
import { SCAFFOLD_SCOPE } from './d1-risky-work-store';
import { exportSealedRecords } from './d1-sealed-record-store';

/**
 * Kept compliance evaluations the person kept or recorded a status on, listed only when the
 * company chose so (ADR 0025 third amendment). Site facts only; no other person's name.
 */
const COMPLIANCE_EVIDENCE = {
  name: 'complianceEvidence',
  by: 'user',
  sql: `SELECT e.id, w.label AS worksiteLabel, e.evaluation_date AS date, e.obligation,
          e.rule_version AS ruleVersion, e.state, e.reason, e.status,
          e.status_reference AS statusReference,
          CASE WHEN e.recorded_by = ?1 THEN e.recorded_at END AS keptAt,
          CASE WHEN e.status_by = ?1 THEN e.status_at END AS statusRecordedAt
        FROM compliance_evidence e JOIN worksites w ON w.id = e.worksite_id
        WHERE e.recorded_by = ?1 OR e.status_by = ?1 ORDER BY e.evaluation_date, e.recorded_at`,
} as const;

/** NULL ids never match, so a person without a login or worker record simply has empty sections. */
const NONE = '00000000-0000-0000-0000-000000000000';

/**
 * A receipt the company's invoice archive still keeps (ADR 0045): its image is not erased.
 * `archive_until` is the company's local day, the last of the seven years from 1 January after the
 * invoice date (VAT Code art. 60 § 3, as amended by the Act of 18 December 2025, art. 97), counted
 * from the later of the year paid and the year sent in because Flie does not record the invoice's
 * date (ADR 0037, D-470ba215-7ab8-42d4-859a-212bd28412c4). The
 * database's day is UTC, which in a time zone behind UTC is already the next day; comparing with
 * the UTC day before keeps the file through the whole local last day, at most one day longer.
 */
const ARCHIVED = "(archive_until IS NOT NULL AND archive_until >= date('now', '-1 day'))";

/**
 * Explicit column lists with camelCase names: the export contains exactly
 * these columns, never a token hash or another person's details beyond the
 * names needed to read a record.
 */
interface Section {
  readonly name: string;
  readonly sql: string;
  readonly by: 'user' | 'worker' | 'both';
  /** The scope of the `sealed` column (ADR 0153); its facts are exported opened. */
  readonly opens?: string;
}
const SECTIONS: readonly Section[] = [
  {
    name: 'member',
    by: 'user',
    sql: `SELECT id, display_name AS displayName, role, status, oidc_issuer AS signInIssuer,
            created_at AS createdAt, updated_at AS updatedAt, deactivated_at AS deactivatedAt
          FROM users WHERE id = ?1`,
  },
  {
    name: 'sessions',
    by: 'user',
    sql: `SELECT created_at AS createdAt, expires_at AS expiresAt, revoked_at AS revokedAt
          FROM sessions WHERE user_id = ?1 ORDER BY created_at`,
  },
  {
    // Crew messages the person sent (BC20): the text and how many were asked to read it, no names.
    name: 'crewMessagesSent',
    by: 'user',
    sql: `SELECT m.id, s.label AS worksite, m.message_date AS date, m.kind,
            m.original_language AS originalLanguage,
            (SELECT json_group_array(json_object('language', v.language, 'body', v.body,
               'suggested', json(CASE v.suggested WHEN 1 THEN 'true' ELSE 'false' END)))
               FROM (SELECT * FROM crew_message_versions WHERE message_id = m.id ORDER BY position) v) AS versions,
            m.sent_at AS sentAt,
            (SELECT count(*) FROM crew_message_recipients r WHERE r.message_id = m.id) AS recipients
          FROM crew_messages m JOIN worksites s ON s.id = m.worksite_id
          WHERE m.sent_by = ?1 ORDER BY m.message_date, m.sent_at`,
  },
  {
    // Site diary entries the person last changed (BC7, ADR 0051): the site, day, weather and note.
    name: 'siteDiaryEntries',
    by: 'user',
    sql: `SELECT d.id, s.label AS worksite, d.diary_date AS date, d.weather, d.note,
            d.day_mark AS dayMark, d.measures,
            d.updated_at AS updatedAt
          FROM site_diary_entries d JOIN worksites s ON s.id = d.worksite_id
          WHERE d.updated_by = ?1 ORDER BY d.diary_date, d.updated_at`,
  },
  {
    // Weather stops the person recorded (BC6, ADR 0091): the site, times and weather, no names.
    name: 'weatherStopsRecorded',
    by: 'user',
    sql: `SELECT t.id, s.label AS worksite, t.stop_date AS date, t.kind, t.weather,
            t.stopped_at AS stoppedAt, t.resumed_at AS resumedAt, t.recorded_at AS recordedAt
          FROM weather_stops t JOIN worksites s ON s.id = t.worksite_id
          WHERE t.recorded_by = ?1 ORDER BY t.stop_date, t.stopped_at`,
  },
  {
    // Letters on weekend work the person recorded (BC22, ADR 0044): no worker is named in them.
    name: 'weekendNoticesRecorded',
    by: 'user',
    sql: `SELECT n.letter_id AS id, s.label AS worksite, n.work_date AS date,
            n.notified_on AS notifiedOn, n.notified_to AS notifiedTo, n.ground,
            n.recorded_at AS recordedAt
          FROM weekend_work_notices n JOIN worksites s ON s.id = n.worksite_id
          WHERE n.recorded_by = ?1 ORDER BY n.work_date, n.letter_id`,
  },
  {
    // Teams the person confirmed as an administrator (BC51, ADR 0125), without the members.
    name: 'teamWorkConfirmed',
    by: 'user',
    sql: `SELECT d.id, s.label AS worksite, d.work_date AS date, d.outcome, d.task,
            d.confirmed_at AS confirmedAt
          FROM team_work_days d JOIN worksites s ON s.id = d.worksite_id
          WHERE d.confirmed_by = ?1 ORDER BY d.work_date, d.confirmed_at`,
  },
  {
    name: 'rateLimitRefusals',
    by: 'user',
    sql: `SELECT minute FROM rate_limit_refusals WHERE kind = 'mutation' AND subject = ?1 ORDER BY minute`,
  },
  {
    name: 'worker',
    by: 'worker',
    sql: `SELECT id, display_name AS displayName, active, created_at AS createdAt, updated_at AS updatedAt
          FROM workers WHERE id = ?1`,
  },
  {
    name: 'engagements',
    by: 'worker',
    // Manual or not (BC29, ADR 0050 amendment of 16 December 2026) goes with the engagement, as
    // does the day the company saw the Limosa receipt (ADR 0031 amendment of 23 December 2026)
    // and what the company recorded of a part-time contract (BC55, ADR 0124).
    sql: `SELECT e.id, m.display_name AS employer, e.starts_on AS startsOn, e.ends_on AS endsOn,
            e.worker_category AS workerCategory, e.limosa_seen_on AS limosaSeenOn,
            e.part_time_schedule AS partTimeSchedule,
            e.part_time_weekly_minutes AS partTimeWeeklyMinutes,
            e.part_time_reference_months AS partTimeReferenceMonths
          FROM engagements e JOIN employers m ON m.id = e.employer_id WHERE e.worker_id = ?1 ORDER BY e.starts_on`,
  },
  {
    name: 'assignments',
    by: 'worker',
    sql: `SELECT a.id, s.label AS worksite, a.site_role AS siteRole, a.starts_on AS startsOn, a.ends_on AS endsOn
          FROM assignments a JOIN worksites s ON s.id = a.worksite_id WHERE a.worker_id = ?1 ORDER BY a.starts_on`,
  },
  {
    name: 'timeEvents',
    by: 'worker',
    sql: `SELECT e.id, e.sequence, e.event_type AS type, e.occurred_at AS occurredAt, e.received_at AS receivedAt,
            s.label AS worksite, e.source
          FROM time_events e LEFT JOIN worksites s ON s.id = e.worksite_id WHERE e.worker_id = ?1 ORDER BY e.sequence`,
  },
  {
    name: 'siteLinks',
    by: 'worker',
    sql: `SELECT c.id, c.event_id AS eventId, s.label AS worksite, c.reason, c.created_at AS createdAt
          FROM time_corrections c JOIN time_events e ON e.id = c.event_id LEFT JOIN worksites s ON s.id = c.worksite_id
          WHERE e.worker_id = ?1 ORDER BY c.created_at`,
  },
  {
    name: 'timeAdjustments',
    by: 'worker',
    sql: `SELECT a.id, a.kind, a.event_type AS type, a.occurred_at AS occurredAt, s.label AS worksite,
            a.target_event_id AS targetEventId, a.reason, u.display_name AS madeBy, a.created_at AS createdAt
          FROM time_adjustments a LEFT JOIN worksites s ON s.id = a.worksite_id LEFT JOIN users u ON u.id = a.actor_user_id
          WHERE a.worker_id = ?1 ORDER BY a.created_at`,
  },
  {
    name: 'timesheets',
    by: 'worker',
    sql: `SELECT week_start AS weekStart, state, revision, submitted_at AS submittedAt, approved_at AS approvedAt,
            snapshot, updated_at AS updatedAt
          FROM timesheets WHERE worker_id = ?1 ORDER BY week_start`,
  },
  {
    name: 'timesheetApprovals',
    by: 'worker',
    sql: `SELECT a.id, a.week_start AS weekStart, a.sequence, a.revision, a.snapshot, ua.display_name AS approvedBy,
            a.approved_at AS approvedAt, ur.display_name AS reopenedBy, a.reopened_at AS reopenedAt, a.reopen_reason AS reopenReason,
            a.payroll_given_at AS givenToPayrollAt
          FROM timesheet_approvals a LEFT JOIN users ua ON ua.id = a.approved_by LEFT JOIN users ur ON ur.id = a.reopened_by
          WHERE a.worker_id = ?1 ORDER BY a.week_start, a.sequence`,
  },
  {
    name: 'workOrders',
    by: 'worker',
    sql: `SELECT o.id, s.label AS worksite, o.title, o.description, o.planned_on AS plannedOn, o.state,
            o.completion_note AS completionNote, o.created_at AS createdAt, o.updated_at AS updatedAt
          FROM work_orders o JOIN worksites s ON s.id = o.worksite_id WHERE o.assignee_worker_id = ?1 ORDER BY o.planned_on`,
  },
  {
    name: 'photos',
    by: 'user',
    sql: `SELECT id, work_order_id AS workOrderId, content_type AS contentType, size_bytes AS sizeBytes, sha256,
            state, created_at AS createdAt,
            '/api/v1/work-orders/' || work_order_id || '/photos/' || id AS download
          FROM work_order_photos WHERE uploader_user_id = ?1 ORDER BY created_at`,
  },
  {
    // Snags the person recorded (BC19, ADR 0040), with their state now and who must fix them.
    name: 'snagsRecorded',
    by: 'user',
    sql: `SELECT n.id, s.label AS worksite, n.location, n.description, e.display_name AS responsible,
            n.fix_by AS fixBy, n.state, n.recorded_at AS recordedAt, n.updated_at AS updatedAt
          FROM snags n JOIN worksites s ON s.id = n.worksite_id
          LEFT JOIN employers e ON e.id = n.responsible_employer_id
          WHERE n.recorded_by = ?1 ORDER BY n.recorded_at`,
  },
  {
    // Changes the person made to snags: named who fixes it, fixed, accepted or reopened.
    name: 'snagChanges',
    by: 'user',
    sql: `SELECT c.id, c.snag_id AS snagId, c.action, c.state_after AS stateAfter, c.occurred_at AS occurredAt
          FROM snag_changes c WHERE c.actor_user_id = ?1 AND c.action <> 'record' ORDER BY c.occurred_at`,
  },
  {
    // Photos of snags the person took (BC19); they are erased with the person.
    name: 'snagPhotos',
    by: 'user',
    sql: `SELECT id, snag_id AS snagId, content_type AS contentType, size_bytes AS sizeBytes, sha256,
            state, created_at AS createdAt,
            '/api/v1/snags/' || snag_id || '/photos/' || id AS download
          FROM snag_photos WHERE uploader_user_id = ?1 ORDER BY created_at`,
  },
  {
    // Unexpected cables, pipes or suspect material the person recorded (ADR 0066, ADR 0096).
    name: 'groundFindingsRecorded',
    by: 'user',
    sql: `SELECT f.id, f.work_order_id AS workOrderId, s.label AS worksite, f.subject, f.installation, f.situation,
            f.offset_cm AS offsetCm, f.damaged, f.note, f.recorded_at AS recordedAt
          FROM ground_findings f JOIN worksites s ON s.id = f.worksite_id
          WHERE f.recorded_by = ?1 ORDER BY f.recorded_at`,
  },
  {
    // Whom the person, for the office, recorded telling about a finding, and when.
    name: 'groundFindingReports',
    by: 'user',
    sql: `SELECT c.id, c.finding_id AS findingId, c.told_whom AS toldWhom, c.told_at AS toldAt,
            c.occurred_at AS occurredAt
          FROM ground_finding_changes c WHERE c.actor_user_id = ?1 AND c.action = 'report' ORDER BY c.occurred_at`,
  },
  {
    // What the person, for the office, recorded about asbestos before a job (BC48, ADR 0096).
    name: 'asbestosAnswers',
    by: 'user',
    sql: `SELECT work_order_id AS workOrderId, answer, answered_on AS answeredOn, reference,
            updated_at AS updatedAt
          FROM work_order_asbestos WHERE updated_by = ?1 ORDER BY updated_at`,
  },
  {
    // The company's own removal work and its notice, as the person last saved them (ADR 0198).
    name: 'asbestosRemovals',
    by: 'user',
    sql: `SELECT work_order_id AS workOrderId, method, notice_sent_on AS noticeSentOn,
            notice_start_on AS noticeStartOn, notice_reference AS noticeReference,
            agreed_on AS agreedOn, updated_at AS updatedAt
          FROM work_order_asbestos_removals WHERE updated_by = ?1 ORDER BY updated_at`,
  },
  {
    // The analysis and the decision to resume after a find, as the person recorded them.
    name: 'asbestosOutcomes',
    by: 'user',
    sql: `SELECT finding_id AS findingId, result, result_on AS resultOn,
            result_reference AS resultReference, restart_on AS restartOn, restart_by AS restartBy,
            updated_at AS updatedAt
          FROM asbestos_finding_outcomes WHERE updated_by = ?1 ORDER BY updated_at`,
  },
  {
    // Photos of findings the person took (BC27); they are erased with the person.
    name: 'groundFindingPhotos',
    by: 'user',
    sql: `SELECT id, finding_id AS findingId, content_type AS contentType, size_bytes AS sizeBytes, sha256,
            state, created_at AS createdAt,
            '/api/v1/ground-findings/' || finding_id || '/photos/' || id AS download
          FROM ground_finding_photos WHERE uploader_user_id = ?1 ORDER BY created_at`,
  },
  {
    // Rounds of photos of the street and the neighbours the person recorded (BC54, ADR 0127). They
    // stay with the site when the person is erased, under the label.
    name: 'conditionRounds',
    by: 'user',
    sql: `SELECT r.id, s.label AS worksite, r.kind, r.taken_on AS takenOn, r.remarks,
            r.recorded_at AS recordedAt
          FROM condition_rounds r JOIN worksites s ON s.id = r.worksite_id
          WHERE r.recorded_by = ?1 ORDER BY r.recorded_at`,
  },
  {
    name: 'conditionPlaces',
    by: 'user',
    sql: `SELECT id, round_id AS roundId, place, remark, interior, recorded_at AS recordedAt
          FROM condition_places WHERE recorded_by = ?1 ORDER BY recorded_at`,
  },
  {
    name: 'conditionPhotos',
    by: 'user',
    sql: `SELECT id, place_id AS placeId, content_type AS contentType, size_bytes AS sizeBytes, sha256,
            state, taken_at AS takenAt, created_at AS createdAt,
            '/api/v1/condition-places/' || place_id || '/photos/' || id AS download
          FROM condition_photos WHERE uploader_user_id = ?1 ORDER BY created_at`,
  },
  {
    // Pollution the person recorded and whom they told (BC84, ADR 0150). It stays with the site
    // when they are erased, under the label, as do the other logs below.
    name: 'pollutionRecorded',
    by: 'user',
    sql: `SELECT e.id, s.label AS worksite, e.cause, e.happened_on AS happenedOn,
            e.happened_time AS happenedTime, e.place, e.product, e.litres, e.measures,
            e.created_at AS recordedAt
          FROM pollution_events e JOIN worksites s ON s.id = e.worksite_id
          WHERE e.recorded_by = ?1 ORDER BY e.created_at`,
  },
  {
    name: 'pollutionNotices',
    by: 'user',
    sql: `SELECT id, event_id AS eventId, party, whom, told_on AS toldOn, told_time AS toldTime, how,
            created_at AS recordedAt
          FROM pollution_notices WHERE recorded_by = ?1 ORDER BY created_at`,
  },
  {
    // What they recorded about a complaint after handover (BC64, ADR 0176).
    name: 'repairsRecorded',
    by: 'user',
    sql: `SELECT id, file_id AS fileId, done_on AS doneOn, outcome, note, created_at AS recordedAt
          FROM after_sales_repairs WHERE recorded_by = ?1 ORDER BY created_at`,
  },
  {
    // The person as the contact for the signs of a site (BC87, ADR 0151); goes when they are erased.
    name: 'signContact',
    by: 'worker',
    opens: SIGN_SCOPE,
    sql: `SELECT r.id, s.label AS worksite, r.sealed, r.updated_at AS updatedAt
          FROM sign_records r JOIN worksites s ON s.id = r.worksite_id
          WHERE r.worker_id = ?1 ORDER BY r.updated_at`,
  },
  {
    // Rounds and calls about signs they recorded; a contact they typed is about somebody else.
    name: 'signRecords',
    by: 'user',
    opens: SIGN_SCOPE,
    sql: `SELECT r.id, s.label AS worksite, r.kind, r.sealed, r.created_at AS recordedAt
          FROM sign_records r JOIN worksites s ON s.id = r.worksite_id
          WHERE r.recorded_by = ?1 AND r.kind <> 'contact' ORDER BY r.created_at`,
  },
  {
    // Scaffolds they inspected (BC102, ADR 0237); these go when they are erased.
    name: 'scaffoldInspections',
    by: 'user',
    opens: SCAFFOLD_SCOPE,
    sql: `SELECT r.id, s.label AS worksite, r.inspected_on AS inspectedOn, r.sealed,
            r.created_at AS recordedAt
          FROM scaffold_inspections r JOIN worksites s ON s.id = r.worksite_id
          WHERE r.recorded_by = ?1 ORDER BY r.created_at`,
  },
  {
    // The person as the contact in a letter to the neighbours (BC103, ADR 0245); goes when erased.
    name: 'neighbourLetterContact',
    by: 'worker',
    opens: STREET_SCOPE,
    sql: `SELECT r.id, s.label AS worksite, r.sealed, r.updated_at AS updatedAt
          FROM street_records r JOIN worksites s ON s.id = r.worksite_id
          WHERE r.worker_id = ?1 ORDER BY r.updated_at`,
  },
  {
    // Signs for parking places they recorded (BC123, ADR 0246); a letter names somebody else.
    name: 'parkingSigns',
    by: 'user',
    opens: STREET_SCOPE,
    sql: `SELECT r.id, s.label AS worksite, r.sealed, r.created_at AS recordedAt
          FROM street_records r JOIN worksites s ON s.id = r.worksite_id
          WHERE r.recorded_by = ?1 AND r.kind = 'parking' ORDER BY r.created_at`,
  },
  {
    name: 'neighbourLettersRecorded',
    by: 'user',
    sql: `SELECT r.id, s.label AS worksite, r.created_at AS recordedAt
          FROM street_records r JOIN worksites s ON s.id = r.worksite_id
          WHERE r.recorded_by = ?1 AND r.kind = 'letter' ORDER BY r.created_at`,
  },
  {
    // Temporary connections they recorded (BC112, ADR 0247).
    name: 'sitePowerCards',
    by: 'user',
    sql: `SELECT c.id, s.label AS worksite, c.created_at AS recordedAt
          FROM site_power_cards c JOIN worksites s ON s.id = c.worksite_id
          WHERE c.recorded_by = ?1 ORDER BY c.created_at`,
  },
  {
    name: 'siteLogPhotos',
    by: 'user',
    sql: `SELECT id, content_type AS contentType, size_bytes AS sizeBytes, sha256, state,
            created_at AS createdAt,
            CASE WHEN pollution_event_id IS NOT NULL
                THEN '/api/v1/pollution-events/' || pollution_event_id
              WHEN sign_record_id IS NOT NULL THEN '/api/v1/sign-records/' || sign_record_id
              WHEN damaged_delivery_id IS NOT NULL
                THEN '/api/v1/purchase-deliveries/' || damaged_delivery_id || '/damage'
              ELSE '/api/v1/street-records/' || street_record_id END || '/photos/' || id AS download
          FROM site_log_photos WHERE uploader_user_id = ?1 ORDER BY created_at`,
  },
  {
    // Meter readings and pumping jobs the person recorded (BC88, ADR 0152).
    name: 'pumpingReadings',
    by: 'user',
    sql: `SELECT r.id, s.label AS worksite, r.meter, r.read_on AS readOn, r.litres,
            r.created_at AS recordedAt
          FROM pumping_readings r JOIN worksites s ON s.id = r.worksite_id
          WHERE r.recorded_by = ?1 ORDER BY r.created_at`,
  },
  {
    name: 'pumpingJobs',
    by: 'user',
    sql: `SELECT j.id, s.label AS worksite, j.label, j.created_at AS recordedAt
          FROM pumping_jobs j JOIN worksites s ON s.id = j.worksite_id
          WHERE j.recorded_by = ?1 ORDER BY j.created_at`,
  },
  {
    // Materials the person booked or reversed on work orders (E1, ADR 0026).
    name: 'materials',
    by: 'user',
    sql: `SELECT m.id, m.work_order_id AS workOrderId, o.title AS workOrder, m.item,
            m.quantity_thousandths AS quantityThousandths, m.unit, m.reverses_id AS reversesId,
            m.booked_at AS bookedAt
          FROM work_order_materials m JOIN work_orders o ON o.id = m.work_order_id
          WHERE m.booked_by = ?1 ORDER BY m.booked_at`,
  },
  {
    name: 'shifts',
    by: 'worker',
    sql: `SELECT h.id, s.label AS worksite, h.shift_date AS date, h.starts_at AS startsAt, h.ends_at AS endsAt, h.note,
            h.day_off_reason AS dayOffReason
          FROM shifts h JOIN worksites s ON s.id = h.worksite_id WHERE h.worker_id = ?1 ORDER BY h.shift_date, h.starts_at`,
  },
  {
    name: 'absences',
    by: 'worker',
    // The kind says a day of "no work, economic reasons" (BC42 Part B, ADR 0064).
    sql: `SELECT id, absence_date AS date, starts_at AS startsAt, ends_at AS endsAt, reason,
            CASE kind WHEN 'economic_unemployment' THEN 'economic-unemployment' ELSE 'other' END AS kind
          FROM absences WHERE worker_id = ?1 ORDER BY absence_date, starts_at`,
  },
  {
    // Economic-unemployment notices naming them, as the office stated them (BC42 Part B, ADR
    // 0064): the period, the form, the site, the notice day and the RVA number with its date.
    // How many others the notice names, never who.
    name: 'economicUnemploymentNotices',
    by: 'worker',
    sql: `SELECT n.id, n.kind, n.first_day AS firstDay, n.last_day AS lastDay,
            CASE n.form WHEN 'posting_site' THEN 'posting-site' WHEN 'posting_company' THEN 'posting-company'
              ELSE 'letter' END AS form,
            s.label AS worksite, n.notice_date AS noticeDate, n.rva_number AS rvaNumber,
            n.rva_date AS rvaDate,
            (SELECT count(*) - 1 FROM economic_unemployment_notice_workers o WHERE o.notice_id = n.id)
              AS otherWorkers
          FROM economic_unemployment_notice_workers w
          JOIN economic_unemployment_notices n ON n.id = w.notice_id
          LEFT JOIN worksites s ON s.id = n.worksite_id
          WHERE w.worker_id = ?1 ORDER BY n.first_day, n.id`,
  },
  {
    // Weather stops that covered them (BC6, ADR 0091), with their planned times of that day.
    name: 'weatherStops',
    by: 'worker',
    sql: `SELECT t.id, s.label AS worksite, t.stop_date AS date, t.kind, t.weather,
            t.stopped_at AS stoppedAt, t.resumed_at AS resumedAt,
            json(CASE t.kept_available WHEN 1 THEN 'true' ELSE 'false' END) AS keptAvailable,
            json(CASE t.withdrawn WHEN 1 THEN 'true' ELSE 'false' END) AS withdrawn, m.planned
          FROM weather_stop_workers m JOIN weather_stops t ON t.id = m.stop_id
          JOIN worksites s ON s.id = t.worksite_id
          WHERE m.worker_id = ?1 ORDER BY t.stop_date, t.stopped_at`,
  },
  {
    // Their voluntary overtime and Saturday agreements (BC22, ADR 0044 amendment).
    name: 'workingTimeAgreements',
    by: 'worker',
    sql: `SELECT id, kind, starts_on AS startsOn, ends_on AS endsOn, reference, created_at AS createdAt
          FROM working_time_arrangements WHERE worker_id = ?1 ORDER BY starts_on, kind`,
  },
  {
    // The wage categories the company recorded for them (BC35, ADR 0077).
    name: 'wageCategories',
    by: 'worker',
    sql: `SELECT id, category, crew_leader AS crewLeader, starts_on AS startsOn, created_at AS createdAt
          FROM wage_categories WHERE worker_id = ?1 ORDER BY starts_on`,
  },
  {
    // Their daily travel: how, and how many kilometres (BC35, ADR 0077).
    name: 'travelDays',
    by: 'worker',
    sql: `SELECT id, travel_date AS date, role, kilometre_tenths / 10.0 AS kilometres,
            created_at AS createdAt
          FROM travel_days WHERE worker_id = ?1 ORDER BY travel_date, role`,
  },
  {
    // Their hours of work with a sector supplement (BC35, ADR 0118).
    name: 'supplementHours',
    by: 'worker',
    sql: `SELECT id, work_date AS date, supplement, case_no AS caseNo, minutes,
            created_at AS createdAt
          FROM supplement_hours WHERE worker_id = ?1 ORDER BY work_date, supplement, case_no`,
  },
  {
    // Whether they own the tools of a trade, from a date (BC35, ADR 0118).
    name: 'ownTools',
    by: 'worker',
    sql: `SELECT id, trade, starts_on AS startsOn, created_at AS createdAt
          FROM own_tools WHERE worker_id = ?1 ORDER BY starts_on`,
  },
  {
    // Things the company handed to them (BC72, ADR 0138), also while the choice is off.
    name: 'workerItems',
    by: 'worker',
    sql: `SELECT id, kind, name, identifier, quantity, given_on AS givenOn,
            returned_on AS returnedOn, created_at AS createdAt
          FROM worker_items WHERE worker_id = ?1 ORDER BY given_on, id`,
  },
  {
    // The teams they were confirmed in, or not (BC51, ADR 0125), without who else was in them.
    name: 'teamWork',
    by: 'worker',
    sql: `SELECT d.id, s.label AS worksite, d.work_date AS date, d.outcome, d.task, m.minutes,
            json(CASE m.learner WHEN 1 THEN 'true' ELSE 'false' END) AS learner,
            d.confirmed_at AS confirmedAt
          FROM team_work_members m JOIN team_work_days d ON d.id = m.team_work_id
          JOIN worksites s ON s.id = d.worksite_id
          WHERE m.worker_id = ?1 ORDER BY d.work_date, d.confirmed_at`,
  },
  {
    // Holiday and absence requests (E2, ADR 0024): reason category, days and decisions.
    name: 'absenceRequests',
    by: 'worker',
    sql: `SELECT r.id, r.category, r.first_date AS firstDate, r.last_date AS lastDate, r.minutes,
            (SELECT json_group_array(json_object('date', d.day_date, 'startsAt', d.starts_at,
                'endsAt', d.ends_at, 'minutes', d.minutes))
               FROM (SELECT * FROM absence_request_days WHERE request_id = r.id ORDER BY day_date) d) AS days,
            r.state, r.decision_reason AS decisionReason,
            r.construction_catch_up AS constructionCatchUp, u.display_name AS decidedBy,
            r.decided_at AS decidedAt, r.created_at AS createdAt, r.updated_at AS updatedAt
          FROM absence_requests r LEFT JOIN users u ON u.id = r.decided_by
          WHERE r.worker_id = ?1 ORDER BY r.first_date`,
  },
  {
    // Crew messages sent to the person (BC20, ADR 0034), every version and their confirmation.
    name: 'crewMessagesReceived',
    by: 'worker',
    sql: `SELECT m.id, s.label AS worksite, m.message_date AS date, m.kind,
            m.original_language AS originalLanguage,
            (SELECT json_group_array(json_object('language', v.language, 'body', v.body,
               'suggested', json(CASE v.suggested WHEN 1 THEN 'true' ELSE 'false' END)))
               FROM (SELECT * FROM crew_message_versions WHERE message_id = m.id ORDER BY position) v) AS versions,
            u.display_name AS sentBy, m.sent_at AS sentAt,
            r.confirmed_at AS confirmedAt, r.confirmed_language AS confirmedLanguage
          FROM crew_message_recipients r JOIN crew_messages m ON m.id = r.message_id
          JOIN worksites s ON s.id = m.worksite_id JOIN users u ON u.id = m.sent_by
          WHERE r.worker_id = ?1 ORDER BY m.message_date, m.sent_at`,
  },
  {
    // Official attendance submissions (BE2): provider, action, times and the provider's receipt.
    name: 'officialSubmissions',
    by: 'worker',
    sql: `SELECT o.id, o.provider, o.action, s.label AS worksite, o.declaration_reference AS declarationReference,
            o.occurred_at AS occurredAt, o.registration_date AS registrationDate, o.state,
            o.receipt_reference AS receiptReference, o.created_at AS createdAt
          FROM official_submissions o JOIN worksites s ON s.id = o.worksite_id WHERE o.worker_id = ?1
          ORDER BY o.created_at`,
  },
  {
    // Vehicles and trips (E3): odometer readings only, never a location.
    name: 'vehicleAssignments',
    by: 'worker',
    sql: `SELECT a.id, v.label AS vehicle, v.plate, a.starts_on AS startsOn, a.ends_on AS endsOn
          FROM vehicle_assignments a JOIN vehicles v ON v.id = a.vehicle_id WHERE a.worker_id = ?1
          ORDER BY a.starts_on`,
  },
  {
    name: 'trips',
    by: 'worker',
    sql: `SELECT t.id, v.label AS vehicle, v.plate, v.odometer_unit AS unit, t.trip_date AS tripDate,
            t.recorded_start_reading AS recordedStartReading, t.recorded_end_reading AS recordedEndReading,
            t.start_reading AS startReading, t.end_reading AS endReading, t.purpose, s.label AS worksite,
            t.recorded_at AS recordedAt, t.late_reason AS lateReason
          FROM vehicle_trips t JOIN vehicles v ON v.id = t.vehicle_id LEFT JOIN worksites s ON s.id = t.worksite_id
          WHERE t.worker_id = ?1 ORDER BY t.trip_date, t.start_reading`,
  },
  {
    name: 'tripCorrections',
    by: 'worker',
    sql: `SELECT c.id, c.trip_id AS tripId, c.previous_start_reading AS previousStartReading,
            c.previous_end_reading AS previousEndReading, c.start_reading AS startReading,
            c.end_reading AS endReading, c.reason, u.display_name AS madeBy, c.corrected_at AS correctedAt
          FROM vehicle_trip_corrections c JOIN vehicle_trips t ON t.id = c.trip_id
            LEFT JOIN users u ON u.id = c.corrected_by
          WHERE t.worker_id = ?1 ORDER BY c.corrected_at`,
  },
  {
    // Restricted identifiers (ADR 0019): whether a national number is held, never the number.
    name: 'officialIdentifiers',
    by: 'worker',
    sql: `SELECT '•••••••' || national_number_last4 AS nationalNumber, updated_at AS updatedAt
          FROM worker_official_ids WHERE worker_id = ?1`,
  },
  {
    // Agency invoices (BC15, ADR 0038): the hours an agency invoiced for this person, and what
    // the office decided about them, withdrawn lines too.
    name: 'agencyInvoiceLines',
    by: 'worker',
    sql: `SELECT l.id, e.display_name AS agency, l.week_start AS weekStart,
            l.invoice_reference AS invoiceReference, l.invoiced_minutes AS invoicedMinutes,
            l.decision, l.decision_note AS decisionNote,
            l.decided_approved_minutes AS decidedApprovedMinutes, u.display_name AS decidedBy,
            l.decided_at AS decidedAt, l.withdrawn_at AS withdrawnAt
          FROM agency_invoice_lines l JOIN employers e ON e.id = l.employer_id
            LEFT JOIN users u ON u.id = l.decided_by
          WHERE l.worker_id = ?1 ORDER BY l.week_start, l.created_at`,
  },
  {
    // Invoices to customers (B3, ADR 0068): the approved minutes of this person's weeks that an
    // invoice line bills, the invoice's number and state, and whether a credit note released it.
    name: 'invoicedTime',
    by: 'worker',
    sql: `SELECT l.id, substr(l.source_key, length(l.source_id) + 2) AS weekStart,
            l.source_quantity AS minutes, i.kind, i.state, i.number, i.issued_on AS issuedOn,
            l.released_by_line_id IS NOT NULL AS released
          FROM invoice_lines l JOIN invoices i ON i.id = l.invoice_id
          WHERE l.source_kind = 'approved-week' AND l.source_id = ?1
          ORDER BY weekStart, l.created_at`,
  },
  {
    // The dossier (BC4, ADR 0031): the documents recorded for this person, withdrawn ones too.
    name: 'dossierDocuments',
    by: 'worker',
    // Its work permits (ADR 0209).
    opens: 'sealed_work_permits.sealed',
    sql: `SELECT id, kind, label, reference, issuing_country AS issuingCountry,
            valid_from AS validFrom, valid_until AS validUntil, note, checked_on AS checkedOn,
            withdrawn_on AS withdrawnOn, NULL AS sealed
          FROM dossier_documents WHERE worker_id = ?1
          UNION ALL SELECT id, 'work-permit', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, sealed
          FROM sealed_work_permits WHERE worker_id = ?1 ORDER BY validFrom`,
  },
  {
    // What the company's agents propose about them and still waits (ADR 0071).
    name: 'agentProposals',
    by: 'worker',
    opens: 'sealed_permit_proposals.sealed',
    sql: `SELECT p.id, a.display_name AS agent, p.kind, p.label, p.reference,
            p.issuing_country AS issuingCountry, p.valid_from AS validFrom,
            p.valid_until AS validUntil, p.source, p.created_at AS createdAt, s.sealed
          FROM agent_proposals p JOIN agents a ON a.id = p.agent_id
          LEFT JOIN sealed_permit_proposals s ON s.id = p.id
          WHERE p.worker_id = ?1 ORDER BY p.created_at`,
  },
  {
    // Lending notes about them (BC26, ADR 0047 amendment): the borrowing company, the days and
    // the permission or notice reference the company recorded.
    name: 'lendingNotes',
    by: 'worker',
    sql: `SELECT n.id, m.display_name AS borrowerEmployer,
            n.borrower_company_number AS borrowerCompanyNumber, n.starts_on AS startsOn,
            n.ends_on AS endsOn, n.reference_kind AS referenceKind, n.reference,
            n.created_at AS createdAt, n.updated_at AS updatedAt
          FROM lending_notes n LEFT JOIN employers m ON m.id = n.borrower_employer_id
          WHERE n.worker_id = ?1 ORDER BY n.starts_on`,
  },
  {
    // Their welcome as a new worker (BC44, ADR 0065): the day, the colleague and the organiser.
    name: 'welcomeRecords',
    by: 'worker',
    sql: `SELECT r.id, e.starts_on AS engagementStartsOn, r.welcomed_on AS welcomedOn,
            c.display_name AS accompaniedBy, u.display_name AS organiser, r.created_at AS recordedAt
          FROM welcome_records r JOIN engagements e ON e.id = r.engagement_id
            LEFT JOIN workers c ON c.id = r.accompanied_by_worker_id
            LEFT JOIN users u ON u.id = r.organiser_user_id
          WHERE e.worker_id = ?1 ORDER BY r.welcomed_on`,
  },
  {
    // Their workstation sheets as an agency worker (BC44): number, date and the yes/no/unknown.
    name: 'workstationSheets',
    by: 'worker',
    sql: `SELECT e.starts_on AS engagementStartsOn, s.sheet_number AS sheetNumber,
            s.sheet_date AS sheetDate, s.health_surveillance AS healthSurveillance,
            s.created_at AS createdAt, s.updated_at AS updatedAt
          FROM workstation_sheets s JOIN engagements e ON e.id = s.engagement_id
          WHERE e.worker_id = ?1 ORDER BY e.starts_on`,
  },
  {
    // Welcomes where they were the accompanying colleague (BC44): the day only.
    name: 'welcomesAccompanied',
    by: 'worker',
    sql: `SELECT id, welcomed_on AS welcomedOn FROM welcome_records
          WHERE accompanied_by_worker_id = ?1 ORDER BY welcomed_on`,
  },
  {
    // Whether the company's first-aid card names them (BC44).
    name: 'firstAidCard',
    by: 'worker',
    sql: `SELECT c.updated_at AS cardUpdatedAt FROM first_aid_card_workers f
            JOIN first_aid_card c ON c.id = 1 WHERE f.worker_id = ?1`,
  },
  {
    // Welcomes they organised (BC44): the day and when they recorded it.
    name: 'welcomesOrganised',
    by: 'user',
    sql: `SELECT id, welcomed_on AS welcomedOn, created_at AS recordedAt FROM welcome_records
          WHERE organiser_user_id = ?1 ORDER BY welcomed_on`,
  },
  {
    // Safety qualifications (BC8, ADR 0039): references and days, withdrawn ones too.
    name: 'safetyQualifications',
    by: 'worker',
    sql: `SELECT id, kind, label, issuer, reference, obtained_on AS obtainedOn,
            valid_until AS validUntil, exemption_reason AS exemptionReason,
            exemption_ground AS exemptionGround,
            training_level AS trainingLevel, withdrawn_on AS withdrawnOn
          FROM safety_qualifications WHERE worker_id = ?1 ORDER BY obtained_on`,
  },
  {
    // What they asked about their own data (BC63, ADR 0119), also while the log is switched off.
    name: 'privacyRequests',
    by: 'worker',
    sql: `SELECT id, received_on AS receivedOn, request_type AS requestType,
            json(CASE extended WHEN 1 THEN 'true' ELSE 'false' END) AS extended, note,
            closed_on AS closedOn, created_at AS createdAt
          FROM privacy_log WHERE worker_id = ?1 ORDER BY received_on`,
  },
  {
    // Their accidents and first aid (BC37, ADR 0112), also while the company switched the log off;
    // `facts` holds a line that was not sealed yet (ADR 0201).
    name: 'accidents',
    by: 'worker',
    opens: ACCIDENT_SCOPE,
    sql: `SELECT id, sealed, NULL AS facts, created_at AS recordedAt
          FROM accident_records WHERE worker_id = ?1
          UNION ALL SELECT id, NULL, ${UNSEALED_FACTS}, created_at
          FROM accident_log WHERE worker_id = ?1 ORDER BY 4, 1`,
  },
  {
    // Work they did on boilers and cooling in service (BC57, ADR 0116).
    name: 'applianceVisits',
    by: 'worker',
    sql: `SELECT id, appliance_id AS applianceId, done_on AS doneOn, kind,
            worker_number AS workerNumber, reason, findings, parts, created_at AS recordedAt
          FROM appliance_visits WHERE worker_id = ?1 ORDER BY done_on, id`,
  },
  {
    // Letters about a vehicle's fine that name them (BC60, ADR 0128), also while that is off.
    name: 'vehicleLetters',
    by: 'worker',
    sql: `SELECT l.id, v.label AS vehicle, l.facts_on AS factsOn, l.facts_at AS factsAt, l.sender,
            l.holder, l.sent_on AS sentOn, l.received_on AS receivedOn,
            l.notified_on AS notifiedOn, l.reference, l.outcome, l.answered_on AS answeredOn,
            l.closed_on AS closedOn, l.created_at AS recordedAt
          FROM vehicle_letters l JOIN vehicles v ON v.id = l.vehicle_id
          WHERE l.worker_id = ?1 ORDER BY l.facts_on, l.facts_at`,
  },
  {
    // Certificates sent and refunds received for them (ADR 0141), also while the list is off.
    name: 'sickPayClaims',
    by: 'worker',
    sql: `SELECT id, first_day AS firstDay, kind, sent_on AS sentOn, confirmed_on AS confirmedOn,
            outcome, outcome_on AS outcomeOn, created_at AS recordedAt
          FROM sick_pay_claims WHERE worker_id = ?1 ORDER BY first_day`,
  },
  {
    // Their holiday days of a year as the office typed them (BC71, ADR 0142).
    name: 'leaveAllowances',
    by: 'worker',
    sql: `SELECT id, year, half_days / 2.0 AS days, correction_half_days / 2.0 AS correctionDays,
            created_at AS recordedAt
          FROM leave_allowances WHERE worker_id = ?1 ORDER BY year`,
  },
  {
    // The trainings they followed (BC74, ADR 0143), without who else was there.
    name: 'trainingAttendance',
    by: 'worker',
    sql: `SELECT t.id, t.title, t.provider, t.kind,
            json(CASE t.formal WHEN 1 THEN 'true' ELSE 'false' END) AS formal,
            a.training_date AS date, a.minutes
          FROM training_attendance a JOIN trainings t ON t.id = a.training_id
          WHERE a.worker_id = ?1 ORDER BY a.training_date, t.id`,
  },
  {
    // Their apprenticeship or young worker's record (BC75, ADR 0144), with their mentor's name.
    name: 'apprenticeships',
    by: 'worker',
    sql: `SELECT p.id, p.kind, p.starts_on AS startsOn, p.ends_on AS endsOn,
            p.school_days AS schoolDays, p.adult_on AS adultOn, m.display_name AS mentor,
            p.created_at AS recordedAt
          FROM apprentices p LEFT JOIN workers m ON m.id = p.mentor_worker_id
          WHERE p.worker_id = ?1 ORDER BY p.starts_on`,
  },
  {
    // How often they are recorded as a mentor (BC75), without whose.
    name: 'mentorOf',
    by: 'worker',
    sql: `SELECT kind, starts_on AS startsOn, ends_on AS endsOn
          FROM apprentices WHERE mentor_worker_id = ?1 ORDER BY starts_on`,
  },
  {
    // Whether the company marked them a PC 124 blue-collar worker, and when they entered the
    // sector (ADR 0039, amendment of 5 December 2026).
    name: 'safetyProfile',
    by: 'worker',
    sql: `SELECT pc124_blue_collar AS pc124BlueCollar, sector_entry_on AS sectorEntryOn
          FROM worker_safety_profiles WHERE worker_id = ?1`,
  },
  {
    name: 'auditEvents',
    by: 'both',
    sql: `SELECT id, CASE WHEN actor_user_id = ?1 THEN 'by this person' ELSE 'about this person' END AS relation,
            action, resource_type AS resourceType, resource_id AS resourceId, occurred_at AS occurredAt
          FROM audit_events
          WHERE actor_user_id = ?1 OR resource_id IN (?1, ?2) OR resource_id LIKE ?2 || '/%'
          ORDER BY occurred_at LIMIT 10000`,
  },
  {
    // Sites whose execution coordinator is linked to them (BC23, ADR 0046 amendment of
    // 6 December 2026): the site, the coordinator's company and the day of the appointment.
    name: 'siteCoordinatorLinks',
    by: 'both',
    sql: `SELECT s.label AS worksite, c.coordinator_company AS coordinatorCompany,
            c.coordinator_appointed_on AS appointedOn, c.updated_at AS updatedAt
          FROM site_coordination c JOIN worksites s ON s.id = c.worksite_id
          WHERE c.coordinator_user_id = ?1 OR c.coordinator_worker_id = ?2
          ORDER BY s.label`,
  },
  {
    // Expense receipts the person submitted (BC14, ADR 0037), with the decision and the link to
    // each photo while it is kept. Who decided is named, as on the person's own page.
    name: 'expenseReceipts',
    by: 'user',
    sql: `SELECT e.id, s.label AS worksite, e.work_order_id AS workOrderId, e.spent_on AS spentOn,
            e.amount_cents AS amountCents, e.category, e.note, e.supplier_name AS supplierName,
            e.invoice_number AS invoiceNumber, e.state, e.decision_reason AS decisionReason,
            d.display_name AS decidedBy, e.decided_at AS decidedAt,
            e.submitted_at AS submittedAt, e.repaid_on AS repaidOn,
            e.repayment_not_needed AS repaymentNotNeeded,
            CASE WHEN e.object_key IS NOT NULL
              THEN '/api/v1/expense-receipts/' || e.id || '/image' END AS download
          FROM expense_receipts e JOIN worksites s ON s.id = e.worksite_id
            LEFT JOIN users d ON d.id = e.decided_by
          WHERE e.submitted_by = ?1 AND e.state <> 'reserved' ORDER BY e.spent_on, e.created_at`,
  },
  {
    // Earlier rejections of receipts the person corrected and sent again (ADR 0037 amendment).
    name: 'expenseReceiptRejections',
    by: 'user',
    sql: `SELECT r.receipt_id AS receiptId, r.round, s.label AS worksite, r.spent_on AS spentOn,
            r.amount_cents AS amountCents, r.category, r.decision_reason AS reason,
            d.display_name AS decidedBy, r.decided_at AS decidedAt, r.resubmitted_at AS resubmittedAt
          FROM expense_receipt_rejections r JOIN expense_receipts e ON e.id = r.receipt_id
            JOIN worksites s ON s.id = r.worksite_id LEFT JOIN users d ON d.id = r.decided_by
          WHERE e.submitted_by = ?1 ORDER BY r.receipt_id, r.round`,
  },
  {
    // Material the person asked for (BC13, ADR 0086), and how the request ended.
    name: 'purchaseRequests',
    by: 'user',
    sql: `SELECT r.id, s.label AS worksite, r.needed_on AS neededOn, r.note, r.state, r.reason,
            r.requested_at AS requestedAt,
            (SELECT group_concat(l.item, '; ') FROM purchase_request_lines l
              WHERE l.request_id = r.id) AS items
          FROM purchase_requests r JOIN worksites s ON s.id = r.worksite_id
          WHERE r.requested_by = ?1 ORDER BY r.requested_at`,
  },
  {
    // Deliveries the person recorded, with a link to the photo of the note while it is kept.
    name: 'purchaseDeliveries',
    by: 'user',
    sql: `SELECT d.id, s.label AS worksite, o.supplier_name AS supplierName,
            d.delivered_on AS deliveredOn, d.note_number AS noteNumber, d.note, d.state,
            d.withdrawn_reason AS withdrawnReason, d.recorded_at AS recordedAt,
            CASE WHEN d.object_key IS NOT NULL
              THEN '/api/v1/purchase-deliveries/' || d.id || '/image' END AS download
          FROM purchase_deliveries d JOIN purchase_orders o ON o.id = d.order_id
            JOIN worksites s ON s.id = o.worksite_id
          WHERE d.recorded_by = ?1 AND d.state <> 'reserved' ORDER BY d.delivered_on, d.recorded_at`,
  },
  {
    // Damage on a delivery the person reported (BC116, ADR 0225).
    name: 'deliveryDamages',
    by: 'user',
    sql: `SELECT m.delivery_id AS deliveryId, o.supplier_name AS supplierName, m.found_on AS foundOn,
            m.note, m.reported_at AS reportedAt,
            CASE WHEN m.object_key IS NOT NULL
              THEN '/api/v1/purchase-deliveries/' || m.delivery_id || '/damage-image' END AS download
          FROM delivery_damages m JOIN purchase_deliveries d ON d.id = m.delivery_id
            JOIN purchase_orders o ON o.id = d.order_id
          WHERE m.reported_by = ?1 ORDER BY m.reported_at`,
  },
];

export class D1PrivacyStore implements PrivacyStore, ErasureStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
    /** Opens the encrypted records for a data export (ADR 0153); erasing needs no key. */
    private readonly sealer: () => Promise<RecordSealer | null> = () => Promise.resolve(null),
  ) {}

  /** A section's rows, with a sealed text replaced by what it says. */
  private async opened(
    section: Section,
    rows: readonly Record<string, unknown>[],
  ): Promise<Record<string, unknown>[]> {
    const scope = section.opens;
    if (scope === undefined || rows.length === 0) return [...rows];
    const sealer = await this.sealer();
    // Without the key the export still says that the record exists and could not be read.
    return Promise.all(
      rows.map(async ({ sealed, facts: readable, ...row }) => {
        // Neither where only some records are encrypted, such as the dossier (ADR 0209).
        if (typeof readable !== 'string' && typeof sealed !== 'string') return row;
        const facts: unknown =
          typeof readable === 'string'
            ? JSON.parse(readable)
            : await sealer?.open(scope, String(row['id']), String(sealed));
        if (typeof facts !== 'object' || facts === null) return { ...row, unreadable: true };
        const all: Record<string, unknown> = { ...row, ...facts };
        // Another member's id, as in the dossier's other documents.
        delete all['checkedBy'];
        return all;
      }),
    );
  }

  async resolve(
    userId: string | null,
    workerId: string | null,
  ): Promise<{ userId: string | null; workerId: string | null } | null> {
    if (workerId !== null) {
      const rows = await this.db
        .prepare('SELECT id, user_id FROM workers WHERE id = ?')
        .bind(workerId)
        .all<{ id: string; user_id: string | null }>();
      const row = rows.results[0];
      return row === undefined ? null : { userId: row.user_id, workerId: row.id };
    }
    if (userId === null) return null;
    const users = await this.db.prepare('SELECT id FROM users WHERE id = ?').bind(userId).all();
    if (users.results.length === 0) return null;
    const workers = await this.db
      .prepare('SELECT id FROM workers WHERE user_id = ?')
      .bind(userId)
      .all<{ id: string }>();
    return { userId, workerId: workers.results[0]?.id ?? null };
  }

  async collect(
    userId: string | null,
    workerId: string | null,
    options: { readonly includeComplianceEvidence: boolean },
  ): Promise<PersonalDataExport['sections']> {
    const sections = options.includeComplianceEvidence
      ? [...SECTIONS, COMPLIANCE_EVIDENCE]
      : SECTIONS;
    const results = await this.db.batch(
      sections.map((section) => {
        const statement = this.db.prepare(section.sql);
        // D1 wants exactly the parameters a query uses: user and worker sections use ?1, the audit section both.
        if (section.by === 'user') return statement.bind(userId ?? NONE);
        if (section.by === 'worker') return statement.bind(workerId ?? NONE);
        return statement.bind(userId ?? NONE, workerId ?? NONE);
      }),
    );
    const listed: readonly (readonly [string, Record<string, unknown>[]])[] = await Promise.all(
      sections.map(
        async (section, index) =>
          [
            section.name,
            await this.opened(
              section,
              (results[index]?.results ?? []) as Record<string, unknown>[],
            ),
          ] as const,
      ),
    );
    return {
      ...Object.fromEntries(listed),
      ...(await exportSealedRecords(this.db, await this.sealer(), workerId ?? NONE)),
    };
  }

  async recordExport(
    actorId: string,
    userId: string | null,
    workerId: string | null,
    at: string,
  ): Promise<void> {
    await this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         VALUES (?, ?, 'privacy.export', 'person', ?, ?, json_object('userId', ?, 'workerId', ?))`,
      )
      .bind(this.newId(), actorId, workerId ?? userId ?? '', at, userId, workerId)
      .run();
  }

  async subject(userId: string | null, workerId: string | null): Promise<ErasureSubject | null> {
    const ids = await this.resolve(userId, workerId);
    if (ids === null) return null;
    const [users, workers] = await this.db.batch([
      this.db
        .prepare('SELECT display_name, erased_at FROM users WHERE id = ?1')
        .bind(ids.userId ?? NONE),
      this.db
        .prepare('SELECT display_name, erased_at FROM workers WHERE id = ?1')
        .bind(ids.workerId ?? NONE),
    ]);
    type Named = { display_name: string; erased_at: string | null };
    const user = (users?.results as Named[] | undefined)?.[0];
    const worker = (workers?.results as Named[] | undefined)?.[0];
    return {
      ...ids,
      userName: user?.display_name ?? null,
      workerName: worker?.display_name ?? null,
      erased: (user?.erased_at ?? worker?.erased_at ?? null) !== null,
    };
  }

  async facts(
    userId: string | null,
    workerId: string | null,
    today: string,
    now: string,
  ): Promise<ErasureFacts> {
    const u = userId ?? NONE;
    const w = workerId ?? NONE;
    const count = (sql: string, ...values: unknown[]): D1PreparedStatement =>
      this.db.prepare(`SELECT count(*) AS n FROM ${sql}`).bind(...values);
    const results = await this.db.batch([
      count("users WHERE id = ?1 AND status = 'active'", u),
      count('sessions WHERE user_id = ?1 AND revoked_at IS NULL AND expires_at > ?2', u, now),
      count('engagements WHERE worker_id = ?1 AND (ends_on IS NULL OR ends_on >= ?2)', w, today),
      count('assignments WHERE worker_id = ?1 AND (ends_on IS NULL OR ends_on >= ?2)', w, today),
      count('shifts WHERE worker_id = ?1 AND shift_date >= ?2', w, today),

      count(
        `work_orders WHERE state <> 'accepted' AND (assignee_worker_id = ?2
           OR id IN (SELECT work_order_id FROM work_order_photos WHERE uploader_user_id = ?1)
           OR id IN (SELECT work_order_id FROM work_order_materials WHERE booked_by = ?1)
           OR id IN (SELECT work_order_id FROM work_order_signatures WHERE captured_by = ?1))`,
        u,
        w,
      ),
      count("timesheets WHERE worker_id = ?1 AND state <> 'approved'", w),
      this.db
        .prepare(
          `SELECT occurred_at FROM time_events WHERE worker_id = ?1 AND event_type = 'start'
           UNION ALL SELECT occurred_at FROM time_adjustments WHERE worker_id = ?1 AND kind = 'add' AND event_type = 'start'`,
        )
        .bind(w),
      this.db
        .prepare("SELECT week_start FROM timesheets WHERE worker_id = ?1 AND state = 'approved'")
        .bind(w),
      // Last, so the positions above stay as they are.
      count(
        'vehicle_assignments WHERE worker_id = ?1 AND (ends_on IS NULL OR ends_on >= ?2)',
        w,
        today,
      ),
    ]);
    const n = (index: number): number =>
      (results[index]?.results[0] as { n: number } | undefined)?.n ?? 0;
    return {
      memberActive: n(0) > 0,
      liveSessions: n(1),
      activeEngagements: n(2),
      activeAssignments: n(3),
      activeVehicleAssignments: n(9),
      futureShifts: n(4),
      openWorkOrders: n(5),
      unapprovedTimesheets: n(6),
      starts: ((results[7]?.results ?? []) as { occurred_at: string }[]).map((r) => r.occurred_at),
      approvedWeeks: new Set(
        ((results[8]?.results ?? []) as { week_start: string }[]).map((r) => r.week_start),
      ),
    };
  }

  async uploadedPhotos(userId: string | null): Promise<{ id: string; objectKey: string }[]> {
    // Their expense receipt photos (BC14, ADR 0037) go with their work-order photos.
    const files = await this.db.batch<{ id: string; object_key: string }>([
      this.db
        .prepare(
          `SELECT id, object_key FROM work_order_photos WHERE uploader_user_id = ?1
         UNION ALL SELECT id, object_key FROM snag_photos WHERE uploader_user_id = ?1
         UNION ALL SELECT id, object_key FROM ground_finding_photos WHERE uploader_user_id = ?1
         -- Photos of delivery notes (BC13, ADR 0086).
         UNION ALL SELECT id, object_key FROM purchase_deliveries
           WHERE recorded_by = ?1 AND object_key IS NOT NULL
         UNION ALL SELECT id, object_key FROM expense_receipts
           WHERE submitted_by = ?1 AND object_key IS NOT NULL
             -- An approved receipt the company's invoice archive keeps stays (ADR 0045).
             AND NOT ${ARCHIVED}`,
        )
        .bind(userId ?? NONE),
      // Damage on a delivery (BC116, ADR 0225): D1 joins at most five tables in one statement.
      this.db
        .prepare(
          `SELECT delivery_id AS id, object_key FROM delivery_damages
           WHERE reported_by = ?1 AND object_key IS NOT NULL
           UNION ALL SELECT id, object_key FROM site_log_photos
           WHERE uploader_user_id = ?1 AND damaged_delivery_id IS NOT NULL`,
        )
        .bind(userId ?? NONE),
    ]);
    return files
      .flatMap(({ results }) => results)
      .map((row) => ({ id: row.id, objectKey: row.object_key }));
  }

  async erase(subject: ErasureSubject, actorId: string, at: string): Promise<ErasureOutcome> {
    const u = subject.userId ?? NONE;
    const w = subject.workerId ?? NONE;
    const label = '(SELECT display_name FROM workers WHERE id = ?1)';
    // The label's number comes from a counter that never goes back: the nightly retention run can
    // later delete an erased worker, and counting erased rows would then give a number out twice.
    const bump = (kind: 'worker' | 'member', table: string, id: string): D1PreparedStatement =>
      this.db
        .prepare(
          `INSERT INTO erasure_labels (kind, last_number)
           SELECT ?2, 1 WHERE EXISTS (SELECT 1 FROM ${table} WHERE id = ?1 AND erased_at IS NULL)
           ON CONFLICT (kind) DO UPDATE SET last_number = last_number + 1`,
        )
        .bind(id, kind);
    const snagPhotos = this.db
      .prepare('DELETE FROM snag_photos WHERE uploader_user_id = ?1')
      .bind(u);
    const findingPhotos = this.db
      .prepare('DELETE FROM ground_finding_photos WHERE uploader_user_id = ?1')
      .bind(u);
    const statements = [
      bump('worker', 'workers', w),
      bump('member', 'users', u),
      this.db
        .prepare(
          `UPDATE workers SET display_name = 'Former worker ' || (SELECT last_number FROM erasure_labels WHERE kind = 'worker'),
             erased_at = ?2, active = 0, version = version + 1, updated_at = ?2
           WHERE id = ?1 AND erased_at IS NULL`,
        )
        .bind(w, at),
      this.db
        .prepare(
          `UPDATE users SET display_name = 'Former member ' || (SELECT last_number FROM erasure_labels WHERE kind = 'member'),
             oidc_issuer = NULL, oidc_subject = NULL, erased_at = ?2, version = version + 1, updated_at = ?2
           WHERE id = ?1 AND erased_at IS NULL`,
        )
        .bind(u, at),
      this.db.prepare('DELETE FROM sessions WHERE user_id = ?1').bind(u),
      this.db
        .prepare(
          'DELETE FROM auth_flows WHERE invitation_id IN (SELECT id FROM invitations WHERE accepted_user_id = ?1)',
        )
        .bind(u),
      this.db.prepare('DELETE FROM invitations WHERE accepted_user_id = ?1').bind(u),
      this.db.prepare('DELETE FROM absences WHERE worker_id = ?1').bind(w),
      // A photo shared with customers (BC18) stops being shown with it.
      this.db
        .prepare(
          'DELETE FROM shared_photos WHERE photo_id IN (SELECT id FROM work_order_photos WHERE uploader_user_id = ?1)',
        )
        .bind(u),
      this.db.prepare('DELETE FROM work_order_photos WHERE uploader_user_id = ?1').bind(u),
      // Approval snapshots carry the name shown in exports: replace it with the label.
      this.db
        .prepare(
          `UPDATE timesheets SET snapshot = json_set(snapshot, '$.workerName', ${label})
           WHERE worker_id = ?1 AND snapshot IS NOT NULL AND json_extract(snapshot, '$.workerName') IS NOT NULL`,
        )
        .bind(w),
      this.db
        .prepare(
          `UPDATE timesheet_approvals SET snapshot = json_set(snapshot, '$.workerName', ${label})
           WHERE worker_id = ?1 AND json_extract(snapshot, '$.workerName') IS NOT NULL`,
        )
        .bind(w),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           VALUES (?1, ?2, 'privacy.erase', 'person', ?3, ?4,
             json_object('userId', ?5, 'workerId', ?6,
               'workerLabel', (SELECT display_name FROM workers WHERE id = ?6),
               'memberLabel', (SELECT display_name FROM users WHERE id = ?5)))`,
        )
        .bind(this.newId(), actorId, subject.workerId ?? subject.userId ?? '', at, u, w),
      this.db.prepare('SELECT display_name FROM workers WHERE id = ?1').bind(w),
      this.db.prepare('SELECT display_name FROM users WHERE id = ?1').bind(u),
      // Last, so the reads above keep their positions: minutes their changes hit a rate limit.
      this.db
        .prepare("DELETE FROM rate_limit_refusals WHERE kind = 'mutation' AND subject = ?1")
        .bind(u),
      // Their absence requests, with days and history; the planned days went with the absences.
      ...[
        'DELETE FROM absence_request_changes WHERE request_id IN (SELECT id FROM absence_requests WHERE worker_id = ?1)',
        'DELETE FROM absence_request_days WHERE request_id IN (SELECT id FROM absence_requests WHERE worker_id = ?1)',
        'DELETE FROM absence_requests WHERE worker_id = ?1',
      ].map((sql) => this.db.prepare(sql).bind(w)),
      this.db.prepare('DELETE FROM worker_official_ids WHERE worker_id = ?1').bind(w),
      // Their overtime and Saturday agreements (BC22); the audit names only the kind.
      this.db.prepare('DELETE FROM working_time_arrangements WHERE worker_id = ?1').bind(w),
      // Their wage categories, daily travel, hours with a supplement and tools (BC35, ADRs 0077, 0118).
      this.db.prepare('DELETE FROM wage_categories WHERE worker_id = ?1').bind(w),
      this.db.prepare('DELETE FROM travel_days WHERE worker_id = ?1').bind(w),
      this.db.prepare('DELETE FROM supplement_hours WHERE worker_id = ?1').bind(w),
      this.db.prepare('DELETE FROM own_tools WHERE worker_id = ?1').bind(w),
      // Who answers for the signs of a site (BC87, ADR 0151).
      this.db.prepare('DELETE FROM sign_records WHERE worker_id = ?1').bind(w),
      // Scaffolds they inspected (BC102, ADR 0237), and the events about those.
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'scaffold-inspection'
             AND resource_id IN (SELECT id FROM scaffold_inspections WHERE recorded_by = ?1)`,
        )
        .bind(u),
      this.db.prepare('DELETE FROM scaffold_inspections WHERE recorded_by = ?1').bind(u),
      this.db.prepare('DELETE FROM street_records WHERE worker_id = ?1').bind(w),
      // Things handed to them (BC72, ADR 0138).
      this.db.prepare('DELETE FROM worker_items WHERE worker_id = ?1').bind(w),
      // Their privacy requests stay as proof of the answer, by dates and type only (ADR 0119).
      this.db.prepare('UPDATE privacy_log SET note = NULL WHERE worker_id = ?1').bind(w),
      // Crew messages sent to them and their confirmations (ADR 0034); what they sent stays.
      this.db.prepare('DELETE FROM crew_message_recipients WHERE worker_id = ?1').bind(w),
      this.db.prepare('DELETE FROM dossier_documents WHERE worker_id = ?1').bind(w),
      this.db.prepare('DELETE FROM sealed_work_permits WHERE worker_id = ?1').bind(w),
      // What an agent proposed about them (ADR 0071); decided proposals no longer name anyone.
      this.db.prepare('DELETE FROM agent_proposals WHERE worker_id = ?1').bind(w),
      // Photos of snags they took (BC19, ADR 0040); the snags themselves stay, signed by the label.
      snagPhotos,
      // Photos of ground findings they took (BC27, ADR 0066); the findings stay under the label.
      findingPhotos,
      this.db.prepare('DELETE FROM safety_qualifications WHERE worker_id = ?1').bind(w),
      // Their accidents and first aid (BC37, ADR 0112): health data, with the events about them.
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'accident' AND resource_id IN (
             SELECT id FROM accident_records WHERE worker_id = ?1
             UNION ALL SELECT id FROM accident_log WHERE worker_id = ?1)`,
        )
        .bind(w),
      this.db.prepare('DELETE FROM accident_records WHERE worker_id = ?1').bind(w),
      this.db.prepare('DELETE FROM accident_log WHERE worker_id = ?1').bind(w),
      // Letters about a vehicle's fine (BC60, ADR 0128): the link to them ends for good, and the
      // letter no longer shows whom the vehicle was assigned to.
      this.db
        .prepare(
          `UPDATE vehicle_letters SET worker_id = NULL, link_ended_on = date(?2),
             version = version + 1, updated_at = ?2 WHERE worker_id = ?1`,
        )
        .bind(w, at),
      this.db.prepare('DELETE FROM worker_safety_profiles WHERE worker_id = ?1').bind(w),
      // Lending notes (BC26, ADR 0047 amendment): the link to them goes; the company, days and
      // reference stay as the company's own record until their retention period ends.
      this.db.prepare('UPDATE lending_notes SET worker_id = NULL WHERE worker_id = ?1').bind(w),
      // Work on boilers and cooling (BC57, ADR 0116): the visit stays without them and their number.
      this.db
        .prepare(
          'UPDATE appliance_visits SET worker_id = NULL, worker_number = NULL WHERE worker_id = ?1',
        )
        .bind(w),
      // The first-aid card no longer names them (BC44).
      this.db.prepare('DELETE FROM first_aid_card_workers WHERE worker_id = ?1').bind(w),
      // Their welcome and workstation sheets (BC44, ADR 0065) go with them. A welcome where they
      // accompanied or organised stays, naming them by the label.
      this.db
        .prepare(
          'DELETE FROM welcome_records WHERE engagement_id IN (SELECT id FROM engagements WHERE worker_id = ?1)',
        )
        .bind(w),
      this.db
        .prepare(
          'DELETE FROM workstation_sheets WHERE engagement_id IN (SELECT id FROM engagements WHERE worker_id = ?1)',
        )
        .bind(w),
      // Expense receipts (BC14, ADR 0037): an approved one stays a project cost under the label,
      // without its photo or note; the others go, with their audit events. Earlier rejections
      // of any of them go too: they say what the person once claimed and why it was refused.
      this.db
        .prepare(
          `DELETE FROM expense_receipt_rejections WHERE receipt_id IN (
             SELECT id FROM expense_receipts WHERE submitted_by = ?1)`,
        )
        .bind(u),
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'expense-receipt' AND resource_id IN (
             SELECT id FROM expense_receipts WHERE submitted_by = ?1 AND state <> 'approved')`,
        )
        .bind(u),
      this.db
        .prepare("DELETE FROM expense_receipts WHERE submitted_by = ?1 AND state <> 'approved'")
        .bind(u),
      this.db
        .prepare(
          `UPDATE expense_receipts SET note = NULL,
             -- An approved receipt the company's invoice archive keeps keeps its image and hash
             -- until the archive's last day (ADR 0045); the retention run removes it then.
             object_key = CASE WHEN ${ARCHIVED} THEN object_key END,
             content_type = CASE WHEN ${ARCHIVED} THEN content_type END,
             size_bytes = CASE WHEN ${ARCHIVED} THEN size_bytes END,
             sha256 = CASE WHEN ${ARCHIVED} THEN sha256 END
           WHERE submitted_by = ?1`,
        )
        .bind(u),
      // Purchases (BC13, ADR 0086) stay the company's record under the label, without the
      // person's notes or the photos they took; the quantities still count.
      this.db.prepare('UPDATE purchase_requests SET note = NULL WHERE requested_by = ?1').bind(u),
      this.db
        .prepare(
          `UPDATE purchase_deliveries SET note = NULL, request_sha256 = NULL, object_key = NULL,
             content_type = NULL, size_bytes = NULL WHERE recorded_by = ?1`,
        )
        .bind(u),
      this.db
        .prepare(
          `UPDATE delivery_damages SET note = NULL, request_sha256 = NULL, object_key = NULL,
             content_type = NULL, size_bytes = NULL WHERE reported_by = ?1`,
        )
        .bind(u),
      this.db
        .prepare(
          'DELETE FROM site_log_photos WHERE uploader_user_id = ?1 AND damaged_delivery_id IS NOT NULL',
        )
        .bind(u),
      // A site coordinator's link to them (BC23, ADR 0046 amendment of 6 December 2026) goes;
      // the coordinator's company and the dates stay with the site.
      this.db
        .prepare(
          `UPDATE site_coordination SET coordinator_worker_id = NULL, coordinator_user_id = NULL,
             version = version + 1, updated_at = ?3
           WHERE coordinator_worker_id = ?1 OR coordinator_user_id = ?2`,
        )
        .bind(w, u, at),
      // Weather stops (BC6, ADR 0091): they are taken off the crew; the stop stays, as a fact of
      // the site, and one they recorded shows the label.
      this.db.prepare('DELETE FROM weather_stop_workers WHERE worker_id = ?1').bind(w),
      // Economic-unemployment notices (BC42 Part B, ADR 0064): they are unlinked; a letter that
      // named only them goes, with its audit events. A posting stays as the company's record.
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'economic-notice' AND resource_id IN (
             SELECT n.id FROM economic_unemployment_notices n WHERE n.form = 'letter'
               AND EXISTS (SELECT 1 FROM economic_unemployment_notice_workers w
                 WHERE w.notice_id = n.id AND w.worker_id = ?1)
               AND NOT EXISTS (SELECT 1 FROM economic_unemployment_notice_workers w
                 WHERE w.notice_id = n.id AND w.worker_id <> ?1))`,
        )
        .bind(w),
      this.db
        .prepare('DELETE FROM economic_unemployment_notice_workers WHERE worker_id = ?1')
        .bind(w),
      this.db
        .prepare(
          `DELETE FROM economic_unemployment_notices WHERE form = 'letter' AND NOT EXISTS (
             SELECT 1 FROM economic_unemployment_notice_workers w WHERE w.notice_id = id)`,
        )
        .bind(),
      // Confirmed team work (BC51, ADR 0125): their part goes, and a day nobody is left in.
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'team-work-day' AND resource_id IN (
             SELECT m.team_work_id FROM team_work_members m WHERE m.worker_id = ?1
               AND NOT EXISTS (SELECT 1 FROM team_work_members o
                 WHERE o.team_work_id = m.team_work_id AND o.worker_id <> ?1))`,
        )
        .bind(w),
      this.db.prepare('DELETE FROM team_work_members WHERE worker_id = ?1').bind(w),
      this.db
        .prepare(
          `DELETE FROM team_work_days WHERE NOT EXISTS (
             SELECT 1 FROM team_work_members m WHERE m.team_work_id = team_work_days.id)`,
        )
        .bind(),
      // The office's registers: the sick-pay list is health data, so its events go too (ADR 0141);
      // holiday days, training hours and an apprenticeship go, a mentor's link ends.
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'sick-pay-claim' AND resource_id IN (
             SELECT id FROM sick_pay_claims WHERE worker_id = ?1)`,
        )
        .bind(w),
      ...['sick_pay_claims', 'leave_allowances', 'training_attendance', 'apprentices'].map(
        (table) => this.db.prepare(`DELETE FROM ${table} WHERE worker_id = ?1`).bind(w),
      ),
      this.db
        .prepare(
          `UPDATE apprentices SET mentor_worker_id = NULL, version = version + 1, updated_at = ?2
           WHERE mentor_worker_id = ?1`,
        )
        .bind(w, at),
      // Flexi-jobs, student contracts, written requests (ADRs 0154 to 0156) and the papers beside an
      // engagement (ADRs 0202 and 0212), with their events:
      // that somebody made a request says something about them too.
      this.db
        .prepare(
          `DELETE FROM audit_events
           WHERE resource_type IN ('flexi-job', 'student-contract', 'worker-request', 'weather-notice-number',
             'dimona-reference', 'permit-renewal', 'fitness-decision', 'nine-points', 'away-stay', 'wage-claim',
             'competent-person', 'driver-card', 'contract-kind', 'long-service')
             AND resource_id IN (SELECT id FROM sealed_worker_records WHERE worker_id = ?1)`,
        )
        .bind(w),
      this.db.prepare('DELETE FROM sealed_worker_records WHERE worker_id = ?1').bind(w),
      // An own worker on the notice about the company doctor (BC110, ADR 0235).
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'prevention-contact'
             AND resource_id IN (SELECT id FROM sealed_company_records WHERE worker_id = ?1)`,
        )
        .bind(w),
      this.db.prepare('DELETE FROM sealed_company_records WHERE worker_id = ?1').bind(w),
      // Manual or not (BC29, ADR 0050 amendment), the day the Limosa receipt was seen and the
      // part-time terms (BC55, ADR 0124): the engagement stays until ended-record retention removes it, without what the company
      // recorded about the worker.
      this.db
        .prepare(
          `UPDATE engagements SET worker_category = 'unknown', limosa_seen_on = NULL,
             part_time_schedule = NULL, part_time_weekly_minutes = NULL,
             part_time_reference_months = NULL, version = version + 1, updated_at = ?2
           WHERE worker_id = ?1 AND (worker_category <> 'unknown' OR limosa_seen_on IS NOT NULL
             OR part_time_schedule IS NOT NULL)`,
        )
        .bind(w, at),
    ];
    const results = await this.db.batch(statements);
    const name = (index: number): string | null =>
      (results[index]?.results[0] as { display_name: string } | undefined)?.display_name ?? null;
    return {
      workerLabel: name(13),
      memberLabel: name(14),
      photosDeleted:
        (results[9]?.meta.changes ?? 0) +
        (results[statements.indexOf(snagPhotos)]?.meta.changes ?? 0) +
        (results[statements.indexOf(findingPhotos)]?.meta.changes ?? 0),
    };
  }
}
