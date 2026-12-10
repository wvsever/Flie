# LR3 — Review packages, orchestration, metrics and CI

[Back to review index](README.md) · [Protocol](review-protocol.md) · [Schema](schema-and-graph.md)

Status: planned. Reuse existing research orchestrator if suitable; do not create an incompatible competing claim system.

## Queue construction

Build a deterministic read-only queue from the proposition index, actual JSON, source metadata, existing review attestations and explicit graph links. Reconcile index against files; never assume index status is current. Snapshot main commit, source hashes and proposition digests. Stable package identity derives from sorted full IDs and digests, protocol version and review scope; maintain stable work identity separately so a source refresh creates a new revision, not silent completion.

Group related provisions across research batches and instruments. Prefer 15–25 propositions per package, smaller for complex dependencies; a group may exceed target only with a documented reason. Keep cross-package dependencies explicit. Prioritize changed/stale P0, unreviewed P0, then P1/P2/P3; within priority prefer active product relevance, unresolved material defects and impending amendments. Do not assume a current publisher version is legally in force.

| Priority | Examples |
|---|---|
| P0 | Attendance (CIAW/CIaO), declaration of works, fiscal/RSZ/RSVZ withholding, PC 124 pay and working time/overtime |
| P1 | Holidays, unemployment, construction safety, subcontracting liability, invoicing, GDPR |
| P2 | Environmental obligations, subsidies and financial opportunities |
| P3 | Supporting definitions, administrative/authority procedures, low direct relevance |

Allow documented priority overrides for serious safety or imminent deadlines. Priority is product relevance, not a judgment of legal severity.

## Claims and state machine

Use existing orchestrator claim primitives where possible, with atomic compare-and-set claim and non-secret session identity. A worker cannot claim a proposition already assigned to an active improvement package; read-only reviewers may independently examine the same pinned revision. States: QUEUED, CLAIMED, REVIEWING, IMPROVING, AWAITING_REVIEW, READY, BLOCKED, STALE, COMPLETE. Distinguish readiness from formal research status; blocked packages retain partial results. Leases have expiry, heartbeat, explicit release and retry; reclaim only after checking no active work remains. Record attempts, transition actor/time, commit and reason. No background work is implied unless an actual agent runs it. Environments that do not share a disk use the shared branch ledger and its fencing token ([tooling](tooling.md)); the `guard` check in CI refuses rewritten results and an overwritten newer revision.

Before modifying a file, check base revision; before merge, recheck current main and dependencies. Never overwrite another agent's review or work. If a changed source, claim or relevant relationship invalidates a package, mark STALE and requeue the affected revision. Use branch/PR isolation and small batches. Run independent read-only review first, then improvement writes by exclusive owner; reviewer of final revision cannot be its last substantive editor. Do not fabricate Fable or Opus attestations when those agents are unavailable.

## Results and coverage

Store review result JSON using a versioned schema plus concise Markdown for humans. Include package ID, base/final commits, source snapshot, reviewer/session, per-proposition input/output digests, dispositions, structured findings, evidence and register links, unresolved questions, successor IDs, and check results. Record each assigned proposition exactly once per phase, and every blocked item explicitly. Reconcile package outcomes to snapshot membership and final revision. Do not record private persons or secrets in public reports.

Generate a deterministic metrics report per topic, priority, authority and lifecycle: total propositions, proposed/reviewed/rejected, independent final-digest review coverage, dual-family P0 agreement, stale/legacy opinions, findings by severity/disposition, blocked sources, unresolved conflicts, graph integrity, duplicate candidates, legal passage dispositions, recheck queue and effort/cost where actually measured. Count unique IDs and final revisions; do not count a split as increased review coverage of the original unless all successors are accounted for. Distinguish known omissions from unknown coverage.

Targets for the rollout: 100% exact evidence checks; 100% P0 independently reviewed by both model families against final digest before factory-ready; zero unresolved critical/major findings among ready records; zero broken graph links or stale reviews among ready records; every known unresolved interpretation recorded. These are quality gates, not guarantees of correctness.

## Suggested command contracts

Adapt to existing scripts instead of duplicating them:
- queue: produce prioritized deterministic snapshot and package assignments; --check verifies reproducibility.
- claim/release/complete: existing orchestrator API or durable local/Git coordination with exclusive leases and revision checks.
- validate: existing legal-review.py fill/check plus schema, graph, review result reconciliation and readiness checks.
- metrics: read-only report, stable ordering; no model invocation.
- impact: given changed source/claim, list directly and transitively affected items with reasons, without declaring new legal conclusions.

Keep generated full corpus artifacts out of Git where existing policy requires it; commit authored plans/results and compact navigational snapshots. CI runs fast synthetic fixtures and changed-file checks, with explicit manual/sharded full-corpus checks if needed. No paid services, AI calls, live integrations or secrets in CI.

## Acceptance

Test deterministic packaging, duplicate claims, lease expiry, simultaneous claims, source revision invalidation, no stale completion, partial blocked completion, P0 dual review against same digest, split accounting, unrelated changes not invalidating work, and preservation of existing generation. Document actual runtime and CI results; do not report tests not run.
