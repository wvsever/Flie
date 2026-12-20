# Evidence binding root-cause audit — 19 December 2026

Diagnostic only. No claims, source acquisitions, assessments, dispositions or retrieval state are changed.

## Verified baseline

Main `b09741a4700ecb90e8c790e31e6d183a29b7c9b7`, [LR7 run 50498185411](https://github.com/wvsever/Flie/actions/runs/50498185411), evidence-validated lane: 8,502 propositions, 1,720 structurally valid assessments, 1,690 stale, 30 current, 1,325 blocked bound records. PR #825/#834 baseline: 1,682 stale and 1,325 blocked records; delta +8 stale, zero bound-record delta. 1,689 assessments on 1,322 owner propositions are temporal-only recovery candidates; one assessment additionally reports dependency digest drift or absence.

All 1,690 stale assessments report both TEMPORAL_COVERAGE_UNKNOWN and TEMPORAL_VERIFICATION_UNKNOWN. All 1,325 distinct blocked bound records report applicationFromOrEntryIntoForce, applicationUntil, repeal and verifiedOn gaps. No source/passage/policy drift appears in the assessment invalidation reason histogram. This is not a finding of complete source coverage. Historical review leads on 1,157 propositions include 397 amendment-chain observations, 3 implementing-instrument observations, 1,320 legal-force observations, 15,616 identity-unverified observations, 2,157 unread-source observations, and 13,207 unknown observations. These overlap and are not counts of missing instruments.

## Root causes and repair routing

- quality.temporal_validity requires explicit dates, end/repeal coverage and verifiedOn for cross-date reuse. Absence of coverage is not a cache defect, proof of missing archive or proof of a migration defect.
- quality.exact_temporal_evidence and quality.index_passages require source, digest, indexed passage, version, authority and verified status. A failed binding is a lead for equivalence verification, not authority to replace evidence.
- quality.dependencies and quality.validate_assessment bind transitive dependencies and independent review snapshots. Changed/missing dependencies require review of scope and digest equivalence.
- source_blockers.project differentiates source archive/index state and review-reported findings; its historical projection deliberately does not convert stale review leads into current blockers. source_recheck.validate_links retains independent review provenance.
- Legacy records without temporal coverage are not automatically migration defects. No migration defect is established by this baseline; investigate original schema and source provenance before attributing one.

## Reproduce

From the exact checkout, using the existing evidence-validated LR7 projection, run:

```sh
PYTHONPATH=scripts python3 -m legalfactory.binding_audit \
  --projection "$RUNNER_TEMP/lr7-d-quality/quality-projection.json" \
  --output "$RUNNER_TEMP/lr7-evidence-binding-audit"
```

The audit checks commit, corpus, source-registry and linked result digests, emits distinct assessment/owner/bound counts, keeps causal validator reasons separate from snapshot observations and historical review leads, and groups overlapping candidate packages by exact source ID/digest/version. Unattributed records remain separate. P0/P1 owners take precedence, followed by affected assessment and bound-record counts. Technical candidates require independent equivalence verification; temporal, dependency, policy and other uncertain cases require independent evidence or legal review. No package is an authorization or verified restoration. Categories and packages overlap. Invalid assessment files are excluded from assessment-level attribution and counted separately. Current corpus observations may reveal additional gaps that did not cause assessment staleness. Source index metadata is not a substitute for reading authoritative legislation.

Complementary open PRs at the inspected snapshot: #834 impact ranking, #840 regression diagnosis, #833 fenced temporal attestations, #841 immutable restoration projection. This audit neither implements restoration nor duplicates transitive impact estimates. Hosted LR7 CI must verify the new tests and publish the exact-head JSON artifact; the baseline above is historical, not a result of the new code.
