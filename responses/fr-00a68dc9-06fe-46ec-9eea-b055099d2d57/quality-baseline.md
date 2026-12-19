# LR7-B quality baseline

Commit: 5903ab46e39c3525a36e51c2aeb2434a19d3eefb · as of 2026-12-19

Diagnostic only; unknown is not false or complete. No semantic conclusions from legacy decisions.

- propositions: 8502
- assessmentFiles: 1695
- validAssessments: 1695
- invalidAssessments: 0
- staleAssessments: 1682
- currentlyValidAssessments: 13
- crossDateValidAssessments: 0
- publishedAdversarialAssessments: 0
- currentAdversarialAssessments: 0
- conflictingPropositions: 0
- rejected: 1187
- resultFiles: 2517
- invalidResultFiles: 0
- existingFactoryReadyWithProvidedChecks: 4548
- existingReadinessNotValidated: 0
- currentStructuredFindings: 14
- currentOpenMaterialFindings: 14
- legacyAssessmentPropositions: 1322
- ambiguousLifecyclePropositions: 0
- assessmentValidationReused: 0
- assessmentValidationExecuted: 1695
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
- propositionsWithSourceBlockers: 13
- propositionsWithHistoricalSourceBlockerObservations: 1157
- persistentTemporalAssessments: 0
- persistentTemporalPropositions: 0
- temporalOnlyRecoveryPropositions: 1322
- temporalOnlyRecoveryAssessments: 1681

Temporal attestations are diagnostic until fenced publication is implemented.

| Temporal attestation blocker | Count |
|---|---:|

Temporal-only recovery is diagnostic discovery, not a claim or a validity extension.

| Priority | Distinct temporal-only recovery propositions |
|---|---:|
| P0 | 48 |
| P1 | 48 |
| P2 | 489 |
| P3 | 737 |
| UNKNOWN | 0 |

| Assessment invalidation reason | Count |
|---|---:|
| DEPENDENCY_DIGEST_CHANGED_OR_MISSING | 1 |
| TEMPORAL_COVERAGE_UNKNOWN | 1682 |
| TEMPORAL_VERIFICATION_UNKNOWN | 1682 |

Historical source-blocker observations are leads for independent reassessment, not current blockers or remediation authorization.

| Historical source-blocker observation | Count |
|---|---:|
| AMENDMENT_CHAIN_INCOMPLETE | 389 |
| IMPLEMENTING_INSTRUMENT_MISSING | 3 |
| LEGAL_FORCE_UNVERIFIED | 1312 |
| SOURCE_IDENTITY_UNVERIFIED | 15536 |
| SOURCE_NOT_REVIEWED | 2141 |
| UNKNOWN | 13151 |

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
| applicability | PARTIAL | 13 | 8502 |
| applicability | UNKNOWN | 8489 | 8502 |
| atomicity | ATOMIC | 11 | 8502 |
| atomicity | COMPOUND | 2 | 8502 |
| atomicity | UNKNOWN | 8489 | 8502 |
| contextCompleteness | PARTIAL | 13 | 8502 |
| contextCompleteness | UNKNOWN | 8489 | 8502 |
| correctness | PARTIALLY_CORRECT | 13 | 8502 |
| correctness | UNVERIFIED | 8489 | 8502 |
| evidenceCompleteness | PARTIAL | 13 | 8502 |
| evidenceCompleteness | UNKNOWN | 8489 | 8502 |
| legalForce | UNKNOWN | 8502 | 8502 |
| logicalCompleteness | PARTIAL | 13 | 8502 |
| logicalCompleteness | UNKNOWN | 8489 | 8502 |
| productRelevance/cleaning | CONDITIONAL | 10 | 8502 |
| productRelevance/cleaning | CONTEXTUAL | 1 | 8502 |
| productRelevance/cleaning | IRRELEVANT | 2 | 8502 |
| productRelevance/cleaning | UNKNOWN | 8489 | 8502 |
| productRelevance/construction | CONDITIONAL | 12 | 8502 |
| productRelevance/construction | CONTEXTUAL | 1 | 8502 |
| productRelevance/construction | UNKNOWN | 8489 | 8502 |
| productRelevance/employment-agencies | CONTEXTUAL | 11 | 8502 |
| productRelevance/employment-agencies | IRRELEVANT | 2 | 8502 |
| productRelevance/employment-agencies | UNKNOWN | 8489 | 8502 |
| productRelevance/logistics | CONDITIONAL | 11 | 8502 |
| productRelevance/logistics | CONTEXTUAL | 2 | 8502 |
| productRelevance/logistics | UNKNOWN | 8489 | 8502 |
| productRelevance/maintenance | CONDITIONAL | 12 | 8502 |
| productRelevance/maintenance | CONTEXTUAL | 1 | 8502 |
| productRelevance/maintenance | UNKNOWN | 8489 | 8502 |
| productRelevance/manufacturing | CONDITIONAL | 11 | 8502 |
| productRelevance/manufacturing | CONTEXTUAL | 2 | 8502 |
| productRelevance/manufacturing | UNKNOWN | 8489 | 8502 |
| reviewStatus | BLOCKED | 87 | 8502 |
| reviewStatus | FAILED | 1439 | 8502 |
| reviewStatus | PASSED | 4548 | 8502 |
| reviewStatus | PENDING | 1810 | 8502 |
| reviewStatus | STALE | 618 | 8502 |
| uniqueness | UNKNOWN | 8502 | 8502 |
