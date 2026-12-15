# Guarded multi-merge

Flie's personal repository uses an integration pull request, not GitHub's organization-only native merge queue.
The queue may combine up to four existing ready, owner-authored source PRs (configuration:
`FLIE_MERGE_QUEUE_BATCH_SIZE`, 1 disables new batches, 2–8 sets the bound).

## Admission

- Same repository, non-draft, unblocked main PRs with successful CI on each exact head.
- No unresolved conversations or outstanding changes requested. External contributors retain the ordinary review path.
- Priority is a selection order, not a global batching veto. Search the first twelve candidates and skip at most
  three incompatible PRs. Before creating a group, a bot-authored durable comment reserves each skipped PR's
  next turn; no subsequent batch may overtake it, even after worker restart or source-head change.
- Normal added/modified Markdown, authored legal records, and narrowly scoped frontend/backend application
  source files are eligible, up to 100 total. Application changes require full combined CI.
- Overlapping paths are refused except for deterministic, nonoverlapping UTF-8 line edits to
  `docs/texts-to-download.md` against the exact current main blob. Competing edits or insertion boundaries
  are refused. No deletions of files, renames, executable files, symlinks, generated JSON, test source,
  workflow, dependency or Factory executor code.
- A source path must be unchanged in main since its merge base. Factory publications must include current main
  before final admission. The preparation phase below may synchronize several stale Factory publications together.

## Factory batch preparation

If fewer than two compatible green PRs are ready for a combined merge, the queue can prepare two to eight
compatible source PRs without moving main. For stale Factory publications it files individual durable `publish.sync` requests
with `expectedHead` and `expectedBase`, and dispatches one serialized sweep for all new requests. The Factory refuses
a mismatched base or head before running publication checks and verifies both again before pushing. The legacy
unbound request contract remains unchanged for individual processing. Requests are separately idempotent and fenced
by the exact head/base; no agent or queue process bypasses publication validation.

The queue starts or approves CI on all prepared current heads, so their runs can overlap. Final admission repeats
the normal exact-head-green and disjoint-path checks; stale source heads never enter a group. A refusal, timeout
(10 minutes per pending preparation request), red CI or an exhausted fairness fence returns control to the ordinary queue. This is
not an atomic multi-branch push: partially prepared source branches remain independently valid and queued.

## Execution

The queue constructs the exact union tree on the current main tree (including the independently recomputed
shared-backlog line merge if applicable), with a commit whose ordered parents are main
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

The ordinary and integration merge paths verify the actual required check from GitHub Actions (app 15368), not
only the workflow conclusion. If a synthetic test merge has a check, the parents must match current main and the
source head and that check must be green; otherwise the head check must be green. The merge API remains the final
authority. The specific HTTP 405 "Required status check ... is expected" may be retried within five minutes of
the successful CI run, up to three refusals per exact head/base/run in one worker. Other ruleset failures remain
blocking. A missing or non-green check never authorizes a merge. Retry counters are per worker, not durable;
the CI age bound prevents indefinite immediate retries across restarts.

The worker logs batch candidate, selected, deferred and file counts with rejection reasons. After trusted queue
policy files change on main, a running worker yields at the next safe polling boundary and requests a fresh checkout.
