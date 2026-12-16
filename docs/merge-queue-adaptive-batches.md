# Adaptive merge groups and validation recovery

This extends the guarded multi-merge protocol in [merge-queue-batches.md](merge-queue-batches.md).
The configured batch size remains the ceiling (default four, up to eight).
Select the compatible ordered prefix with a soft target of 40 changed files and the existing hard
limit of 100 files. The first two compatible members may exceed the soft target, but never the hard
limit. Small independent publications can fill the configured ceiling; denser ones form smaller groups.
The same budget applies before Factory preparation and final selection.

A closed, unmerged integration PR is a durable tombstone for its exact base and ordered member heads.
Before creating a group, halve a previously abandoned prefix (eight to four to two, for example).
Never repeat an identical failed group on the same snapshot or skip the first candidate in order to
form another group. A failed two-member group returns to individual processing. Open or already merged
group identities are not split. A changed base or head requires a fresh manifest and full validation.
This conservative rule also covers groups abandoned for reasons other than validation failures.
No source PR is automatically rejected or closed as a consequence of an unsuccessful group.

The worker starts or approves combined CI and LR7 validation during the same poll, so the two workflows
can execute concurrently. A group waits for both successes when LR7 is relevant. Missing or incomplete
PR file lists require LR7; exact combined changes are rechecked before merge, so no listing can suppress
necessary validation. Markdown-only groups can still omit LR7. Neither a smaller group nor a successful
individual check authorizes a merge without fresh required combined CI.

The soft file target is an initial tuning heuristic, not a measured runtime model. Measure successful
group size, group abandonment reasons, queue wait and total validation time before raising the configured
ceiling. There is no bypass of branch protection or the existing fenced Factory publication checks.
