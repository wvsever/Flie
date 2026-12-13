# LR7-A — rejected inventory

See [assessment interface](lr7-assessment-contract.md) and [quality dimensions](quality-dimensions.md).

Run from a clean Git checkout: `python3 scripts/legal-factory.py rejection-inventory --output /tmp/flie-lr7-a`.

The command reads the entire proposition corpus, existing source registry, review results and regulatory register, reuses the canonical proposition digest and priority rules, and writes deterministic JSON and Markdown only to an external directory. Candidate reasons are mechanical suggestions; legal correctness, legal force, completeness and per-domain relevance stay unverified/unknown. Keyword matches are only leads. Historical result items and original review notes are preserved as observations, not new independent assessments. The existing factory gate is untouched. Source registry consistency does not verify quotation accuracy or legal evidence completeness. Invalid historical results and index discrepancies are explicit. The baseline commit and content digest identify the inputs.

The LR7 workflow runs the compatibility tests and full inventory twice, checks reproducibility, and publishes both files as an artifact. No model calls, no credentials or repository writes. Actual execution results must be confirmed from the workflow before declaring LR7-A completed.

Baseline navigation/tree observation (not a digest execution): 6,761 propositions; 1,209 rejected (48 P0, 48 P1, 507 P2, 606 P3), 1,208 ACTIVE, 1 SUPERSEDED; 1,203 historical result files.
