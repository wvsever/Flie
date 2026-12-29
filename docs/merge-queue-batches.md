# Guarded multi-merge

Flie's personal repository uses an integration pull request, not GitHub's organization-only native merge queue.
The queue may combine up to eight existing ready, owner-authored source PRs (configuration:
`FLIE_MERGE_QUEUE_BATCH_SIZE`, 1 disables new batches, 2–8 sets the bound).

## Admission

- Same repository, non-draft, unblocked main PRs with successful CI on each exact head.
- No unresolved conversations or outstanding changes requested. External contributors retain the ordinary review path.
- Priority is a selection order, not a global batching veto. Search the first 24 candidates and skip at most
  twelve incompatible PRs (12 and three before 23 December 2026, when four application PRs at the front kept later legal
  PRs out of every group). Before creating a group, the bot records each overtaking in a durable comment on the skipped
  PR. Batches may overtake a PR at most three times (once before 23 December 2026), even after worker restart or
  source-head change; `queue:priority` PRs are never overtaken. This includes older PRs still behind main that a group
  passes after its own members were synchronized; the group goes ahead, and the count applies to the next preparation.
- Normal added/modified Markdown, authored legal records, and application files are eligible. Application files are
  frontend/backend source, backend and end-to-end tests, the API contract, new migrations, the demo seeds and the demo
  data scripts. Application changes require full combined CI.
- Application PRs may share files, and may lag main on them, when Git merges their edits without a conflict (owner
  decision of 23 December 2026). The queue uses Git's three-way merge per file on main's exact content and rebuilds the
  same tree before merging. An application group has at most four PRs. A migration number that main or another member
  already uses is refused. Full CI tests the combined tree; if it fails, the group is halved and then its PRs merge
  singly. A mistake between two PRs that no test covers is not detected. Legal records and documents never use this.
- Other overlapping paths are refused except for deterministic, nonoverlapping UTF-8 line edits to
  `docs/texts-to-download.md` against the exact current main blob. Competing edits or insertion boundaries
  are refused. No deletions of files, renames, executable files, symlinks, generated JSON,
  workflow, dependency, deployment or Factory executor code.
- Busy runners shrink groups that need tooling CI, not application, legal or Markdown groups: one combined run
  replaces a run per PR. The fixed workload and file limits still apply.
- History reconciliations (`hr-*.json`) and evidence repairs (`er-*.json`) are authored legal records. Two source PRs
  are refused when one reconciles or repairs the evidence of a proposition that another writes, reviews, assesses, attests or reconciles: these records pin the
  reviews they build on, so the other record could make them stale.
- Apart from shared application files, a source path must be unchanged in main since its merge base. Factory publications must include current main
  before final admission. The preparation phase below may synchronize several stale Factory publications together.

## Factory batch preparation

If fewer than two compatible green PRs are ready for a combined merge, the queue can prepare two to eight
compatible source PRs without moving main. For stale Factory publications it files individual durable `publish.sync` requests
with `expectedHead` and `expectedBase`, and dispatches one serialized sweep for all new requests. The Factory refuses
a mismatched base or head before running publication checks and verifies both again before pushing. The legacy
unbound request contract remains unchanged for individual processing. Requests are separately idempotent and fenced
by the exact head/base; no agent or queue process bypasses publication validation.

The queue starts or approves CI on all prepared current heads, so their runs can overlap. A publication whose
requested synchronization lands during a scan stays in the cohort on its new head. The queue holds main for at most 15
minutes while a cohort prepares. Final admission repeats
the normal exact-head-green and disjoint-path checks; stale source heads never enter a group. A publication that the
Factory refuses to synchronize, or that becomes ineligible, leaves the cohort, and the others continue while at least
two remain. A publication that conflicts with main only in the generated navigation index stays eligible for
preparation, because its synchronization regenerates the index; the conflict is judged against the current main, not
against the older base commit in the pull request's metadata. A timeout
(10 minutes per pending preparation request), red CI or an exhausted fairness fence returns control to the ordinary queue. This is
not an atomic multi-branch push: partially prepared source branches remain independently valid and queued.

A created group keeps its combined CI for up to 10 minutes without a runner or job progress; every other reservation
keeps the shorter runner wait (`FLIE_MERGE_QUEUE_CI_QUEUE_WAIT_MINUTES`, default 2). Closing a group wastes its run,
and the replacement runs join the back of the same runner line: on 29 December 2026 group #1967 was closed after 2.5
minutes during a shortage of GitHub runners, its CI still passed 18 minutes later, and #1963 merged 37 minutes after
that.

A PR that no group can take goes first when it is already up to date with main and its CI is green, or still running
with the queue waiting for it. Otherwise a new worker, which does not know the PR its predecessor had reserved, would
prepare a group for minutes, move main and discard that CI. Each head and base goes first at most once per worker, and
never ahead of a waiting `queue:priority` PR.

## Execution

The queue constructs the exact union tree on the current main tree (including the independently recomputed
shared-backlog line merge if applicable), with a commit whose ordered parents are main
and every exact source head. Its deterministic integration branch and PR body bind the base and source heads.
The branch is not admitted to the ordinary queue. Fresh required CI runs on the combined tree; the LR7 pipeline
also passes for relevant legal data. Existing source PR checks are not replaced by a green group check, with one
exception decided by the owner on 23 December 2026: a legal Factory publication that passed CI and has since only been
synchronized with main (at most three times) does not run CI alone again. The queue verifies that each later commit
merges main or regenerates the navigation index, that the publication's own files are byte-identical to the green
head, and that no later run failed. The exception applies only inside a group whose files are all legal records or
documents; its CI and LR7 test the exact tree that reaches main. A publication that merges singly still needs its own
green CI.

Before merging, the queue revalidates source identities, labels, heads, reviews, CI, main ancestry and the exact
combined tree and parents. The existing review-only App may merge the bot integration PR only because every
constituent is owner-authored. The strict main ruleset is not bypassed. A normal merge commit preserves every
source head as an ancestor of main; GitHub can mark the original PRs indirectly merged. The worker never closes
source PRs manually. No candidate code executes in the privileged queue worker.

If main advances, a member changes, CI fails or a conflict is found, the integration PR is closed and the source
PRs remain in the ordinary queue. The deterministic closed group prevents retrying an identical failed batch.
Until 24 December 2026, the worker's local Git fetch of record contents could fail because GitHub omitted files that the
already fetched commits reach; ready PRs then merged singly. That fetch no longer announces commits, and the log
states why the creation of a group was refused.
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

## Bounded speculative merge train

While an active integration PR waits for validation, the worker can prepare **one**
successor batch on its predicted integration tree. It uses the existing file and
member limits, requires a compatible ordered prefix, and never records speculative
fairness deferrals. Factory publications are excluded from speculation because
their exact-head/base synchronization must run on actual main.

The immutable `merge-queue/speculation/<predecessor-head>` ref pins the predicted
tree, ordered source heads, predecessor PR/base, and current protection-rule
fingerprint. A restarted worker recognizes the ref and does not launch more
speculative checks. At most two missing or held source CI runs are started or
approved per predecessor; already running or green checks are left alone. No
speculative PR, force push, CI cancellation, Factory request or protected merge
is performed. Failed, changed or abandoned predictions have no effect on the
ordinary queue. A crash before optional source CI starts simply leaves that work
to the existing preparation path.

When the predecessor merges, the ordinary queue selects the next batch from
fresh state. It independently reconstructs the exact tree and checks every
source head, review and CI. A predicted tree is equivalent only if the
predecessor really merged into the observed main commit, its actual tree and
ordered source heads match, the reconstructed tree matches, and the protection
fingerprint is unchanged. Any discrepancy discards the prediction. Speculative
refs never authorize a merge. The normal integration PR still requires fresh
combined-head CI and applicable LR7 checks, exact parent/tree verification,
live required-check verification and the protected merge endpoint.

### Throughput and validation boundary

PR #504's CI run [49720323849](https://github.com/wvsever/Flie/actions/runs/49720323849)
took 271 seconds (04:41:59–04:46:30 UTC). This is an observed source CI duration,
not an observed integration-group duration. A deterministic four-batch comparison
using 271 seconds for each source and combined validation phase gives 2,168
seconds sequentially and 1,355 seconds with one-batch overlap (37.5% shorter
makespan; 1.60x throughput), assuming compatible next batches with two source
heads needing CI, available runners, and no invalidation or other overhead.
Already-green sources have no CI-wait improvement. Live throughput is not yet
measured.

Combined-tree CI on a speculative ref was deliberately not enabled: the
protected GitHub merge creates a new main SHA, and the subsequent integration
commit must bind that exact actual parent. A check on a predicted head is not
a check on the new integration SHA; duplicate full CI would consume runners
without satisfying strict required checks. Independent source validation is
overlapped instead. Current combined CI/LR7 parallelism is unchanged.
