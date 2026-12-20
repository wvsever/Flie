# Full-context re-review of factory-ready P0 records — from 11 December 2026

[Back to review index](README.md) · [Second spot-check](passed-spot-check-2-2026-12-11.md) · [Legal context bundle (ADR 0059)](../../adr/0059-legal-context-bundle.md)

Status: complete on 15 December 2026. PC 124 and withholding in seven waves (12 December 2026), the other factory-ready P0 records in six more waves (15 December 2026), one PR per wave or group of waves. The two spot-checks of already-passed records found that about 3% to 8% of factory-ready P0 records still had a MAJOR error, almost always because another provision of the same or a linked instrument changes the rule. This re-review gives every factory-ready P0 record of the PC 124 and withholding registers that the spot-checks did not cover (738 records in 82 packages of up to 10, grouped by register and primary source) two more blind Opus FINAL_REVIEW sessions. Each reviewer gets the standard bundle plus the full legal context of `scripts/legal-context.py --proposition <id> --budget 40000` for every record, and is told what the spot-checks found. Every MAJOR is corrected by an Opus improver in its own git worktree and re-reviewed by two blind Opus sessions with the same context. Runs are logged with variant `full-context` in [runs/lr5-fullctx-2026-12-11.jsonl](runs/lr5-fullctx-2026-12-11.jsonl).

## Results by wave

| Wave | Packages | Records | Records with a MAJOR | Raised by both reviewers | After correction |
|---|---:|---:|---:|---:|---|
| 1 | 12 (holiday laws and decrees, deposit notices, 1968 and 1960 Acts, Constructiv, Dimona, Employment Contracts Act) | 113 | 5 (4.4%) | 0 | all 5 pass two blind re-reviews; 113 of 113 factory-ready |
| 2 | 12 (Employment Contracts Act, joint-committee scope decrees, PC 124 conditions, health-insurance decree, Labour Act, wage seizure) | 113 | 9 (8.0%) | 3 (lk-4a87503f, lk-5a9b2e15, lk-970173de, lk-66bbbcdc: 4 records) | all 9 pass two blind re-reviews; 113 of 113 factory-ready |
| 3 | 12 (Labour Act, agency-work agreements, cross-sector agreements 98 and 164, PC 124 working-time, travel, worker-category and student agreements) | 114 | 10 (8.8%) | 3 (lk-cec56ed6, lk-5faf7137, lk-2b2dca7a) | all 10 pass two blind re-reviews, one after a second correction; 114 of 114 factory-ready |
| 4 | 11 (PC 124 rest days, travel, training and risk-group agreements, 2009–2011 working-conditions agreements, wage scales) | 95 | 4 (4.2%) | 0 | all 4 pass two blind re-reviews; 95 of 95 factory-ready |
| 5 | 12 (PC 124 worker categories, PC 200 eco-cheques, part-time rules of the 1989 Programme Act, Programme Act 2026, public holidays, social security contributions, social documents, Social Penal Code) | 102 | 9 (8.8%) | 4 (lk-138d7efb, lk-2e2aca63, lk-f7c2908a, lk-62f2468a) | all 9 pass two blind re-reviews, two after a second correction; 102 of 102 factory-ready |
| 6 | 12 (Temporary Work Act, Wage Protection Act, Work Rules Act, working-time definitions decree, withholding-exemption circulars, Recovery Code) | 104 | 6 (5.8%) | 2 (lk-0b8817b7, lk-84cae946) | all 6 pass two blind re-reviews, one after a second correction; 104 of 104 factory-ready |
| 7 | 11 (Recovery Code withholding, royal decree of 27 December 2007, RSVZ withholding, RSZ databases, art. 30bis and 30ter, removal-sector rules of the Act of 15 May 2024, Wage Protection Act chain liability) | 97 | 13 (13.4%) | 0 | all 13 pass two blind re-reviews; 97 of 97 factory-ready |

Running total after seven waves (all 738 records): 56 of 738 records (7.6%, 95% Wilson interval 5.9% to 9.7%).

## Wave 1 defects

| Record | Code | Defect | Fix |
|---|---|---|---|
| lk-17304a14 (holiday pay financing, art. 18) | EXCEPTIONS | Missed art. 2ter: flexi-job workers count as white-collar workers, and flexi-jobs are now open in PC 124 outside structural site work | Flexi-job exception, narrower actor |
| lk-3c4cda48 (holiday pay amount, art. 9) | SCOPE | Called the art. 9 § 2 flexi-job rule "not relevant to construction" | § 2 exceptions added |
| lk-d903f986 (supplementary holiday, art. 3bis) | LOGIC | Inferred that changing employer is never a resumption; art. 46 § 1 includes the end of a white-collar contract | Inference limited to manual workers |
| lk-e5a82fcf (24-month carry-over, art. 64, 1°/1) | TIME | Missed art. 9 of the royal decree of 8 February 2023: first applied to holiday year 2024 | Timing corrected |
| lk-1632c950 (white-collar guaranteed wage) | EXCEPTIONS | Missed art. 31 §§ 3/1 and 4 (refusal for late notice, certificate or evaded check) | Exceptions added |

Four of the five are "another provision of the same or a linked instrument"; one is a wrong inference. Several other holiday-law records got MINOR findings for the same first-application date (holiday year 2024). One re-reviewer found that the flexi-job wording in lk-17304a14 and lk-3c4cda48 states the PC 124 exclusion of 15 October 2026 a little too broadly (MINOR, logged).

## Wave 2 defects

| Record | Code | Defect | Fix |
|---|---|---|---|
| lk-4a87503f (replacement contract, art. 11ter) | EXCEPTIONS | Missed art. 11quater (in force 8 May 2023): chains of fixed-term and replacement contracts are capped at two years (three once) | Cap added; §§ 2 and 3 in actor |
| lk-5a9b2e15 (incapacity notice and certificate, art. 31) | EXCEPTIONS | Missed art. 31/2 (from 1 January 2024): illness during holiday always needs a certificate | Exception added, with homeworkers and force majeure |
| lk-743f70c5 (illness during holiday, art. 31/2) | MODALITY | Made keeping the overlapping holiday days depend on a request; the request only governs taking them right after the illness | Title and action reworded |
| lk-970173de (indemnity in lieu of notice, art. 39) | EXCEPTIONS | Missed the four-week outplacement set-off (Act of 5 September 2001, arts. 11/1 to 11/7) | Exception added, plus art. 40 Labour Act case |
| lk-ab77fcd7 (employability budget, art. 39ter) | QUANTITY | Gave EUR 1,800 as fixed; art. 131 indexes it every year | Base amount and indexation |
| lk-c66770c6 (foster parents, art. 30quater) | MODALITY | Read "verhoogt" as "may raise"; the King must raise the 5 days from 2008 | Current number marked unknown |
| lk-d669b23c (student contract notice) | EXCEPTIONS | Missed arts. 126, 127 and 129 of the same title (missing writing, trial period, illness) | Exceptions added |
| lk-66bbbcdc (birth-leave benefit ceiling) | QUANTITY | Gave the unindexed 1999 base amount as the ceiling; art. 237 indexes it | Base amount, indexed value unknown |
| lk-069f8763 (PC 124 scope, logistics) | SCOPE | Stated without support that a secondary "normal" activity attaches the committee | Clause removed; point left unverified |

Seven of the nine miss another article of the same or a directly linked instrument; two misread the text (modality). In this wave the two reviewers agreed on four of the nine records, more than in any earlier round.

## Wave 3 defects

| Record | Code | Defect | Fix |
|---|---|---|---|
| lk-70c8b821 (young workers' overtime, Labour Act art. 31) | EXCEPTIONS | Missed art. 32 § 1 (overtime only in art. 26 cases, with notice) and art. 30 (working time with all employers) | Exceptions and conditions added |
| lk-af825911 (daily rest, art. 38ter) | SCOPE | Applied the rule to every employee; arts. 3, 3bis to 3quater exclude groups, and art. 34ter gives young workers 12 hours | Actor narrowed, exclusions added |
| lk-bc90678a (night work in pregnancy, art. 43) | EXCEPTIONS | Missed § 1, third paragraph: art. 39 leave from the seventh week replaces the suspension | Exception and art. 41bis condition added |
| lk-cec56ed6 (weekly limit, art. 19) | CURRENCY | Gave 40 hours; the 38-hour week of the Act of 10 August 2001 is known only from guidance | 38 hours stated as unverified, Act recorded as an unresolved dependency |
| lk-fc876204 (voluntary overtime, art. 25bis) | EXCEPTIONS | Missed the four-day-week and alternating-week bans and the flexi-job quota; after that fix, both re-reviewers found the art. 27 § 1 cap (11 h a day, 50 h a week) and the young-worker and pregnancy exclusions missing | Two corrections; the second passed both blind re-reviews |
| lk-05d3cb71, lk-dcf73e89 (bicycle allowance, cross-sector agreement 164) | CURRENCY | Called the PC 124 agreement of 2026 "binding status unknown"; its deposit notice is archived, so it binds members under the 1968 Act | Binding force for members stated; general binding force left unverified |
| lk-5faf7137 (PC 124 collective adhesion agreement) | SCOPE | Required two union signatures for every firm without a delegation; firms under 50 workers use the employer-signed adhesion act of art. 40 §§ 2 and 3 | Record limited to art. 40 § 3 firms, link to the form-choice record |
| lk-97bd6450 (PC 124 category II A drivers, 2014) | EXCEPTIONS | Missed art. 8, last paragraph: drivers of 18 t or more, and other lorry drivers after 3 years, are category III | Exception added, matching the 2011 record |
| lk-2b2dca7a (road-works overtime, 280 hours) | CURRENCY | Said no royal decree makes agreement 155213 binding and applied 143 hours; the decree of 6 March 2020 is archived | Binding force and 280 hours stated |

Six of the ten miss another provision of the same or a linked instrument. Three are new: a note that says a binding decree or deposit notice is not archived when it is. The same stale note appeared as a MINOR on more than a dozen other PC 124 records (for example, the royal decree of 10 April 2015 that makes agreement 123050 binding is archived), where it does not change what a company must do. The voluntary-overtime fix shows that an improver can still leave a rule incomplete; only the second blind re-review caught it.

## Wave 4 defects

| Record | Code | Defect | Fix |
|---|---|---|---|
| lk-2ddce50b (training centres, art. 40 of the 2023 training agreement) | EXCEPTIONS | Let any Constructiv-recognised centre qualify; arts. 29, 32 and 33 § 2 require structural sector recognition for digital training | Digital-training exception added, "only" removed from the title |
| lk-6bdd8e3c, lk-99e809c7 (2009–2010 working-conditions agreement 106850) | CURRENCY | Called the agreement generally binding; the decree of 16 October 2012 could not reach back before 16 October 2011 (art. 32 of the 1968 Act) and lapsed with the agreement on 31 December 2010 (art. 33) | Binding-status entry copied from the sibling record lk-2a2135ab |
| lk-a5ed4a2c (training advance and top-up, 2021 agreement art. 31) | CONDITIONS | Left out the art. 32 §§ 1 and 3 centre-recognition condition that governs all support under arts. 30 and 31 | Condition added with a link to lk-2d23fe78, plus art. 31 §§ 5–7 and art. 55 § 3 |

Two of the four miss another provision of the same agreement; two misapply the time limits on general binding force in arts. 32 and 33 of the Act of 5 December 1968. One more record (lk-fa755712) lost readiness because a reviewer marked it CORRECT for a stale "decree not archived" note (MINOR). The note was corrected and both blind re-reviews passed.

## Wave 5 defects

| Record | Code | Defect | Fix |
|---|---|---|---|
| lk-138d7efb, lk-20da07c3, lk-2e2aca63 (PC 200 eco-cheque agreement 134425) | CURRENCY | Presented the 2016 text as current; an archived deposit notice lists amending agreement 198967 from 1 June 2026 (printed under the PC 126 heading) | Confirmed up to 31 May 2026; content after that date unknown, as in lk-d1a0d09a |
| lk-361c2a69, lk-f7c2908a (part-time substitutes and publication, Programme Act 1989 arts. 157–164) | SCOPE | Read the art. 164 presence-registration substitute as any registration; it is only the maintenance and cleaning system of the Programme Act of 26 December 2022, and it lifts only the keeping duties | Scope narrowed; after that fix a re-reviewer found that art. 19 of the Temporary Work Act makes the user company responsible for agency workers, and a second correction added it |
| lk-6ce41995 (part-time deviation document, art. 160) | EXCEPTIONS | Missed art. 11 of the Flexi-job Act (arts. 160–169 do not apply to variable-schedule flexi-jobs), and later the user-company rule above | Two corrections |
| lk-62f2468a (public-holiday work, Public Holidays Act arts. 10–12) | SCOPE | Allowed holiday work wherever Sunday work is allowed; art. 4, 4° of the Act of 6 April 1960 bans construction works on public holidays except under art. 5 | Construction-works condition and links added |
| lk-22741d4b (social documents, royal decree no. 5 art. 4) | EXCEPTIONS | Listed the general and special registers as documents to keep; the 1980 decree exempts Dimona employers and construction works | Exceptions added with links to lk-511c9f9b and lk-738f8d47 |
| lk-cbb0edbb (scope of the Social Security Act 1969) | EXCEPTIONS | Missed art. 2 § 1 and the 1969 decree's withdrawals (students up to 650 hours, apprentices, other groups) | Exceptions added |

Five of the nine miss another provision of the same or a linked instrument, three miss a later amendment listed in an archived deposit notice, and one stated a scope too broadly. Three more records (lk-5e8a94ca, lk-6d162466, lk-bd81063a) were marked CORRECT for MINOR points only; they were fixed and re-reviewed. Changing lk-6ce41995 made two dependent records (lk-361c2a69, lk-649cc03b) stale, so they had a third pair of blind re-reviews and passed.

## Wave 6 defects

| Record | Code | Defect | Fix |
|---|---|---|---|
| lk-24ca045a (trial period, Temporary Work Act art. 5) | EXCEPTIONS | Applied the three-day trial period with no limit; without a timely written contract only open-ended rules apply (arts. 4 § 1 and 8 § 3), and art. 6 lets direct temporary-work contracts opt out | Two corrections: the first said a missing writing always removes the trial period, and both re-reviewers found the art. 8 § 3, second paragraph carve-out (electronic draft, start time, Dimona); the second passed |
| lk-0b8817b7 (pay dates, Wage Protection Act art. 9) | EXCEPTIONS | Missed arts. 9bis, 9ter, 9quinquies and 9sexies and royal decree no. 213 art. 7, which move pay for hours with catch-up rest in construction | Exceptions added |
| lk-5c2a9c8f (work-rules procedure, Work Rules Act art. 11) | EXCEPTIONS | Empty exceptions list; arts. 14, 12bis to 12ter/1 and 6/1 § 3, Labour Act arts. 20bis/1, 36 and 38, and the PC 124 adhesion route bypass art. 11 | Twelve exceptions added, matching the art. 12 record |
| lk-af28442c (withholding exemption cap, team work) | AUTHORITY | Said the cap at the tax actually withheld rested only on a circular until 2027; the royal decree of 19 May 2022 makes it binding from 1 April 2022 | Binding source and correction-factor values added |
| lk-84cae946 (procurement exclusion for tax and social debts, art. 68) | SCOPE | Applied the mandatory exclusion to every public contract; art. 92 leaves it out below EUR 30,000 | Scope limited, link to lk-c10cd665 |
| lk-1fa9d88c (chain liability, Recovery Code art. 54 § 8) | EXCEPTIONS | Missed art. 54 § 7 (no tax liability where social liability already applied) and art. 58 (private natural-person principals) | Exceptions added, matching lk-e98271ec |

Five of the six miss another provision of the same or a linked instrument, and one treats a binding royal decree as guidance. The trial-period record is the first in this re-review where an improver's correction introduced a new MAJOR error; earlier second rounds fixed incomplete corrections. Only the blind re-reviews caught it.

## Wave 7 defects

| Record | Code | Defect | Fix |
|---|---|---|---|
| lk-9de34325 (15% tax withholding, Recovery Code art. 55 §§ 1–3) | EXCEPTIONS | Missed art. 53, first paragraph, 5°: sums under a correctly respected payment plan are not debts for arts. 54 to 59 | Exception added |
| lk-2e3e088f (factors creating an RSZ social debt) | EXCEPTIONS | Missed art. 12, § 3, second paragraph of the Act of 27 June 1969: debts under a respected payment plan do not count for the withholding databases | Exception added |
| lk-498e3469 (not a debtor for the employer's own social debts) | EXCEPTIONS | Same art. 12, § 3 payment-plan rule missing from a record that calls itself the binding reference for the test | Exception added |
| lk-779d3696 (who counts as a social debtor) | EXCEPTIONS | Same art. 12, § 3 payment-plan rule; only the § 3/1 carve-outs were listed | Exception added |
| lk-5dc70d0b (RSZ withholding databases) | CURRENCY | Described the 2027 version of the paragraph as only naming RSZ as controller; art. 202 of the Act of 15 May 2024 also adds the removal-sector database | Future version stated in full |
| lk-f838fc1a (royal decree of 27 December 2007, art. 26 § 3) | SCOPE | Presented § 3 as the definition of an employer's own social debts; §§ 1 to 2/1 are repealed and art. 30bis, § 3 of the Act defines the debts | Record limited to the residual list, the Act named as the definition |
| lk-0509c83b (removals contractor informs the principal, Wage Protection Act art. 35/6/9) | EXCEPTIONS | Empty exceptions; art. 35/6/8, § 7 excludes the whole section for a private natural-person principal | Exception added |
| lk-11c370e7 (construction joint wage liability, arts. 35/6/1 to 35/6/4) | EXCEPTIONS | Missed art. 35/8: for an illegally staying national of a third country the liability follows its own rules | Exception added |
| lk-47955aa1 (removals joint wage liability, art. 35/6/8 §§ 3–5) | QUANTITY | Dropped "within the meaning of art. 30quinquies" from the 50% rate; until art. 30quinquies applies, 65% applies | Rate condition quoted, 2027 date and RSZ notice shown |
| lk-8955aeb9, lk-219f41cb, lk-796e26dc (art. 30quinquies registration, 5% sum, 35% withholding) | CURRENCY | Did not show RSZ's notice of 23 October 2026 announcing a temporary suspension of the removal-sector duties | Notice shown as guidance; 1 January 2027 (art. 204) stays the default; [open question row 69](../../open-questions-details.md#q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d) |
| lk-61327fd3 (art. 30quinquies § 3, liability up the removals chain) | ACTOR, CURRENCY | Named the principal as liable; the Dutch text of the Act does, the French consolidation does not. Also missed the RSZ notice | Both readings shown, principal's liability *unknown*; open question rows 69 and 70 |

Eight of the thirteen miss another provision of the same or a linked instrument; four of them are the same payment-plan rule. Five concern the removal-sector rules of the Act of 15 May 2024, which start on 1 January 2027 at the latest: four missed RSZ's suspension notice, one the language difference. Both conflicts are now in the open-question register as rows 69 and 70 of Q-e694eb3e. No MAJOR was raised by both reviewers in this wave, and all 13 corrections passed both blind re-reviews in the first round, with five MINOR points left open (royal decree for the § 8 registration not archived; scope of the removals definition; art. 26 § 3 wording).

## Conclusion

The full-context re-review covered all 738 factory-ready PC 124 and withholding P0 records in 82 packages. 56 (7.6%, 95% Wilson interval 5.9% to 9.7%) had at least one MAJOR error that the earlier two-reviewer gate missed, a rate close to the upper end of the two spot-checks' estimate. Most defects are another provision of the same or a linked instrument that changes the rule, which the full-context bundle puts in front of the reviewer. All 56 records were corrected and passed two blind Opus re-reviews.

## Other factory-ready P0 records

From 12 December 2026 the same method covers the 503 other factory-ready P0 records that no full-context review had seen (records already reviewed with the bundle in the backlog waves are left out), in 51 packages of up to 10 records.

| Wave | Packages | Records | Records with a MAJOR | Raised by both reviewers | After correction |
|---|---:|---:|---:|---:|---|
| 8 | 10 (accidents at work, PC 124 deposit notices, RSVZ withholding, presence-registration bill and decrees, recovery circulars, cleaning presence registration, temporary unemployment, Check in and out at work) | 100 | 5 (5.0%) | 0 | all 5 pass two blind re-reviews; 100 of 100 factory-ready |
| 9 | 10 (posting of workers, PC 124 travel, stamps and worker-category agreements, Labour Act working time and maternity, flexi-jobs, construction self-employment criteria, camera surveillance and internet monitoring agreements, PC 124 working-time agreement of 2005) | 100 | 7 (7.0%) | 2 (lk-dd168b5d, lk-47edbfc0) | all 7, and one CORRECT-only minor record, pass two blind re-reviews; 100 of 100 factory-ready |
| 10 | 10 (PC 124 rest days, training and certificate repayment, ready-mixed concrete and Saturday deliveries, posting of workers, art. 30bis works definition, public procurement execution rules of 2013, subcontracting chains, cleaning and maintenance presence registration) | 100 | 8 (8.0%) | 2 (lk-1edf4a87, lk-32d255b2) | all 8, four CORRECT-only minor records and three dependent records pass two blind re-reviews; 100 of 100 factory-ready |
| 11 | 10 (presence registration in the Welfare Act and the royal decree of 2014, Regulation 987/2009, site facilities of annex III, royal decree of 2007, self-employed withholding, Social Penal Code sanctions, Dimona, public procurement) | 100 | 3 (3.0%) | 1 (lk-c3a2db6e) | all 3 and one CORRECT-only minor record pass two blind re-reviews, that record after a third correction; 100 of 100 factory-ready |
| 12 | 10 (removal-sector withholding, Wage Protection Act, presence-registration scope, Codex on well-being at work: young workers, work equipment, health surveillance, psychosocial risks, first aid, reintegration) | 100 | 2 (2.0%) | 0 | both pass two blind re-reviews; 100 of 100 factory-ready |
| 13 | 1 (Codex work equipment and psychosocial rules, road and rail overtime ceiling) | 3 | 0 | 0 | 3 of 3 factory-ready |

Total for the other factory-ready P0 records: 25 of 503 records (5.0%, 95% Wilson interval 3.4% to 7.2%). Over all 1,241 factory-ready P0 records re-reviewed with the full context: 81 (6.5%, 5.3% to 8.0%).

### Wave 8 defects

| Record | Code | Defect | Fix |
|---|---|---|---|
| lk-2165a54e (small-works exemption from the declaration of works, bill) | EXCEPTIONS | Excluded every work needing a Welfare Act prior notice from the small-works limits; art. 30bis § 9 excludes only the § 1, 1°, b) works | Exception narrowed |
| lk-121ae916 (180-hour overtime ceiling with registration, circulars) | CURRENCY | Presented the construction ceiling and the 50-hour combination as current; the Act of 15 July 2026, arts. 48 and 49, replaces them for overtime worked from 1 January 2026 | Marked historical (2021–2025), linked to the 2026 rule |
| lk-c864e5b5 (registration means from 2027, RSZ guidance) | EXCEPTIONS | Stated the employer's duty to provide a registration means without the art. 31sexies, § 2 derogation for the online application | Exception added, title and action qualified |
| lk-5cc8baa7 (technical disruption notice) | TIME | Gave the monthly notice as due "immediately"; art. 1 of the royal decree of 14 November 2011 sets the day after the seven paid days | Timing from the royal decree |
| lk-c158fddb (bad-weather suspension) | CONDITIONS | Missed art. 51bis: no suspension before all compensatory rest days are granted | Condition and links added |

All five miss another provision of the same or a linked instrument. The rate is lower than for PC 124 and withholding, as expected for records many of which already state their limits.

### Wave 9 defects

| Record | Code | Defect | Fix |
|---|---|---|---|
| lk-506b6c2c (posted workers' travel and lodging allowances) | EXCEPTIONS | Applied the travel-cost limit of art. 5 § 1 of the Act of 5 March 2002 for the whole posting; § 2 governs long-term postings after 12 (or 18) months | Limited to the first 12 or 18 months, long-term effect *unknown* |
| lk-d3319921 (PC 124 fidelity-stamp base) | EXCEPTIONS | Missed art. 6 of the PC 124 flexi-jobs agreement of 15 October 2026: no stamp contributions for flexi-job workers | Exception added, binding effect *unknown* (open question Q-e694eb3e row 9) |
| lk-dd168b5d (PC 124 travel scales A and B) | EXCEPTIONS | Applied scale B to everyone not travelling by rail; it covers only travel by own means, a company vehicle limits it to the pick-up point, and cyclists get the bicycle allowance | Condition and exception added |
| lk-47edbfc0 (Labour Act art. 38bis, no work outside scheduled hours) | SCOPE, EXCEPTIONS | No scope: arts. 3 to 3quater exclude several groups from the section, and art. 11 of the flexi-job Act excludes variable-schedule flexi-jobs | Actor narrowed, two exceptions added |
| lk-af0174e9 (Labour Act art. 42, pregnancy measures) | ACTOR | Named only the employer; for agency workers Codex art. X.2-9 puts the 1° and 3° measures on the user company | Actor and exception added |
| lk-109ac083 (construction self-employment criteria) | EXCEPTIONS | Missed art. 337/1 § 3 of the Programme Act of 2006: family labour relations are outside the whole chapter | Exception added |
| lk-06028ed3 (camera surveillance agreement no. 68) | SCOPE | Said the camera act does not apply to workplace cameras; its art. 3/1 applies both laws when one purpose is theft prevention | Limitation corrected |

All seven miss another provision of the same or a linked instrument. A CORRECT disposition with only a minor finding (lk-946a6365, the stamp exemption is for EU-established employers only) was also corrected and re-reviewed.

### Wave 10 defects

| Record | Code | Defect | Fix |
|---|---|---|---|
| lk-64b2c2dc (PC 124 repayment of certificate costs on leaving) | AUTHORITY | Stated full repayment under art. 59 of the PC 124 agreement of 26 June 2023 as settled; art. 22bis of the Employment Contracts Act sets conditions and a degressive cap for training clauses, and the statute ranks above the agreement | Effect bounded as *unknown* with both readings |
| lk-ec04a31e (PC 124 ready-mixed concrete, full 8-hour day) | EXCEPTIONS | Missed art. 4bis § 4 of agreement 80435 as replaced by 96323: shorter days of at least 6 hours above a 24-hour pot, with the unions' agreement | Exception added |
| lk-4aae1a0a (Posting Act art. 5) | EXCEPTIONS | Applied the travel, meal and lodging limitation for the whole posting; § 2 extends the duty after 12 (or 18) months | Limited to the first 12 or 18 months |
| lk-f63431b6 (works under art. 30bis, 2013 definition) | CURRENCY | Said the consolidated text still has the 2013 wording; the Act of 21 December 2018 added ready-mixed concrete from 1 April 2019 | Marked historical, 2019 change added |
| lk-1edf4a87 (release of the services bond) | MODALITY | Said the bond "may" be released; art. 33 of the 2013 decree makes release mandatory within 15 days, and art. 25 § 6 sets no bond below EUR 50,000 | Duty, deadline and threshold added |
| lk-ebb90f10 (subcontractor whole-share ban) | COVERAGE | Gave only the 0.2% daily penalty; Social Penal Code art. 184/1/3 adds a level 4 sanction | Sanction added |
| lk-32d255b2 (cleaning and maintenance presence registration) | SCOPE | Applied the duty to any cleaning or maintenance site; art. 22, 2° of the Programme Act of 2022 defines the activity narrowly | Definition added as condition |
| lk-9cd6ce49 (cleaning exclusion from construction registration) | EXCEPTIONS | Same missing definition for the exclusion | Definition added |

All eight miss another provision of the same or a linked instrument. Four CORRECT dispositions with only minor findings (lk-07faa13f, lk-20b9db32, lk-4b5f52e6, lk-7f5f1785) were also corrected, and three records that depend on changed records (lk-506b6c2c, lk-f7c2908a, lk-361c2a69) were re-reviewed. The improver bounded lk-64b2c2dc rather than recording a register conflict, because it turns on which rule ranks higher, not on sources that disagree about a value.

### Wave 11 defects

| Record | Code | Defect | Fix |
|---|---|---|---|
| lk-c3a2db6e (reliance on other entities' capacities, Public Procurement Act art. 78) | CONDITIONS | Presented reliance as unconditional; art. 73 of the royal decree of 18 April 2017 requires the entity to perform the works for experience criteria, proof of resources, checks and replacement | Conditions added, link to lk-e99bbc5f |
| lk-e31ab330 (cleaning and maintenance IN and OUT registration) | CURRENCY | Said everyone registers breaks; since 11 April 2026 (Act of 16 March 2026, art. 60) natural-person employers and contractors register only arrival and departure | Groups distinguished |
| lk-2551526e (Social Penal Code art. 132) | CURRENCY | Listed the 1 January 2027 changes incompletely (Programme Act of 30 May 2026, arts. 124 to 127) | Missing changes added |

A CORRECT-only minor record, lk-b24fd1c2 (agency workers' presence registration), needed three corrections: the first left out the 2027 online-application derogation, the second claimed a conflict with RSZ guidance that art. 31quinquies does not support (the conflict was briefly added to the open-question register and withdrawn in the same change), and the third passed both blind re-reviews.

### Wave 12 defects

| Record | Code | Defect | Fix |
|---|---|---|---|
| lk-0cc9c0fd (wage assignment by authentic deed) | EXCEPTIONS | Missed art. VII.147/2 § 1 of the Code of Economic Law: arts. 27 to 35 of the Wage Protection Act apply to assignments under mortgage credit | Exception added |
| lk-ed6caa74 (royal decree of 2014, art. 16) | SCOPE | No EUR 500,000 site threshold (Welfare Act art. 31bis § 2) | Condition, title and link added |

