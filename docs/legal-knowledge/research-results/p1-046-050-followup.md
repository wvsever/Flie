# P1-046 to P1-050 open-item follow-up — 2026-12-09

Follow-up of [P1-046](p1-046.md) to [P1-050](p1-050.md) and their [Fable review](p1-046-050-review.md). Five Fable agents, one per batch, collected the points each batch left open, settled what the texts already saved in the repository settle, and named the official text that would settle the rest. Nothing was downloaded for this follow-up. Each corrected proposition keeps `review: null` and carries a `secondOpinions` entry (Fable, 2026-12-09, `CORRECTED`) pointing to this page. This is an AI second opinion against the saved texts, not a review decision and not legal validation.

Validation: `python3 scripts/legal-review.py check` exits 0 after the last write. Every new quote was checked as an exact substring of the re-extracted passage.

## Summary

| Batch | Propositions | Corrected from saved texts |
|---|---:|---:|
| [P1-046](p1-046.md) | 28 | 18 |
| [P1-047](p1-047.md) | 65 | 21 |
| [P1-048](p1-048.md) | 43 | 25 |
| [P1-049](p1-049.md) | 44 | 14 |
| [P1-050](p1-050.md) | 42 | 23 |
| **Total** | **222** | **101** |

The texts still needed are listed, unticked, in [texts to download](../../texts-to-download.md#from-legal-research-p1-046-to-p1-050-9-december-2026). Conflicts between sources are recorded with both readings; none is chosen. Where a conflict touches a value Flie's behaviour could depend on, the company's administrator sets the value it applies ([D-047877e9](../../decisions-details.md#d-047877e9-2593-41f5-8123-bc55b8264a28)).

## P1-046

Batch report: [P1-046](p1-046.md).

18 of the 28 propositions were corrected in place from saved texts; 10 were left unchanged (lk-0b95d760, lk-0c05ba56, lk-11ecf93e, lk-55c65946, lk-649c172c, lk-84a69e14, lk-ad9687e8, lk-c7d3488b, lk-dbbc5a2e, lk-e49a8c7c).

### Settled from saved texts

| File | What was open | Settled by (source id, passage) | Change made |
|---|---|---|---|
| lk-df01222d | Unemployment decree arts. 71/71ter not re-read | `unemployment-royal-decree-1991`, art. 71 fifth para, art. 71ter § 4 | e13–e17. The decree says "always"; "from the first day of the month" is RVA wording. Timing: 1 July 2009 and 1 January 2025. The PC 327 exception is in no saved article. |
| lk-1323b870 | Legal basis not re-read; sanction not described | Same source, art. 71 first para 4°, art. 154 | e15–e20. Exclusion of 4 to 26 weeks, doubled on repetition, 27 to 52 weeks in bad-faith cases; no sanction after an art. 71ter § 3 notification. |
| lk-2f718af8 | Legal basis not re-read; form name differs between sheets | Same source, art. 71ter §§ 3–4, art. 154 | e10–e14. The decree also names the payment institution as addressee and requires an acknowledgement. "C3E Beletsel" (T71) against "C3-Beletsel" (E74) recorded. |
| lk-f47d23e3 | Legal basis not re-read | Same source, art. 71ter § 2; `unemployment-ministerial-decree-1991` arts. 40–41 | e13–e17. Timing with the decree's "penultimate working day at the earliest" beside E74's "from the last working day" (see conflicts). Z/V/A codes rest on guidance only. |
| lk-af5f303f | Legal basis not re-read | Same source, art. 71ter § 1 third para and § 4 | e10–e11. Since 1 January 2025 the temporary revocation is worded for the fully unemployed; § 4 applies only §§ 2–3 to the temporarily unemployed, so C3E-Herroeping for them rests on guidance. |
| lk-00ca6925 | Monthly construction duty with a non-construction second employer | Same source, art. 71 fourth and fifth paras | e5–e7. "Always" is tied to employment by a PC 124 employer; for another employer the duty runs from the communicated first day of suspension. A reading. |
| lk-8994bcc6 | Legal basis not re-read | Decree arts. 71/71ter, ministerial decree arts. 40–41 | Limitation only: no saved article governs correcting an unsent card; guidance only. |
| lk-7a14b33f | Statute behind the court's withdrawal of reductions | `social-penal-code-2010`, art. 107/1/1 | e10–e16. Inserted by art. 132 of the Act of 30 May 2026, in force 1 July 2026. Intent is required for arts. 232, 234 and 235 too. The RSZ collects on behalf of the public prosecutor. |
| lk-2e4f4acd | Length of the limitation period | `social-security-act-1969`, art. 42 | e3–e6. 3 years, 10 years for fraud or false declarations, both open to interruption. |
| lk-0ca70b63 | Meaning of the DmfA performance codes | `rsz-dmfa-working-time-codification` (*not law*) | e14–e17. Code 4 is first-day bad weather in construction, 12 includes construction catch-up rest, 72 is bad-weather unemployment; 71 (economic) is not in X. |
| lk-88fa67aa | Same | Same | e10–e13. Code 4 is among the J codes, so only code 72 and code 12 days are left out. |
| lk-985397d7 | Statutory ceiling; EUR 3,500.99 against 3,571.18; 36-month boundary | `unemployment-royal-decree-1991`, arts. 111, 114 § 6, 118 § 3, 133 § 1, 4° a) | e10–e16. Ceiling C is EUR 75.8270 a day at pivot 103.14; the two amounts are index ranks 29 and 30 (Fable's arithmetic). 36 months means an interruption of at least 36 calendar months of benefit. |
| lk-ea62d999 | Statutory percentages not read | Same source, art. 114 § 6 | e7–e9. 65% force majeure, 60% otherwise, ceiling C, no family distinction. |
| lk-82b067c1 | Arts. 29 and 51 § 8 not re-read; interplay with the PC 124 agreement | `employment-contracts-act-1978`, arts. 29 and 51 § 8; `pc124-cao-2026-02-05-supplementary-unemployment-allowances` | e14–e21. The Act matches the guidance; art. 29 in force from 1 January 2024. The PC 124 agreement covers only the art. 51 § 8 indemnity. |
| lk-ca4d676b | Technical disruption: day 7 or day 8 | `employment-contracts-act-1978`, art. 49 § 1 | e6–e7. The disruption day is day 1 of seven wage days, so unemployment starts on day 8 (accident date plus 7). The manual and the Act agree. |
| lk-828acfbf | Art. 51 not re-read; wage after day 7 | Same Act, art. 51 § 7 | e5–e7. Seven days of wage; a capped "normal wage set by the King" afterwards only where neither communication was made. |
| lk-9132f0da | Legal basis not read; 2027 regional dates "not archived" | `work-rules-act-1965` arts. 6 § 1 10° b) and 14, 2° p); `annual-holidays-royal-decree-1967` art. 63; `bouwunie-building-holiday-2027` (secondary) | e8–e14. Order joint committee, works council, union delegation, workers confirmed; 2027 dates saved from Bouwunie. |
| lk-f15c361a | Annual holiday legislation not read | `annual-holidays-royal-decree-1967`, arts. 35 § 2 and 64 | e9–e12. Since 1 January 2023 a 24-month carry-over for listed suspensions, so "all 20 days by 31 December" is not absolute. |

### Texts needed

- **Royal decree of 9 July 2024** amending arts. 71, 71ter, 137, 138bis and 154 of the unemployment royal decree (numac 2024203552), https://www.ejustice.just.fgov.be/eli/besluit/2024/07/09/2024203552/justel, and the **ministerial decree of 9 July 2024** (numac 2024203551), https://www.ejustice.just.fgov.be/eli/besluit/2024/07/09/2024203551/justel. PC 327 paper-card exception (lk-df01222d) and the temporary revocation (lk-af5f303f).
- **Programme Act (I) of 24 December 2002**, title IV, chapter 7 (numac 2002021488), https://www.ejustice.just.fgov.be/eli/wet/2002/12/24/2002021488/justel. Statutory basis for the RSZ reduction propositions (lk-84a69e14, lk-11ecf93e, lk-0c05ba56, lk-7a14b33f).
- **Royal decree of 16 May 2003** implementing it (numac 2003012302), https://www.ejustice.just.fgov.be/eli/besluit/2003/05/16/2003012302/justel. Definitions of µ, ß, S and W and the fourth-quarter increase (lk-88fa67aa, lk-0ca70b63, lk-c7d3488b).
- **Royal decree of 18 July 2002** (social maribel, numac 2002022549), https://www.ejustice.just.fgov.be/eli/besluit/2002/07/18/2002022549/justel (lk-0c05ba56).
- **Programme Act of 27 December 2004** (numac 2004021170) and the **Act of 22 December 2008** (I) (numac 2008021119). Hiring-linked reductions (lk-0b95d760).
- **Programme Act of 30 May 2026, art. 132 and following**: the saved `programme-act-2026` holds arts. 124–131 only (lk-7a14b33f).
- **Annex III to the royal decree implementing the Income Tax Code 1992** (withholding scales), via FisconetPlus: the 26.75% withholding on temporary-unemployment benefits (lk-ea62d999).
- **FOD WASO page with the indexed art. 29 allowance amounts**, *not law* (lk-82b067c1).
- **RSZ DmfA wage codes page** and **RSZ restructuring request form**, *not law* (lk-88fa67aa, lk-0b95d760).
- **A PC 124 decision on the 2027 building holiday** under art. 63 of the royal decree of 30 March 1967, if one exists; `pc124-building-holiday-2027` is EXISTENCE_UNCONFIRMED (lk-9132f0da).

### Conflicts between sources

- **Earliest day to confirm and send the eC3.2 (lk-f47d23e3).** Art. 71ter § 2, third paragraph, applied by § 4: "ten vroegste de voorlaatste werkdag van de maand" (penultimate working day). RVA sheet E74 (update 1 July 2026, *not law*): "Vanaf de laatste werkdag van de maand". Both are recorded; neither is chosen. It affects Flie only if an optional reminder is built.
- **Guidance beyond the decree (lk-af5f303f, lk-df01222d):** the temporary revocation via C3E-Herroeping and the PC 327 paper-card exception appear in T71/E74 but not in the saved consolidated decree.
- **Not a conflict:** the wage ceilings EUR 3,500.99 and EUR 3,571.18 are the same statutory ceiling C at two index ranks.

### Product questions for Flie

- **Retention (lk-2e4f4acd):** records supporting a target-group reduction must outlive the RSZ limitation period (3 years, 10 for fraud, both interruptible): a company-set retention value rather than a constant in Flie.
- **Time records and temporary unemployment (lk-1323b870, lk-df01222d):** a PC 124 worker must always keep the eC3.2, and not recording work before it starts can cost 4 to 52 weeks of benefits. Should an optional, company-enabled reminder at check-in exist? A Flie check-in or a Dimona never replaces the worker's own entry.
- **Office recall on an unemployment day (lk-2f718af8):** the worker must notify the unemployment office and the payment institution immediately; should an office-side hint appear when a worker planned on economic unemployment is recalled near month end?
- **Missing communications (lk-828acfbf):** should unvalidated temporary-unemployment days carry a field "communication sent, confirmed by the company"? Never a block or a claim of filing.
- **Company closure setting (lk-9132f0da, lk-f15c361a):** the dates bind through the work rules, and the 24-month carry-over means a "holiday must be taken by 31 December" warning must not be absolute.
- **Restricted identifiers (lk-e49a8c7c):** any NISS export for the RVA portal upload still needs a separate privacy decision.

### Still open

- The NISS format in the portal upload (lk-e49a8c7c): only a screenshot in the saved manual.
- Who pays for the days after the seventh when only the prior communication is missing (lk-828acfbf): a case-law question.
- Whether the art. 49 seven days are calendar days, and how the portal validates the date (lk-ca4d676b).
- What art. 38 § 1, second and fourth paragraphs of the Act of 29 June 1981 cover (lk-7a14b33f).
- Whether the PC 124 agreement of 5 February 2026 leaves the art. 29 allowance with the employer (lk-82b067c1): to confirm against the saved Gazette annex `pc124-supplementary-unemployment-cao-binding-2026-10-22`.
- The dates on which each pivot index was reached (lk-985397d7).
- Securex's "notify the social inspection" and "preferably by 31 December" for the work rules (lk-9132f0da).
- The commencement of the 60%/65% rates on 1 January 2024 (lk-ea62d999).

## P1-047

Batch report: [P1-047](p1-047.md).

21 of the 65 propositions were corrected in place from saved texts; each has new verified evidence (every quote checked as an exact substring of the re-extracted passage) and a `secondOpinions` entry (Fable, 2026-12-09, CORRECTED, `docs/legal-knowledge/research-results/p1-046-050-followup.md`). The other 44 files are untouched. All keep `id` and `review: null`; files were formatted with prettier. Nothing was downloaded, archived or committed.

One finding to flag first: Justel's footnotes in the Social Penal Code and article 64 of the Act of 16 March 2026 disagree on commencement dates for several articles (see Conflicts).

### Settled from saved texts

| File | What was open | Settled by (source id, passage) | Change made |
|---|---|---|---|
| lk-79fc0b3b (SPC art. 183/1) | 11 April 2026 vs 1 September 2026 within the same Act | `social-criminal-law-amendment-act-2026-03-16`, arts. 45 and 64, header | Timing rewritten: trafficking-victim exemption (art. 45, 2°) 11 April 2026; "opzettelijk" (art. 45, 1°) with the new Criminal Code, 1 September 2026 per Justel. Not a discrepancy. |
| lk-0393a23b (SPC art. 175/1 § 8) | Date of the § 8 amendment not checked | same Act, arts. 40 and 64 | Timing now gives both dates (footnote 11 April 2026; art. 64 with the new Criminal Code). Limitation records the conflict. |
| lk-9635572e (SPC arts. 110/1, 115/1) | Wording replaced by "opzettelijk" unknown; art. 101 amounts as extracted only | same Act, arts. 21, 31, 33 | Timing: "wetens en willens" was replaced; amounts confirmed against the Act. Limitation narrowed to what is still open (the 2025 Act). |
| lk-997196a6 (SPC arts. 110, 115) | Marker [2] of the one-euro floor "read, not quoted" | same Act, arts. 30 and 64 | New timing claim: floors replaced references to art. 85 Criminal Code, 1 September 2026. |
| lk-f9f373e8 (SPC art. 201 § 2) | Footnote (5) "not mapped to specific items" | `social-penal-code-2010`, art. 201 § 1, 1° (p-bfd51b32) | New condition: marker [5] stands only in § 1, 1° (framework of ordinary working time), not in § 2. |
| lk-511c9f9b (RD 1980 arts. 3, 3bis) | Whether the royal decrees of 22 February and 24 September 1998 are still in force | `dimona-royal-decree-2002`, art. 12quater | Condition corrected: both repealed from 1 January 2003; art. 3bis points to repealed decrees. |
| lk-3ad3a46a (RD No. 5 art. 6sexies) | "...n jaar" garbled | archived bytes of `social-documents-royal-decree-5-1978` (E9 E9 6E = "één") | Timing and limitation: one year confirmed. |
| lk-d9707a41 (RD 1980 art. 19) | Art. 16 items per exemption "not mapped" | `social-documents-royal-decree-1980`, arts. 16 and 19 (item signs checked in the archived bytes) | All four exemptions restated with their items; the daily table covers art. 16 § 1, 2°, 3°, 4° and 5°, d. Flie relevance rewritten. |
| lk-4859c3bd (RD 1980 arts. 22-25) | Start of retention for the other art. 25 documents | same source, art. 2, 2°, c to e | New timing claim: day after the end of performance of the agreement; no starting point named for annexes, home-work and immersion agreements. |
| lk-738f8d47 (RD 1980 art. 11) | Act of 6 April 1960 art. 1 "not read" | `construction-works-act-1960`, arts. 1 and 2 (updated to 1 June 2026) | New condition summarising the 25 kinds of works; exemption runs by works, not by joint committee; truncated wording of the other exemptions fixed. |
| lk-7bae5884 (SIOD checklist) | Code dated 2 June vs 6 June 2010 | `social-penal-code-2010`, title and reference to the Act of 2 June 2010 | New condition: the Code is the Act of 6 June 2010; 2 June 2010 is a separate Act. Checklist inaccuracy, no legal effect. |
| lk-2551526e (SPC art. 132) | Link to attendance registration taken from the integration register | `welfare-act-1996`, arts. 31ter to 31sexies | Condition now quotes the Welfare Act duties. |
| lk-99682bc1 (SIOD checklist) | Statutory text of chapter 5/3 "outside this batch" | `social-penal-code-2010`, art. 184/1/5 § 1 | New condition with the offence and its 1 January 2025 date. |
| lk-f203e795 (SPC art. 175) | What replaced the repealed regional versions | `foreign-workers-act-1999`, regional arts. 12 to 12/7 | New condition: Flemish, Walloon and German-speaking penalty articles with dates; 1999 Act repealed for Brussels from 1 October 2024. |
| lk-d5bd52f3 (SIOD checklist) | Legal basis of the conditions "not checked" | `programme-act-1989-12-22`, arts. 160 and 164; `part-time-deviation-control-royal-decree-1990-03-08`, art. 1 | Part-time condition traced to statute; the other three conditions remain inspection position. |
| lk-5e8a94ca (SPC art. 202) | Scope of § 1 not mapped; could an electronic notice replace posting | `work-rules-act-1965`, arts. 14 and 14bis | § 1 scope stated; new condition: both notices must be posted in the premises, no electronic alternative in the text. |
| lk-e2ea1d15 (SPC art. 107/1) | Relation to procurement exclusion grounds "not examined" | `public-procurement-act-2016`, art. 70 | New condition: an operator excluded by final court decision cannot invoke corrective measures during the exclusion. |
| lk-ff1d5e2d (SPC art. 122/1) | Level 4 case only summarised; no insertion date | `social-penal-code-2010`, p-7cc22699, p-6ba9a872 | Condition spelled out; timing added (1 May 2016). |
| lk-7a70ee11 (SPC art. 171/6) | Multiplication quoted for § 1 only | same source, p-8e81f811 | Quantity now covers § 2. |
| lk-6d162466 (SPC art. 149) | No timing for the 2022 limb | same source, p-dde65a1a | Timing added (10 November 2022). |
| lk-3c20644c (SPC arts. 106, 107) | Review noted missing elements | same source, arts. 106 §§ 1-4, 107 | Employment ban, reasoned closure, necessity and proportionality, exclusion of electronic monitoring, 2026 wording date added. |

Already settled before this run, no change: lk-01eeb078 ("vóór 1 maart").

### Texts needed

- **Act of 19 December 2025** on raising surcharges and the fine for Social Penal Code infringements with an aggravating factor (numac 2025009854, Gazette 30 December 2025): https://www.ejustice.just.fgov.be/eli/wet/2025/12/19/2025009854/justel, with its explanatory memorandum (*not law*). Settles for lk-9635572e whether the half-maximum floors apply only to intentional level 4 infringements and how they relate to arts. 110 and 115.
- **Belgian Official Gazette of 1 April 2026, p. 19627, numac 2026002190**, Dutch and French (find with `lookup gazette 2026-04-01`). Settles the art. 64 conflict below (lk-0393a23b) and confirms the dates of lk-79fc0b3b, lk-997196a6, lk-77edb521, lk-8109f285, lk-3c20644c and lk-e2ea1d15.
- **Act of 18 May 2026** amending the voluntary-overtime rules and the Social Penal Code (numac 2026201466): https://www.ejustice.just.fgov.be/eli/wet/2026/05/18/2026201466/justel. This is the "2026-05-18/09" of footnote (5) in art. 201 and of arts. 153, 154 and 157; the saved `labour-act-2026-05-18` is the other Act of that date. Confirms lk-f9f373e8.
- **Act of 15 January 2018** on various labour provisions (numac 2018200516), arts. 22 and 23 and its commencement article: https://www.ejustice.just.fgov.be/eli/wet/2018/01/15/2018200516/justel. Settles why art. 28 § 1/1 (lk-0a89f633) and art. 201 § 2, 12° (lk-f9f373e8) are "onbepaald" and which royal decree would bring them into force.
- **Brussels ordinance of 1 February 2024** on economic migration (numac 2024001045, Gazette 19 March 2024): https://www.ejustice.just.fgov.be/eli/ordonnantie/2024/02/01/2024001045/justel. Settles whether a Brussels provision replaces SPC art. 175 (lk-f203e795).
- **Royal decree of 17 June 1994** on keeping an attendance register (numac 1994012463): https://www.ejustice.just.fgov.be/eli/besluit/1994/06/17/1994012463/justel, plus Justel's list of implementing decrees of royal decree No. 5. Settles whether construction is designated under art. 4 §§ 2 and 3 (lk-22741d4b) and when the original art. 4 § 2 took effect (lk-7a1cbeb9).
- **The two other implementing decrees of the Act of 6 April 1960** that Justel lists (three in all; only the decree of 30 May 1960 is saved), via https://www.ejustice.just.fgov.be/eli/wet/1960/04/06/1960040602/justel. Shows whether the art. 1 list was changed under art. 2 (lk-738f8d47).
- **Act of 24 December 2020** on association work, art. 51 (numac 2020205617): https://www.ejustice.just.fgov.be/eli/wet/2020/12/24/2020205617/justel. Explains unmarked footnote (2) of RD No. 5 art. 1 (lk-e97c56f9). Low priority; identification of this Act is my inference from the date and footnote.
- **Justel's current pages of the royal decree of 8 August 1980 and royal decree No. 5**, to confirm no amendment after the saved consolidations (ten and six propositions carry that limitation).
- Optional: **Act of 2 June 2010** on social criminal law (numac 2010009590), only to document the checklist's date slip (lk-7bae5884).

### Conflicts between sources

- **Commencement of article 40 of the Act of 16 March 2026 (SPC art. 175/1 § 8).** Reading A: Justel's footnote in the consolidated Code, 11 April 2026 (`social-penal-code-2010`, p-7259d611). Reading B: article 64 of the Act as saved from Justel lists article 40 among the provisions entering into force with the new Criminal Code, which Justel dates 1 September 2026 (`social-criminal-law-amendment-act-2026-03-16`, p-439bc5a4). Justel's footnotes for arts. 40 to 44 look shifted against art. 64: 40, 42 and 43 carry 11 April although listed; 41 and 44 carry 1 September although not listed; art. 7 likewise. No Flie behaviour depends on it, so it is documentation only; I did not choose.
- Not a conflict, but a regional difference: the federal written-declaration exemption of SPC art. 175/1 § 5 (lk-4bde2fc1) is narrower in the Flemish art. 12/4 of the Act of 30 April 1999, which also requires due care when appointing the subcontractor. lk-4bde2fc1 was not changed.

### Product questions for Flie

- **Time records as the art. 19 table.** The per-worker daily table of hours or absence reason replaces the days-worked, inactivity-with-reason and daily-hours entries of the individual account. If a company uses a Flie export as that table, it is kept with the individual accounts for five years and a copy goes to the worker before 1 March.
- **Retention.** That five-year period runs from the end of the keeping period of the individual account, and former employers stay bound (RD No. 5 art. 2). It interacts with Flie's retention and erasure settings for time records.
- **Part-time workers.** Programme Act 1989 art. 164 lets a time-tracking system replace the deviation document under conditions (start, end and breaks recorded at the moment they occur; consultable by worker and inspectors; union delegation rights). Whether Flie time records should meet these is open.
- **Schedule notices.** Work Rules Act arts. 14 and 14bis require posting in the premises; a planning notice in Flie does not replace it.
- **Temporary unemployment and authorised absence.** The inspection wants a writing with the reason for each authorised-absence day, requested by the worker. Whether a Flie absence request should be designed to serve as that writing is open (guidance, *not law*).
- **Data location and inspection access.** SPC arts. 28 and 31 reach data accessible from the company's premises, also when stored abroad; an inspection export or read-only access remains a design option. The future art. 28 § 1/1 is not in force.
- **Attendance registration.** Welfare Act arts. 31ter to 31sexies are now quoted in lk-2551526e; Flie check-ins must never be presented as that registration.
- **Special personnel register.** The construction exemption follows the works of the 1960 Act, not PC 124 membership; Flie should not present site attendance as a special personnel register either way.

### Still open

- Legal basis of the three non-part-time "authorised absence" conditions of the SIOD checklist (lk-d5bd52f3): no statutory text found in the saved sources.
- Which forms carry the career-break data of SPC art. 150 (lk-d8af65ba): an RVA forms question, not a legal text.
- Present name of the inspectorate and any electronic channel for the notices of RD 1980 arts. 18 and 22 (lk-b4552a84, lk-4859c3bd): the decree still names the Ministry of Employment and Labour; only the saved FPS contact page (*not law*) names the current service.
- French and German texts of the Social Penal Code and amendments published after 1 June 2026: not checked for any of the 44 Code propositions.
- The generic limitation "dates from Justel footnotes, not checked against the Gazette" stays on the 44 Code propositions; only the Act of 16 March 2026 was compared.


## P1-048

Batch report: [P1-048](p1-048.md).

25 of the 43 propositions were corrected in place from saved texts; the other 18 are unchanged. New or rewritten limitations contain "9 December 2026 follow-up:".

### Settled from saved texts

| File | What was open | Settled by (source id, passage) | Change made |
|---|---|---|---|
| lk-7cf34716, lk-26f40e4d (Social Penal Code art. 233) | Wording before 1 September 2026 not read; was intent new? | `social-criminal-law-amendment-act-2026-03-16`, arts. 56 and 64 | Timing rewritten: "wetens en willens" was replaced by "opzettelijk", so intent was already an element. |
| lk-851e9ada, lk-9f7197ed (art. 234) | Same | Same Act, arts. 57 and 64 | Same correction. |
| lk-1adcd478, lk-26f40e4d, lk-7cf34716, lk-851e9ada, lk-9f7197ed, lk-4926044d | Earlier art. 101 not read; amounts exclude surcharge decimes | `subcontracting-act-2024-05-15`, art. 45; `criminal-surcharges-act-1952-03-05`, art. 1; 2026 Act, arts. 2 and 21; `social-penal-code-2010`, art. 102 | Timing claim with the pre-September 2026 amounts (level 2: 50-500 / 25-250; level 3: 200-2,000 / 100-1,000; level 4: 600-7,000 / 300-3,500). Quantity claim on the surcharge: "2,5 opdecimes" replaced "negentig decimes". The factors 1.25 and 10 are Fable's arithmetic and give equal totals. |
| lk-1adcd478 (art. 209) | Inspector powers arts. 23-39 not read | `social-penal-code-2010`, art. 28 (incl. future § 1/1) | Inspectors may demand all information carriers with social or legally required data, including those reachable by IT system from the workplace; resisting is obstruction. Future § 1/1 commencement "onbepaald". |
| lk-0d20bd67 (Temporary Work Act art. 31 §§ 2-4) | Criminal sanction not read | `social-penal-code-2010`, art. 177 § 1 | Level 3 for provider and user, fine multiplied per worker, level 4 on concurrence. |
| lk-92d528b7 (art. 20quater) | No sanction recorded | `social-penal-code-2010`, arts. 176 § 3, 5° and 177 § 2 | Level 2 for the user who does not inform the agency or employer; electronic notice accepted. |
| lk-3d5fe835 (art. 8) | Act of 18 May 2026 not compared | `labour-act-2026-05-18`, art. 26 | § 2 first paragraph and § 3, 1° repealed; the consolidation already includes it; three cumulative conditions remain. |
| lk-e3535fea (art. 8bis) | Room for daily contracts in PC 124 | `pc124-agency-work-binding-2015-10-26`, arts. 11, 15, 17 | No one-day agency contract in construction; breach gives an open-ended contract with the user and a 12-month bar; agreement of indefinite duration from 1 October 2014. |
| lk-c6511ff1 (arts. 20, 21, 23) | PC 124 agreement still in force? Relation to art. 23? | Same decree, arts. 3 and 17; `social-penal-code-2010`, art. 176 § 3, 1° | Indefinite duration, predates art. 23 of 2018, restricts cases without a general ban; level 2 sanction. Compatibility with art. 23 stays open. |
| lk-ae6219ed (art. 1) | NLC agreement no. 108 not read | `nar-cao-table-2026-04`; PC 124 agreement art. 12 | Agreement no. 108 identified (16 July 2013; amended by 108/2). No agency workers on work of temporarily unemployed crew, none for six months after collective dismissal. |
| lk-63945f78 (portal: electronic notices) | Statutory rules not read | `rva-communications-royal-decree-2011`, arts. 1ter, 2, 3; `employment-contracts-act-1978`, art. 50 | Statutory basis, exception (three registered-letter or fax cases), cancellation window of art. 1ter. |
| lk-c164663d (portal: valid suspension) | Rested on guidance alone | `employment-contracts-act-1978`, arts. 49, 50, 51 | Wage duties: six days (art. 49), the suspended days (art. 50), seven days plus a capped wage (art. 51). The Act speaks of a wage duty, not invalidity. |
| lk-4735cff0 (unemployment decree art. 48) | Act of 6 April 1960 not read | `construction-works-act-1960`, arts. 1, 3, 4 | Listed construction works barred on Saturday rest days, Sundays and public holidays; art. 3 exclusions; art. 4, 1° repealed from 1 June 2026. |
| lk-6ed06e9e (art. 28) | Art. 9 of the 2001 decree not read | `working-time-definitions-royal-decree-2001`, art. 9 | Art. 9 defines full-time by hours alone; art. 28 adds the full-week wage. |
| lk-ab054304 (arts. 57, 59) | Implementing ministerial articles | `unemployment-ministerial-decree-1991`, arts. 34, 35 | Only arts. 34 and 35 concern the temporarily unemployed; no duty to accept suitable work elsewhere found. |
| lk-c30bb3f4 (arts. 43, 66, 69) | Regulation 883/2004 not read | `regulation-883-2004` and its 2026 consolidation, art. 65(1) | A partially unemployed frontier worker gets benefits from the competent State as if residing there. |
| lk-a9bf747c (art. 46 § 2) | Implementing decree of art. 27 not identified | `bad-weather-wages-royal-decree-1981`, art. 1bis; `employment-contracts-act-1978`, art. 27 | The 1981 decree is that decree; wage only for the worker who could start and cannot continue; "cannot start means no wage" is an a contrario reading. |
| lk-9e2d08dc (art. 55) | PC 124 rest days not analysed | `pc124-rest-days-cao-binding-2023-01-08`, art. 5 § 1 | Rest days suspend the contract and give a flat-rate allowance equal to the unemployment benefit plus the Constructiv supplement; "paid rest days" remark removed. |
| lk-dd6ff8da (arts. 37, 38, 41) | Conversion into working days not read | `unemployment-ministerial-decree-1991`, art. 7 | 78 days per full quarter; A/R × 6; part-time formula. |
| lk-f5ba7c1a (arts. 30, 33, 42bis) | Transitional rules not read | `programme-act-2025-07-18`, arts. 207, 212 | Rights acquired before 1 March 2026 kept at most until 30 June 2030; Constitutional Court judgment 96/2026 noted. |
| lk-cc8ee435 (art. 52bis) | Reform timing | `programme-act-2025-07-18`, arts. 118, 208 | The six-month option applies to jobs left after 28 February 2026. |
| lk-738beed9 (art. 71ter) | RVA practice not checked | `rva-infoblad-t71-control-card` (*not law*) | T71 says always mark work before it starts and mentions no employer-register exemption, matching § 4. |
| lk-620cc963 (arts. 44, 45) | Ministerial rules on voluntary activity | `unemployment-ministerial-decree-1991`, art. 18 | Exception added. |

### Texts needed

- **National Labour Council agreement no. 108 of 16 July 2013**, coordinated with no. 108/2 (cnt-nar.be). Procedure and proof of need for flexibility, and art. 11 on daily contracts (lk-ae6219ed, lk-e3535fea, lk-c6511ff1, lk-1a8dd339).
- **FOD WASO agreement search for PC 124**, entry 125614/CO/124 and any later agency-work agreement (*register, not law*) (lk-c6511ff1, lk-e3535fea).
- **PC 322 agreements on agency workers' pay at construction users**, and Constructiv rules (lk-07d042c8, lk-f0e8b51a).
- **Special Act of 8 August 1980, art. 6 § 1, IX**, as amended by the Special Act of 6 January 2014: which authority's version of arts. 36quater and 79bis applies per region (lk-c8aef8b9, lk-c22859ae, lk-a1937daa).
- **Constitutional Court judgment no. 96/2026 of 10 September 2026** (Gazette 13 November 2026): scope of the annulment of art. 212 § 1 of the Programme Act of 18 July 2025 (lk-f5ba7c1a).
- **Acts of 14 August 2021, 4 July 2021 (art. 29) and 23 December 2021 (art. 2/1)** on epidemic measures (lk-4926044d). Low priority.
- **Earlier Justel versions** of Temporary Work Act arts. 8 and 20quater and of art. 4, 1° of the Act of 6 April 1960 (lk-3d5fe835, lk-92d528b7, lk-4735cff0). Low priority.
- **Act of 29 February 2024 introducing Book I of the Penal Code**: what "opzettelijk" now means in arts. 233-234.
- **NLC agreement no. 82 and the Act of 5 September 2001** on outplacement (lk-cc8ee435). Low relevance.
- **An RVA instruction on correcting and cancelling temporary-unemployment notices**, if one exists (*not law*) (lk-63945f78).

### Conflicts between sources

- **Cancelling the first-day notice for economic reasons (lk-63945f78).** The royal decree of 14 November 2011, art. 1ter, third paragraph, allows it only from the fifth working day before the first day of suspension to the working day after it. The social-security portal page (*not law*) says modification or cancellation is possible until the 15th of the month after the first unemployment day. For bad weather the decree sets no cancellation period. Both readings are recorded; the decree is the legal instrument.
- **Channel of the notices (lk-63945f78).** The portal says they "must" be sent electronically; art. 3 of the same decree keeps a registered letter or fax in three cases. A difference of completeness; Flie's behaviour does not depend on it.
- **Tension, not a conflict (lk-c6511ff1):** the 2014 PC 124 agency-work agreement limits agency work to three cases, while art. 23 of the Temporary Work Act (from 9 April 2018) forbids clauses imposing a general sector ban.

### Product questions for Flie

- **Inspection and data location:** Social Penal Code art. 28 gives inspectors access to legally required records reachable by IT system from the workplace, and a future § 1/1 will oblige access to records held elsewhere. Should Flie offer an inspector export or read-only view of time and site records?
- **Temporary unemployment, correction window:** if Flie ever shows until when a notice can be corrected, it should show both readings and not assume the 15th.
- **Temporary unemployment, unpaid-wage risk:** a day without a confirmed RVA notice carries a statutory wage duty (arts. 49-51). Should Flie show such a day as "notice not confirmed"?
- **Day types:** PC 124 rest days are neither wage days nor temporary-unemployment days. Does the day model keep them as a separate type in the payroll file?
- **Mobility allowance:** an allowance on a day when work could not start does not make the day paid; Flie should not infer a paid day from it.
- **Worker's control card:** the employer's attendance or Dimona record never replaces the worker's own eC3.2 entry; at most information on the worker's screen, never filling in the card.
- **Agency workers in planning:** one-day agency assignments are excluded in PC 124, and agency workers may not do the work of temporarily unemployed crew. A warning would fit; a block would need the owner's decision.
- **Sanction amounts:** two regimes exist (before and from 1 September 2026) and the surcharge changes totals; never display fine amounts without a date and the surcharge.
- **Personal data:** the frontier-worker rule depends on country of residence; hold it only where a defined purpose needs it.

### Still open

- Whether the federal art. 36quater still binds any host company, and which PWA cheque price applies (lk-c8aef8b9, lk-c22859ae).
- How sickness and temporary unemployment overlap on the same day (lk-19e0c468).
- The "suitable job" criteria (lk-27874e4c); low relevance.
- NLC definitions of "limited time" and "specialised tasks" and the art. 32 notice procedure (lk-380fd0bf).
- Whether an art. 16 no-hire clause covers placement fees (lk-f3611271): case law.
- Whether the three months of ministerial decree art. 34 run per employer or per worker (lk-ab054304).
- From which date the reworded art. 65 of Regulation 883/2004 applies (lk-c30bb3f4); both wordings give the same result.
- The publication date and currency of the portal page (lk-63945f78, lk-c164663d).
- Which penalty regime applies to an offence straddling 1 September 2026.

## P1-049

Batch report: [P1-049](p1-049.md).

14 of the 44 propositions were corrected in place from saved texts; the other 30 are unchanged.

### Settled from saved texts

| File | What was open | Settled by (source id, passage) | Change made |
|---|---|---|---|
| `lk-35b121b4` | "Act of 18 May 2026 not archived"; amending act and transitional rules not read | `labour-act-2026-05-18` art. 2 (`p-d7136951964ac595320683ee`), art. 27 (`p-c7941fd8be18b89d8707f501`); the Act is saved in full, its catalogue title only mentions arts. 19 to 21 | Timing rewritten: first paragraph of art. 6, § 1, 1° replaced by art. 2, in force 1 June 2026 under art. 27, no transitional rule stated; only that paragraph is replaced. Earlier wording still not in the archive. e12 to e14 |
| `lk-5c2a9c8f` | Lighter joint-committee majority from 1 June 2026 rested on a Justel footnote | Same Act, art. 3 (`p-1b288f306174d95be2235327`), art. 27 | Condition now cites the Act and states the rule (all present representatives of one employers' and one workers' organisation; also where no framework exists). e10 to e12 |
| `lk-5d513030` | Same, for art. 12 | Same Act, art. 4 (`p-01bfd71e158239e41c9a7a2a`), art. 27 | Condition cites the Act. e13, e14 |
| `lk-ffd0e074` | Whether "artikel 6, 1°, vierde lid" in art. 12ter still points at the art. 20bis entries after the 2026 rewrite | Same Act, art. 2; `work-rules-act-1965` `p-7d86ce5d023ec0adfa04ea80` | New condition: the fourth paragraph is the art. 20bis paragraph and the reference is unaffected. e12 to e14 |
| `lk-3ec0cb20` | Cross-reference in art. 9quater masked by the extraction | Archived `wage-protection-act-1965.html`: byte 0xA7 (section sign in ISO-8859-1), so "artikel 20, § 2, 20bis, en 26bis" | Limitation corrected; implementing decree still missing |
| `lk-94396d73` | Which activities the King designated under art. 35/1, § 1, 1°; decrees on minimum wage and reference period of art. 35/3, § 3 | `joint-liability-construction-royal-decree-2013-08-17` arts. 1 to 4, already saved | New condition: construction is designated (works within the PC 124 competence decree); minimum wage is the CAO wage of the worker's joint committee; reference period is one year before the art. 49/1 notice. Timing: in force 1 September 2013. e18 to e21 |
| `lk-133d59f1` | Whether art. 35/4 (posting the inspection notice) applies to a construction company | Same decree, arts. 1 and 4; `wage-protection-act-1965` art. 35/6/2 (`p-08cfdeda32c2e168b23f75e1`) | Two conditions: section 1 is designated for construction; art. 35/6/2 moves only the direct contracting party's liability to section 1/1 and does not mention art. 35/4. A reading of the texts; no case law or guidance checked. e6 to e8 |
| `lk-f51fb8cb` | Bad weather under 65 % or 60 %; whether EUR 38.72 and 35.74 are base or indexed amounts | Art. 114, § 6 (65 % only for force majeure "in de zin van artikel 26"); `rva-infoblad-e29-construction-bad-weather` `p-245f33a0fb74531f9c007ba6` (*not law*): 60 %; arts. 113 and 115; `rva-temporary-unemployment-wage-ceiling-t66` (*not law*) | New condition: bad weather falls under 60 %. Minimums are base amounts linked to pivot index 103.14. Limit C quantity adds the T66 ceiling of EUR 3,571.18 a month on 1 September 2026. e19, e20 |
| `lk-59d3fab5` | Art. 74 derogations (partial days) and art. 28, § 3 not read | `unemployment-royal-decree-1991` art. 74 (`p-a5992b3545b9b89970a0c231`), art. 28 (`p-77552b50fdb7796780024d7c`) | Half-day benefits only for dock workers of art. 28, § 3, 1° and for categories the Minister sets. e16 to e18 |
| `lk-6bc0cfd3` | Filing deadline "not in this text"; scope of the Flemish variant of art. 133 | `unemployment-ministerial-decree-1991` art. 92, § 2 (`p-4433ffbb6664d45953b28a42`); federal and Flemish 4° compared | New timing: two months from the first day of the following month; three years for applications under 4°, b) or d); six months for strike or lock-out. Flemish 4° is word-for-word identical. e11 to e14 |
| `lk-e24d6632` | No deadline found for the employer's strike or lock-out communication | Art. 137, § 6; ministerial decree art. 92, § 2 | Timing added: § 6 states no deadline; the worker's dossier has six months (context, not an employer deadline). e13 |
| `lk-177c0fcd` | Royal decree no. 5 and its implementing decrees "not read" | `social-documents-royal-decree-5-1978`, `social-documents-royal-decree-1980` | Limitation points to them |
| `lk-96e357b5` | Labour Act art. 20quater "not read" | `labour-act-1971` art. 20quater; `lk-ef8569e4`, `lk-ed5bad6d` | Limitation points to them |
| `lk-ac0a9482` | Labour Act art. 26bis "not read" | `labour-act-1971` art. 26bis; `lk-cac3c222`, `lk-55db2d4e`, `lk-6540f0df` | Limitation points to them |

### Texts needed

- **Royal decree of 27 September 1966** on the data of the pay statement at each final wage payment (numac 1966092704): https://www.ejustice.just.fgov.be/eli/besluit/1966/09/27/1966092704/justel. `lk-cfd33865`.
- **Royal decree of 26 December 2015** on a sectoral implicit agreement or custom on cash wage payment (numac 2015205796): https://www.ejustice.just.fgov.be/eli/besluit/2015/12/26/2015205796/justel, and the notices published under it. `lk-c20d2f0c`, `lk-48cf27ab`.
- **Royal decree of 5 March 1986** on wage payment in scriptural money (numac 1986012085): https://www.ejustice.just.fgov.be/eli/besluit/1986/03/05/1986012085/justel. Payment methods and when wage counts as paid. `lk-c20d2f0c`, `lk-0b8817b7`.
- **The decree implementing art. 9quater** of the Wage Protection Act (form and frequency of the hours statement), from Justel's list of implementing decrees for dossier 1965-04-12/04 (needs a browser). `lk-3ec0cb20`.
- Low priority, from the same Justel lists: decrees under Wage Protection Act arts. 2, 6 § 4, 20, 23 and 30 (`lk-41d3e82c`, `lk-569ee0e7`, `lk-1d464a31`, `lk-316fbc7e`, `lk-0cc9c0fd`) and Work Rules Act arts. 3 or 7 (`lk-e8be9cca`, `lk-78b0ec4a`).
- **Acts behind Work Rules Act art. 6, § 1** (Acts of 7 October 2022, 17 July 2023, 19 December 2025), only to confirm dates in `lk-78b0ec4a`.
- **RVA's current indexed temporary-unemployment amounts**, *not law*. `lk-f51fb8cb`.
- **RVA guidance on the strike or lock-out communication**, *not law*. `lk-e24d6632`.
- **Any ministerial provision naming categories under art. 74, § 1** of the unemployment royal decree. `lk-59d3fab5`.
- **Regional rules on activation allowances** that replaced or kept art. 152quater (Brussels, Wallonia, German-speaking Community, Flanders; to be verified). `lk-24b4292e`.
- **The other royal decrees of 17 August 2013 under arts. 35/1 to 35/3** (other sectors). Only relevant outside PC 124. `lk-94396d73`.
- **The pre-2026 wording of Work Rules Act art. 6, § 1, 1°** (Justel archived version). `lk-35b121b4`.

### Conflicts between sources

None on a value Flie depends on. Discrepancy only: T66 (*not law*) gives EUR 3,571.18 a month on 1 September 2026, while 26 x 75.8270 x 1.02^30 gives EUR 3,571.10; RVA's base or rounding was not reproduced.

### Product questions for Flie

- **Temporary unemployment:** the benefit rate depends on the suspension ground (65 % force majeure, 60 % everything else, including bad weather). Should Flie require the ground on every temporary-unemployment day?
- **Time records:** only full lost working days count for construction workers. Should Flie warn when a day holds both a check-in and temporary unemployment?
- **Work rules (since 1 June 2026):** a company may state a working-time framework instead of fixed hours. Should the administrator record which of the two its work rules use, so planning warnings compare against the right thing?
- **Temporary schedule changes (art. 14):** the text only knows a dated, signed notice posted in the premises at least 24 hours ahead. An in-app notice should be presented as a help, not as the legal notice.
- **Subcontracting records:** construction is designated for the inspection-notice regime and the direct-contractor regime; the notice date and the 14-working-day start of liability are dates a company may want to record per subcontractor.
- **Hours statement (art. 9quater):** whether Flie's hours balance can serve as the information on daily and weekly hours depends on the implementing decree, still to be found.

### Still open

- Whether an electronic notice satisfies Work Rules Act art. 14, and whether a temporary site is "lokalen van de inrichting" (`lk-a0505f3f`).
- Which deductions the one-fifth cap in Wage Protection Act art. 23 covers (`lk-316fbc7e`); needs case law or FOD WASO guidance.
- What the repealed art. 137, § 1, 2°, a) contained (`lk-a23edc8c`); needs Justel's archived version.
- Whether PC 124 temporary-unemployment supplements are "wage" under Wage Protection Act art. 2 (`lk-41d3e82c`).
- Whether a PC 124 agreement shortens the seven-working-day notice for variable part-time schedules (`lk-429928d6`, `lk-ffd0e074`).
- Art. 131nonies and the other changes of the Flemish art. 133: worker-side, no bearing on Flie.
- The overlap of sections 1 and 1/1 of chapter VI/1 in construction (`lk-133d59f1`) is settled only as a reading.

## P1-050

Batch report: [P1-050](p1-050.md).

23 of the 42 propositions were corrected in place from saved texts; 19 are unchanged. Every new quote was verified as an exact substring of the re-extracted passage. All edited files keep `id` and `review: null` and carry a new `secondOpinions` entry (Fable, 2026-12-09, CORRECTED). Changed limitations start "9 December 2026 follow-up:".

### Settled from saved texts

| File | What was open | Settled by (source id, passage) | Change made |
|---|---|---|---|
| lk-065ddfdb | Whether "first day" of bad weather means the first day of each stoppage; 1981 decree not re-read | `bad-weather-wages-royal-decree-1981` art. 2 (p-5e7e9c625e2bc683e8b5e800), art. 3 (p-90bc8687ca550c35b7a6d66a); `rsz-dmfa-working-time-codification` code 4 (p-0d3b82aeb947f93f35941e04, *not law*) | Two conditions (e9 to e12). It is the day on which work had started and could not be continued. Half pay is allowed only if the Fund pays the complement. The employer decides. |
| lk-cfdcc921 | Art. 30, § 2 of the Employment Contracts Act not read (who pays, period) | `employment-contracts-act-1978` p-2b10fc13a6f64d1d363ca44e | Two conditions and one quantity (e6 to e10): chosen within four months, employer told beforehand, first three days wage, the rest an insurance benefit, 15 days raised to 20 from 2023. |
| lk-ffd44207 | Art. 49 of the Employment Contracts Act not read | `employment-contracts-act-1978` p-8be670a9a4bfd16086a6af7f | Two conditions and one quantity (e7 to e12): seven days of normal wage, the interrupted day counts as day one, RVA notice by the first working day, list within six days, six days of wage as sanction. |
| lk-25faa330 | Royal decree of 18 April 1974 not read | `royal-decree-1974-04-18` art. 14 (p-eaa5a941b4d0181223921aff) | Condition, exception and quantity (e6 to e9): one holiday within 14 days or all holidays within 30 days after the end, by length of service; not after resignation or dismissal for urgent reason; stops at a new job. |
| lk-e50aead9 | Thirty-day rule stated only in the Report | `royal-decree-1974-04-18` art. 12, 3° (p-3b339fa4ead9d3403e6bd58c) | Condition (e5 to e7) giving the legal basis and the causes of suspension. |
| lk-83dfe980 | Labour Act articles and royal decree no. 213 not read | `labour-act-1971` art. 29 (p-1457fc4996abf1e76d9c1b92); `royal-decree-213-1983` art. 7 (p-20dca576856104e5d0c74265) | Two conditions (e11 to e15): overtime pay 50/100 pct., definition of overtime, the construction regime with a choice of rest or a 20 pct. supplement. |
| lk-ca98e31f | Royal decree no. 213 not read | `royal-decree-213-1983` art. 2 (p-6db6d9cfe8a30502780155aa); DmfA code 12 (p-86134ec69646b0ed06219fce, *not law*) | Two conditions and one quantity (e10 to e12): six rest days a year, treated as working days for social security. |
| lk-c55d8418 | Labour Act arts. 42, 43, 43bis not read | `labour-act-1971` p-18982cf9c145b3edc33bfa04, p-9bdf5f20376c001a03a4afce | Condition (e6 to e8) on the maternity-protection measures. |
| lk-f5ff5f6a | Art. 20bis of the Labour Act and the art. 6 content of the work rules not read | `labour-act-1971` art. 20bis § 1 (p-3187d811727ce7eb439c21fa); `work-rules-act-1965` art. 6 (p-7d86ce5d023ec0adfa04ea80) | Two conditions and one quantity (e7 to e11): the alternative schedule must already be in the work rules; 9 hours a day and 45 a week at most. |
| lk-ddbab3dc | Relation to the Wage Protection Act's deduction limits | `wage-protection-act-1965` art. 23 (p-3f69170cd77c1eb8dee69627) | Condition and quantity (e6 to e8): fines are a permitted deduction under a second cap of one fifth of net cash wage per payment. |
| lk-9cadcb26 | Act of 26 January 1951 "not checked in the archive" | `social-documents-royal-decree-5-1978` art. 28, 1° (p-aa45be5e7bc2b99f351ce4cf); `social-documents-royal-decree-1980` art. 26 (p-6ca1a3c2c354e1c67e6105f7) | Condition (e6 to e8): the 1951 Act was repealed in 1978, so art. 20 points to a repealed Act. |
| lk-261a2229 | Art. 125 of the Electronic Communications Act not read | `electronic-communications-act-2005` art. 125 § 1, 1° (p-19f322489ffd5efb1cd2e14d), art. 129 (p-278c76ee917729c1d28103b5) | Condition and timing (e6 to e8): old art. 129 repealed on 10 January 2022, the day art. 10/2 started. |
| lk-142fa403 | Art. 9.4 GDPR not read | `gdpr-2016-679` p-badb9f7c819a6271f9a94245 | Condition (e5): these are additional national conditions on top of art. 9(2). |
| lk-f76f70a3 | Art. 10 GDPR not read; scope of "only" | `gdpr-2016-679` p-9f2240b8152a5e63d28971b0 | Condition (e11): another law with safeguards may also authorise processing. |
| lk-7c3e5aa5 | Art. 80.1 GDPR not read | `gdpr-2016-679` p-418f012b73025b0112a69a73 | Condition (e7). |
| lk-fda0a9ac | Art. 19 GDPR not read; limitation said "not a standing duty" | `gdpr-2016-679` p-974ddbe718a738e1aba65024 | Condition (e4, e5): the controller has a standing duty to notify recipients of rectification, erasure or restriction. Limitation corrected. |
| lk-1cc2ef67 | Whether the cloud provider's location changes anything | `gdpr-2016-679` art. 3(1) (p-9ba7370fc5b43a7d6df58b54) | Condition (e11): the place of processing does not take it outside the GDPR or the Act. |
| lk-348062cd | Basis of the exemption not quoted | `gdpr-2016-679` art. 83(7) (p-3d3fa949d040e296a095c05e) | Condition (e4) and a limitation line. |
| lk-82df3ad6 | Whether surcharges or the new Criminal Code change the art. 13 fines | `criminal-surcharges-act-1952-03-05` art. 1 (p-ffcd467d4bd7204ab2e43494) | Condition (e15 to e17): surcharges apply ("2,5 opdecimes" from 1 September 2026) and art. 78 of the 2024 Criminal Code governs laws without a penalty level. Partly settled only. |
| lk-52fb547c | Art. 8, § 3, second paragraph missing (review observation) | `national-register-act-1983` p-4ba614e5fb72acf6a03e0022 | Exception (e8): an application offered by a foreign undertaking needs its own authorisation. Limitation rewritten. |
| lk-8853bc0c | Insertion date of art. 17 missing (review observation) | `national-register-act-1983` p-ce1355a24533d02d32d6dba5 | Timing (e8): inserted by the Act of 25 November 2018, in force 23 December 2018. |
| lk-4d056a14 | DmfA codes "not archived here" (wrong) | `rsz-dmfa-working-time-codification` p-d5e68ef60a65925295f74e91 (*not law*) | Condition (e11, e12): data are grouped in codes, one code per day. Limitation corrected. |
| lk-eb04a59f | Current DmfA instructions not read | same passage (*not law*) | Condition (e9, e10): the employer is the authentic source for ordinary codes, and for indicative codes only for the number of days. |

Two limitation statements are Fable's reading, not quoted law: in lk-065ddfdb, that later whole days fall under temporary unemployment (art. 50 of the Employment Contracts Act); in lk-52fb547c, that a Belgian company is a "private institution under Belgian law" on the ordinary meaning (the limitation says no saved text confirms this).

### Texts needed

- **Criminal Code of 29 February 2024, Book I**, arts. 36, 38 and 78 (numac 2024002052, https://www.ejustice.just.fgov.be/eli/wet/2024/02/29/2024002052/justel). Settles what a "level 1 penalty" contains beyond the fine (lk-15b54cc4, lk-f66d9fd2) and how art. 78, § 1 converts the National Register art. 13 penalties (lk-82df3ad6, lk-d3e7ffa5, lk-8853bc0c).
- **Act of 30 March 2026 harmonising Justice legislation with the Criminal Code II** (numac 2026002492, https://www.ejustice.just.fgov.be/eli/wet/2026/03/30/2026002492/justel; arts. 188 and following), or Justel's archived Privacy Act version before 1 September 2026. Settles the earlier wording of arts. 222 and 227 (lk-15b54cc4, lk-f66d9fd2).
- **Act of 25 November 2021 on the fiscal and social greening of mobility**, consolidated (numac 2021033910, https://www.ejustice.just.fgov.be/eli/wet/2021/11/25/2021033910/justel), arts. 3, 10, 11 and 12. Settles when the provisions rewritten by arts. 24 to 26 of the Act of 18 December 2025 take effect (lk-5ec1c671, lk-8f265af6, lk-43fdf21d).
- **Income Tax Code 1992 on FisconetPlus** (lk-68abbdd5, lk-cebcfded, lk-43fdf21d, lk-8f265af6): art. 36, income 2026 (https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/66085df6-72d9-475b-815f-55fa49562fd3); art. 550, income 2026 (…/document/bb467bcb-9593-4125-8d32-4ca6e9cef4f0) and income 2027 (…/document/2d8a7135-27f1-430f-b991-78eb5839a940); art. 198bis, income 2026 (…/document/8b7adf79-6533-41f7-931a-469766d48795); arts. 32/1, 32/2 and 66 by title search, including the historical version for the removed "maximum amount".
- **Act of 26 July 1996 promoting employment and safeguarding competitiveness**, art. 41 and its commencement (numac 1996021236, https://www.ejustice.just.fgov.be/eli/wet/1996/07/26/1996021236/justel). Settles the "onbepaald" note under Work Rules Act art. 15 (lk-ab893221).
- **Implementing royal decrees of the National Register Act**: the decree under art. 4 on reporting discrepancies (lk-0071098e) and any decree or guidance on the "certified" register of art. 17 (lk-8853bc0c). Not identified by date.
- **Judicial Code arts. 1034ter to 1034sexies** (Part IV; only Part V is saved). Form of the cessation claim (lk-45558677); low priority.
- **National Labour Council agreement no. 103** (time credit) and the **RSZ DmfA instructions on working-time reorganisation measures** (*not law*). Settle whether current reduced-time schemes fall under the art. 62 definition (lk-7b9c29e6).
- **The royal decree setting the birth-leave benefit** under art. 30, § 2 of the Employment Contracts Act; believed to be the royal decree of 3 July 1996, art. 223bis, unverified (lk-cfdcc921).
- **The PC 124 agreement under which the Fund pays the bad-weather complement** (FOD WASO CAO search, PC 124, "weerverlet"). The half payment in art. 2 of the 1981 decree depends on it (lk-065ddfdb).
- **Justel page of the royal decree of 10 June 2001** for versions after 9 March 2022; all 20 decree propositions carry "amendments after 9 March 2022 not checked".

### Conflicts between sources

None on a value Flie's behaviour depends on. Documentation only: birth leave starts from ten days in the 2001 decree art. 34bis and from fifteen in art. 30, § 2 of the Employment Contracts Act, both giving 20 days for births from 1 January 2023; and Work Rules Act art. 20 still refers to the Act of 26 January 1951, repealed by royal decree no. 5 of 1978 (art. 28, 1°).

### Product questions for Flie

- **Temporary unemployment (technical breakdown):** art. 49 sets a notice to the RVA by the first working day after the breakdown and a list within six days with each worker's social-security identification number. Should Flie show these deadlines as a reminder when a site stop is recorded as a breakdown? It must not file the notice or supply the number.
- **Time records (bad weather):** the half-wage day exists only where work had started that day. Should a bad-weather absence distinguish "work started and stopped" from "no work at all" for the payroll export?
- **Time records and export:** RSZ codes group several definitions (code 1, code 12 construction rest days, indicative codes 70 to 72). Flie categories cannot map one-to-one to codes, so E2 payroll mappings should stay provider-defined.
- **Retention and exports:** art. 19 GDPR obliges the company to tell every recipient of a rectification or erasure. Does Flie's erasure and correction flow show the administrator which payroll files or official submissions contained the data?
- **Sign-in and identity:** art. 8, § 3 of the National Register Act frees identification use of the number only for applications offered by a Belgian-law institution. If an identity provider returns the number in a token, Flie should discard it. Whether the company or the foreign provider "offers" the application is open.
- **Data location:** hosting outside Belgium does not remove the GDPR or the Privacy Act; hosting outside the EEA is a transfer under chapter V GDPR, which the deployment documentation could flag as the company's decision.
- **Work rules:** a seven-day notice for an alternative schedule works only if that schedule is already in the work rules; a planner reminder should say so and must not present an in-app message as the posted notice.

### Still open

- Whether a notice shown in an app, or posted only at head office, meets Work Rules Act arts. 14bis and 15, and whether a temporary site is a "place where the employer employs workers" (lk-f5ff5f6a, lk-ab893221).
- How "dagloon" is computed for hourly-paid PC 124 workers (lk-ddbab3dc).
- What "certified" means in National Register Act art. 17, and whether arts. 4 and 11 bind private employers or software suppliers (lk-8853bc0c, lk-0071098e, lk-d3e7ffa5).
- The meaning of "2,5 opdecimes" and the amount payable on an art. 13 fine (needs the Criminal Code).
- Whether an employer may ask a certificate of good conduct for construction roles (lk-f76f70a3).
- Whether the offline store and session cookie are "strictly necessary" under Privacy Act art. 10/2 (lk-261a2229): an assessment, not a text.
- All tax points until the texts above are saved; no Flie behaviour depends on them.
- lk-d3e7ffa5 has the same surcharge point as lk-82df3ad6 in its quantities and was left unchanged.

## Second pass with the newly archived texts — 9 December 2026

After this follow-up, 44 of the texts it named were saved (commit `d5c5677`; listed in [legal sources](../../legal-sources.md#copies-taken-on-9-december-2026-legal-research-p1-046-to-p1-050) and ticked in [texts to download](../../texts-to-download.md#from-legal-research-p1-046-to-p1-050-9-december-2026)). Five Fable agents, one per batch, read them against the propositions and corrected those the texts settle. Changed limitations start "9 December 2026, archived texts:". Every new quote was checked as an exact substring of the re-extracted passage; every edited proposition keeps `review: null` and has one Fable `CORRECTED` entry for 2026-12-09 pointing to this page. No proposition was created. `python3 scripts/legal-review.py check` exits 0.

| Batch | Propositions | Edited in this pass |
|---|---:|---:|
| [P1-046](p1-046.md) | 28 | 14 |
| [P1-047](p1-047.md) | 65 | 25 |
| [P1-048](p1-048.md) | 43 | 20 |
| [P1-049](p1-049.md) | 44 | 10 |
| [P1-050](p1-050.md) | 42 | 26 |
| **Total** | **222** | **95** |

Some edits only rewrite a limitation (for example, that Justel's current page of a decree is identical to the saved copy, so no later amendment shows). The conflicts the pass found are in the [open-question register](../../open-questions-details.md#q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d), rows 44 to 47.

### P1-046, archived texts

14 of the 28 proposition files were corrected in place; `review` stays `null`, ids unchanged, no new propositions. Every new quote was verified as an exact substring of the re-extracted passage. Nothing committed.

#### Settled

| File | What was open | Source id, passage | Change made |
|---|---|---|---|
| lk-df01222d | PC 327 paper-card exception not in any saved article | `temporary-unemployment-control-card-royal-decree-2024-07-09`, art. 6 (p-ce4dbde2…), art. 7 (p-65314ef2…) | e18–e21. The exception is art. 6 of the amending decree (it names the committee, not "327"). Added the 1 January 2025 commencement and the transition to 30 June 2025 (31 December 2025 at most). Limitation rewritten. |
| lk-af5f303f | Whether either decree of 9 July 2024 has a (transitional) revocation for the temporarily unemployed | Same decree, arts. 2, 3, 7; `temporary-unemployment-control-card-ministerial-decree-2024-07-09`, art. 1 | e12–e17. Neither decree gives it, so C3E-Herroeping for the temporarily unemployed rests on guidance alone. The validation-book link is not readable in a saved text. |
| lk-ea62d999 | 26.75% withholding not in any saved source | `withholding-scales-annex-iii-income-2026`, nr. 79.2.2 (p-52df1ab2…); `rva-temporary-unemployment-amounts` (p-00019d76…) | e10–e13. 26.75% without reduction, on statutory and extra-statutory allowances. RVA page confirms 65%/60%, same for every family situation. |
| lk-985397d7 | Daily amounts from 1 September 2026 | `rva-temporary-unemployment-amounts` (p-00019d76…) | e17–e18. Min/max 70.14/89.06 (65%) and 64.74/82.33 (60%), *not law*. Arithmetic mismatch recorded (see Still open). |
| lk-82b067c1 | Is the EUR 4,000 threshold indexed; 2026 amount; PC 124 agreement to confirm against the Gazette annex | `employment-contracts-act-1978`, art. 131 (p-64839e5c…); `fod-waso-employment-contracts-amounts-2026-01-01` (p-bd059509…); `pc124-supplementary-unemployment-cao-binding-2026-10-22`, art. 13 (p-ab474cfd…) | e22–e26. Threshold follows art. 131 (yearly, conventional wage index): EUR 4,284 from 1 January 2026 (*not law*). The Gazette annex covers only the art. 51 § 8 indemnity and has no mention of art. 29. |
| lk-84a69e14 | Programme Act not read | `programme-act-i-2002-12-24`, arts. 329, 328 | e9–e10. Statutory basis added; code 3000 and the excluded groups remain the instructions' own. |
| lk-11ecf93e | Programme Act not read; meaning of wage codes; basis of refusal | Same Act, art. 326; `contribution-reductions-royal-decree-2003-05-16`, art. 2; `rsz-dmfa-remuneration-codes` (codes 3, 6, 9, 14, 22) | e10–e18. Ceiling and capping order confirmed; codes defined (*not law*). Refusal basis not found. |
| lk-0c05ba56 | Programme Act not read; is PC 124 within the social maribel | Same Act, arts. 324 6°, 325, 326; `social-maribel-royal-decree-2002-07-18`, art. 1 | e8–e13. Art. 325 matches the instructions. The art. 1 scope list does not name construction. |
| lk-2e4f4acd | "Limitation period = art. 42" was only a reading | `programme-act-i-2002-12-24`, art. 328 | e7–e9. Art. 328 names art. 42 of the Act of 27 June 1969 expressly, as a whole (no choice between 3 and 10 years). |
| lk-c7d3488b | Decree not read | `contribution-reductions-royal-decree-2003-05-16`, arts. 2 and 3; Programme Act art. 331 | e9–e18. Formulas identical. Category 1: F 0.00, alpha 0.1400, gamma 0.16, delta 0.00; base S0 9,035.00 and S2 9,360.00, +2% per work-bonus increase. My arithmetic reproduces 11,687.74 and 9,738.14. |
| lk-0ca70b63 | Does the decree define µ with the same day types | Same decree, art. 2, 2° | e18–e25. X = J + manual-worker holidays + "inhaalrust bouwbedrijf" + art. 50 (bad weather) days; ß thresholds 0.80 / 0.55 / 0.275 identical. Art. 51 days are not added. |
| lk-88fa67aa | Art. 2 on the 25% increase; wage codes "not saved" | Same decree, art. 2; `rsz-dmfa-remuneration-codes` | e14–e21. J, W, S and the 1.25 factor confirmed; codes 6 and 14 defined. The decree names no joint committee. |
| lk-7a14b33f | Art. 132 and transitional rule not read; what subsections 4, 6, 9, 16 and art. 38 § 1 are | `programme-act-2026-05-30-justel`, arts. 111, 120, 123, 132, 135, 136; `programme-act-i-2002-12-24` headings; `social-security-principles-act-1981`, art. 38 § 1 | e17–e27. Chapter in force 1 July 2026, no transitional provision. Subsection 4 = first hires, 16 = paid sportspersons; 6 and 9 repealed by the same Act on the same date. Art. 38 § 1 = quarterly ceiling on employer contributions and its apportionment. |
| lk-0b95d760 | Acts of 2004 and 2008 not read; model form | `programme-act-i-2002-12-24`, arts. 353ter, 353quater; `programme-act-2004-12-27` (inserting article); `various-provisions-act-i-2008-12-22`, art. 201 | e11–e17. Written agreement, RSZ model declaration and joint liability are statutory (present wording since 1 January 2022). "Beforehand", the receiving RSZ service and the remaining quarters rest on the instructions. |

Not changed (no newly archived text bears on them): lk-00ca6925, lk-1323b870, lk-2f718af8, lk-55c65946, lk-649c172c, lk-828acfbf, lk-8994bcc6, lk-9132f0da, lk-ad9687e8, lk-ca4d676b, lk-dbbc5a2e, lk-e49a8c7c, lk-f15c361a, lk-f47d23e3.

#### Created
None.

#### Conflicts between sources
- **Temporary revocation of the eC3.2 (lk-af5f303f).** RVA sheets T71/E74 (*not law*): a temporarily unemployed worker can file C3E-Herroeping and use a paper card for two months. Royal decree of 9 July 2024, art. 2, and consolidated art. 71ter §§ 1 and 4: revocation is worded for the fully unemployed, and only §§ 2–3 apply to the temporarily unemployed. Both recorded, neither chosen.
- **Earliest day to confirm the eC3.2 (lk-f47d23e3).** Unchanged from the first follow-up: decree "penultimate working day", E74 "from the last working day". The new texts do not touch it.
- **Not a conflict:** EUR 4,155 (E21, 2025) and EUR 4,284 (FOD WASO, from 1 January 2026) are the same art. 29 threshold in two years. The related proposition lk-86a57bd3 (outside this batch) still states the 2025 amount.

#### Still open
- **Daily maxima against the monthly ceiling (lk-985397d7).** 60% and 65% of 1/26 of EUR 3,571.18 would be 82.41 and 89.28 (my arithmetic); the RVA page shows 82.33 and 89.06. No saved text explains the gap; both are guidance.
- **Refusal of reductions for employers in default or using undeclared work (lk-11ecf93e).** Not found in arts. 324–353quater or in the decree of 16 May 2003; basis, deciding body and procedure unread.
- **"Long-term job seekers" not combinable with the social maribel (lk-0c05ba56).** Not found in the saved Act or decree; the EUR 504.10 flat amount was not checked against the decree of 18 July 2002.
- **25% fourth-quarter increase for PC 124 (lk-88fa67aa).** The decree speaks only of "categories of workers whose end-of-year premium is paid through a third party"; PC 124 is not in the RSZ list.
- **Quarter amounts of S0 and S2 (lk-c7d3488b).** Matched by arithmetic only; the dates of the work-bonus increases were not read.
- **Art. 107/1/1 (lk-7a14b33f).** It names subsections 6 and 9, repealed the same day; their titles are no longer in the saved text. Whether quarters before 1 July 2026 can be affected is a criminal-law-in-time question, not analysed.
- **RSZ model declaration for continuation (lk-0b95d760).** Still not archived: the saved `rsz-restructuring-reduction` page is about a different subject (hiring workers dismissed in a restructuring). The royal rule against double use of the first-hire reduction was not looked up.
- **Indexed EUR 5 art. 29 allowance after 1 February 2025 (lk-82b067c1).** In no saved text.
- **Commencement of the 60%/65% rates on 1 January 2024 (lk-ea62d999).** Amending decree not identified; annex III was read for income 2026 only.
- **Validation book (lk-af5f303f).** The repealed provisions are saved without their former wording.
- **Transition end date (lk-df01222d).** Whether the Minister moved 30 June 2025 is in no saved text.
- **Excluded groups for the structural reduction (lk-84a69e14).** The under-18 and other exclusions were not traced to an article.
- Unchanged from the first follow-up: NISS upload format (lk-e49a8c7c); who pays after day 7 when only the prior communication is missing (lk-828acfbf); calendar days in art. 49 (lk-ca4d676b); a PC 124 decision on the 2027 building holiday (lk-9132f0da); pivot-index dates (lk-985397d7).

#### Final check
`python3 scripts/legal-review.py check > /dev/null; echo $?` printed 0. Prettier was run on the batch files, no `scripts/__pycache__` is left, and only files from `all-046.txt` were edited.

### P1-047, archived texts

25 of the 65 proposition files were edited (11 with new evidence from the archived texts, 14 with a limitation rewrite only); the other 40 are untouched. Every new quote passed the checker's substring test, `id` and `review: null` are unchanged, and each edited file has exactly one Fable 2026-12-09 CORRECTED entry. Nothing was committed, downloaded or archived, and I did not edit the open-question register.

**Row 38 (art. 40 commencement):** the Official Gazette of 1 April 2026 (numac 2026002190), in Dutch and in French, lists article 40 in article 64. Under the Act as published, the art. 175/1 § 8 amendment enters into force with the new Criminal Code, not on 11 April 2026. The saved Acts introducing Books I and II set that day at 1 September 2026 (art. 38 and art. 119, as replaced by the Act of 30 March 2026). Justel's footnote in the consolidated Code still says 11 April 2026.

#### Settled

| File | What was open | Source id, passage | Change made |
|---|---|---|---|
| lk-0393a23b (SPC 175/1 § 8) | Art. 40 date: Justel footnote vs art. 64 | `…-gazette-nl` p-c09a7923 (art. 40), p-da6e4b65 (art. 64); `…-gazette-fr` p-b42050dd; `criminal-code-book-1-introduction-act-2024-02-29` p-f0803676; `criminal-code-book-2-…` p-ce2ef066 | Timing rewritten to what the published Act says; limitation keeps both readings. |
| lk-79fc0b3b (SPC 183/1) | Gazette page not read | gazette-nl p-2d97319f (art. 45), art. 64; gazette-fr art. 64 | Timing: only "45, 1°" is listed, so the trafficking-victim exemption follows ordinary commencement; "opzettelijk" 1 September 2026. |
| lk-997196a6 (SPC 110, 115) | Art. 30 date from Justel only | gazette-nl p-65989a59, art. 64 | Timing and limitation confirmed against the Gazette. |
| lk-77edb521 (SPC 184/1/2) | § 5 date from footnote only | gazette-nl p-c4457ca8 (art. 47), art. 64 | Timing: art. 47 is not listed, so ordinary commencement; 11 April 2026 remains Justel's figure. |
| lk-8109f285 (SPC 59) | Art. 12 date from footnote only | gazette-nl p-3aa453f9, art. 64 | Condition: "article 458" replaced by "article 352", with the new Criminal Code. |
| lk-3c20644c (SPC 106, 107) | Arts. 25 and 26 dates | gazette-nl p-7ffd0408, p-901c825f, art. 64 | Timing confirmed; added that "opzettelijke" was inserted in § 4 of both. |
| lk-e2ea1d15 (SPC 107/1) | Art. 27 date | gazette-nl p-1ba7c41e, art. 64 | Timing confirmed. |
| lk-9635572e (SPC 110/1, 115/1) | Act of 19 December 2025 not saved; scope of the floors | `social-penal-code-aggravation-act-2025-12-19` p-44dbff1e, p-c7e74f3d, p-f41f1540, p-896b7e4c; `chamber-doc-56-1094-001` p-562978da, p-ecb6294d, p-eaad7c97 (*not law*) | Timing: art. 6 plus publication on 30 December 2025 gives 1 February 2026. Two new conditions: scope of the floors, and relation to mitigating circumstances. |
| lk-f9f373e8 (SPC 201 § 2) | Act 2026-05-18/09 and Act of 15 January 2018 not saved | `voluntary-overtime-social-penal-code-act-2026-05-18` p-67d14e3c (art. 12), p-22000d71 (art. 13); `various-labour-provisions-act-2018-01-15` p-5ef62580 (art. 23), p-92b8b930 (art. 24); `economic-law-code-2013` p-b4901006 | Footnote (5) confirmed: § 1, 1° only, 1 June 2026, and the stray "f" is "of". Item 12° waits for the date the King sets for art. XII.25, § 5, third paragraph, of the Code of Economic Law, which the saved Code shows as undetermined. |
| lk-0a89f633 (SPC 28 § 1/1, future) | Why "onbepaald" | 2018 Act p-1553893e (art. 22), p-92b8b930 (art. 24); `economic-law-code-2013` p-b4901006 | Timing and limitation: same trigger as above. |
| lk-f203e795 (SPC 175) | Brussels ordinance not saved | `brussels-economic-migration-ordinance-2024-02-01` p-5317d64a (art. 19), p-390b8881 (art. 25), p-d2e3666f (art. 27), p-8dbbff29 | New condition: Brussels has its own penalty article 19 with euro amounts and per-worker multiplication, and no contractor chain liability in the ordinance. Art. 25 repeals the 1999 Act for Brussels; commencement is left to the Brussels Government (Justel: 1 October 2024). |
| lk-22741d4b (RD No. 5 arts. 4 to 6bis) | Is construction designated for an attendance register | `attendance-register-royal-decree-1994-06-17` p-9d65c8e7 (preamble), p-654f9b3e, p-6fc41a91 (art. 15), p-f0a15e22 | New condition: the 1994 decree is in force for the horticulture joint committee only; the saved text (updated to 7 March 2001) sets no date for construction. |
| lk-7a1cbeb9 (commencement 1981) | When art. 4 § 2 took effect | same source, preamble and art. 15 | New timing: art. 4 § 2 first applied from 1 July 1994 in horticulture. The date of the original § 2 itself is still not traced. |
| lk-738f8d47 (RD 1980 art. 11) | Other implementing decrees of the 1960 Act | `pc124-working-day-limits-royal-decree-2002` p-a2fc8cd3; `pc124-working-day-limits-cao-1997-gazette` p-e01f2c84; `construction-works-royal-decree-1960-05-30` p-a8ec6fa2 | Condition: none of the three saved implementing decrees changes the art. 1 list (preambles cite arts. 3, 5 and 6, or art. 4). |
| 14 files on RD 1980 and RD No. 5 | "Later amendments were not checked" | `social-documents-royal-decree-1980-justel-2026-12-09`, `social-documents-royal-decree-5-1978-justel-2026-12-09` | Source limitation rewritten: the pages retrieved on 9 December 2026 are byte-identical (same SHA-256) to the saved copies, so Justel shows no amendment after 29 July 2019 and 11 July 2022. An amendment Justel has not processed would not appear. |

The 14 files are lk-01eeb078, 1ba9b1d1, 22741d4b, 3ad3a46a, 4859c3bd, 511c9f9b, 738f8d47, 77887598, 7a1cbeb9, 8171a223, b4552a84, d9707a41, d9e9f59b and e97c56f9; lk-511c9f9b's second "later amendments" line was rewritten too.

#### Created
None.

#### Conflicts between sources
- **Art. 40 of the Act of 16 March 2026 (SPC art. 175/1 § 8).** Both readings are recorded in lk-0393a23b and neither is chosen.
  - Reading A: 11 April 2026, the Justel footnote in the consolidated Code (`social-penal-code-2010`, p-7259d611), an editorial annotation.
  - Reading B: 1 September 2026, from art. 64 as published in the Gazette in both languages, read with the two Criminal Code introduction Acts.
  - Justel's footnotes also give 11 April 2026 for arts. 42 and 43 although art. 64 lists them, and 1 September 2026 for arts. 41 and 44 although it does not. Those concern SPC arts. 181, 181/1, 177 and 182, outside this batch.
  - No Flie behaviour depends on it.
- **Scope of the half-maximum floor (lk-9635572e).** The Act of 19 December 2025 writes the floor as a separate paragraph without repeating that the aggravating factor must be present. The explanatory memorandum (*not law*) presents it as a rule for infringements committed with an aggravating factor. Both are recorded.
- Not a conflict: Justel's header for the Act of 18 May 2026 shows 11 June 2026 as general entry into force, while art. 13 sets 1 June 2026 for the chapter amending the Code. The Code footnote agrees with art. 13.

#### Still open
- **Mitigating circumstances vs the floor (lk-9635572e):** whether arts. 110 and 115 can bring a fine below half the maximum. The Act is silent and the Council of State opinion quoted in the memorandum does not decide it. This is a legal-judgment question.
- **Brussels and SPC art. 175 (lk-f203e795):** the ordinance neither amends nor repeals art. 175, so whether anything of the federal text (for example § 3/1 on contractors) still applies in Brussels beyond young au pairs is not stated. The French text and the three implementing decrees were not read.
- **Art. XII.25, § 5, third paragraph, Code of Economic Law (lk-0a89f633, lk-f9f373e8):** whether a royal decree has set its date since the saved consolidations was not established.
- **Attendance and working-time registers in construction (lk-22741d4b):** the royal decree of 14 October 2005 on an attendance register in certain sectors (numac 2005012500) is not saved, and no decree under art. 4 § 3 was read.
- **Original art. 4 § 2 of RD No. 5 (lk-7a1cbeb9):** its own commencement date is not in the saved texts.
- **The date "11 April 2026" itself:** the Gazette states no date for the provisions art. 64 does not list, so it remains Justel's figure.
- Unchanged from the first follow-up: footnote (2) of RD No. 5 art. 1 (lk-e97c56f9, the Act of 24 December 2020 is not saved), the inspectorate's present name and electronic notice channel (lk-b4552a84, lk-4859c3bd), the forms for SPC art. 150 (lk-d8af65ba), and the three non-part-time conditions of the SIOD checklist (lk-d5bd52f3).
- The French and German texts of the Social Penal Code, and Gazette originals of amending Acts other than the one of 16 March 2026, were not checked.

#### Final check
`python3 scripts/legal-review.py check > /dev/null; echo $?` printed 0, and prettier reports all edited files formatted. I removed an untracked `scripts/__pycache__` that appeared during the run.

### P1-048, archived texts

20 of the 43 proposition files were corrected in place; the other 23 are unchanged. Nothing was committed, no new propositions were created, and no register was edited. New or rewritten limitation lines start "9 December 2026, archived texts:".

#### Settled

| File | What was open | Source id, passage | Change made |
|---|---|---|---|
| lk-ae6219ed (Temporary Work Act art. 1) | Text of NLC agreement no. 108 not read | `nar-cao-108-temporary-work-coordinated`, arts. 1 § 1, 2 § 2 1°, 3 § 1, 5 § 1, 6 §§ 1-2, 11 §§ 1-2, 43 | Two conditions added: procedure and durations for temporary work without an agency (3 months replacement, union consent for a temporary increase, exceptional work at most 3 months), and the construction rules of art. 11. Limitations rewritten. |
| lk-e3535fea (art. 8bis) | How the user shows the need for flexibility | Same, arts. 33 § 3, 34, 35, 11 § 1 (as amended by no. 108/2) | Two conditions added: the proof criteria, the semester information and yearly consultation, the joint-committee step before court; and the ban on daily contracts for PC 124 in agreement no. 108 itself. |
| lk-c6511ff1 (arts. 20, 21, 23) | Procedure under agreement no. 108; was the PC 124 agreement replaced after 2015 | Same, arts. 7 § 4, 10 § 1, 11, 19, 41 | Two conditions added: union consent, strike ban, the open-ended contract of art. 41, and the PC 124 rules. The limitation now cites the source register's note that the FOD WASO search (a register, not law) lists no later PC 124 agency-work agreement. |
| lk-1a8dd339 (art. 4) | Agreement no. 108 not read | Same, arts. 1 § 1, 3 §§ 1-2, 5 § 1, 6 § 2 | Condition added: the durations and consent that bind the reason and duration stated in the contract. |
| lk-380fd0bf (art. 32) | NLC definitions of "limited time" and "specialised tasks" | Same, arts. 1 and 6 § 1 5° (limitation only, no evidence) | Limitation rewritten: agreement no. 108 covers temporary and agency work only and defines nothing for art. 32. |
| lk-07d042c8, lk-f0e8b51a (arts. 10, 10bis) | PC 322 agreements on agency work in construction | `pc322-construction-agency-work-cao-2001-12-10` (scan, no passages) | Limitation only. I read the two-page scan by eye: the agency registers with the construction existence-security fund, files a quarterly declaration for weather and loyalty stamps, and makes a yearly activity report. It sets no wage and says nothing on facilities. |
| lk-c22859ae (art. 79bis, PWA) | Which authority's version applies | `special-act-institutional-reform-1980-08-08`, art. 6 § 1 IX 11°, note (12), art. 94 § 1 | Condition added: PWA is a regional matter from 1 July 2014, and existing rules stay until the region changes them. The allocation per region is recorded as a reading. |
| lk-c8aef8b9 (art. 36quater) | Same | Same, art. 6 § 1 IX 2° and 7° b, art. 94 § 1 | Condition added on competence. The Special Act does not name the entry traineeship. |
| lk-a1937daa (art. 32bis) | Same | Same, art. 6 § 1 IX 13° | Condition added: agency work within employment trajectories is regional. The item is worded for agency work, while art. 32bis concerns making workers available. |
| lk-f5ba7c1a (arts. 30, 33, 42bis) | Scope of judgment 96/2026 | `constitutional-court-2026-096`, operative part and B.55 | Timing claim added: art. 212 § 1, second paragraph, 4° to 6° is annulled only in so far as it gives less than twelve months (the Act gave nine, eight or six). The rest is rejected. |
| lk-63945f78 (portal: electronic notices) | RVA instruction on cancelling notices | `rva-temporary-unemployment-electronic-communication` (E53, updated 20 September 2024); `rva-temporary-unemployment-strike-lockout` | One exception and two timing claims added; see conflicts below. |
| lk-c164663d (portal: valid suspension) | Rested on portal guidance plus the Act | Same two RVA pages | Condition added: the RVA words the consequence as normal wage plus repayment of gross benefits (guidance, not law). |
| lk-7cf34716, lk-26f40e4d (Social Penal Code art. 233), lk-851e9ada, lk-9f7197ed (art. 234) | Meaning of "opzettelijk"; the date rested on Justel | `criminal-code-book-1-introduction-act-2024-02-29`, arts. 7, 77, 38; `criminal-code-harmonisation-act-ii-2026-03-30`, art. 252 | Condition added with the statutory definition of general and special intent and its application to special laws. 1 September 2026 now rests on art. 38 as amended by art. 252. |
| Those four plus lk-1adcd478, lk-4926044d | Which penalty regime applies around 1 September 2026 | Book I, arts. 2 and 77 | Timing claim added: no heavier penalty than at the time of the offence, and the most favourable provisions apply after a change. |
| Same six | Surcharge before 1 September 2026 was recorded as one factor 10 | `social-penal-code-aggravation-act-2025-12-19`, art. 2 and header | Corrected: "negentig" replaced "zeventig" on 1 February 2026, so there are three periods (factor 8, 10, 1.25 by my arithmetic). In lk-1adcd478 the minimum-fine timing now cites art. 5 of that Act. |
| lk-d314cbe7 (art. 71) | Not named in the follow-up; found while reading | `temporary-unemployment-control-card-royal-decree-2024-07-09`, arts. 6, 7 | Timing and exception added: in force 1 January 2025, a transitional paper card until 30 June 2025 (31 December 2025 at the latest), and no application to the sheltered-workshop joint committee. |

#### Created

None.

#### Conflicts between sources

- **Cancelling the economic first-day notice (lk-63945f78, register row 44; I did not edit the register).** There are three readings:
  - Royal decree of 14 November 2011, art. 1ter, third paragraph: from the fifth working day before the first day of suspension to the working day after it.
  - Social-security portal (not law): until the 15th of the month after the first unemployment day.
  - RVA page E53 (not law, updated 20 September 2024): a notice "can be cancelled or changed where needed", with no period.

  The RVA page confirms neither of the other two, so row 44 stands as written. It could note that the RVA page was read and is silent on the period.
- **Channel of the notices (second half of row 44).** RVA page E53 itself states the three registered-letter cases of art. 3 of the decree, so the portal is incomplete and not in conflict with it. The RVA page does not mention that a fax counts as a registered letter; the decree does.
- **Cancelling a strike or lock-out notice (lk-63945f78).** Two guidance pages differ and neither is law. The RVA strike page says until the date of the RVA management committee's decision. The portal says, for "other types", the 15th of the month after the last unemployment day. Flie's behaviour does not depend on this.
- **Force majeure notice (lk-c164663d).** RVA page E53 lists the nature of the force majeure (other than medical) among the notices an employer must send. The portal says force majeure carries no notice obligation. Both are guidance; I did not read the statutory text on this.
- **Daily agency contracts in construction (lk-e3535fea).** This is a difference of sanction between two agreements, not of rule. Both NLC agreement no. 108 (art. 11 § 1) and the PC 124 agreement ban them. Art. 41 of no. 108 lists art. 11 § 2 but not § 1 among the open-ended-contract cases; art. 15 of the PC 124 agreement does attach that consequence.

#### Still open

- **Art. 233/234 intent:** whether these articles require general or special intent, and whether "wetens en willens" meant the same in practice. Book I defines both kinds but does not classify the offences; case law was not read. The harmonisation Act II holds nothing on the Social Penal Code.
- **Offence continuing across 1 September 2026**, and whether art. 2 of Book I reaches administrative fines: the text does not say.
- **Regional allocation (lk-c8aef8b9, lk-c22859ae, lk-a1937daa):** art. 6 § 1, IX has no rule on which region is competent for a given undertaking or person. It names neither the entry traineeship nor making-available under art. 32bis. The transfer of the competence to the German-speaking Community is not archived. The federal-or-regional answer is recorded as a reading only; the PWA cheque price follows that reading.
- **Agreement no. 108 art. 7 § 4:** the section on agency replacement of a worker whose contract ended "cannot be applied" to PC 124 undertakings. What that means next to the three cases of the PC 124 agreement, and how sector restrictions relate to the present art. 23 of the Act, are questions of law.
- **Reference wage for an agency worker at a PC 124 user, and Constructiv rules (lk-07d042c8):** the PC 322 agreement of 2001 sets no wage and the scan cannot be quoted through the index.
- **Judgment 96/2026:** the operative part sets no date and maintains no effects. How the RVA applies it to rights already ended, and any repair legislation, is not in the saved texts.
- **Cancellation period for bad-weather notices:** still rests on portal guidance alone. The portal page's publication date is still unverified.
- **Control card:** whether the Minister moved the transitional end date beyond 30 June 2025; moot now.
- **Unchanged from the first follow-up**, because no newly archived text addresses them:
  - sickness and temporary unemployment on the same day (lk-19e0c468);
  - "suitable job" criteria (lk-27874e4c);
  - no-hire clause and placement fees (lk-f3611271);
  - per-employer or per-worker three months (lk-ab054304);
  - date of the reworded art. 65 of Regulation 883/2004 (lk-c30bb3f4);
  - epidemic Acts of 2021 (lk-4926044d);
  - earlier Justel versions (lk-3d5fe835, lk-92d528b7, lk-4735cff0);
  - outplacement texts (lk-cc8ee435).

#### Final check (exit code)

`python3 scripts/legal-review.py check > /dev/null; echo $?` printed 0 after prettier ran on the 20 edited files. No `scripts/__pycache__` was left behind; helper scripts are in the scratchpad only.

### P1-049, archived texts

Ten of the 44 propositions were corrected in place from the newly saved texts; the other 34 are unchanged. Nothing was committed, and only batch files were edited.

#### Settled

| File | What was open | Source id, passage | Change made |
|---|---|---|---|
| `lk-cfd33865` | "The royal decree on pay-statement content … not read" | `final-pay-statement-royal-decree-1966-09-27` art. 1 (`p-f1efd229c12c643d038c57ac`), art. 2 (`p-bb015348b19fff40ff78cf77`, `p-5f3f2c3409dae2115b7b58be`), art. 3 (`p-35a2f3118c27d60ca4b06e7a`); `pay-statement-data-royal-decree-2009-09-20` art. 1 (`p-a8107d617e106002a349e1f7`), art. 1bis (`p-7c453b01514b3258112d047c`), art. 2 (`p-6d46d237964290576e275a53`) | Two conditions and a timing added. The 1966 decree lists 15 items but applies only where no joint committee had a generally binding decision on 1 January 1967. The 2009 decree requires separate headings for overtime with and without tax reduction (it names the royal decree no. 213 construction hours) and, since 1 April 2024, the social and fiscal work bonus. e4 to e16 |
| `lk-c20d2f0c` | Payment methods; how a sectoral implicit agreement or custom on cash is established; the Act's "transitional rules, not read" | `scriptural-wage-payment-royal-decree-1986-03-05` art. 1 (`p-95c9d2c4246e69f302e6fbd9`), art. 3 (`p-27861bf59b3c5ef04e7b34d0`); `cash-wage-payment-royal-decree-2015-12-26` arts. 1 to 5 and header (`p-c9377d0c3df0ab2ba98e7426`, `p-b293c82364029c9befa72259`, `p-71e84d16370dda74282c0e05`, `p-e99ab5c9a81a95298db07760`, `p-8495c8a99acb297e84839ffd`, `p-0d7fe93b1330172fe6517217`) | Two conditions added: scriptural payment is only by circular cheque or transfer (item 1° deleted from 26 November 2026); a custom counts only after notification within 12 months, a 6-month contest period and publication on the FOD WASO site, and cash ends 2 months after a published contestation or termination. Garnishment exception and timing rewritten. e8 to e21 |
| `lk-48cf27ab` | "Only relevant where cash payment is allowed" | `cash-wage-payment-royal-decree-2015-12-26` (read; recorded in `lk-c20d2f0c`) | Limitation rewritten only: points to the 2015 procedure and says the PC 124 notice is not in the archive |
| `lk-0b8817b7` | When a wage paid in scriptural money counts as paid | `scriptural-wage-payment-royal-decree-1986-03-05` art. 2 (`p-08d687e7c48e9bba1e238134`) | Timing added: the day the account is credited; third working day after the date on a posted circular cheque; first working day after hand-over. Limitation added. e14 to e18 |
| `lk-3ec0cb20` | Implementing decree of art. 9quater (form, frequency) "not in the archive" | `performance-statement-royal-decree-1984-01-18` arts. 1 to 5 (`p-34f01c2983b667a71b5770ab`, `p-d0f1a5019edeb954f863ac3a`, `p-98d262cb4fd3a57c35f66287`, `p-1066feb2731e0bd86a6cdd30`, `p-1a406a298f12c668e35c8535`, `p-5f5a23a7ef36d7bab26aea35`, `p-7327777f226fa5f3e3e02825`) | Conditions added: the statement goes with each final pay statement; content per regime (arts. 2, 3, 3bis); daily entries the worker can consult; the art. 3ter relief for an employer whose register or devices record exact start and end times; retention under art. 25 of the 1980 social documents decree. Exception (art. 22, 3° regimes) and timing (1 January 1984; arts. 3bis and 3ter from the decree of 11 April 1985) added. Flie limitation rewritten. e6 to e19 |
| `lk-f51fb8cb` | "The indexed minimums in force are not in a saved text" | `rva-temporary-unemployment-amounts` (`p-00019d76a3ae26aff251f2b4`), *not law* | Quantity added: from 1 September 2026, 65 % minimum EUR 70.14 and maximum 89.06; 60 % minimum 64.74 and maximum 82.33. The minimums equal the art. 115 § 4 base amounts x 1.02^30. Limitation rewritten with the ceiling discrepancy below. e21 to e23 |
| `lk-e24d6632` | "RVA's guidance on strike and lock-out communications is not archived" | `rva-temporary-unemployment-strike-lockout` (`p-a4802f96af797152fe5174f9`, `p-2b60fa64225da59b4314b0ee`, `p-9fc2acd90e88095f27b27231`), *not law* | Timing added: the guidance confirms there is no specific deadline and asks for the communication as soon as the circumstances are known. Condition added: it can be changed until the management committee decides; the agency makes it for agency workers. e14 to e18 |
| `lk-59d3fab5` | Whether any exception to the full-day rule covers construction | Same RVA page (`p-2313fb39aa34f75e83eff1de`), *not law* | Condition added: the guidance states the full-day rule (no half days) and names no construction exception. Limitation says this does not settle whether a ministerial category exists. e19 |
| `lk-a23edc8c` | What the royal decree of 9 July 2024 removed from art. 137 | `temporary-unemployment-control-card-royal-decree-2024-07-09` title, arts. 3, 6, 7 (`p-9751d0a51633fe1f252ccadd`, `p-ad82bdd618fcca0120e2e2fd`, `p-ce4dbde25e4ffa6388fe6d64`, `p-65314ef2051f38a3b72de3a2`); RVA strike page (`p-aef2d303c2986f3b6d8a3df4`), *not law* | Timing rewritten: the decree repeals § 1, 2°, a), § 2, 3°, a), § 3 first paragraph and § 4 without reproducing them; it concerns the mandatory electronic control card, excludes the sheltered-workshop joint committee, and kept the old wording until 30 June 2025 for paper-card requests. Condition added from guidance: the paper C3.2A may no longer be handed out. e12 to e19 |
| `lk-24b4292e` | Regional competence cited from a text that was not saved | `special-act-institutional-reform-1980-08-08` art. 6, § 1, IX, 7°, b) (`p-118839aca43a2b1cecc96324`) | Condition added: activation of unemployment benefits is regional, with the federal institutions as sole operators. Limitation rewritten. e15, e16 |

#### Created

None.

#### Conflicts between sources

- **Temporary-unemployment maximum (`lk-f51fb8cb`):** two RVA guidance pages disagree, and no legal text settles it. Both readings are recorded and neither is chosen.
  - `rva-temporary-unemployment-wage-ceiling-t66` (*not law*): wage ceiling EUR 3,571.18 a month, which is EUR 137.35 a day and would give maximums of EUR 89.28 (65 %) and EUR 82.41 (60 %).
  - `rva-temporary-unemployment-amounts` (*not law*): maximums of EUR 89.06 and EUR 82.33, valid from 1 September 2026.
  - Limit C of art. 111 (legal text), indexed as 75.8270 x 1.02^30, gives EUR 137.35 a day, which matches T66 to within EUR 0.08 a month. How RVA reaches its table maximums was not reproduced.
- No other conflict. On the strike communication deadline the guidance and art. 137 § 6 agree (none).

#### Still open

- **Cash payment in PC 124** (`lk-c20d2f0c`, `lk-48cf27ab`): the 2015 decree only sets the procedure. The notices themselves are on the FOD WASO website and are not archived; the Act of 23 August 2015 (transitional art. 4) is not archived either.
- **1966 pay-statement list for PC 124** (`lk-cfd33865`): it applies only if the Joint Committee for Construction had no generally binding art. 15 decision on 1 January 1967; no such decision is archived.
- **Hours statement** (`lk-3ec0cb20`): the 1984 decree is silent on variable part-time schedules (art. 11bis) and on the electronic form. Whether Flie's time records are a "register or suitable device" under art. 3ter, and meet the art. 25 retention rule, is a legal-judgment question; it is recorded as not established.
- **Repealed art. 137, § 1, 2°, a)** (`lk-a23edc8c`): the wording is still not in a saved text. The link with the paper control card rests on the decree's title and RVA guidance. Whether the Minister extended the 30 June 2025 date was not checked.
- **Deleted items 1°** of arts. 1 and 2 of the 1986 decree (royal decree of 19 November 2026): former content is not in the saved text.
- **Regional activation schemes** (`lk-24b4292e`): which ones exist is not in a saved text.
- **Ministerial category under art. 74, § 1** (`lk-59d3fab5`): still not found.
- Unchanged from the first follow-up, because none of the saved texts address them:
  - electronic notice and temporary sites under Work Rules Act art. 14 (`lk-a0505f3f`);
  - scope of the one-fifth cap (`lk-316fbc7e`);
  - PC 124 supplements as "wage" (`lk-41d3e82c`);
  - decrees under Wage Protection Act arts. 2, 6 § 4, 20, 23 and 30 and Work Rules Act arts. 3 and 7;
  - the acts behind Work Rules Act art. 6, § 1 (`lk-78b0ec4a`);
  - the pre-2026 wording of art. 6, § 1, 1° (`lk-35b121b4`);
  - the other sector decrees of 17 August 2013 (`lk-94396d73`).

#### Final check (exit code)

`python3 scripts/legal-review.py check > /dev/null; echo $?` printed 0. Prettier passes on all 44 batch files, every new quote was asserted as a substring of the re-extracted passage, and `scripts/__pycache__` was removed.

### P1-050, archived texts

26 of the 42 proposition files in the batch were edited; no file outside the batch was touched, nothing was committed and no proposition was created. Every new quote was asserted as an exact substring of the re-extracted passage before saving. All edited files keep `id` and `review: null` and carry the Fable 2026-12-09 CORRECTED entry, with no duplicates.

#### Settled

| File | What was open | Source id, passage | Change made |
|---|---|---|---|
| lk-15b54cc4 | What a level-1 penalty contains; penalty wording before 1 September 2026 | `criminal-code-book-1-introduction-act-2024-02-29` art. 36 (p-e5cdd8b34dc2904f7a1e8667, p-09892c27c0214f81e12315f4), art. 38 (p-257c8a997bf1e58b58c4c415, p-91ad39c1d294233194014d48), section headings (p-7ea4c9161d0067fdb1c1ef8e, p-528951bb091f0dbc9c5cedba), commencement (p-f0803676ea34e8a468ce19c1); `criminal-code-harmonisation-act-ii-2026-03-30` art. 194 (p-2fc9fa9acc19e1dffb531618) | Two conditions listing the level-1 penalties for natural and for legal persons. One timing claim: the fine was EUR 250 to 15,000 until 31 August 2026. Limitation rewritten. |
| lk-f66d9fd2 | Same, for art. 227 | Same Criminal Code passages; harmonisation act art. 199 (p-67905d0da3e2bca2d1084cc4) | Same two conditions. Timing: the fine was EUR 100 to 20,000 before. New limitation. |
| lk-82df3ad6 | What art. 78 does to the art. 13 penalties of the National Register Act | Criminal Code art. 78 (p-2c025f9cf55afa75c207eb8e), commencement (p-f0803676ea34e8a468ce19c1) | Two conditions: the fine of a special law is multiplied by 8 for facts from 1 September 2026, earlier facts take the surcharges of the time, and § 6 caps the penalty; the conversion list of 5° and 6° is quoted. Limitation rewritten; two points left open (below). |
| lk-d3e7ffa5 | Same surcharge point, left unchanged in the first follow-up | Same art. 78 passage | Quantity added (multiplication by 8) and a limitation pointing to lk-82df3ad6. |
| lk-8853bc0c | Art. 13 penalty; what "certified" means | Same art. 78 passage | Quantity added. Limitation rewritten: the source register records that Justel's list of 321 implementing decrees names none on the certified register, so that stays open. |
| lk-0071098e | Royal decree on reporting discrepancies "not read" | `national-register-discrepancies-royal-decree-2008-03-19` art. 1 (p-9965afbc5bc81ae4a0191206), art. 2 (p-311fa63c2dedb5a1fe8b40eb), header (p-0d9a6bd19e124acabbcce64e), Report to the King (p-d669113b0f44ea34674328a3) | Two conditions: report by letter or electronically to the National Register service, with the reporter's identity, the difference and any supporting documents; per the Report (not normative) the Register only passes it on. Timing: in force 25 April 2008. Limitation rewritten. |
| lk-5ec1c671 | Commencement of art. 24 and of the amended provisions | `mobility-greening-act-2021-11-25` art. 3 (p-78dcf183b96861ead3d84a27), art. 12 (p-f2442ddfa06dc2013ea551e6); `various-fiscal-provisions-act-2026-02-10` art. 56 (p-8aa6d1345de630f7de00e4de), art. 59 (p-11cc97f496b772ab84fd1b2c) | Two timing claims: in force 1 January 2026, applying from assessment year 2027; art. 24's amendment in effect 9 January 2026; the Act of 10 February 2026 amends ITC art. 66, § 4 again. Limitation rewritten. |
| lk-8f265af6 | Commencement of ITC art. 550; art. 198bis not read; later version not analysed | Mobility act art. 10 (p-e903df95884981c8c569454f, p-cecee296d6ca5514a7d8f976), art. 12 (p-f2442ddfa06dc2013ea551e6, p-cb56690c50b409575ef277d4, p-0e24ddbdf2027d887a039dff); Act of 10 February 2026 arts. 58 and 59 (p-d82bff811c87c3cfe1073acb, p-11cc97f496b772ab84fd1b2c); `income-tax-code-art-550-income-2026` (p-e44961524d97eeeb04d4aceb, p-3969ee234b58fe72aa3d9a72); `income-tax-code-art-198bis-income-2026` (p-5e40cd9b1b25219759e8b43a) | Three timing claims: 1 January 2026 and assessment year 2027; art. 550 replaced again by art. 58 of the Act of 10 February 2026; changes scheduled for 2027 and 2028. Exception updated with the art. 198bis text. Limitations rewritten. |
| lk-43fdf21d | ITC art. 36, § 2, tenth paragraph; the art. 66, § 1 percentage; art. 198bis | `income-tax-code-art-36-income-2026` (p-0471b2f284b2b7ccaa6e47b2); mobility act arts. 3, 5° and 4 (p-78dcf183b96861ead3d84a27, p-d0b8aaad34c28b54ebc1fa48); art. 198bis (p-5e40cd9b1b25219759e8b43a) | Two conditions: the definition of a plug-in hybrid; the zero-emission rates from 100 down to 67.5 pct. Exception updated. Limitations rewritten. |
| lk-cebcfded | Consequence in art. 36, § 2, ninth paragraph inferred from anchor words | `income-tax-code-art-36-income-2026` (p-0471b2f284b2b7ccaa6e47b2, p-35717f969557edfd56e3e1aa); the income 2027 copy is identical for that paragraph | Condition with the full consolidated sentence and the FisconetPlus application note. Limitation rewritten; art. 66, § 1, fourth paragraph is still inferred. |
| lk-ab893221 | Which sentence of art. 15 the "onbepaald" note concerns, and whether it is in force | `employment-competitiveness-act-1996-07-26` art. 41 (p-9b98c5e13ff09d6c2bcaedaa), art. 42 (p-9c613b790b105f0c04bdf611), art. 51 (p-4b2195e033e123ece9a7d14a), chapter V heading (p-2a6ddc46e9f1c1d0e452be0a) | Timing claim rewritten: only the last sentence (copy to the joint committee chair) is concerned; in force six months after chapter V, itself at the latest 1 May 1997. Limitation rewritten. |
| lk-cfdcc921 | Amount of the birth-leave benefit | `health-insurance-royal-decree-1996-07-03` art. 223bis (p-aee04f01c77c03989f35e77e) | Art. 223bis does set the benefit. Quantity: the last seventeen days, 82 pct. of lost wage, wage counted up to EUR 104.1568 a day from 1 September 2026. Timing: amendment notes of 24 April and 12 November 2026. New limitation. |
| lk-c55d8418 | Benefit that tops up a lower wage after a maternity-protection measure | Same decree, art. 219ter (p-388f82c6f62020a408995c50) | Condition: maternity benefit of 60 pct. of the difference. New limitation. Not on your list, but the same saved text settles it. |
| lk-065ddfdb | Whether the Fund pays the complement to the half wage | `pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps` art. 3 (p-29a693436467980c32bf0ae8); `pc124-cao-2019-02-14-stamps` art. 2 (p-7e97273d9b6875796b1c1dc1) | Condition: 2.10 pct. contribution, of which 2 pct. is for bad-weather stamps; foreign employers outside the stamp rules owe the full guaranteed day wage. Partly settled only (below). |
| lk-7b9c29e6 | Whether time credit falls under art. 62 | `nar-cao-103-time-credit-coordinated` art. 7 (p-e81351336c195d8909f87164), arts. 22 and 23 (p-e10c648094ef4d91721bbaf3, p-067db7e46c41be2f2d4e34fa) | Limitation rewritten only: agreement no. 103 is not among the bases art. 62 lists and treats career break under the Recovery Act as a separate scheme. Not settled. |
| 15 files on the royal decree of 10 June 2001 | "Amendments after 9 March 2022 were not checked" | `docs/texts-to-download.md`: Justel's page retrieved again on 9 December 2026, still updated to 9 March 2022 | Sentence removed and a "9 December 2026, archived texts:" limitation added. |

The 15 files are lk-065ddfdb, 25faa330, 486ae3d4, 4d056a14, 66714027, 7809be0b, 7b9c29e6, 83dfe980, c55d8418, ca98e31f, cfdcc921, e50aead9, eb04a59f, ec417d63 and ffd44207. For 486ae3d4, 66714027, 7809be0b and ec417d63 this limitation is the only change, yet they carry the CORRECTED entry as the brief's rule requires.

Three items are my own reading or arithmetic, and the limitations say so:
- **Fine minimum:** that the Code's EUR 200 minimum survives the derogation in Privacy Act arts. 222 and 227.
- **Art. 13 fine:** EUR 16,000 to 320,000, being 2,000 to 40,000 multiplied by 8.
- **Art. 41 date:** 1 November 1997 as the latest commencement.

One small deviation: in the four tax files the old "Archived Justel text…" limitation line was edited in place without the "9 December 2026, archived texts:" prefix; the prefixed line sits beside it.

#### Created

None.

#### Conflicts between sources

None on a value Flie's behaviour depends on. Documentation only:
- **ITC art. 550, end dates:** the Act of 18 December 2025 (art. 26) reads "tot en met 31 december 2025" and "tot en met 30 juni 2023". The Act of 10 February 2026 (art. 58), which replaced the article, and FisconetPlus read "tot 31 december 2025" and "tot 30 juni 2023". Both are recorded in lk-8f265af6; neither is chosen.
- **ITC art. 66, § 4:** two amending routes lead to the same reference to §§ 1 and 1/1 and art. 550 (art. 3, 8° of the 2021 Act as rewritten in 2025, and art. 56, 3° of the Act of 10 February 2026). Recorded in lk-5ec1c671.
- **Download list versus the text:** `docs/texts-to-download.md` says the bad-weather complement is in `pc124-cao-2026-02-05-supplementary-unemployment-allowances`. That agreement's "wettelijke vergoeding" is the art. 51, § 8 supplement for temporary-unemployment days (EUR 2 a day, arts. 13 and 14), not the complement to the half wage of the interrupted day. Recorded in lk-065ddfdb; the download list was not edited because it is outside the batch.

#### Still open

- **Art. 13 prison term (lk-82df3ad6, d3e7ffa5, 8853bc0c):** art. 78, § 1 names up to five years of "gevangenisstraf" (6°) and five to ten years of "opsluiting of hechtenis" (5°), both level 3, but not ten years of "gevangenisstraf". This is a legal-judgment point.
- **Surcharges:** how the "2,5 opdecimes" of the 1952 Act from 1 September 2026 relate to the multiplication by 8. The Act of 3 March 2026 (harmonisation I) is not saved; harmonisation II does not mention the National Register Act (full-text search).
- **"Certified" register (lk-8853bc0c):** no implementing text exists in Justel's list.
- **Reporting duty (lk-0071098e):** the texts say "anyone" and attach no sanction; whether a private employer without Register access can "find" a difference is a question of application.
- **Bad-weather complement (lk-065ddfdb):** no saved agreement says in terms that the stamp is the complement of art. 2 of the 1981 decree. Whether the 2013 agreement is still in force unchanged, and the stamp's value, are not established.
- **Time credit (lk-7b9c29e6):** sub-sections 3 and 3bis of the Recovery Act and the RSZ instructions on declaring time credit are not saved.
- **Tax:** ITC arts. 32/1, 32/2 and 66 were not saved, so lk-68abbdd5 is unchanged and art. 66, § 1, fourth paragraph is still inferred. The saved art. 198bis has no title heading, so the taxpayers it concerns are not shown.
- **Work rules (lk-ab893221):** the royal decree setting the commencement of chapter V of the 1996 Act is not saved, so the exact date is unknown.
- **Birth leave (lk-cfdcc921):** the art. 223bis wording between 2023 and the 2026 amendment, and how the lost wage is calculated, were not read.
- **Unchanged from the first follow-up:** Judicial Code arts. 1034ter to 1034sexies (lk-45558677), the app or head-office notice questions, "dagloon" for hourly workers, good-conduct certificates and "strictly necessary" storage.

#### Final check (exit code)

`python3 scripts/legal-review.py check > /dev/null; echo $?` printed 0. Prettier reports all 26 edited files formatted. `scripts/__pycache__` was removed. The working tree has 25 other modified proposition files; they are outside this batch and were not touched by me.

## Third pass with texts saved later — 9 December 2026

Later on 9 December 2026 other sessions saved 59 more texts (Chamber documents on the Social Penal Code and Programme Act bills, RVA leaflets T66, E21 and E14, NLC agreements no. 103 ter to 103/7 and 108/3, the 1990 part-time decree, PC 124 agreements and tax texts, among others). Five Fable agents, one per batch, read those bearing on their propositions, starting from the open items of the second pass. Changed limitations start "9 December 2026, later saved texts:". Every new quote was checked as an exact substring of the re-extracted passage; edited propositions keep `review: null` and their single Fable `CORRECTED` entry for 2026-12-09. No proposition was created. `python3 scripts/legal-review.py check` exits 0. Parliamentary documents and RVA leaflets are recorded as *not law*.

| Batch | Propositions | Edited in this pass |
|---|---:|---:|
| [P1-046](p1-046.md) | 28 | 3 |
| [P1-047](p1-047.md) | 65 | 5 |
| [P1-048](p1-048.md) | 43 | 17 |
| [P1-049](p1-049.md) | 44 | 10 |
| [P1-050](p1-050.md) | 42 | 6 |
| **Total** | **222** | **41** |

Register changes ([open-question register](../../open-questions-details.md#q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d)): rows 44 to 46 gain the readings of the later texts; row 49 (×8 or ×10 for fines of special laws) and row 50 (Justel's consolidation of Welfare Act art. 31sexies omits words added from 1 January 2027) are new.

### P1-046, later saved texts

3 of the 28 proposition files were corrected in place; the other 25 are unchanged because no later saved text settles anything in them. Nothing committed, no propositions created, only files from `all-046.txt` edited. Each edited file already had the Fable `CORRECTED` entry for 2026-12-09, so none was duplicated; `review` stays `null`.

#### Settled

| File | What was open | Source id, passage | Change made |
|---|---|---|---|
| lk-7a14b33f | Titles of the repealed subsections 6 and 9 rested on the RSZ instructions only; how art. 107/1/1 works for reductions under those repealed subsections | `programme-act-2026-05-30-justel`, art. 113 (p-945d8a928daa43ee8a5cbbfa) and chapter 6 heading before art. 120 (p-9f7f7193a9507192b582267c); `chamber-doc-56-1378-001-programme-act-bill`, memorandum (p-06b184cf2c99407cd49c3585, p-9d11907c2166602de6c99cbb, p-fce9fd8a90d51e997c900fd9) and Council of State advice (p-840e94e402756517b706617e) | e28–e36. The Act itself names both subsections (collective working-time reduction and four-day week; permanent full-time hospitality workers). New condition: art. 113 keeps the subsection 6 reduction for systems introduced before 1 July 2026, as it stood on 30 June 2026, for the remaining duration. New condition from the memorandum (*not law*): withdrawal is optional for the court, special fraudulent intent, list of advantages, and the advantage is fixed concretely per worker and quarter. Limitation split and rewritten. |
| lk-11ecf93e | Statutory basis of the refusal for employers in default or using undeclared work | `social-security-principles-act-1981`, art. 38 § 3octies (p-b2cfedfe4385b85aac5c462e, p-bd5f5165c1b500f2e87a06f7) | e19–e24. New exception: eight listed situations (the fifth is work by a worker for whom no contributions were paid); the King sets the period of loss, expressly including Programme Act (I) 2002 reductions (quarter plus 4, or 8 on repetition within 24 months); unjustified non-payment is only added by royal decree; in force 1 July 2005. Limitation rewritten. |
| lk-985397d7 | French T66 wording of the 36-month review case was unclear | `rva-infosheet-t66-temporary-unemployment-benefit-amount` (p-96f2fd1f660ca49c6a139648), *not law* | e19–e20. The Dutch leaflet says "more than 36 months without temporary unemployment", matching art. 133 § 1, 4° a); the French sentence is a translation slip. Same EUR 3,571.18 ceiling confirmed. Limitation rewritten. |

One thing to know about lk-11ecf93e: the text that settles it is from the earlier archive (second pass), not one of the 59 later texts. I found it while searching the later French texts of the 1969 Act and the 1944 decree-law, which hold no such rule; the limitation says so.

Texts used: `chamber-doc-56-1378-001-programme-act-bill`, `rva-infosheet-t66-temporary-unemployment-benefit-amount`, and re-reads of `programme-act-2026-05-30-justel` and `social-security-principles-act-1981`.

Texts read with no bearing on an open point:
- `rva-infosheet-e21-construction-economic-causes`: last update 18.03.2025, same content as the E21 copy already cited (EUR 5.20, 4,155 and 3,500.99).
- `rva-infosheet-e14-c4-unemployment-certificate`: full unemployment, C4 form.
- `chamber-doc-56-1378-003`, `-017`, `-019`, `-039`: overtime, indexation, energy and arts. 56–88; none touches arts. 111–136.
- `social-security-act-1969-fr`, `decree-law-1944-12-28-social-security-workers-fr`: no refusal rule.
- `jobsdeal-act-2019-03-23`, `social-agreement-act-2021-12-12`, `itc-royal-decree-annex-iiiter-income-2026`: no hits on temporary unemployment or contribution reductions.
- `unemployment-ministerial-decree-1991-11-26-fr`: its searches returned nothing because of the encoding of accented characters in the copy, so it was not actually read; the Dutch text of arts. 40–41 was already applied in the earlier passes.

#### Created
None.

#### Conflicts between sources
None new.
- **Not a conflict (lk-7a14b33f):** the bill's transitional rule (its art. 103) had 1 April 2026 / 31 March 2026; the adopted Act (art. 113) has 1 July 2026 / 30 June 2026. The bill is not law; this is recorded in the limitation.
- **Wording difference (lk-11ecf93e):** the RSZ instructions say the employer is "found guilty" of using undeclared work; art. 38 § 3octies says "does or has work done". Recorded in the exception text, neither reading chosen beyond quoting the Act.
- The two earlier conflicts are untouched by the later texts: temporary revocation of the eC3.2 (lk-af5f303f) and earliest day to confirm the eC3.2 (lk-f47d23e3).

#### Still open
- **lk-7a14b33f:** whether the court may withdraw advantages for quarters before 1 July 2026. The chapter has no transitional rule and the memorandum is silent; this is a criminal-law-in-time question. Also unexplained: why art. 107/1/1 names subsection 9, repealed the same day with no transitional rule. The main committee report is not saved.
- **lk-11ecf93e:** the royal decrees under art. 38 § 3octies (period of loss, the non-payment situation, procedure) are not saved, so who decides, by what procedure, and what "wholly or partly" means remain unread.
- **lk-985397d7:** the gap between the daily maxima on the RVA amounts page (82.33 / 89.06) and 60% / 65% of 1/26 of EUR 3,571.18 (82.41 / 89.28, my arithmetic). The Dutch T66 gives no daily amounts. Pivot-index dates are also still unread.
- **lk-82b067c1:** the indexed amount of the EUR 5 art. 29 allowance after 1 February 2025. The Dutch T66 only refers to the FOD WASO site, and the new E21 copy still shows the 2025 figures.
- **lk-ea62d999:** the commencement instrument for the 60% / 65% rates on 1 January 2024. The Dutch T66 repeats the date as guidance; consolidated art. 114 § 6 carries no amendment note.
- **Unchanged from the second pass, no later text bears on them:**
  - "long-term job seekers" not combinable with the social maribel (lk-0c05ba56);
  - the 25% fourth-quarter increase for PC 124 (lk-88fa67aa);
  - quarter amounts of S0 and S2 (lk-c7d3488b);
  - the RSZ model declaration for continuation (lk-0b95d760);
  - the validation book (lk-af5f303f);
  - the transition end date (lk-df01222d);
  - excluded groups for the structural reduction (lk-84a69e14);
  - the NISS upload format (lk-e49a8c7c);
  - who pays after day 7 when only the prior communication is missing (lk-828acfbf);
  - calendar days in art. 49 (lk-ca4d676b);
  - a PC 124 decision on the 2027 building holiday (lk-9132f0da).

#### Final check
`python3 scripts/legal-review.py check > /dev/null; echo $?` printed 0 (stderr shows only version-date warnings on Flemish Energiebesluit and VLAREBO propositions from other batches). Every new quote was asserted as an exact substring of the re-extracted passage before writing. Prettier was run on the three files and no `scripts/__pycache__` is left.

Edited files:
- /home/user/Flie/docs/legal-knowledge/propositions/lk-7a14b33f-3ff0-47ed-9454-baaf2055c06a.json
- /home/user/Flie/docs/legal-knowledge/propositions/lk-11ecf93e-5ae0-4ede-9f90-33166fdb2ee7.json
- /home/user/Flie/docs/legal-knowledge/propositions/lk-985397d7-adcd-46e0-9be8-75e76514e407.json

### P1-047, later saved texts

Five of the 65 proposition files were corrected; the other 60 are untouched. Every new quote was checked as an exact substring of the re-extracted passage, `id` and `review: null` are unchanged, and each edited file has exactly one Fable 2026-12-09 CORRECTED entry (no duplicate added). Files were formatted with prettier. Nothing was committed, downloaded or archived, and I did not edit the open-question register.

Texts used:
- `chamber-doc-56-1373-001`, `-002`, `-003` and `-004` (parliamentary documents, not law)
- `working-time-part-time-overtime-royal-decree-1990-06-25`
- `council-of-state-advice-79084-checkinatwork-2026-04-15` (not law)

The Council of State opinion led me to re-read three texts saved earlier: `programme-act-2026`, `checkinatwork-amendment-royal-decree-2026-09-16` and `welfare-act-1996`. `social-security-act-1969-fr` and the other 52 new texts bear on no proposition in this batch.

**Register row 45 (art. 40 commencement), for you to apply:** the parliamentary documents support 1 September 2026 and give no basis for Justel's 11 April 2026.
- The bill as tabled already lists article 40 in its commencement article 64 (`chamber-doc-56-1373-001`, p-5981529c).
- The memorandum presents article 40 as an adaptation to the new Criminal Code (p-9150a26d, referring to art. 39, p-93a52ff3).
- On article 64 it says such adaptations should start together with the Acts of 29 February 2024 (p-87409514).
- The committee recorded no remarks on arts. 35 to 44 or 45 to 64 (`-002`, p-a50be700, p-f9e74c2d).
- The committee text has the same list (`-003`, p-5b3e9fb3) and the plenary text is stated to be identical (`-004`, p-12fb34c1).
- None of the four documents mentions 11 April 2026.
- The memorandum also fits the pattern in the row: arts. 42 and 43 ("opzettelijk") are new-Code adaptations and are listed; arts. 41 and 44 are advisory-council recommendations and are not. That is the opposite of Justel's footnotes.

#### Settled

| File | What was open | Source id, passage | Change made |
|---|---|---|---|
| lk-0393a23b (SPC 175/1 § 8) | Art. 40 date: Justel footnote against art. 64; no explanation for the difference | `chamber-doc-56-1373-001` p-ffae6cee, p-5981529c, p-9150a26d, p-93a52ff3, p-87409514; `-002` p-a50be700, p-f9e74c2d; `-003` p-5b3e9fb3; `-004` p-12fb34c1 | New timing claim (marked not law) with 13 quotes (e27 to e39). New limitation: Reading B is what the Act says and what its preparatory documents describe; Reading A rests on the Justel annotation alone. Both stay on record. |
| lk-79fc0b3b (SPC 183/1) | Two-step commencement of art. 45 confirmed from the Act and Gazette only | `-001` p-217c0c2a, p-5981529c; `-003` p-5b3e9fb3 | New timing claim: "45, 1°" alone was listed from the bill onwards. Item 1° adapts the mental element for the new Criminal Code; item 2° is an advisory-council recommendation. Limitation notes that the exemption wording follows art. 264 of the new Criminal Code after the Council of State's opinion (read, not quoted). |
| lk-77edb521 (SPC 184/1/2 § 5) | Art. 47 "not listed" known from the Gazette only | `-001` p-cdbf8802, p-6f5103d6, p-5981529c | New timing claim: art. 47 was never listed; the memorandum presents § 5 as an advisory-council recommendation, not a new-Code adaptation. Limitation: 11 April 2026 is still Justel's figure only. |
| lk-2551526e (SPC 132, attendance registration) | "Later amendments not mapped"; implementing decrees not re-read | `council-of-state-advice-79084-…` p-fce0ffc0, p-47238a5e, p-4507aefd (not law); `programme-act-2026` p-641cebde (art. 126), p-28c919c2 (art. 127), p-47597634 (art. 129), p-b279b0d2 (art. 130); `checkinatwork-amendment-royal-decree-2026-09-16` p-58a882a3 (art. 8); `welfare-act-1996` p-d8919dc1, p-8e9bd7ac | **Correction:** the Welfare Act wording quoted in the first condition is Justel's consolidated text, which already includes amendments in force only from 1 January 2027. The condition now says so. Two new timing claims: the changes of 1 January 2027, and the Council of State opinion. |
| lk-d5bd52f3 (SIOD checklist, authorised absence) | Whether any statutory text supports a written request by the worker | `working-time-part-time-overtime-royal-decree-1990-06-25` p-d5dec1c1 (art. 1), p-d1bb1a87 (art. 5) | New condition: for part-time workers, a schedule shift at the worker's written request (or a swap by written agreement) removes the overtime surcharge but leaves the deviation control of Programme Act art. 160 and following intact. It supports the part-time condition only; it is a pay rule, not a rule on authorised absence. |

For lk-2551526e, the 1 January 2027 changes are:
- art. 31quinquies gains "onmiddellijk worden";
- art. 31sexies § 1 loses "en dagelijks" and gains "bij elke aankomst en vertrek";
- art. 31sexies § 3 is repealed;
- in the Social Penal Code the Programme Act amends art. 132/1 only (art. 130), not art. 132.

#### Created
None.

#### Conflicts between sources
- **Art. 40 of the Act of 16 March 2026 (SPC art. 175/1 § 8)**, unchanged in substance, now with the parliamentary record. Recorded in lk-0393a23b.
  - Reading A: 11 April 2026, the Justel footnote in the consolidated Code (`social-penal-code-2010`, p-7259d611), an editorial annotation.
  - Reading B: the day the new Criminal Code enters into force, 1 September 2026, from art. 64 as published in the Gazette, now backed by the bill, memorandum, committee report and adopted texts (not law).
  - No Flie behaviour depends on it.
- **Welfare Act art. 31sexies § 1 from 1 January 2027** (new, recorded in lk-2551526e, neither chosen).
  - Art. 127, 2° of the Programme Act of 30 May 2026 adds "bij elke aankomst en vertrek" to the paragraph (`programme-act-2026`, p-28c919c2).
  - Justel's consolidated Welfare Act shows only the deletion marker "[3 ...]3" and not the added words (`welfare-act-1996`, p-8e9bd7ac).
  - The Act is the legal instrument; the consolidation is editorial. This matters for Flie's wording about check-in and check-out registration from 2027.
- Not a conflict: the Council of State opinion cites the programme bill by draft article numbers (120 to 127); the Act numbers them 124 to 131.

#### Still open
- **SPC art. 132 items 9° to 11° after 1 January 2027 (lk-2551526e):** they still name art. 31sexies § 3, which is then repealed. The saved consolidation does not show what § 3 contained, and whether art. 132 was adapted by a text published after the saved Code (amendments to 1 June 2026) was not established.
- **Authorised absence, three general conditions (lk-d5bd52f3):** request by the worker, a writing with the reason per day, and normal work agreed. Still no statutory text; the 1990 decree covers part-time additional hours only. They remain the inspection's position (guidance, not law).
- **Mitigating circumstances against the half-maximum floor (lk-9635572e):** the 56-1373 memorandum (arts. 30, 31, 33) does not address it. It remains a legal-judgment question.
- **Unchanged from the second pass**, because none of the 59 texts covers them:
  - Brussels and SPC art. 175 (lk-f203e795).
  - Whether a date has been set for art. XII.25 § 5, third paragraph, of the Code of Economic Law (lk-0a89f633, lk-f9f373e8).
  - The royal decree of 14 October 2005 on attendance registers and any decree under art. 4 § 3 of royal decree No. 5 (lk-22741d4b).
  - Commencement of the original art. 4 § 2 of royal decree No. 5 (lk-7a1cbeb9).
  - Which forms carry the data of SPC art. 150 (lk-d8af65ba).
  - Present name of the inspectorate and any electronic channel for royal decree 1980 arts. 18 and 22 (lk-b4552a84, lk-4859c3bd).
  - French and German texts of the Code.

#### Final check
`python3 scripts/legal-review.py check > /dev/null; echo $?` printed 0. The untracked `scripts/__pycache__` was deleted.

Edited files, all in `/home/user/Flie/docs/legal-knowledge/propositions/`:
- lk-0393a23b-7f1b-493c-850a-2df217395d3d.json
- lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4.json
- lk-77edb521-139f-45c3-bff5-2ade20cb3cca.json
- lk-2551526e-3b3f-4686-8dfe-486144fecdae.json
- lk-d5bd52f3-42dd-46f6-8dff-14b9cf419166.json

### P1-048, later saved texts

17 of the 43 proposition files were corrected in place; the other 26 are unchanged. Nothing was committed, no proposition was created and no register or report page was edited. New limitation lines start "9 December 2026, later saved texts:". Every new quote was checked programmatically against the re-extracted passage.

Texts used:
- `chamber-doc-56-1373-001-social-penal-code-bill` (002, 003 and 004 were read; nothing was quoted from them)
- `nar-cao-108-3-temporary-agency-work-2022`
- `rva-infosheet-e21-construction-economic-causes`
- `rva-infosheet-e14-c4-unemployment-certificate`
- `rva-infosheet-t66-temporary-unemployment-benefit-amount` (named in a limitation only)
- `unemployment-ministerial-decree-1991-11-26-fr`

Texts read that bear on none of this batch's propositions:
- `chamber-doc-56-1378-*`: this is the Programme Act of 30 May 2026. It holds nothing on art. 212 of the Programme Act of 18 July 2025 or on judgment 96/2026.
- `programme-act-2025-07-18-erratum`: fiscal articles 40 and 66 only.
- `jobsdeal-act-2019-03-23`: fiscal.

#### Settled

| File | What was open | Source id, passage | Change made |
|---|---|---|---|
| lk-7cf34716, lk-26f40e4d (Social Penal Code art. 233); lk-851e9ada, lk-9f7197ed (art. 234) | Whether "opzettelijk" means general or special intent, and whether "wetens en willens" meant the same | `chamber-doc-56-1373-001-social-penal-code-bill`: commentary on arts. 56 and 57 (p-2234b6e0…, p-4e777d6e…, p-49bb14ca…, p-63c2af98…), on art. 31 (p-236dd8ad…), Council of State remark 14 (p-13760798…) | Condition on "opzettelijk" rewritten: the memorandum (not law) says general intent must be named by replacing "wetens en willens" with "opzettelijk", and the Council of State says general intent suffices. Recorded as the legislature's stated intention. Whether purpose wording in the article amounts to special intent is left to the courts. |
| Those four plus lk-1adcd478, lk-4926044d | Surcharge factors 8, 10 and 1.25 were my arithmetic only | Same bill, commentary on art. 2 (p-12fe0c0c…) | Quantity claim now cites the memorandum for factor 8 and factor 1.25, "((0,025 + 0,1) × 10)". Factor 10 for ninety decimes stays arithmetic. |
| Same six | Which penalty regime applies around 1 September 2026 | Same bill, Council of State point 9 as quoted in the memorandum (p-cea0d2f1…) | Timing claim extended: Book I applies to acts from entry into force, and to earlier acts if the new arrangement gives a milder penalty in concreto. The memorandum answers that the bill does not aim to combine regimes. |
| lk-e3535fea (Temporary Work Act art. 8bis) | Art. 34 of NLC agreement no. 108 was recorded from the coordinated text, which stops at no. 108/2 | `nar-cao-108-3-temporary-agency-work-2022`, arts. 1 and 2 and recitals (p-67701f44…, p-eb1a2c6b…, p-bf832ee9…) | Condition corrected: from 1 January 2023 the proof of need is statistically supported only at the explicit request of the worker representatives. Both wordings are given with dates. Timing claim added: indefinite duration, in force 1 January 2023, and the recital on a special social security contribution. |
| lk-ae6219ed, lk-c6511ff1, lk-1a8dd339 | Whether no. 108/3 changes the articles recorded from the coordinated text | Same source, art. 1 | Limitation only: no. 108/3 changes only art. 34 § 1, 2°, so the recorded articles are unaffected. |
| lk-63945f78 (portal: electronic notices) | No RVA instruction on cancelling a notice was found; decree and portal differed | `rva-infosheet-e21-construction-economic-causes` (updated 18 March 2025; not law), p-01a6584d…, p-bdd25333…, p-695d02ad… | Timing claim added: the RVA states the decree's window as "the law". It says the application accepts later cancellations, which are disregarded on bad faith or repetition. Condition added: the agency sends the notices for agency workers. |
| lk-c164663d (portal: valid suspension) | Seven days' wage for a late advance notice and the capped wage were not recorded | Same leaflet, p-3d0b03a3…, p-c2ee66f3…, p-e38df261…, p-15646291… | Condition added as guidance: seven days' normal wage, then a capped wage (EUR 3,500.99 gross per month at the leaflet's date). A premature notice counts as no notice. A late notice is accepted from the working day before it was sent. Repayment applies to periods from 1 July 2022. |
| lk-19e0c468 (arts. 60, 61) | Sickness and temporary unemployment on the same day | Same leaflet, p-8a7bd96d… | Condition added as guidance: the notice stays valid, the worker marks the sickness on the control card and gets no unemployment benefit for those days. |
| lk-d314cbe7 (art. 71) | Whether the transitional paper card ran past 30 June 2025; RVA practice for construction | Same leaflet, p-c080ddad…, p-150d33ee…, p-e48db583… | Timing extended: in March 2025 the RVA named 30 June 2025 "at the latest". Condition added with the two leaflet statements; see conflicts. |
| lk-ab054304 (arts. 57, 59) | Meaning of "stuit" in ministerial decree art. 34 | `unemployment-ministerial-decree-1991-11-26-fr`, art. 34 (p-f55d861b…) | The French text says two weeks of full resumption make a new three-month period run; added to the condition. |
| lk-9e2d08dc (art. 55) | How the RVA treats PC 124 rest days | `rva-infosheet-e14-c4-unemployment-certificate` (updated 21 October 2025; not law), p-ad5fe6eb… | Construction condition extended; see conflicts. |
| lk-6ed06e9e (art. 28) | How the working-time element is declared | Same leaflet, p-2a71af94…, p-c37c50a1… | Condition added as guidance: definitions of factors S and Q, Q = S for a full-time worker, and the construction example Q = S = 40. |

#### Created

None.

#### Conflicts between sources

- **Cancelling the economic first-day notice (lk-63945f78, register row 44; register not edited).** There are now four statements:
  - Royal decree of 14 November 2011, art. 1ter: from the fifth working day before the first day to the working day after it.
  - RVA leaflet E21 (not law, 18 March 2025): the same window, called "the law". The application allows later cancellation, which is disregarded on bad faith or repetition.
  - Social-security portal (not law): until the 15th of the following month.
  - RVA page E53 (not law): no period.

  E21 narrows the difference to "legal period versus what the tool accepts", but it names no 15th. Both readings stay recorded and neither is chosen. Row 44 could note this.
- **PC 124 rest days (lk-9e2d08dc).** The PC 124 agreement of 10 February 2022, art. 5 § 1, says the rest days suspend the contract and give a flat-rate allowance. RVA leaflet E14 (not law) calls them "12 paid rest days a year" when computing Q = S = 40 and says this is the situation in construction. Both wordings are recorded.
- **Control card in construction (lk-d314cbe7).** Art. 71 of the unemployment decree says PC 124 workers "always" comply, whether or not there is an actual suspension. Leaflet E21 (not law) says the electronic eC3.2 is filled in "from the first unemployment day", and repeats the from-the-first-day-of-the-month rule only for the paper C3.2A-bouw. Both are recorded; the decree is the legal instrument.
- **Capped wage or ceiling (lk-c164663d), a difference of date.** E21 (March 2025) gives EUR 3,500.99 per month; T66 (1 September 2026) gives EUR 3,571.18. Neither was checked against the royal decrees of 3 May 1999.
- **Inside the parliamentary document (not law).** The memorandum names 8 April 2026 as the day the new Penal Code enters into force, and speaks of replacing "zeventig opdecimes". The law says 1 September 2026 (Act of 30 March 2026) and "negentig decimes". The legal texts stand; this is noted in the limitations.

#### Still open

- **Arts. 233 and 234 intent:** only the drafters' intention is recorded. Case law on "wetens en willens", and whether the purpose wording in art. 233 is a special intent, were not read.
- **Offence continuing across 1 September 2026, and whether art. 2 of the Penal Code reaches administrative fines:** not addressed in the bill, the report or the adopted texts.
- **NLC agreement no. 108/3:** the royal decree making it generally binding is not archived. The Act or decree introducing the special contribution on successive daily contracts was not looked up.
- **Bad-weather notices:** the cancellation period still rests on the portal page alone, because E21 covers economic reasons only. The portal page's publication date is still unverified.
- **Sick day inside temporary unemployment (lk-19e0c468):** who pays, guaranteed wage or health insurance, is not in E21.
- **Ministerial decree art. 34 (lk-ab054304):** whether the three months run per employer or per worker is not said in either language version.
- **PC 124 rest days:** who pays the allowance and how the RVA treats the days under arts. 46 and 55.
- **Reference monthly wage of art. 28 § 2 (lk-6ed06e9e):** not looked up.
- **Judgment 96/2026 (lk-f5ba7c1a):** how the RVA applies it and any repair legislation. The 56-1378 documents turned out to be the Programme Act of 2026 and say nothing on it.
- **Unchanged, because no later saved text addresses them:**
  - regional allocation for PWA, the entry traineeship and art. 32bis (lk-c8aef8b9, lk-c22859ae, lk-a1937daa);
  - agreement no. 108 art. 7 § 4 and art. 23 of the Act (lk-c6511ff1);
  - reference wage for an agency worker at a PC 124 user (lk-07d042c8);
  - "suitable job" criteria (lk-27874e4c);
  - no-hire clause and placement fees (lk-f3611271);
  - date of the reworded art. 65 of Regulation 883/2004 (lk-c30bb3f4);
  - epidemic Acts of 2021 (lk-4926044d);
  - earlier Justel versions (lk-3d5fe835, lk-92d528b7, lk-4735cff0);
  - outplacement texts (lk-cc8ee435).

#### Final check (exit code)

`python3 scripts/legal-review.py check > /dev/null; echo $?` printed 0 after prettier ran on the 17 edited files. No `scripts/__pycache__` was left behind; helper scripts are in /tmp/claude-0/s/911706071022/scratchpad/p48/ only.

### P1-049, later saved texts

Ten of the 44 propositions were changed in place; the other 34 are unchanged. Nothing was committed, no register was edited, and only batch files were touched.

Texts used: `rva-infosheet-t66-temporary-unemployment-benefit-amount`, `rva-infosheet-e21-construction-economic-causes`, `rva-infosheet-e14-c4-unemployment-certificate` (all three *not law*), `working-time-part-time-overtime-royal-decree-1990-06-25`, `pc124-cao-2014-06-12-board-lodging`, `pc124-travel-cao-binding-2015-04-10`, `unemployment-ministerial-decree-1991-11-26-fr` (searched, nothing found).

Texts read and not used, because they bear on none of the batch's propositions:
- `annual-holidays-art-18-amendment-act-2026-02-11` (holiday contribution rate from 6 % to 10 %);
- `social-agreement-act-2021-12-12` (no mention of work rules, wage protection or temporary unemployment);
- `chamber-doc-56-1378-001`, `-003`, `-017`, `-019`, `-039` (their only "Act of 12 April 1965" is the gas transport act).

The other ids in the list concern other batches.

#### Settled

| File | What was open | Source id, passage | Change made |
|---|---|---|---|
| `lk-59d3fab5` | Whether any exception to the full-day rule covers construction; what Q is in construction | E21 `p-fe5910d068de22fade52489a`; E14 `p-ec09eca6d69bc61f6eb297a4`, `p-ad5fe6eb4244821b0ae9f4aa`; T66 `p-a6f96cd616974b411b96d092` (all *not law*); French ministerial decree searched | Two conditions added. E21 states the full-day rule for construction workers (8-hour worker cannot be put out for 4 hours) and names no exception. E14 explains Q and gives "the situation in the construction sector" as 40 hours with 12 paid rest days, Q = S = 40. Limitation added. e20 to e25 |
| `lk-a23edc8c` | "Whether the Minister used the power to extend the transitional date was not checked"; practice of the certificates | E21 `p-150d33eee4dc47899d586650`, `p-48e087104c006af6c1cbcf52`, `p-bf9050e53d9e29c369e75b08`; E14 `p-dea0bc11fc58c6f5e9777fd4`, `p-ffdb6549bd3248df172005d0`, `p-31201817171b7fd1f1840a10`, `p-eeab3bdc7c3695a9cda0b854` (*not law*) | Two conditions added: C4 at the latest on the last working day, on paper or by e-ASR scenario 1 plus a paper C4-ASR; "uninterrupted successive contracts" as the leaflet reads it; ASR scenario 5 once per month and worker; paper control cards until 30 June 2025 at the latest (PC 327 indefinitely), no later date mentioned. Limitation rewritten: guidance only, no legal text on an extension. e20 to e27 |
| `lk-6bc0cfd3` | Guidance on occasions and deadline not read | E21 `p-6e9ff955806ecdf336802a23`, `p-329d1fba27b19a8ac985b972`; T66 `p-96f2fd1f660ca49c6a139648` (*not law*) | Timing added (16 June gives 31 August; 1 September gives 30 November, same as art. 92, § 2). Condition added: guidance lists the same occasions, with automatic filing in the cases of b) and d). e15 to e20 |
| `lk-f51fb8cb` | Why two RVA pages disagree on the maximum | T66 `p-96f2fd1f660ca49c6a139648`, `p-524144880a6043c368bc9a6a`; E21 `p-59f30736457c4763b6ec06b2` (*not law*) | Not settled; recorded. Quantity added (Dutch T66 repeats EUR 3,571.18; E21 gives EUR 3,500.99, undated). Timing added (start-date discrepancy, see conflicts). Limitation added. e24 to e27 |
| `lk-6ec62b8b` | Control-card duties "outside this package" | E21 `p-c080ddadf45495fa2db3c1dd` (*not law*) | Condition added: eC3.2 mandatory since 1 January 2025; the worker records all work before starting it, plus sickness, holidays and paid unworked days, and sends the card at month end. Limitation added. e12 to e14 |
| `lk-914e81db` | Electronic scenarios only referenced | E21 `p-329d1fba27b19a8ac985b972`, `p-3347caa917c69a32aec35fb3`; E14 `p-0b8497af63e60caaa96ba540`, `p-a55f8e78ed0cb2ceb92fab86` (*not law*) | Condition added: a print of ASR scenarios 2 and 5 goes to the worker; the C4 may be paper or e-ASR scenario 1. Limitation: nothing on the language of the copy. e11 to e14 |
| `lk-429928d6` | PC 124 agreement shortening the notice "not checked"; pay consequence of the notified schedule | `working-time-part-time-overtime-royal-decree-1990-06-25` art. 1 (`p-d5dec1c1a1e79aea9adc670b`), art. 2 (`p-86d8fa8137d231659fc693a7`), art. 5 (`p-d1bb1a87593573e2d7b6d4f7`) | Condition added: hours outside the notified variable schedule are additional performances paid with the overtime supplement beyond a credit, except after a written swap or the worker's written request; not for performances under a CAO on schedule changes. The seven-day term itself stays open. e9 to e13 |
| `lk-316fbc7e` | Which sums fall under the art. 23 list and cap | `programme-act-2022-12-26` art. 53 (`p-d259e16e615a1422b00fd75e`, already saved); E21 `p-15646291b41d4a0fc3a6de8c` (*not law*); `pc124-cao-2014-06-12-board-lodging` art. 6 (`p-9bbe38192263c541a949bcf6`), art. 7 (`p-cf93a8d426df4a629ab9b45f`) | Not settled; two conditions and a limitation added (see conflicts). e15 to e18 |
| `lk-569ee0e7` | No PC 124 text on board and lodging read | `pc124-cao-2014-06-12-board-lodging` arts. 4 and 5 | Limitation only: employer must provide board and lodging or pay EUR 12.47 and EUR 26.11 per working day (1 July 2014, indexed quarterly); the agreement does not call it wage in kind |
| `lk-cfd33865` | PC 124 rule on pay-statement content | `pc124-travel-cao-binding-2015-04-10` art. 9 | Limitation only: points to `lk-4cdca7b6` and `lk-c065dfa8`, which already record it; it is not an art. 15 decision, so the 1966 question stays open |

#### Created

None.

#### Conflicts between sources

- **Wage ceiling for temporary unemployment (`lk-f51fb8cb`; bears on row 46 of the open-question register, register not edited).** Three guidance figures, no legal text with an indexed amount; none is chosen.
  - Dutch T66 (`rva-infosheet-t66-temporary-unemployment-benefit-amount`, *not law*): EUR 3,571.18 a month, indexed 1 September 2026. This is the same as the French T66 already in row 46, so it does not explain the lower maximums of the amounts table (EUR 89.06 and 82.33 against EUR 89.28 and 82.41).
  - E21 (`rva-infosheet-e21-construction-economic-causes`, *not law*): EUR 3,500.99 gross a month, undated. It is not the T66 figure one index step earlier (3,571.18 / 1.02 = 3,501.16). The same sentence is in the older saved copy `rva-infoblad-e21-construction-economic`.
  - Row 46 could mention E21 as a third guidance figure; behaviour is unchanged (documentation only).
- **Start date of the 60 % and 65 % rates (`lk-f51fb8cb`).** T66 (*not law*) says "from 1 January 2024"; the Justel footnotes date the present wording of arts. 114 and 115 from 1 March 2026 (Act of 18 July 2025). The wording in between is not in the saved text. Both dates are recorded; documentation only.
- **Deductions outside the art. 23 list (`lk-316fbc7e`), a tension rather than a value.** Art. 23 lists permitted deductions exhaustively. Art. 53 of the Programme Act of 26 December 2022 lets an employer withhold the net amount of wrongly paid temporary-unemployment benefits from the net wage, without reference to art. 23 or the one-fifth limit. The PC 124 agreement of 12 June 2014 (arts. 6 and 7) makes the worker repay medical-selection and tachograph-card costs without saying how. No reading is chosen.

#### Still open

- **Ministerial category under art. 74, § 1** (`lk-59d3fab5`): the French ministerial decree has no reference to it either. E21 answers the practical question for construction only as guidance.
- **Repealed art. 137, § 1, 2°, a)** (`lk-a23edc8c`): wording still not saved; an extension of the 30 June 2025 date is not shown or excluded by any legal text.
- **RVA's table maximums** (`lk-f51fb8cb`): still not reproduced.
- **Scope of the one-fifth cap** (`lk-316fbc7e`): now with the two extra cases above; needs case law or FOD WASO guidance.
- **PC 124 agreement shortening the seven-working-day notice** (`lk-429928d6`, `lk-ffd0e074`): none among the saved texts.
- **1966 pay-statement list for PC 124** (`lk-cfd33865`) and **cash payment in PC 124** (`lk-c20d2f0c`, `lk-48cf27ab`): no new text.
- **PC 124 temporary-unemployment supplements as "wage"** (`lk-41d3e82c`): T66 and E21 describe the supplements (EUR 2 minimum, the EUR 5 extra, payable by the employer unless a binding CAO puts them on the fund) but say nothing on Wage Protection Act art. 2. File unchanged.
- **Board and lodging as wage in kind** (`lk-569ee0e7`): the binding decree of the 12 June 2014 agreement on working conditions is not saved.
- Unchanged, no saved text addresses them:
  - Work Rules Act art. 14 on electronic notices and temporary sites (`lk-a0505f3f`);
  - the 1984 hours-statement decree on variable part-time and electronic form (`lk-3ec0cb20`);
  - regional activation schemes (`lk-24b4292e`);
  - decrees under Wage Protection Act arts. 2, 6 § 4, 20, 23 and 30 and Work Rules Act arts. 3 and 7;
  - the acts behind Work Rules Act art. 6, § 1 and its pre-2026 wording (`lk-78b0ec4a`, `lk-35b121b4`);
  - the other sector decrees of 17 August 2013 (`lk-94396d73`).
- `lk-1a67ff0f` was left unchanged: E21's passage on invalid suspension is already recorded in `lk-31cb6313` (from the older copy of E21) and its legal basis in `lk-1d9942e7`.

#### Final check (exit code)

`python3 scripts/legal-review.py check > /dev/null; echo $?` printed 0 after the last edit. Prettier was run on all 44 batch files (10 rewritten). Every new quote was asserted as a substring of the re-extracted passage when it was added. `scripts/__pycache__` was removed.

### P1-050, later saved texts

Six of the 42 proposition files were edited; nothing outside the batch was touched, nothing committed, no proposition created. The later texts narrowed two open points (time credit, criminal surcharges) but settled neither completely. Every new quote is a single-line exact substring of the re-extracted passage (asserted in the edit script, and `legal-review.py check` passes). All six keep `id` and `review: null`; each already carried the Fable 2026-12-09 CORRECTED entry, so no duplicate was added. New limitation lines start "9 December 2026, later saved texts:".

Texts used: `nar-cao-103-ter-time-credit-2016`, `nar-cao-103-4-time-credit-2018`, `nar-cao-103-5-time-credit-2020`, `nar-cao-103-6-time-credit-2022`, `nar-cao-103-7-time-credit-2025`, `chamber-doc-56-1373-001-social-penal-code-bill` (with -002 and -003 for cross-checks) and `rva-infosheet-e14-c4-unemployment-certificate` (guidance, cited in a limitation only). The already-saved `criminal-surcharges-act-1952-03-05` was quoted again.

Texts checked and found to bear on no open point of this batch:
- **Tax texts:** `income-tax-ratifying-act-2025-12-11`, `various-fiscal-provisions-act-2023-07-31`, `itc-royal-decree-annex-iiiter-income-2026`, both `itc-royal-decree-art-95-2-*`, both `legal-interest-rate-tax-notice-*` and `jobsdeal-act-2019-03-23` concern overtime, withholding or interest; none has ITC arts. 32/1, 32/2, 66 or 550.
- **Other named texts:** `research-risk-groups-royal-decree-2013-02-19-art-189-*`, `chamber-doc-56-1526-*` and `social-agreement-act-2021-12-12` touch none of the batch's propositions.
- **Unemployment guidance:** `rva-infosheet-e21-construction-economic-causes` and `rva-infosheet-t66-temporary-unemployment-benefit-amount` mention bad weather only as temporary unemployment, not the half-wage day or its complement.
- **Programme Act bill:** `chamber-doc-56-1378-001` only mentions the royal decree of 10 June 2001 in passing.

#### Settled

| File | What was open | Source id, passage | Change made |
|---|---|---|---|
| lk-7b9c29e6 | Whether time credit under agreement no. 103 falls under art. 62 (partly settled) | `nar-cao-103-ter-time-credit-2016` (p-9a4b98225e1d6327e1b8b7a8, p-45b74466e9c4db71ccc57f2e, p-a2e8cca6c17a770396ef8d13, p-3cccfa7acbc50a5cf1b0c05a); `nar-cao-103-4-time-credit-2018` (p-cc2a9d83a06d7b9a56e3d49d); `nar-cao-103-7-time-credit-2025` (p-f47d47ecc07b1fc2c0b46f74, p-efa93e9e3c4ad62a79a7ee61) | Two conditions (e7 to e18): the right to absence comes from the agreement and the allowance from the royal decree of 12 December 2001 under the Act of 10 August 2001, neither named in art. 62; no. 103 ter repealed time credit without a reason; art. 7 as replaced treats Recovery Act career break as another scheme. One timing claim (1 April 2017 at the latest; 1 January 2026 for no. 103/7). Limitation rewritten, including a note on the construction landing job in no. 103/7 (new art. 8, § 3, d). |
| lk-82df3ad6 | How the "2,5 opdecimes" relate to the multiplication by 8 (narrowed, not settled) | `chamber-doc-56-1373-001-social-penal-code-bill`: memorandum (p-12fe0c0cad775cd933962218, p-4a3f44fd6f7f1fbea0451fbd), Council of State as quoted there (p-8b2b9918da3c6d18f783084c); not law | One condition (e25 to e32): the Code multiplies by 8, the 2.5 opdecimes by a further 1.25, so special laws not yet adapted get "ninety opdecimes"; the Council of State noted art. 78 was left unchanged. Old point (b) replaced by a new limitation with both readings. |
| lk-d3e7ffa5 | Same surcharge point (pointer) | Same memorandum | New limitation with both readings, pointing to lk-82df3ad6. |
| lk-8853bc0c | Same surcharge point (pointer) | Same memorandum | Same limitation. |
| lk-15b54cc4 | Surcharges were mentioned only for the old fine range | `criminal-surcharges-act-1952-03-05` art. 1 (p-ffcd467d4bd7204ab2e43494); memorandum p-12fe0c0cad775cd933962218 | Quantity added (e27 to e30): the EUR 120,000 maximum is nominal, increased by 2.5 opdecimes from 1 September 2026, a factor 1.25 per the memorandum. New limitation. |
| lk-f66d9fd2 | Same, for art. 227 | Same | Quantity added (e19 to e22) for the EUR 160,000 maximum. New limitation. |

Amounts that are my own arithmetic, and the limitations say so:
- **National Register art. 13 fine:** EUR 16,000 to 320,000 (×8) or EUR 20,000 to 400,000 (×10).
- **Privacy Act fines:** EUR 150,000 and EUR 200,000 (×1.25 on the two maxima).

#### Created

None.

#### Conflicts between sources

None on a value Flie's behaviour depends on. Documentation only, both readings recorded and neither chosen:

- **National Register art. 13 fine, facts from 1 September 2026** (lk-82df3ad6, d3e7ffa5, 8853bc0c):
  - Reading 1: art. 78, § 1, second paragraph of the Criminal Code, to which art. 1, third paragraph of the 1952 Act refers, multiplies by 8 (`criminal-code-book-1-introduction-act-2024-02-29`, `criminal-surcharges-act-1952-03-05`).
  - Reading 2: the explanatory memorandum says the 2.5 opdecimes also apply, which amounts to ninety opdecimes, a multiplication by 10 (`chamber-doc-56-1373-001-social-penal-code-bill`, not law).
  - The Council of State advice in the same document recommended amending art. 78 to "multiplication by ten"; the saved consolidated art. 78 still reads "vermenigvuldigd met 8".
- **Criminal Code entry into force:** the memorandum and committee report (`chamber-doc-56-1373-001`, `-002`) say 8 April 2026; the saved consolidated Code and 1952 Act say 1 September 2026. The propositions keep 1 September 2026 and note the other date.

#### Still open

- **Time credit (lk-7b9c29e6):** whether a career reduction under agreement no. 103 is a "partial career break" under art. 62. It depends on whether chapter IV of the Act of 10 August 2001 sits in sub-sections 3 or 3bis of the Recovery Act, which art. 62 cites. Neither that Act, nor those sub-sections, nor the royal decree of 12 December 2001 is saved. The RSZ instructions on declaring time credit are not saved either, and no coordinated text of agreement no. 103 after no. 103bis exists in the archive.
- **Art. 13 fine:** ×8 or ×10 is a legal-judgment point between statute wording and memorandum. The Acts of 16 March 2026 and 19 December 2025 and the Act of 3 March 2026 (harmonisation I) are not saved as separate texts.
- **Art. 13 prison term:** the conversion of six months to ten years of "gevangenisstraf" under art. 78 is unchanged from the second pass.
- **Bad-weather complement (lk-065ddfdb):** no later text says the PC 124 stamp is the complement of art. 2 of the 1981 decree.
- **Tax (lk-68abbdd5, cebcfded, 43fdf21d, 8f265af6, 5ec1c671):** ITC arts. 32/1, 32/2 and 66 are still not saved.
- **Unchanged from the second pass, no later text bears on them:**
  - the commencement decree of chapter V of the 1996 Act (lk-ab893221);
  - the art. 223bis wording for 2023 to 2026 (lk-cfdcc921);
  - the "certified" register (lk-8853bc0c);
  - the reporting duty of private employers (lk-0071098e);
  - Judicial Code arts. 1034ter to 1034sexies (lk-45558677);
  - app or head-office notices, "dagloon" for hourly workers, good-conduct certificates and "strictly necessary" storage.

#### Final check (exit code)

`python3 scripts/legal-review.py check > /dev/null; echo $?` printed 0. Prettier was run on the six files, and `scripts/__pycache__` was removed. I did not add this pass to `docs/legal-knowledge/research-results/p1-046-050-followup.md`, since the brief limits edits to the batch's proposition files.

Edited files, all in `/home/user/Flie/docs/legal-knowledge/propositions/`:
- lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8.json
- lk-82df3ad6-dbea-4886-a9a6-5a00ab9a89a6.json
- lk-d3e7ffa5-568f-4e6f-acac-27c70791e6c2.json
- lk-8853bc0c-2501-434c-a01f-bb22eb503ae5.json
- lk-15b54cc4-97b4-4570-ace1-be833d1d4b97.json
- lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9.json
