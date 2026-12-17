# LR7-B quality baseline

Commit: 89e6ed2efff069487b2dde6c1d712e2959e5ec32 · as of 2026-12-17

Diagnostic only; unknown is not false or complete. No semantic conclusions from legacy decisions.

- propositions: 8502
- assessmentFiles: 1282
- validAssessments: 1282
- invalidAssessments: 0
- staleAssessments: 233
- currentlyValidAssessments: 1049
- crossDateValidAssessments: 0
- publishedAdversarialAssessments: 0
- currentAdversarialAssessments: 0
- conflictingPropositions: 26
- rejected: 1187
- resultFiles: 2476
- invalidResultFiles: 0
- existingFactoryReadyWithProvidedChecks: 4548
- existingReadinessNotValidated: 0
- currentStructuredFindings: 1442
- currentOpenMaterialFindings: 762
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
- propositionsWithSourceBlockers: 921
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
| applicability | NOT_APPLICABLE | 17 | 8502 |
| applicability | PARTIAL | 621 | 8502 |
| applicability | UNKNOWN | 7777 | 8502 |
| applicability | VERIFIED | 87 | 8502 |
| atomicity | ATOMIC | 648 | 8502 |
| atomicity | COMPOUND | 347 | 8502 |
| atomicity | UNKNOWN | 7507 | 8502 |
| contextCompleteness | COMPLETE | 117 | 8502 |
| contextCompleteness | PARTIAL | 880 | 8502 |
| contextCompleteness | UNKNOWN | 7505 | 8502 |
| correctness | CORRECT | 157 | 8502 |
| correctness | PARTIALLY_CORRECT | 260 | 8502 |
| correctness | UNVERIFIED | 8085 | 8502 |
| evidenceCompleteness | COMPLETE | 147 | 8502 |
| evidenceCompleteness | PARTIAL | 850 | 8502 |
| evidenceCompleteness | UNKNOWN | 7505 | 8502 |
| legalForce | EXPIRED | 4 | 8502 |
| legalForce | FUTURE | 98 | 8502 |
| legalForce | IN_FORCE | 137 | 8502 |
| legalForce | UNKNOWN | 8263 | 8502 |
| logicalCompleteness | AMBIGUOUS | 3 | 8502 |
| logicalCompleteness | COMPLETE | 138 | 8502 |
| logicalCompleteness | PARTIAL | 804 | 8502 |
| logicalCompleteness | UNKNOWN | 7557 | 8502 |
| productRelevance/cleaning | CONDITIONAL | 89 | 8502 |
| productRelevance/cleaning | CONTEXTUAL | 470 | 8502 |
| productRelevance/cleaning | INDIRECT | 205 | 8502 |
| productRelevance/cleaning | IRRELEVANT | 16 | 8502 |
| productRelevance/cleaning | UNKNOWN | 7722 | 8502 |
| productRelevance/construction | CONDITIONAL | 277 | 8502 |
| productRelevance/construction | CONTEXTUAL | 462 | 8502 |
| productRelevance/construction | DIRECT | 3 | 8502 |
| productRelevance/construction | INDIRECT | 249 | 8502 |
| productRelevance/construction | IRRELEVANT | 6 | 8502 |
| productRelevance/construction | UNKNOWN | 7505 | 8502 |
| productRelevance/employment-agencies | CONDITIONAL | 15 | 8502 |
| productRelevance/employment-agencies | CONTEXTUAL | 585 | 8502 |
| productRelevance/employment-agencies | DIRECT | 2 | 8502 |
| productRelevance/employment-agencies | INDIRECT | 17 | 8502 |
| productRelevance/employment-agencies | IRRELEVANT | 12 | 8502 |
| productRelevance/employment-agencies | UNKNOWN | 7871 | 8502 |
| productRelevance/logistics | CONDITIONAL | 82 | 8502 |
| productRelevance/logistics | CONTEXTUAL | 624 | 8502 |
| productRelevance/logistics | INDIRECT | 175 | 8502 |
| productRelevance/logistics | IRRELEVANT | 17 | 8502 |
| productRelevance/logistics | UNKNOWN | 7604 | 8502 |
| productRelevance/maintenance | CONDITIONAL | 262 | 8502 |
| productRelevance/maintenance | CONTEXTUAL | 404 | 8502 |
| productRelevance/maintenance | INDIRECT | 232 | 8502 |
| productRelevance/maintenance | IRRELEVANT | 14 | 8502 |
| productRelevance/maintenance | UNKNOWN | 7590 | 8502 |
| productRelevance/manufacturing | CONDITIONAL | 656 | 8502 |
| productRelevance/manufacturing | CONTEXTUAL | 241 | 8502 |
| productRelevance/manufacturing | INDIRECT | 53 | 8502 |
| productRelevance/manufacturing | IRRELEVANT | 12 | 8502 |
| productRelevance/manufacturing | UNKNOWN | 7540 | 8502 |
| reviewStatus | BLOCKED | 87 | 8502 |
| reviewStatus | FAILED | 1374 | 8502 |
| reviewStatus | PASSED | 4548 | 8502 |
| reviewStatus | PENDING | 1875 | 8502 |
| reviewStatus | STALE | 618 | 8502 |
| uniqueness | UNKNOWN | 8502 | 8502 |
