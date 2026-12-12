# P1-026 to P1-030: propositions completed with texts archived on 8 December 2026

The research in batches [P1-026](p1-026.md) to [P1-030](p1-030.md) left points open because the deciding text was not archived. After the owner archived those texts (see the [source register](../../legal-sources.md)), four parallel agents completed the affected propositions in place: the same IDs, new evidence quoted from the new sources, corrected claims and rewritten limitations. Every proposition stays PROPOSED with `review: null`: unreviewed research, not legal advice and not an executable rule. `python3 scripts/legal-review.py check` passed for the combined set.

> **Second-reader check:** all propositions of these batches were re-read and corrected where needed; see [the check](p1-026-030-check.md).

> **Conflicts between sources** found in these passes are recorded once in the open-question register, [Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d](../../open-questions-details.md#q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d) (conflicts 1, 4, 5, 6, 9, 10, 13 to 22, 24, 25, 36 to 42), where the company settles those that change Flie's behaviour ([D-047877e9-2593-41f5-8123-bc55b8264a28](../../decisions-details.md#d-047877e9-2593-41f5-8123-bc55b8264a28)).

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

## Second pass: texts archived later on 8 December 2026

A third set of texts added RSZ's Checkinatwork portal, the royal decree of 8 March 1990 on part-time deviation documents, the Belcotax-on-web brochure for income 2026, overtime circulars 2024/C/6, 2025/C/53 and 2026/C/40, RSZ and FOD WASO flexi-job guidance, and commentary by Liantis, Securex and DLPA. Four agents completed the affected propositions of these batches again, in place; guidance and commentary are labelled as such and never override legislation. Propositions of batch P1-021 to P1-025 were left to their own session.

Still open after this pass: the legal text for the RSVZ start of 30 October 2026; the legal basis for RSZ's 1 April 2027 start of IN and OUT registration against the decree's 1 January 2027, how a departure reaches RSZ and what applies from 1 January to 31 March 2027; the model annexed to the royal decree of 8 March 1990 (Gazette of 16 March 1990); whether the PC 124 flexi-job exclusion will be adopted by royal decree; the declaration code for overtime performed in 2025 and paid in 2026, and why the Belcotax brochure keeps a construction field tied to a registration system for income 2026.

### checkinatwork: P1-026..030 propositions completed with `rsz-checkinatwork-portal`

New source used: `rsz-checkinatwork-portal` (RSZ, INSTRUCTION, guidance, not law), passages `p-acdc708404197f2bf4df9764` (notices of 30 July 2026 and 23 October 2026, Checkinatwork description) and `p-19b0e84c73ac8d4022de7e96` (gateway link). Legislation cited for the date conflict: `checkinatwork-amendment-royal-decree-2026-09-16` art. 8 (`p-58a882a36626cf89fd8e3060`) and `programme-act-2026` art. 129 (`p-47597634d45b168bbc6e784a`). Every portal claim is labelled as RSZ guidance; every edited proposition records both dates (1 January 2027 in legislation, 1 April 2027 in the RSZ notice) without resolving them.

#### Propositions

- lk-3c073326-274c-41a4-b7e3-217331ef2a2a, royal decree of 16 September 2026 (amendment, entry into force): added RSZ-notice timing claim (e32–e35); transitional limitation rewritten with both dates and the open points. **Partly completed**: open are the rules between 1 January and 31 March 2027, how OUT is sent, and how advance registrations are treated.
- lk-3a60caae-c47c-45de-9958-a4f762dd081d, art. 10 anticipatory registration: added notice timing claim (e11–e13); limitation now says neither the decree nor the notice settles advance registrations made in December 2026 or whether Check in at work still accepts them between 1 January and 1 April 2027. **Partly completed** (transitional handling stays open: the portal is silent).
- lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc, art. 7, 4° RSZ receipt timestamp: added notice claim naming Check in and out at work (e8–e9) and a date-conflict limitation. **Partly completed** (how IN/OUT times are timestamped is not stated).
- lk-cea528cd-24b3-4235-8518-a8dad3138083, art. 4 registration at entry: added guidance timing claim (daily, before work starts; IN/OUT from 1 April 2027) (e9–e12) and conflict limitation. **Partly completed** (no text on what is accepted between 1 January and 1 April 2027).
- lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, art. 9 RSZ interface: added guidance condition (registration directly and via gateway; Check in and out at work as the new service) (e7–e10). **Partly completed** (gateway technical docs and the new service's portal page were not archived; how OUT is sent stays open).
- lk-179d1210-1833-41c0-93fc-18dbdd395a41, art. 11 equivalence: added guidance timing claim (e14–e16); the "how far ahead" limitation now records the portal's "daily, before work" and that it does not settle advance registration after art. 10's repeal. **Partly completed**.
- lk-36a64107-8337-4258-b03c-b88e9eb77551, art. 7, 1°–3° identifiers: added guidance claim on IN and OUT via Check in and out at work (e22–e24); departure limitation rewritten (portal only refers to an unarchived page); fixed the ",." typo. **Partly completed** (how a departure is sent stays open).
- lk-d952d541-6347-4755-81a0-72dac444becd, Programme Act art. 128 access via information security committee: added guidance condition on RSZ's 13 August 2026 visibility change (own staff and own subcontractors; principals' access to be restored in October) (e7–e10), with a limitation that it does not settle art. 31septies. **Unchanged in substance** (the portal does not address art. 31septies; context added only).
- lk-6f1e8371-5963-4952-b2ac-4af78d8e8180, Checkinatwork who registers (other proposition citing `rsz-checkinatwork-who-registers`): action extended (employers/contractors register; workers can also register themselves), conditions (threshold referred to; site in declaration of works; 500,000 euro for IN/OUT), timing (daily, before work; IN/OUT 1 April 2027) (e4–e11); limitation "page does not state threshold or timing" resolved as guidance. **Completed** for that limitation; liability split still open.
- lk-b06a29a0-359d-4faf-9976-0df1a477cfe5, art. 14 contractors consult registrations (other proposition citing `royal-decree-2014-02-11`): added guidance condition on the 13 August 2026 visibility change (e4–e7); first limitation now verifies the 2026 decree does not amend art. 14; new limitation records legislation vs guidance wording. **Partly completed** (whether RSZ's restriction is narrower than art. 14 stays open).

Not edited (the portal does not resolve their limitations): lk-d8cfcc55, lk-af846e3c, lk-b34262d6, lk-e31ab330, lk-a0e51658, lk-0c189256, lk-1c2f746c, lk-226f7afc, lk-38d3de0b, lk-4796d439, lk-56dbe30a, lk-59078b8f, lk-6716ad2a, lk-799ac97a, lk-b24fd1c2, lk-b4d9917a, lk-b4fa1193, lk-c766ebe0, lk-d4842be8, lk-fff87989.

#### New propositions

- [RSZ Checkinatwork portal notice of 30 July 2026 (guidance, not law): IN and OUT registration through Check in and out at work from 1 April 2027, while the royal decree of 16 September 2026 sets 1 January 2027](../propositions/lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1.json) — `p-acdc708404197f2bf4df9764`

#### Conflicts or surprises for Flie

- Start date conflict: legislation (royal decree of 16 September 2026, art. 8) sets 1 January 2027; RSZ guidance (notice of 30 July 2026) says the IN/OUT obligation only takes effect on 1 April 2027. No legal text sets 1 April 2027. Flie should show both and not build a dated rule.
- From 1 April 2027 works in immovable property can no longer be registered in Check in at work (RSZ guidance); the IN/OUT service is a separate "Check in and out at work" with its own, unarchived portal page. Flie's Checkinatwork link per site (ADR 0020) will need a second official route; how OUT is sent is unknown.
- Gap 1 January to 31 March 2027: law already repeals anticipatory registration (art. 10) and requires arrival and departure; RSZ's notice implies the old service stays in use but says nothing about which rules apply or about sanctions.
- Since 13 August 2026 RSZ limits consultation in Check in at work to own staff and own subcontractors (GDPR), and principals temporarily lost access; worded more narrowly than decree art. 14. Relevant to any "who is registered on my site" feature.
- Propositions outside ours3.txt (other batches) include lk-47f4364c (arts. 127, 129) and lk-6df412f6 (threshold), which mention the 1 April 2027 date without citing the portal; they could cite `p-acdc708404197f2bf4df9764` and lk-aa1ec90e. Not touched here.

Validation: `npx prettier --write` on the 11 files; `python3 scripts/legal-review.py check` exit 0.

#### overtime: P1-026..030 overtime propositions completed with the Belcotax brochure (income 2026) and circulars 2024/C/6, 2025/C/53, 2026/C/40

Sources: `belcotax-on-web-brochure-income-2026`, `circular-2024-c-6-overtime`, `circular-2025-c-53-overtime`, `circular-2026-c-40-overtime-road-rail-works` (all INSTRUCTION, guidance, not law), read with `personal-income-tax-reform-act-2026-07-15` and `overtime-withholding-royal-decree-2026-07-22`. Validation: `python3 scripts/legal-review.py check` exits 0 (2026-12-08, after the last edit). Files formatted with prettier. `review` stays null.

##### Main finding: the legislation still holds; the brochure keeps an older field
- Legislation (Act of 15 July 2026, arts. 47 to 49): for overtime **performed from 1 January 2026**, the ceiling is 180 hours for every eligible employer, with no registration condition. The 280-hour ceiling applies to imposed road and rail works and still requires the electronic presence registration system. This applies to the employer's withholding exemption (art. 275^1) and to the employee's tax reduction (art. 154bis).
- Guidance (Belcotax brochure for income 2026, fiche 281.10 item 17.6) still has two 180-hour fields: a general field (2.118) and a separate "construction with registration system" field (2.176). Code 305 (field 2.142) is their total. The other fields are 280 hours (code 238, field 2.209) and 360 hours (code 317, field 2.110).
  - The brochure gives no reason for keeping field 2.176.
  - Circular 2026/C/40 shows the same split on the fiches for income 2024 and 2025, so this is the existing layout carried forward.
  - Possible reason, not stated in any archived text: overtime performed before 2026 but paid in 2026. Under art. 49 the new rules do not apply to those hours. But the brochure has no 130-hour field, which the old rules would then need for other sectors.
  - Both positions are recorded with their labels (legislation and guidance). Neither overwrites the other.
- Correction to the earlier pass. Art. 48, 2° ("het zevende lid wordt opgeheven") repealed the *temporary all-sector* 180-hour paragraph, which covered remuneration paid in 2019–2020 and 2022–2025. The construction 180-hour paragraph was removed by art. 48, 3°, which replaced the eighth paragraph with a road/rail-only paragraph. The resulting rule for 2026 does not change.

##### Propositions
- `lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7`: Art. 2751 WIB 92, overtime from 1 January 2026, 180 h / 280 h.
  - What changed: corrected which paragraph art. 48 repeals and which it replaces. Added the subcontractor guidance ("rechtstreeks of onrechtstreeks" in the 2026 text matches circular 2026/C/40). Added the brochure's field split and recorded the conflict between legislation and guidance.
  - Status: **Partly completed**. Still open: why the brochure has field 2.176, whether an equivalent art. 31ter 2° registration method counts, and how "use" of the system is proven.
- `lk-e927961f-d556-4427-b16d-c83243629466`: Report to the King (RD 20 December 2024), 180 h / 280 h ceilings.
  - What changed, part 1: the report presents the 180 construction hours as a raise in 2024. The circulars (guidance) say the 180 hours were a permanent increase from the Act of 16 November 2015 (not archived), and that only the 280 hours were new in 2024. Both are recorded.
  - What changed, part 2: the quantities now include the temporary all-sector 180-hour ceiling for remuneration paid up to 31 December 2025. The previous text said "130 generally", which was incomplete. Also added that the 220-hour construction increase never took effect (EU state aid), and that the 51/52 + 58/59 extras were limited to 50 hours together.
  - Status: **Completed**. Still open: the art. 31ter 2° equivalent method, and the 2015 Act is not archived.
- `lk-7801bf03-6473-42f5-a903-064dd8a2c1dd`: Codes 51/52 and 82/83.
  - What changed: corrected that codes 51/52 existed before 2024. Added guidance on codes 58/59, and on the yearly choice per worker between 180 and 280, with no postponement (filed with the first declaration, within 15 days after the month of payment, corrections with late-payment interest). Added a timing claim for 2025 overtime paid in 2026.
  - Status: **Partly completed**. The open point is narrowed, not settled. Under the old statute, 2025 overtime paid in 2026 still has 130 hours base, or 180 with registration for construction, and no temporary increase for 2026 payments. But codes 51/52 are repealed for remuneration paid from 2026, the conversion to 44/45 covers only overtime performed in 2026, and no text names the code. The brochure does not cover withholding-tax codes.
- `lk-ed008875-fa7a-4d00-ab7d-b2b846128301`: RD 20 December 2024, identity and purpose.
  - What changed: added the circular 2026/C/40 reading (the codes monitor the statutory conditions; they apply to overtime from 1 June 2024).
  - Status: **Completed**.
- `lk-61d6d575-5b25-4439-83be-042bcd66f683`: Shift-work-bis correction factor and natural disaster.
  - What changed: the limitation notes that the new sources do not address these points.
  - Status: **Unchanged** (no new text on these points).
- `lk-e817091c-7afe-4f7b-af6d-6b1fa089c1df`: Annex IIIter VIII/1 nominative list.
  - What changed: the limitation notes that circular 2024/C/6 cites a different point (I, overtime). Also corrected the "art. 2751/2755 not verified" wording.
  - Status: **Unchanged** (no new text on VIII/1).

##### New propositions
- [Circular 2026/C/40 (guidance, overtime performed until 31 December 2025): 280-hour road/rail overtime ceiling — 'mainly', subcontractors, actual road/rail hours, agency workers and the yearly choice](../propositions/lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29.json) — `p-649b141c8c5c9cf338028392`, `p-71d51ec4984d0c1bd8aae3db`, `p-6020d3f6273baf0bde43375b`, `p-596e6752503f43ff94af052a`, `p-1156b18bc7e5d201eeb89536`
- [Belcotax-on-web brochure income 2026 (guidance): fiche 281.10 item 17.6 reports actual overtime hours with overtime pay by ceiling — 180 h (general and construction with registration), 280 h, 360 h](../propositions/lk-67e57e24-e6b0-4201-96ab-9138c068796e.json) — `p-c4744937c4791291d85ce7b3`, `p-68b8dea96f0711f9909810aa`, `p-bf0f40114ca9e6a7ad44ef6b`, `p-0e9fbaf8b737959a230b709f`

##### Conflicts and surprises for Flie
- **Brochure vs statute (unresolved).** The Belcotax brochure for income 2026 still asks for "construction with registration" 180-hour hours in a separate field, while the 2026 statute has no such category for overtime performed from 2026. A payroll export must not assume which field applies. Leave this to the social secretariat.
- **Subcontractors (guidance, written for overtime up to 2025).** A subcontractor on road or rail works qualifies for the 280-hour ceiling when the authority imposed night, weekend or holiday work on the main contractor in the tender. The 2026 statute now says "directly or indirectly". Other guidance points: overtime need not itself fall at night; workshop and maintenance hours do not count; "mainly" is a question of fact (turnover or hours share); for agency workers the user must meet the conditions.
- **Flie's data need.** The 280-hour ceiling depends on per-hour site and work-type data for each worker and year: imposed-schedule road or rail works, other immovable works, or workshop. Approved time records per site could support payroll's evidence. Flie must not decide eligibility, the 180/280 choice or declaration codes.
- **2025 overtime paid in 2026.** This is a real gap in the archived texts. Do not build a code mapping for it.
- **Report vs guidance on history.** The 2024 Report to the King calls the construction 180 hours a 2024 raise. Circulars 2024/C/6 and 2026/C/40 show the 180 hours existed earlier. This is historical only; it does not change the 2026 rule.
- **Not edited (batch P1-021..025):** lk-251e81ce, lk-703937d2, lk-88603477, lk-e43c62b9. The new overtime sources do not address team-work, so no follow-up is needed from this pass.

### rsvz — RSVZ withholding: Securex FAQ and DLPA article (secondary)

New sources: `securex-withholding-construction-cleaning-faq` (Securex FAQ, last updated 19 August 2026) and `dlpa-withholding-self-employed-2026-10-01` (DLPA law-firm article, 16 September 2026). Both are SECONDARY commentary: not law, not official guidance. Every claim that cites them is labelled SECONDARY.

**Legal instrument check:** neither source names a legal instrument for the 1 October or 30 October 2026 dates, for the phasing by debt size, or for DLPA's statement that the start moved from 1 January 2026. A raw-HTML search found no mention of the Programme Act, a royal decree or the Staatsblad. Nothing new to look up in docs/legal-sources.md. `rsvz-withholding-start-2026-10-30` stays EXISTENCE_UNCONFIRMED, and secondary sources cannot settle it. The edited limitations say so.

#### Propositions

- lk-2927c93f-04ea-4a12-93be-570ac89d159b, "RSVZ guidance: self-employed social-debt withholding of 15% applies from 30 October 2026". Added DLPA e10–e12 with a SECONDARY timing claim: start first planned for 1 January 2026 and then postponed; system from 1 October; first withholdings from 30 October. The limitation records that no archived text sets any of these three dates, and that DLPA's heading "vanaf 1 oktober" is not the withholding start. Status: **Partly completed.** The start text is still unconfirmed.
- lk-e93bd9f2-6752-4fd0-bff9-e8e309675362, "RSVZ withholding phase-in: warning letters from 1 October 2026, entry into force end of October". Added Securex e9–e13 and DLPA e14–e15. The SECONDARY timing claims are: operational with the first "aanmaningsbrieven" on 1 October, first withholdings from 30 October (filling in the press release's "eind oktober"), and Securex's monthly cadence (analysis on the first day of the month, review on the last Thursday). The limitation says that agreement between non-legal sources is not verification. It also notes that the first-of-month analysis appears in no RSVZ or legal text, and that neither source says whether the letters are the art. 15/1 § 4 notice. Status: **Partly completed.** The legal start and the nature of the notice stay open.
- lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8, "Self-employed social debt for RSVZ withholding: content, exclusions and 2026 threshold". Added RSVZ guidance e15 ("latere fase" for late and fictitious affiliation fines; no proposition quoted it before) and DLPA e16–e17 (DLPA lists those fines without the caveat and repeats the court-dispute exclusion). The new limitation records the three-way difference on phasing by debt type: the law draws no distinction, the guidance defers these fines, and DLPA leaves the caveat out. The court-dispute conflict is unchanged because DLPA names no basis. EUR 2,647 is not added as evidence: both sources repeat it without a legal citation, and the indexation check already explains the figure. Status: **Partly completed.** Phasing has no legal text.
- lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2, "RSVZ part: administrative fine for not applying withholding, possibly leading to own withholding status". DLPA's repeat-doubling claim led to a check of the law. Added DLPA e11–e12 and royal decree no. 38 art. 17bis § 2/1, fourth paragraph (e13–e14). The law says a fine of double the § 6 amount "kan" be imposed for a repeat within one year of notice of the first decision, and it repeats no cap. DLPA says the fine "wordt verdubbeld" and leaves out the window. The law governs. DLPA's red-status condition (a principal in the sector with an unpaid fine) is recorded as SECONDARY. Status: **Completed** for the repeat fine (now verified in law). The start date stays open as before.
- lk-581d76b9-3466-41bc-acbe-1a7546151bda, "Royal Decree No. 38 art. 15/1: amounts not counted as social debts for the RSVZ withholding". Added DLPA e10–e11 and a SECONDARY condition. DLPA's note requires the undertaking to be both an RSZ debtor "én" a tax debtor, matching the literal law. Its exception list says "of". The open "en/of" interpretation is unchanged. Status: **Partly completed.**
- lk-f4abdc05-40aa-4d7a-81c8-d9e8b702e9b9, "Royal Decree No. 38 art. 15/1: indexed de minimis threshold…". **Unchanged.** Neither source mentions phasing by debt size, and the 2,647 figure adds nothing beyond RSVZ guidance and the indexation check.
- lk-9fc8bb3d-e7bf-4d77-a5b9-06c5d30eaf3a, "Royal Decree No. 38 art. 15/1 § 6: client must withhold 15%…". **Unchanged.** DLPA and Securex only restate the 15% and the private-client exception, and name no legal text.

#### New propositions

None.

#### Conflicts or surprises for Flie

- DLPA's heading and its opening section say the withholding applies "vanaf 1 oktober 2026", but its own body dates the first withholdings to 30 October 2026. A product must not take 1 October as the start date. DLPA also says the start was postponed once, from 1 January 2026, so the date must stay configurable.
- On repeat fines, DLPA overstates the law: "wordt" where the law says "kan", and no one-year window. The doubled fine in art. 17bis § 2/1 is, on its wording, not capped.
- RSVZ guidance defers fines for late and fictitious affiliation to "een latere fase", while the law and DLPA count them now. Flie must not compute a debtor status itself.
- Not edited, but relevant: lk-7bf6e2df (RSVZ guidance: self-employed withholding not applied when RSZ and tax withholding already apply), which is in our list but outside this scope, could take DLPA e10 from lk-581d76b9. lk-bbe539e2 (another batch) already covers § 2/1 through the Programme Act of 22 December 2023.

Validation: `npx prettier --write` was run on the 5 files, and `python3 scripts/legal-review.py check` exits 0. Scratch extracts are deleted. No personal data was copied (the DLPA page's named contact persons were not used).

### parttime-flexi

#### Propositions

- `lk-c087439d-9bf1-4d4b-8691-f42f15b2cbe8`, "Part-time workers are presumed full-time when their work is not recorded or their schedules not published (art. 22ter)". Changed: added e17-e26 from `part-time-deviation-control-royal-decree-1990-03-08` (art. 1, title, annex note) and `programme-act-1989-12-22` (arts. 161, 169 § 2). New conditions give the art. 161 entries and the decree's required content: application period, date, surname and first name, personnel-register number, the worker's signature at the moment of each entry, and the employer's (or agent's) signature at least weekly, following the annexed model. Also added a signature timing item and a limitation on what this means for Flie (no compliance conclusion). Status: **Partly completed**. Open: the annexed model is not in Justel, which points to the Gazette of 16 March 1990, p. 4843, while the register row says p. 4844, and the page is not saved. The "once a week" number word is garbled in the saved page. Royal decrees under arts. 162 and 163 are not archived. Whether Flie records without signatures, or Flie as an art. 164 system, meet the texts is not established.
- `lk-6c692831-196c-4578-9d02-624ca5cb7e9e`, "Flexi-job wage and performance data due by the 5th day after payroll calculation (art. 21/1)". Changed: added e20-e37. They come from the scope royal decrees of 30 August 2026 and 29 November 2026 (legislation, already archived, neither names PC 124), `rsz-dmfa-flexi-scope` (INSTRUCTION: open to all sectors, requests due 30 September for the 1 January decree, an opt-out list without PC 124 or PC 121), `fod-waso-flexi-job-contract` (INSTRUCTION: refers to RSZ for the current scope, and a system must record all flexi-job work) and `liantis-flexi-job-sector-exclusions` (SECONDARY: exclusions take a yearly royal decree, RSZ cannot check an exclusion that exists only in an agreement, and inspectorate enforcement is uncertain). Limitations were rewritten. Status: **Partly completed**. No archived royal decree takes in the PC 124 exclusion, and no generally-binding decree for 202768/CO/124 was found. Still open: whether a later decree or a generally-binding declaration will follow, and whether the agreement binds non-signatory employers meanwhile.

#### New propositions

None.

#### Conflicts or surprises for Flie

- PC 124 flexi-jobs: the legislation and RSZ guidance do not exclude construction. Only the sector agreement does, until 30 June 2027. Per Liantis, RSZ will accept flexi-job declarations, so a payroll provider will not stop a site flexi-job. Flie should not treat the agreement as either enforced or void.
- Liantis (2 October 2026) expected the PC 121 exclusion from 1 October 2026. The archived decree applies it from 1 January 2027. The legislation governs. The register says Liantis updated the article on 3 December 2026, but the update is not in the extracted text.
- Part-time deviation document: the paper route requires the worker's signature at each entry and the employer's weekly signature. Flie check-in and check-out records have neither. The alternatives in the law are an art. 164 time-tracking system or an art. 165 register, and the compliance of either is unverified.
- The same flexi-job scope facts are also in `lk-3d38dfbf…`, `lk-65c5f8f4…`, `lk-da1ed738…` and `lk-f492871d…`, which are not in this batch and were not touched. Those may still need a cross-check against the RSZ and Liantis guidance.

## Third pass: texts archived in the fourth batch of 8 December 2026

The fourth batch added art. 154bis CIT 92 for income 2025 to 2027, circular 2026/C/88, RSZ's DmfA instructions on Checkinatwork, the Gazette scan of the 1990 part-time control decree with its model, a Securex control-document form, two government press releases on the flexi-job scope, and commentary by Liantis and OECCBB. Three agents updated the affected propositions of these batches; guidance and commentary are labelled as such and never override legislation.

Still open after this pass: the legal text for the RSVZ start of 30 October 2026 (OECCBB also found none); the legal basis for 1 April 2027, how a departure reaches RSZ and what applies from 1 January to 31 March 2027; a person's comparison of the 1990 model, archived as a scan without text; whether a royal decree will adopt the PC 124 flexi-job exclusion; which ceilings and code apply to overtime performed in 2025 and paid in 2026.

### Checkinatwork pass (P1-026..P1-030) with rsz-dmfa-check-in-at-work and liantis-checkinatwork-postponement-2026-09-11

What the new sources contain:
- `rsz-dmfa-check-in-at-work` (INSTRUCTION, guidance): RSZ DmfA instructions, quarter 2026/4. Employers and contractors register their own employees, subcontractors and self-employed subcontractors daily and before the activities; threshold named only as a "specifiek drempelbedrag"; sites must also be in the declaration of works. Says nothing about 2027, OUT, transition or access.
- `liantis-checkinatwork-postponement-2026-09-11` (SECONDARY commentary): RSZ confirmed the move to 1 April 2027 (reason: time to develop the applications). The current system applies until 31 March 2027. Under the new rules there is no advance registration: people register on entering and again on leaving. The rules cover employees, self-employed persons and subcontractors, with 500,000 euro excl. VAT. It names the Programme Act of 30 May 2026 for the rules but **no legal instrument for 1 April 2027**.

#### Propositions

- lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1, RSZ notice 30 July 2026, 1 April 2027 vs 1 January 2027. Added Liantis evidence e11–e17 and a SECONDARY timing claim (RSZ confirmed 1 April 2027; current system until 31 March 2027; no advance registration under the new rules). Limitations now record that Liantis names no instrument and that DmfA 2026/4 does not mention 2027. Status: **Partly completed**. Still open: the legal rule for 1 January–31 March 2027, how OUT is sent and with which data, what happens to advance registrations made before 1 January 2027, and sanctions in that period.
- lk-3c073326-274c-41a4-b7e3-217331ef2a2a, royal decree 16 September 2026 (amendment, entry into force). Added Liantis evidence e36–e38 and a SECONDARY timing claim. The conflict limitation now covers both new sources and the open point "Jan–Mar 2027" notes that Liantis only says the current system stays. Status: **Partly completed**. The conflict between art. 8 (legislation) and RSZ/Liantis is still unresolved.
- lk-3a60caae-c47c-45de-9958-a4f762dd081d, art. 10 anticipatory registration. Added Liantis evidence e14–e17 and a SECONDARY timing claim (no advance registration under the new rules; current system until 31 March 2027). The limitation now states that no text with legal force settles transitional handling. Status: **Partly completed**. Still open: whether advance registrations stay valid or are accepted between 1 January and 31 March 2027.
- lk-cea528cd-24b3-4235-8518-a8dad3138083, art. 4 timing of registration. Added DmfA 2026/4 evidence (e13, e14) and Liantis evidence (e15–e17), with a timing claim that labels guidance and commentary. Limitations updated. Status: **Partly completed** (same Jan–Mar 2027 gap).
- lk-6f1e8371-5963-4952-b2ac-4af78d8e8180, who registers. Added DmfA 2026/4 evidence e12–e14 to action, conditions and timing (the same three groups, daily and before work, threshold not stated) and Liantis e15 (employees, self-employed persons and subcontractors). Status: **Partly completed**. The legal threshold, liability split and conflicting date are still open.
- lk-36a64107-8337-4258-b03c-b88e9eb77551, art. 7, 1°–3°, identifiers. **Unchanged**: neither source says how OUT is sent or with which data.
- lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc, art. 7, 4°, RSZ timestamp. **Unchanged**: nothing on timestamping arrival or departure.
- lk-b06a29a0-359d-4faf-9976-0df1a477cfe5, art. 14, consultation. **Unchanged**: nothing on who may see which registrations.
- Other ours3 propositions citing royal-decree-2014-02-11 or rsz-checkinatwork-portal (arts. 1, 2, 3, 6, 8, 9, 11, 12, 13, 15, 16, report or Council of State, art. 128 access, and others): **Unchanged**: the new sources do not resolve any of their limitations.

#### New propositions
None. The new claims fit the existing date and anticipatory-registration propositions.

#### Conflicts and surprises for Flie
- Date conflict still unresolved. Art. 8 of the royal decree of 16 September 2026 (legislation) gives 1 January 2027. RSZ (portal notice, guidance) and Liantis (commentary) give 1 April 2027 and name no legal instrument. Flie should show both dates and not encode either as a rule.
- Between 1 January and 31 March 2027 the decree's anticipatory-registration rules (art. 10 and others) are repealed, while Liantis says the "current system" stays in place. Advance registration in that window has no legal basis in any archived text. Flie should not offer or rely on advance registration as compliant from 1 January 2027 without an RSZ technical or legal confirmation.
- The DmfA instructions 2026/4 still describe the meat sector and ready-mix concrete scope and "daily, before the activities" registration. They do not mention the IN and OUT regime, so they do not show RSZ's 2027 position.

### Overtime propositions: art. 154bis WIB 92 (income 2025/2026/2027) and circular 2026/C/88

Sources used: `income-tax-code-art-154bis-income-2025` (p-9a454a626b374c263eaa3d4b), `income-tax-code-art-154bis-income-2026` (p-bd5564e7bd99a335b4e4526d note, p-4d5df833993fc858c5ad4607 text), `income-tax-code-art-154bis-income-2027` (p-35121709d459f320b5bdbdd0, FUTURE_EFFECTIVE), all LEGISLATION (FisconetPlus consolidation). `circular-2026-c-88-overtime-voluntary-horeca` (INSTRUCTION) is mentioned in one limitation only; it does not address construction or road/rail ceilings.

#### Per proposition

- lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7 — Art. 2751 WIB 92 (overtime from 2026): 180 h / 280 h road-rail with registration.
  Changed: added e28-e32 and an employee-side condition (154bis 2026: 180 base, 280 road/rail with registration "in de mate dat"; 2025 text "op voorwaarde en in de mate dat" and still had the 180 h immovable-works ceiling); limitations now cite the archived 154bis text instead of the unarchived amendment and add the unresolved 2025-performed/2026-paid point.
  Status: Partly completed (which ceiling applies to 2025 overtime paid in 2026; the brochure's field 2.176 stay open).
- lk-e927961f-d556-4427-b16d-c83243629466 — Report to the King (RD 20 December 2024): 180 h immovable works with registration, 280 h road/rail.
  Changed: added e27-e33 and a timing claim showing the employee-side 154bis: 2025 version 130 h base, general 180 h raise only for assessment years to 2026, 180 h immovable works with registration with no end year; 2026 version 180 h base, no immovable-works ceiling, 280 h kept. Limitation notes the employee raise is tied to assessment years, not the payment date.
  Status: Partly completed (2025/2026 transition not stated in any text).
- lk-7801bf03-6473-42f5-a903-064dd8a2c1dd — KB/WIB 92 annex IIIbis codes 51/52 and 82/83.
  Changed: added e27-e30 and a timing claim (154bis transition and pre-2026 ceilings, employee side only); open-point limitation extended: 154bis supports the 130/180 reading for 2025 hours paid in 2026 but does not state it and says nothing on withholding codes.
  Status: Partly completed (withholding code for 2025 overtime paid in 2026 still unnamed; consolidated annex IIIbis not archived).
- lk-67e57e24-e6b0-4201-96ab-9138c068796e — Belcotax-on-web brochure income 2026: fiche 281.10 item 17.6 by ceiling.
  Changed: added e12-e18 and a legal-basis condition (154bis 2026: 180/280/360, no construction ceiling; 2025: 130 base, temporary 180 to AJ 2026, permanent construction 180 with registration). First limitation no longer says 154bis is unarchived; second limitation records the consistency with field 2.176 without resolving it.
  Status: Partly completed (why the brochure keeps field 2.176 is not stated; KB/WIB 92 fiche model not archived).
- lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29 — Circular 2026/C/40 (guidance): 280 h road/rail ceiling.
  Changed: added e14-e21 and a timing claim comparing the statutory wording (2025: "oplegt", "op voorwaarde en in de mate dat"; 2026: "rechtstreeks of onrechtstreeks oplegt", "in de mate dat", agency workers named; 2027 unchanged on 280 h); limitation says the 2026 statute now contains the subcontractor and agency-worker points, while "mainly", workshop hours and user-side employer conditions stay guidance for pre-2026 overtime only.
  Status: Partly completed (whether the administration applies the circular to 2026 not stated).

#### New propositions

- [Art. 154bis WIB 92 (income 2025, 2026, 2027 versions): employee's overtime tax reduction of 24.75% — ceilings before and from 2026](../propositions/lk-afe1853b-9049-4d80-aa73-173dbe78ea04.json) — `p-9a454a626b374c263eaa3d4b`, `p-bd5564e7bd99a335b4e4526d`, `p-4d5df833993fc858c5ad4607`, `p-35121709d459f320b5bdbdd0`
  (Created because no proposition in the folder covered art. 154bis itself; the grep for "154bis" found only mentions in three of our own propositions.)

#### Conflicts or surprises for Flie

- The 2025 version of art. 154bis keeps the 180-hour construction ceiling with presence registration with no end year, while the general 180-hour raise stops at assessment year 2026 (income 2025). This fits the income-2026 brochure keeping field 2.176 for pre-2026 overtime paid in 2026, but no text says so, and the brochure has no 130-hour field. Recorded as unresolved.
- Art. 154bis measures hours "performed during the taxable period" and the 2026 changes apply by date performed. So Flie's payroll export should keep overtime hours per month performed, per worker and per site or work type, separate from the payment month. Flie must not assign ceilings.
- Employee side vs employer side: 154bis grants 280 h "to the extent" the hours were road/rail works, but art. 2751 requires that for all exempted hours. Both are legislation, and they differ by design. Already recorded; now verified on the employee side.
- From 1 April 2026, voluntary overtime exempt under art. 38, § 1, 29°/1 is excluded from the reduction (154bis 2026; circular 2026/C/88 guidance confirms). From 2027, overtime under art. 171, 1°, e) or k) is also excluded. Its meaning was not examined.
- Not touched (P1-021..025 batch): none identified as needing these sources by grep.

### smaller-notes: part-time control document, flexi-job press releases, RSVZ start date

#### Propositions

- lk-c087439d-9bf1-4d4b-8691-f42f15b2cbe8, "Part-time workers are presumed full-time when their work is not recorded or their schedules not published (art. 22ter)". What changed: added e27–e32 (Securex form, labelled SECONDARY) and a new condition describing the form's fields. Rewrote the royal decree limitation:
  - The Gazette excerpt `gazette-1990-03-16-part-time-control-decree` (Gazette pp. 4842–4844) is now archived. It is a scan without a text layer, so nothing in it can be quoted and a person must compare the model with it.
  - "Once a week" is confirmed in a text layer: the archived Justel HTML declares ISO-8859-1, and decoded that way it reads "ten minste één maal per week". The index shows replacement characters there.
  - The agent read the scan visually; a person must confirm this reading. The Dutch annex is on p. 4843 and the French one on p. 4844, which explains why Justel cites 4843 and the register cites 4844. The model has the columns name, first names, personnel-register number, date, deviation and worker signature, with the employer's signature below the table.
  - Status: Partly completed. Still open: a person must check the model and the wording against the scan, and the royal decrees under art. 162 and art. 163 are not archived.
- lk-6c692831-196c-4578-9d02-624ca5cb7e9e, "Flexi-job wage and performance data due by the 5th day after payroll calculation (art. 21/1)". What changed: added e38–e46 from the two news.belgium.be releases, labelled as government press releases (INSTRUCTION, not law). They describe a sector request followed by a royal decree, the 31 August 2026 conversion power, and the PC 121 draft (pensioners kept), sent to the Council of State. Added a limitation: the PC 121 draft matches the decree of 29 November 2026. No royal decree or draft decree excluding PC 124 is known in the archive (the register found no PC 124 item). Status: Partly completed. Still open: whether a later royal decree will take in the PC 124 agreement, and whether that agreement will be declared generally binding.
- lk-2927c93f-04ea-4a12-93be-570ac89d159b, "RSVZ guidance: self-employed social-debt withholding of 15% applies from 30 October 2026". What changed: added e13–e15 (Liantis) and e16–e20 (OECCBB, French), both SECONDARY, with two timing items.
  - Liantis gives the sequence: debt established from 1 October 2026, warning, period to settle, then withholding from 30 October 2026.
  - OECCBB says art. 15/1 was inserted by art. 65 of the Programme Act of 22 December 2023, and that its entry into force was to be set by a royal decree deliberated in the Council of Ministers. The royal decree of 17 July 2024 covers transfer and distribution of the withheld amounts. OECCBB could not identify the decree that sets 30 October 2026, and it reads the duty as applying to payments from that date, including for earlier invoices.
  - Added a limitation that the start text stays EXISTENCE_UNCONFIRMED. Status: Partly completed (the start text is still unconfirmed).
- lk-e93bd9f2-6752-4fd0-bff9-e8e309675362, "RSVZ withholding phase-in: warning letters from 1 October 2026, entry into force end of October". What changed: added e16–e17 (Liantis) and e18–e20 (OECCBB), both SECONDARY. They cover the sequence, the monthly warnings preferably by eBox, the warnings and withholding dates, and the fact that no decree was found. Added a limitation: neither source says whether the warning letter is the § 4 notice that starts the fifteen days. The start text stays EXISTENCE_UNCONFIRMED. Status: Partly completed.

#### New propositions

None.

#### Conflicts or surprises for Flie

- The Securex form (SECONDARY) offers "personeelsregister of rijksregister". Art. 1 of the decree names only the personnel register. The decree governs.
- The 22 June 2026 press release names the repealed royal decree as "18 april 2026" in one place and "18 april van 2024" in another. The release is inconsistent.
- OECCBB (SECONDARY) reads the RSVZ withholding as applying to payments made from 30 October 2026, including for invoices dated earlier. If confirmed, Flie's date check would have to use the payment date, not the invoice date.
- OECCBB says art. 15/1's entry into force was to be set by royal decree, citing an RSVZ annual report. This was not checked against the archived Programme Act of 22 December 2023, and it may belong to a P1-021..025 proposition.

## Fourth pass: source batches 5 to 7 of 8 December 2026

These batches added RSZ's Check in and out at work leaflet and pages, the Catena chain-declaration FAQ, the Council of Ministers' check-out news, the advice of the National Labour Council (2.465) and the High Council for Prevention and Protection at Work (281), Chamber dossiers on the Programme Act 2026, the flexi-jobs Act and the income tax reform, the Programme Act of 18 July 2025 and the overtime decrees of 12 December 2024 and 18 August 2025, the Belcotax pre-opening brochure, RSVZ's news item, and FOD WASO, RVA and DmfA pages on part-time work, working time, holidays and unemployment. Four agents updated the propositions of these batches, now including the 18 packages researched after regeneration; guidance and preparatory texts are labelled and never override legislation.

Still open after this pass: the royal decree setting the RSVZ start (the Programme Act of 22 December 2023, art. 77, leaves the date to the King, at the latest 1 July 2024); the legal basis for 1 April 2027 and what applies from 1 January to 31 March 2027; whether ADV rest days set by collective agreement do not use up holiday; the ceilings and code for overtime performed in 2025 and paid in 2026; whether a royal decree will adopt the PC 124 flexi-job exclusion. Correction: chapter XVI of the ministerial decree of 26 November 1991 is archived; its arts. 83 to 86bis are repealed since 1 January 2025 and concern the employer's certificate of temporary unemployment, while the electronic control card (eC3.2) is mandatory from 1 January 2025 under art. 71ter § 4 of the royal decree.

### checkinatwork: P1-026..P1-030 Checkinatwork propositions completed with the sources archived on 8 December 2026

New sources used: `rsz-ciao-employer-page`, `rsz-ciao-who`, `rsz-ciao-leaflet-construction`, `rsz-checkinatwork-citizen-page`, `workinginbelgium-check-in-and-out-at-work`, `rsz-catena-chain-declaration-faq`, `beswic-check-out-at-work-2026-10-09`, `news-construction-check-out-2026-02-14` (all INSTRUCTION, guidance); `nar-advice-2465-attendance-registration`, `hrpbw-advice-281-check-out-construction` (preparatory, SECONDARY); `chamber-dossier-56k1378-programme-act-2026` (parliamentary record; the archived page lists documents and dates only, no report text). Every claim from them is labelled guidance or preparatory; none overrides legislation.

#### Answers to the open points
1. **1 April 2027 vs 1 January 2027:** not explained by any preparatory text. NAR 2.465 notes entry into force "at the latest 1 January 2027" for both the reform and the draft decree and proposes a gradual, phased introduction; HRPBW 281 asks for a "sufficiently broad transitional period" without naming one; the Chamber dossier page has no content on it. RSZ (employer page, citizen page, Working in Belgium) gives only a practical reason (fully functional application, time to prepare); Beswic (FOD WASO) puts check-out from 1 April 2027 and calls the RD of 16 September 2026 the implementing decree, without naming a text for April. Conflict with art. 8 (legislation) stays recorded, not resolved.
2. **How OUT is registered:** guidance only. The person registers their own IN on arrival and OUT on leaving, immediately and on site ("real time"); rest breaks not registered; means: employer's app, QR code/web link to Check in and out at work, the service directly (itsme/MyGov, eIDAS or e-mail TOTP, geolocation on), or a badge/other means registered automatically by the employer. No technical data specification archived.
3. **1 January–31 March 2027:** still open. RSZ: service used for cleaning only "for now"; Checkinatwork citizen page still offers registration "the same day or in advance" for the current service, although art. 10 is repealed from 1 January 2027.
4. **Advance registrations:** abolished under the new regime (RSZ, Beswic, NAR, HRPBW). No transitional rule for advance registrations made before 1 January 2027.
5. **Catena:** RSZ FAQ: from 1 April 2027 Catena for the chain declaration and Check in and out at work for attendance; temporary partnership workaround until then; declaration data crossed with Checkinatwork registrations for ready-mixed concrete; cleaning registration compulsory when a chain declaration is required. No legal text names Catena.
6. **Who sees what:** guidance: enterprise consults its staff's registrations, worker their own (leaflet: worker and employer can both check); partnership access options until 1 April 2027; NAR wants both workers and enterprises to see the data. Art. 31septies/information security committee not addressed by any new text.

#### Per proposition
- lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1 (RSZ notice, 1 April vs 1 January): added RSZ employer/citizen/who/Working in Belgium, Beswic and NAR/HRPBW/Chamber evidence (e18–e28) in three timing claims; limitations rewritten (OUT channel now described by guidance). **Partly completed**: legal basis for 1 April and Jan–Mar 2027 rules open.
- lk-3c073326-274c-41a4-b7e3-217331ef2a2a (RD 16 Sept 2026): added preparatory history (Council of Ministers 13 Feb 2026, HRPBW unanimous positive advice, NAR, Chamber dates 23 Feb/28 May/1 June 2026) and Beswic; conflict limitation rewritten; note that NAR cites draft article numbers. **Partly completed**: date conflict unresolved.
- lk-3a60caae-c47c-45de-9958-a4f762dd081d (art. 10 anticipatory): added NAR/HRPBW (abolition, Limosa/eC3.2 checks, foreign workers) and guidance (no advance registration; citizen page still offers it). **Partly completed**: transitional treatment open.
- lk-cea528cd-24b3-4235-8518-a8dad3138083 (art. 4 timing): added guidance (IN on arrival, OUT on leaving, real time, no breaks) and preparatory (real time IN and OUT). **Partly completed**: departure acknowledgement not in any legal text.
- lk-6f1e8371-5963-4952-b2ac-4af78d8e8180 (who registers): action extended with CIaO guidance; new condition on NAR's split on shifting liability to the worker; liability limitation rewritten. **Partly completed**: legal liability split (art. 132/1 in lk-a67d8e9b, other batch).
- lk-af846e3c-81c1-4ff1-96ce-6b2820d44329 (employees ensure registration): added timing claim (self-registration in real time, own consultation, 30-day error report). **Partly completed**: sanction per legislation not here.
- lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd (agency workers): added CIaO guidance (user makes means available and/or contracts the method; "and/or" vs "or" between pages). **Partly completed**: Dimona link under CIaO not stated.
- lk-b34262d6-dd5d-434e-b92f-52bb2a26f8e6 (self-employed subcontractors): added self-registration, employer rules when using subcontractors, corrections via RSZ. **Completed** (guidance level).
- lk-d8cfcc55-d7ac-4a95-b2c1-8bc789a606d7 (employer ensures registration): added CIaO duty list, 30-day correction with RSZ, no advance registration by employer. **Completed** (guidance level).
- lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87 (CIaO cleaning): added start 1 Sept 2024, thresholds, IN/OUT/breaks, scope, named legal basis; REG-8bdcdf61 added. **Partly completed**: Programme Act 26 Dec 2022 not read.
- lk-36a64107-8337-4258-b03c-b88e9eb77551 (identifiers): added sign-in keys, geolocation, BIS creation, NAR on geolocation. **Partly completed**: OUT message data fields open.
- lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc (RSZ timestamp): added real-time guidance and 30-day correction. **Partly completed**: official time of IN/OUT not stated.
- lk-4b84b0ee-711f-4b89-ab06-e85701bca69e (art. 9 interface): added registration routes (app/webservice, QR, service, badge). **Partly completed**: technical interface open.
- lk-179d1210-1833-41c0-93fc-18dbdd395a41 (art. 11): added "cannot be made in advance"/real time guidance. **Partly completed**: 3° "at the latest" wording unchanged in law.
- lk-b06a29a0-359d-4faf-9976-0df1a477cfe5 (art. 14 consultation): added CIaO consultation rules and Catena partnership access; NAR. **Partly completed**: art. 14 vs RSZ restriction unresolved.
- lk-d952d541-6347-4755-81a0-72dac444becd (art. 128 access): added guidance/preparatory on consultation and GDPR. **Partly completed**: no committee deliberation archived.
- lk-4796d439-699e-4730-8cd8-a89372cab81c (purpose): added 2026 purposes from NAR (social dumping, safety, accident identification; "in no case a working-time registration") and Beswic. **Completed** (preparatory level).
- lk-1c2f746c-6179-489c-ad7e-5c066a231edd (report on art. 31ter): added later preparatory/guidance on abolition of advance registration. **Completed**.
- Unchanged (new texts resolve none of their limitations): lk-0c189256 (art. 6 retention), lk-226f7afc (art. 2 device), lk-38d3de0b (art. 8), lk-56dbe30a (art. 13), lk-59078b8f (identity), lk-6716ad2a (report/CoS: QR-code remark concerns the L1 receipt, not the CIaO QR link), lk-799ac97a (art. 1), lk-a0e51658 (art. 2 last paragraph), lk-b4d9917a (art. 15), lk-b4fa1193 (CoS advice), lk-c766ebe0 (art. 16), lk-d4842be8 (art. 3), lk-fff87989 (art. 12).
- Not treated (in ours4 and citing programme-act-2026 but RSVZ withholding, not Checkinatwork): lk-2927c93f, lk-839a70e4, lk-9c6785f7, lk-9e349a65, lk-9fc8bb3d, lk-e93bd9f2 — Unchanged.

#### New propositions
- [RSZ guidance (not law): from 1 April 2027 each person doing works in immovable property registers their own arrival (IN) and departure (OUT) immediately and on site in Check in and out at work; no advance registration, rest breaks not registered](../propositions/lk-967f1df8-7ac8-4563-b2f0-690eba381d53.json) — `p-0641e6d451465f0caf204963`
- [RSZ chain declaration FAQ (guidance, not law): from 1 April 2027 works in immovable property and ready-mixed concrete use Catena for the chain declaration and Check in and out at work for attendance; temporary access solution for (temporary) partnerships until then](../propositions/lk-562ffea4-ea7d-4b46-a475-82244b0396e9.json) — `p-1955a1c739da6f80118266e8`

#### Conflicts and surprises for Flie
- RSZ's Checkinatwork citizen page (archived 8 Dec 2026) still offers registration "in advance", while the RD of 16 Sept 2026 repeals art. 10 from 1 Jan 2027 and RSZ/Beswic say advance registration is abolished. Flie should not treat advance registration as compliant from 1 Jan 2027.
- Even FOD WASO (Beswic) names no text for 1 April 2027; the preparatory texts point the other way (at the latest 1 Jan 2027). Keep both dates visible; no dated rule.
- Guidance makes the official IN/OUT a personal, immediate, on-site act (smartphone with geolocation or employer badge/app). Flie's own check-in/out stays an internal record; an offline or queued time is never the official time; Flie must never register for a worker in advance.
- NAR: the minister intends to shift liability to the worker (art. 132/1); social partners split. Liability split remains unsettled in law read here.
- Catena replaces the declaration-of-works channel from 1 April 2027 (guidance only): Flie's per-site official links may need a Catena route.
- Related propositions in batch P1-021..025 not touched: lk-47f4364c (art. 127), lk-8d0d007c (art. 126), lk-a67d8e9b (art. 132/1), lk-57eb9e5f (data), lk-3af77882 (device) — they could cite rsz-ciao-leaflet-construction and NAR 2.465.

### overtime: P1-026..030 propositions completed with the texts archived on 8 December 2026

New sources used: `programme-act-2025-07-18` (LEGISLATION, arts. 64 heading, 65, 66, 69), `overtime-annex-iii-royal-decree-2025-08-18` (LEGISLATION), `withholding-tax-royal-decree-2024-12-12` (LEGISLATION), `belcotax-on-web-preopening-brochure-2026-11-03` (INSTRUCTION, temporary test version), `fin-overtime-immovable-works-page` (INSTRUCTION, undated), `chamber-dossier-56k1243-income-tax-reform-2026` (SECONDARY, parliamentary record). Every proposition keeps its ID and `review: null`; formatted with prettier. My 8 files pass `validate()` when checked one by one (rc 0, PROPOSED). The full `legal-review.py check` currently stops at `lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87.json` ("unused evidence"), which is not one of my files.

#### What the new texts settle on the three open points

1. **Overtime performed in 2025 and paid in 2026: narrowed, not settled.**
   - Legislation now shows that Programme Act 2025 art. 66 (effect 1 July 2025, art. 69) ends the employer's temporary all-sector paragraph (art. 275^1, seventh paragraph) at remuneration "betaald of toegekend" up to 31 December 2025.
   - The 2026 text (Act of 15 July 2026, art. 49) applies only to overtime performed from 1 January 2026.
   - Such remuneration therefore falls outside both. Reading the texts together, it would come under the pre-2026 text without the temporary paragraph: 130 hours in general, and 180 hours for immovable works with registration. No text states this, and no text names a withholding-tax code or a fiche field for these hours.
   - Employee side: Programme Act art. 65 covers all overtime performed in 2025 for assessment year 2026, but it does not address remuneration paid in a different year.
   - The wording of annex III no. 45.2 cannot be read. The decree of 12 December 2024 publishes the annex only as an image, so it is unknown whether "tot en met 31 december 2025" means the date the overtime was performed or the date it was paid.
2. **Why Belcotax keeps field 2.176 (construction with registration system): not explained.**
   - The pre-opening brochure (guidance, v2.0 of 3 November 2026, limited to income 2026) already had the field, with 2.142 = 2.118 + 2.176. It gives no reason and does not define its "(*)" note.
   - The archived Chamber fiche contains only procedural data.
   - The decree of 18 August 2025 concerns only annex III.
   - The reading in point 1 would explain field 2.176. But it would also require a 130-hour field for other sectors, and neither brochure has one.
3. **Legal chain of the temporary all-sector 180 hours: verified in legislation from 2025 on.**
   - The paragraphs were inserted by the Act of 23 March 2019 and amended by the Acts of 12 December 2021 and 31 July 2023, as recited in Programme Act arts. 65 and 66. Those Acts are not archived.
   - Programme Act 2025 arts. 65, 66 and 69 extended them, with effect from 1 July 2025.
   - The decree of 18 August 2025 extended annex III no. 45.2 to 31 December 2025, with effect from 1 July 2025. Its recitals cite the interprofessional agreement.
   - The decree of 12 December 2024 replaced annex III for income from 1 January 2025. The decree of 17 May 2025 amended it but is not archived.
   - The Act of 15 July 2026 art. 48 repealed the paragraphs for overtime performed from 1 January 2026.
   - The years before 2025 (2019-2020 and 2022-2025, with a 2021 split) still come only from circular 2025/C/53 (guidance) and the FisconetPlus consolidation. The brief's "2021–2025" does not match the circular, which gives 2019-2020 and 2022-2025 for remuneration.

#### Propositions

- `lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7`, art. 2751 WIB 92 from 2026 (24.75%, 180/280 hours).
  - **Changes:** a legislation timing claim for Programme Act art. 66/69 (end date of the temporary paragraph, keyed to payment); a pre-opening brochure quantities claim (guidance); a Chamber fiche timing claim (SECONDARY). The "legislation vs guidance" limitation is rewritten as an open point narrowed by legislation.
  - **Status: Partly completed.** Still open: the ceiling and code for 2025 overtime paid in 2026, and why field 2.176 exists. The 2019, 2021 and 2023 Acts are not archived.
- `lk-e927961f-d556-4427-b16d-c83243629466`, report to the King (RD 20 December 2024): 180/280-hour ceilings.
  - **Changes:** a legislation timing claim for the temporary increase (Programme Act arts. 65, 66, 69; decree of 18 August 2025). Guidance claims from the FOD Financiën page: EARS use per site and period, voluntary EARS, no extra hours before EARS use, and its outdated rates set against the statutory 24.75%. The limitations now answer "how use is proven" with guidance only.
  - **Status: Partly completed.** Still open: what counts as "use" in legislation; the origin date of the construction ceiling (the page says 1 April 2014, the circular says the Act of 16 November 2015, and neither statute is archived).
- `lk-7801bf03-6473-42f5-a903-064dd8a2c1dd`, annex IIIbis codes 51/52 and 82/83.
  - **Changes:** the 2025-paid-in-2026 timing claim now cites Programme Act art. 66/69. A guidance claim adds the order from the FOD Financiën page (44/45 first, then 51/52 only for EARS-site hours, one pool). The open-point limitation is rewritten.
  - **Status: Partly completed.** Still open: the code for 2025 hours paid in 2026, and the consolidated annex IIIbis, which is not archived.
- `lk-67e57e24-e6b0-4201-96ab-9138c068796e`, Belcotax fiche 281.10 item 17.6 (guidance).
  - **Changes:** a timing claim for the pre-opening brochure (same split, income 2026 only, temporary version). A legislation claim for Programme Act art. 65 (assessment year 2026 covers all 2025 overtime). The limitation records that none of the new texts explains field 2.176.
  - **Status: Partly completed.** Still open: the reason for field 2.176, and which field 2026 construction overtime belongs in.
- `lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29`, circular 2026/C/40 on the 280-hour road/rail ceiling.
  - **Changes:** a legislation timing claim that the Programme Act of 18 July 2025, the last change the circular takes into account, amends only the temporary paragraphs and not the 280-hour wording. The limitation is updated.
  - **Status: Completed** for this point. The circular remains guidance for pre-2026 overtime.
- `lk-afe1853b-9049-4d80-aa73-173dbe78ea04`, art. 154bis (employee reduction).
  - **Changes:** the assessment-year-2026 timing claim is now verified from Programme Act art. 65/69. A new legislation timing claim covers annex III no. 45.2 (decree of 18 August 2025, decree of 12 December 2024 with the annex shown only as an image, decree of 17 May 2025 not archived). The open-point limitation is rewritten.
  - **Status: Partly completed.** Still open: 2025 hours paid in 2026, and the wording of annex III, which is not archived as text.
- `lk-ed008875-fa7a-4d00-ab7d-b2b846128301`, royal decree of 20 December 2024: identity.
  - **Changes:** a timing claim that tells it apart from the separate decree of 12 December 2024 (annex III, income from 1 January 2025, ratified by the Act of 11 December 2025 according to Justel). The limitation is updated.
  - **Status: Completed.** The consolidated KB/WIB 92 is still not archived.

#### New propositions

- [Programme Act of 18 July 2025 arts. 65, 66 and 69 and royal decree of 18 August 2025: temporary all-sector 180-hour overtime ceiling extended to all of 2025 (art. 154bis: assessment year 2026; art. 2751: remuneration paid up to 31 December 2025; annex III no. 45.2), effect 1 July 2025](../propositions/lk-dce3d43b-2196-4423-9978-b7db8309f0fb.json) — `p-ff31efde1626f3f3401068be`

#### Conflicts and surprises for Flie

- **Remuneration paid in 2026 for overtime performed in 2025 falls in a gap.** The employer's temporary paragraph is keyed to the payment date (to 31 December 2025); the 2026 rules are keyed to the date performed (from 1 January 2026). Flie's payroll export should keep both the month performed and the month paid for each overtime hour. It must not pick a ceiling or a code.
- **The FOD Financiën immovable-works page (guidance, undated) is outdated.** It gives 32.19% and 41.25% "momenteel" against the statutory 24.75%, it describes the 2014 rule, and it says nothing about 2024 to 2026. Its useful points: the EARS condition applies per site and per period, and voluntary use of an EARS qualifies. Do not rely on it for rates.
- **Chamber fiche 56K1243 (SECONDARY) gives inconsistent dates.** It shows "Datum wet 29/07/2026" but "Staatsblad datum 15/07/2026". The source register calls it the Act of 15 July 2026. The Gazette text governs.
- **Not edited (another batch):** `lk-251e81ce`, `lk-703937d2`, `lk-88603477`, `lk-e43c62b9`. The new sources say nothing on construction team work, so I see no change needed there.

### rsvz-flexi: news-rsvz-withholding-2026-09-28 and chamber-dossier-56k1526-flexi-jobs-act-2026

#### Part 1: RSVZ withholding (news-rsvz-withholding-2026-09-28)

The new page's body text is the same as the already archived `rsvz-withholding-press-release-2026-09-28`, all six passages. Only the PDF's contact block is missing. It adds no new fact (warning letters from 1 October 2026, monthly and preferably via e-Box; start "eind oktober" with no day; 15% excluding VAT; threshold 2,647 euro for 2026; statuses green/grey/red). It is therefore **not cited as evidence** anywhere.

The release names the **Programme Act of 22 December 2023**. I read that act (`programme-act-2023-12-22`, LEGISLATION). It puts the withholding in Title 5 chapter 1 (p-3d1f0c9994b16001a0e3ea78). Art. 77 (p-c9a192b1149e2e4c883e550f) says the chapter enters into force on a date set by the King, "uiterlijk op 1 juli 2024". So the act the release names is **no legal basis for an October 2026 start**. `rsvz-withholding-start-2026-10-30` stays EXISTENCE_UNCONFIRMED.

- lk-2927c93f-04ea-4a12-93be-570ac89d159b — RSVZ guidance: self-employed social-debt withholding of 15% applies from 30 October 2026
  - What changed: added e21/e22 (2023 Act, chapter heading and art. 77) with a timing claim, and a limitation that the news page duplicates the release. The open note "OECCBB's claim not checked against the 2023 Act" is now resolved: it matches art. 77.
  - Status: Partly completed. The legal text setting 30 October 2026 and any phasing is still not archived.
- lk-e93bd9f2-6752-4fd0-bff9-e8e309675362 — RSVZ withholding phase-in: warning letters from 1 October 2026, entry into force end of October
  - What changed: added e21/e22 and a timing claim that the named 2023 Act gives at the latest 1 July 2024 and no phase-in, plus the duplicate-source limitation.
  - Status: Partly completed. Still open: the start text, and whether the warning letter is the § 4 notice.
- lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8 — Self-employed social debt: content, exclusions and 2026 threshold
  - Status: Unchanged. It already cites the identical press release for the EUR 2,647 threshold, and the news page adds nothing.
- lk-f4abdc05-40aa-4d7a-81c8-d9e8b702e9b9 — RD No. 38 art. 15/1: indexed de minimis threshold
  - Status: Unchanged. The news page gives the same 2,647 figure as guidance already cited, with no legal source for it.

#### Part 2: chamber-dossier-56k1526-flexi-jobs-act-2026

- lk-6c692831-196c-4578-9d02-624ca5cb7e9e — Flexi-job wage and performance data due by the 5th day after payroll calculation (art. 21/1)
  - Status: Unchanged. The archived dossier page is only the Chamber's procedural record (preparatory, not law). It gives the bill title "Wetsontwerp houdende diverse bepalingen inzake flexi-jobs", filing on 8/05/2026, art. 74 (monocameral), adoption on 18/06/2026, Act of 28/06/2026, Staatsblad 02/07/2026 no. 144, and the list of subdocuments 001–009 with committee and plenary calendars.
  - It says nothing about sector exclusions, collective agreements versus royal decrees, or construction/PC 124. The documents that might (bill 001, reports 003/006, amendments) are only listed and are not archived.

#### New propositions

None.

#### Conflicts or surprises for Flie

- RSVZ names the Programme Act of 22 December 2023 as the basis, but that act's art. 77 sets entry into force at the latest on 1 July 2024. The October 2026 start in all guidance has no archived legal instrument. Keep the withholding start date configurable and do not present 30 October 2026 as a legal date.
- lk-c64ce158-f637-4f6e-b2b1-ab5153bdd601 is not in our batch. It already carries a news-rsvz cross-check, apparently from another session. Its points agree with the above.
- The Chamber dossier for the flexi-job Act is metadata only. To learn whether the legislator meant sector exclusions to run through collective agreements or royal decrees, the bill's explanatory memorandum (56K1526/001) and the committee reports (003, 006) would have to be archived.

### worktime-holidays: part-time, annual holidays, temporary unemployment (P1-026..P1-030)

New sources used: fod-waso-part-time-variable-schedules, fod-waso-part-time-fixed-schedules, fod-waso-part-time-extra-hours-premium, fod-waso-working-time-and-reduction, fod-waso-posting-minimum-paid-holiday, rva-temporary-unemployment-annual-holiday-closure, rsz-dmfa-working-time-codification, rsz-dmfa-declaration-method-worker-services (all INSTRUCTION, labelled guidance). rva-legal-bases was read: it is only a list of instruments and settles nothing, so it is mentioned in one limitation and not quoted. Where the guidance pointed to legislation that was already archived, that legislation was read and quoted: Work Rules Act art. 6, Programme Act 1989 art. 159, royal decree 30 March 1967 art. 36, royal decree no. 213 arts. 2 and 5, the 1991 unemployment royal decree arts. 71ter § 4 and 137, the 1991 ministerial decree chapter XVI, and Employment Contracts Act art. 28.

#### Propositions edited

- lk-c087439d-9bf1-4d4b-8691-f42f15b2cbe8, part-time full-time presumption and control document. Changed: added e33-e43. New claims cover the seven-working-day notice for variable schedules (legislation: Work Rules Act art. 6 § 1 1° and Programme Act art. 159; a generally binding CAO can shorten it to no less than three days), keeping contract copies and notices where the work rules can be consulted, every extra hour being a deviation that must be recorded, and the "most favourable schedule" consequence. The guidance claims are labelled. Also added: the art. 159 fourth-paragraph exception for presence registration systems whose data are in the RSZ database (legislation, in force 1 January 2024), and a guidance-vs-law limitation. **Partly completed**: the annexed model is still a scan only, there are no art. 162/163 decrees, and whether Checkinatwork registrations meet art. 159 para. 4 is not established.
- lk-392afdcd-1838-4160-a53c-d79728e68e4e, art. 68, days not counted as holiday. Changed: added e8-e14 (FOD WASO 6+6 construction rest days, KB 213 arts. 2 and 5, RD 1967 art. 36, DmfA code 12 vs code 2) and one condition. Rewrote the ADV limitation. **Partly completed**: no text says expressly that ADV days cannot be counted as holiday. By the agent's literal reading, the six days set by royal decree under KB 213 fall under 3°. Still open: the six days set by sector CAO (3°, 4° or neither).
- lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf, art. 3, holiday length. Changed: added art. 36 (e4, e5). Construction catch-up and ADV rest days count as work days for holiday length. **Partly completed**: the art. 35 table is still not read.
- lk-c36fdd7c-2a04-4ebf-b93d-6e51494f8bf0, art. 61, white-collar. Changed: the limitation now points to art. 36 in lk-cfd1ec2e. **Completed** (pointer only).
- lk-b5b70724-e258-4736-b8bb-5c9d82a94ef0, art. 21 para. 3, absence reason on the quarterly statement. Changed: added DmfA guidance e3-e4 (one service code per day, indicative codes) and rewrote the limitation. **Partly completed**: that the "kwartaalstaat" is the DmfA is still an inference.
- lk-cf94bf78-dc99-4186-9dc2-42884293a717, art. 17bis, supplementary holiday. Changed: added DmfA code 14 (manual workers are paid by the RJV or a holiday fund) and FOD WASO posting guidance (3 months / 90 calendar days, up to 4 weeks). **Partly completed**: guidance only; the wording in the decree was not compared.
- lk-7935ebef-444b-4410-8d6b-f4875e9213c6, laws art. 3, 24 days. Changed: added FOD WASO guidance (at least 24 days; at most 4 weeks in the worker's own regime) as a quantity, and updated the six-day-convention limitation. **Partly completed**: art. 35 is still not read.
- lk-6da8e97e-1165-4022-873b-e67a73a71ffc, C3.2-Werknemer/Werkgever application. Changed: chapter XVI of the 1991 ministerial decree **is archived**, and arts. 83-86bis are all repealed from 1 January 2025 (MD 9 July 2024). Its heading concerns the employer's "bewijs van tijdelijke werkloosheid" (RD art. 137 § 1 2° b), which was added). The earlier claim that chapter XVI holds the C3.2A rules is corrected to "not confirmable". **Completed** for this limitation; the art. 133 hypotheses stay open.
- lk-d5c114f0-b082-438b-b34c-d15747e36503, eC3.2 mandatory. Changed: added RD 1991 art. 71ter § 4 (legislation, wording in force 1 January 2025: temporarily unemployed workers must use the electronic application) and the RVA closure page (guidance, updated 15 January 2026: paper C3.2A only for PC 327). **Partly completed**: arts. 71 and 106-108 were not re-read.
- lk-e632ade7-0feb-42ef-800d-b927f381e9c9 and lk-3691f42e-f556-40b2-a0a9-1c94070b1e29, paper C3.2A-bouw. Changed: added the RVA closure-page exception (PC 327 only) and rewrote the "which paper procedures still apply" limitation. **Partly completed**: the paper-card text in E21 appears to be legacy for construction (agent's reading of guidance).

Unchanged, because the new texts only repeat what is already recorded: lk-0d025ab7 (waiting-period exemption), lk-5c095a4f and lk-8659edb3 (jobseeker registration from 1 March 2026), lk-c099f570 (ASR 2), lk-995285c7 (ASR 5), lk-ed72e3c0 (application deadline), lk-6485847e (holiday-pay days of the unemployed; the closure rule is a different claim, now in a new proposition), lk-72bdc899 (compensatory rest before bad weather), lk-c28773bf (the "prescribed periods" are not in the DmfA pages), lk-d22a2c7f, lk-75efdd4b, lk-c8c515f1 and the other holiday-decree propositions. rva-legal-bases resolves no limitation in lk-31cb6313, lk-9bddee59 or the others.

#### New propositions

- [FOD WASO guidance: part-time extra hours, when they open a right to an overtime premium, and the monthly or reference-period credit](../propositions/lk-aca9cdcf-6e41-4e10-8795-0f56f5b0a306.json) — `p-1d688398e9e88e166162c122`, `p-03335ffbde6742bd99369483`, `p-e5bae48e4d61c267ea14c4e1`, `p-3e7b707918a96fce6f3c3b28`, `p-02ce5bc33e67b7171407c921`, `p-f4cd698c4c1ab029f041a99c`, `p-64b9d6049c46ababd653dba1`, `p-3ca67550e626910c94c4ec46`, `p-175758de4ce7b27b44b5c1e7`, `p-67369d4a5684b106dd27e361`
- [RSZ DmfA instructions 2026/4 (guidance): service codes for holiday, construction working-time-reduction rest days and absences of manual workers](../propositions/lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1.json) — `p-d5e68ef60a65925295f74e91`, `p-2acf779e02f5e3d7af1e1f17`, `p-0d3b82aeb947f93f35941e04`, `p-86134ec69646b0ed06219fce`, `p-65da66fa58cbab6683f4e04a`, `p-953515024bae198dda712600`, `p-bf5e51f8197cad7508731cfe`, `p-8254ca668eb2ae2fdf0c7b3f`, `p-b7713c094591d0f1aace4ebb`, `p-5ce85d3b6735a0c5001c4d2f`, `p-453fb25f6e1352098676098d`, `p-a3947e53321173d3d4dc5a2c`
- [Collective closure for annual holiday: the contract is suspended (Employment Contracts Act art. 28, 1°); RVA guidance on temporary unemployment for closure days not covered by holiday pay](../propositions/lk-caeb1e6a-28dd-41b8-aeda-9058ed83d29a.json) — `p-082e6dc951e2d2aeb52b2e28`, `p-512bd9c3e22b6cf653a665d0`, `p-fbdb363ed063f879cc3272ed`, `p-276d8474ec61b96a24ae4d86`, `p-619370280c6bb4c8d0a2540a`, `p-10f4029fe0d10da2fd3bf459`, `p-e203b9c8b2e6df5f095c6d59`, `p-19e5256b50b51aca19071ddd`, `p-69e86da8970e8d12f5a62c31`, `p-a7c11159230ddf7429be2a07`, `p-ed908655d01d6d4bd3554eff`

The three new files are not yet listed in docs/legal-knowledge/propositions/README.md, because the brief forbids editing index pages.

#### Conflicts and surprises for Flie

- **ADV days and holiday:** no archived text says in so many words that construction working-time-reduction rest days cannot be booked as holiday. The 6 days set by royal decree under KB 213 fit art. 68, 3° literally. They suspend the contract (KB 213 art. 5), count as work days for holiday length (art. 36), and go under their own DmfA code 12. The 6 days set by CAO are not settled. Flie should keep treating fixed sector rest days as non-holiday days, as advice and not a block.
- **Stale RSZ dates:** the DmfA 2026/4 page lists construction rest-day dates only for 2021 and 2022. The 2026 KB 213 dates are in the archived royal decree of 19 December 2025: 2 January, 15 May and 21-24 December 2026. No proposition records the 2026 or 2027 rest-day decrees or the CAOs yet (pc124-rest-days-*). That gap is worth filling.
- **Chapter XVI of the 1991 ministerial decree** was not missing. It is archived, and all its articles have been repealed since 1 January 2025, the same day eC3.2 became mandatory (RD art. 71ter § 4). The E21 paper C3.2A-bouw procedures are legacy for construction; RVA names only PC 327 as an exception.
- **Guidance vs law on the 7-day notice:** FOD WASO presents the 7-working-day notice as one rule. In the legislation, art. 159 states it only for workers outside the Work Rules Act, and art. 6 makes it the minimum for the work rules. The result is the same. Legislation that the guidance omits: art. 159 para. 4 lifts the notice-keeping duty when a presence-registration system stores the data in RSZ's database.
- **Collective closure:** RVA guidance says workers must use their paid holiday during the closure first, or are treated as voluntarily unemployed for those days. Closure for compensatory rest is not a suspension ground except for recent hires. A Flie closure calendar could warn the office about workers short of holiday days, as advice only.
- **Other batch, for P1-021..025:** lk-70f10500 (ours) says the royal decree of 3 May 1999 is not archived. pc124-economic-unemployment-conditions-royal-decree-1999 and normal-wage-economic-unemployment-royal-decree-1999-05-03 are in legal-sources/ and may be that decree. Not checked or edited here.
- `python3 scripts/legal-review.py check` exits 0 with all files, including the concurrent edits by other agents. Scratch extracts were deleted.

## Follow-up of 9 December 2026: current texts and gaps

After the [second-reader check](p1-026-030-check.md), four agents wrote propositions from the current consolidated texts where the checked ones describe superseded wording, pointed each historical proposition to the current rule with a "Follow-up 2026-12-09:" limitation, filled gaps the check found and fixed the stale wage-sanction limitations. New: 13 propositions (2007 decree arts. 23 to 25 as now in force; PC 124 art. 6 of the 2014 wage-scales agreement; Social Penal Code arts. 182 and 183 on Limosa; the 2026 rest-days binding decree; holiday decree arts. 35 and 37quinquies to 37duodecies; art. 17 of the 2014 presence-registration decree; Welfare Act art. 31septies, third paragraph). Art. 154 of the 2006 Programme Act is settled: the Dutch "artikel 150" is a renumbering slip for art. 153. A search of the Gazette and Justel for the RSVZ start, the 1 April 2027 date and a PC 124 flexi-job decree was blocked by the sites' bot check; what was tried is in [texts to download](../../texts-to-download.md), with the texts still needed. These new propositions have no second opinion yet.

### rd2007: royal decree of 27 December 2007, current consolidated text

#### New propositions (all cite `royal-decree-2007-12-27`, regulatoryIds REG-d2071c64-671b-403c-ba2f-cf46b0781181)

- [Royal decree of 27 December 2007, article 24: RSZ allocates a paid social withholding (30bis/30ter, § 4) to the (sub)contractor's debts within ten working days](../propositions/lk-9f9b860f-684f-4c3c-a814-8a698180cfdf.json) — `p-a54ee50b6b3feac572865b74`
- [Royal decree of 27 December 2007, article 25, § 1: RSZ refunds an unallocated social withholding on request within three months, with start-of-term limits](../propositions/lk-4f516d9d-fa95-46a2-809a-b8ec56cba63a.json) — `p-c239040729e2b95b2c9be4ce`
- [Royal decree of 27 December 2007, article 25, § 2: RSZ informs the requester when the paid withholding was used for social security debts](../propositions/lk-43246147-c5d2-4f78-bd91-ed50c6db27ca.json) — `p-367d1b5ba568b7eb4d93d588`
- [Royal decree of 27 December 2007, article 23, last paragraph: RSZ may ask for information or documents showing the 30bis/30ter, § 4 withholding was applied correctly](../propositions/lk-0701aa37-7621-499d-ac87-b74a2fa0608f.json) — `p-c965d1374b1549b8d5246d64`

#### Edited propositions (one "Follow-up 2026-12-09:" limitation each; claims, ids, review and secondOpinions untouched)

- lk-04d6f150 (art. 23 para 1): current rule in lk-0f5d6242; allocation in lk-9f9b860f.
- lk-14fad8d6 (art. 28): repealed by Act 28 Feb 2022 art. 22, in force 12 Nov 2020; surcharge now art. 30bis § 5 of the Act (lk-849308a8, lk-0f8a2b7a).
- lk-2da9e444 (art. 36): unchanged, spent; registration abolished.
- lk-36750a22 (art. 22): see lk-4954f3a4 (historical); current refund rule RD 2019 art. 6 (lk-b0ce378a).
- lk-3fbb504f (art. 20): see lk-4954f3a4 (historical); current rules lk-c72a7d90, lk-9de34325.
- lk-49633d77 (art. 23 paras 3-5): current text in lk-0f5d6242, lk-0701aa37, lk-9f9b860f.
- lk-501f9038, lk-a5852833, lk-c25a0abb (art. 6), lk-b8f4f1dd, lk-ff882596 (art. 5), lk-dcdb6316 (art. 12): repealed by RD 3 Aug 2012 art. 1 from 1 Sept 2012; no current rule in the decree.
- lk-65e66af8 (art. 26 § 3): same text in lk-f838fc1a.
- lk-7abe16ad (art. 3 § 2): art. 3 restored in 2015 with a meat-sector rule; registration abolished.
- lk-7b78e4c8 (art. 31): current thresholds in lk-a256f07f; delegation lk-b916c4ee.
- lk-b2ea0eab (art. 23 para 2): current text in lk-0f5d6242.
- lk-b62565af (art. 26 § 2), lk-c75d68a8 (art. 26 § 1): repealed by Act 21 Dec 2018 art. 47 from 1 April 2019; now art. 30bis §§ 3, 3/1 of the Act (lk-779d3696, lk-498e3469).
- lk-d2c9c337 (arts. 32-33): unchanged, spent.
- lk-d47495fe (art. 29): same article in lk-d82a33bc; records the "up to" vs "by" 50% reading difference.
- lk-d5241150 (art. 30 § 1): current text in lk-03df5a3f; content and timing lk-8db5036b.
- lk-d7ba004e (art. 38): unchanged, spent; scope now art. 30bis § 1 of the Act (lk-6c89c928).
- lk-df8ac719 (art. 39): unchanged, spent; current rule lk-03df5a3f, lk-8db5036b.

#### Duplicates found (not re-authored)

Already covered from the consolidated text by P1-025: art. 23 paras 1-5 (lk-0f5d6242), arts. 20-22 (lk-4954f3a4), art. 26 § 3 (lk-f838fc1a), art. 29 (lk-d82a33bc), art. 30 §§ 1-2 (lk-03df5a3f), art. 31 (lk-a256f07f). Old art. 27 (KB/WIB art. 210) is referenced in lk-90c1b646. Arts. 1-3 (security and meat sectors), 35, 37, 40-44 were left out: either spent, not about construction, or amending other texts.

#### Open points

- Art. 29: lk-d82a33bc (consolidated, Dutch) says the sum may be reduced "up to 50 percent"; lk-d47495fe after the 2026-12-08 check reads the French "diminuée de 50 p.c." as a fixed 50%. Only the Dutch consolidated text is archived. lk-d82a33bc was not edited (outside this task); a reviewer should settle the reading.
- Arts. 24-25 have no RSZ guidance cross-check; how a refund is requested (form or online service) was not checked.

#### For Q-e694eb3e

Nothing new. The art. 29 reading above is a difference between language versions or between two readings, not a conflict that changes Flie's behaviour; it is documentation only.

Validation: `python3 scripts/legal-review.py check > /dev/null` exit 0 (after one retry; the first run failed on lk-39faef93, a file another batch was editing). Files formatted with prettier. Scratch extracts deleted.

### pc124: follow-up on the 2011 PC 124 working-conditions propositions (P1-026..030)

Validation: `python3 scripts/legal-review.py check > /dev/null` exit 0 (9 December 2026); all 14 touched files formatted with prettier. No commit. Scratch files deleted.

#### New propositions (1)

- [PC 124 wage-scales CAO 2014 art. 6, fourth paragraph (generally binding, royal decree of 10 April 2015): an employer paying above the minimum adds the agreed increases, including quarterly index adjustments, to all wages actually paid](../propositions/lk-1d03b9ac-7087-448d-8b51-6aa666b3bead.json) — `p-e2b8c5b88e47eeee9a034075` (context `p-069a7d65cf9989efc6ed0de6`, `p-efd654be7d561dbf05b1eae7`)

This is the current text of the rule in lk-350a901b. No other proposition stated it from the 2014 text. lk-d8a8fb64 only mentions it inside an exception, without a quote.

#### Edited propositions (13)

Each got one limitation line starting "Follow-up 2026-12-09: historical text only; do not use as the current rule." The line names the replacing article and the propositions that state the current rule, and says whether the replacing text was made binding. Claims, id, `review: null` and `secondOpinions` are unchanged.

- lk-23236fa4: employer contribution and mobility allowance. Current rule: 2019 travel agreement art. 2 (lk-940116fc), plus lk-110377b1 and lk-1983b488.
- lk-238ccbaf: actual km and 10 km threshold. Current rule: 2019 art. 3 (lk-ce83c28d, Google Maps replaces Mappy) and art. 5 § 1 (lk-110377b1).
- lk-27d24a82: foreman +20%. Current rule: worker-categories 2014 art. 13 (lk-97bd6450, lk-510c865b); amounts in lk-9cf39851 (guidance).
- lk-350a901b: increases added to actual wages. Current rule: wage-scales 2014 art. 6 (new lk-1d03b9ac, lk-d27f29c3, lk-d8a8fb64).
- lk-8b66ad3e: scales A and B. Current rule: 2019 art. 4 (lk-9747ec07); scales from 1 February 2026 in lk-5309b0e4 and lk-e50847e7.
- lk-94d596fb: quarterly km detail. The detail is now monthly: 2019 art. 9 (lk-c065dfa8); for 2014–2019 see lk-4cdca7b6.
- lk-aca396ce: travel between sites. Current rule: wage-scales 2014 art. 8 (lk-b5cfa4a8).
- lk-aeab4141: 2011/2012 scale annexes. Current scales: lk-5309b0e4, lk-e50847e7, lk-b8a1565d, lk-110377b1, lk-626f9514.
- lk-c6ec76a3: pay timing and final pay. Current rule: wage-scales 2014 art. 6 (lk-d8a8fb64).
- lk-d8834d9f: category IV for machines of at least 50 hp. Current rule: worker-categories 2014 art. 9, not art. 10 (lk-97bd6450).
- lk-e66b3a26: equal pay. Current rule: wage-scales 2014 art. 6 (lk-ec262ecf).
- lk-e6c17041: category II A. Current rule: worker-categories 2014 art. 7 (lk-b6b5e930, lk-97bd6450); the asbestos route is in lk-69851fdc and lk-123d339b.
- lk-fe18a541: mobility allowance rates. Current rule: 2019 art. 5 (lk-110377b1, lk-4c0758e1, lk-4da50b71, lk-626f9514); 2026 amounts in lk-5309b0e4 and lk-b8a1565d.

#### Binding status of the replacing agreements (archived texts only)

- **Wage scales of 12 June 2014 (123027):** made binding by the royal decree of 10 April 2015. The decree is archived.
- **Wage-scale amendments:** the binding royal decrees of 12 December 2016, 31 January 2018, 3 December 2019, 26 June 2022, 8 January 2024 and 15 September 2026 (for the 2026-03-19 agreement) are all archived. They amend art. 4 (§§ 2–5), replace art. 10 or insert art. 8/1. None of them amends art. 6 or art. 8.
- **Worker categories of 12 June 2014 (123570) and its amendments of 2019, 2020 and 2022:** no binding royal decree is archived.
  - The posting sheet (guidance) gives royal decrees of 10 April 2015, 6 March 2020, 22 June 2020 and 14 October 2022. The minimum-wage database gives 10 April 2015 for 123570.
  - These dates were not verified from the decrees.
  - The amendments change only arts. 5 and 6 and add art. 11bis. Arts. 7, 9 and 13 are unchanged.
- **Travel costs of 12 June 2014 (123377):** no binding royal decree is archived. The agreement was replaced from 1 December 2019.
- **Travel agreement of 30 September 2019 (156421):** made binding by the royal decree of 6 September 2020. The decree is archived.
- **Travel amendment of 26 June 2023 (181686):** made binding by the royal decree of 1 September 2024. The decree is archived.
- **Travel amendment of 5 February 2026 (198496):** no binding royal decree is archived. The French posting sheet of 13 October 2026 says "La force obligatoire est demandée".

#### Duplicates found (not written)

- **Category II A from art. 7 of the 2014 text:** already in lk-b6b5e930, which is posting-sheet guidance. I compared it with the deposited art. 7 and the text is the same.
- **Category IV / 50 hp and foreman +20% from the 2014 text:** already in lk-97bd6450.
- **All travel rules:** already stated from the 2019, 2023 and 2026 texts by batches P1-039 and P1-041 and the binding-decree propositions.

#### Open points

- **lk-b6b5e930 rests on guidance only.** A reviewer may want to add evidence from the deposited art. 7 (`p-29428bb129ef0b7681e39688`, `p-1b64a89200ca7adeb71294a9`). I did not edit it because it was not one of the named propositions.
- **2014 wage-scales art. 12 condition still unverified.** Art. 12 makes the 5-minute loading exception depend on a royal decree under art. 19 of the Labour Act. Whether that decree exists was not checked.
- **Board-and-lodging chapter may have been replaced.** lk-d942da52 gives board-and-lodging amounts "at 1 July 2014". That suggests chapter 14 of the 2011 agreement may also have been replaced or restated, but the check report found no replacement. This concerns lk-0bf95f62 and lk-a82a0bfb, which are outside these 13 and were not checked.

#### For Q-e694eb3e

Nothing new. No conflict between legal sources was found: the 2014 texts repeat or supersede the 2011 rules. The quarterly-to-monthly kilometre detail is a change of version, not a conflict.

#### Follow-up: chapter 14 (board and lodging) and lk-b6b5e930

- **Was chapter 14 replaced? Probably, but not verified.** Only guidance supports it: the FPS Employment posting sheet for PC 124 (EN and FR, 13/10/2026). The sheet gives board and lodging under a PC 124 agreement of 12 June 2014 (123026/CO/124).
  - It says that agreement is in force from 1 July 2014 for an indefinite period, made binding by royal decree of 21 April 2015 (Gazette 8 May 2015).
  - Its new base amounts are EUR 12.47 for lodging and EUR 26.11 for board, with starting index 100.355; the indexed amounts in October 2026 are EUR 16.95 and EUR 35.48.
  - Neither the agreement nor its binding decree is archived. Its wording, and that it replaced chapter 14 (arts. 31–32 of 2011), were therefore not verified. The sheet does not say "replaces chapter 14".
- **Edited (2):** I added one "Follow-up 2026-12-09:" limitation to each of the two propositions below. Each names agreement 123026 and lk-d942da52 (guidance) as the current rule, and lk-506b6c2c for posted workers. Claims, `review` and `secondOpinions` are unchanged.
  - lk-0bf95f62 (board and lodging when daily return home is impossible)
  - lk-a82a0bfb (allowance amounts and indexation)
- **New propositions:** none. The current rule is already stated in lk-d942da52 from the sheet. No archived agreement text exists to write a better-sourced one.
- **Open point:** archive the agreement of 12 June 2014 (123026/CO/124) and the royal decree of 21 April 2015 that made it binding. Until then the current board-and-lodging rule rests on guidance only.
- **lk-b6b5e930 not edited.** It is not in /tmp/claude-0/s/513928618397/scratchpad/all.txt.
  - The deposited art. 7 is archived: `pc124-cao-2014-06-12-worker-categories`, passages `p-1b64a89200ca7adeb71294a9` (heading and first line) and `p-29428bb129ef0b7681e39688` (rest of art. 7).
  - Suggested quotes: "Tot de categorie II A behoren de arbeiders bedoeld in", "geven van een meer dan gemiddelde bekwaamheid.", "tikel 6 beschouwd ais arbeiders van de categorie II A." (OCR "ais").
- `python3 scripts/legal-review.py check` exit 0 after these edits; prettier was run on both files.

### Limosa follow-up (P1-026 to P1-030), 9 December 2026

#### New propositions

- [Social Penal Code art. 183 (Programme Act (I) 2006 art. 156): Belgian end user or client who does not report persons without a Limosa receipt to RSZ/RSVZ before work starts — level 3, fine multiplied per person](../propositions/lk-538b2bc3-781a-4a02-b451-c88c7e40ad35.json) — `p-af1e4ee61fa5e68faa6b8c3c`
- [Social Penal Code art. 182 (Programme Act (I) 2006 art. 156): no Limosa declaration before a posted employee starts, or no new declaration before an extended posting's declared end (from 1 July 2024) — level 4 for the employer, per employee; posted self-employed person without RSVZ declaration — level 3](../propositions/lk-39faef93-3381-4c7b-913d-b8d620f0baeb.json) — `p-ac363ed9af0e03996bd29793`

Both quote the consolidated Social Penal Code (Justel PDF, footer 10-09-2026), art. 101 level amounts as in force from 1 September 2026, art. 103 cap (100 times the maximum), and the consolidated Programme Act art. 156 (`p-65b7ad063f5d0db8646f82b7`). REG-780d9ef1-f339-41fe-8732-1c158757b304.

#### Edited propositions (one "Follow-up 2026-12-09:" limitation each; id, review, secondOpinions untouched)

- lk-13331255-48a8-434a-a8c1-879138db2b42 — art. 139 (2006): points to lk-a322e43e and SPC art. 182 (lk-39faef93).
- lk-36a0ac7a-607f-483a-86cd-ed11444ef9a0 — art. 153 (2006): points to lk-f25a5845 (risk sectors from 1 January 2019, no trainees from 1 July 2013), lk-f77164ce, SPC art. 182 § 2.
- lk-3c848726-9eb3-4028-9c32-4d22393f8743 — art. 141 (2006): points to lk-f6ab9fb8 and SPC art. 183 (lk-538b2bc3).
- lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc — art. 148 §§ 2, 5 (2006): points to Wage Protection Act art. 15bis (lk-5a37d7d7) and lk-68807b89.
- lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0 — art. 155 (2006): points to lk-d00e697b and SPC art. 183, 2°.
- lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a — trainee paragraph: repealed, no current trainee duty; employee rule lk-a322e43e.
- lk-95e303d4-7fe2-488e-a09b-9ff48893daf9 — RD No. 5 art. 6sexies: the Programme Act art. 146 evidence is historical; current rule is the RD No. 5 text in the same proposition and lk-d9e9f59b.
- lk-ad11ec94-8c45-427a-b96a-bfea4de21a26 — art. 139 fallback/extension (2006): points to lk-a322e43e, Limosa RD art. 6 (lk-bf2d3057), SPC art. 182 § 1, 4°.
- lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea — art. 140 (2006): points to lk-a322e43e (unchanged).
- lk-c1d6b229-c603-43d4-9e7a-64babc6a332c — art. 154 Gazette slip: settled (see below); points to lk-f25a5845.
- lk-c4b16ab1-699a-455c-933d-455f0c233db2 — RD No. 5 arts. 6quater/6septies: Programme Act arts. 144/147 evidence historical; current rule in the same proposition, lk-d9e9f59b, lk-68807b89.
- lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567 — art. 148 §§ 3, 4 (two years, 2006): points to lk-5a37d7d7 (one year) and lk-68807b89.

Eleven of the twelve lines also note that the official Gazette text is now archived as `programme-act-2006-12-27-gazette` / `-fr`.

#### Gazette error (art. 154)

Settled, and was already documented in lk-c1d6b229 (committed in "Read the 2006 Gazette and the current overtime articles", evidence e17 to e22): the Dutch text as published on 28 December 2006 (`p-def3153e633d38b2c8109f1b`) reads "zoals bedoeld in artikel 150", the French (`p-494875a935f9e4ee1752cd9a`) "visée à l'article 153"; the Dutch art. 153 creates the declaration "opgemaakt overeenkomstig artikel 154", and Dutch art. 150 amends the Act of 30 June 1971 on administrative fines. Both consolidations keep the same wording; neither 2007 erratum touches art. 154. Renumbering slip in the published Dutch text, never corrected; art. 153 is meant. Documentation only, no Flie behaviour depends on it. Only the follow-up line was added.

#### Duplicates found (no new proposition written)

The current consolidated duties are already covered: prior declaration for employees lk-a322e43e (arts. 139-140, with arts. 137-138 as context); self-employed in risk sectors lk-f25a5845 (arts. 153-154, art. 137, 6° and 8°); the client's L-1 check and report lk-f6ab9fb8 (art. 141) and lk-d00e697b (art. 155); risk sectors lk-f77164ce (Limosa RD art. 3); exclusions lk-64f26606, lk-d2e06824, lk-293d35e4, lk-9e090a82; RSZ guidance lk-1ba03ece, lk-99b7f10a, lk-de112538. No existing proposition covered Social Penal Code arts. 182-183, so the two new ones are the sanction side that art. 156 points to.

#### Open points

- The published art. 150 (both languages) itself cites "programmawet (I) van 27 december 2007" / "loi-programme (I) du 27 décembre 2007" for art. 138 (a year slip; the February 2007 erratum corrected art. 150 only as to "artikel 141" for "artikel 138", per lk-c1d6b229). Historical only: art. 150's fines were replaced by the Social Penal Code from 1 July 2011. Not recorded elsewhere.
- SPC art. 182 § 2 (posted self-employed): the multiplication sentence is in § 1 and names employees and drivers; whether the § 2 fine is multiplied per person is not stated. Noted as a limitation.
- Surcharge decimes (art. 102) not read; amounts in the new propositions are the base amounts.
- Programme Act consolidation is to 4 June 2024; the Social Penal Code copy is newer (to 10-09-2026), so amendments to chapter VIII after 4 June 2024 were not checked.

#### For Q-e694eb3e

Nothing new: the art. 154 cross-reference is a documentation-only discrepancy (no behaviour depends on it) and no legal conflict on a value Flie uses was found.

#### Checks

`npx prettier --write` on the 14 files; `python3 scripts/legal-review.py check > /dev/null` exit 0. Scratch extracts deleted. No personal data quoted; only Limosa articles (and SPC arts. 101, 103, 182, 183) quoted.

### Gaps follow-up (P1-026 to P1-030 check), 9 December 2026

#### New propositions (6)

- [Royal decree of 5 March 2026 declares the PC 124 agreement of 28 October 2025 on the 2026 rest days generally binding; regime A and B dates; binding from 1 January to 31 December 2026](../propositions/lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf.json) — `p-ca6ad86ad4b9023c526ab096`, `p-2ce1eef9587b705d2cb86c02`, `p-46f9a1f20e8aa686bf6380fc`, `p-0920d4583f58b258014450e4`, `p-abddc378476a2135ce324f22`, `p-035ec41ab0312403a353a835`, `p-1a719c7fa7b86700863a2363`, `p-dd4a6679fe7e0795e1d0a49a` (pc124-rest-days-cao-binding-2026-03-05); `p-b10d7b922e4e22a2a1200b1c`, `p-577d811dd337a771f8867700`, `p-0bdd4ed71d11f396d4bbc92d`, `p-6f9801d9ef90a1d85a94b6e4` (collective-agreements-act-1968, arts. 28, 31-33)
- [Royal decree 30 March 1967 art. 35: legal holiday length of manual workers (table, A x 5/R x Q/S, rounding, four-week cap)](../propositions/lk-2d8cc420-cf7a-487d-b880-c3fef7f466ef.json) — `p-2f19a68b6d080a1efd497222`, `p-23da641cab9149f5d3e9fb50` (context `p-9b5b3a3f2ffee5294af38ca8`, `p-a5987d035575725f53a15fb2`, `p-a3947e53321173d3d4dc5a2c`)
- [Royal decree 30 March 1967 arts. 37quinquies to 37decies (with arts. 22, 23 § 3, 33): manual workers' supplementary holiday pay 7.69%, form to RJV or special holiday fund, paid through the employer's holiday fund, deducted next year up to 50% of the art. 14 amount](../propositions/lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92.json) — `p-ce43c2d256dfac7a6f19a66a`, `p-2c566286af668f1d5dff945b`, `p-4180ee6ebb75fbd9c394d94d`, `p-e2cc7a0a071f3a419cbba012`, `p-5800bd7dc0bf984dfd2a36c4`, `p-e5672cab91f1014977e01cf8` (with `p-70a7ce9f545d6f1cfdfd9b95` art. 22, `p-2c9931ca088087dbd3792716` art. 23, `p-b5e541b622e6949e066ea435` art. 33)
- [Royal decree 30 March 1967 arts. 37undecies and 37duodecies: supplementary holiday length (art. 35 less art. 3 days; days counted as work days)](../propositions/lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54.json) — `p-f3f42e3e4a06e79e0f13e73f`, `p-713efade2b2108166422b111`
- [Royal decree of 11 February 2014 art. 17: RSZ's secure application through which employers consult their own workers' presence data, workers and self-employed their own, site actors those present](../propositions/lk-cea26ca9-4014-4808-8dcc-7624a5cd845b.json) — `p-6308b1783fcaa4e9c3dc3a29` (context `p-2e8ae3f48a88e0b23afd6aae`, `p-9fb7cf3eb66de4358913f285`; Welfare Act `p-d03fc06e3dd6188a0260f476`)
- [Welfare Act art. 31septies, third paragraph: the King sets the conditions for consultation of the presence-registration database by each category (own work, client for its site, public administration, site management, coordinator)](../propositions/lk-a93c4693-b249-4546-8700-a35d53b47d5e.json) — `p-fd58771d2eff8f8c5d5849a5`

All `review: null`, no `secondOpinions`. Regulatory IDs: REG-f8914123 (first four), REG-2c4bad74 and REG-5a30188b (last two).

#### Edited propositions (4, task 5)

Each got the Act of 3 July 1978 (`employment-contracts-act-1978`) as new evidence, one new condition naming the legal basis, and a limitation starting "Follow-up 2026-12-09:". Id, filename, `review: null` and `secondOpinions` unchanged.

- lk-ecca8dbe-f091-47f9-ab08-c772da9457b6 — late prior communication: art. 51, § 7, first paragraph (7 days normal wage for notice formalities of §§ 1, 2, 5) plus the § 2 same-day RVA communication; the "not identified" limitation is marked superseded.
- lk-a01e8745-ac82-4101-b703-db2c69ea38d9 — late monthly communication: art. 51, § 3quater and § 7, third paragraph (wage only for the period before the communication; King defines "normaal loon").
- lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0 — missing or premature monthly communication: art. 51, § 3quater and § 7, third paragraph.
- lk-10bfa891-38fc-45d1-8197-ad9b8544843e — both communications missing: art. 51, § 7, fourth paragraph.

#### Duplicates found (nothing new written)

- Task 1: the 2026 and 2027-2028 rest days are already covered: statutory days by lk-84e79a18 (royal decree of 19 December 2025, 2026) and lk-745b7aab (royal decree of 4 October 2026, 2027-2028); agreement days by lk-f6b5eca5, lk-05eeba3d, lk-5c39045c (2026, deposited copy) and lk-c3dc6a5e, lk-c19b412f, lk-29269499, lk-80c4b108 and others (2027-2028). The only gap was the binding decree of 5 March 2026, which had no proposition citing it as evidence; that is the new proposition above.
- Task 4: the King's power to raise the RSVZ debt threshold to EUR 5,000 (royal decree no. 38, art. 15/1, § 1) is already quoted and claimed in lk-f4abdc05-40aa-4d7a-81c8-d9e8b702e9b9 (evidence e2, quantity "may be raised to at most 5,000 euro"). No new proposition.

#### Open points

- 2027 agreement days (CAO of 2 July 2026) are still not shown to be generally binding; no binding royal decree is archived (as lk-c3dc6a5e already records).
- The 2026 agreement's regime-choice deadlines (1 and 15 December 2025) fall before the agreement's start and before the binding decree's publication; whether they bound non-affiliated employers needs a legal judgement (limitation in lk-b3476447). Documentation only, since Flie treats the regime as an administrator setting.
- Art. 22 (fund pays manual-worker holiday pay) and art. 4 (contributions flow RSZ to RJV to the special funds) of the 1967 decree had no proposition; art. 22 is now evidence in lk-714e98fc, art. 4 is still uncovered. The special holiday fund for PC 124 is not named in any archived law text read.
- Royal decree of 11 February 2014 art. 17 refers to art. 31bis, § 1, 1° to 6°; the current art. 31bis has eight categories. The mapping against the 2013 numbering was not verified. Art. 17 names no consultation route for the client (31septies, third paragraph, 2°).
- The King's definition of "normaal loon" for art. 51, § 7 (source of the EUR 3,500.99 capped wage) was not identified in the archive.
- Art. 31septies in the archived Welfare Act reads "Ministeraad" (typo in source); the quote keeps it.

#### For Q-e694eb3e (documentation only, not added there)

- Art. 51, § 7, fourth paragraph, of the Act of 3 July 1978 (law) gives seven days of normal wage and then a normal wage set by the King when both communications are missing; RVA leaflet E21 (guidance) gives 7 plus 7 days of normal wage and then a capped wage for the rest of the month. Flie does not compute these sanctions, so no behaviour changes; recorded in lk-10bfa891.
- E21's "from the working day before the sending" for a late monthly communication versus the Act's "the period before the communication" (§ 7, third paragraph): wording difference, no Flie behaviour; recorded in lk-a01e8745.

#### Validation

`npx prettier --write` run on the 10 files; `python3 scripts/legal-review.py check > /dev/null` exited 0 (9 December 2026). Scratch extracts deleted.

## Update of 10 December 2026: sources archived since 9 December

A triage of the 434 sources added or changed on `main` since the morning of 9 December found 153 of the 404 propositions of these batches affected, in six clusters: Checkinatwork (A), invoice withholding, chain liability and the removals regime (B), overtime and withholding tax (C), PC 124 agreements (D), holidays, temporary unemployment and labour law (E), and Limosa and posting (F). Research agents updated 141 propositions in place, each with a "Follow-up 2026-12-10:" limitation; propositions that carried a review record went back to `review: null`, because an edit invalidates it ([D-17105b00-3bfb-4133-9f07-1270a1caa43b](../../decisions-details.md#d-17105b00-3bfb-4133-9f07-1270a1caa43b)). Five Fable reviewers then read the 141 against the saved texts, fixed what was wrong and recorded the decision: 111 `RESEARCH_REVIEWED`, 30 left PROPOSED because of an open conflict without an owner decision, an open question for a human, no fitting register entry, or (`lk-e927961f`) a reading that covered only part of its quotes. No proposition was rejected.

Settled among others: agreement 123026 (2014) replaced the 2011 chapters on clothing, tools, board and lodging and medical selection from 1 July 2014; the 2014 travel and worker-categories agreements were made binding; the removals rules of the Act of 15 May 2024 have no start decree and apply from 1 January 2027 at the latest; the Act of 11 November 2013 removed trainees from Limosa; RSZ documents how IN and OUT reach it (guidance only); register row 20 and row 36 are not conflicts after all. New in [Q-e694eb3e](../../open-questions-details.md#q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d): conflict 53 on the time of a presence registration, and documentation-only rows 54 to 61. Still open: the RSVZ start decree, a legal basis for 1 April 2027, a PC 124 flexi-job decree, overtime performed in 2025 and paid in 2026, the source of EUR 3,500.99, and the right Act of 31 July 2023 (listed in [texts to download](../../texts-to-download.md)).

### Research report, cluster A

#### A. Checkinatwork / electronic presence registration — follow-up 10 December 2026

New texts read: `rsz-checkinatwork-rest-user-guide-1-4`, `rsz-checkinatwork-webservice-page`, `rsz-checkinatwork-employer-management-guide`, `rsz-checkinatwork-faq-2025-10-15`, `rsz-checkinatwork-procedures-v5` (all RSZ guidance, INSTRUCTION, not law); `federal-user-regulations-social-security-2026-09-23` (INSTRUCTION, applies only through art. 13 of the 2014 decree); `council-of-state-advice-79084-checkinatwork-2026-04-15`, `chamber-doc-56-1378-024-report-social-affairs-arts-116-129`, `chamber-doc-56-1378-001-programme-act-bill` (explanatory memorandum) (preparatory, not law). `rsz-checkinatwork-rest-openapi-1-4-1` has no indexed passages (MANUAL_REVIEW). It was read for context only and is not cited.

Every changed proposition has a "Follow-up 2026-12-10:" limitation line and `review: null`, because its earlier Opus review is now stale. `secondOpinions` are unchanged. `legal-review.py fill`, prettier and `check` were run, and `check` exits 0.

##### Per proposition
- lk-967f1df8-7ac8-4563-b2f0-690eba381d53 — RSZ guidance: IN/OUT from 1 April 2027. Added a condition on the IN/OUT message data and the webservice route from the REST guide (real time only, nothing more than 10 minutes late), and a preparatory timing claim (report 024 and the bill: 1 January 2027). The "technical documentation not archived" limitation was corrected. **Partly completed**: the legal basis for 1 April 2027 and the rules for Jan–Mar 2027 stay open.
- lk-4b84b0ee-711f-4b89-ab06-e85701bca69e — art. 9 interface. Added the REST presenceRegistration/v1 route: Chaman REST channel, access token, supplier certificate for sending and client certificate for reading, no RSZ certification, no release from liability. **Partly completed**: whether the old Checkinatwork gateway is replaced or kept until 31 March 2027 is not stated.
- lk-36a64107-8337-4258-b03c-b88e9eb77551 — art. 7, 1°–3° identifiers. Added the message fields and compared them with 1°–3°. An OUT uses the same keys as an IN. **Partly completed**: the guide has no L1-receipt field and no field for a self-employed person's own number, and it does not equate the Catena reference with the declaration-of-works number.
- lk-cea26ca9-4014-4808-8dcc-7624a5cd845b — art. 17 consultation. Added read-back through the webservice (own registrations plus the subcontracting chain, client certificate) and through CIaO Management (100 days, 30-day correction request). The read-back limitation is settled at guidance level. **Partly completed**: neither text names art. 17, and access for site management, the principal and the coordinator is not described.
- lk-56dbe30a-5d72-4170-8144-12602a9a96f3 — art. 13 user regulations. Added the regulations of 23 September 2026: one main access manager; Checkinatwork and Check In and Out at Work in annex 1 (CIaO apparently needs a substantial or high level digital key, a table reading to be checked); evidential value (art. 8); duty to check messages and correction procedure (art. 9). The limitation that the regulations were not read was removed. **Partly completed**: the citizens' regulations are not archived.
- lk-b06a29a0-359d-4faf-9976-0df1a477cfe5 — art. 14 contractor consultation. Added the guidance view: downward chain plus overflow registrations, and RSZ sees everything. **Partly completed**: art. 14 against the chain-limited access is not resolved, and whether the principal's access was restored is still unconfirmed.
- lk-d952d541-6347-4755-81a0-72dac444becd — art. 128 committee deliberation. Added context: RSZ sees all registrations; report 024 says the decree would go to the data-protection bodies; the Council of State notes the DPA advice had not yet arrived. **Partly completed**: no deliberation and no DPA advice are archived.
- lk-3c073326-274c-41a4-b7e3-217331ef2a2a — RD 16 Sept 2026. Added timing claims from Council of State advice 79.084/16 (the draft said "at the latest 1 January 2027"; the Council advised that the decree itself bring the Act's chapter into force, which art. 8 does) and from report 024 (the minister names 1 January 2027). The "advices not archived" limitation was corrected. **Partly completed**: the date conflict stays, and the DPA advice is not archived.
- lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1 — 1 April vs 1 January. Added preparatory timing: report 024 and the advice give only 1 January 2027. **Partly completed**: the legal basis for 1 April, the rules and sanctions for 1 January–31 March 2027 stay open.
- lk-3a60caae-c47c-45de-9958-a4f762dd081d — art. 10 anticipatory. Added the advice, report 024 and the bill memorandum, which all confirm the abolition with no transitional rule. **Partly completed**: the validity of advance registrations made before 1 January 2027 stays open (conflict 13).
- lk-179d1210-1833-41c0-93fc-18dbdd395a41 — art. 11 equivalence. Added the REST acknowledgement and validity rules (FAILED is not a refusal; nothing more than 10 minutes late) and the procedures v5 failure exemption. **Partly completed**: the law's 3° "at the latest" is unchanged.
- lk-a0e51658-3309-4c6d-b596-b84d52da1b3d — art. 2 device data are not proof. Added the 10-minute rule and procedures v5 (a forgotten registration cannot be put right; a forgotten smartphone risks a sanction). Corrected the "Programme Act not checked" limitation. **Completed**.
- lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc — RSZ timestamp. Added the guide's registrationDate: the sender states the time, RSZ returns it plus a status date, and anything more than 10 minutes late is not accepted. **Partly completed**: possible law/guidance conflict (see below).
- lk-cea528cd-24b3-4235-8518-a8dad3138083 — art. 4 at entry. Added guidance that the webservice acknowledges an OUT like an IN, procedures v5 for registrations that cannot be made, and the preparatory "each arrival and departure in real time". **Partly completed**: no legal text requires acknowledgement of a departure.
- lk-38d3de0b-d1fb-4004-ac00-42b3322d7405 — art. 8 derived data. Added the read-back of names and the GPS-derived address. **Partly completed**: the new texts list no amendments to the decree from 2022 to 2026. The triage expected them to close this; they do not.
- lk-6f1e8371-5963-4952-b2ac-4af78d8e8180 — who registers. Added FAQ 2025 on CAW (one registration per working day per declaration; the first CIaO IN is copied into CAW) and the bill memorandum's liability split (the employer is not responsible for a worker's forgetting or refusal if it met its duties; no smartphone duty). **Partly completed**: the liability split in law is in lk-a67d8e9b (other batch).
- lk-af846e3c-81c1-4ff1-96ce-6b2820d44329 — employee's duty. Added the bill memorandum (the worker registers personally; the employer no longer registers in his place) and procedures v5. **Partly completed**: the sanction in law is in lk-a67d8e9b.
- lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd — agency workers. Added that the Dimona check is still used (REST remark CAW_1) and the FAQ's cleaning-only rule (the user provides the means; the worker enters the agency's number). **Partly completed**: which enterprise number an agency worker uses in construction is not stated.
- lk-b34262d6-dd5d-434e-b92f-52bb2a26f8e6 — self-employed subcontractors. Added the bill memorandum: the contractor provides a badge to a self-employed person entering on its behalf. **Completed** (guidance and preparatory level).
- lk-d8cfcc55-d7ac-4a95-b2c1-8bc789a606d7 — employer ensures registration. Added the webservice page (no RSZ certification; a supplier does not relieve liability) and the bill memorandum. **Completed** (guidance and preparatory level).
- lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96 — art. 1 database. **Unchanged**: no new text lists amendments to the decree from 2022 to 2026 or concerns art. 1. The triage expectation does not hold.

Files changed (20): every id above except lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96. No REJECTED propositions were in this cluster.

##### New propositions
None. The technical content fitted the existing propositions.

##### Conflicts or surprises for Flie
- **Timestamp (law vs guidance, not in Q-e694eb3e):** the decree, arts. 7, 4° and 8, 6° (legislation), makes RSZ's receipt timestamp the registration time. RSZ's REST guide (guidance) has the sender state the time of the IN or OUT and accepts it up to 10 minutes late. Flie should never present its own or a queued time as official and should show RSZ's returned record.
- **10 minutes:** the webservice does not accept registrations more than 10 minutes late, so offline-queued IN/OUT older than that will be refused. The same guide also has remark CIAO_32 (received after the limit), which does not fully agree; the other batch noted this in lk-8d0d007c. Flie's offline replay must not be built as an official route.
- **Scope of the "new" RSZ texts:** the FAQ of 15 October 2025 and the CIaO Management guide are written for the cleaning regime (Programme Act of 26 December 2022). The REST guide 1.4 names neither construction nor any date, and its IN/OUT definitions include breaks, which construction guidance says are not registered. None of them should be read as construction rules for 2027.
- **Catena reference:** the user guide marks it required; the archived OpenAPI 1.4.1 (not indexed) says it is not required on creation but "highly recommended". The two RSZ technical texts disagree.
- **Conflict 21 nuance:** guidance access follows the subcontracting chain downwards and adds overflow registrations on the same declaration. This is broader than the portal notice's "own staff and own subcontractors". Not a new conflict, only extra detail.
- **Bill memorandum vs art. 9:** the memorandum says registration can no longer be made from another place, while art. 9 of the decree still has a condition for devices outside the workplace. Recorded, not resolved.
- **1 April 2027:** still no legal basis. Report 024 (minister) and Council of State advice 79.084/16 give only 1 January 2027. The 1 January–31 March 2027 period remains unaddressed.
- Related propositions in batch P1-021..025 that were not touched: lk-8d0d007c, lk-47f4364c, lk-a67d8e9b, lk-57eb9e5f, lk-3af77882 (they already cite some of the new texts).

### Research report, cluster B1

#### B1: invoice withholding, chain liability, removals regime (cluster B, propositions 1–27)

New sources used: `rsz-withholding-contractors-clients-notice` (RSZ notice, INSTRUCTION, undated, written after the Act of 15 May 2024), `rsz-withholding-billretainment-webservice-page` and `rsz-withholding-billretainment-test-scenarios-v2-1` (INSTRUCTION), `rsz-withholding-billretainment-rest-openapi-v2` (read, but it cannot be quoted: the YAML is not indexed), `dpa-advice-2024-05-programme-act-withholding` and `council-of-state-advice-74803-programme-act-2023` (SECONDARY), `social-security-act-1969-fr` (LEGISLATION) and `social-penal-code-act-2024-05-15-implementing-decrees-list` (SECONDARY, a Justel listing). Also used for comparison: `social-security-act-1969` art. 30bis § 1 and `royal-decree-38-1967` art. 15/1 § 6.

Every changed proposition has one "Follow-up 2026-12-10:" limitation. Its `review` is set to null, which removes the earlier RESEARCH_REVIEWED records; Fable must review them again. `secondOpinions` are unchanged. Validation: `legal-review.py fill`, then prettier, then `check` exits 0.

##### Propositions

- lk-f45d1b85-8dcf-4814-b437-3e7268af4f73, BillRetainment access and use restrictions. Added the access steps (portal registration, main access manager, Chaman, token), testing in simulation before production, the 200-identifier limit, payment preparation for the social part only, and RSZ's statement that it certifies no supplier and that a supplier does not take over the user's liability. **Completed.** The REST Documentation site (authentication details) is not archived.
- lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca, RSVZ withholding paid only to RSVZ (law). Added a guidance condition: the notice and the BillRetainment page send the whole social part, RSVZ included, to BE76 6790 0001 9295 with a structured communication. Corrected the stale "account not found" limitation. **Partly completed.** The RSVZ start (conflict 4) and the payee (conflict 24) stay open.
- lk-0dc2dc18-ff4f-498b-9075-3bdeb26aa755, RSVZ part paid to "Retenue Sociale Inhoudingen" (RSZ FAQ). Added the notice and the BillRetainment page as second and third guidance sources. **Partly completed.** No text says whose account it is; conflict 24 is unchanged.
- lk-7f247b86-362f-4f86-a85e-ba9ee726a18b, preparing and paying with a structured communication. Added three conditions: the communication is used for automatic processing; preparation works with or without a consultation reference; the certificate route. **Partly completed.** What the payer sends to the contractor stays unstated.
- lk-a306012f-a61e-44cb-8120-efdb5cc5503b, accounts and timing. Added the notice as evidence (BE76, and BE63 for tax; "onmiddellijk, op hetzelfde moment"). **Completed** as guidance. Conflicts 24 and 26 are unchanged.
- lk-33654d54-2488-4afc-979e-ba0b2b867810, when and how to consult. Added the notice's timing, what the three statuses mean, the monthly update (the Friday after the last Thursday) and the validity of each status. The limitation on future restricted consultation now cites art. 12 § 4 and the missing start decree. **Completed.**
- lk-5e5dea03-dea9-439e-bda4-7d7273b4def7, proof of consultation. **Unchanged.** The notice says nothing about keeping proof. The review record is kept.
- lk-1f4813a4-8299-4f50-bc48-7816f878108e, principal and contractor definitions. Added the notice and the statutory definitions of art. 30bis § 1 and § 10. The stale "not compared" limitation is replaced by the comparison: the substance matches, with small differences in wording. **Completed.**
- lk-222ce3e8-f84f-4828-a605-1d25d3ba313a, scope. Added the notice: art. 20 § 2 of KB no. 1, the 33 excluded activities, ready-mix concrete, and a new exception (declared "other works" carry no withholding). Corrected the stale "list not available" limitation. **Completed** as guidance. The exclusion list was not compared with the Act.
- lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, percentages. Added the notice's table and the combined results from the test scenarios. **Completed** as guidance. No legal basis for the 50% cap was found.
- lk-62e29324-da47-4caf-824c-dee7f27924b9, combined percentages (RSVZ page). The test scenarios fill the missing case with tax debts: RSZ+RSVZ+tax gives 15% fiscal and 35% social; RSVZ+tax gives 15% and 15%. Corrected the stale limitation. **Completed** as guidance.
- lk-9416e834-8d1c-4d22-897a-88eddb4c3862, 50% cap and neutralisation. The test scenarios show the RSVZ 15% neutralised when all three obligations apply. **Completed** as guidance. There is no legal text for it.
- lk-35e6632a-8382-4615-93ea-23d3f29f188b, data to send with an RSVZ transfer. Added a guidance condition: RSZ routes the RSVZ part through its own payment preparation, and nothing is said about the invoice copy. **Partly completed.** No text says RSZ's preparation fulfils art. 53bis/2. The RSVZ start stays open.
- lk-83e47a15-41ec-4d33-92b6-3e3ff30298a7, five-year retention in RSVZ's database. Added DPA advice (SECONDARY): it asked for the starting point of the five years. **Partly completed.** The starting point is still in no saved law text.
- lk-61c5a639-3a72-4ed2-9449-4723255d8915, RSVZ as controller. Added DPA background (SECONDARY): the advice asked that the controller be named expressly. **Completed.**
- lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, 15% RSVZ withholding (report to the King). Added the normative 15% from art. 15/1 § 6. Added a new quantity: unlike arts. 30bis and 30ter, the 15% is not capped at the debt (Council of State, SECONDARY; RSZ notice, INSTRUCTION; no limiting clause in art. 15/1). Added that the Council of State made no remark on entry into force. **Partly completed.** The RSVZ start stays open: the advice neither explains nor supports 30 October 2026.
- lk-849308a8-bcb7-4cf5-9b42-b6c20678e89f, art. 30bis § 5 surcharge. Added the French text, "une réduction jusqu'à 20 pourcent du montant originel de la majoration appliquée", which reduces the surcharge down to 20%. The law side of conflict 38 is the same in both languages. **Completed.**
- lk-c4ab9a63-bd18-429e-872e-edd801514b85, art. 30ter. Added the French § 5, with the same reduction ("majorations", sic). **Completed** for this point.
- lk-0dae53ba-b891-4acc-917a-91bb5adc9269, art. 30quinquies § 6 (removals). Added the French § 6 and Justel FR's annotation "En vigueur : 01-01-2027". Added the timing claim that no start decree exists. Corrected the stale limitation. **Completed.**
- lk-0f8a2b7a-15e8-45c7-aa25-03acbfd87071, guidance against law on the surcharge exemption. Added the French law text. Added the RSZ notice as a second guidance document that repeats "full or 50%". **Completed.** Conflict 38 stays documentation only.
- lk-04e71ef5-bd9e-4821-beb2-6138f1276481 (art. 193), lk-2d92d993-d419-43b2-9f92-53cc9d051e5f (art. 189 § 2), lk-a99add41-c04a-4106-b282-ef247833f08b (art. 182), lk-b376fa89-d726-4be2-8c0c-f0529ad3a5e0 (art. 192), lk-f2675dda-baf9-4612-a238-8fd0d2d118bc (art. 183) and lk-1003630e-be6b-4083-b403-bde12e3a647f (art. 12 § 4 / art. 202). Each gets a new timing claim from the Justel decree list: there is no decree for chapter 12 and none under the article's own delegation, so 1 January 2027 applies unless a later-published decree sets an earlier date. The "decree not read" limitations are corrected. 1003630e also gets a guidance condition: Check Inhoudingsplicht is still listed "Web, niet-beveiligd", so RSZ guidance does not yet reflect logged consultation. **Completed** for the start-date point. The contents of the delegated decrees (equivalent guarantees, technical rules, consultation conditions) stay undetermined.
- lk-e77c778a-4a46-495b-9a25-6b4567d86d1e (art. 203). **Unchanged.** It is REJECTED (it binds RSZ only), and the new list does not change that reason. It would take the same start-date update as the other chapter 12 rows.

Files changed (25): the propositions above except 5e5dea03 and e77c778a.

##### New propositions

None.

##### Conflicts or surprises for Flie

- Conflict 38: the French text confirms the law's reduction down to 20%. The newest RSZ document (the notice) still states the repealed "full or 50%" rule. Documentation only.
- Conflict 24: two more RSZ guidance documents send the RSVZ part to BE76 6790 0001 9295. No text names an account of RSVZ. Nothing new to add to the register.
- The RSZ notice cites the ready-mix concrete definition once as art. 1, a, "vierde lid" and once as "vijfde lid" of the royal decree of 4 March 1975. This is internal to the guidance and was not checked against the decree.
- The RSVZ 15% is not limited to the debt (unlike the RSZ 35%), and RSZ's certificate does not limit it. A Flie preview must not apply the certificate to the RSVZ part.
- RSZ warns that it certifies no software and that a supplier does not take over the user's liability. Flie must not imply RSZ approval of a BillRetainment integration.
- From 1 January 2027 at the latest, consultation needs a login and a justification (art. 12 § 4). RSZ's public application is still listed as unsecured.
- The test-scenario PDF names a contact person and an author. They were not copied. Enterprise numbers from the test data were left out of the quotes.

### Research report, cluster B2

#### B2 report: cluster B, propositions 28–53 (10 December 2026)

All 26 assigned propositions were edited. Each has `review` set to null, because all except lk-6890bb75 had a RESEARCH_REVIEWED record by Opus that the edits invalidate. None was REJECTED. Each also has one limitation starting "Follow-up 2026-12-10:". `secondOpinions` were left as they were. Version dates come from `fill`, which changed nothing because all quoted sources are undated.

All 26 files pass validation one by one. Validation used `legal-review.py`'s own `validate`, `Archive.text` and `Archive.dates`, run on these files only. The full `legal-review.py check` still exits 1 because of `lk-222ce3e8-…` ("unused evidence"). That file is B1's and I did not touch it. Prettier passes on all 26 files.

##### Per proposition

###### Art. 30quinquies, removals (chapter 12 of the Act of 15 May 2024)
Evidence added to each: the Justel list of the Act's implementing decrees (secondary listing, not law); the French Justel text of the 1969 Act (footnote "En vigueur : 01-01-2027"). lk-8955aeb9 also gets art. 204. The timing claim was rewritten. "Decree not read" is now "no start decree listed", so 1 January 2027 applies unless a decree is published before then.

- lk-97ef1089-7ae4-4f10-90ef-001d107603b8, art. 30quinquies § 8 (declaration of removals): new timing claim and evidence; limitation on the modalities decree updated. **Partly completed.** Open: whether a royal decree on the § 8 modalities and the start and end dates exists. It would be made under the 1969 Act, which has 287 implementing decrees on Justel, none archived.
- lk-8955aeb9-c1b4-40d3-befc-95f443ff1f51, art. 30quinquies (future), registration before start: added the art. 204 timing claim and evidence. **Partly completed.** Same open point.
- lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, § 4 (not a debtor): timing claim rewritten. **Partly completed.** Open: decrees made under art. 30quinquies.
- lk-219f41cb-f037-4619-a0e1-71faa4b464fc, §§ 9–11: timing claim rewritten. **Partly completed.** Same.
- lk-61327fd3-8758-4ff7-8109-343267a227fe, § 3 (cascading liability): timing claim rewritten. **Partly completed.** Same.
- lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38, § 5 (35% withholding): timing claim rewritten. **Partly completed.** Same.
- lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1, §§ 1–2: timing claim rewritten. **Partly completed.** Same.

###### Wage Protection Act, removals (arts. 149–174 of the Act of 15 May 2024)
Evidence added to each: art. 179, first paragraph; the Justel implementing-decree list; the Justel footnote "Inwerkingtreding : 01-07-2025" for the article in `wage-protection-act-1965`. Each also gets a new timing claim: in force from 1 July 2025, the statutory latest date, because no start decree is listed.

- lk-0509c83b-e62c-4e0d-b6e4-2a13753d98a1, art. 35/6/9: timing claim and evidence added. **Partly completed.** Open: decrees under the Wage Protection Act itself (35 on Justel, not archived as a list).
- lk-47955aa1-8f2f-41ad-8941-36955ab1ab04, art. 35/6/8 §§ 3–5: as above. **Partly completed.** Open: decrees on transfer, imputation and refund.
- lk-de295ba2-36d2-4202-ab97-a43c50bc7f52, art. 35/6/8 §§ 1–2: as above. **Partly completed.** Same open point.
- lk-668e97c0-3392-4ded-8b0e-18cb31295646, art. 35/15 § 7: as above. **Partly completed.** Open: decree on the procedure for asking to be removed from the database.
- lk-43826326-b270-4e54-a22a-4af35ab12520, art. 35/15 § 3: as above. **Partly completed.** Open: usage policy and decree on consultation conditions.
- lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba, art. 35/6/10: as above. **Partly completed.**
- lk-8827a7f8-3633-4d43-bf57-c4f7810137f6, art. 35/14: as above. **Partly completed.**
- lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef, art. 35/6/7: as above. **Completed** (no delegation open in the claim).
- lk-b72da3c7-1787-403e-8da5-2afb7f553793, art. 35/6/6: as above. **Completed.**
- lk-c8b88cce-5ca0-47d3-af0c-f76aff41e51b, art. 35/15 § 6: as above. **Partly completed.**
- lk-e22b8b97-01bc-4805-9ee9-706540ab60cd, art. 35/8: as above. The timing claim says art. 158 *replaces* art. 35/8, as the Act states. **Completed.**
- lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd, art. 35/6/12: as above. **Completed.**

###### Chapter 11, sections 2–4 (arts. 145–148)
- lk-10096441-f577-4486-884b-4d409f9979d0, definitions and scope (arts. 145–146): cites the royal decree of 7 January 2025, art. 1. That decree was already archived (`royal-decree-2025-01-07`) but never cited. Also cites art. 179, third paragraph, and the Justel list. New timing claim: in force 1 January 2025. **Completed.**
- lk-e664fe26-1f00-492b-8355-15b65f8a2cb6, art. 147 (ban on subcontracting the whole contract): same evidence; timing claim for art. 147 and art. 178 (1 January 2025). **Completed.**

###### Social Penal Code
- lk-6890bb75-0889-4020-958f-b45d3035f6e9, arts. 110/1 and 115/1:
  - Now cites the Act of 19 December 2025, arts. 3, 4 and 6, published 30 December 2025, in force 1 February 2026. Cites the Official Gazette text of the Act of 16 March 2026, arts. 21, 31, 33 and 64, and arts. 38 and 119 of the Acts introducing Books I and II of the Criminal Code. The 1 September 2026 date is now legislation, not only a Justel footnote.
  - Added a condition from memorandum 56K1094/001, labelled not law: the floors apply to an infringement with an aggravating factor, and only to infringements committed after entry into force.
  - Added level 4 amounts for 1 February to 31 August 2026 from art. 101 as replaced by art. 45 of the 2024 Act: EUR 600–7,000 criminal and EUR 300–3,500 administrative, so the floors are EUR 3,500 and 1,750 (my arithmetic). Added the surcharge quantity.
  - **Correction:** the limitation said those amounts were not in the archive. They are, in the already archived 2024 Act. The "opzettelijk" timing claim no longer says the exception paragraph is unchanged; it now says this is unsettled.
  - **Partly completed.** Open: whether arts. 31 and 33 also changed the exception paragraph (they do not say "telkens"); whether mitigating circumstances can go below the floor; how the 1 September 2026 change applies to earlier offences.
- lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0, art. 108 (repeat offence):
  - Added a condition from Gazette art. 28 and the new Criminal Code art. 60 "Herhaling": the general repeat rule is excluded, "Hoofdstuk V. van Boek 1" until 31 August 2026 and then "Artikel 60".
  - Added quantities: only the criminal fine can be doubled; fine maxima per level in both periods; surcharges. Added timing claims.
  - **Correction:** the 9 December follow-up said the pre-September 2026 amounts were not in the archive; they are. **Partly completed.** Open: repeat offences that straddle 1 September 2026.
- lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, art. 163: added level 3 amounts (EUR 200–2,000 and 100–1,000, then 1,600–16,000 and 800–8,000), surcharges and the change date. **Partly completed.** Open: the transition on 1 September 2026; art. 41 of the 2026 Act (concurrence with art. 177 raises it to level 4) is noted but not analysed.
- lk-c8bd5893-1177-4075-94ac-944be24cb219, art. 166/1 (eco-cheques): added level 2 amounts (EUR 50–500 and 25–250, then 400–4,000 and 200–2,000), surcharges and the change date. **Partly completed.** Open: the transition.
- lk-ba48a37d-152b-41f7-8455-d6961b84bf49, art. 164: added level 3 amounts, surcharges and the change date. Added a condition citing the royal decree of 27 September 1966 (pay statement) and the royal decree of 18 January 1984 (statement of hours), with pointers to lk-cfd33865 and lk-3ec0cb20, which read them in full. **Partly completed.** Open: the transition.

##### New propositions
None. Every distinct claim from the new texts is either added to the assigned files or already covered: lk-9635572e (floors and memorandum), lk-1adcd478 (surcharge factors and Book I art. 2), lk-cfd33865 and lk-3ec0cb20 (pay-statement and hours decrees).

##### Conflicts or surprises for Flie
- **The implementing-decree list settles less than the triage assumed.** It is a Justel *secondary* listing of decrees made under the Act of 15 May 2024. It proves there are no *start* decrees, so 1 July 2025 applies to arts. 149–174 and 1 January 2027 to chapter 12 (nothing listed as of December 2026). It does not prove there are no *modalities* decrees under art. 30quinquies of the 1969 Act or arts. 35/x of the Wage Protection Act. Those would be listed under those Acts (287 and 35 implementing decrees on Justel, not archived). These points stay open; nothing was written as "no decree exists".
- **The royal decree of 7 January 2025 was published on 13 January 2025 but sets 1 January 2025.** That is the statutory latest date, so in effect nothing changes. It was archived since 4 December 2026 but no proposition cited it.
- **The level 1–4 amounts before 1 September 2026 were wrongly called "not in the archive"** in lk-6890bb75 and lk-3fdbe3de. They are in art. 45 of the 2024 Act, which the Act of 16 March 2026 replaces directly. Both propositions are corrected.
- **No law-versus-guidance conflict in this half.** Q-e694eb3e row 45 (shifted Justel footnotes for arts. 40–44 and 7 of the 2026 Act) does not affect arts. 2, 21, 28, 31 and 33, which art. 64 lists.

##### Files changed (26)
docs/legal-knowledge/propositions/:
lk-97ef1089-7ae4-4f10-90ef-001d107603b8.json, lk-8955aeb9-c1b4-40d3-befc-95f443ff1f51.json, lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4.json, lk-219f41cb-f037-4619-a0e1-71faa4b464fc.json, lk-61327fd3-8758-4ff7-8109-343267a227fe.json, lk-796e26dc-ad63-4c51-9d4f-ec46791d4a38.json, lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1.json, lk-0509c83b-e62c-4e0d-b6e4-2a13753d98a1.json, lk-47955aa1-8f2f-41ad-8941-36955ab1ab04.json, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52.json, lk-668e97c0-3392-4ded-8b0e-18cb31295646.json, lk-43826326-b270-4e54-a22a-4af35ab12520.json, lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba.json, lk-8827a7f8-3633-4d43-bf57-c4f7810137f6.json, lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef.json, lk-b72da3c7-1787-403e-8da5-2afb7f553793.json, lk-c8b88cce-5ca0-47d3-af0c-f76aff41e51b.json, lk-e22b8b97-01bc-4805-9ee9-706540ab60cd.json, lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd.json, lk-10096441-f577-4486-884b-4d409f9979d0.json, lk-e664fe26-1f00-492b-8355-15b65f8a2cb6.json, lk-6890bb75-0889-4020-958f-b45d3035f6e9.json, lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0.json, lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63.json, lk-c8bd5893-1177-4075-94ac-944be24cb219.json, lk-ba48a37d-152b-41f7-8455-d6961b84bf49.json

### Research report, cluster C

#### Cluster C: overtime and payroll withholding tax. Follow-up of 10 December 2026

10 propositions assigned. 10 changed, 0 new. Each changed file has one limitation that starts with "Follow-up 2026-12-10:". `secondOpinions` were left as they were. `legal-review.py fill` ran (nothing to fill), prettier ran, and `legal-review.py check` exits 0 (the full run, after another session fixed lk-222ce3e8).

Three of the propositions had a RESEARCH_REVIEWED record from Opus dated 2026-12-10: dce3d43b, afe1853b and d4b2a9d3. Following the coordinator's rule, their `review` is now null and they need a new review.

##### Files changed (full ids)

- docs/legal-knowledge/propositions/lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7.json
- docs/legal-knowledge/propositions/lk-e927961f-d556-4427-b16d-c83243629466.json
- docs/legal-knowledge/propositions/lk-dce3d43b-2196-4423-9978-b7db8309f0fb.json (review cleared)
- docs/legal-knowledge/propositions/lk-afe1853b-9049-4d80-aa73-173dbe78ea04.json (review cleared)
- docs/legal-knowledge/propositions/lk-ed008875-fa7a-4d00-ab7d-b2b846128301.json
- docs/legal-knowledge/propositions/lk-67e57e24-e6b0-4201-96ab-9138c068796e.json
- docs/legal-knowledge/propositions/lk-7801bf03-6473-42f5-a903-064dd8a2c1dd.json
- docs/legal-knowledge/propositions/lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29.json (review cleared)
- docs/legal-knowledge/propositions/lk-61d6d575-5b25-4439-83be-042bcd66f683.json
- docs/legal-knowledge/propositions/lk-e817091c-7afe-4f7b-af6d-6b1fa089c1df.json

##### Per proposition

- **lk-d90aedcc**: art. 275^1, overtime from 2026.
  - Added: the Acts of 2019 and 2021 behind the temporary paragraph; the royal decree of 3 June 2007 that sets the 32.19% and 41.25% rates from 1 April 2007; the different keys of the annex IIIbis versions (2024: overtime performed from 1 June 2024; 2026: pay from 1 January 2026); the correction-factor return of the royal decree of 20 November 2026; the income-2025 fiche notice (guidance).
  - Fixed the limitation that said the Acts of 2019, 2021 and 2023 were not archived.
  - **Partly completed.** Still open: overtime performed in 2025 and paid in 2026, and field 2.176. The Act of 31 July 2023 is still not archived (see the surprises below).
- **lk-e927961f**: report to the King, 180 and 280 hours.
  - Corrected: the Act of 16 November 2015 (arts. 33, 34 and 37) is archived in `flexi-job-act-2015-11-16`. The legislation settles when the construction ceiling started: the Programme Act of 26 December 2013 introduced it from 1 April 2014 (from the FisconetPlus history; the Act itself is not archived), and art. 34 of the 2015 Act re-enacted it from 1 December 2015. The FOD page and circular 2026/C/40 are both consistent with this.
  - Added the 2019 and 2021 Acts and the royal decree of 3 June 2007.
  - **Partly completed.** Still open: overtime performed in 2025 and paid in 2026.
- **lk-dce3d43b**: Programme Act of 18 July 2025, legal chain.
  - Added the 2019 and 2021 legislative steps; the erratum (it only fixes the typography of the article number in art. 66); the royal decree of 17 May 2025 (no. 71, student work: 475 hours become 650); its ratification by the Act of 11 December 2025.
  - Corrected the "not verified" limitation.
  - **Partly completed.** Still open: the 2023 Act, and overtime performed in 2025 and paid in 2026.
- **lk-afe1853b**: art. 154bis.
  - Added the origin of the 66.81% and 57.75% rates (royal decree of 3 June 2007, art. 1); art. 7 of the royal decree of 22 May 2017 (reference update only); the 2019 and 2021 Acts; the income-2025 fiche notice (guidance: hours count in the year they were performed, whenever paid).
  - Corrected "royal decree of 17 May 2025 not archived".
  - **Partly completed.** Still open: overtime performed in 2025 and paid in 2026. The guidance now points to the income-2025 fiche, but no law says so.
- **lk-ed008875**: royal decree of 20 December 2024.
  - The ratifying Act of 11 December 2025 and the royal decree of 17 May 2025 are now cited. The Act ratifies the annex III decree of 12 December 2024 and the decree of 17 May 2025. The "20 December 2024" decree it lists is the one on investment lists, not this one.
  - Art. 275^9/1 (30%) is cited; the stale limitations are fixed.
  - **Completed.** Whether this decree needed ratification was not examined.
- **lk-67e57e24**: Belcotax field 2.176.
  - The income-2025 fiche notice explains the construction line for income 2025: it matches the art. 154bis ceiling for income 2025. Because it counts hours in the year they were performed, it weakens the reading that field 2.176 on the income-2026 fiche is for 2025 hours.
  - **Partly completed.** Still open: field 2.176 for income 2026. The KB/WIB 92 fiche model for 2026 is not archived.
- **lk-7801bf03**: codes 51/52 and 82/83.
  - Title now marked historical (repealed for pay from 1 January 2026).
  - Added the historical annex IIIbis: the 2024 version is keyed to overtime performed from 1 June 2024, the 2026 version to remuneration paid from 1 January 2026. For 2025 overtime paid in 2026, both application clauses could be read to apply, and the 2026 version has no code for hours 131 to 180.
  - **Partly completed.** The open point is sharper but not settled.
- **lk-d4b2a9d3**: circular 2026/C/40.
  - Added the employer-side text before 2026 (historical art. 275^1, version from 1 July 2025). It reads "voor wie de overheid oplegt" (not "rechtstreeks of onrechtstreeks"), has no agency-worker wording in the 280-hour dash, requires the works during "alle overuren", and lets the King set the details. So the circular's points on subcontractors and agency workers were guidance before the 2026 statute adopted them.
  - **Completed.**
- **lk-61d6d575**: natural-disaster exemption and shift-work-bis.
  - Art. 275^9/1 is now archived and cited. It sets the 30%; a cap per employer and per disaster of 25% of the damage costs in the region's certificate, minus aid and compensation; a 40-month work period; a form due by the 30th month; application from 1 August 2021.
  - Art. 30 of the archived Act of 31 July 2023 (numac 2023044178) changed the cap to use the region's certificate.
  - The royal decree of 20 November 2026 (art. 275^0/2 correction factor) is noted as a separate mechanism.
  - **Completed.**
- **lk-e817091c**: annex IIIter VIII/1.
  - The consolidated annex IIIter (income 2026 and historical) is cited. Point VIII/1 is unchanged and applies from 1 August 2021.
  - **Completed.**

##### New propositions

None. Every new finding fitted an existing proposition. lk-6132bfd7 (not ours) already holds the full history of art. 95/1.

##### Conflicts and surprises for Flie

- **Register row 20 (Q-e694eb3e) looks out of date.** It reads "Law: art. 275^1 gives 24.75%; guidance: 32.19%/41.25%". Art. 275^1 sets 24.75% but lets the King raise it up to 32.19% and 41.25% (fourth paragraph). Art. 95/1 KB/WIB 92 does exactly that, and it is a legal instrument: the royal decree of 3 June 2007, art. 2, for pay from 1 April 2007 (art. 3), ratified by the Act of 24 July 2008 according to the Justel title note. The FisconetPlus version for income 2026 still contains it. So the FOD page's rates match the law and there is no conflict. I did not edit the register.
- **The archived "Act of 31 July 2023" is the wrong Act.** `various-fiscal-provisions-act-2023-07-31` (numac 2023044178, Gazette 23 August 2023) does not amend art. 154bis or 275^1. It amends net overtime and art. 275^9/1. FisconetPlus names the amending Act as numac 2023044881 (Gazette 5 September 2023, arts. 6 to 8), which is still not archived. The source row in legal-sources.md says "matched by title, not confirmed"; it should be corrected and the right Act archived.
- **Overtime performed in 2025 and paid in 2026, and Belcotax field 2.176 (conflict 14):** still open.
  - Employee side, guidance only: the income-2025 fiche notice counts hours in the year they were performed, whenever paid.
  - Employer side, legislation: annex IIIbis in the 2026 version applies to all pay from 1 January 2026 and no longer has codes 51, 52, 58 or 59. No text names a code or ceiling for hours 131 to 180 performed in 2025.
- **Typo in FisconetPlus:** the header of the 2026 annex IIIter says "punt XXII" where the royal decree of 22 July 2026 changes point XII. Documentation only.

Scratch files were deleted.

### Research report, cluster D

#### Cluster D: PC 124 (and neighbouring) collective agreements. Follow-up of 10 December 2026

25 propositions: 22 edited, 3 unchanged, 0 new. Every edited file has `review: null`, because each one carried a RESEARCH_REVIEWED record that the edit made stale. Each also has exactly one limitation that starts with "Follow-up 2026-12-10:". `secondOpinions` were left as they were. `legal-review.py fill`, prettier and `legal-review.py check` were run; check exits 0.

##### Per proposition

| Proposition | Title | What changed | Status |
|---|---|---|---|
| lk-0bf95f62-8143-420e-9109-e76652bd6e80 | PC 124 board and lodging when daily return home is impossible | Arts. 4, 5 and 8 of 123026 quoted from the binding royal decree of 10 April 2015 (Gazette 29 April 2015). Added a timing entry (2011 chapter XVI until 30 June 2014, 2014 text from 1 July 2014, art. 32 of the 1968 Act). Corrected the stale "not archived" lines and the guidance sheet's wrong decree dates (21 April / 8 May 2015). | Completed |
| lk-a82a0bfb-4ea3-432e-b293-e200488e98bd | Board and lodging allowance amounts and indexation | Added the 2014 base amounts EUR 12.47 / 26.11, starting index 100.355 and the 0.02 / 0.05 steps from the Gazette. The 2011 amounts and index are now marked "until 30 June 2014". Added a timing entry. | Partly completed: amounts indexed after 2014 were not computed (October 2026 figures are guidance only) |
| lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e | Rain and cold protective clothing | Art. 2 of 123026 (Gazette) and a timing entry. Chapter XI was replaced from 1 July 2014, with the same rule. | Completed |
| lk-38f2bf6f-693c-4449-8968-15c819e9a432 | Tool wear allowance and tools from shell-construction firms | Art. 3 of 123026 (Gazette) and a timing entry. Chapter XIV (art. 29) was replaced, with the same amounts for the trades named. | Completed |
| lk-45a78abf-ab69-40f4-be77-e9fc063eab9c | Tachograph driver card cost | Art. 7 of 123026 (Gazette) and a timing entry. Chapter XVII (art. 34) was replaced, with the same rule. Notes the 2019 chapter Vbis (code 95 training costs, agreement 155211). | Completed |
| lk-23236fa4-f425-4b38-80bf-a78114252b06 | Commuting cost contribution and mobility allowance | Travel agreement 123377: binding royal decree of 10 April 2015 (Gazette 6 May 2015), art. 11 and art. 2 quoted. Added a timing entry. "No binding royal decree archived" corrected. | Completed (history; the 2019 agreement is the current rule) |
| lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260 | Actual kilometres and 10 km exemption | **Claim corrected:** from 1 July 2014 the reimbursement is due from the first kilometre (art. 4); only the mobility allowance keeps the 10 km minimum (art. 5). The exemption is now marked "until 30 June 2014". The Mappy limitation is settled: Google Maps from 1 February 2016 (agreement 132620, deposited text). | Completed |
| lk-8b66ad3e-e77a-4eea-9afc-831601c0d947 | Reimbursement scales A and B | Art. 4 of 123377 (Gazette). The flat EUR 0.25 rate is marked "until 30 June 2014". Added the 2016 scales (132620). | Completed |
| lk-94d596fb-056f-43bc-9cf3-7ff96b214452 | Quarterly kilometre detail | **Timing corrected:** quarterly until June 2014, then monthly from July 2014 (art. 9 of 123377, Gazette). | Completed |
| lk-aeab4141-11d3-4367-9a17-29192da1327c | 2011/2012 scales A and B | Dated the replacement: 2014 scales from 1 July 2014 (Gazette), 2016 scales from 1 February 2016. | Completed (history; table rows not compared) |
| lk-fe18a541-36b3-48e0-8188-5f2ab590fd72 | Mobility allowance rates 2011-2012 | Art. 5 of 123377 (Gazette): the 2012 rates (0.0870; 0.0516 to 0.0723; driver 0.1316) continue unchanged from 1 July 2014. | Completed |
| lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0 | Foreman premium | The binding decree of 155214 (royal decree of 6 March 2020, Gazette 13 May 2020, in force 1 September 2019) is quoted. It amends only art. 5 (category I A), not art. 13. The "still open" point is closed. | Completed |
| lk-d8834d9f-1065-4251-bc28-88b037e5f2a0 | Category IV for machines of 50 hp or more | Same as 27d24a82; art. 9 is unchanged. | Completed (the machine-list limitation stays) |
| lk-e6c17041-c675-454d-a202-c4d5122f36b8 | Category II A | Same as above; art. 7 is unchanged. Notes the routes into II A through training (2019/2020) and asbestos certification (2022). | Completed (later function-classification reform not checked) |
| lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88 | Dredging and ready-mix supplementary agreements | Identified dredging agreement 116029 (royal decree of 21 February 2014, Gazette 5 August 2014; in force 1 August 2013) and ready-mix agreement 80435 (royal decree of 18 May 2008), its 2009 amendment 96323 (royal decree of 13 June 2010) and its 2026 amendment 199091 (deposited text, meal allowance EUR 6.00 from 1 April 2026 and EUR 6.50 from 1 April 2027; no binding decree). | Partly completed: matching them to art. 3's "aanvullende overeenkomsten" is this reader's identification; the contents of these agreements are not yet propositions |
| lk-2e855129-66b8-459f-a097-dd8b58d67281 | Agency work for workload increase: union consent | National agreement 108, arts. 10 § 1 and 11 §§ 3-4 quoted: consent plus notice to the official within 3 working days; PC 124 users are exempt from that notice when the agency is notified to RSZ; the Fund informs the Provincial Construction Platform. | Completed (whether 108 was made generally binding by royal decree was not checked) |
| lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5 | Agency work only in three cases | NAR 108, art. 7 § 4 (no agency replacement of an ended contract in PC 124) and art. 11. Corrected "Temporary Work Act not archived": it is archived as temporary-work-act-1987. | Partly completed: art. 23 of the Temporary Work Act against the three-case limit stays open (lk-c6511ff1; Q-e694eb3e note) |
| lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d | Inflow: prior information and consultation | NAR 108, arts. 22, 25 and 26 quoted. The commentary says this is consultation, not consent. | Completed |
| lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e | No one-day contracts; 6-month cap | NAR 108, art. 11 §§ 1-2 sets both limits. | Completed |
| lk-d9eacadf-df53-4e65-b61e-03662c16d2c8 | Replacing an unfit permanent worker | NAR 108, art. 2 § 2 1°, art. 7 § 4 and the commentary to art. 24: nationally no procedure applies; the PC 124 rule is stricter. | Completed |
| lk-6c692831-196c-4578-9d02-624ca5cb7e9e | Flexi-job data deadline / sector exclusions | Act (NL and new FR text), art. 2 §§ 2 and 5: unanimous joint-committee request, a CBA, a royal decree deliberated in the Council of Ministers, and the request to RSZ by 30 September for 1 January. Bill 56K1526/001 (SECONDARY, not law): the delegate says the date is not strictly preclusive. Added the PC 124 inference. | Partly completed: no royal decree takes in the PC 124 exclusion; conflict 9 is narrowed, not settled |
| lk-cf1274b7-36a8-4c90-8ac5-a40d20ba5d4a | PSC 149.01 transport agreement 174155 | The texts of 174155 and of its successor 199103 (2026) are now archived and cited for their validity clauses: 174155 replaced 142852 (2017); 199103 replaces 183588 (2023, not archived). | Partly completed: binding decrees of 174155 and 199103 are not archived; 199103's content is not yet a proposition |
| lk-aca396ce-45e2-4e06-8d12-16ab43cf9217 | Travel between sites as working time | No change. The travel binding decree does not answer the open point, which concerns a royal decree under art. 19 of the Labour Act. The 2014 travel agreement has no rule on travel between sites. | Unchanged |
| lk-c57b1226-2002-431e-b058-16c0da28ef1b | 10% agency day-performance cap | No change. NAR 108 has no such cap; the only support for "not replaced" is a source-register note, with no quotable text. | Unchanged |
| lk-a4b22e9a-3809-4d73-8ef9-d658e546e175 | User and agency conditions | No change. The PC 322 agreement 60752 is a scan with no text layer (MANUAL_REVIEW), so it cannot be quoted; NAR 108 does not address these conditions. | Unchanged |

##### New propositions

None. These gaps remain without a proposition:
- art. 7bis (code 95 driver training costs, agreement 155211);
- the contents of the dredging (116029) and ready-mix (80435/96323/199091) agreements;
- the rules of the PSC 149.01 transport agreement 199103;
- the NAR 108 inflow limits (art. 26 § 1).

##### Conflicts and surprises for Flie

- **FPS Employment posting sheet (guidance):** it gives the 123026 binding decree as 21 April 2015, Gazette 8 May 2015. The Gazette shows 10 April 2015, Gazette 29 April 2015. This is a guidance error, not a legal conflict; lk-d942da52 (not ours) already notes it.
- **PC 124 travel, 10 km rule:** from 1 July 2014 the travel-cost reimbursement is due from the first kilometre. The 10 km exemption recorded in lk-238ccbaf applied only until 30 June 2014; only the mobility allowance keeps the 10 km minimum. Flie's mileage logic must not apply the old exemption.
- **Flexi-jobs, PC 124 (conflict 9):**
  - The Act requires a unanimous joint-committee request to RSZ by 30 September. The agreement of 15 October 2026 came after that date, so 1 January 2028 is the normal earliest date. A late request might still be processed: according to the delegate (parliamentary document, not law) the date is not strictly preclusive.
  - The agreement itself lapses on 30 June 2027.
  - This narrows conflict 9 and is not a new law-versus-guidance conflict. Q-e694eb3e was not edited.
- **Ready-mix 80435:** the binding decree dates the agreement 26 June 2006; the deposited text and the 2026 amendment say 22 June 2006. This is documentation only.
- **PSC 149.01:** the triage called 199103 the direct successor of 174155. In fact 199103 replaces 183588 (2023), which is not archived.
- **Temporary Work Act:** the triage said it is "still not archived", but it is archived (`temporary-work-act-1987`).

No new law-versus-guidance conflict was found beyond those already in Q-e694eb3e.

##### Files changed (22)

docs/legal-knowledge/propositions/:
- lk-0bf95f62-8143-420e-9109-e76652bd6e80.json
- lk-a82a0bfb-4ea3-432e-b293-e200488e98bd.json
- lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e.json
- lk-38f2bf6f-693c-4449-8968-15c819e9a432.json
- lk-45a78abf-ab69-40f4-be77-e9fc063eab9c.json
- lk-23236fa4-f425-4b38-80bf-a78114252b06.json
- lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260.json
- lk-8b66ad3e-e77a-4eea-9afc-831601c0d947.json
- lk-94d596fb-056f-43bc-9cf3-7ff96b214452.json
- lk-aeab4141-11d3-4367-9a17-29192da1327c.json
- lk-fe18a541-36b3-48e0-8188-5f2ab590fd72.json
- lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0.json
- lk-d8834d9f-1065-4251-bc28-88b037e5f2a0.json
- lk-e6c17041-c675-454d-a202-c4d5122f36b8.json
- lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88.json
- lk-2e855129-66b8-459f-a097-dd8b58d67281.json
- lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5.json
- lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d.json
- lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e.json
- lk-d9eacadf-df53-4e65-b61e-03662c16d2c8.json
- lk-6c692831-196c-4578-9d02-624ca5cb7e9e.json
- lk-cf1274b7-36a8-4c90-8ac5-a40d20ba5d4a.json

### Research report, cluster E

#### E. Annual holidays, temporary unemployment (RVA), part-time and other labour law: follow-up of 10 December 2026

Scope: the 28 propositions of cluster E in `upd/triage.md`. I edited 23 of them in place and left 5 unchanged. I created no new proposition. Every edited file has `review: null`, because the change invalidates the earlier Fable or Opus decision. Each edited file has one limitation that starts "Follow-up 2026-12-10:". `secondOpinions` are untouched. Prettier was run on all 23 files and every one validates (checked file by file with `validate()` from `scripts/legal-review.py`). The full `python3 scripts/legal-review.py check` still exits 1, on files from other clusters with a stale review record (`lk-dce3d43b`, then `lk-afe1853b`); none of those files is mine.

##### Per proposition

| Proposition | Title (short) | What changed | Status |
|---|---|---|---|
| lk-75efdd4b | Holiday laws art. 18, § 3: RVA 10% | Act of 11 Feb 2026 cited: art. 2 replaces 6% by 10%; art. 3 gives effect from holiday year 2026 (service-year 2025 data); Gazette 26 Feb 2026 | Completed |
| lk-94810186 | Holiday laws art. 65, § 2: construction fund and 10.27% | Decree-law 1944 art. 3 (French) cited: 10.27% sits within 16.27%, and § 2 c) sets 6% for the art. 65, § 2 construction case. Corrects the earlier "art. 3, para. 4" to § 1 (wording of the Act of 5 Nov 2023, from 1 Apr 2015) | Partly completed (the royal decree that uses the power was not read; Dutch text not obtained) |
| lk-7bb932a2 | Holiday laws art. 47: Act of 26 Jan 1951 | New exception: royal decree no. 5 art. 28, 1° repeals the 1951 Act; the royal decree of 8 Aug 1980 brings it into force on 1 Jan 1981 (art. 28), keeps the 1951 documents under its own rules (art. 26) and repeals the 1952 decree (art. 27). The 1951 Gazette image has no extractable text | Completed (other transitional royal decrees were not checked) |
| lk-4490edba | Royal decree 1967 art. 71: produce holiday documents | Conditions added from royal decree no. 5 art. 4 and the 1980 decree arts. 14, 3°, 16, § 1, 3° and 5° f, and 25: individual account holiday entries; kept 5 years | Completed (the holiday-fund documents of construction blue-collar workers stay unchecked) |
| lk-3d5b81a2 | Royal decree 1967 art. 46, § 1: departure holiday pay 15.34% | 1981 Act art. 23bis cited: 7.67% single + 7.67% double; single departure pay counts as wages when paid | Completed (details in lk-b1ae1a11, outside our batches, not edited) |
| lk-1673d337 | Royal decree 1967 art. 46, § 2: departure holiday certificate | 1981 Act art. 23bis, § 3 cited: both the paying and the new employer declare single departure pay, which the certificate supports | Completed |
| lk-ab73aeef | RSZ DmfA 2026/4 codes (guidance) | Sector agreement 157426 of 9 Jan 2020 read and cited: 6 + 6 rest days in 2021–2022, Constructiv allowance; dates limitation corrected | Completed (historical agreement) |
| lk-392afdcd | Royal decree 1967 art. 68: days not counted as holiday | 2020 agreement (work forbidden, contract suspended) and the Gazette text of the 18 May 2022 decree (decree no. 213 days fixed by royal decree) added | Partly completed: whether agreement rest days may be counted as holiday stays open |
| lk-c099f570 | E29/T79: when ASR scenario 2 | E14 (guidance, 21 Oct 2025) cited: Q, S, the construction example Q = S = 40, and the wage at 100% without overtime | Completed (guidance only) |
| lk-1e9523d1 | E29: bad-weather formalities | E53 (guidance, 20 Sep 2024) cited: electronic channel, portal or batch, agency, confirmation with ticket number, registered-letter cases | Completed |
| lk-cfa2967a | E21: exceptions (post or fax) | E53 compared: same three cases but registered letter only, no fax | Partly completed: fax in current practice still unconfirmed (decree and E21 name it, E53 does not) |
| lk-c7485b53 | Royal decree 14 Nov 2011 art. 3: letter or fax | E53 shows the registered-letter fallback still applies in practice | Partly completed: fax not shown by E53; decree consolidated only to 2016 |
| lk-94307ac6 | E21: cancel a wrong first-day notice | E53 "annuleren of wijzigen" cited; re-saved E21 identical | Completed (no new deadline) |
| lk-20aa9b7a | E29: cancel a wrong bad-weather notice | E53 on cancelling, changing and regularising cited | Completed |
| lk-10bfa891 | E21: both notices missing | Quantity added: royal decree of 3 May 1999 art. 2 cap (legislation) and T66 ceiling EUR 3,571.18 (1 Sep 2026) and EUR 3,432.38 (T66 of 1 Feb 2025) | Partly completed: EUR 3,500.99 still has no source (row 36) |
| lk-a01e8745 | E21: late monthly notice, EUR 3,500.99 | New quantity with the T66 figures; stale "current amount not verified" corrected | Partly completed: as above |
| lk-e252f0ce | E21: missing or premature monthly notice | Royal decree of 3 May 1999 art. 1 cited as the King's definition the earlier text called unidentified; T66 figures added | Partly completed: the current-month limit stays guidance only |
| lk-58ca35b1 | E29: eC3.2 compulsory from 2025 | Royal decree and ministerial decree of 9 Jul 2024 cited: art. 71ter, § 4; in force 1 Jan 2025; paper transition to 30 Jun 2025 (at the latest 31 Dec 2025); art. 6 exclusion; MD repeals arts. 83–86bis | Completed |
| lk-d5c114f0 | E21: eC3.2 from 1 Jan 2025 | Same legal basis added; explains E21's transition until 30 Jun 2025 | Completed |
| lk-3691f42e | E21: paper C3.2A-bouw duties | New legislative exception: the paper card is historical after the 2024 transition | Completed (former wording of the repealed MD arts. 83–86bis was not read) |
| lk-e632ade7 | E21: legacy paper cards issued by the employer | Same | Completed (same caveat) |
| lk-aca9cdcf | FOD WASO: part-time extra hours | Royal decree of 25 Jun 1990 arts. 1–6 cited: confirms 12 h a month and 3 h 14 min × weeks, at most 168 h; adds the art. 5 exemptions and art. 6. Act of 18 May 2026 arts. 2 and 8 cited (effect from 1 Apr 2026; Gazette 1 Jun 2026) | Partly completed: whether a PC 124 agreement switches off the premium stays open |
| lk-5f44f4fe | Contracts Act art. 39ter: EUR 1,800 budget | Checked against the consolidated Contracts Act (to 15 Jun 2026): in force 1 Apr 2025; only change is the Act of 18 May 2026 (labour provisions) art. 10 from 11 Jun 2026; availability duty added; former art. 39ter of the unified-status Act (art. 92) recorded as history | Completed |
| lk-7ba3676a | MD 1991 art. 67: average daily wage | none | Unchanged: Opus REJECTED it as of no use (benefits are computed by RVA). E14's Q/S explanation would not change that. Editing would have erased the rejection |
| lk-0571b5a2 | MD 1991 art. 66: benefit base | none | Unchanged: REJECTED for the same reason; T66 ceilings do not change it |
| lk-9bddee59 | MD 1991 art. 41: control card at month end | none | Unchanged: REJECTED (concerns fully unemployed persons). The 2024 MD repeals arts. 83–86bis, not art. 41 |
| lk-830a6449 | MD 1991 art. 95: late dossier | none | Unchanged: REJECTED as binding only the office. The French art. 95 also has no conjunction, so the reading stays interpretive |
| lk-ecca8dbe | E21: late prior notice (7 days normal wage) | none | Unchanged: it has no capped-wage claim, so T66 does not apply; its legal basis was already settled on 9 Dec |

##### New propositions

None.

##### Conflicts and surprises for Flie

- **The Act of 26 January 1951 is repealed.** Art. 47 of the holiday laws still names it, but royal decree no. 5 art. 28, 1° repealed it with effect from 1 January 1981. This is not a conflict: an outdated reference in a consolidated text.
- **The construction holiday contribution is 6%.** Decree-law 1944 art. 3, § 2 c) sets 6% (not 16.27%) for construction employers in the art. 65, § 2 case. The earlier reference "art. 3, para. 4" was wrong and has been corrected.
- **Two dates for the Act of 18 May 2026.** Its Justel header gives entry into force on 11 June 2026, but art. 8 gives the voluntary-overtime chapter effect from 1 April 2026. Not a conflict, but Flie's documentation should use 1 April 2026 for the part-time conditions.
- **The 1990 decree has more than the guidance.** Royal decree of 25 June 1990 art. 5 gives no premium for a schedule swap agreed in writing or a shift at the worker's written request, and art. 6 lets an agreement change the credits. The FOD WASO pages leave both out. Documentation only.
- **Fax.** E53 (guidance, 2024) names only a registered letter. E21 (guidance, 2025) and the royal decree of 14 November 2011, art. 3, § 2 (legislation) accept fax. The guidance texts differ only by omission, and the decree prevails. No Flie behaviour depends on it, so this is not a new register row.
- **Paper control cards: duty versus prohibition.** The royal decree of 9 July 2024, art. 7, ends the employer's duty to deliver paper control cards ("niet langer toe gehouden"). The RVA guidance says the employer may no longer deliver them. The difference is in wording only.
- **New evidence for row 47.** Art. 2, 1° of the same decree inserts "volledig" in art. 71ter, § 1, third paragraph, so revocation is only for fully unemployed persons, and it removes "telefaxbericht" in § 3. This supports the law side of row 47 (C3E-Herroeping for temporarily unemployed workers), which is already recorded. Not reported again.
- **EUR 3,500.99 still unexplained.** T66 gives EUR 3,432.38 (update of 1 February 2025) and EUR 3,571.18 (1 September 2026). Rows 36 and 46 already cover this.
- **Earlier 2026 rest-day dates in the 2022 decree.** The Gazette text of the 18 May 2022 decree gives other 2026 rest days (7–8 April, 21–22 December) than the current art. 5 as replaced on 19 December 2025. lk-84e79a18 (not in this cluster) already covers this.
- **Outside our batches (not edited):** lk-b1ae1a11 (art. 23bis) and lk-54fce78e touch the departure holiday pay read here; nothing in the new texts contradicts them.

Scratch extracts made for this pass have been deleted.

### Research report, cluster F

#### F. Limosa declaration and posting of workers: follow-up of 10 December 2026

I changed 15 propositions. Each one has `review` set to null, because the edit invalidated its earlier Opus review. Each one also has one limitation that starts "Follow-up 2026-12-10:". I left `secondOpinions` untouched. I created no new propositions. `legal-review.py fill`, prettier and `check` were run, and `check` exits 0.

##### Per proposition

- **lk-538b2bc3-781a-4a02-b451-c88c7e40ad35**: Social Penal Code art. 183 (the client does not report). Added the Act of 11 November 2013, art. 12 and art. 13: trainees removed with effect from 1 July 2013. Added the Act of 16 March 2026: art. 21 (art. 101 level 3), art. 2 (2.5 surcharge decimes) and art. 64 (in force 1 September 2026, through the Criminal Code Book I). Added art. 102 and the level 3 amounts before 1 September 2026 (EUR 200-2,000 criminal, EUR 100-1,000 administrative). The stated fine of EUR 1,600-16,000 / 800-8,000 is confirmed. **Completed.** Still open: how an offence that continues across 1 September 2026 is treated, and the 2014 erratum to the 2013 Act, which is not archived.
- **lk-39faef93-3381-4c7b-913d-b8d620f0baeb**: Social Penal Code art. 182 (no Limosa declaration). The level 4 amounts are confirmed. Added the level 3 amounts for § 2, the surcharge decimes, the amounts before 1 September 2026 and the 2013 trainee history (art. 11). **Claim corrected:** the judge's extra penalties of arts. 106 and 107 (art. 44 of the Act of 16 March 2026) were dated from 1 September 2026. Art. 64 as published, in both the Dutch and the French Gazette, does not list art. 44, so ordinary commencement after publication on 1 April 2026 applies. Justel's 1 September 2026 is an annotation. **Partly completed:** the Act states no exact day for ordinary commencement.
- **lk-3c848726-9eb3-4028-9c32-4d22393f8743**: art. 141 (original text). Added:
  - the Gazette text in Dutch and French;
  - 2013 Act art. 5 and art. 13;
  - the Limosa royal decree art. 8 exemption (natural persons, strictly private purposes), which resolves the stale limitation "exemptions not read";
  - art. 150 with the erratum of 23 February 2007 and Justel's art. 150: the client's administrative fine of EUR 125-1,250 now refers to art. 141;
  - memorandum 51-2773/001 (not law): the receipt serves as proof during an inspection.

  **Completed.** The data-group decree (art. 7) is not read.
- **lk-13331255-48a8-434a-a8c1-879138db2b42**: art. 139, first paragraph. The Gazette (Dutch and French) and 2013 Act art. 4 confirm the claim "wording unchanged": the 2013 Act changed only the second and third paragraphs. Added the memorandum (not law): declare before work effectively starts; a Belgian agent can declare. **Completed.**
- **lk-ad11ec94-8c45-427a-b96a-bfea4de21a26**: art. 139: fallback, receipt, cancellation, extension. Added the Gazette text, including the RSZ acknowledgment by fax or letter, which is new. Added 2013 Act art. 4, 2°. Corrected a stale limitation: the Limosa royal decree art. 6 (from 1 July 2013) was read. It imposes a duty to cancel without a period. Added the memorandum's reason for limiting cancellation. **Partly completed:** the wording of art. 6 before 2013 is not archived.
- **lk-36a0ac7a-607f-483a-86cd-ed11444ef9a0**: art. 153 (self-employed). Added the Gazette text, the RSVZ acknowledgment by fax or letter, 2013 Act art. 6 and art. 13, and the memorandum (pp. 104-105). **Partly completed:** I did not check whether the Limosa royal decree art. 6 also covers RSVZ declarations.
- **lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0**: art. 155. Added the Gazette text, 2013 Act art. 7 and art. 13, and the Limosa royal decree art. 8 exemption. This resolves "exemptions not read". The posting royal decrees of 2002, 2007 and 2020 designate no exemption. Added the memorandum (modelled on art. 69 of the 1978 Act). **Completed.**
- **lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea**: art. 140. Added the Gazette text (Dutch and French) and the memorandum: the delegation exists so the data groups can follow European case law. **Completed.** RSZ instructions are not read.
- **lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc**: art. 148 §§ 2 and 5. Added a quantity claim: twelve months under the royal decree of 1 April 2007, art. 1, adopted under art. 15bis. This wording dates from 1 February 2018; the decree itself has been in force since 1 April 2007. The royal decree of 2002 was repealed on 1 April 2007, and the 2020 decree only inserts art. 4ter. **Partly completed:** the period that applied from 1 April 2007 to 31 January 2018 is not archived.
- **lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567**: art. 148 §§ 3 and 4. Added the Gazette text (two years) and the current one-year period, quoted directly from Wage Protection Act art. 15bis § 3 (Act of 11 December 2016, from 30 December 2016) instead of another proposition's title. Added the memorandum. **Partly completed:** how the change applies to postings that run across 30 December 2016 is open.
- **lk-c4b16ab1-699a-455c-933d-455f0c233db2**: royal decree No. 5 arts. 6quater and 6septies. Added:
  - the Gazette text of arts. 144 and 147;
  - the twelve-month period (royal decree of 1 April 2007);
  - the copy of royal decree No. 5 retrieved on 9 December 2026: it has the same SHA-256 and still reads "tekstbijwerking tot 11-07-2022", so no later amendment;
  - the memorandum on why the individual account is excluded.

  **Partly completed:** the wording of the 2007 decree before 2018 is not archived.
- **lk-95e303d4-7fe2-488e-a09b-9ff48893daf9**: art. 6sexies. Added the Gazette text and memorandum (two years), and the 2026 copy of royal decree No. 5, which is identical. The posting royal decrees of 2007 and 2020 do not concern this period. **Partly completed:** the exact start of the two-year wording in art. 146 is open.
- **lk-c0e7023b-c66d-43d7-90de-1431aba539ee**: art. 30bis § 4 (valid posting certificate). Added Regulation 987/2009 art. 19(2) (the attestation of applicable legislation) and art. 5(1) (binding effect), from the 2018 consolidation. That is the wording in force until 2 November 2028; the 2026 consolidation prints the 2026/2359 text, which applies from 2028. **Partly completed:** reading "geldig detacheringsbewijs" as the art. 19(2) attestation is still an interpretation, and bilateral agreements are not read.
- **lk-fe69c734-cfe8-414c-8b1e-836d986c038c**: frontier worker in temporary unemployment. Added Regulation 883/2004 art. 1(f) (2019 and 2026 consolidations, same wording) and art. 65(1) (2019 consolidation, the wording in force until 2028). **Partly completed:** it is not established that Belgian temporary unemployment counts as partial unemployment under art. 65(1). The residence condition and the new art. 65 from 2028 are open.
- **lk-5549988b-fb42-4db1-8934-4b460a0652b0**: Limosa guidance, PC 124 question. **Stale statement corrected:** the description of the comparable premium (about one month's pay, usually yearly) is not only the portal's explanation. It is the text of the PC 124 stamps agreement, art. 1 § 2 as replaced on 14 February 2019 (a collective agreement, generally binding). Added the agreement's art. 1 § 3 (the Limosa declaration registers the foreign employer automatically) and the PC 124 posting sheet (INSTRUCTION, 13 October 2026), which agrees with it. The FOD WASO posting-conditions page says nothing about stamps. **Completed.**

**Not edited:** lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a is REJECTED. The 2013 Act (arts. 2, 4 and 13) confirms the repeal from 1 July 2013 but does not change why it was rejected (no use to Flie). The reviewer could cite `limosa-trainees-act-2013-11-11` if it is ever reopened.

##### New propositions

None.

##### Conflicts and surprises

- **Art. 44 of the Act of 16 March 2026** (Social Penal Code art. 182 § 1, extra penalties). The published Act (Dutch and French Gazette, art. 64) points to ordinary commencement after publication on 1 April 2026; Justel's footnote says 1 September 2026. This is annotation against law and documentation only. Row 45 of Q-e694eb3e notes in passing that Justel's footnotes for arts. 40 to 44 look shifted, but it settles only art. 40. Art. 44 may deserve its own row or an extension of row 45.
- **The posting royal decree of 15 July 2020** changes no document period, although the triage expected it to. The pre-2018 wording of the royal decree of 1 April 2007, art. 1, is not archived, so it is unknown which period applied from 2007 to 2018.
- **Original art. 150** (administrative fines) referred to "art. 138 ... 2007". The 2007 erratum corrects it to art. 141. This is historical only.
- **Memorandum 51-2773/001** (not law) says the employer's declaration receipt "ontlast de betrokkenen van hun aansprakelijkheid". It says nothing like that for the client's own report, so RSZ guidance that the client's report frees the client is still not backed by the Act.

##### Files changed (15)

lk-538b2bc3-781a-4a02-b451-c88c7e40ad35, lk-39faef93-3381-4c7b-913d-b8d620f0baeb, lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-13331255-48a8-434a-a8c1-879138db2b42, lk-ad11ec94-8c45-427a-b96a-bfea4de21a26, lk-36a0ac7a-607f-483a-86cd-ed11444ef9a0, lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0, lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea, lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc, lk-f57fc8ab-0571-4fa8-8cc7-2d1a5b574567, lk-c4b16ab1-699a-455c-933d-455f0c233db2, lk-95e303d4-7fe2-488e-a09b-9ff48893daf9, lk-c0e7023b-c66d-43d7-90de-1431aba539ee, lk-fe69c734-cfe8-414c-8b1e-836d986c038c, lk-5549988b-fb42-4db1-8934-4b460a0652b0 (all under docs/legal-knowledge/propositions/). `legal-review.py fill` runs over the whole tree, but it only rewrites version dates.

### Fable review, part 1

#### Fable review, part-00 (10 December 2026)

Counts: 29 propositions; RESEARCH_REVIEWED 22, REJECTED 0, left PROPOSED 7; 9 fixed in place (8 of the reviewed, 1 of those left proposed).

Every cited passage was read in the saved texts with its context, with the new texts named in each follow-up line. No quote was changed and `legal-review.py fill` changed nothing. `python3 scripts/legal-review.py check` exits 0.

| ID | Title (short) | Decision | Fixed, or why not reviewed |
| --- | --- | --- | --- |
| lk-04e71ef5 | Act of 15 May 2024 art. 193: removals registration device | PROPOSED | No fitting register entry (`regulatoryIds` is empty; removals attendance registration is not covered by the CIAW entry). Content is correct. |
| lk-0509c83b | Wage Protection Act art. 35/6/9 (removals) | RESEARCH_REVIEWED, REG-d2071c64 | Limitation named Opus as reviewer; brought up to date. |
| lk-077899a7 | PC 124 agency work: no one-day contracts, six-month cap | RESEARCH_REVIEWED, REG-f8914123 | Nothing to fix. |
| lk-0a6a177c | RSVZ withholding paid with the contractor, by transfer to RSVZ | PROPOSED | Unresolved conflict between law and guidance on the payee (register conflict 24) and the open RSVZ start date (conflict 4). Content is correct. |
| lk-0bf95f62 | PC 124 board and lodging | RESEARCH_REVIEWED, REG-f8914123 | Nothing to fix. Art. 32 application confirmed (1 July 2014). |
| lk-0dae53ba | Art. 30quinquies § 6 surcharge (removals) | RESEARCH_REVIEWED, REG-d2071c64 | Limitation named Opus as reviewer; brought up to date. |
| lk-0dc2dc18 | RSVZ part paid to RSZ's account (RSZ FAQ) | PROPOSED | Same unresolved conflict 24: the guidance claim contradicts art. 53bis/2. Content is correct. |
| lk-0f8a2b7a | Social-part surcharge: 50% exemption (guidance) against reduction to 20% (law) | PROPOSED | Unresolved conflict between law and guidance (register conflict 38). Content is correct. |
| lk-1003630e | Art. 12 § 4: restricted, logged consultation of RSZ databases | RESEARCH_REVIEWED, REG-d2071c64 | Limitation named Opus as reviewer; brought up to date. |
| lk-10096441 | Subcontracting-chain definitions and scope (arts. 145-146) | RESEARCH_REVIEWED, REG-780d9ef1 | Nothing to fix. |
| lk-10bfa891 | RVA E21: wage sanction when both communications are missing | RESEARCH_REVIEWED, REG-9275e5e6 | First limitation still said the law was not re-read; it now names the texts read. |
| lk-11177a4b | PC 124 agency work for inflow: information and consultation | RESEARCH_REVIEWED, REG-f8914123 | Nothing to fix. |
| lk-13331255 | Programme Act 2006 art. 139: Limosa prior declaration | RESEARCH_REVIEWED, REG-780d9ef1 | Limitation said "review is pending"; brought up to date. |
| lk-15d6c77e | Art. 30quinquies § 4: not a social-debt debtor (removals) | RESEARCH_REVIEWED, REG-d2071c64 | Limitation named Opus as reviewer; brought up to date. |
| lk-1673d337 | Royal decree of 30 March 1967 art. 46 § 2: holiday certificate | RESEARCH_REVIEWED, REG-f8914123 | Nothing to fix. |
| lk-179d1210 | Royal decree of 11 February 2014 art. 11: equivalence guarantees | PROPOSED | Unresolved conflict on the start date (decree: 1 January 2027; guidance: 1 April 2027; register conflict 1) and the open point on how far ahead a registration may be made under 3°. Limitation that said "reviewed by Opus" corrected. Content is otherwise correct. |
| lk-1e9523d1 | RVA E29: employer formalities for bad-weather unemployment | RESEARCH_REVIEWED, REG-9275e5e6 | Follow-up said E53 cites "art. 50 ff."; it cites the Act and the royal decree of 14 November 2011 implementing arts. 49, 50 and 51. Corrected. |
| lk-1f4813a4 | Withholding guidance: principal and contractor | RESEARCH_REVIEWED, REG-d2071c64 | Nothing to fix. |
| lk-20aa9b7a | RVA E29: cancel a wrongly sent communication | RESEARCH_REVIEWED, REG-9275e5e6 | Nothing to fix. |
| lk-219f41cb | Art. 30quinquies §§ 9-11: 5% sums (removals) | RESEARCH_REVIEWED, REG-d2071c64 | § 11 condition left out payment in kind and the Civil Code article; added. Limitation named Opus as reviewer; brought up to date. |
| lk-222ce3e8 | Scope of invoice withholding | RESEARCH_REVIEWED, REG-d2071c64 | Nothing to fix. |
| lk-23236fa4 | PC 124 commuting costs and mobility allowance (historical) | RESEARCH_REVIEWED, REG-f8914123 | Nothing to fix. Art. 32 application confirmed. |
| lk-238ccbaf | PC 124 actual kilometres and 10 km exemption (historical) | RESEARCH_REVIEWED, REG-f8914123 | Nothing to fix. Art. 32 application confirmed. |
| lk-27d24a82 | PC 124 foreman premium | RESEARCH_REVIEWED, REG-f8914123 | Nothing to fix. Art. 32 application confirmed for both decrees. |
| lk-2d92d993 | Act of 15 May 2024 art. 189 § 2: removals time registration | PROPOSED | No fitting register entry (`regulatoryIds` is empty). Content is correct. |
| lk-2e855129 | PC 124 agency work for workload increase: union consent | RESEARCH_REVIEWED, REG-f8914123 | Nothing to fix. |
| lk-33654d54 | When and how to consult withholding status | RESEARCH_REVIEWED, REG-d2071c64 | Nothing to fix. |
| lk-35e6632a | Data that accompany a withholding transfer to RSVZ | PROPOSED | Unresolved conflict between law and guidance on payee and channel (register conflict 24) and the open RSVZ start date (conflict 4). Content is correct. |
| lk-3691f42e | RVA E21: paper control card C3.2A-bouw (historical for construction) | RESEARCH_REVIEWED, REG-9275e5e6 | Nothing to fix. |

##### Points for the owner

- **No new conflict between law and guidance** was found beyond those in Q-e694eb3e (conflicts 1, 4, 24, 36, 38 and 46).
- **Register conflict 36 is out of date.** It says the Act gives seven days of normal wage and the leaflet seven plus seven. Art. 2 of the royal decree of 3 May 1999 (law, archived) gives the second seven days and the capped wage, so law and leaflet agree on those points. What remains is guidance only: the leaflet's "rest of the month" and its EUR 3,500.99, which no saved text explains (conflict 46). lk-10bfa891 was reviewed on that basis; if the owner wants it to stay proposed while row 36 stands, its review can be cleared.
- **Propositions that only document a registered conflict stay proposed** (lk-0a6a177c, lk-0dc2dc18, lk-35e6632a, lk-0f8a2b7a, lk-179d1210), following D-17105b00 and the earlier decisions report. Their content was checked and is correct; if the owner decides that such propositions may be reviewed, they can be recorded under REG-d2071c64 (the first four) and REG-2c4bad74 (lk-179d1210) without a change of text.
- **Removals attendance registration has no register entry** (lk-04e71ef5, lk-2d92d993, and their siblings on arts. 182, 183 and 192 outside this list). A human should decide whether chapter 12 of the Act of 15 May 2024 gets an entry or these propositions are rejected as outside Flie's scope.
- **Not checked, as the propositions say:** whether national agreement no. 108 was made generally binding; whether the Minister moved the paper-card transition date to 31 December 2025; which paragraph of art. 1, a of the royal decree of 4 March 1975 holds ready-mix concrete (RSZ's notice cites both the fourth and the fifth; the decree is archived as `joint-committee-pc124-royal-decree-1975` but its consolidated layout does not settle the count).

### Fable review, part 2

#### Part 01 — Fable review decision, 10 December 2026

**Counts:** 28 propositions — RESEARCH_REVIEWED 27, REJECTED 0, left PROPOSED 1; of which fixed 14 (3 with a content fix, 11 with only the stale review-status sentence corrected). `python3 scripts/legal-review.py check` exits 0; all 27 records are bound to the hash printed after the last content edit. Evidence was not changed, so `fill` was not needed; edited files pass prettier.

| Id | Title (short) | Decision | Fixed / why not reviewed |
| --- | --- | --- | --- |
| lk-36a0ac7a | Programme Act 2006 art. 153 (original): Limosa declaration by posted self-employed | RESEARCH_REVIEWED (REG-780d9ef1) | Status sentence only ("review is pending") |
| lk-36a64107 | RD 11 Feb 2014 art. 7, 1° to 3°: identifiers in a presence registration | RESEARCH_REVIEWED (REG-2c4bad74) | Status sentence only ("reviewed by Opus") |
| lk-38d3de0b | RD 11 Feb 2014 art. 8: derived information | RESEARCH_REVIEWED (REG-2c4bad74) | Status sentence only |
| lk-38f2bf6f | PC 124 tool-wear allowance | RESEARCH_REVIEWED (REG-f8914123) | None. The 1 July 2014 effect under art. 32 of the Act of 5 December 1968, left "for the reviewer to confirm", is confirmed (publication 29 April 2015, under a year later) |
| lk-392afdcd | RD 30 March 1967 art. 68: days not countable as holiday | RESEARCH_REVIEWED (REG-f8914123) | None. Art. 16 re-read for the 2° a)/b) split |
| lk-39faef93 | Social Penal Code art. 182: Limosa offences | RESEARCH_REVIEWED (REG-780d9ef1) | None. Art. 64 of the Act of 16 March 2026 checked: art. 44 is not listed |
| lk-3a1a1a63 | Report to the King: 15% RSVZ withholding | RESEARCH_REVIEWED (REG-d2071c64) | None |
| lk-3a60caae | RD 11 Feb 2014 art. 10: anticipatory registration | RESEARCH_REVIEWED (REG-2c4bad74) | Status sentence only |
| lk-3c073326 | RD 16 Sept 2026 amending the 2014 decree | RESEARCH_REVIEWED (REG-2c4bad74) | None |
| lk-3c848726 | Programme Act 2006 art. 141 (original): client's report | RESEARCH_REVIEWED (REG-780d9ef1) | Status sentence only |
| lk-3d5b81a2 | RD 30 March 1967 art. 46: departure holiday pay 15.34% | RESEARCH_REVIEWED (REG-f8914123) | None |
| lk-3dd49322 | Programme Act 2006 art. 148: pay-statement exemption | RESEARCH_REVIEWED (REG-780d9ef1) | Status sentence only |
| lk-3fdbe3de | Social Penal Code art. 108: doubled fine on repeat | RESEARCH_REVIEWED (REG-780d9ef1) | Limitation added: Justel's note that the Constitutional Court (judgment 14/2026) annulled art. 60 of the new Criminal Code, the article art. 108 refers to from 1 September 2026. Claims unchanged |
| lk-43826326 | Wage Protection Act art. 35/15 § 3: removals wage-debt database | RESEARCH_REVIEWED (REG-d2071c64) | Status sentence only |
| lk-4490edba | RD 30 March 1967 art. 71: holiday documents on request | RESEARCH_REVIEWED (REG-f8914123) | None |
| lk-45a78abf | PC 124 tachograph card cost | RESEARCH_REVIEWED (REG-f8914123) | None (art. 32 effect confirmed, as above) |
| lk-47955aa1 | Wage Protection Act art. 35/6/8 §§ 3-5: removals joint liability | RESEARCH_REVIEWED (REG-d2071c64) | Status sentence only |
| lk-4833cb9e | PC 124 agency work allowed only in three cases | **left PROPOSED** | Not edited. The quotes are right, but whether the three-case limit of the 2014 agreement still binds after art. 23 of the Temporary Work Act (no general sector bans from 9 April 2018) is unsettled between the sources: the note under the Q-e694eb3e table calls it "a later law overriding an agreement", while lk-c6511ff1 says the agreement is not worded as a general ban and the archive does not answer the question. The proposition states the limit as the rule, so it needs a human reading first |
| lk-4b84b0ee | RD 11 Feb 2014 art. 9: RSZ electronic interface | RESEARCH_REVIEWED (REG-2c4bad74) | Status sentence only |
| lk-4f602d18 | Withholding percentages 15% / 35% / 15%, 50% cap | RESEARCH_REVIEWED (REG-d2071c64) | None. Art. 15/1 of royal decree no. 38 searched again: no 50% cap in the saved text |
| lk-538b2bc3 | Social Penal Code art. 183: client's offence | RESEARCH_REVIEWED (REG-780d9ef1) | None |
| lk-5549988b | Limosa declaration data (portal guidance), PC 124 stamps question | RESEARCH_REVIEWED (REG-780d9ef1) | None |
| lk-56dbe30a | RD 11 Feb 2014 art. 13: user regulations | RESEARCH_REVIEWED (REG-2c4bad74) | Annex 1 table checked in the PDF page layout (Check In and Out at Work: low "Nee", substantial/high "Ja"); "to be checked" replaced, limitation added; status sentence |
| lk-58ca35b1 | RVA E29: eC3.2 mandatory since 1 January 2025 | RESEARCH_REVIEWED (REG-9275e5e6) | Exception on temporary revocation now labelled as RVA guidance; limitation added pointing to conflict 47 and art. 2, 1° of the royal decree of 9 July 2024 |
| lk-5d9897ee | Programme Act 2006 art. 155 (original): client's report, self-employed | RESEARCH_REVIEWED (REG-780d9ef1) | Status sentence only |
| lk-5f44f4fe | Employment Contracts Act art. 39ter: EUR 1,800 budget | RESEARCH_REVIEWED (REG-f8914123) | None |
| lk-61327fd3 | Art. 30quinquies § 3: removals cascade | RESEARCH_REVIEWED (REG-d2071c64) | Status sentence only |
| lk-61c5a639 | RSVZ as controller (art. 53bis/5) | RESEARCH_REVIEWED (REG-d2071c64) | None |

"Status sentence only" means the limitation that said "reviewed by Opus against the saved texts" or "review is pending" was changed to "reviewed by Fable against the saved texts, not validated", so that it is true once the record is bound; no "Fable review" limitation was added for that alone.

How conflicts were handled: a conflict already recorded in Q-e694eb3e, where the proposition states the law as law and the guidance as guidance, did not keep a proposition PROPOSED (conflicts 1, 4, 13 and 47; conflict 1 is also covered by owner decision D-e2e3ebc9, as in the earlier reviews of these files).

##### Points for the owner

1. **lk-4833cb9e (left PROPOSED)** — PC 124 agency work "only in three cases" against art. 23 of the Temporary Work Act. The register's note and lk-c6511ff1 do not say the same thing; someone has to decide whether the limit is still a rule a company should be told about. lk-c6511ff1 is not in this part and is also unreviewed.
2. **New, documentation only: annulment note on art. 60 of the new Criminal Code.** The saved copy of the Act of 29 February 2024 (Book I) carries a Justel note that Constitutional Court judgment 14/2026 of 29 January 2026 annulled art. 60 ("Herhaling"). Art. 108 of the Social Penal Code refers to that article from 1 September 2026 (lk-3fdbe3de). The judgment is not archived and no other proposition or register entry mentions it. Flie computes no penalty, so nothing changes; worth one line in the register and saving the judgment.
3. **Law against guidance, not a row in Q-e694eb3e: the 50% cap on withholding** (lk-4f602d18). The saved laws give three separate withholdings (35% art. 30bis, 15% art. 15/1 of royal decree no. 38, 15% Recovery Code) and no joint cap; RSZ's pages and test scenarios cap both parts at 50% and hide the RSVZ part. The regulatory register describes this as RSZ's publication rule, but it is not in the conflict table. It would change behaviour if Flie ever shows a withholding percentage.
4. **Annotation against law, not a separate row: commencement of art. 44 of the Act of 16 March 2026** (last paragraph of Social Penal Code art. 182, § 1; lk-39faef93). Justel's footnote says 1 September 2026; art. 64 of the Act does not list art. 44, so the ordinary commencement after publication on 1 April 2026 applies. Row 45 settles only art. 40. Documentation only.
5. **Wording difference, documentation only** (lk-58ca35b1): the royal decree of 9 July 2024 says the employer is "no longer bound" to deliver a paper control card; RVA sheet E29 says the employer "may no longer" deliver one.
6. **Still open in reviewed propositions, none claimed as a rule:** whether construction rest days set by collective agreement may be counted as holiday days (lk-392afdcd); whether RSZ accepts advance registrations between 1 January and 31 March 2027 (lk-3a60caae, conflict 13); the usage policy and any royal decrees under Wage Protection Act arts. 35/15 and 35/6/8 and under art. 30quinquies (lk-43826326, lk-47955aa1, lk-61327fd3); the user regulations for citizens named in art. 13 (lk-56dbe30a) are not archived.
7. **Small source discrepancies noticed:** the report to the King of the royal decree of 17 July 2024 names the controller article 53bis/4, the decree text 53bis/5 (lk-61c5a639 follows the decree); FPS Employment's posting sheet gives wrong dates for the decree binding agreement 123026/CO/124 (already recorded in lk-38f2bf6f and lk-45a78abf).

No personal data was found in the 28 files. No files outside the list were edited; nothing was committed.

### Fable review, part 3

#### Part 02: Fable review decisions, 10 December 2026

**Counts (28 propositions):** RESEARCH_REVIEWED 19, REJECTED 0, left PROPOSED 9; of which fixed 11 (9 of the reviewed, 2 of those left PROPOSED).

`python3 scripts/legal-review.py check` exits 0 after the last edit; prettier is clean on the 28 files. No evidence item changed, so `fill` was not needed. Hashes were taken from `/tmp/claude-0/s/513928618397/scratchpad/fr/part-02-check.json/propositions.json` (the `--output` path is a directory) after the last content edit.

Rule applied to conflicts: a proposition that states the law, with deviating guidance labelled beside it, was reviewed; a proposition whose own claim is the guidance side of an open conflict, or whose subject is an open question, stays PROPOSED. This matches the earlier round.

| ID | Title (short) | Decision | Fixed, or why not reviewed |
|---|---|---|---|
| lk-61d6d575 | RD 20 Dec 2024: shift-work-bis correction factor, natural-disaster 30% exemption | PROPOSED | No fitting register entry (`regulatoryIds` empty; payroll-tax exemptions for shift work and natural disasters are in no REG entry). Content checked and correct, including the new art. 275^9/1 quotes. |
| lk-62e29324 | RSVZ guidance: 35% / 15% / 50% and the cap | RESEARCH_REVIEWED (REG-d2071c64) | Fixed: `regulatoryIds` was empty; added REG-d2071c64, whose scope names the self-employed 15% and the caps. |
| lk-668e97c0 | Wage Protection Act art. 35/15 § 7: removal from wage-debt database | RESEARCH_REVIEWED (REG-d2071c64) | Fixed: limitation named Opus as reviewer. Removals only. |
| lk-67e57e24 | Belcotax brochure income 2026: fiche 281.10 item 17.6 | PROPOSED | Conflict 14 of Q-e694eb3e is still open: brochures keep field 2.176 (construction with registration) that art. 154bis, income 2026, no longer has. The new notice for income 2025 does not explain it. Content correct. |
| lk-6890bb75 | Social Penal Code arts. 110/1 and 115/1: aggravating factor and fine floor | PROPOSED | Unresolved difference between sources, not in Q-e694eb3e: arts. 31 and 33 of the Act of 16 March 2026 replace "wetens en willens" in the article, while the Justel consolidation keeps the words in the 2025 exception paragraph. Also open: whether mitigating circumstances can go below the floor. Amounts, dates and arithmetic checked and correct. |
| lk-6c692831 | Flexi-job data by the 5th day (art. 21/1) | PROPOSED | Open legal question 9 of Q-e694eb3e (binding effect of the PC 124 flexi-job exclusion); narrowed by the Act's own procedure, not settled. Content correct. |
| lk-6f1e8371 | RSZ guidance: who must be registered, shared responsibility | RESEARCH_REVIEWED (REG-2c4bad74) | Nothing to fix. Guidance and preparatory texts labelled; liability split left open and not claimed. |
| lk-75efdd4b | Annual holidays art. 18 § 3: ONEM pays 10% | RESEARCH_REVIEWED (REG-f8914123) | Nothing to fix. Act of 11 February 2026 confirms 6% to 10%. |
| lk-7801bf03 | Annex IIIbis codes 51/52 and 82/83 (historical) | PROPOSED | Open question for a human: which code applies to overtime performed in 2025 and paid in 2026 (FOD Financiën question 22). The historical annex sharpens it, does not answer it. Content correct. |
| lk-796e26dc | Art. 30quinquies § 5: 35% withholding, removals | RESEARCH_REVIEWED (REG-d2071c64) | Fixed: limitation named Opus as reviewer. Not in force before 1 January 2027 at the latest. |
| lk-7bb932a2 | Annual holidays art. 47: social-documents decrees | RESEARCH_REVIEWED (REG-f8914123) | Nothing to fix. |
| lk-7d87f71e | Wage Protection Act art. 35/6/10: listed removals contractor reports contracts | RESEARCH_REVIEWED (REG-d2071c64) | Fixed: limitation named Opus as reviewer. |
| lk-7f247b86 | Preparing and paying the social withholding with a structured communication | PROPOSED | Conflict 24 of Q-e694eb3e unchanged: RSZ guidance sends the RSVZ part to RSZ's account, art. 53bis/2 of the royal decree of 17 July 2024 says RSVZ's account only. New conditions checked and correct. |
| lk-83e47a15 | Report to the King: RSVZ database, five years | RESEARCH_REVIEWED (REG-d2071c64) | Fixed: the condition said the DPA found five years "acceptable in principle"; the advice only says "Indien een periode van 5 jaar passend lijkt". Now quotes those words. |
| lk-849308a8 | Art. 30bis § 5: surcharge, reduction to 20% | RESEARCH_REVIEWED (REG-d2071c64) | Nothing to fix. French text agrees. |
| lk-8827a7f8 | Wage Protection Act art. 35/14: wage owed, wage-debt database | RESEARCH_REVIEWED (REG-d2071c64) | Fixed: limitation named Opus as reviewer. |
| lk-8955aeb9 | Art. 30quinquies (future): register removal activities | RESEARCH_REVIEWED (REG-d2071c64) | Nothing to fix. |
| lk-8b66ad3e | PC 124 travel scales A and B (2011, history) | RESEARCH_REVIEWED (REG-f8914123) | Nothing to fix. Confirmed the art. 32 reading the follow-up left "for the reviewer": 1 July 2014 is within one year before publication on 6 May 2015. |
| lk-8dc12d7b | RD 11 February 2014 art. 7, 4°: registration time is RSZ's receipt timestamp | PROPOSED | Conflict 53 of Q-e694eb3e (law: RSZ's receipt timestamp; REST guide: time supplied by the sender, at most 10 minutes earlier) touches the core claim and is unresolved. Fixed: the claim said RSZ returns "the same moment in another time-zone notation"; the guide's example request (14:15:22Z) and answer (15:15:22+02:00) are different instants. Also removed the Opus reviewer wording. |
| lk-9416e834 | 50% cap and neutralisation of the RSVZ 15% | RESEARCH_REVIEWED (REG-d2071c64) | Nothing to fix. |
| lk-94307ac6 | RVA E21: cancelling an erroneous first-day communication | PROPOSED | Conflict 44 of Q-e694eb3e open (decree: "kan" within a window; leaflet: "moet", later cancellations accepted). E53 adds no deadline. Content correct. |
| lk-94810186 | Annual holidays art. 65 § 2: construction subsistence fund | RESEARCH_REVIEWED (REG-f8914123) | Nothing to fix. Art. 3 of the 1944 decree-law read in full. |
| lk-94d596fb | PC 124 quarterly kilometre detail (2011, history) | RESEARCH_REVIEWED (REG-f8914123) | Nothing to fix. Same art. 32 confirmation. |
| lk-95e303d4 | RD No. 5 art. 6sexies: posting employers' pay documents | RESEARCH_REVIEWED (REG-780d9ef1) | Fixed: removed "review is pending" from a limitation. |
| lk-967f1df8 | RSZ guidance: IN and OUT from 1 April 2027 | RESEARCH_REVIEWED (REG-2c4bad74) | Fixed: limitation named Opus as reviewer. Start date covered by D-e2e3ebc9. |
| lk-97ef1089 | Art. 30quinquies § 8: declaration of removals activities | RESEARCH_REVIEWED (REG-d2071c64) | Fixed: limitation named Opus as reviewer. |
| lk-9fd1fa4c | Social Penal Code art. 163: unlawful wage deductions, level 3 | RESEARCH_REVIEWED (REG-f8914123) | Nothing to fix. Amounts for both periods and the surcharge factors checked. |
| lk-a01e8745 | RVA E21: wage sanction for a late monthly communication | PROPOSED | Conflict 37 of Q-e694eb3e open (Act: wage for the period before the communication; leaflet: from the working day before the sending); source of EUR 3,500.99 unknown (rows 36 and 46). Fixed: first limitation still said the law was not re-read although art. 51 is cited. |

Every changed file carries a limitation starting "Fable review 2026-12-10:". No personal data was added; the REST guide's example identity number is not quoted anywhere.

##### Points for the owner

1. **New difference between sources, not in Q-e694eb3e (documentation only).** Social Penal Code arts. 110/1 and 115/1: arts. 31 and 33 of the Act of 16 March 2026 replace "wetens en willens" by "opzettelijk" in the article without "telkens", and the Justel consolidation keeps the old words in the exception paragraph added in 2025. No saved text settles it. Affects lk-6890bb75 and its sibling lk-9635572e (not on my list). Flie's behaviour does not depend on it; a register row would let both be reviewed.
2. **RSZ REST user guide 1.4, example not consistent.** The example request has `registrationDate` 2019-08-28T14:15:22Z and the example answer 2019-08-28T15:15:22+02:00, which is 13:15:22Z. So the guide does not show that RSZ returns the sender's time unchanged. I corrected lk-8dc12d7b. The same "same moment" wording is in lk-0f5d6242, lk-a306012f and lk-c087439d, which are not on my list and were not touched. Row 53 of Q-e694eb3e is unaffected in substance.
3. **Guidance against guidance, not in the register.** The REST guide defines IN and OUT to include the end and start of a break; RSZ's construction page says rest breaks are not registered (lk-967f1df8 notes it). It matters for how Flie would send an official IN or OUT; a question for RSZ.
4. **lk-61d6d575 has no register entry.** It is correct, but the withholding-tax exemptions for shift work and natural disasters belong to no REG entry, and the proposition itself calls its relevance low. Either add it to an entry (payroll, REG-f8914123) or leave it PROPOSED.
5. **Small register inconsistency.** Row 46 of Q-e694eb3e calls RVA leaflet E21 "undated"; row 44 and the propositions give its update as 18 March 2025.
6. **Needs a human or an authority, unchanged:** the code for overtime performed in 2025 and paid in 2026 and Belcotax field 2.176 (FOD Financiën question 22; lk-7801bf03, lk-67e57e24); the RSVZ payment account (RSZ question 13; lk-7f247b86); the PC 124 flexi-job exclusion (conflict 9; lk-6c692831).
7. **Recheck after 1 January 2027.** The removals propositions on art. 30quinquies (lk-796e26dc, lk-8955aeb9, lk-97ef1089) rest on "at the latest 1 January 2027, no start decree listed"; a decree published in December 2026 would change the date.

### Fable review, part 4

#### Part 03 — Fable review decisions, 10 December 2026

**Counts:** 28 propositions — RESEARCH_REVIEWED 22, REJECTED 0, left PROPOSED 6; of which fixed in content 3 (all three reviewed). `python3 scripts/legal-review.py check` exits 0; hashes taken after the last content edit and confirmed against `part-03-check.json/propositions.json`.

Also changed, wording only, in nine reviewed files: the standing limitation "reviewed by Opus against the saved texts" (a0e51658, b0f85255, b72da3c7, c8b88cce, cea26ca9) or "review is pending" (ad11ec94, ba69f4f9, c4b16ab1, c7485b53) now reads "reviewed by Fable against the saved texts, not validated". No `fill` run was needed: the one added quote stands on an undated passage and the check re-derived its dates.

| Id | Title (short) | Decision | Fixed / why not reviewed |
|---|---|---|---|
| lk-a0e51658 | RD 11 Feb 2014 art. 2: device data are not proof of registration | RESEARCH_REVIEWED (REG-2c4bad74) | — |
| lk-a306012f | Withholding payment accounts and timing (RSZ guidance) | PROPOSED | Unresolved conflicts 24 (RSVZ part: law says RSVZ's account, RSZ guidance says RSZ's account) and 26 (two tax accounts in guidance) of Q-e694eb3e bear directly on the action claim. Content checked, no error found. |
| lk-a82a0bfb | PC 124 board and lodging amounts and indexation | RESEARCH_REVIEWED (REG-f8914123) | —. Effect from 1 July 2014 under art. 32 of the Act of 5 December 1968 confirmed (Gazette 29 April 2015, less than a year after). |
| lk-a99add41 | Act 15 May 2024 art. 182: removals presence registration | PROPOSED | No fitting register entry (regulatoryIds empty; REG-2c4bad74 covers construction and cleaning attendance, not removals). Content checked, no error found. |
| lk-aa1ec90e | RSZ notice 30 July 2026: 1 April 2027 against 1 January 2027 | PROPOSED | The proposition is conflict 1 of Q-e694eb3e itself; legal basis of 1 April 2027 and the rules for 1 January to 31 March 2027 are open. Content checked, no error found. |
| lk-ab73aeef | RSZ DmfA 2026/4 service codes (guidance) | RESEARCH_REVIEWED (REG-f8914123) | — |
| lk-aca9cdcf | Part-time extra hours and overtime premium | RESEARCH_REVIEWED (REG-f8914123) | Fixed: the condition on the Act of 18 May 2026 omitted that the two voluntary-overtime conditions apply to part-time workers outside chapter IV, section 5, of the Recovery Act of 22 January 1985; qualifier and quote e27 added. |
| lk-ad11ec94 | Programme Act 2006 art. 139: Limosa fallback, receipt, cancellation, extension | RESEARCH_REVIEWED (REG-780d9ef1) | — |
| lk-aeab4141 | PC 124 mobility scales A and B 2011/2012 | RESEARCH_REVIEWED (REG-f8914123) | —. Art. 32 effect date confirmed (Gazette 6 May 2015). |
| lk-af846e3c | RSZ guidance: employees make sure their presence is registered | RESEARCH_REVIEWED (REG-2c4bad74) | —. Mentions the 1 April 2027 date only as RSZ's, with a pointer to lk-aa1ec90e. |
| lk-afe1853b | Art. 154bis WIB 92 overtime tax reduction, income 2025 to 2027 | PROPOSED | Unresolved conflict 14 of Q-e694eb3e (Belcotax field 2.176 against the 2026 text) and the open point on overtime performed in 2025 and paid in 2026, which the proposition itself leaves "for a reviewer" and no saved text settles. Ceilings, years and rates checked against art. 154bis (2025, 2026 versions), no error found. |
| lk-b06a29a0 | RD 11 Feb 2014 art. 14: contractors consult who is registered | PROPOSED | Unresolved conflict 21 of Q-e694eb3e (art. 14 against RSZ's narrower visibility since 13 August 2026), "recorded, not resolved" in the proposition. Content checked, no error found. |
| lk-b0f85255 | Wage Protection Act art. 35/6/7 (removals) | RESEARCH_REVIEWED (REG-d2071c64) | —. Removals only, not construction. |
| lk-b24fd1c2 | RSZ guidance: user undertaking and agency workers | RESEARCH_REVIEWED (REG-2c4bad74) | — |
| lk-b2ec4db5 | PC 124 dredging and ready-mixed concrete agreements | RESEARCH_REVIEWED (REG-f8914123) | — |
| lk-b34262d6 | RSZ guidance: self-employed subcontractors | RESEARCH_REVIEWED (REG-2c4bad74) | — |
| lk-b376fa89 | Act 15 May 2024 art. 192: removals registration system in the chain | PROPOSED | No fitting register entry (regulatoryIds empty). Content checked, no error found. |
| lk-b72da3c7 | Wage Protection Act art. 35/6/6 definitions (removals) | RESEARCH_REVIEWED (REG-d2071c64) | —. Removals only. |
| lk-ba48a37d | Social Penal Code art. 164, level 3 | RESEARCH_REVIEWED (REG-f8914123) | Fixed: the action said the sanction for the two offences was "raised from level 2"; art. 78 raises art. 164's level and adds the two offences as new points d) and e). |
| lk-ba69f4f9 | Programme Act 2006 art. 140: Limosa data groups | RESEARCH_REVIEWED (REG-780d9ef1) | — |
| lk-c099f570 | RVA guidance: ASR scenario 2 | RESEARCH_REVIEWED (REG-9275e5e6) | — |
| lk-c0e7023b | Art. 30bis § 4: no withholding for posted-certificate employers | RESEARCH_REVIEWED (REG-d2071c64) | — |
| lk-c4ab9a63 | Art. 30ter: 35% withholding, EUR 7,143, surcharge | RESEARCH_REVIEWED (REG-d2071c64) | Fixed: "surcharge reducible to 20%" replaced by the quoted Dutch and French wording with both possible readings (down to 20%, or by at most 20%); the earlier follow-up line that called it settled is annotated. Art. 30ter is security and meat sectors, not construction. |
| lk-c4b16ab1 | RD No. 5 arts. 6quater/6septies: Limosa exemption from social documents | RESEARCH_REVIEWED (REG-780d9ef1) | — |
| lk-c7485b53 | RD 14 Nov 2011 art. 3: registered letter or fax to RVA | RESEARCH_REVIEWED (REG-9275e5e6) | — |
| lk-c8b88cce | Wage Protection Act art. 35/15 § 6 (removals) | RESEARCH_REVIEWED (REG-d2071c64) | —. Removals only. |
| lk-c8bd5893 | Social Penal Code art. 166/1: eco-cheques, level 2 | RESEARCH_REVIEWED (REG-f8914123) | — |
| lk-cea26ca9 | RD 11 Feb 2014 art. 17: RSZ consultation application | RESEARCH_REVIEWED (REG-2c4bad74) | —. Art. 17's references checked against arts. 31bis and 31septies of the Welfare Act; they match. |

##### Points for the owner

1. **"Vermindering tot 20 procent" of the surcharge (arts. 30bis § 5, 30ter § 5 and 30quinquies of the Act of 27 June 1969).** The Dutch "een vermindering tot 20 procent van het oorspronkelijke bedrag" and the French "une réduction jusqu'à 20 pourcent du montant originel" can each mean a reduction *down to* 20% of the surcharge or a reduction *of at most* 20%. No saved text says which. Conflict 38 of Q-e694eb3e states the law as "a reduction to 20%" as if settled; that row may deserve a note, and it is a candidate question for RSZ. Not a law-against-guidance conflict; Flie computes no surcharge. Fixed in lk-c4ab9a63 only; the art. 30bis and 30quinquies propositions (other parts) may carry the same "reducible to 20%" wording.
2. **Removals presence registration has no register entry.** lk-a99add41 and lk-b376fa89 (Act of 15 May 2024, chapter 12, in force at the latest 1 January 2027) stay PROPOSED only for that reason, as do the other art. 180 to 193 propositions outside this part. Either a regulatory register entry for removals is added, or the owner decides removals is outside Flie's scope and they are rejected as of no use.
3. **Date of the ready-mixed concrete agreement 80435/CO/124** (lk-b2ec4db5): the binding royal decree of 18 May 2008 dates it 26 June 2006, the deposited text and the 2026 amendment 22 June 2006. Decree against deposited agreement, not in Q-e694eb3e; documentation only, no claim depends on it.
4. **Three propositions that only describe an open conflict stay PROPOSED until the conflict closes** (lk-aa1ec90e conflict 1, lk-b06a29a0 conflict 21, lk-a306012f conflicts 24 and 26), and lk-afe1853b until conflict 14 and the 2025-overtime-paid-in-2026 point are settled (question FOD Financiën 22). Their content is accurate; if the owner wants accurately described conflicts recorded as reviewed, that needs a change to D-17105b00's condition.
5. No new law-against-guidance conflict was found in this part. No personal data found in the 28 files.

### Fable review, part 5

#### Part 04 — Fable review decisions, 10 December 2026

**Counts:** 28 propositions — RESEARCH_REVIEWED 24, REJECTED 0, left PROPOSED 4; fixed in place 8 (all eight are among the 24 reviewed). `python3 scripts/legal-review.py check` exits 0 after the last edit; all 28 files pass prettier.

**How far the reading went.** For 13 propositions (cf1274b7, cfa2967a, d5c114f0, e632ade7, e252f0ce, db6ec4e3, de295ba2, e22b8b97, e664fe26, f2675dda, fd279b78, d8834d9f, e6c17041) every cited passage was read in context. For the others, which carried an earlier Fable or Opus decision on the previous version, every passage added since that decision was read in context and the older quotes were checked one by one against their claims, not re-read in their surroundings. For e927961f and d90aedcc (never decided before) about 25 of the 60-odd quotes each were read in context, the rest quote against claim.

| Id | Title (short) | Decision | Fixed / why not reviewed |
|---|---|---|---|
| lk-cea528cd | RD 11 Feb 2014 art. 4: registration when entering the workplace | RESEARCH_REVIEWED (REG-2c4bad74) | — |
| lk-cf1274b7 | Deposit notice PSC 149.01 transport costs (174155) | RESEARCH_REVIEWED (REG-f8914123) | Fixed: first limitation said content was not verified; now excepts the validity clauses read on 10 Dec |
| lk-cfa2967a | RVA E21: exceptions to electronic communication | RESEARCH_REVIEWED (REG-9275e5e6) | Fixed: the fax rule of art. 3, § 2 of the RD of 14 Nov 2011 was stated without a quote; quote e13 added |
| lk-d4b2a9d3 | Circular 2026/C/40: 280-hour road/rail ceiling | RESEARCH_REVIEWED (REG-f8914123) | Fixed: removed "a new review is needed" |
| lk-d5c114f0 | RVA E21: electronic control card eC3.2 | RESEARCH_REVIEWED (REG-9275e5e6) | Fixed: cross-reference "see the last limitation" pointed to the wrong line |
| lk-d8834d9f | PC 124 category IV wage, machines of 50 hp | RESEARCH_REVIEWED (REG-f8914123) | — (art. 32 application confirmed in the notes) |
| lk-d8cfcc55 | RSZ guidance: who ensures registration | RESEARCH_REVIEWED (REG-2c4bad74) | — |
| lk-d90aedcc | Art. 275/1 WIB 92 from 1 Jan 2026 (180/280 hours) | **left PROPOSED** | Content checked and found accurate, not edited. Not decided because it carries an unresolved guidance-against-law conflict on its own subject (Belcotax field 2.176 for income 2026, conflict 14 of Q-e694eb3e) and the open question on overtime performed in 2025 and paid in 2026 (FOD Financiën 22) |
| lk-d952d541 | Welfare Act art. 31septies: access by inspectors | RESEARCH_REVIEWED (REG-2c4bad74) | — |
| lk-d9eacadf | PC 124 agency work replacing an unfit worker | RESEARCH_REVIEWED (REG-f8914123) | — |
| lk-db6ec4e3 | Art. 30quinquies: joint liability, removals | RESEARCH_REVIEWED (REG-d2071c64) | — |
| lk-dce3d43b | Programme Act 18 July 2025: 180 hours extended to end 2025 | RESEARCH_REVIEWED (REG-f8914123) | — |
| lk-de295ba2 | Wage Protection Act art. 35/6/8: 65%/50% withholding, removals | RESEARCH_REVIEWED (REG-d2071c64) | — |
| lk-e22b8b97 | Wage Protection Act art. 35/8 | RESEARCH_REVIEWED (REG-d2071c64) | — |
| lk-e252f0ce | RVA E21: wage sanction, missing monthly communication | RESEARCH_REVIEWED (REG-9275e5e6) | Fixed: "EUR 3,432.38 before that" now names the version of 1 February 2025 |
| lk-e632ade7 | RVA E21: legacy paper cards C3.2A-bouw | RESEARCH_REVIEWED (REG-9275e5e6) | — |
| lk-e664fe26 | Act 15 May 2024 art. 147: ban on subcontracting the whole | RESEARCH_REVIEWED (REG-780d9ef1) | — |
| lk-e6c17041 | PC 124 wage category II A | RESEARCH_REVIEWED (REG-f8914123) | — (art. 32 application confirmed) |
| lk-e817091c | Annex IIIter VIII/1: nominative list, natural-disaster exemption | **left PROPOSED** | Content checked, accurate. No fitting register entry: `regulatoryIds` is empty and no REG entry covers payroll-tax exemption formalities for natural disasters |
| lk-e927961f | Report to the King RD 20 Dec 2024: 180/280-hour ceilings | RESEARCH_REVIEWED (REG-f8914123) | Fixed: "Unreviewed research proposition" replaced |
| lk-eae89cc0 | PC 124 rain and cold clothing | RESEARCH_REVIEWED (REG-f8914123) | — (art. 32 application confirmed) |
| lk-ed008875 | RD 20 Dec 2024: identity, entry into force, purpose | **left PROPOSED** | Content checked, accurate. No fitting register entry: `regulatoryIds` is empty (withholding-tax exemption formalities) |
| lk-f2675dda | Act 15 May 2024 art. 183: removals presence-registration data | **left PROPOSED** | Content checked, accurate. No fitting register entry: `regulatoryIds` is empty, as for its four sibling removals-registration propositions; the attendance entry REG-2c4bad74 is about construction |
| lk-f45d1b85 | BillRetainment access and limits | RESEARCH_REVIEWED (REG-d2071c64) | — |
| lk-f57fc8ab | Programme Act 2006 art. 148 §§ 3-4: posting pay documents | RESEARCH_REVIEWED (REG-780d9ef1) | Fixed: "review is pending" and "Review reset to null" replaced or removed |
| lk-fd279b78 | Wage Protection Act art. 35/6/12: posting the notice | RESEARCH_REVIEWED (REG-d2071c64) | — |
| lk-fe18a541 | PC 124 mobility allowance rates 2011-2012 | RESEARCH_REVIEWED (REG-f8914123) | — (art. 32 application confirmed) |
| lk-fe69c734 | Frontier worker on temporary unemployment | RESEARCH_REVIEWED (REG-9275e5e6) | Fixed: art. 65(1) wording "until 2 November 2028" made exact (the new art. 65 applies from that day); "Review reset to null" removed |

##### Points for the owner

New differences between law and guidance that I did not find in Q-e694eb3e (all documentation only; Flie's behaviour does not depend on them):

1. **Start of the control-card duty for a construction worker** (lk-d5c114f0). Law: art. 71, fifth paragraph, of the royal decree of 25 November 1991 makes a worker of a PC 124 employer meet the duties always. Guidance: RVA leaflet E21 says "from the first unemployment day"; leaflet T79 follows the law.
2. **Employer side of paper control cards** (lk-d5c114f0, lk-e632ade7). Law: the royal decree of 9 July 2024, art. 7, § 3, says the employer is "no longer bound" to deliver a paper card. Guidance: RVA says the employer "may no longer" hand them out. Whether the Minister moved the end of the transition from 30 June to 31 December 2025 was not checked; the period is past.
3. **Capped wage after a missing monthly communication of economic unemployment** (lk-e252f0ce). Law: art. 1 of the royal decree of 3 May 1999 has no month-end limit. Guidance: leaflet E21 limits it to the current month. Twin of conflict 41 (bad weather). The leaflet's EUR 3,500.99 is in no saved text; T66 gives EUR 3,432.38 (1 February 2025) and EUR 3,571.18 (1 September 2026).
4. **Proof of a technical problem** (lk-cfa2967a). Law: art. 3, § 1, 3° of the royal decree of 14 November 2011 requires proof added to the registered letter. Guidance: E21 and E53 only ask the employer to describe the problem. E53 also no longer mentions fax, which the decree still equates with a registered letter.
5. **Subcontractors and agency workers under the 280-hour ceiling before 2026** (lk-d4b2a9d3). Law until 31 December 2025: "voor wie de overheid oplegt", nothing on agency workers. Guidance: circular 2026/C/40 accepts an obligation imposed on the main contractor and conditions met by the user. The 2026 statute adopted both; history only.
6. **Date of the decree binding PC 124 agreement 123026** (lk-eae89cc0). The Gazette shows the royal decree of 10 April 2015, published 29 April 2015; the FPS Employment posting sheet gives 21 April 2015 and 8 May 2015.
7. **FisconetPlus header of annex IIIter, income 2026** (lk-e817091c) names point "XXII" where the royal decree of 22 July 2026 changes point XII; a typo in the consolidation.

Items that need a person or a register change:

- **Three propositions have no register entry to attach to** (lk-e817091c, lk-ed008875, lk-f2675dda). They can be decided once an entry exists, for example one for payroll-tax exemption formalities and one for removals presence registration, or once the owner says an existing entry covers them. The overtime propositions of the same decree use REG-2c4bad74 and REG-f8914123.
- **lk-d90aedcc** waits on conflict 14 of Q-e694eb3e and on FOD Financiën question 22 (which ceiling and which declaration code apply to overtime performed in 2025 and paid in 2026). The same open point is a limitation, not a claim, in lk-dce3d43b and lk-e927961f, which I reviewed.
- **Row 20 of Q-e694eb3e**: lk-d90aedcc and lk-e927961f still carry a note that the row "looks out of date". The register already records on 10 December that it is not a conflict; I did not edit the propositions for this (lk-d90aedcc stays untouched, and in lk-e927961f the note is a dated follow-up line).
- **Wording left as it was**: lk-db6ec4e3, lk-de295ba2, lk-e664fe26 and lk-cea528cd still say "reviewed by Opus against the saved texts" in a limitation. That was true of the earlier version; the `review` record now names Fable. I did not change it.
- **The Act of 31 July 2023** that amended arts. 154bis and 275/1 WIB 92 (numac 2023044881, Gazette 5 September 2023) is still not archived; the archived Act of that date is a different one (numac 2023044178).
- No personal data was found in the 28 files (the RSZ BillRetainment address in lk-f45d1b85 is a service mailbox).
