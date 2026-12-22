# LR7 acquisition checkpoint: EU construction and workplace safety — 19 December 2026

Pinned main 5903ab46e39c3525a36e51c2aeb2434a19d3eefb. Follow-up to #828; #821 has merged, #828 is still open and its two Dimona manifests are not duplicated. Source review only, no orchestrator.

## Reconciled operational backlog

[Main run 50491257605](https://github.com/wvsever/Flie/actions/runs/50491257605) / [artifact 17311530229](https://github.com/wvsever/Flie/actions/runs/50491257605/artifacts/17311530229): 148 planner rows, unchanged dispositions (42 candidate awaiting review, 33 manual review, 23 source not reviewed, 17 retry deferred, 16 manual failure review, 11 different archived manifestation review, 6 restricted/wait). Separate review queue: 37 awaiting independent review, 5 reviewed import pending validation, 2 archived alternatives. The decline from 39 awaiting review to 37 corresponds to the two EPB reviewed manifests; it does not represent archive admission. Two of the 37 remain covered by open #828. Do not equate this operational inventory with the original 1,575 audit candidates.

## New independent reviews

| CELEX | Original text | Coverage inspected |
|---|---|---|
| 32026R1310 | Assessment and verification systems | Articles 1–4, annexes I–III; all 246 numbered annex III rows |
| 32026R0331 | Reaction to fire | Articles 1–2 and annex |
| 32026R0557 | Fire resistance | Articles 1–2 and annex |
| 32019D0451 | Harmonised standards references | Articles 1–3, annexes I–II |
| 32026D0284 | Amendment to 2019/451 | Articles 1–2 and amendment annex |
| 32009L0104 | Work equipment use | Articles 1–15, annexes I–IV |
| 32016R0425 | Personal protective equipment | Articles 1–48, annexes I–X |

Four run-bound manifests cover seven unique CELEX originals, with 1,188,022 raw bytes total (sum of reviewed document lengths). Retained original ZIPs 16969603750, 16967931063, 16969746696 and 16969329629 have matching GitHub SHA-256 metadata, CRC and raw digest/length; report and queue identities agree. The inspected original Dutch text representations are not a current consolidation or an authentication of electronic OJ PDF equivalence. Technical standards themselves have not been acquired. No substantive images, active HTML elements or valid national-register/notice matches in approved candidates. Direct EUR-Lex page requests encountered access challenges; no bypass attempted. Source identity and completeness screening relied on the original retained Publications Office bytes and acquisition records.

Eight distinct historical affected proposition IDs are listed for CELEX 32026R1310, including three construction-finding leads; see the retained queue for exact IDs. These are not verified current dependency closures. The other six selected instruments have no matched historical proposition ID in that queue. They were selected for construction-product or occupational-safety relevance and shared evidence potential, not an invented P0/P1 ranking.

Hold CELEX 32023L1791 (energy efficiency: three embedded formula/image objects) and 32014L0068 (pressure equipment: nine embedded images) for graphical completeness/privacy verification. Their transport hashes matched, but no archive approval is recorded here. Preserve prior reviewed sources, archived alternative manifestations and existing backoff. Across this batch: seven source-review approvals, two explicit holds, zero new network acquisitions, zero archive admissions, zero new indexed sources, zero legal findings closed. No proposition edits, no claims, no Factory changes.

Full reviewed importer preflight and deterministic index regeneration require an actual checkout and retained original artifacts. Direct git access failed DNS in this session. The source-review manifests are not archive-import completion, and required CI must not be interpreted as legal validation. After both this PR and #828 merge, up to 9 of the current 37 pending review handoffs can move to reviewed-import validation if exact bindings still match. No inference of full 1,575-candidate reconciliation.
