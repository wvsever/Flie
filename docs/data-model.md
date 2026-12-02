# Conceptual data model

This is the conceptual design. Migrations in `database/migrations` implement `company_settings`, `users`, `invitations` (only a token hash), `sessions` (only a token hash), `auth_flows` (short-lived OIDC state), `audit_events`, and with I2 `employers`, `workers`, `engagements`, `projects`, `worksites` and `assignments` (site role crew or supervisor, inclusive local-date ranges; see [ADR 0005](adr/0005-worksite-access-and-effective-dates.md)), and with T1 `time_events` (immutable, keyed by client mutation ID, with a unique per-worker sequence) and `time_corrections` (site links for pending starts; see [ADR 0006](adr/0006-internal-time-events.md)), and with T3 `timesheets` (state, approved revision and snapshot per worker and week) and `time_adjustments` (reviewers' added or voided events with reasons; see [ADR 0008](adr/0008-timesheet-approval.md)), and with F1 `work_orders` (one site, at most one assignee, state and version) and `work_order_changes` (append-only history keyed by client mutation ID; see [ADR 0009](adr/0009-work-orders.md)), with an index by state for the dashboard (DASH1), and with F2 `work_order_photos` (private R2 objects under random keys, reserved before upload; see [ADR 0010](adr/0010-work-order-photos.md)), and with F1 planning `shifts`, `absences` and `schedule_revisions` (immutable published snapshots; see [ADR 0011](adr/0011-shift-planning.md)), and `timesheet_approvals` (every approval kept with its reopening; see [ADR 0008](adr/0008-timesheet-approval.md)). Migration 0013 adds time indexes on events and adjustments, and a partial index on starts without a site, so the weekly review and the dashboard read the whole crew in one query each (REL1 capacity). Migration 0014 adds `retention_policy`, which holds how many years time records are kept, null by default, and an index on session expiry for the nightly clean-up ([ADR 0012](adr/0012-record-retention.md)). Migration 0015 adds `erased_at` to `workers` and `users`: an erased person keeps the row under a neutral label so other records still resolve ([ADR 0013](adr/0013-erasure.md)). Migration 0026 adds `absence_requests`, `absence_request_days` and `absence_request_changes` (time-off requests with a fixed reason list, their days and an append-only history keyed by client mutation ID), and a `request_id` on `absences` for the days of an approved request ([ADR 0024](adr/0024-absence-requests.md)). Migration 0028 adds `payroll_mappings` (immutable, numbered versions of the company's payroll codes, each from a Monday, keyed by client mutation ID) and an index on absence request days by date ([ADR 0023](adr/0023-payroll-mappings.md)). Migration 0029 adds `demo_reviewers` (a hash of a demo reviewer's provider issuer and subject) and `demo_sessions` (reviewer sessions with the chosen synthetic member and a persona version), used only by an authenticated shared demo and emptied by its nightly reset ([ADR 0016](adr/0016-public-demo-mode.md#implementation-30-november-2026)). The rest are planned. One installation holds one company, so no table carries a tenant identifier ([ADR 0002](adr/0002-single-company-installation.md)). Add keys and indexes and validate D1 SQLite constraints during implementation.

| Entity | Key fields / intent |
|---|---|
| company_settings | display_name, logo, colours, locale, timezone. One row for the installation. |
| users | id, oidc_issuer, oidc_subject, role, status; unique identity pair |
| invitations | id, role, state, expiry, invited_by. Holds no credential. |
| sessions | id, user_id, expiry, revoked_at. Server-managed. |
| employers | id, display_name. An employing organisation such as a subcontractor. Conveys no access. |
| workers | id, optional user_id, display_name, active. A subcontractor's worker can exist without a login. |
| engagements | worker_id, employer_id, start/end. Ending one removes access without rewriting time history. |
| projects | id, label, state |
| worksites | id, project_id, label, address, optional coordinates, timezone, active. The physical site. |
| site_declarations | worksite_id, activity, authority declaration reference, valid_from/to |
| compliance_evidence | worksite_id, evaluation_date, obligation, rule_version, state, reason, inputs (JSON), status, status_reference, recorded_by, status_by |
| assignments | worker_id, worksite_id, start/end, task, schedule revision |
| time_events | id, worker_id, nullable worksite_id, event_type, occurred_at (device), received_at (server), source, recorded_by, mutation_id; unique mutation_id |
| time_corrections | event_id, actor_id, reason, replacement, timestamp |
| timesheets | worker_id, period_start/end, state, version, approver_id, approved revision |
| work_orders | id, worksite_id, title, description, planned_on, assignee_worker_id, state, completion_note, version. A draft has no assignee. |
| work_order_changes | id (client mutation ID), work_order_id, action, actor, version_after, note |
| work_order_photos | id (client), work_order_id, uploader_user_id, object_key (random), content_type, size_bytes, sha256, state (reserved or stored). Implemented in F2; see ADR 0010. Other attachments are planned. |
| attendance_submissions | id, provider, rule_version, worker_id, site_declaration_id, action, state, external_ref, captured_at, submitted_at, acknowledged_at |
| idempotency_records | actor_id, operation, key, request_hash, response_ref, expiry |
| vehicles | id, label, plate (optional), odometer_unit (km or mi, fixed), state, version. Implemented in E3; see ADR 0021. |
| vehicle_assignments | id, vehicle_id, worker_id, starts_on, ends_on, version. One worker per vehicle per day. |
| vehicle_trips | id (client mutation ID), vehicle_id, worker_id, trip_date, recorded and current start/end readings, purpose (category), worksite_id (optional), recorded_by, version. No location. |
| vehicle_trip_corrections | id (client mutation ID), trip_id, readings before and after, reason, corrected_by |
| audit_events | actor_id, action, resource_type/id, timestamp, minimal metadata |

The implementation plan's architecture decisions own the rules behind employers, engagements, declarations and versioned statutory policy. Entities for extension tickets, such as badges and materials, are added with their tickets; vehicles and trips arrived with E3 (migration `0027`).

Government identifiers, if required, belong in a separately access-controlled integration mapping with explicit retention and encryption decisions. Do not add national identifiers to general employee records by default. Secret references are not actual secret values.

Store UTC timestamps and the worksite's IANA timezone. Define effective local dates and duration calculations explicitly. Index worker/time and site/time; avoid unbounded scans. Maintain raw time events separately from corrections and derived totals. The time event's mutation_id is a durable business key with no expiry, so a replay weeks later returns the original outcome. Idempotency records for other mutations can expire. Use transaction/batch semantics verified for D1, uniqueness for replay protection and version checks for approvals. Avoid orphan R2 data with a reservation/finalize workflow and cleanup.

For internal time events, allow a pending site with a nullable worksite reference. Link it later using an audited correction. Worksites can have optional coordinates for on-device suggestions. Device positions are transient.
