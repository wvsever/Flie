# LR7-B quality baseline

Commit: c6bf6606b89c7f83cd38dcc5b5be144da33ceb73 · as of 2026-12-19

Diagnostic only; unknown is not false or complete. No semantic conclusions from legacy decisions.

- propositions: 8502
- assessmentFiles: 1751
- validAssessments: 1751
- invalidAssessments: 0
- staleAssessments: 1704
- currentlyValidAssessments: 47
- crossDateValidAssessments: 0
- publishedAdversarialAssessments: 0
- currentAdversarialAssessments: 0
- conflictingPropositions: 0
- rejected: 1187
- resultFiles: 2536
- invalidResultFiles: 0
- existingFactoryReadyWithProvidedChecks: 4544
- existingReadinessNotValidated: 0
- currentStructuredFindings: 72
- currentOpenMaterialFindings: 32
- legacyAssessmentPropositions: 1322
- ambiguousLifecyclePropositions: 0
- assessmentValidationReused: 47
- assessmentValidationExecuted: 1704
- assessmentValidationKeyAttempts: 47
- assessmentValidationKeySkipped: 1704
- temporalBlockedBoundRecords: 1325
- publishedTemporalAttestations: 0
- structurallyValidTemporalAttestations: 0
- invalidTemporalAttestations: 0
- currentlyUsableTemporalAttestations: 0
- restoredTemporalAssessments: 0
- restoredTemporalPropositions: 0
- adversarialDiscoveryPopulation: 3596
- adversarialDiscoveryEligible: 0
- adversarialDiscoveryClaimConflicts: 0
- adversarialDiscoveryScopeUnknown: 3596
- adversarialDiscoveryReadinessUnverified: 0
- crossDateValidAdversarialAssessments: 0
- propositionsWithSourceBlockers: 46
- propositionsWithHistoricalSourceBlockerObservations: 1157
- persistentTemporalAssessments: 0
- persistentTemporalPropositions: 0
- temporalOnlyRecoveryPropositions: 1322
- temporalOnlyRecoveryAssessments: 1703
- assessmentHistoryCandidatePropositions: 1486
- publishedReconciliationRecords: 12
- invalidReconciliationRecords: 0
- authenticatedCurrentReconciliationRecords: 12
- justifiedHistoryDifferences: 2
- verifiedHistoryReconciliations: 0
- unresolvedHistoryReconciliations: 10
- disputedHistoryReconciliations: 0
- currentSamePhaseDisagreementTargets: 269
- remainingUnreconciledSamePhaseTargets: 267

## Explicit review lifecycle (not legal acceptance)

| Stage | Historical propositions | Current propositions | Fully accounted current dimensions |
|---|---:|---:|---:|
| CLASSIFICATION | 0 | 0 | 0 |
| INDEPENDENT_ACCEPTANCE | 0 | 0 | 0 |
| REASSESSMENT | 34 | 34 | 27 |

Propositions with untagged historical assessments: 1322.
Propositions with conflicting stage tags: 0.
Explicit UNKNOWN values count as accounted, not as qualified or legally verified.

Temporal restoration requires verified fenced publication provenance and complete evidence; offline projections remain fail-closed.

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
| TEMPORAL_COVERAGE_UNKNOWN | 1704 |
| TEMPORAL_VERIFICATION_UNKNOWN | 1704 |

| Temporal blocker field | Distinct bound records |
|---|---:|
| applicationFromOrEntryIntoForce | 1325 |
| applicationUntil | 1325 |
| repeal | 1325 |
| verifiedOn | 1325 |

Historical source-blocker observations are leads for independent reassessment, not current blockers or remediation authorization.

| Historical source-blocker observation | Count |
|---|---:|
| AMENDMENT_CHAIN_INCOMPLETE | 397 |
| IMPLEMENTING_INSTRUMENT_MISSING | 3 |
| LEGAL_FORCE_UNVERIFIED | 1324 |
| SOURCE_IDENTITY_UNVERIFIED | 15648 |
| SOURCE_NOT_REVIEWED | 2165 |
| UNKNOWN | 13231 |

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
| applicability | NOT_APPLICABLE | 1 | 8502 |
| applicability | PARTIAL | 39 | 8502 |
| applicability | UNKNOWN | 8462 | 8502 |
| atomicity | ATOMIC | 37 | 8502 |
| atomicity | COMPOUND | 8 | 8502 |
| atomicity | UNKNOWN | 8457 | 8502 |
| contextCompleteness | PARTIAL | 46 | 8502 |
| contextCompleteness | UNKNOWN | 8456 | 8502 |
| correctness | PARTIALLY_CORRECT | 27 | 8502 |
| correctness | UNVERIFIED | 8475 | 8502 |
| evidenceCompleteness | PARTIAL | 46 | 8502 |
| evidenceCompleteness | UNKNOWN | 8456 | 8502 |
| legalForce | IN_FORCE | 10 | 8502 |
| legalForce | UNKNOWN | 8492 | 8502 |
| logicalCompleteness | COMPLETE | 11 | 8502 |
| logicalCompleteness | PARTIAL | 30 | 8502 |
| logicalCompleteness | UNKNOWN | 8461 | 8502 |
| productRelevance/cleaning | CONDITIONAL | 22 | 8502 |
| productRelevance/cleaning | CONTEXTUAL | 12 | 8502 |
| productRelevance/cleaning | INDIRECT | 4 | 8502 |
| productRelevance/cleaning | IRRELEVANT | 2 | 8502 |
| productRelevance/cleaning | UNKNOWN | 8462 | 8502 |
| productRelevance/construction | CONDITIONAL | 24 | 8502 |
| productRelevance/construction | CONTEXTUAL | 12 | 8502 |
| productRelevance/construction | INDIRECT | 9 | 8502 |
| productRelevance/construction | UNKNOWN | 8457 | 8502 |
| productRelevance/employment-agencies | CONTEXTUAL | 38 | 8502 |
| productRelevance/employment-agencies | IRRELEVANT | 2 | 8502 |
| productRelevance/employment-agencies | UNKNOWN | 8462 | 8502 |
| productRelevance/logistics | CONDITIONAL | 12 | 8502 |
| productRelevance/logistics | CONTEXTUAL | 13 | 8502 |
| productRelevance/logistics | INDIRECT | 15 | 8502 |
| productRelevance/logistics | UNKNOWN | 8462 | 8502 |
| productRelevance/maintenance | CONDITIONAL | 27 | 8502 |
| productRelevance/maintenance | CONTEXTUAL | 9 | 8502 |
| productRelevance/maintenance | INDIRECT | 4 | 8502 |
| productRelevance/maintenance | UNKNOWN | 8462 | 8502 |
| productRelevance/manufacturing | CONDITIONAL | 32 | 8502 |
| productRelevance/manufacturing | CONTEXTUAL | 8 | 8502 |
| productRelevance/manufacturing | UNKNOWN | 8462 | 8502 |
| reviewStatus | BLOCKED | 89 | 8502 |
| reviewStatus | FAILED | 1441 | 8502 |
| reviewStatus | PASSED | 4544 | 8502 |
| reviewStatus | PENDING | 1810 | 8502 |
| reviewStatus | STALE | 618 | 8502 |
| uniqueness | UNKNOWN | 8502 | 8502 |
