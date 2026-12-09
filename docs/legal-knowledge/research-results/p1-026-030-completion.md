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
