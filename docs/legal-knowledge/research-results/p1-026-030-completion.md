# P1-026 to P1-030: propositions completed with texts archived on 8 December 2026

The research in batches [P1-026](p1-026.md) to [P1-030](p1-030.md) left points open because the deciding text was not archived. After the owner archived those texts (see the [source register](../../legal-sources.md)), four parallel agents completed the affected propositions in place: the same IDs, new evidence quoted from the new sources, corrected claims and rewritten limitations. Every proposition stays PROPOSED with `review: null`: unreviewed research, not legal advice and not an executable rule. `python3 scripts/legal-review.py check` passed for the combined set.

Still open after this pass: the legal text that sets the RSVZ withholding start of 30 October 2026 (`rsvz-withholding-start-2026-10-30`, existence unconfirmed); a consolidated Checkinatwork decree for 2027 (Justel has none yet) and how a departure is sent to RSZ; the formula and rounding for the indexed RSVZ amounts; the royal decree of 8 March 1990 on part-time deviation documents; whether the PC 124 flexi-job exclusion was adopted by royal decree.

The four agents' reports follow, unchanged apart from heading levels. When this pass was merged into `main`, the four construction team-work propositions the overtime report lists (`lk-251e81ce`, `lk-703937d2`, `lk-88603477`, `lk-e43c62b9`) kept the version of their own batch, P1-021 to P1-025, which had cross-checked them against the same consolidated art. 275^5 in parallel; the edits described below for those four were not kept.

## checkinatwork: P1-026 propositions on the royal decree of 11 February 2014, completed with the amending royal decree of 16 September 2026

Sources: `checkinatwork-amendment-royal-decree-2026-09-16` (Justel text, numac 2026201998) and the Gazette excerpt `royal-decree-2026-09-16`. Both give the same wording. In every proposition below, the 2014 wording (`royal-decree-2014-02-11`, consolidated to 19 December 2022) stays as the text in force until 31 December 2026. The change from 1 January 2027 is cited from the amending article and from art. 8 (entry into force).

### Propositions

- lk-3c073326-274c-41a4-b7e3-217331ef2a2a. Decree of 16 September 2026, now titled "...full title, amended articles and entry into force on 1 January 2027". Added the full title (Justel and Gazette), the publication date, the amended articles (1, 4, 7 4°, 8 6°, 9, 11 5°, and the repeal of art. 10), and art. 8: this decree and title 6, chapter 1 of the Programme Act of 30 May 2026 enter into force on 1 January 2027. Status: **Partly completed**. Still open: no 2027 consolidation on Justel, the Programme Act chapter was not read, and the decree has no transitional provision.
- lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96 (art. 1). From 1 January 2027, "security standards set by the Data Protection Authority" is replaced by "appropriate technical and organisational measures under art. 32 GDPR". Traceability and evidential value are unchanged. Status: **Completed** (the only open point is the missing consolidation).
- lk-cea528cd-24b3-4235-8518-a8dad3138083 (art. 4). From 1 January 2027, "tegelijk" and the wording on on-site and anticipatory registration are repealed, so the database provides only immediate registration. The second paragraph (transmission and acknowledgement on entering the workplace) is unchanged. Status: **Completed**. The resulting sentence is reconstructed from the amending text, not taken from a consolidation.
- lk-36a64107-8337-4258-b03c-b88e9eb77551 (art. 7, 1° to 3°). The decree does not amend 1° to 3°; its only change to art. 7 is the last sentence of 4°. Status: **Partly completed**. Still open: whether the Programme Act of 30 May 2026 adds data fields (arrival and departure).
- lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc (art. 7, 4°). From 1 January 2027 the last sentence, which asks for the actual presence days when registering in advance, is repealed. The condition now applies until 31 December 2026 only. The rule that RSZ's receipt timestamp is the registration time stays. Status: **Completed**.
- lk-38d3de0b-d1fb-4004-ac00-42b3322d7405 (art. 8). From 1 January 2027, 6° is replaced by a single rule: the registration time is when the data are recorded in the database, timestamped by RSZ on receipt. The split between immediate and anticipatory registration and the reference to art. 10 changes and cancellations are gone. Points 1° to 5° are unchanged. Status: **Completed**.
- lk-4b84b0ee-711f-4b89-ab06-e85701bca69e (art. 9). From 1 January 2027, "hetzij onmiddellijk hetzij anticipatief" becomes "onmiddellijk". Status: **Completed**.
- lk-3a60caae-c47c-45de-9958-a4f762dd081d (art. 10). The title now adds "(repealed from 1 January 2027)", and the repeal is cited from amending art. 6 (Justel and Gazette) with art. 8. Status: **Partly completed**. Still open: what happens to anticipatory registrations made before 2027 for days in 2027, because the decree has no transitional provision.
- lk-179d1210-1833-41c0-93fc-18dbdd395a41 (art. 11). Added the 2014 wording of 5° (complete the timestamp with the actual presence days) and its repeal from 1 January 2027. The other points are unchanged. Status: **Partly completed**. Still open: 3° still says "uiterlijk" (at the latest), while arts. 4 and 9 now provide only immediate registration.
- lk-a0e51658-3309-4c6d-b596-b84d52da1b3d (art. 2, last paragraph). Only the limitation changed: it now says the 2026 decree does not amend art. 2. Status: **Unchanged** (the 2026 decree does not touch this article).

### New propositions

None. Entry into force and the list of amendments are covered in lk-3c073326. No proposition cited the new source before this work.

### Conflicts and surprises for Flie

- From 1 January 2027 anticipatory (advance) registration disappears from arts. 4, 7, 8, 9, 10 and 11. Only immediate registration with RSZ's receipt timestamp remains, so the official-attendance flow must not offer advance registration for dates from 2027. The decree has no transitional rule for advance registrations made in December 2026 for days in 2027.
- Art. 11, 3° keeps "at the latest on the day / at the latest on entry" even though advance registration is removed. This is a small textual tension; keep treating any registration made after entry as invalid.
- Justel lists the Programme Act of 30 May 2026 (numac 2026003986) as a text this decree "changed", via art. 8 entry into force. Its title 6, chapter 1 (arrival and departure registration) was not read here and may add data or timing duties.

### Follow-up: Programme Act of 30 May 2026, title 6, chapter 1 (`programme-act-2026`, arts. 124 to 131)

- lk-3c073326-274c-41a4-b7e3-217331ef2a2a (decree of 16 September 2026). Removed the limitation that said the Programme Act chapter was not read. The action now lists what art. 8 also brings into force on 1 January 2027:
  - art. 124: arrival and departure times, plus new data items 5° and 7° in art. 31ter, § 2;
  - art. 125: who is responsible for the on-site device;
  - art. 126: registration before entering or leaving the site, and immediate transmission;
  - art. 127: registration at each arrival and departure instead of daily, and each person needs their own means when the online application is used;
  - art. 128: data access through the information security committee;
  - art. 130: the Social Penal Code wording.

  A timing claim was added: arts. 129 and 131 set "a date set by the King, at the latest 1 January 2027", and decree art. 8, 1° sets 1 January 2027 for the whole chapter. Status: **Partly completed**. Still open: there is no 2027 Justel consolidation, and the decree has no transitional provision.
- lk-36a64107-8337-4258-b03c-b88e9eb77551 (art. 7, 1° to 3°). Added a timing claim covering what Welfare Act art. 31ter, § 2 requires from 1 January 2027. It cites Programme Act art. 124 for 5° to 7° and the consolidated `welfare-act-1996` for 1° to 4°. The items are:
  1. identification of the person;
  2. site address or location;
  3. capacity;
  4. employer identification;
  5. enterprise number of a self-employed person or helper;
  6. the time of each arrival and each departure;
  7. the declaration-of-works number.

  The decree's art. 7 keys match these items. The Act adds a time for each departure. Status: **Partly completed**. Still open: how a departure is sent (which keys, whether as a separate message) is in neither text, so RSZ's technical documentation still has to be read.

#### New propositions (follow-up)

- [Access to presence-registration data needs a prior deliberation of the information security committee (Programme Act 2026, art. 128, Welfare Act art. 31septies)](../propositions/lk-d952d541-6347-4755-81a0-72dac444becd.json) — `p-6f45c7903d3e138bf58d2fab`

The other articles were not duplicated: arts. 124, 125, 126, 127 and 130 to 131 are already covered by lk-57eb9e5f, lk-3af77882, lk-8d0d007c, lk-47f4364c and lk-a67d8e9b.

#### Conflicts and surprises (follow-up)

- Departure registration rests on the Act (art. 31ter, § 2, 6° and art. 31sexies, § 1 as amended). The decree of 16 September 2026 does not add departure to the decree's own arts. 7 and 8. Flie's official-attendance design needs both an arrival and a departure registration from 2027, and the departure message format is still unknown.
- Reading official presence data back from RSZ rests on a deliberation of the information security committee (art. 128), not on the company's own consent.
- Validation: the full `python3 scripts/legal-review.py check` currently fails on files edited by other agents (lk-e927961f..., then lk-7801bf03...: "unused evidence"). My 11 files pass the same check when run alone against an isolated copy of the propositions folder (rc=0), and prettier --check is clean.

## Batch report: overtime (propositions citing withholding-exemption-amendment-royal-decree-2024-12-20)

### Open point settled (art. 275^1 CIT 92)
- **Who:** employers under the Act of 5 December 1968 for category-1 workers under the Labour Act, recognised temporary work agencies, and listed public companies; for overtime giving right to a legal overtime premium under art. 29 Labour Act **or art. 7 RD no. 213 (construction joint committee)**; 24.75 % of the overtime-premium base; full withholding required.
- **Registration condition:** the statute names "the electronic presence registration system of chapter V, section 4 of the Welfare Act of 4 August 1996" = section "Aanwezigheidsregistratiesysteem", arts. 31bis ff. (construction-site presence registration, art. 31ter). It does not name Checkinatwork; whether the art. 31ter § 1, 2° "other automatic registration method" qualifies is not stated.
- **Ceilings and years:** overtime from 1 June 2024 to 31 Dec 2025 (Act 12 May 2024 art. 66, already archived): 130 h general, 180 h immovable works *with* registration, 280 h road/rail works *with* registration. Overtime from **1 Jan 2026** (Act 15 July 2026 arts. 48-49, retroactive; FisconetPlus income 2026): **180 h for every eligible employer with no registration condition**; the immovable-works paragraph is repealed; 280 h only for mainly road/rail employers whose works the authorities require at night/weekends/holidays, with registration and only for workers doing those works during all exempted overtime hours. Income 2027 adds a reduction by the art. 275^0/2 correction factor (from 1 Jan 2027). Since 1 April 2026 the exemption does not apply to overtime exempted under art. 38 § 1, 29°/1 (240 voluntary hours) and 30°.
- **RD 22 July 2026:** repeals codes 51/52/58/59, codes 44/45 cover the first 180 h, 51/52 filed for 2026 overtime convert by law to 44/45; applies to remuneration paid from 1 Jan 2026.

### Propositions
- `lk-e927961f-d556-4427-b16d-c83243629466` — Report to the King (RD 20 December 2024): overtime exemption ceilings 180 h / 280 h — added 2024 Act art. 66, Welfare Act section 4, reform Act arts. 48-49 and art. 2751 (2026) evidence; registration system identified; 2026 end of the immovable-works condition recorded. **Completed** (open: whether the art. 31ter 2° equivalent method qualifies; how "use" is proven).
- `lk-7801bf03-6473-42f5-a903-064dd8a2c1dd` — KB/WIB 92 annex IIIbis codes 51/52 and 82/83 — statutory basis (2024 Act art. 66) verified; repeal of 51/52 and conversion to 44/45 for 2026 added; new 82/83 precondition. **Partly completed** (open: code for 2025 overtime paid in 2026, since the RD applies to remuneration paid from 1 Jan 2026 and the statute to overtime performed from that date; consolidated annex IIIbis not archived).
- `lk-ed008875-fa7a-4d00-ab7d-b2b846128301` — Royal decree of 20 December 2024: identity, entry into force and purpose — added later amendment by RD 22 July 2026 (overtime codes superseded from 2026). **Completed** (KB/WIB 92 consolidation still not archived).
- `lk-61d6d575-5b25-4439-83be-042bcd66f683` — RD 20 December 2024 art. 1: shift-work-bis correction factor and natural-disaster 30 % — shift-work-bis mechanism verified in art. 2755 § 1/1 (income 2026), added a condition; 2027 art. 275^0/2 factor distinguished. **Partly completed** (art. 2759/1 natural-disaster not archived; end date of § 1/1 not stated in text read).
- `lk-e817091c-7afe-4f7b-af6d-6b1fa089c1df` — annex IIIter VIII/1 nominative list (natural disaster) — limitation notes RD 22 July 2026 amends only point XII. **Unchanged** in substance (no new source addresses VIII/1).
- `lk-251e81ce-8b55-458e-bb92-00471f68b53e` — Burden of proof for the construction team-work exemption — added statutory proof rules (art. 2755 § 1, § 5 agencies, § 6) from the income-2026 consolidation; "no consolidated text archived" limitation replaced. **Partly completed** (§ 5 does not itself repeat the § 1 proof rule; KB/WIB 92 formalities not archived).
- `lk-703937d2-a775-46f2-aa61-334dafdd7dab` — No cumulation of team-work exemption with classic shift exemption — added statutory § 5 last paragraph. **Completed**.
- `lk-88603477-78d9-4482-abd9-18294a907d8b` — Two returns, income code 57 — added statutory 18 % (income 2026) and 2027 correction factor. **Partly completed** (code 57 wording still unverified).
- `lk-e43c62b9-0e40-4c9a-86ab-810506fca10b` — Employer conditions for the team-work exemption — added statutory § 5 conditions (teams of 2+, works declared to RSZ under art. 30bis, EUR 17.64 indexed hourly wage for income 2026, on-site immovable works). **Completed**.

### New propositions
- [Art. 2751 WIB 92 (overtime performed from 1 January 2026): overtime withholding exemption of 24.75% for the first 180 hours, 280 hours for imposed road/rail night or weekend works with electronic presence registration](../propositions/lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7.json) — `p-7be0f569a2c820eb982d6790`

### Conflicts or surprises for Flie
- The P1-030 finding is outdated for 2026: from 1 January 2026 construction (immovable works) employers get 180 h **without** any presence-registration condition; registration matters for the tax ceiling only for road/rail employers (280 h). For 1 June 2024 to 31 December 2025 overtime it was a condition for construction.
- The registration meant is the statutory construction-site presence registration (Welfare Act arts. 31bis ff.), not any private time-keeping; Flie's own records cannot satisfy it.
- Wording difference: art. 2751 (employer exemption) requires road/rail works during *all* exempted overtime hours; art. 154bis (employee reduction) and annex III no. 45.2 say "to the extent" (in de mate dat). Legislation both; they govern different benefits.
- Team-work cumulation: statute forbids cumulation per remuneration; circulars (guidance) say per employee / per employee per month.
- Team-work hourly wage: statute (income 2026) states EUR 17.64 indexed; proposition `lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe` (another batch, not edited) still states EUR 13.75 from the circular. § 5 requires that the works were declared to the RSZ under art. 30bis, linking the tax exemption to the declaration of works.
- Also edited per assignment because they cite the 2024 RD: four team-work propositions possibly also in another batch's scope; check merge if another agent edited them.

## RSVZ: completing P1-026..030 propositions with the new texts

Validation: `python3 scripts/legal-review.py check` exits 0 (run 2026-12-08 after the last edit). Files formatted with prettier. `review` stays null.

### Updated propositions

- `lk-f4abdc05-40aa-4d7a-81c8-d9e8b702e9b9`, Royal Decree No. 38 art. 15/1: indexed de minimis threshold. Added art. 14 § 1, the 2026 index fraction (676,50/142,75) and RSVZ guidance (2,647.00 and phasing). The "a decree raised it" limitation is replaced by the indexation check. **Partly completed:** the formula and rounding for art. 15/1 amounts are not stated in the text, and the phasing and 30 October start are still open.
- `lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8`, Self-employed social debt: content, exclusions and 2026 threshold. Added the statutory definition and exclusions from art. 15/1 § 1 and the index fraction. Recorded the conflict between the guidance and the law. **Partly completed:** the court-dispute exclusion has no legal basis, and aggregation across funds and the start date are still open.
- `lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0`, art. 17ter procedure. Added the paragraph that art. 143 of the Programme Act of 30 May 2026 inserted (notice to the jointly liable person when no address is known, in force 11 June 2026), plus the § 1quinquies cap, its indexation and the 2026 fraction. **Completed** (the 17quater appeal is outside this proposition).
- `lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2`, RSVZ part: fine for not applying withholding. Added the § 1quinquies law (the § 6 amount, capped at an indexed 2,232.14), the guidance figure of 10,578.23 and how the law leads to red status (an unpaid fine is a social debt, then notice and listing under § 4). Recorded where the guidance wording differs from the law. **Completed**, apart from the start date.
- `lk-2927c93f-04ea-4a12-93be-570ac89d159b`, RSVZ guidance: 15% from 30 October 2026. Added art. 142, the publication date and the Justel in-force notes (1 July 2024 and 11 June 2026). **Partly completed:** no text sets 30 October 2026, so `rsvz-withholding-start-2026-10-30` stays open.
- `lk-e93bd9f2-6752-4fd0-bff9-e8e309675362`, Warning letters from 1 October 2026. Added the legal notice under § 4 (registered mail or equivalent, 15 calendar days, then listing). **Partly completed:** no text says whether the e-Box letters are the § 4 notice, and the start and phasing are still open.
- `lk-581d76b9-3466-41bc-acbe-1a7546151bda`, art. 15/1: amounts not counted as social debts. Added the § 1, 5° list, the full art. 55 clause, the indexation and the 2026 fraction. **Partly completed:** the literal "en" (an RSZ debt *and* a tax debt) against the guidance's "en/of" is still a matter of interpretation.
- `lk-fb4173c4-70a9-4d37-96b0-5baf78f8b6b1`, RSVZ withholding chapter: definitions by reference. Added the art. 15/1 § 1 definitions and the 1 July 2024 in-force note. **Completed.**
- `lk-839a70e4-2edf-4bfe-9ec9-cdbceebc187c`, art. 15/1 § 6: the contractor withholds. Added art. 142, 3° and § 4's evidential value. Confirmed that only the first paragraph of § 6 was amended. **Completed:** the wording mismatch is now confirmed in law, and how to read it is recorded as not stated in the text.
- `lk-9fc8bb3d-e7bf-4d77-a5b9-06c5d30eaf3a`, art. 15/1 § 6: the client withholds. Added art. 142, 3°, the § 4 listing procedure and its date. **Partly completed:** the start date is still open.

Not edited: `lk-5b923548-3f7a-429d-93fc-27cbe04083f9` (the § 4 database), because it is not cited from P1-026..030 and another batch already cross-checks it against art. 142.

### New propositions

- [Programme Act of 30 May 2026 art. 142: replaced art. 15/1 § 4 of royal decree no. 38 (notice by registered mail, fifteen calendar days, then listing in a public database with evidential value)](../propositions/lk-9e349a65-99d0-41e5-aa4e-ef642d292c5b.json) — `p-dc87e38539ba4a87762e31f5`
- [Royal decree of 25 November 2025: 2026 index fractions for self-employed contributions (art. 11 § 3: 676,50/630,85; art. 14 § 1: 676,50/142,75)](../propositions/lk-1c2af622-6ad3-4ee2-baf2-0b62adfb314c.json) — `p-81cb17e8ca081ab0a73e28b2`

### Conflicts and surprises for Flie

- **The indexation explains the guidance figures, through art. 14 § 1, not art. 11 § 3.** Art. 15/1 and art. 17bis § 1quinquies link their amounts to "het indexcijfer bedoeld in artikel 14, § 1". The 2026 fraction for art. 14 § 1 is 676,50/142,75; 676,50/630,85 is the art. 11 § 3 income fraction. Then 558.55 × 676.50/142.75 = 2,646.9988 (€2,647.00) and 2,232.14 × 676.50/142.75 = 10,578.2326 (€10,578.23), exactly RSVZ's numbers. The texts give no formula or rounding rule for these two amounts, so this is recorded as a consistency check, not a confirmed method. No decree raising the threshold exists.
- **Art. 142 does not change the notice and publication procedure.** The registered mail or equivalent, the 15 calendar days, the settle-or-instalment-plan test and the delisting are all as in 2023. What changes: the listing is in a public database defined in § 4, with evidential value for the § 6 duty (no longer the § 2 database), and the §§ 5 and 6 cross-references are fixed. The second paragraph of § 6 (contractor paying a subcontractor) still says "een" database.
- **The archived `royal-decree-38-1967` (to 1 June 2026) already contains art. 142's wording,** with the note "W 2026-05-30/01, art. 142; Inwerkingtreding : 11-06-2026". It also contains art. 143's new 17ter paragraph. The Act was published on 1 June 2026, and Title 8 chapter 1 has no entry-into-force article of its own.
- **Guidance and law disagree on what counts.** RSVZ's press release excludes debts in a court dispute, which art. 15/1 does not. It says "onder de drempel", while the law excludes amounts "niet meer dan" the threshold (so a debt exactly equal to it does not count). It also bases the fine on "15% van het totaalbedrag van de factuur", while the law uses the § 6 amount excluding VAT.
- **The start date is still open.** No text sets 30 October 2026 or the phasing. One reading, stated in no text: the § 6 duty applies only once a debtor is listed, and listing needs a notice plus 15 days, so the practical start is when RSVZ first lists debtors.

## parttime-sweep

### Part 1: part-time presumption

- `lk-c087439d-9bf1-4d4b-8691-f42f15b2cbe8`, "Part-time workers are presumed full-time when their work is not recorded or their schedules not published (art. 22ter)".
  - **What changed:** added e3 to e16. e3 to e11 come from `programme-act-1989-12-22`: arts. 157, 159, 160, 164, 165, 167 and 171. e12 to e16 come from `fod-waso-part-time-monitoring`. The proposition now records the deviation document (art. 160), the conditions for a time-tracking system (art. 164), including a presence registration system recorded in the RSZ database, and the register alternative (art. 165). It also records recording at the moment work starts and ends, retention (five years after the end of the month that follows the quarter, art. 167; one year for variable-schedule notices, art. 159) and the presumption in art. 171.
  - **Labelling:** the guidance claims are marked "Guidance (not law)", and the limitations say the Act governs where the two differ.
  - **Status:** Partly completed. Still open:
    - Neither the Act nor the guidance says how the presumption is rebutted. Both only say "behoudens bewijs van het tegendeel".
    - The royal decree of 8 March 1990 (model of the deviation document) is not archived.
    - Any royal decree under art. 163 is not archived.
    - Whether Flie's time records satisfy art. 164 is not established.
  - **Correction to the brief:** the Programme Act of 22 December 1989 **is archived**. `programme-act-1989-12-22` is VERIFIED, with a local copy, Justel consolidation recorded as updated to 30 December 2022. It contains the 2022 amendments that took effect on 1 January 2024. I therefore cited it directly and replaced the old "not read" limitation. I did not write that the Act is not archived.

### Part 2: sweep

- `lk-6c692831-196c-4578-9d02-624ca5cb7e9e`, "Flexi-job wage and performance data due by the 5th day after payroll calculation (art. 21/1)".
  - **What changed:** added e4 to e19.
    - From `flexi-job-amendment-act-2026-06-28`, arts. 4, 5, 14, 15 and 17: from 1 July 2026 flexi-jobs are open to all sectors unless excluded by royal decree; the transitional rules allow quarterly exclusion for 2026 and a royal decree power until 31 August 2026; art. 38 § 5/1 of the Income Tax Code 1992 denies the tax exemption to excluded workers.
    - From `pc124-cao-2026-10-15-flexi-jobs`, arts. 1, 2, 3, 4, 8 and 9: blue-collar flexi-job work on temporary or mobile sites for works that require art. 50bis basic safety training is excluded. Pensioners who meet the training conditions are an exception. The agreement runs from 1 July 2026 to 30 June 2027 and replaces the agreement of 16 July 2026.
  - **Status:** Partly completed. Still open:
    - Whether a royal decree adopting the PC 124 exclusion was made, and whether the agreement was declared generally binding.
    - The consolidated `flexi-job-act-2015-11-16` was not read.
    - White-collar workers (PC 200) and other sectors were not checked.
- **Unchanged:** the other 187 propositions in ours.txt that I checked. 57 were skipped because they cite excluded sources. No limitation in the 187 names a gap these sources fill:
  - Their Recovery Code limitations ask for the consolidated arts. 53-59; the 2026 fiscal act only replaces the Civil Code references in art. 54 § 3.
  - `lk-43218d36` concerns a different Constitutional Court judgment (2 April 2026, not 74/2026).
  - None of them concerns PC 124 holiday replacement days or art. 275^5.

### New propositions

None.

### Conflicts or surprises for Flie

- **Presumption wording:** art. 22ter of the 1969 Act still refers to "apparaten" under art. 164. Art. 171 of the Programme Act says "een systeem van tijdsopvolging" (amended 1 October 2017). The FOD WASO guidance (not law) shortens the art. 167 retention to "vijf jaar". Under the Act, retention runs until five years after the end of the month that follows the quarter of the last entry.
- **Flexi-jobs in PC 124:** they are now partly possible (non-site work and qualifying pensioners), but blue-collar site work is excluded until 30 June 2027 unless a new agreement follows. Any future flexi-job payroll feature would need this sector rule, and the royal decree status is still unverified.
