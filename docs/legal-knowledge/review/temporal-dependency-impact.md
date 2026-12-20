# Temporal dependency impact analysis

The read-only LR7 diagnostic consumes the evidence-validated quality projection at the same checkout and never updates propositions, assessments, claims, temporal attestations, findings or retrieval. PR #825's successful LR7 run [50489560217](https://github.com/wvsever/Flie/actions/runs/50489560217) reported 1,325 distinct blocked bound records, 1,682 stale assessments and 3 current assessments. Its four common missing fields were applicationFromOrEntryIntoForce, applicationUntil, repeal and verifiedOn. These are historical comparison counts, not a new restoration measurement.

Run from the repository root:

```sh
PYTHONPATH=scripts python3 -m legalfactory.temporal_impact --projection /tmp/lr7-d-quality/quality-projection.json --output /tmp/temporal-impact
python3 scripts/test-legal-lr7-temporal-impact.py
```

The existing LR7 pipeline runs the diagnostic after evidence validation and uploads its JSON and Markdown. Comprehensive runs compare identical repeated outputs. Missing #825 attribution is explicitly unavailable rather than a zero-blocker or valid assessment. No new legal validation engine is introduced.

- SELF is the assessed record, DIRECT is a single forward or conservative incoming dependency edge, TRANSITIVE is a shortest path of at least two such edges within the assessment's exact bound records, and BOUND_ONLY means result-specific or otherwise nonreachable binding. Diamonds and cycles are deduplicated.
- A candidate requires matching record digests, source digests, full attribution and no non-temporal reasons. Every attributed record is an outstanding conjunctive task; each task retains exact record digest, reasons and fields. A sole-blocker count is a conditional review opportunity, never a promise that updating that record alone preserves assessment digests or clears semantic findings.
- Identical blocker sets are grouped without dropping any assessment. Minimal alternatives per proposition are an inclusion-minimal antichain for *at least one* assessment opportunity; supersets and different review scopes remain in the full report. These are minimal with respect to recorded blockers only, not a minimum legal source universe or an optimal acquisition plan.
- Shared evidence leads are grouped by exact source ID/digest, with version and passage identity and explicit field references distinguished from contextual leads. They are not confirmed missing instruments or proof of applicability; unknown temporal fields may require entirely different legislation. Source groups overlap.
- Rank original pinned P0/P1 owners first, then unique sole-blocker owners, unique affected owners and assessments, with deterministic identity tie-breaks. Priority comes from the pinned LR7-C cohort, not mutable current priority. Existing valid assessments are counted separately from potential restoration. Newly verified restoration remains null without exact comparable longitudinal evidence. No claim is made about undiscovered dependencies or active claim eligibility.


The CLI also recomputes the proposition digests and source registry digest from the checkout, rejecting a mismatched projection even if HEAD has not changed. Each assessment with unavailable blocker attribution remains visible in the diagnostic; the complete-population potential is null until attribution coverage is complete. Observed counts may still be useful as lower bounds, never a proof of zero impact.
