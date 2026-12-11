# Full-context re-review of factory-ready P0 records — from 11 December 2026

[Back to review index](README.md) · [Second spot-check](passed-spot-check-2-2026-12-11.md) · [Legal context bundle (ADR 0059)](../../adr/0059-legal-context-bundle.md)

Status: in progress, one PR per wave. The two spot-checks of already-passed records found that about 3% to 8% of factory-ready P0 records still had a MAJOR error, almost always because another provision of the same or a linked instrument changes the rule. This re-review gives every factory-ready P0 record of the PC 124 and withholding registers that the spot-checks did not cover (738 records in 82 packages of up to 10, grouped by register and primary source) two more blind Opus FINAL_REVIEW sessions. Each reviewer gets the standard bundle plus the full legal context of `scripts/legal-context.py --proposition <id> --budget 40000` for every record, and is told what the spot-checks found. Every MAJOR is corrected by an Opus improver in its own git worktree and re-reviewed by two blind Opus sessions with the same context. Runs are logged with variant `full-context` in [runs/lr5-fullctx-2026-12-11.jsonl](runs/lr5-fullctx-2026-12-11.jsonl).

## Results by wave

| Wave | Packages | Records | Records with a MAJOR | Raised by both reviewers | After correction |
|---|---:|---:|---:|---:|---|
| 1 | 12 (holiday laws and decrees, deposit notices, 1968 and 1960 Acts, Constructiv, Dimona, Employment Contracts Act) | 113 | 5 (4.4%) | 0 | all 5 pass two blind re-reviews; 113 of 113 factory-ready |

## Wave 1 defects

| Record | Code | Defect | Fix |
|---|---|---|---|
| lk-17304a14 (holiday pay financing, art. 18) | EXCEPTIONS | Missed art. 2ter: flexi-job workers count as white-collar workers, and flexi-jobs are now open in PC 124 outside structural site work | Flexi-job exception, narrower actor |
| lk-3c4cda48 (holiday pay amount, art. 9) | SCOPE | Called the art. 9 § 2 flexi-job rule "not relevant to construction" | § 2 exceptions added |
| lk-d903f986 (supplementary holiday, art. 3bis) | LOGIC | Inferred that changing employer is never a resumption; art. 46 § 1 includes the end of a white-collar contract | Inference limited to manual workers |
| lk-e5a82fcf (24-month carry-over, art. 64, 1°/1) | TIME | Missed art. 9 of the royal decree of 8 February 2023: first applied to holiday year 2024 | Timing corrected |
| lk-1632c950 (white-collar guaranteed wage) | EXCEPTIONS | Missed art. 31 §§ 3/1 and 4 (refusal for late notice, certificate or evaded check) | Exceptions added |

Four of the five are "another provision of the same or a linked instrument"; one is a wrong inference. Several other holiday-law records got MINOR findings for the same first-application date (holiday year 2024). One re-reviewer found that the flexi-job wording in lk-17304a14 and lk-3c4cda48 states the PC 124 exclusion of 15 October 2026 a little too broadly (MINOR, logged).
