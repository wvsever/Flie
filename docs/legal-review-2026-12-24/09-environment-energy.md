# Environment, permits and energy: first check

[Back to the review of 24 December 2026](../legal-review-2026-12-24.md)

A subagent report, kept as written on 24 December 2026. An AI reading, not legal advice; no lawyer or other human specialist checked it. Line numbers refer to the state before the corrections.

AI reading of the code and of official texts, not legal advice. "OK" means that I read Flie's wording or code and the article itself. Paths are under `/home/user/Flie`; `msg` is `frontend/src/app/i18n/messages.pages.*.ts`, with the line numbers for en / nl / fr. Source ids are files in `legal-sources/`.

Counts: 1 HIGH, 9 MEDIUM, 5 LOW.

## 1. What was checked

| Ticket | Rule | Result |
|---|---|---|
| BC9 | Dossier screens | NOT CHECKED: the page was read; the regional parts were checked under BC40 and BC62 only |
| BC9 | Civil Code arts. 7.4.9 and 7.4.56 (acceptance) | NOT CHECKED: outside this field |
| BC16 | GIPOD terms (decree of 2016, arts. 3/1, 3/4, 3/7) | OK for the four weeks and the hint texts; see F13 for the longer term |
| BC16 | Brussels: notice and registered letter 8 days before (CoBAT 194/2; decree of 8 September 2011, art. 4) | OK |
| BC16 | Wallonia: letter 15 days before, notice on site (CoDT D.IV.70 and 71) | OK, but the check of the marked-out position is missing: F6 |
| BC16 | Flemish poster: 10 days, 30 days, 35 days | 10 and 30 days OK (decree of 2015, art. 59); the 35 days were seen only in the annexed permit form, the decree article was NOT CHECKED |
| BC16 | Lapse of permits (Flemish permit decree art. 99, CoBAT art. 101, CoDT D.IV.84) | OK |
| BC16, BC87 | Road Code 1975 art. 78 | OK for Flanders and Brussels; repealed for Wallonia, and Flie shows Wallonia separately |
| BC16, BC87 | Flemish traffic regulation art. 55 and Brussels code from 1 June 2027; Ghent rules | NOT CHECKED |
| BC16 | Brussels road-works start notice (ordinance of 3 May 2018, art. 56) | Article read: five working days before; Flie has no reminder: F13 |
| BC27 | KLIP: earliest 40 working days, no start without plans (arts. 8, 11) | OK; the exceptions are mentioned |
| BC27 | Transport pipelines: 15 m, 15 and 3 working days (decree of 21 September 1988, arts. 4, 5) | OK |
| BC27 | Flemish gas distribution (decree of 29 May 2026, arts. 42 to 53) | OK for the quoted articles |
| BC27 | Plan requests in Brussels and Wallonia; Walloon road-works decree of 2009, art. 34 | NOT CHECKED |
| BC39 | Flemish soil transport (VLAREBO arts. 173 to 200) | OK; arts. 160 and 166 NOT CHECKED |
| BC39 | Brussels soil (Brudalex 4.9.11 to 4.9.13) | OK |
| BC39 | Walloon soil (decree of 5 July 2018) | OK; art. 27 § 2 NOT CHECKED |
| BC39 | Dust (VLAREM II arts. 6.12.1 to 6.12.8) | OK |
| BC39 | Lowering groundwater: limits and classes (rubric 53, arts. 5.53.6.1.2, .3, .5) | Limits OK; return-to-ground duty missing: F5 |
| BC39 | Archaeological finds: Flanders 5.1.4, Brussels CoBAT 246, Wallonia D.73 and D.74 | OK; compensation rules only partly read |
| BC39 | Crusher rules (VLAREM 5.2.2.4bis), asbestos texts | NOT CHECKED |
| BC52 | Flemish waste (VLAREMA 4.3.2 in 2026 and 2027, 4.3.3, 5.2.16.3, 6.1.1.2, 7.2.1.1) | OK; note out of date: F11 |
| BC52 | Brussels waste (Brudalex 1.5, 1.6) | OK; ordinance art. 45 § 3 and Brudalex 1.4, 1.7, 3.7.1 NOT CHECKED |
| BC52 | Walloon waste (decree of 9 March 2023; decree of 27 May 2004) | OK; arts. 33 and 35 NOT CHECKED; the Walloon sorting list is unread and Flie says so |
| BC40 | Electrical checks (AREI Book 1 v07, section 6.5.2) | Intervals OK; the other sections cited NOT CHECKED |
| BC40, BC62 | Flemish EPB (Energy Decree 11.1.7, 11.1.8, 11.1.11) | OK for start declaration, twelve months and six years; the "first request" sentence of 11.1.11 was only partly read |
| BC40, BC62 | Walloon PEB (decree of 28 November 2013, arts. 20, 24, 26); Brussels PEB text | NOT CHECKED, apart from the opening of art. 20 |
| BC40 | Gas certificates, airtightness, Synergrid papers | NOT CHECKED |
| BC56 | Flemish monthly and quarterly lists (Energy Decree 4.1.18/2, 11.1/1.4) | OK; small gap: F14 |
| BC56 | Brussels notices (Brugel regulation 2.5, 3.25, 3.71) | FAULT: F7 |
| BC56 | Oil boiler bans in three regions | FAULT (not shown): F8 |
| BC56 | Walloon notices (charging point, 10 kVA form, 4 kW heat pump) | NOT CHECKED: the texts were not found in `legal-sources/` |
| BC57 | EU leak checks (Regulation (EU) 2024/573, arts. 4, 5, 7) | OK: thresholds, 12/6/3 months, doubling, recheck, 5 years |
| BC57 | Flemish boilers (decree of 8 December 2006, arts. 7, 8, 15) | OK |
| BC57 | Flemish cooling rules (VLAREM II 5.16.3.3, VLAREL 53/7) | FAULT (incomplete): F2 |
| BC57 | Brussels cooling and boiler rules | FAULT (incomplete): F3, F4 |
| BC57 | Walloon cooling and boiler rules | UNKNOWN: the texts could not be read, see section 3 |
| BC84 | Flemish pollution report (Soil Decree arts. 74 to 80) | OK: at once, 30 and 180 days, mayor or OVAM |
| BC84 | Brussels (ordinance of 5 March 2009, art. 4) | FAULT: F1 |
| BC84 | Wallonia (decree of 1 March 2018, art. 6; decree of 5 July 2018, art. 28) | UNSURE: F9 |
| BC87 | Walloon daily sign check (decree of 16 December 2020, arts. 2, 4) | OK |
| BC87 | Daily sign check elsewhere (ministerial decree of 7 May 1999) | OK as far as searched: no daily rule was found; not read in full |
| BC88 | Meter readings, consent above 10 m³/h, return before 15 March (VLAREM 5.53.6.1.2 and .3; water decree 4.2.x) | OK; silent when the capacity is unknown: F10 |
| all | Dutch and French against English | Compared only for the messages named in the findings; others NOT CHECKED |

## 2. Findings

### 09-F1, HIGH: Brussels spill, two of the three addressees are missing (BC84)
- **Where:** `pollution.tell.brussels.caused`, msg 10625 / 10803 / 10908; `pollution.tell.brussels.found`, msg 10626 / 10804 / 10910.
- **Flie says:** "Brussels: whoever caused it reports it to Brussels Environment as soon as possible." For pollution found: "tell the owner or operator of the land."
- **The text says** (`brussels-soil-ordinance-2009`, art. 4 § 2): "moet door degene die de gebeurtenis heeft veroorzaakt, zo spoedig mogelijk aangegeven worden bij het Instituut, de houders van zakelijke rechten, indien deze geïdentificeerd kunnen worden, en de exploitant van het betreffende terrein". For a find, § 1: "bij de houder van zakelijke rechten en de exploitant … of, als deze personen niet geïdentificeerd kunnen worden, bij het Instituut".
- **Why it differs:** a contractor who follows Flie after a spill informs only the authority. After a find it may inform one person where the text names two, and it is not told to go to Brussels Environment when they cannot be identified.
- **Tried to disprove:** the form can record "Operator or owner of the land" as told, but no line says that this is required. The source line (msg en 10641) says that Flie "does not decide whether something must be reported"; that does not tell the user that addressees are missing.
- **Correction:** "whoever caused it reports it as soon as possible to Brussels Environment, to the owners (holders of real rights) if they can be identified, and to the operator of the land." For a find: "tell the owner and the operator; if they cannot be identified, tell Brussels Environment."
- **Confidence:** high on the text; the severity is a judgement, because the authority itself is named.

### 09-F2, MEDIUM: Flemish cooling rules are not shown (BC57)
- **Where:** `maintenance.leak.*`, msg en 8113 to 8122; `maintenance.copy.note`, msg 8175 / 8316 / 8392.
- **Flie says:** only Regulation (EU) 2024/573 for leaks. The copy note says that the cooling company works out the relative leak loss "(VLAREL, art. 53/7); Flie does not".
- **The text says** (`flemish-vlarem-ii-1995-codex-2026-12-13`, art. 5.16.3.3 §§ 5 and 6; art. 6.8.1.2 for unclassified units): measures against a leak "uiterlijk binnen de veertien dagen na de vaststelling"; a recheck "binnen een maand na de herstelling maar niet op de dag van de herstelling zelf"; a loss of at most "5% per kalenderjaar". Above 10 % in two consecutive calendar years the unit goes out of service within twelve months, with written notice to the enforcement division within 14 days. § 3, 4° adds an inspection every five years for air conditioning above 70 kW. VLAREL art. 53/7, 4° has the company tell the owner in writing and propose measures when the limit is exceeded.
- **Why it differs:** the EU rules shown are right, but a Flemish user could take them for the whole duty.
- **Correction:** show a Flemish note with the 14 days, the recheck after the day of repair, 5 % and 10 %, and the written warning to the owner.
- **Confidence:** high on the text; medium on which small home units each paragraph covers.

### 09-F3, MEDIUM: Brussels cooling rules are not shown, and "no periodic check" can mislead (BC57)
- **Where:** `maintenance.leak.none`, msg 8115 / 8256 / 8331.
- **Flie says:** "With what is recorded, Regulation (EU) 2024/573 asks for no periodic leak check."
- **The text says:** the official guide of Brussels Environment (https://environnement.brussels/media/2496/download?inline, February 2025), which explains the decree of 29 November 2018, sets checks for classified units with other refrigerants too: yearly from 3 kg per circuit (6 kg if hermetically sealed), six-monthly from 30 kg, three-monthly from 300 kg. It also asks for a check at commissioning, after a repair or an added charge, and again within a month after a repair. The relative loss is at most 5 % per calendar year; above 10 % in two consecutive years the unit goes out of service.
- **Why it differs:** the sentence is true for the Regulation, but a propane or CO₂ unit in Brussels can still have a periodic check.
- **Correction:** add for Brussels: "Brussels has its own checks, also for other refrigerants such as propane and CO₂. Ask Brussels Environment."
- **Confidence:** medium. This is official guidance; the decree is a scanned copy that I did not read.

### 09-F4, MEDIUM: the Brussels boiler rule exists and can be read (BC57)
- **Where:** `maintenance.service.no-rule`, msg 8099 / 8240 / 8315.
- **Flie says:** "Flie does not hold a rule for boilers at this site: only the Flemish one is in Flie".
- **The text says** (Brussels decree of 21 June 2018, coordinated text published by Brussels Environment, https://environnement.brussels/media/17728/download?inline=, art. 2.2.1 § 2): "au minimum tous les deux ans pour les chaudières et les chauffe-eau alimentés par un combustible gazeux" and "au minimum tous les ans pour les chaudières alimentées par un combustible liquide ou solide". There is no 20 kW limit there. The certificate goes to Brussels Environment within 30 days (arts. 2.2.3 § 4 and 4.2.1, 11°).
- **Why it differs:** Flie is honest that it has no rule, but a Brussels installer gets no reminder of the interval or of the 30-day report.
- **Correction:** save the text and add a Brussels rule: gas every two years, water heaters included; oil and solid fuel every year; report within 30 days.
- **Confidence:** high for the text of November 2024; whether it changed since then is UNKNOWN (Justel asked for a CAPTCHA).

### 09-F5, MEDIUM: the groundwater card leaves out the duty to return water to the ground (BC39, BC88)
- **Where:** `siteWater.cascade`, msg 4471 / 4550 / 4593.
- **Flie says:** "In this order: pump less or return the water to the ground, use it, discharge it to surface water or a rainwater drain, and only then to the sewer."
- **The text says** (`flemish-vlarem-ii-1995-codex-2026-12-13`, art. 5.53.6.1.3 § 2, my summary): for a construction pit pumped for more than 30 days, if the water is clean enough, at least part of it goes back into the ground if an infiltration facility can be reached within 200 m (500 m for class 1 above six months). Above 30 days with the water table lowered by more than 6 m, at least 75 % goes back. § 5: no discharge to the sewer if surface water or a rainwater drain can be reached within 200 m.
- **Why it differs:** the card gives an order of preference where the text has fixed duties. The permit can say otherwise, and a transitional rule covers works permitted before 1 July 2025 and started by 31 December 2026.
- **Correction:** add one line with 30 days, 200 m and 75 %, and say that the card is a selection.
- **Confidence:** high.

### 09-F6, MEDIUM: Wallonia, the marked-out position needs a municipal decision before the start (BC16)
- **Where:** `startNotices.rule.wallonia-letter` and `.wallonia-notice`, msg 4913 / 4999 / 5044 and 4915 / 5001 / 5046; `frontend/src/app/pages/start-notices-rules.ts:91-103`.
- **Flie says:** two Walloon steps before a start: the letter fifteen days before, and the notice on site.
- **The text says** (`walloon-planning-code-codt-2016-fr`, art. D.IV.72, in force since 1 April 2024): "Le début des travaux relatifs aux constructions nouvelles, en ce compris l'extension de l'emprise au sol de constructions existantes, est subordonné à l'indication sur place de l'implantation validée par les soins du collège communal. La décision … est antérieure au jour prévu pour le commencement".
- **Why it differs:** for a new building or a larger footprint, works may not start before that decision. ADR 0036 (line 192) records this rule, but no message shows it (searched for the article number and "implantation").
- **Tried to disprove:** the hint says that Flie does not decide whether a notice applies, but it does not say that steps are missing.
- **Correction:** add to the Walloon letter line: "For a new building or a larger footprint, the municipality must first have approved the position marked out on site (CoDT, art. D.IV.72)."
- **Confidence:** high. The German-speaking Community has its own version of the article.

### 09-F7, MEDIUM: Brussels sheet leaves out "before installation" for solar panels and batteries (BC56)
- **Where:** `frontend/src/app/pages/installed-sheet-text.ts:74, 131, 187` (nl, fr, en), key `brussels-power`.
- **Flie says:** "The regulation names two moments: before it goes into service, and within thirty days after. Ask Sibelga which one applies".
- **The text says** (`brugel-electricity-technical-regulation-2026-nl`, art. 3.25 § 7): "Vóór de installatie van een gedecentraliseerde productie-eenheid informeren de netgebruiker, de installateur …"; art. 3.71 § 3 says the same for storage. Art. 2.5 § 1 names both moments Flie mentions, also for heat pumps and charging points, and lets the operator apply tariffs to a late notice.
- **Why it differs:** for panels and batteries there is a third, earlier moment. The sheet is printed after the installation, so the office also needs the line beforehand; the BC56 page says the ready-to-start note is not built.
- **Correction:** for panels and batteries write "before it is installed"; for the others advise the earlier moment, before service. Build the ready-to-start note.
- **Confidence:** high on the text; which moment of art. 2.5 prevails is a question for Brugel.

### 09-F8, MEDIUM: oil boiler bans are not shown, and the sheet says "We know no rule" (BC56)
- **Where:** `frontend/src/app/pages/installer-notices-rules.ts:308` and `installed-sheet-text.ts:82, 139, 195`.
- **Flie says**, for an oil boiler in Brussels or Wallonia: "We know no rule about this. Ask your region." In Flanders nothing says when an oil boiler may still be placed; the BC56 page says that this is not built.
- **The text says:**
  - Brussels (`brussels-air-climate-energy-code-2013`, art. 2.2.28 § 1): a liquid-fuel boiler installed from 1 June 2025 must be "uitsluitend aangedreven door een hernieuwbare vloeibare brandstof" and as efficient and clean as a gas condensing boiler. The government can set derogations (§ 2).
  - Flanders (`flemish-energy-decree-2009`, art. 11.1/1.3): none in new buildings or major energy renovations with a permit requested from 1 January 2022; a replacement only where no gas network can be reached.
  - Wallonia (`walloon-peb-decree-2013`, art. 71/1): a ban in existing buildings from 1 January 2031, and burner replacement allowed until 31 December 2034.
- **Why it differs:** the "no rule" line is about what the customer must declare, but beside an oil boiler it reads as if no rule exists. An installer could place a forbidden boiler without a warning.
- **Correction:** show a note when "oil boiler" is chosen, with the rule of the region, and change the sheet to "We found no declaration that you have to make. Your region limits the placing of oil boilers."
- **Confidence:** high on the texts. MEDIUM and not HIGH, because Flie does not say that placing is allowed.

### 09-F9, MEDIUM: Wallonia, the authorities to call are not named (BC84)
- **Where:** `pollution.tell.wallonia.caused` and `.found`, msg 10628 / 10806 / 10912 and 10630 / 10808 / 10914.
- **Flie says:** "whoever carries out the works tells the client, the operator or the guard of the land. Ask them who calls the authority."
- **The text says** (`walloon-soil-decree-2018`, art. 6): "De uitbater en degene die een terrein bewaakt … zijn ertoe gehouden … de ambtenaar belast met het toezicht onverwijld in te lichten, evenals het gemeentecollege".
- **Why it differs:** the contractor's own duty is right (decree of 5 July 2018, art. 28), but Flie does not say that there are two addressees and that the notice is immediate. A contractor in charge of the land may itself be the person who guards it.
- **Correction:** add "The operator or guard at once tells the supervising official and the municipal college (decree of 1 March 2018, art. 6)."
- **Confidence:** high on the text; whether a contractor is the guard is a legal question.

### 09-F10, MEDIUM: no warning when the pump capacity is not recorded (BC88)
- **Where:** `frontend/src/app/pages/site-log-rules.ts:244-256` (`isLarge`, `needsConsent`, `mayNeedReturn`).
- **Flie does:** the consent and the yearly return appear only when litres per hour is recorded and high enough. An empty capacity gives no line.
- **The text says** (water decree arts. 4.2.1.1.6 and 4.2.4.1; VLAREM art. 5.53.6.1.3 § 5): above 10 m³ per hour, discharge to a sewer with a treatment plant needs consent, and the levy return is due "voor 15 maart van elk heffingsjaar".
- **Why it differs:** silence looks like "nothing to do", and the user can miss 15 March.
- **Correction:** with an empty capacity show "Capacity not recorded: above 10 m³ per hour a consent and a return before 15 March may be needed."
- **Confidence:** high on the code; the thresholds themselves are right.

### 09-F11, LOW: the note on the 2027 Flemish waste list is out of date (BC52)
- **Where:** `waste.note.flemish-2027`, msg 7943 / 8084 / 8158; `frontend/src/app/pages/waste-rules.ts:119, 134`.
- **Flie says:** "Flie has only the text up to 2026."
- **The source:** `flemish-vlarema-art-4-3-2-2027-01-01` is saved, and `siteWaste.flanders.sort` already names glass wool, rock wool and bituminous roofing from 1 January 2027.
- **Correction:** replace the note with the three added kinds, or remove it. **Confidence:** high.

### 09-F12, LOW: the source line for Walloon pollution leaves out the decree of 1 March 2018, art. 6 (BC84)
- **Where:** msg en 10641, "Walloon decree of 5 July 2018, art. 28".
- **Correction:** add the article to the source line, together with F9. **Confidence:** high.

### 09-F13, LOW: some start terms have no countdown (BC16)
- **Where:** `frontend/src/app/pages/start-notices-rules.ts:65`; `startNotices.rule.gipod-entered`, msg 4907 / 4993 / 5038.
- **Flie does:** counts 28 days for GIPOD and says "the largest ones longer". The longer terms have no date: sixty days for projects above 50 m² (since 23 July 2026), and two or six months. The Brussels road-works notice has no line.
- **The text says** (`brussels-public-road-works-ordinance-2018`, art. 56 § 1): "ten laatste vijf werkdagen vóór de start van de bouwplaats" a start notice or a notice that the works are given up.
- **Correction:** name the terms in the message and add the Brussels notice. **Confidence:** high.

### 09-F14, LOW: the Fluvius list does not flag a missing first name (BC56)
- **Where:** `frontend/src/app/pages/installer-notices-rules.ts:172`: a gap appears only when both the name and the VAT number are missing.
- **The text says** (Flemish Energy Decision, art. 6.4/1.1, 3°): "de voor- en achternaam en het adres van de klant".
- **Correction:** for a private customer, ask for first and last name in the hint. **Confidence:** medium.

### 09-F15, LOW: the Flemish cooling articles still name the old EU Regulation (BC57)
- VLAREL and VLAREM II still refer to Regulation (EU) No 517/2014, which 2024/573 replaced. When F2 is built, cite both and say so. **Confidence:** high on the wording.

## 3. F-gas per region: where the known gap stands
- **EU:** settled; Flie's thresholds and intervals are right.
- **Flanders:** settled from saved texts (F2). What is missing is in Flie, not in the sources.
- **Brussels:** mostly settled from official guidance (F3), including the formula: the losses of a calendar year added up, divided by the nominal charge, starting again on 1 January. The decrees of 29 November 2018 and 22 March 2012 are still to be read.
- **Wallonia:** UNKNOWN. Two decrees of 12 July 2007 govern it: one on preventing pollution when installing and repairing cooling equipment, one with conditions for fixed cooling and heating installations. Wallex reset the connection four times from here, and Justel asked for a CAPTCHA, so I stopped. Flie should say that Wallonia has its own rules that Flie does not hold.
- **Walloon boilers:** UNKNOWN; the decree of 29 January 2009 settles the intervals.

## 4. Questions for a lawyer or an authority
1. Is a contractor who has the site under its control the "gebruiker" (Flanders) or "degene die een terrein bewaakt" (Wallonia), so that it must report pollution itself?
2. Brugel: in art. 2.5, which moment applies to heat pumps and charging points, before service or within thirty days after?
3. How are the Flemish references to Regulation 517/2014 read beside Regulation 2024/573?
4. Who is the operator of a heat pump in a private home for the leak rules, and does Brussels heading 132 cover private homes?
5. Who owes the levy and the return for site dewatering when the client holds the permit and the contractor pumps?
6. Brussels: which derogations from the 2025 oil boiler rule has the government set?
7. Wallonia: is the new technical regulation with notice of heat pumps from 4 kW in force?
