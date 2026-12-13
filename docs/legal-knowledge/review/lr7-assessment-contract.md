# LR7-A / LR7-B assessment interface

Accepted interface for LR7-B, derived from [ADR 0061](../../adr/0061-belgian-legal-knowledge-quality.md) and [quality dimensions](quality-dimensions.md). LR7-B acknowledges the additive interface and uses it directly. See [LR7-B implementation](lr7-b-quality-assessments.md).

## Compatibility

Use a separate versioned assessment record (initial schemaVersion 1.0.0), not a new proposition field or a changed review-result protocol. Existing proposition schemas, IDs, canonical digest algorithms and result files remain unchanged. Bind the record to propositionId, propositionDigest, digestVersion (existing canonical algorithm identifier), dependencyDigests, policyVersion, assessment schema version, asOf (ISO date), reviewer session and result reference. Preserve exact dependency identifiers and digests, including source hashes; absent dependency or digest is explicit unknown, never a successful freshness check. Existing evidence and review results remain authoritative and immutable. No edits to legacy decisions. No auto-approval.

Each dimension uses the enum in quality-dimensions.md, rationale, evidence/passage IDs or missing-source references and provenance. Correctness uses UNVERIFIED as its unknown state; other dimensions use UNKNOWN where defined. Product relevance is per stable domain ID (construction, cleaning, maintenance, logistics, employment-agencies, manufacturing; future domains uncommitted). Unknown is not false. Review status remains computed from existing policy, ledger and results; it is not an editable dimension. Distinguish machine-derived observations, suggested triage, and independent semantic assessment. LR7-A reports never count as independent legal assessment.

Append-only independent assessments are digest-bound; preserve conflicts and treat affected assessments as stale on relevant proposition or dependency changes. No latest-writer override. Optional structured finding subcodes belong to the separate assessment schema, mapped to existing primary finding codes; legacy review protocol 1.x records and digest version 2 remain readable without modification. Unsupported assessment schema versions fail closed. New semantics require a version bump; never recalculate legacy digest using a new algorithm implicitly.

## Inventory interface

The LR7-A inventory is a generated, read-only snapshot, schemaVersion 1.0.0, sorted by proposition ID, pinned to the checked-out commit. It includes formal review, source and graph observations, referenced historical results with digest match markers, and candidate reasons/actions. Independent assessment status is NOT_PERFORMED; dimensions are unknown/unverified until LR7-B/C evidence-backed review. An explicit historical decision is not a new legal assessment. LR7-B must not consume suggested reasons as established findings or bypass the existing restricted retrieval gate.

LR7-B may import the inventory as triage input only, joining by propositionId and currentDigest. On mismatch, regenerate and do not apply the stale suggestion. The snapshot is not a source of policy or a replacement for the existing factory review protocol.

## Baseline

At `4ab1243bc2aa750021c348575c30a6b0573bd566` the navigation index lists 6,761 propositions, 1,209 rejected (P0 48, P1 48, P2 507, P3 606), 1,208 active and one superseded. The tree contains 1,203 historical result files. These are navigation/tree observations, not the digest-level execution report. Recompute from the original JSON corpus.
