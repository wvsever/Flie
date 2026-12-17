# LR7-B quality baseline

Commit: 29ef19a219b36e7d0295da97733a12b374e077b9 · as of 2026-12-17

Diagnostic only; unknown is not false or complete. No semantic conclusions from legacy decisions.

- propositions: 8502
- assessmentFiles: 258
- validAssessments: 258
- invalidAssessments: 0
- staleAssessments: 233
- currentlyValidAssessments: 25
- crossDateValidAssessments: 0
- publishedAdversarialAssessments: 0
- currentAdversarialAssessments: 0
- conflictingPropositions: 0
- rejected: 1187
- resultFiles: 2397
- invalidResultFiles: 0
- existingFactoryReadyWithProvidedChecks: 4548
- existingReadinessNotValidated: 0
- currentStructuredFindings: 28
- currentOpenMaterialFindings: 3
- publishedTemporalAttestations: 0
- structurallyValidTemporalAttestations: 0
- invalidTemporalAttestations: 0
- currentlyUsableTemporalAttestations: 0
- adversarialDiscoveryPopulation: 3600
- adversarialDiscoveryEligible: 0
- adversarialDiscoveryClaimConflicts: 0
- adversarialDiscoveryScopeUnknown: 3600
- adversarialDiscoveryReadinessUnverified: 0
- crossDateValidAdversarialAssessments: 0
- propositionsWithSourceBlockers: 25
- propositionsWithHistoricalSourceBlockerObservations: 165

Temporal attestations are diagnostic until fenced publication is implemented.

| Temporal attestation blocker | Count |
|---|---:|

| Assessment invalidation reason | Count |
|---|---:|
| DEPENDENCY_DIGEST_CHANGED_OR_MISSING | 1 |
| TEMPORAL_COVERAGE_UNKNOWN | 233 |
| TEMPORAL_VERIFICATION_UNKNOWN | 233 |

Historical source-blocker observations are leads for independent reassessment, not current blockers or remediation authorization.

| Historical source-blocker observation | Count |
|---|---:|
| LEGAL_FORCE_UNVERIFIED | 211 |
| SOURCE_IDENTITY_UNVERIFIED | 2427 |
| SOURCE_NOT_REVIEWED | 287 |
| UNKNOWN | 2138 |

| Current adversarial challenge outcome | Count |
|---|---:|

Adversarial discovery is a diagnostic triage list, not a blind challenge package or legal risk verdict.

| Priority | Proposition | Signals | Discovery blockers |
|---|---|---:|---|
| P0 | lk-09a5383a-cda6-4f87-96c4-98c2b6022850 | 5 | CONSTRUCTION_SCOPE_UNKNOWN, LIVE_CLAIMS_NOT_CHECKED |
| P0 | lk-0dd3bfbc-e2c5-4335-88f9-7a843cbdf592 | 5 | CONSTRUCTION_SCOPE_UNKNOWN, LIVE_CLAIMS_NOT_CHECKED |
| P0 | lk-15dbf51a-9b06-43b8-809e-5c39be5b0916 | 5 | CONSTRUCTION_SCOPE_UNKNOWN, LIVE_CLAIMS_NOT_CHECKED |
| P0 | lk-17591583-30b3-45b8-9824-bdbf0c74d172 | 5 | CONSTRUCTION_SCOPE_UNKNOWN, LIVE_CLAIMS_NOT_CHECKED |
| P0 | lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd | 5 | CONSTRUCTION_SCOPE_UNKNOWN, LIVE_CLAIMS_NOT_CHECKED |
| P0 | lk-28388bba-2953-4dc7-b656-8c16251850da | 5 | CONSTRUCTION_SCOPE_UNKNOWN, LIVE_CLAIMS_NOT_CHECKED |
| P0 | lk-2db04352-87d9-4450-ab73-014b4bb1a78b | 5 | CONSTRUCTION_SCOPE_UNKNOWN, LIVE_CLAIMS_NOT_CHECKED |
| P0 | lk-2e2aca63-c412-4f4c-877f-2a95b418d83a | 5 | CONSTRUCTION_SCOPE_UNKNOWN, LIVE_CLAIMS_NOT_CHECKED |
| P0 | lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9 | 5 | CONSTRUCTION_SCOPE_UNKNOWN, LIVE_CLAIMS_NOT_CHECKED |
| P0 | lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a | 5 | CONSTRUCTION_SCOPE_UNKNOWN, LIVE_CLAIMS_NOT_CHECKED |

No live ledger snapshot supplied; IN_REVIEW cannot be inferred.

| Dimension | State | Count | Denominator |
|---|---|---:|---:|
| applicability | PARTIAL | 25 | 8502 |
| applicability | UNKNOWN | 8477 | 8502 |
| atomicity | ATOMIC | 14 | 8502 |
| atomicity | COMPOUND | 11 | 8502 |
| atomicity | UNKNOWN | 8477 | 8502 |
| contextCompleteness | PARTIAL | 25 | 8502 |
| contextCompleteness | UNKNOWN | 8477 | 8502 |
| correctness | PARTIALLY_CORRECT | 3 | 8502 |
| correctness | UNVERIFIED | 8499 | 8502 |
| evidenceCompleteness | PARTIAL | 25 | 8502 |
| evidenceCompleteness | UNKNOWN | 8477 | 8502 |
| legalForce | UNKNOWN | 8502 | 8502 |
| logicalCompleteness | PARTIAL | 25 | 8502 |
| logicalCompleteness | UNKNOWN | 8477 | 8502 |
| productRelevance/cleaning | CONTEXTUAL | 5 | 8502 |
| productRelevance/cleaning | INDIRECT | 20 | 8502 |
| productRelevance/cleaning | UNKNOWN | 8477 | 8502 |
| productRelevance/construction | CONTEXTUAL | 5 | 8502 |
| productRelevance/construction | INDIRECT | 20 | 8502 |
| productRelevance/construction | UNKNOWN | 8477 | 8502 |
| productRelevance/employment-agencies | CONTEXTUAL | 25 | 8502 |
| productRelevance/employment-agencies | UNKNOWN | 8477 | 8502 |
| productRelevance/logistics | CONTEXTUAL | 21 | 8502 |
| productRelevance/logistics | INDIRECT | 4 | 8502 |
| productRelevance/logistics | UNKNOWN | 8477 | 8502 |
| productRelevance/maintenance | CONTEXTUAL | 5 | 8502 |
| productRelevance/maintenance | INDIRECT | 20 | 8502 |
| productRelevance/maintenance | UNKNOWN | 8477 | 8502 |
| productRelevance/manufacturing | CONDITIONAL | 24 | 8502 |
| productRelevance/manufacturing | CONTEXTUAL | 1 | 8502 |
| productRelevance/manufacturing | UNKNOWN | 8477 | 8502 |
| reviewStatus | BLOCKED | 87 | 8502 |
| reviewStatus | FAILED | 1304 | 8502 |
| reviewStatus | PASSED | 4548 | 8502 |
| reviewStatus | PENDING | 1945 | 8502 |
| reviewStatus | STALE | 618 | 8502 |
| uniqueness | UNKNOWN | 8502 | 8502 |
