# ADR 0008 — Weekly timesheet approval and export

Status: accepted for ticket T3 (first slice), 29 November 2026. Register entry: [D-8aaecfe9-0211-46fb-902e-e5dc4a6a95ce](../decisions-details.md#d-8aaecfe9-0211-46fb-902e-e5dc4a6a95ce).

## Context

Supervisors and administrators must review a worker's week, approve it, and hand the approved hours to payroll. The figures must not change after approval without a visible reopening. A reviewer must not approve figures they did not see, or time at sites outside their responsibility.

## Decision

- **Weeks and days.** A timesheet covers an ISO week (Monday to Sunday) in the company time zone. A session counts on the local date it started, so an overnight shift is not split across two days.
- **Revision.** Totals are derived from immutable events and site links ([ADR 0006](0006-internal-time-events.md)). A week's revision is the last event sequence plus the number of site links in the window. Both only grow, so any change produces a new revision. Approval must name the revision the reviewer saw; a different one is refused as `stale-revision`.
- **Conditions.** A week can be approved when it has time, no open session and no session with the site pending. It is approved once (`already-approved`), and never by the person whose time it is (`self-approval`).
- **Scope.** Administrators review everyone. Supervisors review the crew of the sites they supervise that week, and see only time at those sites. They can approve a week only if all of it is at those sites; otherwise an administrator approves it. A worker a supervisor cannot see answers 404.
- **Snapshot.** Approval stores the day and week totals and the worker's name as a snapshot, with the approver and time. The CSV export reads only snapshots, so exporting the same week twice gives identical files. That holds even after new events arrive or the site, project or engagement is archived or ended.
- **Reopen.** An administrator or responsible supervisor reopens an approved week with a reason of at least 3 characters. The reason goes into the audit trail. Reopening clears the snapshot, so the week leaves the export until it is approved again.
- **CSV.** Columns are worker ID, worker name, week start, time zone, minutes per day, total minutes, revision and approval time. Every field is quoted, and text starting with `=`, `+`, `-`, `@`, a tab or a carriage return gets a leading apostrophe against spreadsheet formula injection. Export is for administrators only.
- **Submit.** A worker can hand in their own week (`submitted`). Reviewers see that state; approving does not require it.

## Consequences

Approved figures are reproducible and every change is visible. Reviewers cannot yet fix a wrong or missing entry: corrections by supervisors (adding a missing stop, voiding a mistaken event, with a reason) are the next T3 slice. Until then, a week with a forgotten stop cannot be approved. The audit trail keeps the reopen reasons, but earlier snapshots are not yet kept as separate revisions.
