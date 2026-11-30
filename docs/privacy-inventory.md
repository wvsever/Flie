# Personal data inventory

What personal data a Flie installation holds, why, and for how long. Each company is the controller of its own installation and decides its legal basis and retention; this page describes what the software stores so it can do that. An administrator can download everything held about one person from **Workers → Export data** (`GET /api/v1/privacy/export`). The download is recorded in the audit trail.

## On the server (D1 and R2)

| Table or store | Personal data | Purpose | Kept |
|---|---|---|---|
| `users` | Display name, role, status, the identity provider's issuer and subject | Signing in and permissions | While the member exists. Deactivated members are kept so earlier records stay attributable. |
| `sessions` | Session token **hash**, created, expiry and revocation times | Keeping a member signed in | Until expiry (14 days) or revocation; the nightly run then deletes the row ([ADR 0012](adr/0012-record-retention.md)) |
| `rate_limit_refusals` | The minutes in which a member's changes hit the rate limit; for the sign-in limit, only the minute, never the client address | Telling administrators when a phone or script sends too fast | 30 days; deleted nightly, included in the member's export and deleted when they are erased ([ADR 0015](adr/0015-rate-limits.md#amendment-alerts-when-a-limit-is-hit-30-november-2026)) |
| `invitations` | Invitee display name, invitation token **hash** | Inviting a member | Deleted by the nightly run 30 days after it was accepted, revoked or expired |
| `auth_flows` | Short-lived sign-in state, no profile data | Completing a sign-in | Minutes; expired rows are deleted nightly |
| `workers`, `engagements`, `assignments` | Name, employer, dated site assignments | Who works where and for whom | Until an administrator sets a period for ended records under **Settings → Record retention**, nothing is deleted. Once set, the nightly run deletes engagements and assignments that ended longer ago, and deactivated workers without a login, each only once no kept time record, plan or work order refers to it ([ADR 0012](adr/0012-record-retention.md#amendment-ended-and-archived-records-30-november-2026)). Workers with a login are kept with their member account. |
| `time_events`, `time_corrections`, `time_adjustments` | Working-time events, device and server times, chosen site, correction reasons | Internal working time | Until an administrator sets a period under **Settings → Record retention**, nothing is deleted. The company must choose it from its legal duty to keep working-time records. Once set, the nightly run deletes whole approved weeks that ended more than that many years ago. A week that is not approved is never deleted ([ADR 0012](adr/0012-record-retention.md)). |
| `timesheets`, `timesheet_approvals` | Weekly totals and every approved snapshot, approver and reopen reasons | Review, approval and payroll export | As for time events: deleted with their week |
| `work_orders`, `work_order_changes` | Assigned worker, completion notes, who changed what | Work instructions and evidence | Until an administrator sets a period for accepted work orders, nothing is deleted. Once set, accepted orders last changed longer ago are deleted nightly with their photos, objects, history and audit events. An order that is not accepted is never deleted. |
| `work_order_photos` and R2 objects | Photos the assigned worker took, uploader, size, checksum | Evidence of work | Per the photo policy (default 730 days), deleted nightly once the work order is accepted ([ADR 0010](adr/0010-work-order-photos.md)) |
| `shifts`, `absences`, `schedule_revisions` | Planned shifts, partial-day absences with an optional reason, and the days of approved absence requests (category only) | Planning | Until an administrator sets a period for plans, nothing is deleted. Once set, shifts and absences dated longer ago, and older schedule revisions except the newest two, are deleted nightly. Absence reasons should say "unavailable", never medical details. |
| `absence_requests`, `absence_request_days`, `absence_request_changes` | The worker's time-off requests: a reason from a fixed list (holiday, compensatory rest day, unpaid leave, family event, training, other leave), the days and times, the state, who decided and a decision reason from a fixed list, and the history of changes. No free text and no sickness category, so no health detail is collected | Asking for and approving time off (E2, [ADR 0024](adr/0024-absence-requests.md)) | With the plan period: once set, a request whose last day is older is deleted nightly with its days, history and audit events, after its planned days. Deleted when the worker is erased. In the person's export. |
| `official_submissions` | Worker, site, declaration reference, official action and times, state and the provider's receipt; no national register number | Proving what was submitted to an official attendance service (BE2, [ADR 0017](adr/0017-official-attendance-ports.md)) | Received and rejected ones are deleted after the company's official-registration period, unset by default; one whose outcome is unknown is never deleted. Today only the mock provider can create rows, and only locally. In the person's export. |
| `payroll_mappings` | None: a format name and the payroll codes for each kind of hours. Who saved a version is only in `audit_events` | Turning approved hours and leave into payroll lines (E2, [ADR 0023](adr/0023-payroll-mappings.md)) | Kept, since earlier payroll files are built again from them; never changed. Not in a person's export and not touched by erasure. The payroll file itself is built in the administrator's browser and not stored by Flie. |
| `site_declarations` | Site, date range, declared activity, declaration reference, amount excluding VAT, subcontracting level, and who recorded it | Deciding which official attendance service, if any, applies to a site on a day (BE2, [ADR 0017](adr/0017-official-attendance-ports.md#amendment-declarations-of-works-and-an-explicit-registration-through-the-mock-30-november-2026)) | No personal data beyond the recording administrator's id. Removed by an administrator, or with its archived site by ended-record retention. Not in a person's export. |
| `worker_official_ids` | A worker's national number, sealed with AES-256-GCM, and its last four digits | Naming the worker in an official attendance registration (BE2, [ADR 0019](adr/0019-official-identifiers.md)) | Entered by administrators; shown back only by the last four digits; decrypted only by the official adapter. Deleted on erasure and with a former worker by ended-record retention. The person's export shows only the last four digits. |
| `employer_official_ids` | An employer's enterprise or foreign VAT number | Naming the employer in an official registration (ADR 0019) | Company data, not personal; removed by an administrator. |
| `site_official_places` | A site's address or coordinates for official registrations | Naming the place of work (ADR 0019) | Not personal; deleted with an archived site by ended-record retention. |
| `vehicles`, `vehicle_assignments` | A vehicle's label, optional plate and odometer unit; which worker holds it on which dates | Knowing who drives which company vehicle (E3, [ADR 0021](adr/0021-vehicles-and-mileage.md)) | Ended assignments and archived vehicles follow ended-record retention, once no kept trip refers to them. Assignments are in the person's export. |
| `vehicle_trips`, `vehicle_trip_corrections` | Driver, vehicle, date, start and end odometer readings as recorded and as corrected, an optional purpose category and site, who recorded and who corrected, and correction reasons; **no location** | Mileage per vehicle and per person, for fuel, maintenance and reimbursement | Until an administrator sets a mileage period under **Settings**, nothing is deleted; once set, trips dated longer ago are deleted nightly with their corrections and audit events. In the person's export. |
| `audit_events` | Who did what, when, on which record | Accountability and security | Events about deleted time records, plans and work orders go with them. Until an administrator sets an audit period, nothing else is deleted. Once set, sign-ins older than the period, and older events about records that no longer exist, are deleted nightly; events about kept records, the company settings, exports and erasures stay ([ADR 0012](adr/0012-record-retention.md#amendment-plans-accepted-work-orders-and-audit-events-30-november-2026)). |

Flie stores no location. **Use my location** ranks sites on the phone and never sends the position ([ADR 0006](adr/0006-internal-time-events.md)).

## On the phone (IndexedDB and local storage)

| Store | Personal data | Kept |
|---|---|---|
| Outbox (`outbox:`) | Time actions not yet sent, for the signed-in member | Until sent or discarded; kept after sign-out for the same member ([ADR 0007](adr/0007-offline-outbox.md)) |
| Account cache | Today's sites, time, plan, work orders and time-off requests of the signed-in member | Replaced on each refresh; the offline grace is 14 days |
| Photo queue (`photo:`) | Resized photos waiting to upload | Until uploaded or removed; at most 10 photos or 20 MB |
| Language choice | The member's chosen language | Until changed |

## Erasure

An administrator can erase a former worker or member from **Workers → Erase**, after typing their name ([ADR 0013](adr/0013-erasure.md)). Erasure is refused, with every reason listed, while the person is still active, signed in, engaged, assigned or planned, holds a vehicle today or later, has open work, or has a week of time that is not approved. Once allowed:

- **Renamed:** the name becomes a numbered label such as `Former worker 3`, numbered by a counter that never reuses a number in `workers`, `users` and every approval snapshot in `timesheets` and `timesheet_approvals`.
- **Deleted:** the sign-in identity, `sessions`, accepted `invitations`, their `rate_limit_refusals`, `absences`, their absence requests with days and history, and the `work_order_photos` they uploaded with their R2 objects.
- **Kept under the label:** engagements, assignments, past shifts, time records, approved weeks, accepted work orders, vehicle assignments and trips. They stay until retention removes them, because other people's records and the payroll export depend on them.
- **Not rewritten:** free text others wrote, such as work-order descriptions, completion notes, shift notes, correction reasons and trip correction reasons. Review it after an erasure.
- **Backups:** copies made before the erasure keep the name until they are deleted.

## Not yet done

- A person's own self-service download.
- Erasing a member who has no worker record from the People page (the API supports it).

## Planned hosted demo reviewer information

[DEMO-AUTH](implementation-plan.md#ticket-demo-auth) adds real reviewer authentication to the shared synthetic installation. Store only a pseudonymous reviewer key derived from validated issuer/subject, session token hash/expiry, selected synthetic persona and restricted reviewer/persona correlation events. Do not retain provider tokens, email, name or avatar; keep reviewer metadata out of shared UI, business exports and snapshots. Define operator-only access, privacy notice and retention before activation; default to daily reset/refresh deletion and short expiry, with any longer security-log retention explicitly justified. Disclose shared synthetic changes and provider processing. Company privacy inventory unchanged; implementation pending.
