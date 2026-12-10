# Fable review of the propositions from P1-086 to P1-090 and their follow-up — 2026-12-10

The 233 propositions written in legal research [P1-086](p1-086.md) to [P1-090](p1-090.md) and in the follow-up research on 9 December 2026 (the Flemish central heating maintenance decree, VLAREL, the DABM, the environmental enforcement decree of 23 May 2025 and the VLAREM II amending decrees of 12 September 2025 and 1 October 2026), reviewed by six Fable reviewer agents against the saved texts. Fable records the research review decision under [D-17105b00-3bfb-4133-9f07-1270a1caa43b](../../decisions-details.md#d-17105b00-3bfb-4133-9f07-1270a1caa43b). A reviewed proposition is reviewed by Fable against the saved texts, not validated and not legal advice, and authorises no application rule ([ADR 0025](../../adr/0025-compliance-engine.md)).

## Before the review

Most of these propositions had already been decided by Opus on 10 December 2026 ([decisions](legal-review-decisions-2026-12-10.md)). Before Fable read them, three research agents fixed what `python3 scripts/legal-review.py check` reported on them and what that review had left open:

- **One period per proposition.** 19 propositions quoted wording of two versions that do not overlap (for example the wording ending on 10 December 2026 together with the wording from 11 December 2026 or 1 January 2027). Each now quotes one version; where the wording continues unchanged, a limitation names the later passage. One new proposition covers VLAREL art. 6, 5° from 11 December 2026 ([lk-90369a01](../propositions/lk-90369a01-246c-4c8d-93a1-5c5252ba4b03.json)).
- **Versions that end soon.** For the propositions quoting a version that ends on 10 or 31 December 2026, the later version in the saved copy was compared; where the quoted wording continues, a limitation says so and names the later passage.
- **Open objections.** The 15 P1-087 propositions on VLAREM II annex 5.28 and other annexes now quote the articles that make the annex binding (arts. 5.28.2.3 and 5.28.4.3), with corrected register entries. The F-gas proposition records both readings of the repealed regulation's reference. The annex III forms proposition rests only on text that can be checked mechanically.

Changing a proposition clears its earlier review, so every proposition was then decided again by Fable, replacing the Opus record where there was one. Every proposition also carries a Fable entry in `secondOpinions` that points to this report.

## Result

| Decision | Propositions |
|---|---:|
| RESEARCH_REVIEWED, unchanged (OK) | 140 |
| RESEARCH_REVIEWED after a correction (CORRECTED) | 69 |
| REJECTED (REJECT_RECOMMENDED) | 22 |
| Left PROPOSED for a human (NEEDS_HUMAN) | 2 |
| **Total** | **233** |

Corrections were made from the saved texts only: most add the quote that names the actor or supports a condition the proposition stated without one; others narrow a title to what is quoted, add a missing exception (for example the exclusion of manure stores attached to livestock installations in the annex 5.28 group) or remove a register entry that does not fit. `python3 -B scripts/legal-review.py check` passed after the review.

Fable departs from the earlier Opus decision in a few places. It reviewed lk-2093728b, lk-15e067d6, lk-1d08c8ca, lk-323308df and lk-e5dc56f7, which Opus had rejected, and kept the pool and explosives-room design rules lk-bb2e65f0 and lk-143e0c48.

## Questions for a human

- **Scope of duties that bind a hired party.** The batches did not judge alike propositions that bind only a laboratory, an expert, a landfill operator or the authorities. Some were rejected (for example lk-87b6d2f8, lk-a0a759a6, lk-afd86643, lk-fc4c7a16), others kept as context (lk-15e067d6, lk-1d08c8ca, lk-323308df, lk-e5dc56f7, and the laboratory definitions lk-82d346f3, lk-90369a01, lk-8652cf55). A project line on this would settle them.
- **F-gas infringement list** (lk-0344dcf5): recorded as [Q-50844db9-23c6-4c5f-9a89-e76e902fac75](../../open-questions-details.md#q-50844db9-23c6-4c5f-9a89-e76e902fac75).
- **Pools or whirlpools** (lk-e84218fd): VLAREM II art. 5.32.8.2.2.1 says "zwembad" under the hot-whirlpool heading; it is not settled which it covers.
- **Livestock-farm manure cellars**: section 5.28.2 excludes manure stores attached to livestock installations (subrubrics 9.3 to 9.8), and the article that applies to them still refers to the repealed annex 5.9. Whether annex 5.28 binds for these, the most common case for a builder, is not settled by the saved texts.
- **Wording that ends this month.** 34 reviewed propositions quote a version that ends on 10 or 31 December 2026 while the later version keeps the same wording; from 11 December 2026 and 1 January 2027 `check` will report them as ENDED. Re-pointing their evidence to the later passages is a follow-up.
- **Texts not saved:** the Codex versions of VLAREM II arts. 5.17.4.5.1 and 5.17.4.5.2 from 12 December 2026 (lk-c50f66c2), which can only be saved with VLAREM II after that date, and a machine-readable copy of art. 221, 2° and 3° of the Flemish government decree of 3 May 2019 (lk-d8b8d156). Both are listed in [texts to download](../../texts-to-download.md).

## Texts saved after the review

The two texts the review still needed were then looked for. Codex already publishes VLAREM II's versions from 12 December 2026, saved as the second, dated copy `flemish-vlarem-ii-1995-codex-2026-12-10`. Justel's text of the decree of 3 May 2019 (`flemish-environment-agriculture-amendment-decree-2019-05-03`) leaves out the tables of art. 221, so models II and III of annex III still cannot be quoted. Both propositions were updated on these texts and decided again by Fable:

| Proposition | Decision | Verdict | Note |
| --- | --- | --- | --- |
| lk-c50f66c2 | RESEARCH_REVIEWED | OK | VLAREM II arts. 5.17.4.5.1 to 5.17.4.5.4 from 12 December 2026, all claims now quoted from the consolidated text. Whether art. 5.17.4.5.3 (recognised laboratory) leaves room for the operator's own EN 15446 measurements under § 6 stays a stated open point for the competent authority or the company's advisor. |
| lk-d8b8d156 | RESEARCH_REVIEWED | OK | Art. 15 § 5 and the annex III model titles quoted; art. 221 claim limited to point I's table, with the explanatory note (not law) that the forms were adapted and an inspection-report model is new. The form field lists in its limitations still need a check against the Gazette. |

The per-batch tables follow, with each reviewer's own questions.

## Batch 0 (41 propositions)

41 RESEARCH_REVIEWED (10 after a correction), none rejected.

| Proposition | Decision | Verdict | Note |
| --- | --- | --- | --- |
| lk-00b63d79 | RESEARCH_REVIEWED | OK | Heating decree art. 8 maintenance table; frequencies, thresholds and qualifications match. Art. 2 wording ends 10 December 2026, successor unchanged and named. |
| lk-00f1ceb3 | RESEARCH_REVIEWED | CORRECTED | Airco-energy expert. "Annual" fee had no quote; added due date, indexation, and start and limit of recognition by right. |
| lk-01288f19 | RESEARCH_REVIEWED | OK | VLAREM II art. 5.17.3.1.2 §§ 3-4; every ban, exception and quantity quoted. Rubric 17.1.2 classification left open. |
| lk-017aaee7 | RESEARCH_REVIEWED | OK | Heating decree art. 12 §§ 1-3; content and outcome of first-use inspection match. |
| lk-0235126e | RESEARCH_REVIEWED | OK | Refrigeration company recognition conditions match. Art. 32 § 3 (art. 8 general conditions) not quoted, no claim contradicted. |
| lk-030d6808 | RESEARCH_REVIEWED | CORRECTED | "New" and "existing" appliance definitions match. Added art. 7 § 1 quote for the inspection that "new" triggers. |
| lk-03573a75 | RESEARCH_REVIEWED | OK | Rubric 2.2.2 M2 codes from 3 November 2026 match art. 41, 11° of the decree of 1 October 2026. |
| lk-07072692 | RESEARCH_REVIEWED | OK | Heating decree scope and definitions match; art. 2 points unchanged from 11 December 2026. |
| lk-07f39584 | RESEARCH_REVIEWED | OK | VLAREM II art. 5.16.8.7 natural-gas refuelling rules; each has a quote. |
| lk-0a2b09e7 | RESEARCH_REVIEWED | CORRECTED | Charging installations: distances and ventilation match. Added art. 6.13.1.1, 4° quote for the 10 kW scope. |
| lk-0ae9b6ff | RESEARCH_REVIEWED | CORRECTED | Buried LPG tanks: distances and checks match. Added point 1° quote for the code of good practice. |
| lk-0b610e80 | RESEARCH_REVIEWED | CORRECTED | Public lists of recognised persons. Added quote for the waste division; unquoted art. 6 categories now named in a limitation. |
| lk-0bc81173 | RESEARCH_REVIEWED | CORRECTED | Drilling company recognition. Added quote tying art. 25/3 to drilling companies, and yearly indexation of fee base amounts. |
| lk-0cac25e5 | RESEARCH_REVIEWED | OK | Art. 5.53.4.8: ninety days, 30,000 m3 a year threshold and data to send match. |
| lk-1054aa7f | RESEARCH_REVIEWED | OK | Art. 5.53.6.1.4 construction dewatering meters; matches quotes. |
| lk-105bb45a | RESEARCH_REVIEWED | OK | DABM art. 3.7.1 accidental emissions: notify, warn, limit. No later version in the saved copy. |
| lk-14e59202 | RESEARCH_REVIEWED | OK | Art. 6.8.1.2: CFC and halon ban, EN 378, 500 W exclusion match. |
| lk-15e067d6 | RESEARCH_REVIEWED | OK | Laboratory report marking and keeping terms match. Duty is the laboratory's; kept as context. Opus had rejected it. |
| lk-19e8ad1c | RESEARCH_REVIEWED | OK | Protection-zone definitions match both the 2025 amending decree and consolidated art. 1.1.2. |
| lk-1d08c8ca | RESEARCH_REVIEWED | CORRECTED | Signing of soil expert reports matches. Added quote naming the OVAM division. Duty is the expert's; Opus had rejected it. |
| lk-1e6df3ba | RESEARCH_REVIEWED | OK | Controllable drainage for drainages built or renewed from 1 July 2025 matches. |
| lk-1f5ade70 | RESEARCH_REVIEWED | OK | Enforcement decree arts. 2, 10° and 6: who can be a supervisor. No company duty. |
| lk-2183b719 | RESEARCH_REVIEWED | CORRECTED | Chimney sweep and flue order match. Added quotes for the user, solid-fuel professional and technician recognition; fixed a typo. |
| lk-2198d7e2 | RESEARCH_REVIEWED | OK | Scope of chapter 6.13; five installation kinds and thresholds match, including building-site transformers. |
| lk-21e9ab0d | RESEARCH_REVIEWED | OK | Art. 4.1.9.5.1 § 1 from 3 November 2026: information to the prevention committee, 1 April date. |
| lk-21ff0c6f | RESEARCH_REVIEWED | OK | Art. 5.61.2 § 3: excavated soil supply and removal only 7:00 to 19:00 unless permit differs. |
| lk-253a81e8 | RESEARCH_REVIEWED | CORRECTED | Refrigeration technician. Added art. 58/1 § 4 quote for the activities and art. 17/1 b) to d) for categories II to IV. |
| lk-27ec93fb | RESEARCH_REVIEWED | OK | Noise, vibration and light measurement by supervisors matches. Sets no limit itself. |
| lk-28f3c7d0 | RESEARCH_REVIEWED | OK | Art. 5.61.2 § 4 register entries match. Source says "aangevoerde" under removal, rendered faithfully. |
| lk-290a6499 | RESEARCH_REVIEWED | OK | Art. 6.9.1.1ter: ban below 2.5 m in type I and II protection zones, piezometers excepted. |
| lk-2a600532 | RESEARCH_REVIEWED | OK | Art. 5.53.5.2: two days' notice of constructing or filling a groundwater extraction. |
| lk-2c2378f8 | RESEARCH_REVIEWED | OK | Heating decree art. 15 §§ 1, 2, 5: reports, certificates, one-year duplicate. Art. 2 successor named. |
| lk-32225c9f | RESEARCH_REVIEWED | OK | Recognition needed to maintain and to issue reports or certificates matches arts. 13 § 5 and 15 § 6. |
| lk-323308df | RESEARCH_REVIEWED | OK | Category 2 landfill may accept non-asbestos rubble. Binds the landfill operator; kept as context. Opus had rejected it. |
| lk-3252d8e5 | RESEARCH_REVIEWED | OK | Silt trap and hydrocarbon separator, inert-waste exception and 4,000 t threshold match. |
| lk-32b7c52c | RESEARCH_REVIEWED | OK | Three VLAREMA reporting duties as administrative infringements match annex 1, art. 24. |
| lk-33691ffe | RESEARCH_REVIEWED | OK | Art. 5.53.3.1 flow meter, pump exception, seal and one-inch tap match. |
| lk-33cdd59a | RESEARCH_REVIEWED | OK | VLAREL art. 34 use requirements for every recognised person match. |
| lk-37dc62ca | RESEARCH_REVIEWED | CORRECTED | Filling quarries and pits matches art. 5.60.2. Added art. 5.60.1 scope quote (passage has no version dates). |
| lk-38d3f58d | RESEARCH_REVIEWED | OK | DABM art. 15.7.1 appeal: thirty days, no suspension, ninety-day deemed rejection. |
| lk-39983f96 | RESEARCH_REVIEWED | OK | Art. 74 transitional rule: earlier filings handled on the classification list as filed. |

Questions for a human from this batch:

- lk-15e067d6, lk-1d08c8ca and lk-323308df were rejected by Opus because they bind a laboratory, a soil expert or a landfill operator; Fable kept them as context. Other Fable batches rejected comparable propositions (see the scope question below).
- Art. 54/1 § 2, 1° of VLAREL changes its list on 1 January 2027 (drops 5° and 15°, keeps 6°); noted in lk-00f1ceb3.
- VLAREL still cites Implementing Regulation (EU) 2015/2067 (lk-00f1ceb3, lk-0235126e, lk-253a81e8); whether it has been replaced at EU level was not checked.
- Stale limitation wording: several VLAREM II files (for example lk-01288f19, lk-0ae9b6ff) say "the archive records no effective dates" although the evidence now carries start dates; lk-33691ffe says the meter rule's reach to dewatering "was not checked" although art. 5.53.6.1.4 keeps art. 5.53.3.1 applicable.
- lk-28f3c7d0: art. 5.61.2 § 4 says "aangevoerde" in the removal entry, possibly a drafting error.
- VLAREL annex 18 amounts are base amounts; the indexed amount for a year is not in the saved text.

## Batch 1 (41 propositions)

35 RESEARCH_REVIEWED (10 after a correction), 6 REJECTED.

| Proposition | Decision | Verdict | Note |
| --- | --- | --- | --- |
| lk-39a4cde7 | RESEARCH_REVIEWED | OK | Heating decree art. 32 § 2; quotes exact and claim matches. |
| lk-3a982ea7 | RESEARCH_REVIEWED | OK | Environmental coordinator levels A/B and exemption; quotes exact. |
| lk-3adfe32a | RESEARCH_REVIEWED | OK | Drilling disciplines; VLAREL art. 6 version ends 10 Dec 2026, successor wording identical. |
| lk-3b8f2802 | REJECTED | REJECT_RECOMMENDED | Swimming pool quays: duty of the pool operator, not a construction company. |
| lk-3ce2a69f | RESEARCH_REVIEWED | OK | Geotechnical borings; the source's cross-reference to "artikel 6, 7°, c)" is outdated, stated in limitations. |
| lk-3d7bce21 | RESEARCH_REVIEWED | CORRECTED | Added evidence for the art. 6.8.1.1 exception. |
| lk-3fee5683 | RESEARCH_REVIEWED | CORRECTED | Quote extended to include who may suspend or withdraw the recognition. |
| lk-42f3425a | RESEARCH_REVIEWED | OK | Quotes exact; actor, conditions and timing match the text. |
| lk-44ed7feb | RESEARCH_REVIEWED | OK | Quotes exact; claim matches. |
| lk-4685d3e2 | RESEARCH_REVIEWED | OK | Inert-waste landfill conditions; reference value only for a construction company. |
| lk-47315b62 | RESEARCH_REVIEWED | OK | Recognition fees; versions end 31 Dec 2026, 2027 wording identical. |
| lk-47810989 | RESEARCH_REVIEWED | OK | Quotes exact; claim matches. |
| lk-481aff2f | RESEARCH_REVIEWED | OK | Quotes exact; claim matches. |
| lk-490aa784 | REJECTED | REJECT_RECOMMENDED | Swimming pool changing cabins: operator duty, out of scope. |
| lk-4c47150d | RESEARCH_REVIEWED | OK | Quotes exact; claim matches. |
| lk-4d73521c | REJECTED | REJECT_RECOMMENDED | Foil basins for manure: agricultural operator, out of scope. |
| lk-4fb45f9d | RESEARCH_REVIEWED | CORRECTED | Added evidence for series-built overfill protection (prototype test, declaration of conformity). |
| lk-5023e19c | RESEARCH_REVIEWED | OK | Quotes exact; claim matches. |
| lk-52700450 | RESEARCH_REVIEWED | OK | Quotes exact; claim matches. |
| lk-5330707d | RESEARCH_REVIEWED | OK | Quotes exact; claim matches. |
| lk-534f0f60 | RESEARCH_REVIEWED | OK | Claim matches; evidence e2 sits in a passage with no version date in the archive. |
| lk-54e86423 | RESEARCH_REVIEWED | CORRECTED | Title fixed: first derogation lifts only the diploma requirement, not the course. |
| lk-56addd26 | REJECTED | REJECT_RECOMMENDED | Reporting changes to a swimming pool: operator duty, out of scope. |
| lk-58110c8a | RESEARCH_REVIEWED | CORRECTED | Limitation replaced with what the saved text says on appeal (45 days). |
| lk-5911cf88 | RESEARCH_REVIEWED | CORRECTED | Added evidence naming the recognised refrigeration technician as actor. |
| lk-5a5fff11 | RESEARCH_REVIEWED | OK | Quotes exact; claim matches. |
| lk-5a71b8f4 | RESEARCH_REVIEWED | OK | Quotes exact; claim matches. |
| lk-5ac71299 | RESEARCH_REVIEWED | CORRECTED | Added evidence for the coordinator as actor and for the measurement task. |
| lk-5bc32aa7 | RESEARCH_REVIEWED | OK | Quotes exact; claim matches. |
| lk-5cb88eea | RESEARCH_REVIEWED | OK | Quotes exact; claim matches. |
| lk-5f0224b1 | RESEARCH_REVIEWED | OK | VLAREL art. 6 version ends 10 Dec 2026, successor wording identical. |
| lk-5f84b062 | RESEARCH_REVIEWED | OK | Quotes exact; claim matches. |
| lk-60220648 | REJECTED | REJECT_RECOMMENDED | Rubric 29.6 covers storage of over 10,000 t scrap; threshold omitted, out of scope. |
| lk-631d9121 | REJECTED | REJECT_RECOMMENDED | Rests on the 2008 enforcement decree, repealed from 1 April 2026. |
| lk-665d775a | RESEARCH_REVIEWED | CORRECTED | Added actor evidence (recognised drilling company); version ends 31 Dec 2026, 2027 wording identical. |
| lk-666b5097 | RESEARCH_REVIEWED | OK | Quotes exact; claim matches. |
| lk-66c3afb4 | RESEARCH_REVIEWED | OK | Records only that the heating decree no longer contains heating-audit text. |
| lk-68532ae2 | RESEARCH_REVIEWED | OK | Quotes exact; claim matches. |
| lk-6d2c3ccf | RESEARCH_REVIEWED | OK | Quotes exact; claim matches. |
| lk-6de98690 | RESEARCH_REVIEWED | CORRECTED | Added five evidence items for recognition by right and its conditions. |
| lk-6e64fd9e | RESEARCH_REVIEWED | CORRECTED | Added actor evidence (recognised refrigeration company). |

Questions for a human from this batch:

- lk-631d9121: a new proposition is needed from the 2025 enforcement decree's list of VLAREL infringements; the rejected one cites the repealed 2008 decree.
- lk-66c3afb4: where the heating-audit duty now sits has not been researched.
- lk-3ce2a69f: VLAREM II annex 5.53.1 ch. 4 still cites VLAREL "artikel 6, 7°, c)", which is now the fire-protection company.
- lk-47315b62: VLAREL art. 54/1 § 4, 6° and the 30-euro row of annex 18 B disagree for vehicle air-conditioning technicians (not construction-relevant).
- The decree of 1 October 2026 says it enters into force on 3 November 2026, while a limitation records Gazette publication on 20 November 2026; not checked against the Gazette.
- lk-534f0f60 e2 and lk-66c3afb4 e3 and e8 quote archive passages that carry no version date.

## Batch 2 (41 propositions)

38 RESEARCH_REVIEWED (9 after a correction), 3 REJECTED.

| Proposition | Decision | Verdict | Note |
|---|---|---|---|
| lk-6fc575bc | RESEARCH_REVIEWED | OK | DABM arts. 3.2.1, 3.2.4, 3.2.5 (from 3 Nov 2026): environmental coordinator duty quoted exactly. |
| lk-71ca146c | RESEARCH_REVIEWED | OK | VLAREM II annex 5.53.1 ch. 4: geotechnical boring and backfilling rules match. |
| lk-720dbea7 | RESEARCH_REVIEWED | OK | Art. 5.61.2 §§ 1-2: soil acceptance and weighbridge rules match. |
| lk-723bd37b | RESEARCH_REVIEWED | OK | Art. 4.1.12.2 § 3 as replaced from 3 Nov 2026: incident warning quoted exactly. |
| lk-72421ae1 | RESEARCH_REVIEWED | OK | Art. 5.53.6.1.2 § 3: meter readings; transition for activities started by 31 Dec 2026 stated. |
| lk-7252c0e8 | REJECTED | REJECT_RECOMMENDED | Quotes exact, but norms bind the swimming-facility operator only, not the builder. |
| lk-7275746f | RESEARCH_REVIEWED | OK | Annex 5.53.1 amendment note: wells backfilled only by a recognised drilling company. |
| lk-73f76e0c | RESEARCH_REVIEWED | CORRECTED | Added quotes for secured dispatch, signature and the 1993-act requester; actor reworded. |
| lk-74e7d3a0 | RESEARCH_REVIEWED | OK | DABM arts. 16.6.3ter-quinquies: nature offences and penalty ranges match; penalty-level caveat kept. |
| lk-77a37ed6 | RESEARCH_REVIEWED | OK | Art. 4.1.9.2.4 (from 3 Nov 2026): committee agreement and appointment file match. |
| lk-7822fcd6 | RESEARCH_REVIEWED | CORRECTED | Added quotes for custody/return and for the disproportionate-cost exception, which had none. |
| lk-7a0621fc | RESEARCH_REVIEWED | OK | DABM arts. 16.6.2-16.6.4: emission and waste offences, penalties, municipal route match. |
| lk-7b940a3b | RESEARCH_REVIEWED | OK | Art. 6.2.2.1.2 § 5: dewatering discharge limits and 10 m³/h rule match. |
| lk-7bc1e8a8 | RESEARCH_REVIEWED | CORRECTED | Added quotes for points 1°, 3°, 4° of art. 4.1.9.3.2 that the action restated unquoted. |
| lk-7d67a560 | REJECTED | REJECT_RECOMMENDED | VLAREL art. 55 lapse rules bind only laboratories, experts, coordinators; wrong 2027 note fixed. |
| lk-8063039a | RESEARCH_REVIEWED | OK | Art. 5.2.4.1.7 § 3: inert-landfill acceptance list and exclusions match. |
| lk-814dee65 | RESEARCH_REVIEWED | OK | DABM arts. 15.5.1-15.5.6: cost defences, 90-day claim, 60-day decision match. |
| lk-81846585 | RESEARCH_REVIEWED | CORRECTED | Added scope quote (art. 5.2.1.1 § 1, rubric 2); the actor had none. |
| lk-8241c809 | RESEARCH_REVIEWED | OK | VEKA 30-day report matches; quoted art. 2 version ends 10 Dec 2026, successor identical. |
| lk-82d346f3 | RESEARCH_REVIEWED | OK | VLAREL art. 6, 5° lab categories; wording ends 10 Dec 2026, successor lk-90369a01 named. |
| lk-834e357f | RESEARCH_REVIEWED | OK | Art. 6.2.2.1.2 §§ 3-4: wastewater/rainwater separation and priority order match. |
| lk-83cf2a32 | RESEARCH_REVIEWED | OK | Art. 5.53.6.5.2 §§ 2-3: pumping-test report within 90 days and water handling match. |
| lk-864c8646 | RESEARCH_REVIEWED | OK | Arts. 5.53.6.1/1.3-1.4: dewatering cascade for existing constructions, metering, transition match. |
| lk-8652cf55 | RESEARCH_REVIEWED | CORRECTED | Annex 3 air-lab packages match; removed the REACH/CLP register entry, which does not fit. |
| lk-86fe1719 | RESEARCH_REVIEWED | CORRECTED | Art. 55 technician lapse matches, same wording from 2027; wrong note on 2027 text fixed. |
| lk-87b6d2f8 | REJECTED | REJECT_RECOMMENDED | Quotes exact, but art. 53/3 binds only the soil remediation expert a company hires. |
| lk-895cf5b9 | RESEARCH_REVIEWED | OK | Annex 1 arts. 20-21: listed soil infringements match; fine range checked in DABM 16.6.6. |
| lk-8a116a87 | RESEARCH_REVIEWED | OK | Art. 5.55.2.7 §§ 2-3: permitted antifreeze and pre-2012 rule match. |
| lk-8a43afdf | RESEARCH_REVIEWED | CORRECTED | Transition narrowed to first and second subparagraphs, as the text says. |
| lk-8af59d96 | RESEARCH_REVIEWED | OK | Art. 4.1.9.2.3 § 3: coordinator's annual report, 1 April, five years match. |
| lk-8afd79c2 | RESEARCH_REVIEWED | OK | DABM art. 16.1.4 (from 1 Apr 2026): security measures without an offence, as quoted. |
| lk-8b3dc49e | RESEARCH_REVIEWED | OK | DABM title VI: environmental policy agreements bind federation members; quotes match. |
| lk-8d38ee07 | RESEARCH_REVIEWED | CORRECTED | Three-month margin matches; table rows added as evidence for the frequencies named. |
| lk-8efb29d3 | RESEARCH_REVIEWED | OK | DABM arts. 15.2.1-15.3.3: prevention, notification, remediation and scope condition match. |
| lk-8f0471c2 | RESEARCH_REVIEWED | OK | Art. 53/6, 10°: wording ends 31 Dec 2026; 2027 text word for word the same. |
| lk-90369a01 | RESEARCH_REVIEWED | OK | Lab categories from 11 Dec 2026; not yet in force on review date, as title says. |
| lk-9236a9be | RESEARCH_REVIEWED | OK | Omgevingshandhavingsbesluit arts. 20 and 25: entry into force and repeals match. |
| lk-92a78865 | RESEARCH_REVIEWED | CORRECTED | Gas appliance thresholds match; type C ventilation quote added; "first group" remnant flagged. |
| lk-951e3238 | RESEARCH_REVIEWED | OK | Liquid-fuel technician recognised by right; art. 32 wording unchanged from 2027. |
| lk-95df0a2e | RESEARCH_REVIEWED | OK | Annex 2.5.2 dust-deposition values match; ambient standard with no addressee, limitations say so. |
| lk-9687da64 | RESEARCH_REVIEWED | OK | Non-public LPG station rules (valve, presence, three metres) match. |

Questions for a human from this batch:

- Scope rule for hired experts: lk-7252c0e8, lk-7d67a560 and lk-87b6d2f8 were rejected as duties binding only others, while the laboratory definitions lk-82d346f3, lk-90369a01 and lk-8652cf55 were kept as reference for which laboratory a company commissions.
- VLAREL art. 55 from 1 January 2027: the Codex copy still prints the two re-recognition subparagraphs for environmental coordinators after § 2/2; whether they still apply needs the Gazette text of the decree of 1 October 2026.
- lk-92a78865: art. 5 § 1 of the heating decree still mentions "the first group (built before 1/1/1988)", which the current table no longer has; check the authentic text.
- lk-95df0a2e: an ambient dust-deposition standard with no addressee; whether it belongs in the corpus is a scope call.
- lk-8d38ee07: whether the next maintenance date counts from the due date or the actual visit is not in the text.

## Batch 3 (41 propositions)

38 RESEARCH_REVIEWED (14 after a correction), 3 REJECTED.

| Proposition | Decision | Verdict | Note |
|---|---|---|---|
| lk-97ada61c | RESEARCH_REVIEWED | OK | DABM arts. 16.6.1, 16.6.5, 16.6.6 (from 1 April 2026) read; penalty ranges and infringement conditions as quoted. |
| lk-98170aa2 | RESEARCH_REVIEWED | OK | VLAREM II art. 5.53.6.1.3 § 3 read; useful use is a permission, 20 m exclusion and tap rules as quoted. |
| lk-99dd326e | RESEARCH_REVIEWED | OK | DABM arts. 3.5.1-3.5.3 (from 3 November 2026) read; annual report and method disclosure as quoted. |
| lk-9a4da931 | RESEARCH_REVIEWED | CORRECTED | Negative claim "no asbestos recognition" removed as a claim (quote did not say it); kept as limitation. |
| lk-9aa831af | RESEARCH_REVIEWED | OK | Art. 4.1.9.2.2 § 4 (from 3 November 2026) read; thirty hours, working time and costs as quoted. |
| lk-9ad43caf | RESEARCH_REVIEWED | CORRECTED | Quote added for copies to owner; art. 6 version ends today, successors compared and identical. |
| lk-9bbb5a8f | RESEARCH_REVIEWED | OK | Art. 5.53.6.1.2 § 5 read; automatic pump control and 1 July 2026 transition as quoted. |
| lk-a0a759a6 | REJECTED | REJECT_RECOMMENDED | Quotes exact, but report content and outsourcing bind only the recognised laboratory, not a construction company. |
| lk-a13034c0 | RESEARCH_REVIEWED | OK | Gas technician GI/GII read; arts. 32 and 54/1 versions end 31 December 2026, successors identical. |
| lk-a1f28b26 | RESEARCH_REVIEWED | OK | Art. 5.53.6.1.3 §§ 4-5 read; discharge order, 200 m and 10 m³ per hour rules as quoted. |
| lk-a455b0e3 | RESEARCH_REVIEWED | OK | VLAREL art. 53/7, 3° and 4° read; leak check after top-up and five-year keeping as quoted. |
| lk-a4b54a91 | RESEARCH_REVIEWED | OK | Art. 5.16.4.4.9 read under the LPG station subsection; report before use, five-yearly renewal as quoted. |
| lk-a540a991 | RESEARCH_REVIEWED | OK | Art. 5.55.1.3 §§ 1-2 read; sealing and filling of decommissioned boreholes as quoted. |
| lk-acc31cd1 | RESEARCH_REVIEWED | CORRECTED | Quotes added for the second and third exclusions of annex 4, art. 1 § 2. |
| lk-aeb558b1 | RESEARCH_REVIEWED | CORRECTED | Three-month report holds; limitation added: infringement list names the groundwater-advice entity as recipient. |
| lk-afa2ca0f | RESEARCH_REVIEWED | OK | Art. 5.53.1.2 read; code of good practice and recognised drilling company as quoted. |
| lk-afd86643 | REJECTED | REJECT_RECOMMENDED | Quotes exact, but art. 37 binds only the recognised noise expert, whom a company hires. |
| lk-b35272e3 | RESEARCH_REVIEWED | CORRECTED | Quote added for the art. 25 sentence that gives the 1 April 2026 date. |
| lk-b6328a49 | RESEARCH_REVIEWED | OK | Art. 5.17.1.4 read; AREI, zoning plan and the possibly historical art. 105 reference disclosed. |
| lk-b6d9ee0b | REJECTED | REJECT_RECOMMENDED | Values exact, but ambient-air standards for authorities; no company duty, risk of reading as a site limit. |
| lk-b7107d8b | RESEARCH_REVIEWED | CORRECTED | Definition of "new appliance" lacked a quote and named an unquoted date; quote added, date removed. |
| lk-b7de45d7 | RESEARCH_REVIEWED | CORRECTED | Quote added for the sentence that makes a breach of the listed rows an infringement. |
| lk-b8e9c03e | RESEARCH_REVIEWED | OK | Art. 5.53.6.1.2 § 4 read; observation wells per 150 m and 400 m as quoted. |
| lk-ba0dc8f6 | RESEARCH_REVIEWED | OK | Art. 5.53.6.1.6 read in full; sampling, parameters and exemptions as quoted. |
| lk-bbe07675 | RESEARCH_REVIEWED | CORRECTED | Quote added for the meaning of letter B in column 5; M2 codes and 1 July 2028 hold. |
| lk-be47b4a6 | RESEARCH_REVIEWED | OK | DABM Title XV cost articles read; liability, writ, privilege, five-year recovery as quoted. |
| lk-beb49ef9 | RESEARCH_REVIEWED | OK | Art. 5.53.4.6 § 1 and scope art. 5.53.4.1 § 1 read; not construction dewatering, as stated. |
| lk-c0994462 | RESEARCH_REVIEWED | OK | Heating decree art. 13 read in full; art. 2 version ends today, successor differs only in 5°. |
| lk-c20c00dd | RESEARCH_REVIEWED | OK | VLAREL annex 3 package codes quoted exactly; reference data for analyses a contractor orders. |
| lk-c2dd01e9 | RESEARCH_REVIEWED | OK | DABM arts. 3.3.1 and 3.3.3 (from 3 November 2026) read; management system and costs as quoted. |
| lk-c3417750 | RESEARCH_REVIEWED | CORRECTED | Inspection-body claim rested on a quote that did not name it; art. 58/1 § 1 sentence added. |
| lk-c38afa0f | RESEARCH_REVIEWED | CORRECTED | Actor narrowed to non-Flemish authorities; "takes effect after ratification" became "is ratified"; date quote added. |
| lk-c3acfe3f | RESEARCH_REVIEWED | OK | Art. 5.16.4.4.8 §§ 1-2 read; hot-work conditions at LPG stations as quoted. |
| lk-c614948d | RESEARCH_REVIEWED | CORRECTED | Quotes added for the actor and for the designated inspection body (art. 58/1 § 2). |
| lk-c6648bfa | RESEARCH_REVIEWED | OK | DABM arts. 5.4.9, 5.4.10 and operator definition read; duty of care as quoted. |
| lk-c67d3364 | RESEARCH_REVIEWED | OK | Heating decree art. 6 read; solid-fuel good and safe working order as quoted. |
| lk-c86937ce | RESEARCH_REVIEWED | OK | Heating decree art. 10 § 2 read; three months and new certificate as quoted. |
| lk-c9826de5 | RESEARCH_REVIEWED | OK | VLAREM II art. 1.3.1.1 and VLAREL arts. 103, 105 read; no sampling without recognition, as quoted. |
| lk-c99c7e32 | RESEARCH_REVIEWED | CORRECTED | Quote for art. 6, 7°, a) added; art. 6 version ends today, successors compared and identical. |
| lk-c99d38d4 | RESEARCH_REVIEWED | OK | Arts. 7 § 3, 10 § 1 and 2, 34° read; art. 2 version ends today, successor identical for 34°. |
| lk-c9f8fc3f | RESEARCH_REVIEWED | CORRECTED | Opening sentence of art. 16.1.1 § 1 added as quote for implementing decrees and imposed obligations. |

Questions for a human from this batch:

- Versions ending this month: lk-9ad43caf, lk-b7107d8b, lk-c0994462, lk-c99c7e32 and lk-c99d38d4 quote wording that ends on 10 December 2026, lk-a13034c0 wording that ends on 31 December 2026. The successor wording is identical; their limitations say no successor proposition is needed, while the workflow README asks for one where the rule changes. Decide whether to re-cite the new versions.
- Scope: lk-a0a759a6, lk-afd86643 and lk-b6d9ee0b are accurate but bind a laboratory, an expert or the authorities; they can be re-proposed unchanged if such duties should be kept as reference.
- lk-aeb558b1: VLAREM II art. 4.1.5.4 names the VMM entity for "lucht" as recipient; the enforcement decree's infringement list names the one for "grondwateradvisering". Check the official text.
- lk-98170aa2, lk-9bbb5a8f, lk-a1f28b26, lk-b8e9c03e and lk-ba0dc8f6 still say rubric 53.2 "is in VLAREM I and was not checked"; it is in the classification list saved with VLAREM II and was read in this review (row dated 3 November 2026 to 25 September 2027). The limitation was left as it was.

## Batch 4 (40 propositions)

37 RESEARCH_REVIEWED (15 after a correction), 3 REJECTED.

| Proposition | Decision | Verdict | Note |
| --- | --- | --- | --- |
| lk-cc9c7408 | RESEARCH_REVIEWED | CORRECTED | VLAREL 53/6, 11° GPS rule, from 1 January 2027 only; actor quote added. |
| lk-cdf3b74b | RESEARCH_REVIEWED | OK | Dewatering return duties, 200 m/500 m/6 m/75%, exact; the exemption for older permits requires a start by 31 December 2026. |
| lk-cfbfe2ea | RESEARCH_REVIEWED | OK | Enforcement annex 1 art. 24 rows exact; the listed exemption sentence stays an open oddity. |
| lk-d359aa45 | REJECTED | REJECT_RECOMMENDED | Only names a laboratory measuring method for asbestos discharges; nothing for a company to act on. |
| lk-d4d29b2f | RESEARCH_REVIEWED | OK | Central heating decree art. 8 user duties, exact; version from 2016, the only one saved. |
| lk-d504a903 | RESEARCH_REVIEWED | OK | VLAREL art. 41 coordinator training and conflicts; ends 31 December 2026, as the title says. |
| lk-d59ca806 | RESEARCH_REVIEWED | OK | Enforcement annex 1 art. 12 rows on five-year retention and annual report, latest version. |
| lk-d5af63bf | RESEARCH_REVIEWED | OK | VLAREM II 5.53.2.2 level measurement and observation tube, exact. |
| lk-d6747785 | RESEARCH_REVIEWED | CORRECTED | Actor was "owner and installer"; the text names the operator (§ 1), now quoted. |
| lk-d885f416 | RESEARCH_REVIEWED | CORRECTED | VLAREL recognition procedure, 90 + 30 days; quote naming the leading official added. |
| lk-d89a8541 | RESEARCH_REVIEWED | CORRECTED | VLAREL 53/7 and annex 21 equipment; opening line naming the refrigeration company added. |
| lk-d8b8d156 | RESEARCH_REVIEWED | CORRECTED | Art. 15 § 5 exact; actor now rests on § 6. Form field lists in limitations remain unchecked. |
| lk-d9bbe379 | RESEARCH_REVIEWED | OK | DABM screening and assessment duty of the permit applicant, ninety-day decision, exact. |
| lk-d9e145c3 | RESEARCH_REVIEWED | OK | Flue-gas analyser requirements and two-yearly calibration, exact. |
| lk-da7e7b51 | RESEARCH_REVIEWED | CORRECTED | VLAREL art. 54 suspension and withdrawal; quote naming the leading official added. |
| lk-dd0cf62c | RESEARCH_REVIEWED | OK | LPG station filling bans and 120-litre exception, exact; narrow relevance (own fleet station). |
| lk-de557c70 | RESEARCH_REVIEWED | OK | Fire permit above 400 °C, smoking ban, extinguisher ratio, Synergrid exception, exact. |
| lk-dfa51f10 | RESEARCH_REVIEWED | CORRECTED | Enforcement annex 1 art. 25, two-month report; "is an infringement" opening sentence added as evidence. |
| lk-dfab9e5d | RESEARCH_REVIEWED | OK | Coordinator insurance § 6; same wording in the consolidated VLAREM II from 3 November 2026. |
| lk-e258fab1 | RESEARCH_REVIEWED | CORRECTED | VLAREL 53/6, 1° to 6°; wording ends 31 December 2026, repeated in 2027; actor quote added. |
| lk-e42e3712 | RESEARCH_REVIEWED | CORRECTED | Title said 3° to 7°, content is 3° to 6°; version periods, actor evidence and new-period quote fixed. |
| lk-e5dc56f7 | RESEARCH_REVIEWED | CORRECTED | Reverses Opus's rejection: the rule names the executor of remediation works; REG-21d350fa added. |
| lk-e8766b27 | RESEARCH_REVIEWED | CORRECTED | Outdoor-heater definition exact; limitation added that the consolidated art. 1.1.2 versions carry it unchanged. |
| lk-ea14b4b9 | RESEARCH_REVIEWED | OK | Art. 5.29.0.6 open-air exception; the sentence follows § 1 directly in the saved text. |
| lk-eb610da3 | RESEARCH_REVIEWED | OK | Permanent dewatering: observation well, automatic pump control, 1 July 2026 transition, exact. |
| lk-ec132c39 | RESEARCH_REVIEWED | OK | Class 1 dangerous-products register, exact; the one-month ambiguity is kept open. |
| lk-ec4a8a8a | RESEARCH_REVIEWED | OK | Dewatering discharge limits into surface water, exact. |
| lk-ee1a482c | RESEARCH_REVIEWED | CORRECTED | Title gave one date for wordings that end 10 or 31 December 2026; periods now stated. |
| lk-ef8e8038 | RESEARCH_REVIEWED | OK | M1 environmental management system by 1 July 2027, rubric 43.4, exact. |
| lk-f22a4af5 | RESEARCH_REVIEWED | OK | VLAREL art. 6, 2° technician categories; wording ends today, unchanged in the two later versions. |
| lk-f3ff72f5 | RESEARCH_REVIEWED | OK | Natural-gas filling unit rules (3 m, 1 m, 60 m³), exact; scope article undated. |
| lk-f41505b0 | RESEARCH_REVIEWED | CORRECTED | Title named transport of dangerous goods without a quote; annex IV item 8 added. |
| lk-f519654b | RESEARCH_REVIEWED | OK | Dewatering water mixture rule and rubric 53.5 permit power, exact. |
| lk-f616dfe7 | RESEARCH_REVIEWED | OK | Liquid-fuel appliance values (smoke index 1, CO 150, efficiency 90%, -5 Pa), exact. |
| lk-f8974110 | RESEARCH_REVIEWED | CORRECTED | Conductivity and chloride rule also yields to the permit; exception and quote added. |
| lk-f95167f1 | RESEARCH_REVIEWED | CORRECTED | Groundwater rows of annex 1 art. 12 exact; "is an infringement" opening sentence added as evidence. |
| lk-fae62dbf | RESEARCH_REVIEWED | OK | Noise sections 4.5.2 to 4.5.5 excluded during actual building, demolition or road works, exact. |
| lk-fb431b63 | RESEARCH_REVIEWED | OK | DABM 3.4.1 to 3.4.3 five-year retention, exact; no later version saved. |
| lk-fc4c7a16 | REJECTED | REJECT_RECOMMENDED | Art. 45 sets methods for recognised laboratories only; a construction company has no duty under it. |
| lk-fd2b359a | REJECTED | REJECT_RECOMMENDED | Paddling-pool ban binds operators of classified baths; out of scope and wrong register entry. |

Questions for a human from this batch:

- lk-e5dc56f7: reviewed where Opus had rejected it. If rules that bind only a hired expert are to stay out, reject it again (lk-d504a903 and lk-da7e7b51 would then be borderline too).
- lk-cfbfe2ea: annex 1, art. 24 lists an exemption sentence (VLAREMA art. 5.4.2, under 20 m²) as an obligation; check the authentic annex.
- lk-d8b8d156: the form field lists in its limitations were read from rendered Gazette pages and are not machine-checkable; check them before any template relies on them.
- lk-f41505b0: DABM annex IV cites old VLAREM I rubric numbers such as 53.2; reading that as construction dewatering is not verified.
- Version re-checks: lk-d504a903, lk-ee1a482c and lk-f22a4af5 quote wording that ends on 10 December 2026; lk-e258fab1 and lk-e42e3712 wording that ends on 31 December 2026.

## Batch 5 (29 propositions: VLAREM II, DABM, environmental enforcement decree, VLAREM amendments)

20 RESEARCH_REVIEWED (12 after a correction), 7 REJECTED, 2 left PROPOSED for a human.

| Proposition | Decision | Verdict | Note |
| --- | --- | --- | --- |
| lk-0344dcf5 | PROPOSED | NEEDS_HUMAN | Annex 1, art. 28 names only repealed Regulation 517/2014; both readings recorded; conflict stays for a human. |
| lk-068d02ac | RESEARCH_REVIEWED | CORRECTED | Manure silo service life and materials; added the exclusion of stores attached to livestock installations. |
| lk-0ef33276 | REJECTED | REJECT_RECOMMENDED | Only adds DABM title IX to the municipal competence list; no duty for a company; covered by lk-a2bb7b4e. |
| lk-143e0c48 | RESEARCH_REVIEWED | OK | Art. 5.38.0.3 §§ 1-4 quoted in full; § 2 hot-work and smoking ban reaches contractors in the room. |
| lk-2093728b | RESEARCH_REVIEWED | OK | Binds authorities, but names suspension of construction works as an emergency measure; from 11 December 2026. |
| lk-23148df0 | RESEARCH_REVIEWED | CORRECTED | Manure cellar base slab; added the livestock-store exclusion of art. 5.28.2.1 § 1. |
| lk-2865ad83 | REJECTED | REJECT_RECOMMENDED | Moves ambient air standards between annexes; binds authorities only. |
| lk-331b0af5 | RESEARCH_REVIEWED | CORRECTED | DABM art. 9.2.1; added the threshold paragraph as evidence e5 and fixed the condition; from 11 December 2026. |
| lk-35be9e40 | RESEARCH_REVIEWED | OK | External coordinator recognition ends 1 January 2027; arts. 51, 52, 59, 64, 75 read; the proposition says so. |
| lk-40607c35 | REJECTED | REJECT_RECOMMENDED | Ambient PM limit values for zones; not emission, site or workplace limits. |
| lk-435c7d3f | RESEARCH_REVIEWED | OK | Annex 4.2.5.1 parts A-B and art. 4.2.5.1.1 § 1 read; quotes hold. |
| lk-4c0f421c | REJECTED | REJECT_RECOMMENDED | Only changes the legal basis of air-laboratory recognition in VLAREL. |
| lk-52a2bd62 | RESEARCH_REVIEWED | OK | Closed-discharge flow meter, two-yearly check, logbook, 5% error; quotes hold. |
| lk-5630dae9 | RESEARCH_REVIEWED | OK | Covered waste storage list; reach of the art. 5.2.1.1 § 3 producer exemption left open, as stated. |
| lk-6fccfac5 | RESEARCH_REVIEWED | CORRECTED | Foil basin and manure bag; added the livestock-store exclusion. |
| lk-77734de2 | RESEARCH_REVIEWED | OK | VEKA fine EUR 500 to 10,000 on recognised heating technicians; from 11 December 2026. |
| lk-877bd244 | RESEARCH_REVIEWED | OK | Dust categories SC1-SC3 and operator's own classification; measures per category not included. |
| lk-998c645f | RESEARCH_REVIEWED | CORRECTED | Slurry store covers, chapter IV as default code; added the livestock-store exclusion. |
| lk-a2bb7b4e | RESEARCH_REVIEWED | CORRECTED | Title and action narrowed to competence for listed rules; measures are in the Kaderdecreet, not quoted. |
| lk-a4c49678 | REJECTED | REJECT_RECOMMENDED | Only replaces the supervisor reference in the central-heating decree; no duty changes. |
| lk-ac5fdc0b | REJECTED | REJECT_RECOMMENDED | Definition of ambient air for authorities' assessment; no company duty. |
| lk-aebea175 | RESEARCH_REVIEWED | CORRECTED | Manure silo safety; added the livestock-store exclusion. |
| lk-af021c3a | RESEARCH_REVIEWED | CORRECTED | Manure cellar walls and penetrations; added the livestock-store exclusion. |
| lk-bb2e65f0 | RESEARCH_REVIEWED | CORRECTED | Pool basin design rules; title limited to art. 5.32.8.2.1.2; hotel and apartment bath rule completed. |
| lk-c50f66c2 | RESEARCH_REVIEWED | CORRECTED | Title limited to the quoted new wording; scope and two-yearly check stay unquoted; from 12 December 2026. |
| lk-c6d9215f | RESEARCH_REVIEWED | CORRECTED | Reinforced concrete only in protection zones; livestock exclusion added; expert-study reach left open. |
| lk-e84218fd | PROPOSED | NEEDS_HUMAN | Art. 5.32.8.2.2.1 says "zwembad" under the hot-whirlpool heading; two readings, human decides. |
| lk-e9081024 | REJECTED | REJECT_RECOMMENDED | DABM quality-standard framework binds the Government; company bound only via conditions and permit. |
| lk-f2da9b6b | RESEARCH_REVIEWED | CORRECTED | Monitoring wells, chapter VI; added a note on the direct scope of art. 5.9.7.1 § 1. |

Fable differs from the earlier Opus reviews on lk-2093728b (Opus rejected; Fable reviewed it, as it names suspension of construction works as an emergency measure) and on the pool and explosives propositions lk-bb2e65f0 and lk-143e0c48 (design requirements a contractor carries out, or a ban that reaches anyone in the room).

Questions for a human from this batch:

- lk-0344dcf5: does annex 1, art. 28 of the enforcement decree, which names only Regulation 517/2014, cover the record-keeping duty of art. 7 of Regulation 2024/573 through its art. 37(5), or is the infringement list read strictly?
- lk-e84218fd: does art. 5.32.8.2.2.1 ("zwembad", under the hot-whirlpool heading) apply to hot whirlpools or to every swimming pool permitted after 1 October 2019?
- Annex 5.28 and livestock farms: section 5.28.2 excludes manure stores attached to installations of subrubrics 9.3 to 9.8. For those, art. 5.9.2.3 § 2 still refers to "bijlage 5.9", which the saved copy shows as repealed on 1 October 2019. Whether annex 5.28 binds for livestock-farm manure cellars, the most common case for a builder, is not settled by the saved texts.
- lk-c6d9215f: can an expert study justify a non-reinforced-concrete manure cellar inside a protection zone?
- lk-5630dae9: does the exemption of art. 5.2.1.1 § 3 for waste stored where it is produced reach the covered-storage rule of art. 5.2.1.7 § 6?
- lk-c50f66c2: the Codex versions of arts. 5.17.4.5.1 and 5.17.4.5.2 from 12 December 2026 are still to be saved; how § 6 (operator's own EN 15446 measurements) fits the new art. 5.17.4.5.3 (recognised laboratory) is unresolved.
- lk-a2bb7b4e: Codex reads "titel III titel IX" in annex 3, art. 1, 1° from 11 December 2026; check the authentic text.

