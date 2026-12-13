# LR7-A — rejected inventory

See [assessment interface](lr7-assessment-contract.md) and [quality dimensions](quality-dimensions.md).

Run from a clean Git checkout: `python3 scripts/legal-factory.py rejection-inventory --output /tmp/flie-lr7-a`.

The command reads the entire proposition corpus, existing source registry, review results and regulatory register, reuses the canonical proposition digest and priority rules, and writes deterministic JSON and Markdown only to an external directory. Candidate reasons are mechanical suggestions; legal correctness, legal force, completeness and per-domain relevance stay unverified/unknown. Keyword matches are only leads. Historical result items and original review notes are preserved as observations, not new independent assessments. The existing factory gate is untouched. Source registry consistency does not verify quotation accuracy or legal evidence completeness. Invalid historical results and index discrepancies are explicit. The baseline commit and content digest identify the inputs.

The LR7 workflow runs the compatibility tests and full inventory twice, checks reproducibility, and publishes both files as an artifact. No model calls, no credentials or repository writes. Actual execution results must be confirmed from the workflow before declaring LR7-A completed.

Baseline navigation/tree observation (not a digest execution): 6,761 propositions; 1,209 rejected (48 P0, 48 P1, 507 P2, 606 P3), 1,208 ACTIVE, 1 SUPERSEDED; 1,203 historical result files.

## First full-corpus execution (13 December 2026)

[Actions run 49103461744](https://github.com/wvsever/Flie/actions/runs/49103461744) · [inventory artifact](https://github.com/wvsever/Flie/actions/runs/49103461744/artifacts/16670964319). Checkout: `16201220cacb454321f5cf18860d20f8ba0dd781` (PR merge ref for baseline main `4ab1243bc2aa750021c348575c30a6b0573bd566`). All 6,761 proposition JSON records and 1,209 rejected IDs reconciled; no missing or extra navigation-index IDs. 1,208 schema 1.1.0 and one schema 1.2.0; 1,208 active and one superseded; no stale formal review digests; 1,203 valid historical result files, zero invalid; two rejected records linked to structured results. Regulatory register: 39 index rows and headings, no errors/warnings. No structural unresolved dependencies or source registry mismatches detected among rejected records; not a legal completeness claim. 83 tests passed and the two generated report sets compared equal; no tracked file changes. Initial classifier: UNKNOWN 1,099, OUTSIDE_PRODUCT_SCOPE 86, OUTDATED_LEGISLATION 21, MISSING_SOURCE 3, DUPLICATE 1, INCORRECT_TIMING 1 (non-exclusive). Independent assessments: zero. Artifact retention: 30 days.

Follow-up: sampled legacy decision notes and added explicit “of no use” and actor-only scope signals. These are candidates, not verified legal judgments. The refined classification counts require a new run; the first result is retained as historical execution evidence.
