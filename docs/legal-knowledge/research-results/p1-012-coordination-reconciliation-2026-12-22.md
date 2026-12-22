# P1-012 historical coordination reconciliation — 22 December 2026

[Assignment](../research/legal-research-p1-012.md) · [Original research](p1-012-energy-batch.md) · [EPB stabilization](p1-012-epb-stabilization-20261212.md) · [Issue #169](https://github.com/wvsever/Flie/issues/169)

## Disposition: partial

The original batch `rb-e1ae4ffb4a5608cb5e090765` assigned ten packages from `flemish-energy-decree-2010`, archive SHA-256 `64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a`. Its 200 passages and 776 heuristic candidate signals were screened in merged PR [#171](https://github.com/wvsever/Flie/pull/171). The original report records 90 proposed propositions, not 90 independently approved claims. The later EPB report documents corrections, not independent final approval. Preserve both reports and all original review history.

The original package inventory (20 assigned passages each) remains:

- `rq-4515f073e8cdbe278a85a557b863327e`
- `rq-e550255d817ab7d85aed4768928a006d`
- `rq-b50c79009c8fa5f6e75304b48911a93f`
- `rq-9fd9fd4ab0025951dab341c79876b264`
- `rq-d23594a43b6cf22d1c8b3fcbeba18888`
- `rq-ae3ada6a86d45e5acd21b7d76c02f540`
- `rq-d277f901f4265ff20d76eac3d5b22bcb`
- `rq-17aeee5c16a54239334459872b1eb563`
- `rq-09d7355a6c0bbdeb7e204e5563606247`
- `rq-db67305f748c8c545766c458959f0126`

## Authenticated Factory snapshot

The canonical [packages.find response](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-b9c461a2-731d-4c75-9e31-2d802b8a0016.json) returned OK in [run 51033756086](https://github.com/wvsever/Flie/actions/runs/51033756086), executor commit `18c7bd4ebb63063b5308df53d258c041892800ff`. It reports 128 matching propositions: 108 active Factory-ready, 14 SPLIT historical parents, and six distinct queued members. Of 122 nonqueued matches, none is formally REJECTED or carries a MAJOR/CRITICAL open finding. This is not a full legal-quality report. Package-level findings may concern members outside this batch.

The six matching queued members are:

- P2 package `lp-5b18ed6ad41866850394ec51`: `lk-e8d354b7-09b3-4f8e-b5a1-726e3c9df04a`.
- P2 package `lp-c3748f5b793ef44436e600b0`: `lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b`, `lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174`, `lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7`, `lk-fd82c7a6-9b32-4e6a-a19c-df7258a0b461`, and `lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692`.

The [claims.status response](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-b9c461a2-731d-4c75-9e31-2d802b8a0021.json) returned no live claims at that earlier execution; this is not a reservation or a guarantee of current eligibility. Re-discover the current package and obtain the appropriate exclusive review or remediation claim before any substantive work. Some queue packages also match other historical batches (including P1-014); do not duplicate them. The 14 split parents must be preserved and traced to their successors, not re-extracted.

The comparison from the executor commit to the preparation baseline `ada6b3aedaac72305e06c36d95709a554230a92b` was ahead by nine commits, with three changed files and no proposition, assignment, or research-result changes. This does not certify unchanged operational claims or review policy.

The exclusive issue claim for this documentation change is [fence 1](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-b9c461a2-731d-4c75-9e31-2d802b8a0022.json).

## Acceptance and remaining work

- Original assignment and initial delivery: reconstructed and verified against the committed assignment and reports; no need to repeat initial extraction.
- Original research deliverables: partial; the historical 110 passages with no newly authored proposition are not established current coverage gaps. Passage citations and heuristic signals are not semantic coverage metrics.
- Current quality and lifecycle: read-only Factory reconciliation completed for the pinned snapshot; queued existing propositions remain subject to ordinary independent review and any subsequent finding-bound remediation. Do not review split parents as active claims.
- Coverage disposition: outstanding. The original report explicitly leaves cross-batch semantic deduplication, remaining signals, version and annex verification open. The EPB report identifies further Article 9.1.12/2 and Annex VI context, Article 9.1.11 table/formula and version verification, and implementing-instrument dependencies. Resolve the specific material gaps only after current context and existing propositions have been compared. A historical omission is not proof of a new proposition requirement.
- Completion: not established. Do not administratively close #169 on the basis of screening, merge, or Factory-ready counts alone. No new legal proposition, approval, attestation, source revision, or claim on legal review work was created by this report.

This is a partial coordination deliverable, not legal advice, legal acceptance, a completeness certification, or an executable compliance rule. Hosted checks govern integration; this document does not claim CI success.
