# Custom merge queue for personal repositories

Status: implementation proposed on 2026-12-13; activation and hosted acceptance pending. See [repository protection](repository-protection.md), [CI/CD](deployment.md#cicd) and the [remote Legal Factory](legal-knowledge/review/remote-execution.md).

## Decision and security boundary

Use a scheduled and manually dispatchable, serialized reconciler on trusted main. Open pull requests labelled `queue:ready` are the durable queue, not pending workflow runs. The oldest PR creation date wins within a priority class (`queue:priority` first); the worker skips blocked or waiting entries and merges at most one per sweep. Concurrency never cancels the running worker. Even if a pending run is replaced, the next sweep reads the whole durable queue.

The queue uses the repository workflow token for reads, labels, synchronization and ordinary merges. Pull requests authored by the repository owner's GitHub account are exempt from GitHub approval (including agent-created PRs under that identity). Other authors still need an independent owner approval of the exact head. Owner PRs use a dedicated repository-scoped GitHub App installation token only for the final merge; the App can bypass only the separate review ruleset, never strict CI or conversation resolution. Outstanding changes requested still block owner PRs. The queue checks the active strict CI and review rules, requires successful CI for the exact head, rechecks head, main and queue membership and passes the expected head SHA to GitHub's protected merge API. No force pushes, synthetic approval, direct writes to main or pull-request code execution with the queue token. The existing required CI includes the Legal Factory history guard, evidence, graph and relevant quality checks. GitHub's non-bypassing CI rule protects against a base change between the last read and merge. GitHub's bypass list applies to the merging actor, not PR authorship; the trusted worker checks authorship before using the App. Never grant the App a general administrative bypass. The independent Legal Factory semantic review policy remains unchanged.

Ordinary stale same-repository PRs may be updated using GitHub's expected-head update API. A changed head requires fresh CI and, for other authors, approval. Legal, workflow and Factory changes, forks, and incomplete file lists are not automatically synchronized. For a stale Factory publication, submit the existing `publish.sync` request, resolve any semantic or digest conflict by a new Factory improvement and independent review, then leave or restore the ready label. Never edit propositions to make a stale history guard pass. The queue does not generate legal results or call AI.

## Owner activation

1. Merge the implementation PR after required CI. The owner's own PR does not require self-approval. Do not activate the queue until the following settings are verified.
2. In Issues or Pull requests, create labels `queue:ready`, `queue:priority`, `queue:waiting`, `queue:stale`, and `queue:blocked`.
3. Install a dedicated private GitHub App on this repository only, with repository Contents: Read and write and no other write permissions. Disable webhooks if unused. Create a private key.
4. Import `.github/rulesets/protect-main-reviews.json` as a separate active ruleset. Add only the dedicated App to its bypass list, with **For pull requests only**. Then replace the existing Protect main ruleset with the revised `.github/rulesets/protect-main.json`. Its bypass list must be empty: strict CI, PR requirement, conversation resolution, deletion and force-push protection apply to every identity. This also removes the owner's previously documented direct-push bypass.
5. Create the `merge-queue` Actions environment, restrict deployment branches to **Selected branches and tags: main only**, without manual reviewers for unattended operation. In this environment set variable `FLIE_OWNER_MERGE_APP_CLIENT_ID` and secret `FLIE_OWNER_MERGE_APP_PRIVATE_KEY`. Never set the private key as a repository-wide secret or provide it to agents. Until configured, owner PRs wait rather than bypass protections.
6. Open Actions, Flie merge queue, and Run workflow on main. Inspect read-only decisions. Set repository variable `FLIE_MERGE_QUEUE_ENABLED` to `true` only after verifying the rulesets and environment.
7. Test a current green owner PR without approval, a collaborator PR without approval, a stale legal PR, a failed CI PR and a PR with an unresolved thread. Only the first may merge. Verify CI runs on the resulting main commit. Remove the enabled variable to disable writes for subsequent runs; cancel a running worker if necessary.

## Operation

- Add `queue:ready` to enqueue; remove it to withdraw. Add `queue:priority` only for intentional priority work. A ready label is not an approval.
- The worker reconciles every five minutes (GitHub scheduling is best effort); manual dispatch provides another wake-up. State labels and Actions logs expose waiting, stale or blocked work.
- After an automatic ordinary-branch update, run normal CI or the existing approved CI dispatch as needed. The worker does not dispatch candidate-controlled workflows. Collaborator PRs must receive fresh owner approval; owner-authored PRs do not.
- Failed or held CI never merges. Rerun or resolve CI through existing workflows. The queue worker explicitly dispatches full CI on main after merging using the workflow token and reconciles missed dispatches on later sweeps. Verify downstream demo behavior on GitHub; push-triggered integrations do not automatically run on a workflow-token merge. Owner-PR App merges also normally trigger native push workflows; verify the resulting CI and demo behavior.
- Closed PRs leave the queue naturally. All queued PRs are reconsidered against the current main on the next sweep.

## Acceptance

The policy tests run in required CI and before the worker. They cover admission, priority, rule presence, stale approval, author-specific exemption, outstanding changes requested and exact-head CI. Live GitHub acceptance, label creation, variable activation, automatic legal remediation requests and automatic CI dispatch for ordinary updated candidate branches are not claimed complete.
