# ADR 0062 — Change routing for dispatched CI and recovery from infrastructure failures

Status: accepted by the agent on 2026-12-14. Implemented in `.github/scripts/ci-scope.py`, `ci-retry.py`, `apt-sources.py`, `install-chromium.sh`, `apt-install.sh` and `merge-queue.py`; hosted results in [merge queue → acceptance](../merge-queue.md#acceptance): a legal-only Factory publication (#301) ran 3 jobs in 3.3 runner minutes instead of 14 jobs in 24.8 to 31.7.

## Context

The Legal Factory and the merge queue start CI on publication branches with `workflow_dispatch`, because pull-request runs triggered by the workflow token wait for approval ([ADR 0060](0060-remote-factory-execution.md)). `ci-scope.py` classified only `pull_request` and `push` events, so every dispatched run ran the full application suite. Measured on 13 and 14 December 2026: six dispatched runs on legal-only publications ran 14 jobs and used 24.8 to 31.7 runner minutes each, while the same publications routed as pull requests ran 3 jobs in 2.9 to 3.4 runner minutes.

All three failed dispatched publication runs of that period failed outside the change under test: `playwright install --with-deps chromium` runs `apt-get update` over every package source of the runner image, and on 13 December `packages.microsoft.com` answered 403, which apt treats as fatal ("no longer signed"). Chromium needs nothing from that repository. The merge queue then labelled PR 268 (run 49164526632) `queue:blocked — CI failed`, which only a person could lift. Pull-request runs that waited for approval until they expired also ended as `failure` with no job, and the queue read them as failed CI.

Review of the queue found three ways for one PR to hold the others indefinitely (a PR whose evaluation raised an error, a CI run stuck in progress, a Factory `publish.sync` request never answered, each holding synchronization of every later PR) and one defect: the time of a `publish.sync` request was set only when the request branch was first created, so the second filing failed (also found in a live sweep the same day and fixed in parallel).

## Decision

1. **Dispatched runs on a branch other than main are routed like a pull request**: the branch head against its merge base with current `origin/main`, through the same classifier. A dispatch on main, the new `full` input, a checkout whose head is not the dispatched commit, or any classification error runs full CI. The history guard keeps comparing a dispatched branch with main, and the required check, job names and the final gate are unchanged.
2. **Bounded, classified retries for downloads.** `ci-retry.py` wraps `npm ci`, Playwright's library and browser installation and Poppler's installation: at most three attempts with exponential backoff, and only when the output matches a known transient download or mirror error. Any other failure (lockfile mismatch, integrity or signature error, test failure) is returned at once. A run whose attempts all failed transiently writes an `Infrastructure failure` annotation.
3. **Ubuntu packages come from the Ubuntu archive only.** Before installing system packages, a job disables, on its throwaway runner, every apt source file whose URIs are not the Ubuntu archive or the runner's Ubuntu mirror list. No key is added or removed, signature verification stays on, and apt gets `Acquire::Retries`. Playwright browsers stay cached per Playwright version.
4. **The merge queue recovers what it can verify and reports the rest.** For the latest CI run of the exact head:
   - an infrastructure failure (every failed job explained by an `Infrastructure failure` or lost-runner annotation, a job cancelled before any step failed, or only set-up, checkout, cache and browser or system-package installation steps failing) has its failed jobs re-run on the same run, at most `FLIE_MERGE_QUEUE_INFRA_RETRIES` times (default 2, at most 5), counted by GitHub's `run_attempt`; then the PR is blocked with the cause;
   - a head with no run, or whose run ended without starting a job (an expired approval), gets one dispatched run, at most three per head, and the worker waits until GitHub lists it so the next sweep cannot dispatch it twice; held `pull_request` runs are approved, not replaced, because GitHub keeps the required check expected while they are held (found live the same day, [merge queue](../merge-queue.md#synchronization-and-ci));
   - any other failure blocks the PR with the failing job and step and a link to the run, without retry.
   A CI run still running after `CI_STUCK_MINUTES` (default 120) and a `publish.sync` request unanswered after `FACTORY_GIVE_UP_MINUTES` (default 240) stop holding the queue; the Factory request workflow is re-dispatched at most once per 15 minutes meanwhile. A PR whose evaluation raises an error no longer holds later PRs. Every decision is written to the job summary.

## Consequences

- A legal-only publication needs the guard, repository, formatting and legal index jobs: about a tenth of the runner time of the full suite, and none of the browser installation that failed.
- Recoverable infrastructure failures need no person. Validation failures, unknown failures and exhausted retries still block, with the reason. The queue never retries a run of another head, never merges without successful CI of the exact head, and still processes one PR at a time in the same order.
- Nothing weakens a check: the required check, rulesets, history guard, evidence and graph validation, independent review, package signatures and lockfile integrity are unchanged. Re-running failed jobs runs the same workflow definition on the same commit.
- A re-run or dispatched run uses the workflow file of the branch it runs on. Publications created before this change keep full CI and the old installation until the Factory synchronizes them with main.
- The LR7 quality pipeline remains a separate, non-required workflow; its pull-request runs on publication branches still wait for approval, as before.

## Amendment of 23 December 2026: a short routing job and runners for the queue

Measured on the 20 merges between 09:01 and 11:46 UTC on 23 December: a median of 482 s between merges, mostly one CI run after another. Every job waited about 50 s for classification, of which 41 s was a full checkout, and jobs of queued PRs waited about 32 minutes in total for a runner while main's own CI held the most slots (running jobs peaked at 20).

1. **Classification only routes.** It fetches commits and trees, not file contents, and checks out only `.github/scripts`. The history guard, runner policy, routing, retry, receipt and queue tests, and the Markdown-only repository checks moved unchanged to the job `Guard history and test CI policy`, which runs beside the selected jobs. The required check fails unless that job succeeded, in every scope. A failed guard no longer prevents the selected jobs from starting; it still fails the run.
2. **Main yields runners.** On pushes to `main`, `max-parallel` limits the browser shards to three and the demo rehearsals to one at a time. Every job still runs; main's result, and so the demo refresh, arrives a few minutes later.
3. **History reconciliations are legal records.** `ci-scope.py` did not know `review/history-reconciliations/hr-<sha256>.json`, so data-only publications ran the full suite and could not be [batched](../merge-queue-batches.md).

The effect on merge throughput is not measured yet.

## Amendment: main pushes reuse the merge queue's verdict (23 December 2026)

Approved by the owner on 23 December 2026 in the project thread. Every merge in the sample of the last 15 landed a tree that the PR head's required CI had already passed, so main-push CI repeated about 22 runner-minutes on identical bytes while the 20 hosted runners were saturated.

- **Decision.** On an unforced push to `main` that is a merge of a PR head onto the previous tip, with an identical tree and a head that already contained that tip, `.github/scripts/ci-adopt.py` finds a completed, successful `ci.yml` run from this repository on that head (pull request or branch dispatch). If every job the push would skip passed there, the push skips static checks, backend, operations, demo rehearsals and browser shards. The aggregate check accepts this only together with the "Reuse merge-queue CI result" marker job. Angular unit tests and the legal knowledge index still run, because they record trusted-main receipts and caches. Main pushes that reuse no verdict keep the earlier amendment's `max-parallel` limits.
- **Trust.** The adopted run executed the same workflow and code as `main`, so this adds no new trust in pull-request code. Anything unverifiable runs the jobs.
- **Consequences.** Demo auto-deploy accepts a reused verdict only through the marker and the full verdict on the merged head. The manual `deploy.yml` gate is unchanged, and a dispatch on `main` still runs full CI. The static job's caches are saved only by full main runs, so they refresh less often.
