# Custom merge queue for personal repositories

Status: implementation proposed on 2026-12-13; activation and hosted acceptance pending. See [repository protection](repository-protection.md), [CI/CD](deployment.md#cicd) and the [remote Legal Factory](legal-knowledge/review/remote-execution.md).

## Decision and security boundary

Use a scheduled and manually dispatchable, serialized reconciler on trusted main. Open pull requests labelled `queue:ready` are the durable queue, not pending workflow runs. The oldest PR creation date wins within a priority class (`queue:priority` first); the worker skips blocked or waiting entries and merges at most one per sweep. Concurrency never cancels the running worker. Even if a pending run is replaced, the next sweep reads the whole durable queue.

The queue uses the repository workflow token, never a personal access token or AI key. It checks the active strict CI and review rules, requires successful CI for the exact head, independent owner approval of that head and a clean GitHub mergeability state. It rechecks head, main and queue membership and passes the expected head SHA to GitHub's protected merge API. No force pushes, synthetic approval, bypass, direct writes to main or pull-request code execution with the queue token. The existing required CI includes the Legal Factory history guard, evidence, graph and relevant quality checks. GitHub's non-bypassing merge permission is essential to protect against a base change between the last read and merge. The repository owner's existing administrative bypass is unchanged; agents must not use it to bypass the queue. Owner-authored PRs that cannot receive an independent owner approval are intentionally not auto-merged.

Ordinary stale same-repository PRs may be updated using GitHub's expected-head update API. A changed head requires fresh CI and approval. Legal, workflow and Factory changes, forks, and incomplete file lists are not automatically synchronized. For a stale Factory publication, submit the existing `publish.sync` request, resolve any semantic or digest conflict by a new Factory improvement and independent review, then leave or restore the ready label. Never edit propositions to make a stale history guard pass. The queue does not generate legal results or call AI.

## Owner activation

1. Merge the implementation PR after required CI and independent review. Confirm the active Protect main ruleset is still strict and the Actions identity cannot bypass it.
2. In Issues or Pull requests, create labels `queue:ready`, `queue:priority`, `queue:waiting`, `queue:stale`, and `queue:blocked`. Only authorized maintainers or agents with repository write access can enqueue.
3. Open Actions, Flie merge queue, and Run workflow on main. The default is read-only: inspect the run log for eligibility, protection and expected decisions.
4. In Settings, Secrets and variables, Actions, Variables, set repository variable `FLIE_MERGE_QUEUE_ENABLED` to `true` after the dry run is satisfactory. Do not grant the workflow a ruleset bypass. No new secret is required.
5. Label one reviewed, current, green test PR `queue:ready`. Verify that it merges, CI starts on the resulting main commit, and protected review and checks cannot be bypassed. Test a stale legal PR, a failed CI PR and an unapproved PR; they must remain open. Remove the variable to disable writes immediately for subsequent runs; cancel a running worker if necessary.

## Operation

- Add `queue:ready` to enqueue; remove it to withdraw. Add `queue:priority` only for intentional priority work. A ready label is not an approval.
- The worker reconciles every five minutes (GitHub scheduling is best effort); manual dispatch provides another wake-up. State labels and Actions logs expose waiting, stale or blocked work.
- After an automatic ordinary-branch update, run normal CI or the existing approved CI dispatch as needed. The worker does not dispatch candidate-controlled workflows. An approved reviewer must reapprove the updated head.
- Failed or held CI never merges. Rerun or resolve CI through existing workflows. The queue worker explicitly dispatches full CI on main after merging using the workflow token and reconciles missed dispatches on later sweeps. Verify downstream demo behavior on GitHub; push-triggered integrations do not automatically run on a workflow-token merge. A dedicated non-bypassing GitHub App is a possible later enhancement for native event propagation.
- Closed PRs leave the queue naturally. All queued PRs are reconsidered against the current main on the next sweep.

## Acceptance

The policy tests run in required CI and before the worker. They cover admission, priority, rule presence, stale approval and exact-head CI. Live GitHub acceptance, label creation, variable activation, automatic legal remediation requests and automatic CI dispatch for ordinary updated candidate branches are not claimed complete.
