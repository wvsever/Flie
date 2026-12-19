# Automatic publication of reviewed legal source imports

This is the publication stage of the read-only [reviewed import preparation](legal-source-reviewed-import.md) workflow (PR #872). It never creates or approves a source review.

## Operation

The publication workflow runs after successful preparation on trusted main, on a daily recovery schedule, or by manual dispatch on main. The preparation and publication workflows can merge independently; publication is a no-op until an eligible preparation exists. It accepts only a successful same-repository main preparation run on the exact current main commit. It verifies the retained artifact ID, SHA-256, length, bounded ZIP members, report and patch hashes, committed review manifest hashes, original review decisions, archive file digests, exact generated registry additions and index bindings. Only new archive files and the expected source registry/documentation/generated index paths may change. The publisher does not execute patched code.

If main advances, the report is stale and a fresh preparation must run. Scheduled recovery searches the ten latest successful main preparation runs for the live main SHA. A deterministic publication branch identifies the exact base and patch. One automated import PR may be open at a time; historical PRs are never reopened or automatically relabelled. An interrupted branch-only publication can resume only when the existing branch has the exact expected tree and single base parent. A mismatched head, ambiguous API result or failed label requires reconciliation, not an inline retry. A concurrent manually prepared import may still require normal conflict resolution and CI.

## Owner activation

The workflow starts in dry-run mode. To permit unattended publication, set repository Actions variable `FLIE_REVIEWED_IMPORT_PUBLISH_ENABLED=true` and ensure Settings → Actions → General allows GitHub Actions to create pull requests. The job uses only the repository workflow token with contents, pull requests and issues write permissions and Actions read permission; it never uses the merge queue's owner App or bypasses required checks. Remove the variable to disable new publications.

When enabled, it opens a normal PR, verifies the returned head and base, and adds `queue:ready`. Bot-authored PRs still require the owner's approval of the exact head where required by existing rules. The queue's regular sweep can discover the PR even if workflow-token events do not wake it. Required CI, normal queue synchronization and independent legal reassessment remain mandatory. No direct main writes, force pushes, source replacement, automatic legal-force approval, assessment restoration or finding closure.

For a stale preparation, run the preparation workflow on main rather than applying the old patch. For a PR whose creation or label result was ambiguous, inspect its exact head, body and queue state; never automatically restore a removed label. The PR links its originating preparation run and records the exact base, tree, patch digest and imported source IDs. Production execution and throughput must be measured after both workflows are integrated.
