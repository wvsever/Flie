# Independent assessment history reconciliation

Refs #817, #839, #848 and #869. This is an append-only explanation protocol, not a review vote or finding-resolution mechanism.

1. Call `reconciliation.define` with `targets: [{propositionId, phase}]` (1–10 distinct propositions, INITIAL_REVIEW or FINAL_REVIEW). Select from the assessment-history diagnostics. Read the returned package and `reconciliation-review.json`. All current-digest same-phase disagreeing results and their matching historical assessment digests, original policies, current policy, dependencies and current source bindings are pinned.
2. Claim as REVIEWER with `claims.claim` and the definition request ID. The ledger rejects overlap in both directions. Original reviewers and proposition writers cannot reconcile their own results.
3. Independently read the original review items, findings and authoritative legislative sources. Compare scope, actor, jurisdiction, temporal applicability, version, evidence, phase and materiality. Do not vote, choose the latest, erase a finding or infer that a legal result is correct from a disposition label.
4. Submit via `submit.reconciliation` with `packageId`, `fence`, `records`. Set request actor.family. Each record contains exactly:
   - schemaVersion (1.0.0), target (copy exact target from manifest), packageId, fence, reviewerSession, reviewerFamily, reviewedOn (YYYY-MM-DD);
   - outcome: JUSTIFIED_DIFFERENCE, VERIFIED_RECONCILIATION, or UNRESOLVED; differenceDimensions: nonempty array of TEMPORAL_APPLICABILITY, ACTOR, JURISDICTION, SCOPE, LEGISLATIVE_VERSION, EVIDENCE_AVAILABILITY, REVIEW_PHASE, LEGAL_INTERPRETATION, MATERIALITY, REMEDIATION_STRATEGY;
   - scope and conclusion (explicit narrative), comparisons (map of every original result reference to independent reasoning);
   - evidence (array of sourceId, sourceSha256, versionId, passageId, passageSha256, provision; passageSha256 is the canonical hash of the indexed row with source metadata restored as in quality.index_passages);
   - blockers (nonempty for UNRESOLVED, empty for either verified outcome).
   Verified outcomes require exact authoritative evidence including archive bytes, at least one proposition/dependency source, and non-missing current source/dependency bindings. The executor verifies provenance and exact bindings, not the truth of the authored legal analysis. Retain material findings and historical uncertainties independently.
5. Use existing publish.prepare and publish.sync, open the returned publication PR and apply queue:ready. Only append-only history-reconciliations/hr-*.json files are added for a reconciliation-only publication. Complete/release the claim under the existing lifecycle.
6. Read the hosted quality.report summary. Offline reports deliberately cannot authenticate publication provenance. A staged record, manually added sidecar, stale binding, or contradictory set of records never counts as a verified outcome. Counts are by exact target rather than record; different outcomes or different conclusions for a target remain disputed. No automatic supersession, finding closure, retrieval promotion or temporal restoration.

Current scope: same-phase, current-digest disposition disagreements. Cross-phase/cross-digest and dimension-only candidates remain diagnostic until explicitly supported. New same-phase results or changed bindings require a fresh definition; immutable history remains. This protocol does not resolve disagreement between reconciliation records automatically.
