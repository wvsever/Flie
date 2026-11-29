# Conceptual data model

This is a design, not an executable migration. Add tenant-scoped keys/indexes and validate D1 SQLite constraints during implementation.

| Entity | Key fields / intent |
|---|---|
| organisations | id, display_name, locale, timezone, settings. The tenant. |
| users | id, oidc_issuer, oidc_subject; unique identity pair |
| memberships | tenant_id, user_id, role, status |
| invitations | tenant_id, id, role, state, expiry, invited_by. Holds no credential. |
| sessions | id, user_id, selected tenant_id, expiry, revoked_at. Server-managed. |
| employers | tenant_id, id, display_name. An employing organisation such as a subcontractor. Conveys no access. |
| workers | tenant_id, id, optional user_id, display_name, active. A subcontractor's worker can exist without a login. |
| engagements | tenant_id, worker_id, employer_id, start/end. Ending one removes access without rewriting time history. |
| projects | tenant_id, id, label, state |
| worksites | tenant_id, id, project_id, label, address, optional coordinates, timezone, active. The physical site. |
| site_declarations | tenant_id, worksite_id, activity, authority declaration reference, valid_from/to |
| assignments | tenant_id, worker_id, worksite_id, start/end, task, schedule revision |
| time_events | tenant_id, id, worker_id, nullable worksite_id, event_type, occurred_at (device), received_at (server), source, recorded_by, mutation_id; unique (tenant_id, mutation_id) |
| time_corrections | tenant_id, event_id, actor_id, reason, replacement, timestamp |
| timesheets | tenant_id, worker_id, period_start/end, state, version, approver_id, approved revision |
| work_orders | tenant_id, id, worksite_id, assignee_id, status, description, version |
| attachments | tenant_id, id, worksite_id, work_order_id, uploader_id, object_key, content_type, size, sha256, state, captured_at |
| attendance_submissions | tenant_id, id, provider, rule_version, worker_id, site_declaration_id, action, state, external_ref, captured_at, submitted_at, acknowledged_at |
| idempotency_records | tenant_id, actor_id, operation, key, request_hash, response_ref, expiry |
| audit_events | tenant_id, actor_id, action, resource_type/id, timestamp, minimal metadata |

The implementation plan's architecture decisions own the rules behind employers, engagements, declarations and versioned statutory policy. Entities for extension tickets, such as badges, materials, absences and vehicles, are added with their tickets.

Government identifiers, if required, belong in a separately access-controlled integration mapping with explicit retention and encryption decisions. Do not add national identifiers to general employee records by default. Secret references are not actual secret values.

Store UTC timestamps and the worksite's IANA timezone. Define effective local dates and duration calculations explicitly. Index tenant/worker/time and tenant/site/time; avoid unbounded scans. Maintain raw time events separately from corrections and derived totals. The time event's mutation_id is a durable business key with no expiry, so a replay weeks later returns the original outcome. Idempotency records for other mutations can expire. Use transaction/batch semantics verified for D1, uniqueness for replay protection and version checks for approvals. Avoid orphan R2 data with a reservation/finalize workflow and cleanup.

For internal time events, allow a pending site with a nullable worksite reference. Link it later using a tenant-scoped, audited correction. Worksites can have optional coordinates for on-device suggestions. Device positions are transient.
