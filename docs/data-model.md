# Conceptual data model

This is a design, not an executable migration. Add tenant-scoped keys/indexes and validate D1 SQLite constraints during implementation.

| Entity | Key fields / intent |
|---|---|
| organisations | id, display_name, locale, timezone, settings |
| users | id, oidc_issuer, oidc_subject; unique identity pair |
| memberships | tenant_id, user_id, role, status |
| workers | tenant_id, id, optional user_id, display_name, worker_type, active |
| worksites | tenant_id, id, label, address, timezone, active, statutory_policy_ref |
| assignments | tenant_id, worker_id, worksite_id, start/end, task |
| time_events | tenant_id, id, worker_id, worksite_id, event_type, occurred_at, received_at, source, mutation_id |
| time_corrections | tenant_id, event_id, actor_id, reason, replacement, timestamp |
| timesheets | tenant_id, worker_id, period_start/end, state, version, approver_id |
| work_orders | tenant_id, id, worksite_id, assignee_id, status, description |
| attachments | tenant_id, id, worksite_id, work_order_id, uploader_id, object_key, content_type, size, sha256, state, captured_at |
| attendance_submissions | tenant_id, id, provider, worker_id, site_id, action, state, external_ref, captured_at, submitted_at, acknowledged_at |
| idempotency_records | tenant_id, actor_id, operation, key, request_hash, response_ref, expiry |
| audit_events | tenant_id, actor_id, action, resource_type/id, timestamp, minimal metadata |

Government identifiers, if required, belong in a separately access-controlled integration mapping with explicit retention and encryption decisions. Do not add national identifiers to general employee records by default. Secret references are not actual secret values.

Store UTC timestamps and the worksite's IANA timezone. Define effective local dates and duration calculations explicitly. Index tenant/worker/time and tenant/site/time; avoid unbounded scans. Maintain raw time events separately from corrections and derived totals. Use transaction/batch semantics verified for D1, uniqueness for replay protection and version checks for approvals. Avoid orphan R2 data with a reservation/finalize workflow and cleanup.

For internal time events, allow a pending site with a nullable worksite reference. Link it later using a tenant-scoped, audited correction. Worksites can have optional coordinates for on-device suggestions. Device positions are transient.
