# LR7-A — rejected inventory

See [assessment interface](lr7-assessment-contract.md) and [quality dimensions](quality-dimensions.md).

Run from a clean Git checkout: `python3 scripts/legal-factory.py rejection-inventory --output /tmp/flie-lr7-a`.

The command reads the entire proposition corpus, existing source registry, review results and regulatory register, reuses the canonical proposition digest and priority rules, and writes deterministic JSON and Markdown only to an external directory. Candidate reasons are mechanical suggestions; legal correctness, legal force, completeness and per-domain relevance stay unverified/unknown. Keyword matches are only leads. Historical result items and original review notes are preserved as observations, not new independent assessments. The existing factory gate is untouched. Source registry consistency does not verify quotation accuracy or legal evidence completeness. Invalid historical results and index discrepancies are explicit. The baseline commit and content digest identify the inputs.

The LR7 legal quality pipeline computes the inventory once for LR7-A, LR7-C and LR7-D; on main, on manual runs and when the factory's code changes it also runs the compatibility tests and the inventory a second time to check reproducibility. It and publishes both files as an artifact. No model calls, no credentials or repository writes. Actual execution results must be confirmed from the workflow before declaring LR7-A completed.

Baseline navigation/tree observation (not a digest execution): 6,761 propositions; 1,209 rejected (48 P0, 48 P1, 507 P2, 606 P3), 1,208 ACTIVE, 1 SUPERSEDED; 1,203 historical result files.

## First full-corpus execution (13 December 2026)

[Actions run 49103461744](https://github.com/wvsever/Flie/actions/runs/49103461744) · [inventory artifact](https://github.com/wvsever/Flie/actions/runs/49103461744/artifacts/16670964319). Checkout: `16201220cacb454321f5cf18860d20f8ba0dd781` (PR merge ref for baseline main `4ab1243bc2aa750021c348575c30a6b0573bd566`). All 6,761 proposition JSON records and 1,209 rejected IDs reconciled; no missing or extra navigation-index IDs. 1,208 schema 1.1.0 and one schema 1.2.0; 1,208 active and one superseded; no stale formal review digests; 1,203 valid historical result files, zero invalid; two rejected records linked to structured results. Regulatory register: 39 index rows and headings, no errors/warnings. No structural unresolved dependencies or source registry mismatches detected among rejected records; not a legal completeness claim. 83 tests passed and the two generated report sets compared equal; no tracked file changes. Initial classifier: UNKNOWN 1,099, OUTSIDE_PRODUCT_SCOPE 86, OUTDATED_LEGISLATION 21, MISSING_SOURCE 3, DUPLICATE 1, INCORRECT_TIMING 1 (non-exclusive). Independent assessments: zero. Artifact retention: 30 days.

Follow-up: sampled legacy decision notes and added explicit “of no use” and actor-only scope signals. These are candidates, not verified legal judgments. The first result is retained as historical execution evidence.

## Refined execution (13 December 2026)

[Actions run 49103607550](https://github.com/wvsever/Flie/actions/runs/49103607550) · [refined inventory artifact](https://github.com/wvsever/Flie/actions/runs/49103607550/artifacts/16670889204). Tested implementation `8e291108e1076e787d7cd9fad07d2163117c54e6`; checkout `0d2eb3362ede836b35177d9760de95fd5378b706` (merge ref against main `4ab1243bc2aa750021c348575c30a6b0573bd566`). All reconciliation counts unchanged: 6,761 total, 1,209 rejected, 96 P0/P1, 0 stale formal digests, 0 extra/missing index IDs, 1,203 valid historical results, 0 invalid, 0 register errors/warnings, 0 structurally detected unresolved dependencies or source registry mismatches among rejected records. 84 compatibility/factory tests passed; both report sets identical and tracked corpus unchanged.

| Candidate reason (non-exclusive) | Initial | Refined |
|---|---:|---:|
| OUTSIDE_PRODUCT_SCOPE | 86 | 1056 |
| OUTDATED_LEGISLATION | 21 | 26 |
| MISSING_SOURCE | 3 | 3 |
| DUPLICATE | 1 | 1 |
| INCORRECT_TIMING | 1 | 1 |
| UNKNOWN | 1099 | 146 |

Mechanically classifiable: 1,063/1,209 (87.9%). Independent assessments: zero. No legal truth, completeness, applicability or retrieval permission follows from these hints. LR7-C should independently triage the 96 P0/P1 rejected records first. The refined artifact includes both reports (ZIP SHA-256 `b8a1f6ca9f88b39321956c8fe48266ea74e506fad97bb2217c87d6ded87c16bb`, 30-day retention; rerun the documented command to reproduce the reports on the pinned checkout).
