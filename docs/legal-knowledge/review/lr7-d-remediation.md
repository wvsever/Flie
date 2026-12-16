# LR7-D — rejected population remediation

Status: initial reconciliation infrastructure merged in PR #281; legal remediation in progress. Baseline main `1010f6d86f5121ce6b42cfc43b64b69c545d7df8`. The baseline is the complete original rejected cohort, derived from original proposition files on that exact commit, not from a mutable navigation snapshot. Reconcile against current main on each run and retain IDs even after a formal decision or priority changes.

## Execution and handoff

The [LR7-C reconciliation](lr7-c-reconciliation.md) provides validated current-digest findings. No LR7-C preparation request or mechanical inventory reason is a legal finding. LR7-D consumes only current, non-conflicted assessment/result pairs, with full context, missing-source and dependency visibility. The read-only routing is deliberately conservative; it cannot assign a lease, change a proposition or release restricted retrieval. Future-sector and contextual routes are candidates only, not verified legal release decisions. Unknowns require research or an explicit documented blocker.

The [remote execution interface](remote-execution.md) remains authoritative: consult live claims, define a disjoint package, obtain an exclusive IMPROVER fence, read findings and primary texts, validate corrections and submit an improvement result. Publish only through the factory and obtain the independent final reviews required by current policy. Existing reviewer claims must finish or be released before LR7-C handoff. No routine proposition generation; splitting, successors and verified gaps only. Existing gates and formal status remain unchanged. No fabricated model identities or attestations.

Session [chatgpt-lr7d-20261213](https://github.com/wvsever/Flie/tree/legal-factory/requests/chatgpt-lr7d-20261213) submitted live claim status, a P2/P3/UNKNOWN queue build including rejections, and metrics requests. The initial preparation requests returned OK. The first run reconciled all 1,209 rejected records against 6,761 propositions; zero independent sidecars existed at that checkpoint. The 42-test dedicated workflow passed and published [the execution artifact](https://github.com/wvsever/Flie/actions/runs/49110300749/artifacts/16674767097). General CI and the LR7 quality workflow passed for the merged infrastructure. No correction or readiness gain is attributed to LR7-D at that checkpoint.

## Deterministic reporting

The LR7 legal quality pipeline (`.github/workflows/legal-quality.yml`, one job since 13 December 2026) archives the pinned baseline proposition directory, runs LR7-A and LR7-B with evidence checks, reconciles the complete baseline and current rejection population, compares two report runs (on main, on manual runs and when the factory's code changes) and publishes JSON/Markdown. Until 13 December 2026 the workflow did not install `pdftotext`, so its evidence check failed every PDF-sourced record: GitHub runs counted 1521 records factory-ready instead of 2179. Reconciliations from those runs understate readiness and must be recomputed. Existing gate readiness is reported only when validated, never inferred from a changed decision. Published current-revision improvement and final-review result references are observations, not proof of qualifying approval or attribution to LR7-D. The report retains original formal decisions, current restrictions, source issues, conflicts, regulatory IDs, historical lifecycle and findings by code and severity. The published history is read-only. The baseline, current checkout and as-of date are explicit.

This is infrastructure, not legal execution completion. The entire population still requires independent assessment and material construction defects must be corrected or individually blocked. No automatic exclusion, deferral release or completion is implemented. Before declaring completion, reconcile action outcomes, independent final digests, newly ready baseline records and all outstanding restrictions; retain original review trails and obtain independent verification.

## Construction-first routing refinement

A current, non-conflicted assessment that establishes construction relevance and material findings can route those findings even when future-domain dimensions remain UNKNOWN or unassessed. Do not spend resources filling future-domain dimensions just to route construction defects. Unknown core dimensions remain explicit, and missing evidence, dependency problems, conflicts and existing review gates are not waived. The report distinguishes improvement disposition (CORRECT, SPLIT, MERGE, SUPERSEDE) from change kind (SUBSTANTIVE, NON_MATERIAL, STALE_LIMITATION); neither is a readiness attestation.


## Explicit remote rejected-record handoff

The `remediation.plan` operation (merged in [PR #312](https://github.com/wvsever/Flie/pull/312)) accepts a pinned package ID, explicit
`selectedIds`, the assessment date `asOf`, and the prior package response
`queueRequestId` when needed. It constructs the LR7-A inventory and LR7-B
projection from main rather than trusting caller-supplied findings. Only ACTIVE,
REJECTED records with current independently reviewed material construction
findings, compatible assessments, validated evidence and graph, no unresolved
source/dependency or review blockers, and no live or current blocked claims can
be routed. The normal `improvement.plan` still excludes rejected records.
Unassessed, scope-only, disputed and stale records receive explicit blockers.

The output is a read-only proposal: use its response ID and resulting package ID
with `claims.claim` (IMPROVER). Eligibility is checked again at acquisition.
Use the normal fenced improvement submission, publication and independent
final-digest review. Neither planning nor claiming resets a legacy rejection,
changes retrieval, or constitutes approval. No source acquisition or correction
is implied by a plan. The workflow is implemented; actual legal remediation and qualifying independent review are separate requirements.

### Live handoff verification, 14 December 2026

PR #312 merged at `d82f927ee243836748447b5e11b735bf5e84141f`; [CI](https://github.com/wvsever/Flie/actions/runs/49275990116) and [LR7 quality](https://github.com/wvsever/Flie/actions/runs/49275990152) succeeded. [Live remediation plan, assessment date 13 December](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-30900000-2026-4d14-8c09-000000000003.json) returned OK for all three pinned P1-004 records. It returned all eight linked material findings, RECHECK=3 and no improvement package: source/context gaps remain, and construction relevance is unestablished for the CPR record. The [ordinary LR5 plan](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-30900000-2026-4d14-8c09-000000000002.json) still returns EXCLUDED=3. The [14 December projection](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-30900000-2026-4d14-8c09-000000000001.json) does not reuse 13 December assessments as though they assessed a later date. Reuse an explicit matching assessment date and verify fresh digests; do not relabel old reviews. No actual legal correction or readiness promotion was performed by the smoke tests. Source acquisition and further assessments remain tracked in [#28](https://github.com/wvsever/Flie/issues/28), [#279](https://github.com/wvsever/Flie/issues/279), [#365](https://github.com/wvsever/Flie/issues/365) and the [#309](https://github.com/wvsever/Flie/issues/309) handoff thread. CLP source import [#348](https://github.com/wvsever/Flie/pull/348) subsequently merged; see the [15 December P1-004 source reconciliation](../research-results/p1-004.md#clp--source-acquisition-reconciliation-15-december-2026). Fresh assessment, exclusive remediation claim and independent final reviews are still required. Historical missing-source sidecars are not overwritten.

## Source-blocker reassessment routing

`remediation.plan` returns separate `recheckPackages` (REVIEWER) and `packages` (IMPROVER, at most ten). A recheck candidate binds the proposition, historical assessment, result and currently indexed source digests. Exact source identifiers or changed existing bindings can generate candidates; unidentified free-text source requests remain manual. Availability is not legal force or semantic correctness. Obtain a live reviewer claim via the same response ID and use the existing independent review submission.

A new independent quality sidecar may explicitly link `sourceRechecks`: each entry names the earlier `resultReference`, `resultSha256`, exact `sourceIds` reviewed, `reviewedBlockers` (every prior unread/missing source label), `findingMap` from every prior open/bounded material finding ID to a distinct new finding ID of the same code and path, and a nonempty `rationale`. Non-open mapped findings require resolution evidence and a justification. A recheck must not contain unresolved source blockers. Historical results remain immutable. Conflicts and human escalation are not superseded by this mechanism. A fresh projection and existing claim-time validation are still required before an IMPROVER can act.

Contextual and future-sector material legal defects may be routed to an IMPROVER without granting construction applicability or retrieval promotion. Scope-only findings do not authorize remediation. All existing formal rejection, review, publication and final-digest safeguards remain in force.

After an acquisition/indexing batch, call `remediation.discover` with `sourceIds` (up to 50 exact registered IDs) and `asOf`. It returns targeted, stable per-proposition recheck packages, using current source/index digests and existing assessment bindings. Source availability alone does not clear a historical blocker. Use the same `plan.json` response to claim the recheck as REVIEWER and subsequently re-run `remediation.plan` after publication. Completed identical recheck packages are not repeatedly dispatched. Unresolved labels without authoritative identifiers remain explicitly blocked. A source-restricted dimension can be replaced only by a linked independent assessment of the same scope; unchanged dimensions remain usable. This is read-only discovery, not an automatically scheduled downloader or review runner.

### Scoped source blockers in remediation.plan

The planner now exposes `sourceBlockers` and per-linked-finding `remediationEligible` / `blockingReasons`. Only explicitly future-domain relevance gaps, not also referenced by core dimensions, construction relevance, unread sources or open findings, can be nonblocking for an otherwise independently authorized construction correction. Unclassified gaps remain blocking. No inference of finding-level independence from free text is allowed. All unresolved references, structural/graph checks, review conflicts, digest checks and exclusive claims remain mandatory. A correction does not change readiness or rejected retrieval restrictions; the unresolved future-domain source still requires independent review. Claim acquisition re-evaluates the authoritative projection for the actual claim date, not the date originally pinned by the package.

## Persistent material finding diagnostics

The unified LR7-D reconciliation artifact also contains `finding-ledger.json` and `finding-ledger.md`. These preserve immutable review-result/finding observation IDs, input/current digest, assessment links and invalidation reasons independently of assessment freshness. Observations linked to validated assessments are distinguished from protocol-review-only observations. Exact semantic-text matches and code/path overlap candidates retain separate reviewer provenance; neither is an automatic merge or contradiction decision. Evidence-backed correction matches are candidates only; an explicit independent finding-resolution contract is still required before verified closure. Existing readiness and dispatch gates are unchanged. Source candidates are deduplicated conservatively, ranked by linked material finding impact and exact source-ID/checklist matches; indexed sources are marked for independent reassessment, never verified by acquisition. Unresolved identity, amendments and other free-text gaps need review rather than guessed URLs or automatic fetching. The report additionally compares legacy exact-date selection and current projection coverage on the identical checkout for the pinned 96 and supplemental P2/P3/UNKNOWN populations. This is a date-filter comparison, not a legal correctness or before/after readiness attestation.
