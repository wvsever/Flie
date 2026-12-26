# 12 VAT treatment per invoice line (BC10): review of the decision table, 24 December 2026

Reviewed: the design in `12-vat-premium-brief.md`. No code exists. Statutes were read in `legal-sources/`; the saved coordinated royal decree (RD) 20 is identical to today's FisconetPlus text.
Also read on FisconetPlus today, **guidance, not law, and not saved in the repository**: circulars 2026/C/19 (heat pumps, 20 Jan 2026), 2025/C/47 (fossil heating, 28 Jul 2025) and 2025/C/48 (rebuilding, 28 Jul 2025); VAT Commentary "Tarieven" (1 Jul 2024), "Onroerende goederen - Diensten" (15 Nov 2026) and "Regeling voor de voldoening" (30 Jun 2021).
**Not read:** a royal decree of 18 December 2026 that amends RD 1, published today (F1). The table can't be called final before that text is read.

## 1. The table, row by row

| Row | Result | Why |
|---|---|---|
| Customer `returns` | FAULT | A natural person acting only for private purposes is outside the reverse charge, VAT number or not (F2) |
| Customer `end-user` | OK | Includes landlords, tenants, owners' associations, and companies that own homes and file no returns |
| Customer `other` | OK | |
| Job `existing-home` | UNSURE | Must also cover a building that becomes a home, and leave out an extension that counts as new building (F8) |
| Job `rebuild` | FAULT | The copy alone is not enough: which form, when it was sent, last date, shares (F5) |
| Job `rebuild-undeclared` | OK, except heat pumps | F3 |
| Job `other` | FAULT | Heat pump in a new home (F3); schools, social housing, homes for people with a disability (F7) |
| Question "mainly private" | FAULT | A "no" doesn't make the private part 21%, and a "yes" doesn't make business rooms 6% (F4) |
| Question "year Y" | FAULT | The sum is right, but the administration looks at the year of each invoice (F6) |
| Work `works` | OK | Same goods and services in RD 1 art. 20 § 2 and rubric XXXI § 3, apart from cleaning |
| Work `heat-pump` | FAULT | Excluded partner is any non-electric heater, not only fossil; more facts needed (F9) |
| Work `fossil-heating` | FAULT | Repair, maintenance and the heat distribution stay at 6%; gas and oil stoves are 21% (F10) |
| Work `outside` | UNSURE | Adjoining terrace and direct access path can be 6% (F11) |
| Work `cleaning` | OK | |
| Work `not-works` | OK | 21%, also for a customer who files returns |
| Step 1 | OK | Hiring out staff for works is `works`, not "another service" (art. 20 § 2, last paragraph) |
| Step 2 before 3 to 6 | OK | Cleaning, gardens and boilers are in art. 20; circular 2025/C/48 also puts the reverse charge before rubric XXXVII |
| Step 3 before 5 and 6 | OK | Same exclusions in XXXI § 4 and XXXVII §§ 1, 2, 4, once F10 and F11 are fixed |
| Step 4 | FAULT | Comes before the heat pump test (F3) |
| Step 5 | FAULT | F5. "Any customer kind left" is right |
| Step 6 | FAULT | F4, F6; the period follows when VAT falls due, not the first invoice (F9) |
| Step 7 | OK | 21% is the normal rate (RD 20 art. 1); show "unknown", not "21% applies" |
| Tax-code text of 2,000 characters | OK | Dutch texts are 815 (XXXI), 840 (heat pump) and 422 (art. 20) characters; three languages in one field won't fit |
| Premium facts copied to the invoice (BC17) | NOT CHECKED | No VAT rule involved |

## 2. Answers to questions a to h

**a. Ten years.** Yes: 2016 is old enough for a first invoice in 2026. XXXI § 1, 3°: first occupied "in de loop van een kalenderjaar dat ten minste tien jaar voorafgaat aan de eerste factuur met betrekking tot die handelingen". Whole calendar years count. The law names the first invoice of the contract. The administration's own examples judge each invoice: occupied 2014, advances in 2022 and 2023 at 21%, final invoice of 5 January 2024 at 6% (Commentary "Tarieven"); circular 2026/C/19 point 5.3 does the same for a 2017 home invoiced in January 2027.

**b. Reverse charge.** Covered: cleaning ("het reinigen", VAT Code art. 19 § 2), gardens ("park- en tuinondernemingen", Commentary 2026), boilers (art. 20 § 2, 1° a). Fences and pools: covered as works in immovable property when fixed in the ground; I found no official text that names them.
- Test: "een belastingplichtige [...] gehouden tot indiening van de [...] aangifte" (art. 20 § 1).
- Natural person, private home: not covered. "niet van toepassing wanneer de afnemer een natuurlijk persoon is die uitsluitend voor privédoeleinden handelt" (Commentary 2026).
- VAT-unit member: covered as soon as the unit must file returns (same Commentary).
- Small-business scheme: not covered; art. 53 § 1 frees them from the periodic return, and they must not give the contractor their VAT number (same Commentary).
- Long statement: yes, exactly when the customer said nothing: "wanneer de afnemer de [...] informatie niet heeft verstrekt" (art. 20 § 3).

**c. Rubric XXXVII.** §§ 1, 2 and 4 all require the declaration and a copy for the contractor (2°, a and b), and the invoice rests on that copy (4°). § 1 is for a "bouwheer-natuurlijke persoon" only. §§ 2 and 4 say "de bouwheer", and 2025/C/48 says "rechtspersoon of natuurlijke persoon". All three exclude outside works, pools and the like, cleaning, and the fossil part of central heating. A heat pump is covered: XXXVII takes in XXXI § 3, 3° (central heating parts) and doesn't exclude it.

**d. Heat pumps.** The text of art. 1quater/1 § 2, 3° says a home whose first occupation "heeft plaatsgevonden" less than ten years ago. The administration also accepts a new home: "Ook woningen die nog in oprichting zijn [...] komen in aanmerking" (2026/C/19, 5.3), under a works contract and not a sale. Facts to check: F9.

**e. Partly business.** No, not always 21%. "blijft het verlaagde tarief van 6% beperkt tot de werken die betrekking hebben op de privéwoning" (Commentary "Tarieven"; same in 2026/C/19, 5.2). The price must be split.

**f. On the invoice.**
- Every 6% case: the facts that justify the rate, and the normal content of RD 1 art. 5.
- XXXI: the fixed text of § 1, 5°, "ten minste tien jaar"; it is a condition of the rate.
- Art. 1quater/1: its own fixed text of § 2, 5°, "minder dan tien jaar", where only conditions 2 and 3 bring 21% on the customer. Don't reuse the XXXI text.
- XXXVII: no fixed text. State the facts of the declaration; its reference number may be added. The temporary wording in 2025/C/48 ended on 31 December 2025.
- Reverse charge: "Btw verlegd" (RD 1 art. 5 § 1, 9°bis), the facts, the long statement, no rate and no VAT amount.

**g. 1 January 2027.** RD 20: no change found. Homes first occupied in 2017 become old enough. Art. 1quater/1 runs to 31 December 2030. **RD 1: UNKNOWN**, see F1.

**h. Common cases answered wrongly.** A heat pump in a new home (21%, administration accepts 6%); the front of a house with a shop (all 21%, should be split); repair or service of a gas boiler in an old home (21% if the office picks `fossil-heating`, should be 6%); a self-employed person's private home (reverse charge, should be 6% or 21%).

## 3. Findings

**12-F1, HIGH, unread law.** Gazette of 24 December 2026, numac 2026009630: royal decree of 18 December 2026 "tot wijziging van de koninklijke besluiten nrs. 1, 4, 9, 10, 11, 18, 22, 23, 41, 48 en 50". Also Gazette of 21 December, numac 2026009271: Act of 10 December 2026 on electronic reporting. I read only the titles: the Gazette answered with a CAPTCHA and FisconetPlus doesn't list them yet. RD 1 holds arts. 5 and 20, so the invoice wording could change. **Correction:** download and read both before release. Confidence: high that they exist; content UNKNOWN.

**12-F2, HIGH, reverse charge for private work.** "Files periodic returns" sends a self-employed person's private home to the reverse charge. Text: b above; the 2021 Commentary agrees ("fysieke persoon die uitsluitend handelt voor zijn privédoeleinden"). **Correction:** `returns` = "files periodic VAT returns, and is not a natural person having this done only for private use"; send that person to `end-user`. For a natural person with mixed use the reverse charge applies ("ongeacht de bestemming die de medecontractant aan deze werken geeft"). Confidence: high.

**12-F3, MEDIUM, heat pump in a new home.** Step 4 gives 21%. Circular 2026/C/19 accepts 6% for a home under construction under a works contract; in a sale the pump follows the home's rate. **Correction:** test `heat-pump` before step 4 for `other` and `rebuild-undeclared`, with the questions "is it a home?" and "works contract, not part of a sale?". Say that this rests on a circular, because the text speaks of a first occupation. Confidence: high on the circular.

**12-F4, HIGH, mixed use.** Text: e above. **Correction:** ask what the line concerns: private part, business rooms only, or whole building. Business rooms only: 21%, even in a mainly private home. Whole building: 6% if private use prevails, else split. Private part only: 6%. A separate unit, such as a shop with its own entrance, is always split (Commentary: bakery example, 2/3 at 6% and 1/3 at 21%). At exactly 50/50, split. Confidence: high.

**12-F5, HIGH, rebuild needs more than the copy.** Add these checks:
- the form is 111/1 (own home), 111/2 (social letting) or 111/5 (letting). Form 111/3 is for a seller and gives the contractor no 6%;
- it was sent before VAT fell due on this invoice or payment ("vóór het tijdstip waarop de belasting opeisbaar wordt", 2° a). Later repair only for force majeure or a material error (2025/C/48);
- VAT falls due by 31 December of the year of first occupation (3°). Later works are 21% under this rubric;
- several builders under § 1: split by ownership share if one of them doesn't qualify (§ 8).
The declaration doesn't protect the contractor on facts he knows, such as no demolition or another parcel (2025/C/48). Confidence: high.

**12-F6, MEDIUM, progress invoices.** With Y taken from the first invoice, a 2016 home with an advance in 2025 stays at 21% in 2026; the administration's examples give 6%. **Correction:** ask the year of first occupation and compare it with the year of this invoice. Add the note "the law names the first invoice; the tax administration's examples look at each invoice". Never re-rate earlier invoices. Confidence: medium, because the text and the guidance differ.

**12-F7, MEDIUM, other reduced rates.** Job `other` says 21% for works on schools (rubric XL, 6%), for social housing companies (XXXVI, 6%), for housing for people with a disability (XXXII, XXXIII, 6%) and for table B, X and XI (12%). **Correction:** one question, "school, social housing, or housing for people with a disability?"; yes gives "unknown, ask your accountant". Confidence: high that the rubrics exist; I didn't review their conditions.

**12-F8, MEDIUM, what is an existing home.** The Commentary accepts an office building turned into flats. An extension counts only if the old part stays larger than half of the total area afterwards and the new part can't function on its own; rebuilding behind a kept front wall is new building. **Correction:** put this in the help text of `existing-home`. Confidence: high on the guidance.

**12-F9, MEDIUM, heat pump facts.** Replace the description and check:
- not connected to the same water-based system as another heater that uses anything but electricity (wood and pellets too) and can run on its own and together with it (art. 1quater/1 § 1, 1° to 4°);
- not only for a pool or sauna; a pump for home and pool together is fine; not cooling only;
- delivered and placed by the same contractor. A pump the customer bought, or a drilling firm invoicing separately, is 21%;
- radiators, floor heating, pipes and thermostats are 21% in a home under ten years; so are repair and maintenance;
- an EU energy label meeting Regulation 2017/1369 art. 7(2): "de hoogste twee significant meest bevolkte energie-efficiëntieklassen, of [...] hogere klassen". No official text read says which class that is for heat pumps: let the installer confirm it, name no class;
- period: VAT **falling due** from 1 January 2026 to 31 December 2030 (2026/C/19, 6). A first invoice in 2025 doesn't block 6% on a 2026 invoice.
In a home of ten years or more, or a declared rebuild, a hybrid pump can be 6% and its boiler 21%; for one global price the administration accepts 35% at 21% and 65% at 6% (2025/C/47, 5). Confidence: high.

**12-F10, HIGH, fossil heating.** Circular 2025/C/47: 21% covers delivery with fixing, and replacement, of the boiler, its water tank, fuel pipes, fuel tank, flue, built-in pump and boiler controls, and removing the old boiler; also gas and oil stoves. Still 6%: "de herstelling en het onderhoud van zowel specifieke als niet-specifieke bestanddelen", and radiators, pipes, room thermostat, expansion vessel. **Correction:** rename to "new or replaced boiler, burner, flue, tank or stove on gas, oil or coal"; send repair, service and distribution to `works`. One unsplit price is 21% on everything. Confidence: high.

**12-F11, LOW, outside.** By tolerance, a terrace against the home and a path linking it directly to the public road can be 6%; so can a veranda or pergola fixed to the home. Fences, gates, parking spaces and a drive to a detached garage are 21%. **Correction:** help text. Confidence: high on the guidance.

## 4. Corrected order
1. `not-works`: 21%.
2. `returns` (not a natural person acting only privately): reverse charge.
3. `fossil-heating` (new or replaced), `outside`, `cleaning`: 21%.
4. School, social housing, disability housing: unknown, ask the accountant.
5. `rebuild` with all checks of F5: 6% XXXVII.
6. Not an end user: 21%. Business rooms only: 21%. Business use prevails or separate unit: split.
7. Existing home, ten years by the year of this invoice: 6% XXXI.
8. Heat pump with the facts of F9, in a home under ten years or a new home under a works contract, VAT due 2026 to 2030: 6% art. 1quater/1.
9. All answered and nothing above applies: 21%. Any answer missing: unknown, suggestion stays 21%.

## 5. Questions for an accountant
1. Progress invoices: may the contractor follow the administration's examples (each invoice) against the wording "eerste factuur"?
2. New home, heat pump: which sentence (1) belongs in the fixed text when the home has never been occupied?
3. Which energy class meets art. 7(2) for each kind of heat pump, and how do the solid-fuel "benchmarks" of § 2, 4° apply to an electric pump?
4. Mixed use: which percentage does the contractor use for the split, and what proof does he keep?

Texts to save: `12-downloads.json`.
