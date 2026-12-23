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

## Amendment, 23 December 2026: large plans are published whole

Accepted by the agent on 23 December 2026. The draft was read through a query that stopped at 2,000 shifts, so publishing a larger plan left out its newest shifts without saying so, and the planning page saw no difference. The draft and its absences are now read without a cut.

D1 holds at most 2,000,000 bytes in one row ([limits](https://developers.cloudflare.com/d1/platform/limits/)), about 7,000 shifts without notes. A longer snapshot therefore continues in `schedule_revision_parts` (migration 0120), at most 1.5 MB of shifts a row, written in the same transaction as the revision: it is published whole or not at all. Smaller plans, and revisions already published, are stored as before. Parts are read, and deleted by retention, with their revision. A revision published before this change may still miss shifts; publishing again completes it. Code from before migration 0120 reads only the first part of such a large revision.
