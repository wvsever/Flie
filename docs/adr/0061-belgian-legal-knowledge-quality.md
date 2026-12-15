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
