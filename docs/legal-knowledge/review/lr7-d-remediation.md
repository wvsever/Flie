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

The proposed `remediation.plan` operation accepts a pinned package ID, explicit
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
is implied by a plan. Execution and CI evidence are required before marking the
handoff implemented.
