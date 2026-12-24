# The 24 texts on the owner's list

[Back to the analysis of 24 December 2026](../open-items-analysis-2026-12-24.md)

One of seven subagent reports, kept as written. An AI reading, not legal advice, and not checked by a specialist. Only the points listed in the analysis were checked a second time.


**Result:** 5 found (107, 108, 111, 145, 162), 1 mostly answered (79), 10 can be closed because nothing is really missing (81, 82, 84, 85, 88, 110, 112, 114, 132, 160), 8 do not exist or are not yet published (87, 106, 117, 127, 130, 133, 148, 169). **None still needs the owner**, apart from two optional actions (79 and 162).

**Not reachable from here.** Justel and the Gazette (ejustice.just.fgov.be) answered "Request Rejected" and then a human check. I did not get round it. Where the Gazette matters I used the FOD WASO agreement register, which records each royal decree and its Gazette date. Wallex did not connect. A page I read only through the fetch tool's summary is marked *(summary)*; its quotes should be checked before use.

**New route that ends most of these waits.** Earlier sessions called the FOD WASO agreement search "a script app with no public route". It has one: `POST https://public-search.werk.belgie.be/website-service/joint-work-convention/search` with body `{"jc":"1240000"}`. It returns all 488 PC 124 agreements with royal decree and Gazette dates. A weekly check could replace items 81, 106, 127 and 169.

Files and source list: the project folder (not in this repository), with its source list.

## Do these first: Flie shows, or is about to show, something out of date

| # | What | Evidence | Change in Flie |
|---|---|---|---|
| 1 | **Meal vouchers (199088/CO/124)** now have a royal decree, signed 17 December 2026, not yet in the Gazette | Register: `depositNumber 199088`, `royalDecreeDate 2026-12-17`, no publication date | `messages.pages.*` line 5405 (English) says "No royal decree making these two agreements binding on everyone is known here". Now wrong for 199088, still right for 200904. Change `decree: null` in `agreement-sources-data.ts` once the Gazette date is known |
| 2 | **White-collar pension agreement 192922/CO/200 is replaced on 1 January 2027** by 202739/CO/200 | Art. 12: "treedt in werking op 1 januari 2027 … vervangt de collectieve arbeidsovereenkomst van 13 maart 2025" | The PC 200 text (English line 666, also nl and fr) still names 192922. The new agreement is already in `legal-sources/`; only the text is behind |
| 3 | **16 PC 124 agreements end on 31 December 2026**, with no successor registered (item 169) | Register, below | Say "ended on 31 December 2026, no successor registered on <date>"; do not extend silently |
| 4 | **Ready-mixed concrete agreement 199091** has its royal decree: 3 December 2026, Gazette 18 December 2026. 199672 (Constructiv statutes) has the same dates | Register | Update the source notes. Art. 5 brings its art. 4 into force only on 1 April 2027 |
| 5 | **The 2027 agreement rest days are not offered**, although the text is saved | 200903, art. 3 | Build, see item 81 |

## Items that affect a figure or a date

**81. Rest days, building holiday, royal decree no. 213: CAN BE CLOSED as an owner task**
- *Royal decree for 200903:* NOT YET MADE. The register shows none on 24 December. It changes no date: Flie already explains that the agreement binds from 1 November 2026.
- *Building holiday:* no such agreement. None of the 488 titles is about it. Securex calls the dates "aanbevelingen … niet automatisch bindend", with legal force only once in the work rules *(summary)*. Keep it a company entry.
- *Royal decree 213:* the project already found the fresh copy identical (7 December).
- *Buildable now.* Art. 3 gives fixed dates. **Regime A** (establishments in Flanders and the German-speaking municipalities): 30 and 31 March, 28 to 31 December 2027. **Regime B** (rest of Wallonia): 4 and 5 May, 28 to 31 December 2027. Brussels: the company chooses (art. 5). Art. 4 allowed switching only by a decision before 1 December 2026, posted before 15 December, and reported to Constructiv. So Flie needs one question per establishment ("A, B, or not known") and then offers six dates, as it does for 2028. `replacement-days.ts` leaves 2027 out only because the regime is unknown. The erratum of 24 November corrects cross-references only.

**106. Royal decrees for 200903 and 198496: NOT YET MADE.** The register shows none on 24 December. Close as a duplicate of 127.

**127. Same two decrees: NOT YET MADE.** Agreement 198496 (travel) says the bicycle allowance is "0,32 euro per werkelijk afgelegde kilometer" from 1 October 2026, and the mobility day starts at 28,500 km from 1 January 2026. Those figures do not wait for the decree; only its effect on employers outside the signing organisations does. Use the weekly check.

**169. What follows the training agreements: NOT YET CONCLUDED OR REGISTERED**
- The newest PC 124 agreement in the register was signed and deposited on 15 October 2026 (202768, flexi-jobs). Securex's article on the sector deal covers 2025-2026 only *(summary)*.
- Ending 31 December 2026: 172954, 176761 (training plans), 181690, 181718, 181720, 181722, 183494, 183902 (outplacement), 195667, 196413, 198497, 198498, 199117 (social peace), 199119 (time credit), 199121, 200905.
- 181689 has no end date in the register, but 198497, art. 2, § 3 extends it only "tot 31 december 2026".
- Successors came late before: the 5 February 2026 agreement took over from 1 April 2026. A gap in January is therefore possible, not proof that the schemes stop.

**85. Brussels low-emission zone: CAN BE CLOSED**
- The consolidated copies are a convenience, not a missing rule. Ruling 174/2025 of 11 December 2025 says the Court "vernietigt de ordonnantie … van 21 maart 2025", the one that let older vehicles in until 31 December 2026. The project already saved that ruling and recorded that it keeps no effects.
- The other missing change (17 September 2026) only renames the tax administration.
- Leefmilieu Brussel *(summary)*: diesel Euro 5 and petrol Euro 2 barred since 1 January 2026, vans and lorries included; first a warning, then a €350 fine; fines sent since 1 July 2026. Its planned annual pass is not in force. A press article of 13 June 2026 puts the next stage in 2028.
- "Euro VIe": Flie already gives no estimate for lorries first registered from 1 September 2019. Keep that.

**148. Brussels works signs from 1 June 2027: DOES NOT EXIST YET**
- The Region's own page says the code starts on 1 June 2027 and names no implementing text or rule on works signs *(summary)*.
- Found, useful but not law: the road manager's technical rule **R06 Verticale signalisatie**, v0.5 of 1 August 2025 (https://admin.be.brussels/en/bhg/document/download/6143). The contractor sends the plans "een maand voor zijn interventie"; no work before approval by e-mail; the final sign plan within ten days after the works. For Brussels regional roads this could be three dated tasks on the site.

**160. Civil Code Books 5 and 8: CAN BE CLOSED**
- The amending Act of 22 July 2026 is saved, with the exact changes and their date, 1 September 2027. The fresh copy adds nothing. Until then the saved text is the law. Put a review reminder on 1 August 2027.

**114. Brussels renovation premiums: CAN BE CLOSED**
- Annex I with section Z is saved, and no replacement was found. A newer annex would have no use now: the Region says "Op dit moment kunnen er geen premie-aanvragen met eindfactuur 2025 of 2026 worden ingediend" *(summary)*. renolution.brussels itself limits its page to requests "waarvan de eindfactuur uit 2024 dateert en waarvoor de indieningstermijn inmiddels is verstreken".
- Flie already says the premiums are suspended. Suggested sharper wording: no applications for final invoices of 2025 or 2026.

## Other items

**79. Question R6 to RSZ (badge on a shared device): MOSTLY ANSWERED, optional**
- RSZ's page "Hoe registreren uw medewerkers": "Uw medewerkers kunnen zich registreren met een badge, track and trace, of een andere toepassing. Daarvoor laat u uw bestaande systeem communiceren met de webservice." The FAQ on cleaning (question 17) repeats it.
- RSZ certifies no solution, and the company stays responsible (Checkinatwork FAQ, 18 April 2025, pp. 28-29).
- Limit: "Als werkgever mag u uw medewerkers niet registreren", so a foreman may not tap for the crew.
- Still unknown: what makes a company's own QR or NFC card "voldoende beveiligd tegen vervalsing", and whether RSZ will say the same for construction. Send R6 only before building badges.

**82. Travel time, baremas: CAN BE CLOSED**
- *Travel-time decree (art. 19 Labour Act):* no sign that it exists. The 2014 wage agreement (art. 12) makes the 5-minute exception wait until a royal decree is taken at the committee's request. The project checked all 586 implementing decrees on Justel; the register's nine PC 124 hits on "reistijd" include nothing newer than the 2019 travel agreement. Flie should keep the exception off.
- *Baremas:* see 133.

**84. RSVZ instructions for the client's Limosa report: CAN BE CLOSED**
- The channel is not RSVZ's. The social security portal covers a foreign "werkgever of zelfstandige": "Wanneer iemand geen geldige Limosa-1 kan voorleggen, bent u wettelijk verplicht dit te melden … door te klikken op de knop 'Limosa – Meldingsplicht'" (https://www.socialsecurity.be/site_nl/employer/applics/meldingsplicht/index.htm).
- Flie: use the same step for a self-employed person as for a posted worker. Save this index page; only its sub-pages are in the repo.

**87. Flemish and Walloon zones: DOES NOT EXIST YET**
- Codex Vlaanderen today still says of the appeal: "nog hangende" (G/A 247.278/XIV-40.059). The amendment therefore stays in force.
- Wallonia: no zone decision found. The Region says Parliament dropped the region-wide zone and leaves it to large cities *(summary)*. Wallex not reached.

**88. Other Brussels road-works decrees: CAN BE CLOSED.** The project read the list on 8 December (eleven entries, none setting a rule for a contractor's site) and ticked it in `texts-to-download.md`. The owner list was not updated.

**107. White-collar committee: FOUND, close**
- FOD WASO scope sheet of PC 200, art. 1: it covers mainly intellectual workers who "niet onder een eigen paritair comité" fall. The sheet of PC 124 covers only workers "die hoofdzakelijk handarbeid verrichten". Construction is not among PC 200's exclusions.
- 202739/CO/200 applies to PC 200 staff whose employer's manual workers fall under PC 124.
- Inference: together these settle PC 200 as the usual committee. Keep "your social secretariat confirms".

**108 and 145. Accident models: FOUND, close both**
- FOD WASO model I.6-1, *Arbeidsongevallensteekkaart*, file dated 17 December 2024: https://werk.belgie.be/sites/default/files/content/documents/Welzijn%20op%20het%20werk/Procedures%20en%20formulieren/01_Model_I.6-1_Arbeidsongevallensteekkaart.docx
- Fields: sheet number per year; employer and company number; victim, agreed work, kind of workplace, seniority, hours that day; place, including the site's declaration number; time, witnesses, account; four classifications; preventive measures; protective equipment worn; consequences and injuries.
- FOD WASO's accident page accepts the filled-in insurer's declaration form instead of the sheet if it holds the data the sheet needs. Fedris's two standard forms are already saved. Insurers' own forms are not needed.
- Flie: print a pre-filled sheet from the accident record, keep it ten years, never send it. Injury details are health data: company setting, off by default. If only the DOCX format stops saving it, store its text as JSON.

**110. Breyne decree, €18,600: CAN BE CLOSED.** No newer version found in a web search. The Act of 22 July 2026 changes arts. 5 and 6 of the Breyne Act (its arts. 41 and 42: references and the seller's liability), not this amount.

**111. Flemish inspection and art. 79/2: FOUND, close**
- The government's explanatory note (VR 2025 1407 DOC.0647/1BIS): the planned checking application "wordt … geschrapt", so there is no access-management manual to find. The company "in de praktijk … nog altijd documenten zal moeten opvragen".
- Missing evidence may be reported only through the inspection's "elektronisch meldloket".
- Thresholds in the note: the duty does not apply below €30,000 without a subcontractor, or below €5,000 with one. Check Flie's text against the saved art. 79/3, which is the law; the note is not.

**112. KLIP term and validity: CAN BE CLOSED.** The project's reading found none in the four saved decrees, and Codex's newest entries (to 23 December 2026) name none.

**117. Gas meters: DOES NOT EXIST YET, close as an owner task**
- No such ministerial decree in Codex. The government's note says the provisions will be "een ministerieel besluit, gebaseerd op de technische bepalingen zoals vastgelegd binnen Synergrid".
- Synergrid still lists G6/02 in the 2005 version (`v200504`), so the saved copy is current.
- The rule Flie needs is already law, art. 72: for a new installation the network user hands the operator "een conformiteitsattest". Synergrid's document can be shown as operator guidance.

**130. Flemish works signs and C3 disc: DOES NOT EXIST YET.** Codex links no implementing decree to the traffic regulation, and its newest entries hold none. Automate the Codex check.

**132. CAN BE CLOSED.** The €0.1579 decree is saved; the rest duplicates 82.

**133. Deposited baremas A and B: DOES NOT EXIST as a separate deposit, close**
- Of the 17 agreements the register finds for "barema", the last deposit of the scales themselves is 132620 of 11 February 2016.
- Let the office enter or confirm the current amount each 1 February and show its source as "published by the social partners, not an official text".

**162. Rounding for e-invoices: FOUND, close**
- The standard's own official test rules (CEN/TC 434, release 1.3.17) answer it. Rule BR-CO-17 compares VAT per rate with `round(abs(base) × rate × 100) / 100`. Rounding works on the amount without its sign, so halves go away from zero for credit notes too. **So does Flie.** The rule tolerates a difference of less than 1.00.
- New: Commission Implementing Decision **(EU) 2026/2692** of 8 December 2026 (OJ 9 December). From 1 October 2027 to 30 September 2028 public bodies must accept both the 2017 and the 2026 edition; the 2017 reference lapses on 1 October 2028. This fills the "migration date unknown" in `legal-sources.md`.
- Optional: NBN's free 2017 text. The test rules carry another licence (EUPL): cite, do not copy.

## Ranked list
1. Correct the PC 200 pension text (before 1 January) and the meal-voucher decree text.
2. Show "ended, no successor registered" for the 16 agreements.
3. Offer the 2027 rest days by regime (S).
4. Weekly check of the agreement register and Codex (S/M); it replaces 81, 87, 106, 117, 127, 130 and 169.
5. Pre-filled accident sheet, model I.6-1 (M).
6. Record EU decision 2026/2692 and the rounding evidence in ADR 0068 (S).
7. Close or retitle the 24 items; the owner list then holds only 79 and 162 as optional.

## Noticed in passing
- A union bulletin gives new PC 124 wages from 1 January 2027 (for example category I €18.957) *(summary)*; the official minimumlonen.be still shows the 1 October 2026 scale (€18.747). The same bulletin says ConstruBadge becomes digital in 2027.
- Codex holds a Flemish decree on special road transport of 20 November 2026, and changes to the Energiebesluit (11 December) and the EPB decree (21 December) due in the Gazette on 28 December 2026. Unread.
