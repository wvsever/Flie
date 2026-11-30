# Personal data inventory

What personal data a Flie installation holds, why, and for how long. Each company is the controller of its own installation and decides its legal basis and retention; this page describes what the software stores so it can do that. An administrator can download everything held about one person from **Workers → Export data** (`GET /api/v1/privacy/export`). The download is recorded in the audit trail.

## On the server (D1 and R2)

| Table or store | Personal data | Purpose | Kept |
|---|---|---|---|
| `users` | Display name, role, status, the identity provider's issuer and subject | Signing in and permissions | While the member exists. Deactivated members are kept so earlier records stay attributable. |
| `sessions` | Session token **hash**, created, expiry and revocation times | Keeping a member signed in | Until expiry (14 days) or revocation. Expired rows are not yet deleted automatically. |
| `invitations` | Invitee display name, invitation token **hash** | Inviting a member | Until accepted, revoked or expired. Not yet deleted automatically. |
| `auth_flows` | Short-lived sign-in state, no profile data | Completing a sign-in | Minutes |
| `workers`, `engagements`, `assignments` | Name, employer, dated site assignments | Who works where and for whom | Ended records are kept; nothing is deleted. |
| `time_events`, `time_corrections`, `time_adjustments` | Working-time events, device and server times, chosen site, correction reasons | Internal working time | No automatic deletion yet. The company must set this from its legal retention duty for working-time records. |
| `timesheets`, `timesheet_approvals` | Weekly totals and every approved snapshot, approver and reopen reasons | Review, approval and payroll export | As for time events |
| `work_orders` | Assigned worker, completion notes | Work instructions and evidence | No automatic deletion yet |
| `work_order_photos` and R2 objects | Photos the assigned worker took, uploader, size, checksum | Evidence of work | Per the photo policy (default 730 days), deleted nightly once the work order is accepted ([ADR 0010](adr/0010-work-order-photos.md)) |
| `shifts`, `absences`, `schedule_revisions` | Planned shifts, partial-day absences with an optional reason | Planning | No automatic deletion yet. Absence reasons should say "unavailable", never medical details. |
| `audit_events` | Who did what, when, on which record | Accountability and security | No automatic deletion yet |

Flie stores no location. **Use my location** ranks sites on the phone and never sends the position ([ADR 0006](adr/0006-internal-time-events.md)).

## On the phone (IndexedDB and local storage)

| Store | Personal data | Kept |
|---|---|---|
| Outbox (`outbox:`) | Time actions not yet sent, for the signed-in member | Until sent or discarded; kept after sign-out for the same member ([ADR 0007](adr/0007-offline-outbox.md)) |
| Account cache | Today's sites, time, plan and work orders of the signed-in member | Replaced on each refresh; the offline grace is 14 days |
| Photo queue (`photo:`) | Resized photos waiting to upload | Until uploaded or removed; at most 10 photos or 20 MB |
| Language choice | The member's chosen language | Until changed |

## Not yet done

- Automatic deletion of expired sessions and invitations, and a configurable retention period for time records, plans, work orders and audit events.
- Erasure: removing a person while keeping the records others depend on (for example approved payroll figures).
- A person's own self-service download.
