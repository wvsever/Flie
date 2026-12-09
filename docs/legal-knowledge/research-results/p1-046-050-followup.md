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
