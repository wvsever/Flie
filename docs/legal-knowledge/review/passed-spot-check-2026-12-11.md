# Spot-check of already-passed LR5 packages — 11 December 2026

[Back to review index](README.md) · [Reviewer brief](briefs/reviewer.md) · [Improver brief](briefs/improver.md)

Status: done. An extra round of two blind Opus reviews over five packages whose records had all passed their LR5 gate, to measure how often a factory-ready record is still wrong. All results are ordinary FINAL_REVIEW, IMPROVEMENT and FINAL_REVIEW files in [results/](results/), and every run is in [runs/lr5-spot-check-2026-12-11.jsonl](runs/lr5-spot-check-2026-12-11.jsonl). Base commit `0ec9ba07`.

## Result

**4 of 65 already-passed records (6.2%) had a MAJOR defect**, in 3 of the 5 packages. The spot-check reviewers found 3 (4.6%), each raised by only one of the two; the improvers confirmed all three and dismissed none. The fourth, lk-125c40eb, passed both spot-check reviewers and was found afterwards because it shares a defect with one of the three; one more record outside the sample had it too. After correction and re-review, all 70 records concerned are factory-ready again except the split original, which is replaced by its three successors.

The two reviewers never agreed on a defect (0 of 3 raised by both) and both missed the fourth, so this round's recall is well below the earlier two-reviewer estimate of about 90%, and the true rate among passed records is likely above 6%. Five packages are a small sample (roughly 2% to 15% at 95%), so read this as an order of magnitude, not a precise rate.

## Sample

Packages were drawn at random from the 166 packages with at least 8 active records, two initial reviews and every active record factory-ready (sorted by SHA-256 of `spotcheck-2026-12-11:<packageId>`, first five taken; the two cost-trial packages excluded). Each was reviewed again as a new package (`--scope spotcheck-2026-12-11:<original>`) with the standard bundle and the orchestrator's checks.

| Original package | Records | Priority | Spot-check package | Reviewer A | Reviewer B |
|---|---:|---|---|---|---|
| lp-5fb7257d | 9 | P0 (PC 124 pay) | lp-90461cfe | 1 MAJOR | PASS |
| lp-36d12dd0 | 10 | P0 (work accidents, asbestos) | lp-a4967f8b | PASS | PASS |
| lp-44776aec | 22 | P1 (public procurement, tax) | lp-dfe4663d | PASS | PASS |
| lp-145ee29f | 14 | P0 (PC 124 stamps, working time) | lp-49561dca | 1 MAJOR | PASS |
| lp-f19d2c23 | 10 | P0 (cleaning attendance) | lp-47284981 | 1 MAJOR | PASS |

## Defects found

| Record | Code | Defect | Fix |
|---|---|---|---|
| lk-d3319921 (PC 124 fidelity stamps 9.12%) | EXCEPTIONS | Omitted the student-contract exclusion of agreement 117345 art. 1 § 1 | Added, with the 100% base and the art. 4 § 2 alternative |
| lk-3642b7cf (stamps payment deadline) | EXCEPTIONS | Omitted the student-contract and the 2019 foreign-employer exclusions (art. 1 § 2) | Added |
| lk-5e43ecbb (cleaning attendance, arts. 37 and 39) | ATOMICITY | One record held three duties with different duty bearers and sanction lines (Social Penal Code art. 137/3, 1° and 2°) | Split into lk-d140d99d, lk-bf9ea381, lk-9c66213c |
| lk-74da4b98 (outside the sample) | EXCEPTIONS | Same student-contract gap, found by the improver of lk-d3319921 | Added, with the foreign-employer exclusions |
| lk-125c40eb (in the sample, passed by both spot-check reviewers) | EXCEPTIONS | Same student-contract gap, found on comparing the stamps records | Added |

Pattern: four of the five corrected records come from one PC 124 stamps agreement and missed exclusions in its art. 1, another provision of the same instrument; that is one of the most common causes of earlier first-review MAJORs. A record that inherits its rule from an agreement should be checked against that agreement's scope article.

The re-review of the six changed or new records found one new MAJOR: the split successor lk-d140d99d made the workplace the trigger instead of the employer's own cleaning or maintenance work (Programme Act art. 23). The improver had introduced it; a second improvement fixed it and two MINORs, and a second re-review passed all three. lk-125c40eb then had its own improvement and two passing blind reviews.

## Cost

24 Opus runs, 3,360,097 tokens: 10 spot-check reviews (1,957,123) and 14 improvement and re-review runs (1,402,974).

## Follow-ups

- lk-74da4b98 and lk-125c40eb state the same art. 4 § 2 rule from two sources (sheet and deposited agreement); a reviewer suggested naming each other or merging them.
- Open MINORs recorded in the results (for example the art. 1 § 3 registration duty that still applies to foreign employers, lk-125c40eb; the missing DEPENDS_ON from lk-9c66213c to lk-f51f8e8a) are left for routine improvement.
