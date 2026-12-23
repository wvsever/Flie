# ADR 0061 — Belgian legal knowledge scope and multidimensional proposition quality

Status: accepted by the agent on 2026-12-12 at the owner's request. LR7-A and LR7-B are implemented and tested; LR7-C–G remain planned. See the [execution report](../legal-knowledge/review/lr7-b-quality-assessments.md).

## Context

Construction is Flie's first product domain. The owner intends to remain in Belgium and may later include other types of companies with a substantial administrative burden. The existing formal REJECTED status mixes incorrect interpretations, missing evidence, historical provisions and lack of relevance to the current product. A valid rule applicable to a supplier, an authority or a different Belgian industry can be useful context without binding the construction company.

## Decision

- Belgium is the permanent geographic scope: Belgian federal, regional, community and local law, and EU or other supranational provisions applicable in Belgium. Cross-border facts may matter to Belgian applicability; this is not a commitment to foreign-market coverage.
- Construction is product domain 1; future industries require their own prioritisation and acceptance. The numbered engineering phases in ROADMAP are unchanged. No general expansion of legal extraction or product features is authorized.
- Treat legal correctness, evidence/context completeness, legal force, legal applicability, atomicity, uniqueness, logical completeness, review readiness and product relevance as independent dimensions. Preserve the existing formal status history and existing quality gates. Never treat a scope-only rejection as proof of legal falsity.
- Store assessments as versioned, independently reviewable records bound to proposition and dependency digests, with evidence, as-of dates and provenance. Reuse existing core fields and finding codes; derive agent-facing views and metrics deterministically. Unknown is never false or complete.
- Prioritize stabilization of existing construction knowledge, particularly P0/P1, and reassess rejected records without a target rejection reduction. Retain justified contextual, historical or future-sector research with explicit retrieval restrictions. Do not authorize rules or compliance claims from research readiness.
- Implement through LR7 in the existing factory, including the remote interface, deterministic CI and small reviewable PRs. No model calls in CI and no new paid service. Do not change runtime, sign-in, privacy, government submissions or existing review independence requirements.

## Consequences

The [LR7 implementation contract](../legal-knowledge/review/quality-dimensions.md) defines the schema approach, classification, migration, remediation, retrieval and acceptance tests. This ADR supplements [0058](0058-legal-review-factory.md), [0059](0059-legal-context-bundle.md) and [0060](0060-remote-factory-execution.md). [ADR 0025](0025-compliance-engine.md) remains the separate gate for runtime compliance rules. No historic decision or attestation is rewritten by this documentation change.

## Amendment — temporal assessment projection (15 December 2026)

Assessment sidecars and reviewer attestations remain immutable. The applicability date is the sidecar's original `asOf`; the linked review's completion date is distinct. A current projection may reuse a previous assessment only after existing source, evidence, dependency, proposition and policy bindings are checked and the bound legal timeline remains valid. Legacy records without explicit legal-date coverage, unknown dates or unresolved transitional clauses require reassessment for cross-date reuse. Scheduled commencement, application, expiry and repeal boundaries invalidate affected projections at the boundary, including those of bound dependencies. Reproduce historical projections from the pinned corpus/source/policy snapshot and explicit projection date; do not use reviews completed after that date. Publisher text-version dates do not prove legal force. No readiness, rejection history, claims, or final-review requirement changes.

## Amendment — correction planning for explained and previously blocked records (23 December 2026)

Status: asked to accept or reject the first draft, the owner replied "Analyse and fix it" on 23 December 2026. This is the reviewed and corrected version. It takes effect when the pull request that contains it merges, and reverting that pull request restores the stricter planning.

An assessment of a record without verified legal dates counts only on its own `asOf` date. LR7-D planning required a current assessment, so on 23 December 2026 it offered none of the 1,184 rejected records for correction.

For LR7-D planning only, `remediation.plan` and `remediation.discover` may use an older assessment as a reason to correct a record when all of these hold:

- An authenticated, current and undisputed history reconciliation with outcome JUSTIFIED_DIFFERENCE or VERIFIED_RECONCILIATION covers its review result.
- Missing legal dates are its only stale reason. A changed proposition, source, dependency or policy, or a passed legal date, still excludes it.

The explanation also clears an explained REJECT or INCOMPLETE review as a planning blocker. The missing sources of an explained review stay listed but no longer block planning, because reading them is part of the correction. The claim carries them, and a submitted correction must list each one as still unread or state how it was read. CONFLICT, NEEDS_HUMAN, unexplained adverse reviews, contradicting current assessments and live claims still block.

A blocked review reports work that was not done; it is not a legal finding. In `improvement.plan` and LR7-D planning, it therefore no longer stops a correction that a later completed review of the same digest asks for with a finding. A later PASS does not lift it, and in `improvement.plan` a still later CONFLICT, NEEDS_HUMAN, INCOMPLETE or REJECT keeps the record on RECHECK. The blocked review stays in history and remains an objection to accepting that digest.

This does not make an old assessment current in any other view. The record stays REJECTED and restricted. The exclusive IMPROVER claim, the finding mapping, the evidence required for a resolved finding and the independent final review of the corrected text are unchanged.
