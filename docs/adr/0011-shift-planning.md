# ADR 0011 — Shift planning with published revisions

Status: accepted for the planning part of ticket F1, 29 November 2026. Register entry: [D-6ef3c350-6b32-4744-b7e8-27868b1ca0b9](../decisions-details.md#d-6ef3c350-6b32-4744-b7e8-27868b1ca0b9).

## Context

Administrators plan who works where and when, and change their minds. Workers need a stable plan they can trust, need to see what changed, and may be offline when it does. A half-edited plan must not reach their phones.

## Decision

- **Drafts and revisions.** Administrators edit draft shifts and partial-day absences freely. Publishing stores an immutable, numbered revision holding every shift from the publication date on, as one JSON snapshot. Workers only ever see published revisions; draft edits are invisible until the next publish.
- **Publishing safely.** A publish names the revision the administrator last saw (`basedOn`). If another publish came first, it is refused as `stale-revision`. A repeated mutation ID returns the same revision. Revision numbers are a primary key, so two simultaneous publishes cannot share one.
- **Shift rules.** A shift has one worker, one site, one local date and start and end times within that day (half-open, so back-to-back shifts are allowed). The worker must be active, engaged and assigned to the site on that date. Shifts must not overlap each other or the worker's absences, and an absence cannot be added over a planned shift. Overnight shifts are not planned in this slice.
- **What workers see.** `GET /me/schedule` returns the worker's own shifts for the next 14 days from the latest revision, and the changes from the previous revision: added, removed or changed. The phone keeps the last schedule it saw. When it fetches a newer revision it says so and lists the changes; offline, it shows the last plan with an offline note.
- **Access.** Only administrators plan and publish. A worker sees only their own shifts.

## Consequences

Reading a worker's schedule costs one or two revision rows, whatever the plan's size. A snapshot grows with the number of future shifts; a crew of 25 planned four weeks ahead is a few tens of kilobytes per revision. Not in this slice: overnight shifts, recurring patterns, supervisors planning their own sites, notifications, and keeping or pruning old revisions.
