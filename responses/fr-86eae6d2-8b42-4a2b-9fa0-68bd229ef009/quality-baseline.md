# LR7-B quality baseline

Commit: b892f87f7667646392ff3d5471696f26f5d7405d · as of 2026-12-17

Diagnostic only; unknown is not false or complete. No semantic conclusions from legacy decisions.

- propositions: 8502
- assessmentFiles: 223
- validAssessments: 223
- invalidAssessments: 0
- staleAssessments: 223
- currentlyValidAssessments: 0
- crossDateValidAssessments: 0
- publishedAdversarialAssessments: 0
- currentAdversarialAssessments: 0
- conflictingPropositions: 0
- rejected: 1187
- resultFiles: 2395
- invalidResultFiles: 0
- existingFactoryReadyWithProvidedChecks: 0
- existingReadinessNotValidated: 8502
- currentStructuredFindings: 0
- currentOpenMaterialFindings: 0
- publishedTemporalAttestations: 0
- structurallyValidTemporalAttestations: 0
- invalidTemporalAttestations: 0
- currentlyUsableTemporalAttestations: 0
- adversarialDiscoveryPopulation: 1378
- adversarialDiscoveryEligible: 0
- adversarialDiscoveryClaimConflicts: 0
- adversarialDiscoveryScopeUnknown: 1378
- adversarialDiscoveryReadinessUnverified: 1378
- crossDateValidAdversarialAssessments: 0
- propositionsWithSourceBlockers: 0
- propositionsWithHistoricalSourceBlockerObservations: 155

Temporal attestations are diagnostic until fenced publication is implemented.

| Temporal attestation blocker | Count |
|---|---:|

| Assessment invalidation reason | Count |
|---|---:|
| TEMPORAL_COVERAGE_UNKNOWN | 223 |
| TEMPORAL_VERIFICATION_UNKNOWN | 223 |

Historical source-blocker observations are leads for independent reassessment, not current blockers or remediation authorization.

| Historical source-blocker observation | Count |
|---|---:|
| LEGAL_FORCE_UNVERIFIED | 201 |
| SOURCE_IDENTITY_UNVERIFIED | 2367 |
| SOURCE_NOT_REVIEWED | 277 |
| UNKNOWN | 2088 |

| Current adversarial challenge outcome | Count |
|---|---:|

Adversarial discovery is a diagnostic triage list, not a blind challenge package or legal risk verdict.

| Priority | Proposition | Signals | Discovery blockers |
|---|---|---:|---|
| P0 | lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32 | 5 | READINESS_NOT_VERIFIED, CONSTRUCTION_SCOPE_UNKNOWN, LIVE_CLAIMS_NOT_CHECKED |
| P0 | lk-03ea1704-403a-4a01-a5a0-d98df80867da | 4 | READINESS_NOT_VERIFIED, CONSTRUCTION_SCOPE_UNKNOWN, LIVE_CLAIMS_NOT_CHECKED |
| P0 | lk-05eeba3d-7f20-4ad9-8703-a5d491127a00 | 4 | READINESS_NOT_VERIFIED, CONSTRUCTION_SCOPE_UNKNOWN, LIVE_CLAIMS_NOT_CHECKED |
| P0 | lk-06622683-8fe8-435f-9497-52d3f0bf22d9 | 4 | READINESS_NOT_VERIFIED, CONSTRUCTION_SCOPE_UNKNOWN, LIVE_CLAIMS_NOT_CHECKED |
| P0 | lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5 | 4 | READINESS_NOT_VERIFIED, CONSTRUCTION_SCOPE_UNKNOWN, LIVE_CLAIMS_NOT_CHECKED |
| P0 | lk-0ee34613-8427-48ba-ae0b-81862d433e75 | 4 | READINESS_NOT_VERIFIED, CONSTRUCTION_SCOPE_UNKNOWN, LIVE_CLAIMS_NOT_CHECKED |
| P0 | lk-133d59f1-62ad-4916-9fea-162b34de40c2 | 4 | READINESS_NOT_VERIFIED, CONSTRUCTION_SCOPE_UNKNOWN, LIVE_CLAIMS_NOT_CHECKED |
| P0 | lk-1cb57e61-3553-4a69-8fea-31acb32f27f5 | 4 | READINESS_NOT_VERIFIED, CONSTRUCTION_SCOPE_UNKNOWN, LIVE_CLAIMS_NOT_CHECKED |
| P0 | lk-1de2e5d6-d16b-4247-a0f5-96386f64244c | 4 | READINESS_NOT_VERIFIED, CONSTRUCTION_SCOPE_UNKNOWN, LIVE_CLAIMS_NOT_CHECKED |
| P0 | lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd | 4 | READINESS_NOT_VERIFIED, CONSTRUCTION_SCOPE_UNKNOWN, LIVE_CLAIMS_NOT_CHECKED |

Full quotation/evidence validation was not run; readiness without that check is not a measured corpus readiness rate.

No live ledger snapshot supplied; IN_REVIEW cannot be inferred.

| Dimension | State | Count | Denominator |
|---|---|---:|---:|
| applicability | UNKNOWN | 8502 | 8502 |
| atomicity | UNKNOWN | 8502 | 8502 |
| contextCompleteness | UNKNOWN | 8502 | 8502 |
| correctness | UNVERIFIED | 8502 | 8502 |
| evidenceCompleteness | UNKNOWN | 8502 | 8502 |
| legalForce | UNKNOWN | 8502 | 8502 |
| logicalCompleteness | UNKNOWN | 8502 | 8502 |
| productRelevance/cleaning | UNKNOWN | 8502 | 8502 |
| productRelevance/construction | UNKNOWN | 8502 | 8502 |
| productRelevance/employment-agencies | UNKNOWN | 8502 | 8502 |
| productRelevance/logistics | UNKNOWN | 8502 | 8502 |
| productRelevance/maintenance | UNKNOWN | 8502 | 8502 |
| productRelevance/manufacturing | UNKNOWN | 8502 | 8502 |
| reviewStatus | BLOCKED | 4640 | 8502 |
| reviewStatus | FAILED | 1304 | 8502 |
| reviewStatus | PENDING | 1940 | 8502 |
| reviewStatus | STALE | 618 | 8502 |
| uniqueness | UNKNOWN | 8502 | 8502 |
