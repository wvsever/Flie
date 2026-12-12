# Second spot-check of already-passed LR5 packages — 11 December 2026

[Back to review index](README.md) · [First spot-check](passed-spot-check-2026-12-11.md) · [Reviewer brief](briefs/reviewer.md) · [Improver brief](briefs/improver.md)

Status: done. Fifteen more packages whose records had all passed their LR5 gate got an extra round of two blind Opus reviews, to measure how often a factory-ready record is still wrong. All results are ordinary FINAL_REVIEW, IMPROVEMENT and FINAL_REVIEW files in [results/](results/), and every run is in [runs/lr5-spot-check-2-2026-12-11.jsonl](runs/lr5-spot-check-2-2026-12-11.jsonl). Base commit `f580540e`.

## Result

**3 of 184 already-passed records (1.6%, 95% range 0.6% to 4.7%) had a MAJOR defect**, in 3 of the 15 packages. Each was raised by only one of the two reviewers. The improvers confirmed all three, and after correction two blind Opus re-reviews (three for two of the records) passed them with no new MAJOR. All 184 records are factory-ready again.

**Combined with the first spot-check: 7 of 249 records (2.8%, 95% range 1.4% to 5.7%).** All seven are P0: 7 of 186 P0 records (3.8%, 1.8% to 7.6%) against 0 of 63 P1 records (0% to 5.7%). The ranges are Wilson intervals on records; records in one package share sources, so the real uncertainty is somewhat wider.

This is a lower bound. Across both rounds no MAJOR was raised by both reviewers (0 of 6 reviewer-found defects), and one more was found only because it shared a defect. If each reviewer caught a given defect with probability p, the chance that none of six would be caught by both is about 9% at p = 0.5 and 31% at p = 0.3. So one reviewer's recall on these residual defects is probably below one half, two reviewers catch perhaps 50% to 75% of them, and the true rate among passed P0 records is likely between 4% and 8%.

## Sample

Packages were drawn from the same population as the first spot-check (166 packages with at least 8 active records, two initial reviews and every active record factory-ready; 1,902 records), in the same random order (SHA-256 of `spotcheck-2026-12-11:<packageId>`), skipping the five already checked. They were stratified by the package's main register in proportion to its share of records: the first 7 PC 124 packages, 2 withholding, 2 invoicing and tax, 1 safety, 1 attendance and 2 from the smaller registers. Each was reviewed as a new package (`--scope spotcheck2-2026-12-11:<original>`) with the standard bundle and the orchestrator's checks.

| Original package | Records | Area | Spot-check package | Reviewer A | Reviewer B |
|---|---:|---|---|---|---|
| lp-bb6ab38508fe5d5e756a4525 | 10 | P0, PC 124 | lp-9e9c35faf95de176d74ace82 | PASS | PASS |
| lp-3f3ed7dbdf28701e7cb7a7fa | 10 | P0, PC 124 | lp-c365c3fab740c4b0796ae69d | PASS | PASS |
| lp-6dee404bf442cde1e79b7d7d | 10 | P0, PC 124 (Labour Act) | lp-dfb5ce5838e4e24efc6e7382 | PASS | PASS |
| lp-a0f301bfb1ffeb78e8b001dd | 14 | P0, PC 124 (working time) | lp-eaf6b909aa012c1bace10783 | PASS | PASS |
| lp-7045fc4a239ad46f81b4370a | 15 | P0, PC 124 (pay) | lp-dd83ad549c0128437080bd4b | 1 MAJOR | PASS |
| lp-2547a68768be4ff5b725b84c | 10 | P0, PC 124 (Social Penal Code) | lp-14dbeb2b06e92e5203992f0b | PASS | 1 MAJOR |
| lp-2ea2b644125595740419031d | 11 | P0, PC 124 (wage protection) | lp-6053aa8b4b2f1c53e001c756 | PASS | PASS |
| lp-a20426bbf371a61103b148cf | 14 | P0, withholding | lp-7422a6b60f9e0e6dfe09c24a | PASS (MINOR on the same point) | 1 MAJOR |
| lp-12560a5472e2b9c7b5aad253 | 11 | P0, withholding | lp-aef28cdbb564cd0b151509c9 | PASS | PASS |
| lp-cba4f1762d082b9bb3106c40 | 10 | P0, attendance | lp-f1aadd10056da843e71e5c9d | PASS | PASS |
| lp-d1079858b2c94c6f095a037a | 9 | P0, safety | lp-63efeb21ab80578058c9391e | PASS | PASS |
| lp-4d394c3ca2ba272038445398 | 10 | P0, medical surveillance | lp-31843c80896b3eca902a4f68 | PASS | PASS |
| lp-a0121c220448e197599cd33d | 10 | P0, privacy | lp-d97825ac339ce62869c5c704 | PASS | PASS |
| lp-cef6440b6a7122e9b6fc4e25 | 20 | P1, invoicing and tax | lp-d80b8731159b31b8c9034de7 | PASS | PASS |
| lp-a589fe7eea0fc9da26fe00d2 | 20 | P1, invoicing and tax | lp-74eaee39be98c4f4cb1508f1 | PASS | PASS |

The reviewer prompt asked explicitly for the instrument's scope article, definitions, exclusions and derogations, because the first spot-check had found that gap. This may have raised recall a little compared with the first round.

## Defects found

| Record | Code | Defect | Fix |
|---|---|---|---|
| lk-9cf39851 (PC 124 minimum wages page) | AUTHORITY | Stated from the FPS Employment page that only minimum wages are indexed; art. 6 of the binding wage-scale agreement of 12 June 2014 requires the quarterly index adjustments to be added to wages paid above the minimum | Condition rewritten on arts. 5 and 6; the page's sentence kept as guidance the binding text contradicts |
| lk-f9f373e8 (Social Penal Code art. 201 § 2, work rules) | CURRENCY | Treated item 12° as an exception not in force; the 2018 Act replaces an existing item 12°, so the earlier wording stays punishable until the replacement takes effect | Moved from exceptions to a condition; earlier wording marked as not read |
| lk-44b538b8 (Programme Act 2023 art. 78, registration of working partners and helpers) | SCOPE | Actor and title covered every company and self-employed person; arts. 23bis/1 and 23bis/2 of royal decree no. 38 limit the duty to art. 30bis § 1, 1°, a) works and send the data to the KBO | Scope, KBO and definitions added, with DEPENDS_ON edges to lk-eaed5143 and lk-e56a6027 |

The improvers worked in separate git worktrees. Re-review: package lp-fc93adc34126771847ba8f2a (two Opus sessions, all PASS, no findings) and, because one of them did not attest blindness, lp-8eacde0108a80283f854fcc4 for the two P0 records (one more blind Opus session, PASS with one MINOR on lk-f9f373e8).

## Pattern

Six of the seven defects over both rounds share one cause: **the record rests on one provision and misses another provision of the same or a directly linked instrument** that changes the rule: the art. 1 exclusions of the PC 124 stamps agreement (four records), the scope articles 23bis/1 and 23bis/2 that art. 78 refers to, and art. 6 of the agreement whose minimum wages the record describes. In lk-9cf39851 that is combined with guidance stated as law. The seventh (lk-5e43ecbb, first round) was an atomicity defect. The new CURRENCY case (lk-f9f373e8) also misread a consolidated text that prints future wording inline.

All seven are P0, and five of seven are PC 124 or withholding records, which cite long sector agreements and royal decrees. No P1 invoicing, tax or public-procurement record had a MAJOR (0 of 63).

## PC 124 stamps exclusion outside the sample

A targeted Opus check read art. 1 of agreement 117345 and its 2019 amendment 151099 and compared 20 other active records that depend on who the stamps scheme covers (18 found by source and keyword, 2 more by search). None had a MAJOR. Twelve had a MINOR omission (mostly that the comparable-scheme exemption is for employers established in another EU Member State, subject to the collection body's assessment and the Inspection's reservation; one student-contract mention), and eight were not affected. The MINORs are logged here, not chased:

lk-946a6365, lk-a7b1bf29, lk-1de2e5d6, lk-5a1c27b8 (EU-only exemption conditions); lk-f1cb7ff9, lk-75e58ef1, lk-08fab884 (foreign-employer bad-weather exclusion not in the rule); lk-5d027672 (the duty binds the foreign employer, not the workers); lk-9dfdd19f (remaining duty is the full guaranteed day wage); lk-d1b06c8e (an exempt EU employer gets no fidelity stamp document); lk-43ec42ea (a foreign temporary work agency is a foreign employer); lk-065ddfdb (student contracts).

## What this means for the backlog

Residual MAJORs among passed records are about 3% measured and likely 4% to 8% for P0, almost all of the "other provision of the same instrument" kind. That is the context the full-context bundle (`scripts/legal-context.py`, ADR 0059) gathers mechanically and the standard review bundle does not show. Recommendations:

1. Give reviewers of the still unreviewed backlog the full-context bundle for each record's cited passages, so the gate reads the scope, definition and derogation articles of the same instrument, not only the cited passage and its neighbours.
2. For the 1,241 factory-ready P0 records (at this commit), a re-review with that bundle would find an estimated 50 to 100 MAJORs. Start with PC 124 and withholding records, where all seven defects so far were found. Passed P1 records can wait until the P0 result is known.

## Cost

36 Opus runs, 6,939,449 tokens: 30 spot-check reviews (6,143,648), 3 improvements (376,645) and 2 re-review rounds of 3 sessions (419,156). The stamps exclusion check took one further Opus run of 152,385 tokens that is not a package run and is not in the run log. The run log has totals only; the token split is unknown in this cloud session.
