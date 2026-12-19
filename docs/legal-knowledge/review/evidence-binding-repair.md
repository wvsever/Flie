# Controlled evidence binding repair

Engineering protocol under [ADR 0061](../../adr/0061-belgian-legal-knowledge-quality.md) and the [quality contract](quality-dimensions.md).

A missing historical review source snapshot or dependency binding can be a
technical migration defect when the immutable assessment and current archive
still identify the exact evidence. Missing evidence, different source hashes,
wrong source associations, conflicting findings, unknown dependencies and
changed proposition or policy digests require fresh legal work. Never infer
historical evidence from current registry metadata alone.

## Preparation and independent verification

On a pinned checkout, the read-only Factory command
`PYTHONPATH=scripts python3 -m legalfactory.evidence_binding_repair --assessment qa-…`
emits a deterministic proposal. It binds the original assessment and review,
exact proposition and dependencies, policy content, source versions, indexed
passage rows and declared evidence hashes. A proposal with evidence blockers
cannot produce an equivalence receipt. A proposal without a technical defect
does not need repair. The current archive hash and exact passage index are
necessary, not sufficient, for legal equivalence.

An independent REVIEWER must acquire an exclusive claim using the existing
Factory protocol, read the original and proposed evidence (including exact
provisions and surrounding context), verify the legal and evidentiary
equivalence, and submit the review through the existing fenced result
publication process. The review item must include every bound passage,
exact dependency digests, the exact source snapshot, and a separate notes
line `Evidence binding repair ebr-<proposal SHA-256>: EQUIVALENT`.
The reviewer must not make this statement if historical evidence cannot be
reconstructed or equivalence remains unknown. Material findings and unread
sources remain blockers. The original reviewer and proposition writers cannot
verify the repair.

After publication, use the same command with `--proposal proposal.json
--verification-result <published result path>`. The validator recomputes
the proposal against the current snapshot, rejects drift and missing or
contradictory review evidence, and emits a content-addressed repair receipt.
Preserve the immutable original assessment and result. A receipt records
an explicit independent attestation, not a legal approval or a finding closure.

## Publication boundary

This initial implementation is deliberately read-only: it does not add a remote
repair publication operation, change the temporal projection or automatically
restore any historical assessment. A verified receipt is an input to a fresh,
independently reviewed assessment through the existing Factory lifecycle.
The caller must use the existing claim and publication protocol; the receipt
validator alone does not establish that a result was submitted with a valid
fence. The new assessment must satisfy all normal semantic, temporal, retrieval
and history guards. No new retrieval eligibility or automatic finding closure
is introduced.

A later integrated publication mechanism must bind the proposal and receipt
to the existing claim fence and immutable publication transaction before any
historical assessment reuse can be considered. Do not treat this diagnostic
protocol as a replacement for the fenced temporal attestation work.
