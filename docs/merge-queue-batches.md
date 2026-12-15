# Guarded multi-merge

Flie's personal repository uses an integration pull request, not GitHub's organization-only native merge queue.
The queue may combine up to four existing ready, owner-authored source PRs (configuration:
`FLIE_MERGE_QUEUE_BATCH_SIZE`, 1 disables new batches, 2–8 sets the bound).

## Admission

- Same repository, non-draft, unblocked, non-priority main PRs with successful CI on each exact head.
- No unresolved conversations or outstanding changes requested. External contributors retain the ordinary review path.
- Priority PRs stay on the ordinary path. The current in-flight ordering is retained.
- Only normal added/modified Markdown or authored legal-record files recognized by CI routing, up to 100 total.
- No overlapping paths, deletions, renames, executable files, symlinks, generated JSON or application/workflow code.
- A source path must be unchanged in main since its merge base. A Factory publication must already include current
  main; stale Factory publications continue through the existing fenced publish.sync flow, not a substitute merge.

## Execution

The queue constructs the exact union tree on the current main tree, with a commit whose ordered parents are main
and every exact source head. Its deterministic integration branch and PR body bind the base and source heads.
The branch is not admitted to the ordinary queue. Fresh required CI runs on the combined tree; the LR7 pipeline
also passes for relevant legal data. Existing source PR checks are not replaced by a green group check.

Before merging, the queue revalidates source identities, labels, heads, reviews, CI, main ancestry and the exact
combined tree and parents. The existing review-only App may merge the bot integration PR only because every
constituent is owner-authored. The strict main ruleset is not bypassed. A normal merge commit preserves every
source head as an ancestor of main; GitHub can mark the original PRs indirectly merged. The worker never closes
source PRs manually. No candidate code executes in the privileged queue worker.

If main advances, a member changes, CI fails or a conflict is found, the integration PR is closed and the source
PRs remain in the ordinary queue. The deterministic closed group prevents retrying an identical failed batch.
A refused or unavailable group cannot authorize a merge. Existing in-flight groups should be resolved before
disabling the feature. Start conservatively and measure combined CI, actual source PR closures and throughput
before broadening the eligibility rules.
