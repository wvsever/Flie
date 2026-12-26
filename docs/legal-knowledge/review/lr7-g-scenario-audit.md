# LR7-G: scenario audits and end tests, 23 to 25 December 2026

Status: the P0 accuracy work of LR7 ends with the [second end test](#end-tests-24-and-25-december-2026) of 25 December 2026: 1 of 400 records had a serious mistake, at most 1 allowed. **That figure is a lower bound, not a proven rate below 1%**: a targeted search showed that the general reading used in the end tests misses most omissions of a special rule. The first end test failed (3 of 400), and the [second audit](#second-audit-24-december-2026) had found 5.3% to 7.3% material defects before the corrections. The first audit of 23 December 2026 (40 records) was too small to show this; four of its coverage scenarios failed. The sections before the second audit describe the first one. [Quality contract](quality-dimensions.md) · [Retrieval modes](lr7-e-retrieval.md) · [Remediation and AUDIT-05](lr7-d-remediation.md).

This is a diagnostic. It is not a Factory review, attestation, finding closure or legal validation, and it changes no proposition. No Factory claim was taken for it.

## Results

| Question | Result |
| --- | --- |
| Does default search ever present an ended, rejected, replaced or disputed record as a present duty? | No: 257,610 checks (every record, five dates, six domains), no violation |
| Do the safety scenarios pass? | 8 of 8 |
| Do the coverage scenarios pass? | 2 of 6; four gaps, below |
| Confirmed material defects in 40 sampled P0 records | 0 of 40: 0% (95% interval 0% to 8.8%) |
| The same, counting two defects of disputed severity | 2 of 40: 5.0% (95% interval 1.4% to 16.5%) |

The safety result is weaker than it looks. No record in the corpus is `ACTIONABLE` on 23 December 2026, because construction relevance is UNKNOWN for every record. The search is safe mainly because it holds almost everything back: 8,461 of 8,587 records are `RESTRICTED`, 123 `CONTEXTUAL` and 3 `HISTORICAL`.

## Main finding: presence registration from 1 January 2027

On 1 January 2027 the duty to register arrival on covered sites gives way to a duty to register arrival and departure. The records of the old duty correctly become `HISTORICAL` that day. The records of the new duty stay `RESTRICTED`, because their start date is written in their text but not recorded as a `legalValidity` date. From that day a default search for presence rules therefore shows only past rules.

- Old duty, turns `HISTORICAL`: `lk-c7ee434a`, `lk-6c92090c`, `lk-6ecc6830`, `lk-e0917bbc`.
- New duty, stays `RESTRICTED`: `lk-47f4364c`, `lk-8d0d007c`, `lk-57eb9e5f`, `lk-3af77882`.
- `lk-c04c4ae6`, on the differing readings of who is responsible, is shown as a future rule until 31 December 2026 and becomes `RESTRICTED` on the day the rule starts, because its end date is UNKNOWN.

The start date rests on the Programme Act 2026, art. 131, and the royal decree of 16 September 2026, art. 8. RSZ guidance gives 1 April 2027; that conflict stays recorded in Q-e694eb3e and is not resolved here.

The same cause explains the other two gaps: invoice withholding (`lk-177442f5`) and joint liability for removals (`lk-db6ec4e3`). Of the 1,247 factory-ready P0 records, 1,214 have no evidence-backed dates.

**Next step:** record evidence-backed dates on the four new-duty records and `lk-c04c4ae6` through Factory improver claims with an independent final review. This audit does not do that.

## P0 sample

The population is the 1,247 active, factory-ready, non-rejected P0 records. Forty were drawn by ordering SHA-256 of `lr7-g-2026-12-23:<id>`, so anyone can redraw the same sample. Each record was read against its cited passages and selected neighbouring provisions.

Two defects are candidates, because earlier reviewers rated the same points MINOR:

1. `lk-177442f5` lists withholdings of 35%, 15% and 15% without saying that the RSVZ part falls away where the co-contractor already has both other kinds of debt. Read literally that adds up to 65%; the maximum is 50%.
2. `lk-5f44f4fe` restates the financing threshold of art. 39ter § 2 in a parenthesis that can be read as the lower of two thresholds instead of the higher. The first reading of this audit missed it; it was found when comparing with earlier reviews.

Seven other records have non-material omissions, listed as `minorNote` in the audit file.

## Second audit, 24 December 2026

The population is the 970 P0 records that were active, factory-ready and not rejected on `main` at `1d035a24`. It is smaller than on 23 December, because records that received a start date were waiting for a new review. All 970 were read against their cited articles and the neighbouring provisions. The rates below come from a random sample of 400, seed `lr7-g-2026-12-24`, recorded in the [audit file](lr7-g/audit-2026-12-24.json).

| Question | Result |
| --- | --- |
| Confirmed material defects in the sample | 21 of 400: 5.3% (95% interval 3.5% to 7.9%) |
| The same, counting eight that the first reader passed and a later session rated material | 29 of 400: 7.3% (95% interval 5.1% to 10.2%) |
| Records with only a smaller mistake (`minorNote`) | 90 of 400 |
| First reading of all 970 records | 683 without a finding, 244 with a smaller mistake, 43 with a possibly material one |

A second session checked each reported defect against the archived source before anything was corrected. Material means that following the record could give an employer the wrong duty, person, amount or date.

Recurring causes:

- An exception in a neighbouring article is missing, above all arts. 3 to 3quater of the Labour Act and the cleaning exclusion of art. 47 of the Programme Act of 26 December 2022.
- A remark says that a royal decree making an agreement generally binding is not archived, although it now is, so the date of general binding force is missing.
- A rule that has ended is described as current, because the consolidated text still prints it (association work, the mobility allowance of 2018).

Corrections go through Factory improver claims and need two independent blind reviews each. The first 363 corrected records are on `main` (PRs 1453, 1462 and 1464). They include records outside the sample that shared a mistake. The [end tests](#end-tests-24-and-25-december-2026) sampled the records again after the corrections.

## End tests, 24 and 25 December 2026

The owner decided on 24 December 2026 how LR7 ends: only mistakes that could mislead an employer are corrected, and a last sample is drawn. If the first sample fails, one targeted round and one new sample follow, the measured rate is recorded and the work stops, whatever the result.

The rules were fixed before each draw. Two readers read each record against its cited articles and their neighbours, without seeing each other's findings or earlier reviews. A third reader, who did not know who made a claim, decided every reported serious mistake from the archived text. Serious means that following the record would give a construction employer a wrong duty, person, amount, date or exception, or that it shows repealed law as current. At most 1 of 400 records could have one.

| | [First end test](lr7-g/end-test-1.json) | [Second end test](lr7-g/end-test-2.json) |
| --- | --- | --- |
| Date and `main` | 24 December 2026, `e035a736` | 25 December 2026, `a7fa2c33` |
| Approved P0 records, sample | 1,269, sample 400 | 1,257, sample 400 |
| Both readers found nothing | 356 | 368 |
| One or both readers made only a remark | 41 | 31 |
| Reported and confirmed serious mistakes | 3 reported, 3 confirmed | 1 reported, 1 confirmed |
| Rate | 0.75% (95% interval 0.26% to 2.18%) | 0.25% (95% interval 0.04% to 1.40%) |
| Result | Failed | Passed |

Each of the four mistakes was reported as serious by only one of its two readers; in the second test the other reader made it a remark. In the first test the records were `lk-4a87503f`, `lk-70c8b821` and `lk-c13ab6a3`, in the second `lk-372be03f`, which gives the flat 90% deduction for holiday taken with a new employer without the compulsory correction in December or at the end of the contract.

### What the targeted round showed

The three mistakes of the first test had one cause: the record gives a general rule and leaves out a special rule in another article. Between the tests, 30 readers searched all 1,269 records for that one type. It led to 96 corrected records, and the correctors rated 94 of these mistakes serious. Of those 94, 35 were in the first sample of 400, where the general reading had confirmed 3.

- By the correctors' rating, at least 35 of 400 records (8.8%) had a serious mistake during the first test, not 0.75%. That rating was made by the session that corrected the record, not by a third reader, so the two figures are not measured in the same way.
- The second test uses the same general reading. A pass therefore shows only that few mistakes of the kind that this reading finds are left. It does not show that fewer than 1% of the P0 records have a serious mistake.
- Of the 96 corrected records, 88 passed both independent reviews at once. The other 8 still had a serious mistake; they were corrected again, with one related record, and then passed both reviews.
- A later search for another single type of mistake may find more. The end tests do not rule that out.

The population of the second test leaves out records without two passed reviews at the draw, such as the 9 records corrected last. By chance 121 records are in both samples. Remarks that would not mislead an employer are listed in the two files and were not corrected.

## Limits

- One Opus session read the first sample, and 48 Opus sessions read the records of the second. Most earlier reviews used the same model family, so shared blind spots are likely.
- Earlier review results were opened only after the first reading, but record limitations that mention earlier corrections were visible. The reading is not attested as blind.
- The second candidate shows that a first reading misses defects, so the true rate may be higher than reported.
- Even with no defects at all, about 400 records would be needed before the upper bound falls below 1%.
- In the second audit the first reader missed eight material defects that were found only because other records had the same mistake. The true rate may therefore be higher.
- The readers and reviewers of the end tests are sessions of one model family, not lawyers. The tests measure agreement with the archived texts and give no legal advice.
- All samples cover P0 only and exclude records that are not factory-ready. The scenarios were chosen by hand and give no rate.

## Run it again

```bash
python3 scripts/legal-factory.py scenario-audit --as-of 2026-12-23
python3 scripts/legal-factory.py scenario-audit --as-of 2026-12-23 --sample 40 --seed lr7-g-2026-12-23
python3 scripts/legal-factory.py scenario-audit --as-of 2026-12-24 --audit audit-2026-12-24.json
```

The first command checks the [scenarios](lr7-g/scenarios.json) and safety rules and reports the [audit judgments](lr7-g/audit-2026-12-23.json); it fails when a safety scenario or rule fails, not on a coverage gap. It also names sampled records that changed after the audit. The second draws a sample. The third reports the second audit. The end-test files have their own format and are not read by this command. `scripts/test-legal-scenario-audit.py` tests the tool on synthetic records in CI; CI does not run the audit on the corpus.
