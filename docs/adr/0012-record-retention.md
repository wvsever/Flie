# ADR 0012 — Retention of sessions, invitations and time records

Status: accepted for ticket REL1, 30 November 2026. Register entry: [D-27d842b8-b18c-4090-aac9-0ab7a061316e](../decisions-details.md#d-27d842b8-b18c-4090-aac9-0ab7a061316e).

## Context

Flie kept every session, invitation and time record forever. Expired sessions and spent invitations serve no purpose. Time records are personal data that a company must keep for a period its own law sets, and then should delete. The project cannot know that period for every company ([D-617450fd-c57e-4347-8a6c-b8f609c3e3a5](../decisions-details.md#d-617450fd-c57e-4347-8a6c-b8f609c3e3a5)), and a wrong default would either delete records a company must keep or keep records it should not.

## Decision

- **Sessions and invitations.** The daily scheduled run (cron `17 3 * * *`) deletes expired or revoked sessions and expired sign-in flows. It deletes invitations 30 days after they were accepted, revoked or expired, so an administrator still sees recent ones. The audit trail keeps who invited whom.
- **Time records: no default.** A single-row `retention_policy` holds `time_record_years`, from 1 to 30, or null. While it is null, which is the state of every new installation, nothing is deleted. An administrator sets it under **Settings → Time records**, and each change is audited.
- **What is deleted.** The run deletes only whole weeks that ended more than the period ago, and only weeks whose timesheet is approved. Together with each week it deletes:
  - its events, site links and reviewers' adjustments;
  - its timesheet and every approval of it;
  - the audit events about those records.
- **Stops and boundaries.** A week that is not approved stops deletion for that worker at that week, so nothing after it goes either, and the run reports the worker as blocked. Sessions are deleted whole: a shift that starts before the boundary and ends after it keeps its whole week. The rules are a pure domain function with unit tests.
- **Bounded runs.** A run looks at most at 4 workers, chosen at random among those with old records, and reads at most 200 old events. This keeps each run under the 5,000-row guard and the per-invocation D1 query limit. A backlog drains over several nights. Each run with a period set writes one `retention.sweep` audit event with counts only.

## Consequences

The capacity workload measured at most 2,654 rows read and 17 D1 calls per nightly run. Deleting 500 expired worker-weeks (5,000 events) took 26 nights. A company that turns retention on with a long backlog will see it disappear over weeks, not at once; that is acceptable because nothing depends on old records being gone by a date. An approved week stays exportable until it is deleted, and after that it is gone from Flie: a company that must keep payroll figures longer keeps its exported CSVs. Not yet built: retention for plans, work orders and audit events, and erasure of one person on request.
