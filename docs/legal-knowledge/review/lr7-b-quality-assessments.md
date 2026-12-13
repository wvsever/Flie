# LR7-B — independent quality assessments

[ADR 0061](../../adr/0061-belgian-legal-knowledge-quality.md) · [LR7 contract](quality-dimensions.md) · [LR7-A handoff](lr7-assessment-contract.md).

A separate, content-addressed append-only sidecar schema, `quality-assessment.schema.json` version 1.0.0, stores only independent semantic judgments. Save records as `assessments/qa-<canonical SHA-256>.json` using the existing canonical JSON encoder (`legalfactory.quality.assessment_id`). It is not a proposition or a review result. The linked validated review result is the authority for reviewer identity, disposition, evidence read and finding details. Subcodes link finding IDs rather than copying the severity, resolution or affected path. A single result can support several independent dimensions; each has its own reviewed scope, rationale and evidence references or missing-source references. No migration of old records is needed.

Bind the digest and digest version, dependency digests, source digests, review policy, assessment date, reviewer session and result reference plus canonical result digest. Unknown dependencies use null and cannot be fresh. Include transitive relevant graph links, incoming exceptions/definitions/amendments and the canonical ID of a duplicate. Bind source registry hashes of the proposition/dependencies, linked result source snapshot and cited read passages. Assessments for different dates are not reused as current facts. Missing or changed dependencies, source hashes and policy mark the assessment stale. Historical records remain visible. Distinct scopes and conflicting values are explicitly reported rather than silently choosing the last reviewer. A missing dimension or domain projects to UNKNOWN (UNVERIFIED for correctness).

Construction is the sole current domain; other registry entries are candidates only. A scope-only product finding does not imply legal falsity. Applicability needs an explicit scenario, distinct from domain relevance. Evidence-backed dates in existing legalValidity are used for consistency checks; publisher dates never establish legal force. No automatic correctness, evidence completeness or relevance is derived from review history or LR7-A hints.

Run:
```sh
python3 scripts/test-legal-quality.py
python3 scripts/legal-factory.py quality-assessment --as-of 2026-12-13 --output /tmp/flie-lr7-b
```

The projection and Markdown baseline are deterministic diagnostics, not authority to change retrieval gates. The baseline uses existing graph checks and review results, but does not rerun full quotation verification unless `--validate-evidence` is supplied (external cache); absent validation remains NOT_VALIDATED. Optionally supply a read-only claims ledger snapshot with `--ledger PATH --ledger-at ISO_TIMESTAMP` to project live claim status; absent ledger is disclosed, not guessed. Review status remains computed from existing readiness and review information, independent from semantic dimensions. The full-corpus workflow executes the projection twice, compares output and publishes a baseline artifact. A nonzero exit indicates invalid assessment or result records.

LR7-C must supply actual independent review results and evidence-backed sidecars; LR7-D must remediate identified defects through existing claim/fence and review processes. No runtime, policy, proposition, source or existing review-result changes. Do not treat successful compatibility tests as measured legal accuracy or declare factory readiness from this projection.

## Initial full-corpus execution (13 December 2026)

[Actions run 49105996386](https://github.com/wvsever/Flie/actions/runs/49105996386) · [baseline artifact](https://github.com/wvsever/Flie/actions/runs/49105996386/artifacts/16672941487). Initial implementation `ed4b5c0a82f561614b6915e1ebb637222f23219f`. 122 tests passed (16 new quality, 5 LR7-A, 23 protocol, 22 guard, 56 factory). 6,761 propositions, 1,209 formally rejected, 1,203 valid historical results, zero invalid results. Zero independent LR7 assessments; all semantic dimensions UNKNOWN/UNVERIFIED. Both output sets identical and tracked corpus unchanged. No live ledger or full quotation validation was supplied. ZIP SHA-256 `529dc3c686bdd77e3d5bd7e074ec29639e0f9666abd59f7fc7685abfa9e7b8f8` (30-day retention).

Follow-up hardening: require direct dependency binding in the linked review result (a sidecar cannot retroactively attest a new dependency digest), require referenced passage sources to have a historical hash binding, distinguish different reviewed scopes from contradictions, expose reviewed scopes and unvalidated readiness explicitly, test real sidecar/result loading, stale transitions and append-only guard. Applicability scenarios are Belgian-jurisdiction restricted; optional NACE-BEL version/code, joint committee IDs, activities and actors are evidence-scoped context rather than independent legal triggers. Follow-up execution evidence is pending.
