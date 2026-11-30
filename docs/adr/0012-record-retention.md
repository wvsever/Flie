# ADR 0012 — Retention of sessions, invitations, time records, plans, work orders and audit events

Status: accepted for ticket REL1, 30 November 2026. Register entry: [D-27d842b8-b18c-4090-aac9-0ab7a061316e](../decisions-details.md#d-27d842b8-b18c-4090-aac9-0ab7a061316e).

## Context

Flie kept every session, invitation and time record forever. Expired sessions and spent invitations serve no purpose. Time records are personal data that a company must keep for a period its own law sets, and then should delete. The project cannot know that period for every company ([D-617450fd-c57e-4347-8a6c-b8f609c3e3a5](../decisions-details.md#d-617450fd-c57e-4347-8a6c-b8f609c3e3a5)), and a wrong default would either delete records a company must keep or keep records it should not.

## Decision

- **Sessions and invitations.** The daily scheduled run (cron `17 3 * * *`) deletes expired or revoked sessions and expired sign-in flows. It deletes invitations 30 days after they were accepted, revoked or expired, so an administrator still sees recent ones. The audit trail keeps who invited whom.
- **Time records: no default.** A single-row `retention_policy` holds `time_record_years`, from 1 to 30, or null. While it is null, which is the state of every new installation, nothing is deleted. An administrator sets it under **Settings → Time records** (since the amendment below, **Settings → Record retention**), and each change is audited.
- **What is deleted.** The run deletes only whole weeks that ended more than the period ago, and only weeks whose timesheet is approved. Together with each week it deletes:
  - its events, site links and reviewers' adjustments;
  - its timesheet and every approval of it;
  - the audit events about those records.
- **Stops and boundaries.** A week that is not approved stops deletion for that worker at that week, so nothing after it goes either, and the run reports the worker as blocked. Sessions are deleted whole: a shift that starts before the boundary and ends after it keeps its whole week. The rules are a pure domain function with unit tests.
- **Bounded runs.** A run looks at most at 4 workers, chosen at random among those with old records, and reads at most 200 old events. This keeps each run under the 5,000-row guard and the per-invocation D1 query limit. A backlog drains over several nights. Each run with a period set writes one `retention.sweep` audit event with counts only.

## Amendment: plans, accepted work orders and audit events (30 November 2026)

- **Three more periods, no defaults.** `retention_policy` also holds `plan_years`, `work_order_years` and `audit_years`, each from 1 to 30 or null. While one is null, nothing of that kind is deleted. An administrator sets them under **Settings → Record retention**; a change to any of them is audited with all four values.
- **Boundary.** A record goes once its whole period has passed: the cutoff is the same calendar day that many years ago in the company time zone, and a record dated on the cutoff day is kept.
- **Plans.** Shifts and absences dated before the cutoff, with their audit events. Schedule revisions published before it, except the newest two, which workers' plans and "what changed" are read from. A future or current shift can never be before a cutoff at least a year back.
- **Work orders.** Only accepted work orders, whose last change was before the cutoff, with their photos and R2 objects, history and audit events. An order that is not accepted is never deleted. Objects are deleted first, so a failed run leaves the rows to try again.
- **Audit events.** Sign-ins (`session.created`) and the sweeps' own records once older than the period. Other events older than the period go only when the record they describe no longer exists, looked up by primary key for users, invitations, employers, workers, engagements, projects, sites, assignments, shifts, absences, schedule revisions, work orders and time events. Events about time records and timesheets follow time-record retention. Company, policy and person events (exports and erasures) are kept: they explain the installation's current state.
- **Bounded runs.** Each run deletes at most 100 shifts, absences and revisions of each, 8 work orders and 150 sign-ins, and looks at 200 other old audit events after a cursor stored in `retention_policy`, so a full pass over old events takes several nights and then starts again. A night that deleted time records skips these sweeps, so one run never does both at full size; a worker blocked by an unapproved week deletes nothing and holds nothing up. Each run with any of the three periods set writes one `retention.records-sweep` audit event with counts only.
- **Photo sweep.** The capacity run found the existing photo sweep making one D1 call per expired photo (77 calls in one nightly run with 50 old photos). It now deletes each batch of up to 100 photo records in one call, and at most 200 per run.

## Consequences

The capacity workload measured at most 2,654 rows read and 17 D1 calls per nightly run. Deleting 500 expired worker-weeks (5,000 events) took 26 nights. A company that turns retention on with a long backlog will see it disappear over weeks, not at once; that is acceptable because nothing depends on old records being gone by a date. An approved week stays exportable until it is deleted, and after that it is gone from Flie: a company that must keep payroll figures longer keeps its exported CSVs.

With every period set to one year, the capacity workload measured at most 4,684 rows read and 19 D1 calls in one nightly run. Deleting 500 expired worker-weeks took 26 nights. Then 6,000 shifts with their audit events, 300 accepted work orders and 5,000 old sign-ins took 65 more nights, the shifts being the slowest, while 2,000 old events about kept worker records stayed. Erasure of one person is [ADR 0013](0013-erasure.md). Retention for ended engagements and assignments, archived sites and projects, and former workers is the [amendment below](#amendment-ended-and-archived-records-30-november-2026).

## Amendment: ended and archived records (30 November 2026)

- **A fifth period, no default.** `retention_policy.ended_record_years` (migration `0018`), from 1 to 30 or null, set under **Settings → Record retention**. While it is null, nothing of this kind is deleted.
- **What it covers.** Engagements and assignments whose end date is before the cutoff; worksites and projects archived before it (their last change, since archiving is a change); and workers without a login who were deactivated before it. A record that has not ended, a site or project still active, and a worker with a login are never deleted by this sweep.
- **Only when nothing kept needs it.** An engagement or assignment goes only when the worker, and for an assignment also the site, has no time event, adjustment, timesheet, approval, shift, absence or work order dated before the cutoff: those are the records it could still explain. A worker goes only when nothing at all refers to them any more, a site only when nothing refers to it and neither of the newest two published schedules names it, and a project only when it has no sites. So these records go after the time, plan and work-order sweeps have removed what referred to them.
- **Order and bounds.** One batch per run, deleting at most 10 of each kind in this order: assignments, engagements, workers, sites, projects, so a run can free a worker or site and delete it at once. It runs only on a night when plans and work orders deleted nothing, so one run never does everything at full size. Migration `0018` adds indexes so each check is an index lookup. Counts go into the `retention.records-sweep` audit event; no identifiers.
- **Erasure.** A deleted worker's name goes with the row. No approval snapshot is left, because time retention removed the worker's weeks first, and audit events hold identifiers, not names, so there is nothing to rename as [ADR 0013](0013-erasure.md) does. Audit events about deleted records go under the audit period.

With every period set to one year and 60 former workers at 20 closed sites of 5 closed projects added, the capacity workload deleted all of them within the run's nightly loop. The busiest night read 4,924 rows with 19 D1 calls. The 240 rows more than before come from the time sweep's worker check, about four rows per worker record each night, not from this sweep, and they fall once former workers are deleted.

**Follow-up, the same day.** Two consequences of this amendment were fixed. The time sweep's worker check now looks at a window of at most 50 workers a night, 25 from a random identifier and 25 from the start, so its cost no longer grows with every worker record, including former members with a login, whom this sweep never deletes; a crew up to 50 is still looked at whole every night. The same workload's busiest night then read 4,572 rows instead of 4,924, with 19 D1 calls. And because this sweep can delete an erased worker, erasure labels now take their number from a counter that never goes back (migration `0019`, [ADR 0013](0013-erasure.md)).
