# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written. Digest-bearing claims and limitations remain intact and may contain prior reviewer commentary; never attest blindness after seeing such conclusions.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 15.4,
  "detail": "run by the remote factory executor at dd2fc10262920b7fcb78ae78549dd58ea8fb5b23"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.3,
  "detail": "run by the remote factory executor at dd2fc10262920b7fcb78ae78549dd58ea8fb5b23"
 }
]
```

## lk-14f76993-3116-4502-9c21-5377d7196ed4

- inputSha256: `bcd32427b2beddb621b91888c0e2299f90bf926ddf6e8c0426e9796d4ddfe713`
- dependencyDigests: `{}`
- passages: rsz-first-recruitment-reduction/p-9841dcaecd625a5d18945c4a (cited), rsz-first-recruitment-reduction/p-cc9a65f625a39ac31de4d5a7 (cited), rsz-first-recruitment-reduction/p-0554004cb249ebe2ca916014 (cited), rsz-first-recruitment-reduction/p-bc86ecf9ac0ce8338ea73792 (cited), rsz-first-recruitment-reduction/p-08a05630b6aa10605fe3f154 (cited), rsz-first-recruitment-reduction/p-49aed2f0fe685be000c06c75 (cited), rsz-first-recruitment-reduction/p-2bc021509c7fef497ddff53a (cited), rsz-first-recruitment-reduction/p-02c4f78611e4566afe337b19 (cited), rsz-first-recruitment-reduction/p-2c8233c2371651663c90b01b (cited), rsz-first-recruitment-reduction/p-5c6d9c1ef4f168a90d1c2d2b (cited), rsz-first-recruitment-reduction/p-498e993ec88d8c0ed4af380d (cited), rsz-first-recruitment-reduction/p-75fcdde9e0566e50485630a5 (context), contribution-reductions-royal-decree-2003-05-16/p-eb61fc235205d54108b266fa (context), contribution-reductions-royal-decree-2003-05-16/p-200fefb1ebc12c6d3d9d39a0 (cited), contribution-reductions-royal-decree-2003-05-16/p-d730f26018bd398a596fa90a (context), rsz-first-recruitment-reduction-2026-12-08/p-4988cb4e2c1ba3be62a65321 (context), rsz-first-recruitment-reduction-2026-12-08/p-a351f5cecdbdf5ca2ce22461 (cited), rsz-first-recruitment-reduction-2026-12-08/p-6172c50c733d31659d1f3712 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-14f76993-3116-4502-9c21-5377d7196ed4","kind":"obligation","title":"RSZ instructions 2026/4 (not law): the first-recruitment reduction needs no special formality; it is declared in the DmfA with reduction code (3315 for the 1st worker; 3324, 3333, 3342, 3352 and older G15/G16 codes for further ranks) and the right-opening date; the RSZ table for declarations before 2026/3 names block 90109 \"vermindering tewerkstelling\", the 2026/3 table names no block","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-first-recruitment-reduction","passageId":"p-cc9a65f625a39ac31de4d5a7","quote":"Geen bijzondere formaliteiten."},{"id":"e2","sourceId":"rsz-first-recruitment-reduction","passageId":"p-cc9a65f625a39ac31de4d5a7","quote":"3315 G20 - €3.100 Onbeperkt 3315 G21 - €2.000 Onbeperkt"},{"id":"e3","sourceId":"rsz-first-recruitment-reduction","passageId":"p-cc9a65f625a39ac31de4d5a7","quote":"3324 G14 - €1.550 5 KW 3324 G14 - €1.550 5 KW"},{"id":"e4","sourceId":"rsz-first-recruitment-reduction","passageId":"p-bc86ecf9ac0ce8338ea73792","quote":"De doelgroepvermindering voor eerste aanwervingen wordt aangegeven in blok 90109 \"vermindering tewerkstelling\" met volgende gegevens:"},{"id":"e5","sourceId":"rsz-first-recruitment-reduction","passageId":"p-bc86ecf9ac0ce8338ea73792","quote":"Vanaf 2024 G20 (3100€) onbeperkt in de tijd 3315 / ja Datum van aanwerving van de 1ste werknemer die het recht op de vermindering heeft geopend"},{"id":"e6","sourceId":"rsz-first-recruitment-reduction","passageId":"p-bc86ecf9ac0ce8338ea73792","quote":"3360 G15 - €1.050 9 KW 3360 G15 - €1.050 9 KW"},{"id":"e7","sourceId":"rsz-first-recruitment-reduction","passageId":"p-08a05630b6aa10605fe3f154","quote":"Datum van aanwerving van de 2de werknemer die het recht op de vermindering heeft geopend"},{"id":"e8","sourceId":"rsz-first-recruitment-reduction","passageId":"p-49aed2f0fe685be000c06c75","quote":"Datum van aanwerving van de 3de werknemer die het recht op de vermindering heeft geopend"},{"id":"e9","sourceId":"rsz-first-recruitment-reduction","passageId":"p-2bc021509c7fef497ddff53a","quote":"Datum van aanwerving van de 4de werknemer die het recht op de vermindering heeft geopend"},{"id":"e10","sourceId":"rsz-first-recruitment-reduction","passageId":"p-02c4f78611e4566afe337b19","quote":"Datum van aanwerving van de 5de werknemer die het recht op de vermindering heeft geopend"},{"id":"e11","sourceId":"rsz-first-recruitment-reduction","passageId":"p-2c8233c2371651663c90b01b","quote":"Vanaf 2017"},{"id":"e12","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5c6d9c1ef4f168a90d1c2d2b","quote":"Datum van aanwerving van de 6de werknemer die het recht op de vermindering heeft geopend"},{"id":"e13","sourceId":"rsz-first-recruitment-reduction","passageId":"p-498e993ec88d8c0ed4af380d","quote":"* te kiezen uit 20 kwartalen vanaf de aanwerving van de werknemer die het recht op de vermindering geopend heeft."},{"id":"e14","sourceId":"rsz-first-recruitment-reduction","passageId":"p-498e993ec88d8c0ed4af380d","quote":"1 in blok 90110 \"vermindering werknemerslijn\""},{"id":"e15","sourceId":"rsz-first-recruitment-reduction","passageId":"p-498e993ec88d8c0ed4af380d","quote":"Bij aangifte via de webtoepassing worden de verminderingen automatisch berekend als ze worden aangeduid."},{"id":"e16","sourceId":"rsz-first-recruitment-reduction","passageId":"p-49aed2f0fe685be000c06c75","quote":"3333"},{"id":"e17","sourceId":"rsz-first-recruitment-reduction","passageId":"p-2bc021509c7fef497ddff53a","quote":"3342"},{"id":"e18","sourceId":"rsz-first-recruitment-reduction","passageId":"p-02c4f78611e4566afe337b19","quote":"3352"},{"id":"e19","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5c6d9c1ef4f168a90d1c2d2b","quote":"3361"},{"id":"e20","sourceId":"rsz-first-recruitment-reduction","passageId":"p-bc86ecf9ac0ce8338ea73792","quote":"Voor 2026/3 :"},{"id":"e21","sourceId":"rsz-first-recruitment-reduction","passageId":"p-cc9a65f625a39ac31de4d5a7","quote":"Vanaf 2026/3 :"},{"id":"e22","sourceId":"rsz-first-recruitment-reduction","passageId":"p-cc9a65f625a39ac31de4d5a7","quote":"3324 G1 - €1.000 12 KW"},{"id":"e23","sourceId":"rsz-first-recruitment-reduction","passageId":"p-0554004cb249ebe2ca916014","quote":"3333 G1 - €1.000 12 KW"},{"id":"e24","sourceId":"rsz-first-recruitment-reduction","passageId":"p-0554004cb249ebe2ca916014","quote":"3342 G1 - €1.000 12 KW"},{"id":"e25","sourceId":"rsz-first-recruitment-reduction","passageId":"p-0554004cb249ebe2ca916014","quote":"3352 G1 - €1.000 12 KW"},{"id":"e26","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"De werkgever geniet voor één fysieke persoon een forfaitaire vermindering G1 voor maximaal 12 kwartalen op te nemen binnen de 20 kwartalen te rekenen vanaf het kwartaal waarin de werkgever voor het eerst recht had op deze doelgroepvermindering."},{"id":"e27","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"2° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum twee werknemers in dienst heeft."},{"id":"e28","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"Deze vermindering kan slechts toegepast worden als in de loop van het kwartaal minstens 2, respectievelijk 3, 4 en 5, werknemers tegelijkertijd werkzaam geweest zijn"},{"id":"e29","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"kunnen maar genoten worden indien de betrokken werkgever in het betrokken kwartaal gelijktijdig minstens n werknemers tewerkstelt en de bijkomende tewerkstelling minstens één maand na de datum van indiensttreding aanhoudt."},{"id":"e30","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-a351f5cecdbdf5ca2ce22461","quote":"4de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023"},{"id":"e31","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-a351f5cecdbdf5ca2ce22461","quote":"5de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023"},{"id":"e32","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-a351f5cecdbdf5ca2ce22461","quote":"of DBR ≥ 01/07/2026"},{"id":"e33","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-a351f5cecdbdf5ca2ce22461","quote":"6de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023"}],"actor":{"text":"Employer (or its social secretariat) declaring the first-recruitment reduction in the quarterly DmfA.","evidenceIds":["e4"]},"action":{"text":"Declares the reduction, without any special formality, in the DmfA with the reduction code for the rank and the start date of the right (the hiring date of the worker who opened it): code 3315 for the 1st worker; 3324 to 3326 for the 2nd; 3333/3334 for the 3rd; 3342/3343 for the 4th; 3352/3353 for the 5th; 3360/3361 for the 6th (older rights only). For rights opened from 1 July 2026 the table gives one code per rank for the 2nd to 5th worker: 3324, 3333, 3342 and 3352 (G1, EUR 1,000, 12 quarters); 3325, 3326, 3334, 3343 and 3353 belong to rights opened before that date. The block is named only in the RSZ table headed 'Voor 2026/3' (block 90109 \"vermindering tewerkstelling\"); the table headed 'Vanaf 2026/3' gives the codes and forfaits without naming a block. A footnote marked 1 refers to block 90110 \"vermindering werknemerslijn\" (worker-line reduction).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e12","e14","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25"]},"conditions":[{"text":"For the 2nd and later ranks the quarters are chosen within 20 quarters from the hire of the worker who opened the right. For rights opened from 1 July 2026 the reduction applies in at most 12 of those quarters, and only in quarters in which at least n workers (2 to 5, by rank) are employed at the same time (RSZ instructions; also art. 16, § 1, 2° to 5°, of the royal decree of 16 May 2003); for older rights the number of quarters per code is in the table. By law the additional employment must also last at least one month after the date of hire, otherwise the reduction for the 2nd to 5th worker cannot be enjoyed (royal decree of 16 May 2003, art. 16, § 7; see lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba).","evidenceIds":["e13","e26","e27","e28","e29"]},{"text":"Per the RSZ table the codes for the 4th and 5th worker apply only to rights with a start date from 1 January 2016 to 31 December 2023 or from 1 July 2026, and those for the 6th worker only to rights with a start date from 1 January 2016 to 31 December 2023. No 4th- or 5th-worker right opens for a hire from 1 January 2024 to 30 June 2026.","evidenceIds":["e30","e31","e32","e33"]}],"exceptions":[{"text":"When the declaration is made through the RSZ web application, the reductions are calculated automatically once they are ticked.","evidenceIds":["e15"]}],"timing":[{"text":"The table distinguishes rights by start date (from 2016, from 2017, from 2024, before and from 1 July 2026); the new codes and forfaits apply from DmfA quarter 2026/3.","evidenceIds":["e2","e5","e11"]}],"limitations":["Research package rq-9b3086f45a0bfc94b754bba57be7d3bd. Passages p-cc9a65f625a39ac31de4d5a7, p-bc86ecf9ac0ce8338ea73792, p-08a05630b6aa10605fe3f154, p-49aed2f0fe685be000c06c75, p-2bc021509c7fef497ddff53a, p-02c4f78611e4566afe337b19, p-2c8233c2371651663c90b01b, p-5c6d9c1ef4f168a90d1c2d2b and p-498e993ec88d8c0ed4af380d (DmfA tables, lines 381-569).","Source: RSZ administrative instructions for the DmfA, edition 2026/4, chapter on the first-recruitment target-group reduction (text-only snapshot). This is an administrative instruction of the social security office, not legislation; it explains the Programme Act (I) of 24 December 2002 (archived in consolidated form as programme-act-i-2002-12-24; see arts. 336 and 342 to 344), the Act of 16 October 2023 on various social security provisions (not archived) and the Programme Act of 30 May 2026 (archived as programme-act-2026; arts. 103 to 108 amend the reduction from 1 July 2026, see lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab). The royal decree of 16 May 2003 is archived in consolidated form (contribution-reductions-royal-decree-2003-05-16, text updated to 7 July 2026); its art. 16, as amended by the royal decree of 30 June 2026, grants the reductions for workers hired from 1 July 2026. The transitional rules under Programme Act 2026 art. 107 were not found in the archive.","The snapshot is a flattened text export: tables are split into one cell per line and the order of some blocks is mixed (for example the end of the list of excluded workers appears in passage p-7db3218b2ecef5924e28cb03 after a worked example). Quotes are taken within single lines.","The tables were checked on 8 December 2026 against the live RSZ page, archived as rsz-first-recruitment-reduction-2026-12-08 (same 2026/4 text, apart from spacing and page navigation; its extraction keeps the table rows in order). Codes: 1st worker 3315 (rights from 1 January 2016; G20, EUR 3,100, in the situation before 1 July 2026, shown as 'Vanaf 2024' in the 'Voor 2026/3' table, and G21, EUR 2,000, from 1 July 2026, both unlimited in time); 2nd worker 3324/3325/3326; 3rd 3333/3334; 4th 3342/3343; 5th 3352/3353; 6th 3360/3361 (rights opened 2016-2023 only). The cost intervention for a social secretariat (EUR 36.45) is computed by RSZ outside the DmfA; its code is extracted as '20011', read as 2001 with footnote marker 1. The footnote marker '1 in blok 90110' indicates the employment-line reduction block. Block numbers and codes were not checked against the DmfA glossary.","For Flie: Flie does not compute DmfA reductions; these rules matter for payroll-export reconciliation and for showing an administrator which hire may open which reduction rank. Any value shown is the company's or its social secretariat's, not a Flie determination.","LR5 improvement 2026-12-11: block 90109 is no longer presented as the current block: the archived RSZ text names it under the heading 'Voor 2026/3' only; the 'Vanaf 2026/3' table keeps the codes without naming a block. Which block applies from 2026/3 is not stated in the archived texts and was not checked against the DmfA glossary (not archived; unknown).","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e

- inputSha256: `e4654fe826f944fdbf3df24400f79064ca12f232ced45b7a476c9e24b9c17ea6`
- dependencyDigests: `{}`
- passages: rsz-first-recruitment-reduction/p-c296d8562e725d52906fce08 (cited), rsz-first-recruitment-reduction/p-f3f853a046224e55715f4d22 (cited), rsz-first-recruitment-reduction/p-42094ae3fe9bbe765188d735 (cited), rsz-first-recruitment-reduction/p-5a850e48d5dcf47b7a707de7 (context), rsz-first-recruitment-reduction/p-7db3218b2ecef5924e28cb03 (context), rsz-first-recruitment-reduction/p-48c21a68a699fcd695096989 (cited), rsz-first-recruitment-reduction/p-c8581a6b2f190570fb5abe80 (context), contribution-reductions-royal-decree-2003-05-16/p-eb61fc235205d54108b266fa (context), contribution-reductions-royal-decree-2003-05-16/p-200fefb1ebc12c6d3d9d39a0 (cited), contribution-reductions-royal-decree-2003-05-16/p-d730f26018bd398a596fa90a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e","kind":"definition","title":"RSZ instructions 2026/4 (not law): first-recruitment reduction is not tied to a worker: the employer chooses each quarter the worker (non-overlapping employment lines) for a rank; the 1st-worker right lapses after 12 consecutive months without an eligible worker, while an nth-worker right can still be used within its 20 quarters while a balance of quarters remains","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"De vermindering is niet gebonden aan een bepaalde werknemer. De werkgever kan dus elk kwartaal opnieuw kiezen voor welke werknemer hij de vermindering toepast."},{"id":"e2","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"zolang de tewerkstellingslijn waarop de vermindering wordt toegepast, niet overlapt met een andere tewerkstellingslijn waarop ze reeds wordt toegepast"},{"id":"e3","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"De indienstname van de 1ste werknemer opent het recht van de werkgever op deze doelgroepvermindering voor één werknemer voor onbepaalde tijd."},{"id":"e4","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"Als echter, gedurende 12 openeenvolgende maanden er geen werknemers in dienst zijn die in aanmerking komen, vervalt het recht en moet terug aan de beginvoorwaarden voldaan zijn."},{"id":"e5","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"De indienstname van de nde werknemer opent voor een periode van 20 kwartalen met ingang van het kwartaal van indienstneming"},{"id":"e6","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"kan dat recht in tegenstelling tot het recht op de vermindering voor een 1ste, terug worden opgenomen na afloop van deze 12 maanden zolang de periode van 20 kwartalen niet verstreken zijn"},{"id":"e7","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"Een volgende periode van 20 kwartalen kan enkel beginnen na een periode van 12 opeenvolgende maanden gedurende welke niet meer dan (n - 1) werknemers tegelijkertijd in dienst zijn geweest."},{"id":"e8","sourceId":"rsz-first-recruitment-reduction","passageId":"p-42094ae3fe9bbe765188d735","quote":"de vermindering voor een nde werknemer gekoppeld blijft aan de juridische entiteit bij wie de rechtopenende werknemer in dienst is getreden."},{"id":"e9","sourceId":"rsz-first-recruitment-reduction","passageId":"p-42094ae3fe9bbe765188d735","quote":"met flexi-werknemers (ongeacht de notie FL in de DmfA) en gelegenheidswerknemers in de horeca geen rekening meer wordt gehouden"},{"id":"e10","sourceId":"rsz-first-recruitment-reduction","passageId":"p-42094ae3fe9bbe765188d735","quote":"Een exacte datum 'opening recht' is noodzakelijk om de verminderingen correct te kunnen uitvoeren."},{"id":"e11","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"kan vanaf 1 januari 2022 de nieuwe werknemer de vermindering die toegepast kon worden op de uit dienst getreden werknemer, verderzetten"},{"id":"e12","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"en er nog een saldo rechtopenende kwartalen beschikbaar is."},{"id":"e13","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"De verminderingen voor de 2de, 3de, 4de en 5de werknemer kunnen gedurende 12 kwartalen toegepast worden binnen een periode van 20 kwartalen."},{"id":"e14","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"in zoverre tijdens het betreffende kwartaal minstens n werknemers tegelijkertijd bij de werkgever tewerkgesteld zijn of zijn geweest."},{"id":"e15","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum twee werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren"},{"id":"e16","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"Voor rechten met begindatum vanaf 1 januari 2024 en vóór 1 juli 2026 gelden eveneens overgangsmaatregelen."},{"id":"e17","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"kunnen maar genoten worden indien de betrokken werkgever in het betrokken kwartaal gelijktijdig minstens n werknemers tewerkstelt en de bijkomende tewerkstelling minstens één maand na de datum van indiensttreding aanhoudt."},{"id":"e18","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"kunnen telkens maar voor één werknemer per simultane technische bedrijfseenheid genoten worden."},{"id":"e19","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"De bepaling van het vorige lid is niet van toepassing op de vóór 1 januari 2022 reeds aangevatte verminderingen voor simultane technische bedrijfseenheden die als dusdanig bestonden op 1 januari 2022."}],"actor":{"text":"Employer with an open first-recruitment reduction right.","evidenceIds":["e1"]},"action":{"text":"May choose each quarter to which worker it applies the reduction for a given rank, including successive workers in the same quarter, as long as the employment lines on which that rank is applied do not overlap; the worker who opened the right need no longer be employed.","evidenceIds":["e1","e2","e11"]},"conditions":[{"text":"An exact 'right opening' date is needed to apply the reductions correctly; an nth-worker reduction stays tied to the legal entity where the right-opening worker was hired; flexi-job workers and occasional hospitality workers neither open a right nor count.","evidenceIds":["e8","e9","e10"]},{"text":"Law: each reduction can be enjoyed for only one worker per simultaneous technical business unit, except for reductions already started before 1 January 2022 in units that existed as such on 1 January 2022 (royal decree of 16 May 2003, art. 16, § 4).","evidenceIds":["e18","e19"]}],"exceptions":[{"text":"The 1st-worker right, opened for an unlimited time, lapses if for 12 consecutive months no eligible worker is employed; the initial conditions must then be met again. An nth-worker right can be resumed after more than 12 months without n workers as long as its 20 quarters have not expired and a balance of unused quarters is still available.","evidenceIds":["e3","e4","e5","e6","e12"]}],"timing":[{"text":"An nth-worker right runs for 20 quarters from the quarter of hire. For rights opened from 1 July 2026 the reduction can be applied in at most 12 of those 20 quarters (also royal decree of 16 May 2003, art. 16, § 1, 2° to 5°, law); older rights follow transitional schemes (lk-d993ccb1-e6a9-4b31-9bed-ed0703845710). It applies only in a quarter in which at least n workers are or were employed at the same time. By law the additional employment must also last at least one month after the date of hire, otherwise the reduction for the 2nd to 5th worker cannot be enjoyed (royal decree of 16 May 2003, art. 16, § 7; see lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba). A new 20-quarter period can start only after 12 consecutive months with no more than n-1 workers at the same time. Replacement of a departed worker on the same reduction is allowed from 1 January 2022.","evidenceIds":["e5","e7","e11","e13","e14","e15","e16","e17"]}],"limitations":["Research package rq-9b3086f45a0bfc94b754bba57be7d3bd. Passages p-f3f853a046224e55715f4d22, p-c296d8562e725d52906fce08 and p-42094ae3fe9bbe765188d735.","Source: RSZ administrative instructions for the DmfA, edition 2026/4, chapter on the first-recruitment target-group reduction (text-only snapshot). This is an administrative instruction of the social security office, not legislation; it explains the Programme Act (I) of 24 December 2002 (archived in consolidated form as programme-act-i-2002-12-24; see arts. 336 and 342 to 344), the Act of 16 October 2023 on various social security provisions (not archived) and the Programme Act of 30 May 2026 (archived as programme-act-2026; arts. 103 to 108 amend the reduction from 1 July 2026, see lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab). The royal decree of 16 May 2003 is archived in consolidated form (contribution-reductions-royal-decree-2003-05-16, text updated to 7 July 2026); its art. 16, as amended by the royal decree of 30 June 2026, grants the reductions for workers hired from 1 July 2026. The transitional rules under Programme Act 2026 art. 107 were not found in the archive. The text was confirmed unchanged against the live page on 8 December 2026 (archived as rsz-first-recruitment-reduction-2026-12-08; same words apart from spacing and page navigation).","The snapshot is a flattened text export: tables are split into one cell per line and the order of some blocks is mixed (for example the end of the list of excluded workers appears in passage p-7db3218b2ecef5924e28cb03 after a worked example). Quotes are taken within single lines.","For Flie: Flie does not compute DmfA reductions; these rules matter for payroll-export reconciliation and for showing an administrator which hire may open which reduction rank. Any value shown is the company's or its social secretariat's, not a Flie determination.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e

- inputSha256: `4e9fbdeaf418750a6ab3e9ce03d11faef58413c78d6c556089d876723d94d07b`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-462b5b246adc111b2f362f4f (context), royal-decree-2014-02-11/p-ee15cf39e84629e515719c78 (cited), royal-decree-2014-02-11/p-71cb68001458447a03c3279a (context), royal-decree-2014-02-11/p-4e854163fe3416e25ad9ebc5 (context), royal-decree-2014-02-11/p-e58022b4c58a122767dd15ac (cited), royal-decree-2014-02-11/p-18f3c1f7dec3f33eac8340dd (context), cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (context), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (cited), cleaning-attendance-royal-decree-2024/p-287fe3173ff59e845a0b5e40 (context), cleaning-attendance-royal-decree-2024/p-8c5b538aa5e08c9402fbac7e (context), cleaning-attendance-royal-decree-2024/p-273e8ffee38d7aad92867bb5 (cited), cleaning-attendance-royal-decree-2024/p-598e2e53e1da91a14f50da5c (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e","kind":"obligation","title":"Royal decree 11 February 2014 art. 2: requirements for the on-site registration device","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-ee15cf39e84629e515719c78","quote":"Het registratieapparaat maakt het mogelijk de gegevens online elektronisch door te sturen"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-ee15cf39e84629e515719c78","quote":"Het apparaat in kwestie kan verbonden zijn met een systeem van geolokalisatie."},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-ee15cf39e84629e515719c78","quote":"Het apparaat communiceert uitsluitend via een toegangskanaal dat is beveiligd door de identificatie- en authenticatieprocedures van de Rijksdienst voor Sociale Zekerheid"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-ee15cf39e84629e515719c78","quote":"De elektronische aanwezigheidsregistratie kan worden uitgevoerd via meerdere interactieve elektronische applicaties die door voornoemde Rijksdienst ter beschikking worden gesteld."},{"id":"e5","sourceId":"royal-decree-2014-02-11","passageId":"p-ee15cf39e84629e515719c78","quote":"Het registratieapparaat moet de niet-falsificatie van de gegevens en de veiligheid van de via het registratiemiddel ingezamelde informatie garanderen."},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"Inwerkingtreding : 1 april 2014"},{"id":"e7","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-1f28e9376a85a3ca085e3fd0","quote":"Dit besluit treedt in werking op 1 september 2024."},{"id":"e8","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-273e8ffee38d7aad92867bb5","quote":"Art. 4. Het registratieapparaat maakt het mogelijk de gegevens online elektronisch door te sturen"},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e11","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e12","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e13","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e14","sourceId":"royal-decree-2014-02-11","passageId":"p-ee15cf39e84629e515719c78","quote":"De gegevens die tijdelijk in het apparaat kunnen worden opgeslagen vormen geen bewijs van de correcte registratie van de aanwezigheid van een bepaalde persoon op de arbeidsplaats."},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e16","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"De Koning kan het bedrag bedoeld in het eerste lid wijzigen."}],"actor":{"text":"On-site presence registration device.","evidenceIds":["e1"]},"action":{"text":"Must transmit data online electronically, communicate only through a channel secured by RSZ or FOD ICT identification and authentication, and guarantee non-falsification of data and security of collected information; registration may be done through several interactive applications made available by RSZ.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"Applies only within section 4 of chapter V of the Welfare Act, which this decree implements: temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (art. 31bis, § 2; the King may change the amount; see lk-35dba91e-200a-4627-ae4d-00bff61477f4). On a site below that amount this requirement does not apply.","evidenceIds":["e15","e16"]},{"text":"The device may be linked to a geolocation system (permissive, not required).","evidenceIds":["e2"]},{"text":"Data that can be stored temporarily in the device are no proof that a person's presence on the workplace was correctly registered.","evidenceIds":["e14"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) the section of the Welfare Act that this decree implements does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969 (scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). For them the royal decree of 15 May 2024, in force since 1 September 2024, sets its own, similarly worded requirements for the device (art. 4). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e9","e10","e11","e12","e13","e8","e7"]}],"limitations":["Read from the archived Justel consolidated text of the royal decree of 11 February 2014, updated only to 19 December 2022. The amending royal decree of 16 September 2026 (royal-decree-2026-09-16, in force 1 January 2027) amends arts. 1, 4, 7, 8, 9 and 11, repeals art. 10 and does not amend art. 2; it removes anticipatory registration and makes RSZ's receipt timestamp the registration time. From the same date the Welfare Act, as amended by the Programme Act of 30 May 2026, requires registration of arrival and departure. Verify the version in force for each date.","Geolocation here is optional for the device; Flie's no-continuous-tracking constraint is unaffected. Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e6"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation (updated to 19 December 2022); the royal decree of 16 September 2026 does not amend this article; other amendments after 19 December 2022 were not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3a1a1a63-7bd5-411f-be27-e567c85388bf

- inputSha256: `fee2eb5cbaff121739329791d5d28c12bb0134500955bd6cb823925c0b5dd65a`
- dependencyDigests: `{}`
- passages: royal-decree-2024-07-17/p-a05a4fff5edb6230f38cdfd0 (context), royal-decree-2024-07-17/p-6103db8a5140ebf49e5a18b8 (cited), royal-decree-2024-07-17/p-f5ec7d25df20e7e7089cc217 (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (cited), council-of-state-advice-74803-programme-act-2023/p-f992c62a2b92c740ee55c643 (context), council-of-state-advice-74803-programme-act-2023/p-ecee34de15814329a7994ff8 (cited), council-of-state-advice-74803-programme-act-2023/p-181609fd1262ce9958ac057a (context), rsz-withholding-contractors-clients-notice/p-1d100a31c61619d1b7775d90 (context), rsz-withholding-contractors-clients-notice/p-336c6516056c7f964822f266 (cited), rsz-withholding-contractors-clients-notice/p-40118ea9112b643eccb7f27c (context), council-of-state-advice-74803-programme-act-2023/p-672c8645bcf0dc854d00719b (context), council-of-state-advice-74803-programme-act-2023/p-f42a146fc079ef5174cdaa99 (cited), council-of-state-advice-74803-programme-act-2023/p-461586df1deccabf0f24ccc9 (context), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (cited), royal-decree-38-1967/p-0816f0ee3c579c91e09a22ad (context), royal-decree-38-1967/p-128cadafd96d426933a3f9ca (cited), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context), programme-act-2023-12-22/p-9456777709dcfcc56f039770 (context), programme-act-2023-12-22/p-c9a192b1149e2e4c883e550f (cited), programme-act-2023-12-22/p-5294aead765ac16d3fcd1313 (context), programme-act-2023-12-22/p-952817f3cc0f16228b7eb2d4 (context), programme-act-2023-12-22/p-23d186a4b7dc169a2794c7f9 (cited), programme-act-2023-12-22/p-b42e1df68b467648f98073f6 (cited), programme-act-2023-12-22/p-79932ee0d71129741260fe12 (cited), royal-decree-2024-07-17/p-443122627e71cf3172e5c7c5 (context), royal-decree-2024-07-17/p-f0991cc899676379ce52ffa8 (cited), royal-decree-2024-07-17/p-125f455513a26d5cf6a4e462 (context), programme-act-2023-12-22/p-094699b71f8780533071e873 (context), programme-act-2026/p-6d3df61857b34ccc5971cbf7 (context), programme-act-2026/p-dc87e38539ba4a87762e31f5 (cited), programme-act-2026/p-68630e150f3dac5bd771768c (context), rsvz-withholding/p-3affbc604c201fc2c9a6870d (context), rsvz-withholding/p-fc4f6ce8d1e9452c02bf26cd (cited), rsvz-withholding/p-afb09957dc88331aaa99ce81 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3a1a1a63-7bd5-411f-be27-e567c85388bf","kind":"financial","title":"Royal decree no. 38, art. 15/1 (summarised in the report to the King): a principal or contractor withholds 15% of the amount owed excl. VAT when the public RSVZ database shows the (sub)contractor with self-employed social debts at payment","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2024-07-17","passageId":"p-6103db8a5140ebf49e5a18b8","quote":"Artikel 15/1 voert een inhoudingsplicht in voor opdrachtgevers en aannemers in de bouw- en de schoonmaaksector. Bij de betaling van facturen dienen zij 15% van het verschuldigde factuurbedrag in te houden en dit bedrag door te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, indien blijkt dat de (onder)aannemer schulden heeft in het sociaal statuut."},{"id":"e2","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"is verplicht bij die betaling 15 pct. van het door hem"},{"id":"e3","sourceId":"council-of-state-advice-74803-programme-act-2023","passageId":"p-ecee34de15814329a7994ff8","quote":"wordt de bedoelde inhouding niet beperkt tot het bedrag van de schulden van de aannemer of de"},{"id":"e4","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-336c6516056c7f964822f266","quote":"De wetgeving inzake de verplichting tot inhouding op factuur voor sociale schulden van zelfstandigen"},{"id":"e5","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-336c6516056c7f964822f266","quote":"voorziet geen beperking."},{"id":"e6","sourceId":"council-of-state-advice-74803-programme-act-2023","passageId":"p-f42a146fc079ef5174cdaa99","quote":"Bij deze afdeling zijn geen bijkomende opmerkingen te maken."},{"id":"e7","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969"},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"op het ogenblik van de betaling, werd vastgesteld, op basis van de"},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-128cadafd96d426933a3f9ca","quote":"De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving"},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de som van deze bedragen niet meer bedraagt dan 558,55"},{"id":"e11","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover er in hoofde van de schuldenaar reeds een schuld bestaat"},{"id":"e12","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken"},{"id":"e13","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"maximaal 5.000 euro"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e15","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>"},{"id":"e16","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"uitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e17","sourceId":"programme-act-2023-12-22","passageId":"p-c9a192b1149e2e4c883e550f","quote":"Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024."},{"id":"e18","sourceId":"programme-act-2023-12-22","passageId":"p-23d186a4b7dc169a2794c7f9","quote":"HOOFDSTUK 1. - Register en werkende vennoten en helpers en inhoudingsplicht voor zelfstandigen"},{"id":"e19","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"In hoofdstuk II van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen wordt een artikel 15/1 ingevoegd"},{"id":"e20","sourceId":"royal-decree-2024-07-17","passageId":"p-f0991cc899676379ce52ffa8","quote":"Dit besluit treedt in werking op dezelfde dag als Hoofdstuk 1 van Titel 5 van de programmawet van 22 december 2023."},{"id":"e21","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"op basis van een voor het publiek"},{"id":"e22","sourceId":"royal-decree-38-1967","passageId":"p-128cadafd96d426933a3f9ca","quote":"publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting."},{"id":"e23","sourceId":"programme-act-2023-12-22","passageId":"p-79932ee0d71129741260fe12","quote":"De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2."},{"id":"e24","sourceId":"programme-act-2026","passageId":"p-dc87e38539ba4a87762e31f5","quote":"1° paragraaf 4 wordt vervangen als volgt:"},{"id":"e25","sourceId":"rsvz-withholding","passageId":"p-fc4f6ce8d1e9452c02bf26cd","quote":"een jaarlijks geïndexeerde drempelwaarde (vastgelegd op 2.647,00 euro voor het referentiejaar 2026)."}],"actor":{"text":"A principal (opdrachtgever) or contractor that pays part or all of the price for works within art. 30bis, § 1, 1°, a) of the Act of 27 June 1969 (art. 15/1, §§ 1 and 6, of royal decree no. 38) to a contractor or subcontractor; the report to the King summarises this as principals and contractors in the construction and cleaning sectors.","evidenceIds":["e1","e2","e7"]},"action":{"text":"At that payment, withhold 15% of the amount it owes, excluding VAT, and pay it to RSVZ under the rules set by the King (art. 15/1, § 6); the report to the King's wording is '15% van het verschuldigde factuurbedrag'.","evidenceIds":["e1","e2"]},"conditions":[{"text":"At the moment of payment it was established that the contractor or subcontractor has social debts (art. 15/1, § 6). For a principal paying a contractor, the first paragraph of § 6 says this is established on the basis of 'the publicly accessible database referred to in § 4' (wording within the [2] markers of the Act of 30 May 2026); for a contractor paying a subcontractor, the second paragraph still reads 'on the basis of a publicly accessible database', without the § 4 reference. § 4 gives the database in which RSVZ lists debtors evidential value for the § 6 duty. The report to the King's broader wording ('indien blijkt dat de (onder)aannemer schulden heeft in het sociaal statuut') is a summary, not the trigger.","evidenceIds":["e8","e21","e22","e15","e2","e1"]},{"text":"Under § 4 as worded since its amendment by the Act of 30 May 2026 (the whole paragraph is within the [2] markers; Justel annotation 'Inwerkingtreding : 11-06-2026'; the earlier wording, in art. 65 of the Programme Act of 22 December 2023, had the same notice and fifteen-day rule, referred to the publicly accessible database 'bedoeld in paragraaf 2' and did not mention its evidential value): RSVZ lists a contractor or subcontractor in that database only after notifying it of its social debts (registered mail or another means guaranteeing date and delivery) and only if, within fifteen calendar days of the notice, it has neither paid them nor concluded a payment plan with its social insurance fund; it is no longer shown as a debtor once it has no social debts.","evidenceIds":["e9","e22","e15","e23","e24"]},{"text":"Not counted as social debts (art. 15/1, § 1, 5°, second paragraph): amounts totalling no more than EUR 558.55 (base amount in the law, to be indexed; for 2026 RSVZ guidance gives EUR 2,647.00, see the quantities); amounts whose payment term has not expired when RSVZ checks; amounts under a correctly respected payment plan with the social insurance fund or the bailiff; and amounts of a debtor who already has a debt as referred to in arts. 30bis or 30ter of the Act of 27 June 1969 and in art. 55 WMGI.","evidenceIds":["e10","e11","e25","e13"]}],"exceptions":[{"text":"Art. 15/1 does not apply to a natural-person principal who has the works carried out exclusively for private purposes (art. 15/1, § 7).","evidenceIds":["e12","e16"]}],"timing":[{"text":"At each payment of part or all of the price; the database status at the moment of payment counts (art. 15/1, § 6). For the date from which the duty applies, see the next entry.","evidenceIds":["e8","e2"]},{"text":"Start of the withholding toward RSVZ, law text (the default): art. 65 of the Programme Act of 22 December 2023 inserts art. 15/1 (e19) in Title 5, chapter 1 of that Act (e18), and art. 77 puts that chapter into force on a date the King sets after deliberation in the Council of Ministers 'en uiterlijk op 1 juli 2024' (e17). No archived royal decree sets an earlier date; the royal decree of 17 July 2024 enters into force on the same day as that chapter (art. 3, e20), and the Justel annotation 'Inwerkingtreding : 01-07-2024' (e14) reflects that latest date. So art. 15/1 applies from 1 July 2024 at the latest, with a withholding at each payment to a payee that the public database lists as debtor at that moment. Official guidance, not a legal value: RSVZ gives 30 October 2026 as the date from which withholdings apply (not cited here; see lk-67bbe499-47ca-4496-aae6-fbfbfd282967). The two readings are conflict 4 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, whose company-value default is the law text's value; the company's administrator may record its own value, shown as the company's unvalidated value. The Council of State's advice 74.803 (SECONDARY) made no further remark on the entry-into-force section (e6).","evidenceIds":["e17","e18","e19","e20","e14","e6"]}],"quantities":[{"text":"Report to the King's wording: 15% of the invoice amount due ('verschuldigde factuurbedrag'); the normative base is the amount owed excluding VAT (next entry).","evidenceIds":["e1"]},{"text":"Law (art. 15/1, § 6 of royal decree no. 38): 15% of the amount owed excluding VAT. Unlike arts. 30bis and 30ter, the withholding is not limited to the amount of the debts: the Council of State said so of the draft (advice 74.803, SECONDARY), RSZ's notice (INSTRUCTION) says the law provides no limitation, and no limiting clause was found in art. 15/1 as saved.","evidenceIds":["e2","e3","e4","e5"]},{"text":"Social-debt floor: amounts totalling no more than EUR 558.55 (base amount) are not social debts; the amount is linked to the index of art. 14, § 1, and adjusted on 1 January each year; the King may raise it to at most EUR 5,000 (art. 15/1, § 1). The base amount is therefore not the amount to use in practice: RSVZ guidance (INSTRUCTION, not law) gives EUR 2,647.00 for reference year 2026; the amount for 2027 is not archived.","evidenceIds":["e10","e13","e25"]}],"limitations":["Explanatory report to the King summarising art. 15/1 of royal decree no. 38, not the normative text; read art. 15/1 itself for scope, base (with or without VAT), caps and exceptions.","Checked 2026-12-10 against the normative text (royal-decree-38-1967, Justel consolidation to amendments published by 1 June 2026): art. 15/1, § 6 sets the withholding at 15% of the amount owed excluding VAT, when the public database shows social debts at the moment of payment, and § 1 defines the works by reference to art. 30bis, § 1, 1°, a) of the Act of 27 June 1969 rather than by sector; the report's 'factuurbedrag' and 'bouw- en schoonmaaksector' are a summary, not the rule.","Art. 3 of the decree (e20) ties its entry into force to chapter 1 of title 5 of the Programme Act of 22 December 2023, which art. 77 of that Act puts into force at the latest on 1 July 2024 (e17), matching the Justel header's 1 July 2024. The regulatory register records this law-text value as the default of conflict 4 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d and RSVZ's 30 October 2026 as the guidance reading; whether RSVZ withheld in practice before its guidance date was not verified.","Justel copy of the royal decree of 17 July 2024 saved on 4 December 2026; consolidated text, later amendments and the authentic Gazette publication of 26 July 2024 were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: Council of State advice 74.803 (`council-of-state-advice-74803-programme-act-2023`) and RSZ's notice were read, with art. 15/1, § 6 itself (`royal-decree-38-1967`). The advice notes the 15% is not capped at the debt, which RSZ's notice confirms and art. 15/1 does not contradict (searched for 'beperk', none found); new quantity claim. On the start date the advice says nothing beyond 'no further remarks' on the entry-into-force section, so it does not explain a delegation and does not support 30 October 2026; the RSVZ start (register conflict 4) stays open.","Start date: conflict 4 (start of the RSVZ withholding) of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d has the law text's value, from 1 July 2024 at the latest, as its default; the company still settles the conflict (see the round 26 LR5 line).","The archived consolidated art. 15/1 carries the Justel annotations '(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>' and '(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>' (the [2] markers cover the amended wording of §§ 4 to 6). Under D-047877e9 an annotation is not itself a legal instrument; the 1 July 2024 annotation reflects the latest date of art. 77 of the Programme Act of 22 December 2023 (e17), which is the legal instrument (conflict 4 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d). The wording of §§ 4 to 6 before 11 June 2026 is archived in art. 65 of the Programme Act of 22 December 2023 (programme-act-2023-12-22, p-79932ee0d71129741260fe12), and the amending art. 142 of the Act of 30 May 2026 in programme-act-2026 (p-dc87e38539ba4a87762e31f5).","LR5 improvement 2026-12-10: Conditions restated from art. 15/1, §§ 1, 4 and 6 (database listing at the moment of payment, listing only after notice and fifteen calendar days without payment or payment plan, exclusions from 'social debts'); § 7 private natural-person principal exception added; actor restricted to the works of § 1; action and quantity 0 aligned with the VAT-exclusive base of § 6; the Council of State remark folded into a timing entry that states the start date as unknown; Justel annotations recorded with conflict 4 left open. (The start date 'unknown' was corrected in round 26.)","LR5 improvement 2026-12-10 (round 26): timing[1] said the start of the withholding toward RSVZ was unknown. Art. 77 of the Programme Act of 22 December 2023 (e17), a legal instrument in force, puts the chapter whose art. 65 inserts art. 15/1 (e18, e19) into force at the latest on 1 July 2024, and art. 3 of the royal decree of 17 July 2024 follows that chapter (e20). Following D-047877e9-2593-41f5-8123-bc55b8264a28, conflict 4 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d (default corrected on 10 December 2026) and lk-67bbe499-47ca-4496-aae6-fbfbfd282967, the default is now the law text's value, with RSVZ's 30 October 2026 shown as guidance. Stale limitations updated. Condition 0 now distinguishes § 6, first paragraph (database of § 4) from the second paragraph ('een voor het publiek toegankelijke gegevensbank', e21); condition 1 qualified as § 4 as worded since the Act of 30 May 2026. Review set to null."]}
```

## lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba

- inputSha256: `5601f94fea6d87013a10aea3329d09ad84a1b6e921b42a209d42f14406e65359`
- dependencyDigests: `{}`
- passages: rsz-first-recruitment-reduction/p-5a850e48d5dcf47b7a707de7 (cited), rsz-first-recruitment-reduction/p-c296d8562e725d52906fce08 (cited), rsz-first-recruitment-reduction/p-f3f853a046224e55715f4d22 (cited), rsz-first-recruitment-reduction/p-42094ae3fe9bbe765188d735 (cited), rsz-first-recruitment-reduction/p-c8581a6b2f190570fb5abe80 (context), rsz-first-recruitment-reduction/p-7db3218b2ecef5924e28cb03 (cited), rsz-first-recruitment-reduction/p-8b8d478b836f940b5f2a1141 (context), rsz-first-recruitment-reduction/p-75fcdde9e0566e50485630a5 (cited), rsz-first-recruitment-reduction/p-9841dcaecd625a5d18945c4a (context), rsz-first-recruitment-reduction/p-c17a150c55c9bf7536ce6b24 (context), programme-act-i-2002-12-24/p-25dbef82668e7852605714f1 (cited), programme-act-i-2002-12-24/p-e1090602b2acc0bab4a9c0da (cited), programme-act-i-2002-12-24/p-d9d4d5e309033fcbb07a16ee (context), contribution-reductions-royal-decree-2003-05-16/p-311519a2e3962efb0d54aa22 (context), contribution-reductions-royal-decree-2003-05-16/p-eb61fc235205d54108b266fa (cited), contribution-reductions-royal-decree-2003-05-16/p-200fefb1ebc12c6d3d9d39a0 (cited), contribution-reductions-royal-decree-2003-05-16/p-d730f26018bd398a596fa90a (context), programme-act-i-2002-12-24/p-dadb3e8409468677178e2c0b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba","kind":"threshold","title":"RSZ instructions 2026/4 (not law): first-recruitment reduction requires additional employment within the technical business unit (TBE): heads on the hiring day must exceed the 12-month maximum (ignoring the 5 highest days) by at least one, and the increase must be kept for one month","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"Om het recht op de vermindering te openen mag de nieuwe werknemer geen werknemer vervangen binnen een TBE. Het moet dus gaan om een meertewerkstelling."},{"id":"e2","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"eerst bepaalt men het maximum aantal werknemers (koppen) dat gelijktijdig binnen de TBE tewerkgesteld was in de loop van de 12 maanden (dag op dag) die de indienstname voorafgaan (A);"},{"id":"e3","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"in de telberekening worden de 5 dagen met het hoogste aantal werknemers niet langer meegeteld om de maximumtewerkstelling te bepalen in de referteperiode van 12 maanden"},{"id":"e4","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"vervolgens neemt men het totaal aantal werknemers dat op de eerste dag door de nieuwe werkgever in dienst genomen wordt, verhoogd met het aantal werknemers dat eventueel nog tewerkgesteld is door andere werkgevers in de TBE (B)."},{"id":"e5","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"Indien (B) ten minste één meer bedraagt dan (A), wordt het recht op de doelgroepvermindering eerste aanwerving van een 1ste (2de, 3de, 4de of 5de) werknemer geopend."},{"id":"e6","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"wordt de voorwaarde toegevoegd dat deze meertewerkstelling 1 maand aangehouden moet worden ná datum van indienstname; het gaat om het aantal werknemers binnen de gehele TBE"},{"id":"e7","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5a850e48d5dcf47b7a707de7","quote":"deze functioneert grotendeels als één geheel (nauw samenwerkende entiteiten), maar bestaat formeel uit verschillende juridische entiteiten"},{"id":"e8","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5a850e48d5dcf47b7a707de7","quote":"het gaat om juridische entiteiten die elkaar chronologisch opvolgen en/of die het gevolg zijn van afsplitsingen"},{"id":"e9","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5a850e48d5dcf47b7a707de7","quote":"het bepalen van de rang gebeurt op het niveau van de technische bedrijfseenheid"},{"id":"e10","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5a850e48d5dcf47b7a707de7","quote":"het bepalen van de rang gebeurt nog steeds op het niveau van de juridische entiteit"},{"id":"e11","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"Bij de ranginname wordt steeds rekening gehouden met de werknemers die reeds voorheen in de TBE tewerkgesteld waren."},{"id":"e12","sourceId":"rsz-first-recruitment-reduction","passageId":"p-42094ae3fe9bbe765188d735","quote":"een werknemer die in dienst treedt na 31 december 2021, voor de telling en de ranginname de nieuwe regels met betrekking tot simultane en historische TBE"},{"id":"e13","sourceId":"rsz-first-recruitment-reduction","passageId":"p-75fcdde9e0566e50485630a5","quote":"het recht als gevolg van een indienstname vóór 1 januari 2022, blijft behouden"},{"id":"e14","sourceId":"rsz-first-recruitment-reduction","passageId":"p-7db3218b2ecef5924e28cb03","quote":"B: er wordt geen recht geopend omdat de mogelijke rang 1 en 2 al ingenomen zijn in de TBE en rang 3 nog niet"},{"id":"e15","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5a850e48d5dcf47b7a707de7","quote":"moeten er in die juridische entiteit in de loop van het kwartaal minstens 3 werknemers tegelijkertijd tewerkgesteld zijn"},{"id":"e16","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"voor juridische entiteiten die geen deel uitmaken van een TBE, verandert er niets."},{"id":"e17","sourceId":"rsz-first-recruitment-reduction","passageId":"p-75fcdde9e0566e50485630a5","quote":"behalve in het geval meerdere 1ste of nde verminderingen bij 1 werkgever toegepast werden; dit was echter reeds uitzonderlijk"},{"id":"e18","sourceId":"rsz-first-recruitment-reduction","passageId":"p-75fcdde9e0566e50485630a5","quote":"de werkgever zal dan moeten kiezen voor wie hij een bepaalde vermindering toepast"},{"id":"e19","sourceId":"programme-act-i-2002-12-24","passageId":"p-e1090602b2acc0bab4a9c0da","quote":"kan het voordeel van deze onderafdeling niet genieten wanneer de nieuw in dienst genomen werknemer een werknemer vervangt die in de loop van de twaalfmaanden voorafgaand aan de datum van indiensttreding bij dezelfde technische bedrijfseenheid in dienst was."},{"id":"e20","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-eb61fc235205d54108b266fa","quote":"- A: het maximum aantal werknemers dat gelijktijdig bij de technische bedrijfseenheid in dienst was in de loop van de twaalf maanden die de indiensttreding voorafgaan, waarbij geen rekening wordt gehouden met het hoogste aantal werknemers dat tewerkgesteld was op eenzelfde kalenderdag en dit voor maximum 5 dagen in diezelfde referteperiode van 12 maanden;\n- B: het totale aantal werknemers dat bij de technische bedrijfseenheid in dienst is op de datum dat de nieuwe werknemer in dienst treedt.\nAls B niet groter is dan A, dan wordt de nieuw aangeworven werknemer beschouwd als een vervanger."},{"id":"e21","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"de bijkomende tewerkstelling minstens één maand na de datum van indiensttreding aanhoudt."},{"id":"e22","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-eb61fc235205d54108b266fa","quote":"(1)<Ingevoegd bij KB 2022-01-27/12, art. 3, 068; Inwerkingtreding : 01-01-2022>"},{"id":"e23","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-eb61fc235205d54108b266fa","quote":"met uitzondering van de werknemers die niet in aanmerking worden genomen voor het onderzoek naar de hoedanigheid van nieuwe werkgever zoals bedoeld in artikel 343, § 1, 2° en 3°, van de wet van 24 december 2002."},{"id":"e24","sourceId":"programme-act-i-2002-12-24","passageId":"p-25dbef82668e7852605714f1","quote":"andere dan leerlingen, dienstboden, deeltijds leerplichtigen, gelegenheidswerknemers en flexi-jobwerknemers, en die op de datum van indiensttreding van een n-de werknemer geen deel uitmaakt van een simultane technische bedrijfseenheid waar al n werknemers in dienst zijn;"},{"id":"e25","sourceId":"programme-act-i-2002-12-24","passageId":"p-25dbef82668e7852605714f1","quote":"\"nieuwe werkgever van een n-de werknemer\": een werkgever die sedert ten minste twaalf opeenvolgende maanden die de datum van indiensttreding van een n-de werknemer voorafgaan, niet onderworpen is geweest aan de voornoemde wet van 27 juni 1969 voor een gelijktijdige tewerkstelling van meer dan n-1 werknemers"},{"id":"e26","sourceId":"programme-act-i-2002-12-24","passageId":"p-25dbef82668e7852605714f1","quote":"\"nieuwe werkgever van een eerste werknemer\": een werkgever die nooit onderworpen is geweest aan de wet van 27 juni 1969"}],"actor":{"text":"Employer hiring a worker for whom it wants to open a first-recruitment reduction right (1st to 5th rank), in particular one that belongs to a technical business unit (TBE).","evidenceIds":["e1"]},"action":{"text":"For an employer that belongs to a simultaneous or historical TBE: opens the right only if the hire is additional employment and not a replacement within the TBE: A = the maximum number of heads employed at the same time in the TBE during the 12 months (day to day) before the hire, leaving out the 5 calendar days with the highest numbers; B = the workers hired on the first day by the new employer plus those still employed by the other employers in the TBE; the right opens if B exceeds A by at least one. By law only workers subject to the Act of 27 June 1969 count in A and B, and apprentices, domestic servants, pupils in part-time compulsory education, occasional workers and flexi-job workers are left out of both (royal decree of 16 May 2003, art. 15/1, last paragraph, with art. 343, § 1, 2° and 3°, of the Programme Act (I) of 24 December 2002).","evidenceIds":["e1","e2","e3","e4","e5","e16","e23","e24"]},"conditions":[{"text":"The additional employment must be maintained for one month after the hiring date, counted over the whole TBE.","evidenceIds":["e6"]},{"text":"A simultaneous TBE (closely cooperating, formally separate entities) fixes the rank at TBE level; a historical TBE (successive or split-off entities) fixes it at the level of the legal entity; workers previously employed in the TBE always count for the rank.","evidenceIds":["e7","e8","e9","e10","e11"]},{"text":"In a simultaneous TBE, to apply for example the 3rd-worker reduction in one legal entity, that entity must itself employ at least 3 workers at the same time during the quarter; the RSZ worked example shows no right opening where ranks 1 and 2 are already taken in the TBE and the entity does not reach 3 workers.","evidenceIds":["e14","e15"]},{"text":"Law behind the RSZ test: art. 344 of the Programme Act (I) of 24 December 2002 refuses the reduction when the new worker replaces a worker who was employed in the same technical business unit during the twelve months before the hire, and art. 15/1 of the royal decree of 16 May 2003 (in force 1 January 2022) treats the new worker as a replacement when B, the total number of workers employed in the unit on the date of the hire, is not higher than A, the highest number employed there at the same time in the twelve months before, leaving out at most the 5 highest days. Art. 16, § 7, of that decree requires, for the reductions of the 2nd to 5th worker, that the additional employment lasts at least one month after the hire.","evidenceIds":["e19","e20","e21","e22"]},{"text":"This test comes on top of the new-employer conditions of art. 343, § 1, 2° and 3°, of the Programme Act (I) of 24 December 2002 (in short, during the twelve months before the hire no worker, or no more than n-1 workers at the same time, not counting the same categories); they are recorded in lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39.","evidenceIds":["e26","e25","e24"]}],"exceptions":[{"text":"Exception to the retention of rights opened by a hire before 1 January 2022: where several 1st or nth reductions were applied at one employer, the employer must choose for whom it applies a given reduction.","evidenceIds":["e17","e18"]}],"timing":[{"text":"These TBE counting rules apply to workers hired after 31 December 2021; rights opened by a hire before 1 January 2022 are kept.","evidenceIds":["e12","e13"]}],"quantities":[{"text":"B must be at least A + 1; 5 tolerance days in the 12-month reference period; one month of maintained additional employment.","evidenceIds":["e3","e5","e6"]}],"limitations":["Research package rq-9b3086f45a0bfc94b754bba57be7d3bd. Passages p-5a850e48d5dcf47b7a707de7, p-c296d8562e725d52906fce08, p-f3f853a046224e55715f4d22, p-42094ae3fe9bbe765188d735, p-75fcdde9e0566e50485630a5 and p-7db3218b2ecef5924e28cb03. The TBE definition indicators (social link, socio-economic links, same premises) are in context passage p-c8581a6b2f190570fb5abe80, outside this package, and are not proposed. Assigned passage p-7db3218b2ecef5924e28cb03 holds a worked example of rank-taking in a simultaneous TBE (evidence e14).","Source: RSZ administrative instructions for the DmfA, edition 2026/4, chapter on the first-recruitment target-group reduction (text-only snapshot). This is an administrative instruction of the social security office, not legislation; it explains the Programme Act (I) of 24 December 2002 (archived in consolidated form as programme-act-i-2002-12-24; see arts. 336 and 342 to 344), the Act of 16 October 2023 on various social security provisions (not archived) and the Programme Act of 30 May 2026 (archived as programme-act-2026; arts. 103 to 108 amend the reduction from 1 July 2026, see lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab). The royal decree of 16 May 2003 is archived in consolidated form (contribution-reductions-royal-decree-2003-05-16, text updated to 7 July 2026); its art. 16, as amended by the royal decree of 30 June 2026, grants the reductions for workers hired from 1 July 2026. The transitional rules under Programme Act 2026 art. 107 were not found in the archive. Its art. 15/1 lays down the A/B replacement test in law. The text was confirmed unchanged against the live page on 8 December 2026 (archived as rsz-first-recruitment-reduction-2026-12-08; same words apart from spacing and page navigation).","The snapshot is a flattened text export: tables are split into one cell per line and the order of some blocks is mixed (for example the end of the list of excluded workers appears in passage p-7db3218b2ecef5924e28cb03 after a worked example). Quotes are taken within single lines.","For Flie: Flie does not compute DmfA reductions; these rules matter for payroll-export reconciliation and for showing an administrator which hire may open which reduction rank. Any value shown is the company's or its social secretariat's, not a Flie determination.","LR5 improvement 2026-12-11: the A/B test is now stated for an employer in a TBE, as RSZ describes it ('geen werknemer vervangen binnen een TBE'); for legal entities outside a TBE RSZ says 'verandert er niets' (e16), but how the replacement test applies to them is not stated in the archived text (unknown). The RSZ exception to the retention of pre-2022 rights (several reductions of the same rank at one employer) was added.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248

- inputSha256: `e11d2bdfdcdbd679737a0cfe4b8a06659ceb4272d10bffe85c4aa0806929af8b`
- dependencyDigests: `{}`
- passages: rsz-withholding-faq-invoice/p-7e97c5d518e9031e741e504a (context), rsz-withholding-faq-invoice/p-39724ffff6e0abd8e3c59e11 (cited), rsz-withholding-faq-invoice/p-3facccfc250e8073957717a1 (context), rsz-withholding-overview/p-6f0d61f2a8e00db11d22a19e (context), rsz-withholding-overview/p-bd351af719a370b01b85c3c9 (cited), rsz-withholding-overview/p-86c00c41618dffb79526fc1d (context), rsz-withholding-overview/p-66f6339d9ef92c4c4a52dab9 (context), rsz-withholding-overview/p-b2539731b4a7b85ab392e8a0 (cited), rsz-withholding-overview/p-41e4c0f75b643f196b2721e6 (context), rsz-withholding-contractors-clients-notice/p-de56f64b3b46d3c02beff2d6 (context), rsz-withholding-contractors-clients-notice/p-842ff44eb86faa0df38fb5f9 (cited), rsz-withholding-contractors-clients-notice/p-3b47ea8befe15ace3cfdb5c0 (context), rsz-withholding-billretainment-test-scenarios-v2-1/p-27d3370f8a41abf19cc4e381 (context), rsz-withholding-billretainment-test-scenarios-v2-1/p-6fed2588a6f6b5177ef4b467 (cited), rsz-withholding-billretainment-test-scenarios-v2-1/p-d8a6a5ee0f7fb3907eebd075 (cited), rsz-withholding-billretainment-test-scenarios-v2-1/p-8af355c9f039f379825978e6 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), recovery-code-art-55/p-09cd636441a49a7fcd17daae (context), recovery-code-art-55/p-0092b24d6492a5a0f04cfbbd (cited), recovery-code-art-55/p-0efd8e5d3aecc5d521db4e14 (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (cited), recovery-code-art-55/p-ca666b97bb201a4a20e8cb9b (cited), recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (context), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (cited), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (context), recovery-code-art-53/p-d6e0acba46cb3ad2b05c47d9 (context), recovery-code-art-53/p-8bce7cf4f3abf43d13f95723 (cited), social-security-act-1969/p-f4131786eca0c3495969a230 (context), social-security-act-1969/p-62f5b1b07e136da829f175aa (cited), social-security-act-1969/p-c17d9b1881032ca4403351b9 (context), rsvz-withholding-press-release-2026-09-28/p-d4fe553620b0324611b8bafb (context), rsvz-withholding-press-release-2026-09-28/p-9821f76d7f3ab432c9559aba (cited), rsvz-withholding-press-release-2026-09-28/p-0a19892e5d747a06f79f40d9 (context), rsvz-index-royal-decree-2025-11-25/p-36536957895e4e7b599e5155 (context), rsvz-index-royal-decree-2025-11-25/p-81cb17e8ca081ab0a73e28b2 (cited), rsvz-index-royal-decree-2025-11-25/p-cb7f929800f8beb7018a62ca (cited), rsvz-index-royal-decree-2025-11-25/p-0efdaa1f225394d0a34901c7 (context), recovery-code-art-58/p-82386ce7af8b966824855dbc (context), recovery-code-art-58/p-54dfe4105857b24085801843 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (context), recovery-code-art-55/p-2bba2ae34f1f7d38f95a79c2 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248","kind":"threshold","title":"Withholding percentages: tax 15%, social 35% (RSZ/funds) and 15% (RSVZ), each of the amount owed at the payment excluding VAT","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-faq-invoice","passageId":"p-39724ffff6e0abd8e3c59e11","quote":"Het fiscale luik vermeldt het statuut inzake inhouding voor fiscale schulden. Hier wordt een inhouding van 15% toegepast."},{"id":"e2","sourceId":"rsz-withholding-faq-invoice","passageId":"p-39724ffff6e0abd8e3c59e11","quote":"35%: statuut RSZ (en/of PDOK/FZBZ)\n15%: statuut RSVZ\n50%: som van bovengenoemde statuten"},{"id":"e3","sourceId":"rsz-withholding-overview","passageId":"p-bd351af719a370b01b85c3c9","quote":"Fiscaal luik FOD Financiën 15% Het bedrag van de inhouding op een factuur (excl. btw) is beperkt tot maximaal 50% voor beide luiken."},{"id":"e4","sourceId":"rsz-withholding-overview","passageId":"p-b2539731b4a7b85ab392e8a0","quote":"moet een inhouding van 15% worden toegepast op de factuur van de onderneming (excl. btw)"},{"id":"e5","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-842ff44eb86faa0df38fb5f9","quote":"Fiscaal luik FOD Financiën 15% Het bedrag van de"},{"id":"e6","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-842ff44eb86faa0df38fb5f9","quote":"RSVZ 15% luiken."},{"id":"e7","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-842ff44eb86faa0df38fb5f9","quote":"maximaal 50% voor beide"},{"id":"e8","sourceId":"rsz-withholding-billretainment-test-scenarios-v2-1","passageId":"p-6fed2588a6f6b5177ef4b467","quote":"Sleutel RSZ RSVZ Fod Financiën Percentage Fiscal validity Percentage Social validity"},{"id":"e9","sourceId":"rsz-withholding-billretainment-test-scenarios-v2-1","passageId":"p-6fed2588a6f6b5177ef4b467","quote":"obligation obligation obligation 15  35"},{"id":"e10","sourceId":"rsz-withholding-billretainment-test-scenarios-v2-1","passageId":"p-6fed2588a6f6b5177ef4b467","quote":"obligation obligation noObligation 0  50"},{"id":"e11","sourceId":"rsz-withholding-billretainment-test-scenarios-v2-1","passageId":"p-d8a6a5ee0f7fb3907eebd075","quote":"noObligation obligation obligation 15  15"},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst"},{"id":"e13","sourceId":"recovery-code-art-55","passageId":"p-0092b24d6492a5a0f04cfbbd","quote":"is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"is verplicht bij die betaling 15\npct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden\nen te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e16","sourceId":"recovery-code-art-55","passageId":"p-ca666b97bb201a4a20e8cb9b","quote":"De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e17","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen"},{"id":"e18","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling."},{"id":"e19","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"Worden niet beschouwd als sociale schulden in de zin van dit artikel:"},{"id":"e20","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover er in hoofde van de schuldenaar reeds een schuld bestaat\nzoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969"},{"id":"e21","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"en zoals bedoeld in artikel 55 van het\nWetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen."},{"id":"e22","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"De sommen waarvoor een correct nageleefd afbetalingsplan bestaat en de schulden in de opschorting tijdens de periode van opschorting die wordt bedoeld in het Wetboek van economisch recht, boek XX, titel V, met betrekking tot de gerechtelijke reorganisatie, worden niet beschouwd als schulden in de zin van de artikelen 54 tot 59."},{"id":"e23","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid"},{"id":"e24","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan."},{"id":"e25","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de som van deze bedragen niet meer bedraagt dan 558,55\neuro."},{"id":"e26","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de betalingstermijn ervan nog niet vervallen is op het\nmoment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2\nnagaat of er sociale schulden zijn;"},{"id":"e27","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover zij het voorwerp uitmaken van een correct nageleefd\nafbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;"},{"id":"e28","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar"},{"id":"e29","sourceId":"rsvz-withholding-press-release-2026-09-28","passageId":"p-9821f76d7f3ab432c9559aba","quote":"Ook leiden schulden waarvan het bedrag onder de wettelijke drempel\nblijft (2.647 euro voor 2026) niet tot de toepassing van de regeling."},{"id":"e30","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"2° wordt de breuk bedoeld in artikel 14, § 1, van hetzelfde besluit, gewijzigd bij de wetten van 30 maart 1994, 21 december 2007, 22 november 2013 en 12 juli 2022, vastgesteld op 676,50/142,75."},{"id":"e31","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-cb7f929800f8beb7018a62ca","quote":"Dit koninklijk besluit treedt in werking op 1 januari 2026."},{"id":"e32","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren."},{"id":"e33","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon"},{"id":"e34","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken\nuitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e35","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft."},{"id":"e36","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"Indien zijn medecontractant bevestigt dat de fiscale en niet-fiscale schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het attest niet binnen de maand na de aanvraag overlegt, is de opdrachtgever of de aannemer ertoe gehouden 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten."},{"id":"e37","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst."}],"actor":{"text":"Payer applying the withholding.","evidenceIds":["e1"]},"action":{"text":"Applies the percentage the law sets and RSZ's status shows: tax part 15%; social part 35% for RSZ and/or fund status, 15% for RSVZ status, or 50% for both social statuses (RSZ guidance for the combined figure).","evidenceIds":["e1","e2","e12","e13","e14"]},"exceptions":[{"text":"The RSZ and tax withholdings are limited, where applicable, to the payee's debts at the moment of payment (art. 30bis, § 4, third paragraph; Recovery Code art. 55, § 3). Art. 15/1, § 6 of royal decree no. 38 has no such limitation for the RSVZ 15%.","evidenceIds":["e15","e16","e14"]},{"text":"Where the payer establishes from the public database of RSZ or of FOD Financiën that it must withhold and the invoice is EUR 7,143 or more, it invites the co-contractor to provide a certificate of the debt (art. 30bis, § 4, sixth paragraph; Recovery Code art. 55, § 5); the certificate route limits the part concerned to the certified debt. If the co-contractor confirms that the debts exceed the withholding, or gives no certificate within a month of the request, the payer withholds 35% of the invoice amount (RSZ part) or 15% of the amount it owes, excluding VAT (tax part).","evidenceIds":["e17","e15","e16","e37","e35","e36"]},{"text":"The art. 30bis, § 4 withholdings do not apply to a payment owed to a contractor that is an employer not established in Belgium, has no social debts in Belgium and whose workers all hold a valid posting certificate.","evidenceIds":["e18"]},{"text":"Self-employed debts are not 'social debts' for the RSVZ 15% to the extent that the debtor already has a debt under art. 30bis or 30ter of the Act of 27 June 1969 and under art. 55 of the Recovery Code (royal decree no. 38, art. 15/1, § 1, 5°, fourth indent); read with 'en' as requiring both, the RSVZ 15% then does not add to 35% + 15%.","evidenceIds":["e19","e20","e21"]},{"text":"Tax part: sums under a correctly observed instalment plan, and debts in the suspension during the suspension period of a judicial reorganisation (Code of Economic Law, book XX, title V), do not count as debts for the joint liability and the withholding (Recovery Code art. 53, second paragraph).","evidenceIds":["e22"]},{"text":"RSZ part: debts under a payment plan obtained from RSZ or a subsistence-security fund without court procedure or enforcement order, or by a final court decision, are not taken into account in the RSZ databases if the debtor proves that the instalments are strictly respected (Act of 27 June 1969, art. 12, § 3, second paragraph). When an employer is not regarded as a debtor towards RSZ or a fund is in lk-78ea0afe-fcec-4587-8031-63462a9dc683.","evidenceIds":["e23","e24"]},{"text":"RSVZ part: also not counted as social debts (royal decree no. 38, art. 15/1, § 1, 5°, first to third indents): amounts totalling at most EUR 558.55, a base amount linked to the index of art. 14, § 1 and adjusted on 1 January each year, so not to be applied nominally (for 2026 the art. 14, § 1 fraction is 676.50/142.75 under the royal decree of 25 November 2025, art. 1, 2°, which applied to 558.55 gives EUR 2,647.00; the RSVZ press release of 28 September 2026, guidance and not law, states the same EUR 2,647), amounts not yet due when RSVZ checks, and amounts under a correctly observed payment plan.","evidenceIds":["e19","e25","e26","e27","e28","e29","e30","e31"]},{"text":"None of the three withholdings applies to a principal who is a natural person having the works carried out exclusively (tax part: 'louter') for private purposes (art. 30bis, § 10; Recovery Code art. 58; art. 15/1, § 7, of royal decree no. 38).","evidenceIds":["e32","e33","e34"]}],"quantities":[{"text":"Law: 35% (Act of 27 June 1969, art. 30bis, § 4), 15% (Recovery Code art. 55, § 1) and 15% (royal decree no. 38, art. 15/1, § 6), each of the amount the payer owes at that payment ('van het door hem verschuldigde bedrag'), excluding VAT, withheld at that payment.","evidenceIds":["e12","e13","e14"]},{"text":"RSZ guidance: tax 15% of the invoice excl. VAT; social 35%, 15% or 50%; total withholding on an invoice (excl. VAT) capped at 50% for both parts together. RSZ's notice to contractors and principals has the same table (tax 15%, RSZ and/or funds 35%, RSVZ 15%, capped at 50% for both parts).","evidenceIds":["e2","e3","e4","e5","e6","e7"]},{"text":"RSZ's BillRetainment test scenarios v2.1 (INSTRUCTION, simulation data of 13 March 2026), columns RSZ, RSVZ, FOD Financiën, fiscal %, social %: with obligations towards all three the result is 15% fiscal and 35% social, the RSVZ 15% not being shown; RSZ and RSVZ without tax debts give 0% and 50%; RSVZ and tax debts without RSZ debts give 15% and 15%.","evidenceIds":["e8","e9","e10","e11"]}],"limitations":["The RSZ guidance quoted here is an archived web page (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","The 50% cap is RSZ's wording; no statutory text read sets a joint cap. Art. 15/1, § 1, 5°, fourth indent of royal decree no. 38 (e19 to e21) gives the same result: with debts towards RSZ (or a fund) and the tax authority, the self-employed debts do not count for the RSVZ withholding, so the total stays at 35% + 15%; with RSZ and RSVZ debts only it is 35% + 15%. Whether that indent needs both debts (literal 'en') or one is not settled by the text (see lk-581d76b9); the test scenarios v2.1 match the literal reading. Register Q-e694eb3e conflict 56 records 'no joint cap' in law; the owner may wish to revisit it in the light of this indent.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","RSZ's notice and the BillRetainment test scenarios v2.1 are guidance sources for the percentages, the cap and the combined results; no legal source for the 50% cap was found in them.","The percentages, their base (the amount owed at the payment, excluding VAT) and the statutory limits are cited from the statutes; the RSZ figures and the 50% cap are guidance. Art. 30ter is not cited here."]}
```

## lk-62f2468a-2207-45d5-8e7b-074b3bae9759

- inputSha256: `c8a5e9cc7e8e65f4a975d832a8c42d98ef17a202c73e4293a791df771f9099ac`
- dependencyDigests: `{"lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd": "1c48926638805a4e713ccade6edaa0830c0420c6469571d483253fe606a1efde", "lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb": "d55649844df11215a03bbb97ec1ff7d61b053581e7e5e581ebe53314ebef940e"}`
- passages: public-holidays-act-1974/p-03868b11f2d0ad2bc16bce7e (context), public-holidays-act-1974/p-fa4504dd88c364e53a767f6e (cited), public-holidays-act-1974/p-ea43371c55879a264aada94d (cited), public-holidays-act-1974/p-4877576935ea42f3aa2402aa (cited), public-holidays-act-1974/p-665fdd4a1c52ecb27e4b7de8 (context), construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (context), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (cited), construction-works-act-1960/p-66615fc5718399624c7d620f (context), royal-decree-1974-04-18/p-5d8bbdb55762c59632f0a326 (context), royal-decree-1974-04-18/p-67ecaf19a1dc2da45b7c35b7 (cited), royal-decree-1974-04-18/p-6433420fb6d929eae867e550 (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (cited), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (context), labour-act-1971/p-cb2041321b97f068b281ac6e (cited), labour-act-1971/p-a78e32927b256e29166ba5f4 (context), labour-act-1971/p-eb6a6fa9842a591b0eed81f4 (context), labour-act-1971/p-121770d601780853e9c32a7a (context), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (cited), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), labour-act-1971/p-a6e78a280b8b4f7b594cffef (context), labour-act-1971/p-56896541c7333c44d793c993 (cited), labour-act-1971/p-30572a674f52503287340477 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-62f2468a-2207-45d5-8e7b-074b3bae9759","kind":"obligation","title":"Public Holidays Act 1974 arts. 10-12: work on a public holiday is allowed where Sunday work is allowed (for construction works under the Act of 6 April 1960 only through a working-time derogation, notified to the Minister unless in the work rules, and with work rules available on site; for young workers only in the cases of art. 32 of the Labour Act) and gives a right to catch-up rest (a full day if more than four hours, at least half a day otherwise; for part-time workers the actual duration worked) within six weeks, charged against working time","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"public-holidays-act-1974","passageId":"p-fa4504dd88c364e53a767f6e","quote":"De werknemer mag tijdens een feestdag tewerkgesteld worden wanneer zondagsarbeid door of krachtens de arbeidswet van 16 maart 1971 is toegestaan."},{"id":"e2","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"Wanneer een werknemer tijdens een feestdag werd tewerkgesteld, heeft hij recht op een inhaalrust."},{"id":"e3","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"De inhaalrust bedraagt een volle dag, indien de arbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd"},{"id":"e4","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"13 uur en op die dag mag niet langer dan vijf uur arbeid worden verricht."},{"id":"e5","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"De inhaalrust dient op de arbeidsduur aangerekend te worden en mag niet met deze, toegekend op grond van hoofdstuk III van de arbeidswet van 16 maart 1971, samenvallen."},{"id":"e6","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"Deze rust wordt toegekend binnen de zes weken welke op de feestdag volgen."},{"id":"e7","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"wordt zij toegekend binnen de zes weken welke respectievelijk op de verdwijning van de schorsingsoorzaken of op het einde van de tijdelijke gevolgen van het geval van overmacht volgen."},{"id":"e8","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"Indien een opzeggingstermijn tijdens de voormelde periodes loopt, moet de inhaalrust worden toegekend v"},{"id":"e9","sourceId":"public-holidays-act-1974","passageId":"p-4877576935ea42f3aa2402aa","quote":"De Koning kan, door bijzondere bepalingen voor sommige bedrijfstakken of categorie"},{"id":"e10","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"De Koning kan een andere regeling voor inhaalrust dan die bepaald in het tweede lid voorschrijven."},{"id":"e11","sourceId":"public-holidays-act-1974","passageId":"p-fa4504dd88c364e53a767f6e","quote":"De Koning bepaalt de duur of de frequentie van de toegelaten tewerkstelling tijdens de feestdagen wanneer de zondagsarbeid enkel tijdens een bepaalde periode van het jaar of volgens een beperkte frequentie is toegestaan."},{"id":"e12","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :"},{"id":"e13","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.)"},{"id":"e14","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen."},{"id":"e15","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft."},{"id":"e16","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen."},{"id":"e17","sourceId":"royal-decree-1974-04-18","passageId":"p-67ecaf19a1dc2da45b7c35b7","quote":"De deeltijdse werknemer die tijdens een feestdag wordt tewerkgesteld, heeft recht op inhaalrust waarvan de duur gelijk is aan de werkelijke duur van de op de feestdag verrichte arbeid."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"<W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"Jeugdige werknemers die arbeid op zondagen, bijkomende rustdagen of feestdagen verrichten, hebben recht op inhaalrust overeenkomstig het bepaalde respectievelijk in artikel 16 van deze wet wat betreft de zondagsrust en in de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"hebben recht op inhaalrust in de loop van de zes dagen die op de bewuste zondag volgen."},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren"}],"actor":{"text":"An employer that employs an employee on a public holiday (arts. 10 and 11 say \"feestdag\"; whether a replacement day under arts. 6 to 9 is treated the same is not stated in these articles).","evidenceIds":["e1","e2"]},"action":{"text":"Grants catch-up rest: a full day if the work lasted more than four hours, at least half a day if it lasted four hours or less (then granted before or after 13:00, with no more than five hours of work that day); the rest is charged against working time ('op de arbeidsduur aangerekend', that is, taken in time that would otherwise be worked, not treated as hours worked; the Act does not explain the term) and may not coincide with catch-up rest granted under chapter III of the Labour Act of 16 March 1971 (working time and rest), that is the catch-up rest for Sunday work (art. 16) and also the other catch-up rest of that chapter, such as that for overtime (art. 26bis).","evidenceIds":["e2","e3","e4","e5","e26","e27"]},"conditions":[{"text":"Work on a public holiday is only allowed where Sunday work is allowed by or under the Labour Act of 16 March 1971 (for young workers, see the exceptions). Where Sunday work is allowed only during a certain period of the year or at a limited frequency, the King sets the allowed duration or frequency of work on public holidays (art. 10, second paragraph).","evidenceIds":["e1","e11"]},{"text":"For works covered by the Act of 6 April 1960 on the execution of construction works (the works listed in its art. 1, minus the exclusions of art. 3), art. 4, 4°, forbids carrying them out on a public holiday or on a replacement day for which the person concerned is paid under the Public Holidays Act. Art. 5 keeps the derogations in the laws and decrees on working time and rest days (such as allowed Sunday work), but when works are carried out outside the art. 4 limits under such a derogation, the Minister must be informed in the manner and within the time set by the King, unless the work schedule is one provided in the work rules; an employer that has no work rules available at the place where the works are carried out cannot invoke those derogations. The notice details are in the linked record on art. 5 and the royal decree of 30 May 1960.","evidenceIds":["e12","e13","e14","e15","e16"]}],"exceptions":[{"text":"The King may set other catch-up rest arrangements, generally or for particular sectors or categories of workers, but may not change the duration except to set it at the actual duration of the work.","evidenceIds":["e9","e10"]},{"text":"The King has used this power for part-time workers: a part-time worker employed on a public holiday is entitled to catch-up rest equal to the actual duration of the work done on the holiday, not to the full or half day of art. 11, second paragraph (royal decree of 18 April 1974, art. 1bis, inserted by the royal decree of 12 August 1981).","evidenceIds":["e10","e17"]},{"text":"Young workers (art. 2 of the Labour Act: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) may work on a public holiday only in the cases of art. 12, 3° (work to deal with an accident that happened or threatens) and 4° (urgent work on machines or equipment and work required by an unforeseen necessity) of the Labour Act, in so far as the normal operation of the business does not make it possible to do that work on another day of the week (art. 12, first paragraph), with written notice within three days to the official designated by the King (art. 32, § 1, of the Labour Act, in this wording since 1 May 1995), or where the King allows it (§ 2; see lk-06622683-8fe8-435f-9497-52d3f0bf22d9). The other cases in which Sunday work is allowed are therefore not open to them unless the King allows it. Their catch-up rest for work on a public holiday follows arts. 11 and 12 of the Public Holidays Act (art. 33, § 2, second paragraph, of the Labour Act).","evidenceIds":["e18","e19","e20","e21","e22","e23","e24","e25","e28"]}],"timing":[{"text":"Within six weeks after the holiday; if suspension of the contract or force majeure prevents this, within six weeks after the cause ends; if a notice period runs, before the notice period expires.","evidenceIds":["e6","e7","e8"]}],"quantities":[{"text":"Full day if more than 4 hours worked; at least half a day if 4 hours or less; at most 5 hours of work on a half catch-up day; 6 weeks to grant. Part-time workers: catch-up rest equal to the actual duration of the work on the holiday.","evidenceIds":["e3","e4","e6","e17"]}],"limitations":["Research package rq-099416cf3914d26b5aee403d7cd9335a. Real articles: art. 11 (package passage), with art. 10 and art. 12 (context passages).","Source: Justel consolidated Dutch text of the Act of 4 January 1974 on public holidays (dossier 1974-01-04/01), in force 1 February 1974, text updated to 31 December 2020 (header of the archived copy); later amendments were not checked. It is legislation; the dates of the ten holidays are in the royal decree of 18 April 1974. That decree (Justel text updated to 14 February 2008) is cited here only for its art. 1bis on part-time workers; later amendments to it were not checked. The Act of 6 April 1960 is cited from the Justel text updated to 1 June 2026.","The extracted text renders accented characters and the section and degree signs as a replacement character (for example in 'vóór'); quotes stop before it, so those words are paraphrased in the claims.","Sector rules for construction under art. 12 of this Act or under the Labour Act (for example joint committee 124 agreements) were not checked here; the Act of 6 April 1960 on construction works is covered in the conditions.","For Flie: when a worker checks in on a public holiday, Flie can show the office that catch-up rest is owed and track a six-week deadline as a warning; it must not refuse the check-in.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","That the catch-up rest does not count as hours worked is read from the words 'op de arbeidsduur aangerekend' (charged against working time) in art. 11, fourth paragraph.","The notice of holiday work to the official designated by the King (art. 13, § 3, of the Public Holidays Act) is recorded in lk-d9e04195-0f4b-406d-a01f-bf8703a478b6, not here.","Royal decree under art. 32, § 2, of the Labour Act: reported by secondary sources, not verified in the archive, that the royal decree of 23 May 1972 on Sunday and public-holiday work of young workers, as amended by a royal decree of 19 April 2026, allows such work among others in retail shops, care homes and for lifeguards. No source seen mentions construction works."],"relationships":[{"type":"DEPENDS_ON","target":"lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd","evidenceIds":["e12","e13","e14"],"note":"For construction works under the Act of 6 April 1960, holiday work is allowed only within the art. 4, 4°, ban and the derogations art. 5 preserves, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb","evidenceIds":["e15","e16"],"note":"Using a working-time derogation to work on a holiday on a construction site requires the notice or work-rules regime of art. 5 of the Act of 6 April 1960, detailed in the target."}]}
```

## lk-68f21792-e93a-4de1-aff5-e97061e467a2

- inputSha256: `f5a3e2d979b01a9c223dc38cf86fcea75e8681eabf351544506bdfd52abaab02`
- dependencyDigests: `{}`
- passages: public-holidays-act-1974/p-949370b6f6e64dd7a3ba7108 (context), public-holidays-act-1974/p-7d64d489c7bef15bd9812e81 (cited), public-holidays-act-1974/p-3ef70dbeed8d4d2faf1d2ab5 (cited), public-holidays-act-1974/p-2530f5f3042375633e6cdd95 (cited), public-holidays-act-1974/p-8d23a246bb64a4a061e36e77 (cited), public-holidays-act-1974/p-2131697b27055a5de7f16b8a (context), public-holidays-act-1974/p-6dddbece621799c176ae471f (cited), public-holidays-act-1974/p-7b69595e3cc79174ae6ba8cf (context), public-holidays-act-1974/p-863d37dbaf40933dd57c0f9b (cited), public-holidays-act-1974/p-3e9c5e11b93f0c8bf81fe957 (context), public-holidays-act-1974/p-03868b11f2d0ad2bc16bce7e (context), public-holidays-act-1974/p-fa4504dd88c364e53a767f6e (cited), public-holidays-act-1974/p-ea43371c55879a264aada94d (context), association-work-act-2020-12-24/p-0bd272afcd481055e8b3e118 (context), association-work-act-2020-12-24/p-082d03eff04406c129fa0396 (cited), association-work-act-2020-12-24/p-b104184fe21b7ce18a03fd18 (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (context), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (cited), construction-works-act-1960/p-66615fc5718399624c7d620f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-68f21792-e93a-4de1-aff5-e97061e467a2","kind":"prohibition","title":"Public Holidays Act 1974 arts. 1-4: employers may not employ employees (and persons working under another's authority) on ten public holidays a year; exemption for work abroad with equivalent benefits; PWA workers excluded from replacement and pay rules","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"public-holidays-act-1974","passageId":"p-7d64d489c7bef15bd9812e81","quote":"Deze wet is van toepassing op de werknemers en op de werkgevers."},{"id":"e2","sourceId":"public-holidays-act-1974","passageId":"p-7d64d489c7bef15bd9812e81","quote":"met werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon"},{"id":"e3","sourceId":"public-holidays-act-1974","passageId":"p-8d23a246bb64a4a061e36e77","quote":"De werknemer mag tijdens tien feestdagen per jaar niet tewerkgesteld worden."},{"id":"e4","sourceId":"public-holidays-act-1974","passageId":"p-8d23a246bb64a4a061e36e77","quote":"De Koning kan het aantal feestdagen verhogen."},{"id":"e5","sourceId":"public-holidays-act-1974","passageId":"p-6dddbece621799c176ae471f","quote":"De werkgevers zijn, wat de in het buitenland tewerkgestelde werknemers betreft, van de toepassing van deze wet vrijgesteld, wanneer laatstgenoemden, tijdens de periode van tewerkstelling aldaar, voordelen genieten, welke ten minste gelijkwaardig zijn aan deze waarop zij ingevolge deze wet aanspraak hadden kunnen maken."},{"id":"e6","sourceId":"public-holidays-act-1974","passageId":"p-2530f5f3042375633e6cdd95","quote":"De bepalingen van hoofdstuk II, afdeling 2 en hoofdstuk III zijn niet van toepassing op werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst."},{"id":"e7","sourceId":"public-holidays-act-1974","passageId":"p-7d64d489c7bef15bd9812e81","quote":"Deze wet is niet van toepassing op de personen tewerkgesteld door het Rijk, de provincies, de gemeenten"},{"id":"e8","sourceId":"public-holidays-act-1974","passageId":"p-3ef70dbeed8d4d2faf1d2ab5","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in artikel 1, derde lid, genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepalingen vallen."},{"id":"e9","sourceId":"public-holidays-act-1974","passageId":"p-7d64d489c7bef15bd9812e81","quote":"Deze wet blijft van toepassing, in de gevallen en binnen de termijnen die bij koninklijk besluit zullen worden vastgesteld, op de werknemers wier arbeidsovereenkomst of arbeidsprestaties een einde hebben genomen."},{"id":"e10","sourceId":"public-holidays-act-1974","passageId":"p-863d37dbaf40933dd57c0f9b","quote":"Inwerkingtreding : 1 februari 1974"},{"id":"e11","sourceId":"public-holidays-act-1974","passageId":"p-8d23a246bb64a4a061e36e77","quote":"Hij bepaalt de data van die feestdagen hetzij door algemene bepalingen, hetzij door bijzondere bepalingen voor sommige bedrijfstakken of categorie"},{"id":"e12","sourceId":"public-holidays-act-1974","passageId":"p-fa4504dd88c364e53a767f6e","quote":"De werknemer mag tijdens een feestdag tewerkgesteld worden wanneer zondagsarbeid door of krachtens de arbeidswet van 16 maart 1971 is toegestaan."},{"id":"e13","sourceId":"public-holidays-act-1974","passageId":"p-7d64d489c7bef15bd9812e81","quote":"<W 2020-12-24/08, art. 50, 007; Inwerkingtreding : 01-01-2021>"},{"id":"e14","sourceId":"public-holidays-act-1974","passageId":"p-863d37dbaf40933dd57c0f9b","quote":"Inwerkingtreding : 1 februari 1974"},{"id":"e15","sourceId":"public-holidays-act-1974","passageId":"p-2530f5f3042375633e6cdd95","quote":"<Ingevoegd bij W 1999-04-07/32, art. 25; Inwerkingtreding : 01-01-2000>"},{"id":"e16","sourceId":"public-holidays-act-1974","passageId":"p-7d64d489c7bef15bd9812e81","quote":", behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992"},{"id":"e17","sourceId":"public-holidays-act-1974","passageId":"p-7d64d489c7bef15bd9812e81","quote":", behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet"},{"id":"e18","sourceId":"public-holidays-act-1974","passageId":"p-7d64d489c7bef15bd9812e81","quote":"(1)<W 2018-07-18/03, art. 34, 006; Inwerkingtreding : 20-02-2018>"},{"id":"e19","sourceId":"association-work-act-2020-12-24","passageId":"p-082d03eff04406c129fa0396","quote":"ingevoegd bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof"},{"id":"e20","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."},{"id":"e21","sourceId":"public-holidays-act-1974","passageId":"p-7d64d489c7bef15bd9812e81","quote":"behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e23","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt"},{"id":"e24","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden"},{"id":"e25","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht"},{"id":"e26","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen."}],"actor":{"text":"Employers, including persons employing people who work under their authority without an employment contract; staff of public authorities are largely excluded (see exceptions).","evidenceIds":["e1","e2","e7"]},"action":{"text":"May not employ an employee on the ten public holidays a year, whose dates the King sets generally or for particular sectors; the King may increase the number.","evidenceIds":["e3","e4","e11"]},"conditions":[{"text":"The Act keeps applying, in cases and periods set by royal decree, to workers whose contract or work has ended.","evidenceIds":["e9"]}],"exceptions":[{"text":"Employers are exempt for employees working abroad who enjoy at least equivalent benefits during that work.","evidenceIds":["e5"]},{"text":"The replacement-day rules and the holiday pay chapter do not apply to workers under a PWA (local employment agency) contract; staff of the State, provinces, municipalities, their public bodies and institutions of public utility are excluded, except in bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; the King may, on a joint committee's proposal and the National Labour Council's advice, extend or disapply the Act.","evidenceIds":["e6","e7","e21","e8"]},{"text":"An employee may be employed on a public holiday where Sunday work is allowed by or under the Labour Act of 16 March 1971 (art. 10). This is narrower for two groups. Young workers may work on a public holiday only in the cases of art. 12, 3° and 4°, of the Labour Act (accident; urgent work on machines or unforeseen necessity), unless the King allows more (art. 32, §§ 1 and 2). Works covered by the Act of 6 April 1960 on construction works may not be carried out on a public holiday or on a paid replacement day (art. 4, 4°), except under a derogation in the rules on working time and rest days, with notice to the Minister unless the work schedule is one provided in the work rules, and only if the employer has work rules available where the works are carried out (art. 5). Details and the catch-up rest then owed are in lk-62f2468a-2207-45d5-8e7b-074b3bae9759.","evidenceIds":["e12","e22","e24","e23","e25","e26"]},{"text":"Exclusions from the assimilation in art. 1 that must not be relied on for current periods: (1) the consolidated text still prints an exclusion for persons performing services under chapters 1 and 2 of title 2 of the Act of 18 July 2018 (meeting its art. 26 conditions) and for persons providing services for the allowance of art. 90, first paragraph, 1° bis of the Income Tax Code 1992 (footnote: Act of 18 July 2018, in force 20 February 2018), but the Constitutional Court annulled provisions of that Act by judgment 53/2020 (its extent and effect in time are in the limitations); (2) the exclusion for persons doing association work under the Act of 24 December 2020 (meeting its art. 42 conditions), added from 1 January 2021, lost its object when that Act ceased to have effect on 31 December 2021 (its art. 72), so it only matters for work done in 2021.","evidenceIds":["e16","e17","e18","e13","e19","e20"]}],"timing":[{"text":"The Act entered into force on 1 February 1974.","evidenceIds":["e10"]}],"quantities":[{"text":"Ten public holidays a year (minimum; the King may add more).","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-099416cf3914d26b5aee403d7cd9335a. Real articles: art. 1 (scope), art. 2 (extension or exclusion by royal decree), art. 3 (work abroad), art. 3bis (PWA, inserted from 1 January 2000) and art. 4 (ten holidays).","Source: Justel consolidated Dutch text of the Act of 4 January 1974 on public holidays (dossier 1974-01-04/01), in force 1 February 1974, text updated to 31 December 2020 (header of the archived copy); later amendments were not checked. It is legislation; the dates of the ten holidays are in the royal decree of 18 April 1974, which is not part of this package.","Existing proposition lk-bac26262 lists the ten holidays and PC 124 replacement days from the FPS posting sheet (guidance); this proposition is the statutory basis.","Quotes are exact extracted text of the archived copy; some were cut.","For Flie: the planning and time screens should know the company's public holidays (and replacement days) and warn when work is planned on them, without blocking, because work on a holiday is allowed where Sunday work is allowed (art. 10).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the main statutory derogation from the art. 4 prohibition, art. 10 (work on a public holiday is allowed where Sunday work is allowed under the Labour Act), was only mentioned in the Flie limitation; it is now an exception with its quote and a cross-reference to lk-62f2468a. Art. 5 (hours not worked because of a public holiday may not be made up on other days except in cases set by the King, passage p-2131697b27055a5de7f16b8a) is a separate rule and is not claimed here.","Judgment 53/2020 of the Constitutional Court of 23 April 2020 is not archived. According to the Court's information note on its website (read on 24 December 2026), it annuls the Act of 18 July 2018, so also its art. 34, which inserted the first exclusion, and keeps the effects of the annulled provisions for activities performed up to and including 31 December 2020. The archived Act of 24 December 2020 confirms only that provisions inserted by the 2018 Act were annulled by that judgment; Justel's text of art. 1 does not mark the annulment."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e13","e14","e15"],"note":"1 January 2021 is only the start of the last exclusion added to art. 1 (association work, see exceptions). The ban on employment on public holidays has applied since 1 February 1974 and art. 3bis (PWA workers) since 1 January 2000."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-79d6267b-5dee-412a-9b15-7b8944f007d2

- inputSha256: `ef1785040b4372e8fd75cd28b663f7a48c8d8a4b406a8ce5ac854056a44f5d71`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-f912da2f754f71af75f9143b (context), royal-decree-2014-02-11/p-2e8ae3f48a88e0b23afd6aae (cited), royal-decree-2014-02-11/p-6308b1783fcaa4e9c3dc3a29 (context), welfare-act-1996/p-0a8f45901d2b6dd94223209b (context), welfare-act-1996/p-08e7192b9c52777d0f568d10 (cited), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), cleaning-attendance-royal-decree-2024/p-c592341104ba9553ccff9876 (context), cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (cited), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (cited), cleaning-attendance-royal-decree-2024/p-287fe3173ff59e845a0b5e40 (context), presence-registration-act-2013-12-08/p-2d48060660ea96eb7bf9df23 (context), presence-registration-act-2013-12-08/p-bd136e3cdc14d2d1361e6f8d (cited), presence-registration-act-2013-12-08/p-4f62e14a21f716067c3ed15c (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), programme-act-2026/p-6393a50b6bff817441c78085 (context), programme-act-2026/p-53b2450c31c8663d5ce8efed (cited), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79d6267b-5dee-412a-9b15-7b8944f007d2","kind":"obligation","title":"Royal decree 11 February 2014 art. 16, second and third sentences: the registration device used on the site must allow registration through one of the means of art. 3, 1°, 2°, 4° and 5°, and may also allow the means of art. 3, 3°","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-2e8ae3f48a88e0b23afd6aae","quote":"Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 3"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-2e8ae3f48a88e0b23afd6aae","quote":"in artikel 3, 1°, 2°, 4° en 5° bedoelde middelen"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-2e8ae3f48a88e0b23afd6aae","quote":"Het mag ook de registratie mogelijk maken via het in artikel 3, 3° bedoelde middel."},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-08e7192b9c52777d0f568d10","quote":"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats."},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-08e7192b9c52777d0f568d10","quote":"De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet"},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e11","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-971fc297d1ed247a2000ce8d","quote":"Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 5, 1°, 2°, 4° en 5° bedoelde middelen."},{"id":"e12","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-1f28e9376a85a3ca085e3fd0","quote":"Dit besluit treedt in werking op 1 september 2024."},{"id":"e13","sourceId":"presence-registration-act-2013-12-08","passageId":"p-bd136e3cdc14d2d1361e6f8d","quote":"Indien de registratie gebeurt via een registratieapparaat op de bouwplaats, zijn de in paragraaf 1 bedoelde personen verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats."},{"id":"e14","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e15","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e16","sourceId":"welfare-act-1996","passageId":"p-08e7192b9c52777d0f568d10","quote":"Elke onderaannemer op wie een onderaannemer bedoeld in het derde lid of op wie elke volgende onderaannemer een beroep doet"},{"id":"e17","sourceId":"programme-act-2026","passageId":"p-53b2450c31c8663d5ce8efed","quote":"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats."},{"id":"e18","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e19","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"De Koning kan het bedrag bedoeld in het eerste lid wijzigen."}],"actor":{"text":"Art. 16 itself names no duty-bearer for the device. Under Welfare Act art. 31quater § 2, the persons of § 1 (the construction management in charge of execution, the contractors it engages and every subsequent subcontractor) are responsible for the delivery, placement and proper functioning of the registration device on the site: until 31 December 2026 where registration takes place through a device on the site (text inserted by the Act of 8 December 2013), and from 1 January 2027 without that condition (Programme Act of 30 May 2026, art. 125; royal decree of 16 September 2026, art. 8).","evidenceIds":["e4","e5","e13","e16","e17","e14","e15"]},"action":{"text":"The registration device used on the site must make it possible to register through one of the means referred to in art. 3, 1°, 2°, 4° and 5° of the royal decree; it may also allow registration through the means of art. 3, 3°.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies only within section 4 of chapter V of the Welfare Act, which this decree implements: temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (art. 31bis, § 2; the King may change the amount; see lk-35dba91e-200a-4627-ae4d-00bff61477f4). On a site below that amount this requirement does not apply.","evidenceIds":["e18","e19"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) the section of the Welfare Act that art. 16 implements does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969 (scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). For them the royal decree of 15 May 2024, in force since 1 September 2024, sets its own, similarly worded requirement for the device (art. 12, referring to the means of its art. 5). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12"]}],"limitations":["Read from the archived Justel consolidated text of the royal decree of 11 February 2014, updated only to 19 December 2022. The royal decree of 16 September 2026 (in force 1 January 2027) does not amend art. 16; the change that the Programme Act of 30 May 2026, art. 125, makes to the duty-bearer rule of Welfare Act art. 31quater, § 2, is stated in the actor. Verify the version in force for each date.","Research proposition only, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Reading of 'een van': the Dutch text requires that the device make registration possible 'via een van de ... bedoelde middelen' (through one of the means of art. 3, 1°, 2°, 4° and 5°). The original record read this as accepting all four means; the Dutch wording alone does not settle whether the device must accept each of the four means or whether any one of them is enough, and the French text is not archived, so that reading is left open. The means of art. 3, 3° are optional ('mag ook').","The duty-bearer is taken from Welfare Act art. 31quater § 2: the wording from 1 January 2027 from the archived consolidation (footnote 3, Programme Act of 30 May 2026 art. 125), the wording before that date from the archived Act of 8 December 2013, art. 9 (presence-registration-act-2013-12-08, passage p-bd136e3cdc14d2d1361e6f8d); according to the notes in the consolidation, the only amendment in between (in force 25 February 2023) concerns the King's power in the last paragraph of § 2. How this duty relates to the contractor's check of compatible means in art. 15 of the royal decree (a neighbouring passage) was not analysed here.","Carried over from the original record (2026-12-10): from 1 January 2027 the Welfare Act, art. 31sexies, § 2, last paragraph (inserted by art. 127 of the Programme Act of 30 May 2026, read in the consolidated welfare-act-1996), provides that, where the registration means used on the site is the online application of social security, every person presenting at the site must have a registration means of their own, by derogation from the preceding paragraphs of § 2; art. 16 implements § 2, so how its duty to inform co-contractors applies where the online application is the means is not settled by the texts read. Art. 16 itself is not amended by the royal decree of 16 September 2026.","Split from lk-c766ebe0-024d-46ec-b9d8-30a11bd647e4: this record keeps the requirement on the registration device (art. 16, second and third sentences); the duty to inform co-contractors is lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from royal-decree-2014-02-11 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: one quotation was completed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c766ebe0-024d-46ec-b9d8-30a11bd647e4","evidenceIds":["e1","e3"],"note":"Atomic successor holding the second and third sentences of art. 16 (requirement on the registration device); the duty to inform co-contractors is split off as lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b."}]}
```

## lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af

- inputSha256: `2cc5b8b1db0e47fa55316929f73d88910ac93188c770c1ecfb337270a574e17c`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-6ddb6a41b98cf86ba71cdfda (context), programme-act-2026/p-c413117258a104c27d2b409b (cited), programme-act-2026/p-7909b514d3e8858d6b7fedfb (cited), programme-act-2026/p-82f7bd926ac983d912eac507 (context), income-tax-code-art-275-5-income-2026/p-54f596b7fda72274795960da (context), income-tax-code-art-275-5-income-2026/p-29315a0fe98fff43446d9474 (cited), income-tax-code-art-275-5-income-2026/p-943d61f6c2fe23976457d5ad (cited), income-tax-code-art-275-5-income-2026/p-4500cac5b5f4a47e21e163d6 (context), income-tax-code-art-275-5-income-2026/p-8e67ee0e9ea68f8ac2f18d59 (cited), income-tax-code-art-275-5-income-2026/p-5df3128b5bbbadbb8420ed5f (context), income-tax-code-art-275-5-income-2026/p-73dd481789e3d020b96ba872 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af","kind":"definition","title":"Shift premium and night premium definitions for the withholding tax exemption for shift and night work (Programme Act 2026, arts. 34 and 35)","actor":{"text":"Employers applying the partial exemption from paying over withholding tax for shift and night work under art. 275^5 of the Income Tax Code 1992.","evidenceIds":["e1"]},"action":{"text":"For §§ 1 and 3, a shift premium is a premium for shift work that raises the hourly pay for an hour worked in shifts by at least 2% and is laid down in a collective agreement, the work rules or the employment contract; a night premium under § 2 also counts as a shift premium for §§ 1 and 3. § 1/1, which applies only to remuneration paid or attributed until 31 December 2026, uses the definition of § 1. For § 2, a night premium is a premium granted for night work in accordance with art. 35, §§ 2 to 5, of the Labour Act of 16 March 1971 that raises the hourly pay for a night hour by at least 12% and is laid down in the same way. The words 'performances between 20:00 and 06:00' in § 2 are replaced by night work as defined in art. 35, § 1, of the Labour Act. That definition does not bring every such worker into § 2: workers who only work between 06:00 and 24:00 and workers who usually start work from 05:00 stay excluded (art. 275/5, § 2, second paragraph).","evidenceIds":["e1","e2","e3","e5","e6","e7","e8","e9","e12"]},"conditions":[{"text":"A shift premium (§§ 1 and 3) or night premium (§ 2) must be laid down in a collective labour agreement, the work rules or an employment contract between employer and worker.","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"§ 5, the scheme for team work on immovable property carried out on location, has its own test: an enterprise covered by § 5 that pays or grants the minimum gross hourly wage of that paragraph (EUR 17.64, the indexed amount in the archived text for income 2026) is deemed to have paid or granted a shift premium as referred to in § 1, first paragraph. The amount is adjusted to the index on 1 January of each year (§ 5), so EUR 17.64 must not be used after 2026.","evidenceIds":["e10","e11","e13"]}],"timing":[{"text":"Section 4 applies to remuneration paid or attributed from 1 June 2026.","evidenceIds":["e4"]}],"quantities":[{"text":"Shift premium (§§ 1 and 3) at least 2% of hourly pay for a shift hour; night premium (§ 2) at least 12% of hourly pay for a night hour.","evidenceIds":["e1","e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the archived Justel page of the Programme Act of 30 May 2026 as published (Belgian Official Gazette of 1 June 2026). It shows amending wording only, not the consolidated amended codes.","The archived HTML renders some characters (degree sign, paragraph sign, accented letters) as U+FFFD and flattens superscript article numbers (for example 'artikel 2755' is art. 275^5 ITC 1992 and '2750/2' is a new art. 275^0/2 or similar); quotes keep the extracted characters.","Flie does not compute payroll or withholding tax; this is context for payroll-export reconciliation only. Current force and later amendments not verified.","Cross-check 2026-12-08: labour-act-1971 art. 35 (Justel, text updated to 1 June 2026; p-d2468476d92d8240d8cc36be), § 1, defines night work as work between 20:00 and 06:00; §§ 2 to 5 set a 23:00 to 06:00 window and a minimum premium for the distribution and related sectors (listed joint committees do not include PC 124). Consolidated art. 275/5 is now archived (income-tax-code-art-275-5-income-2026, FisconetPlus): its header records that § 1, seventh paragraph, and § 2, second and sixth paragraphs, as replaced by Programme Act 2026 arts. 34 and 35, apply to remuneration paid from 1 June 2026 (p-d7356a0779aadeba1702d2fc); § 1 (p-54f596b7fda72274795960da) has the shift-work definition, the 22.8 pct. rate and the shift premium of at least 2 pct. laid down in a CAO, the work rules or the employment contract; § 2 (p-943d61f6c2fe23976457d5ad) has the night-work 22.8 pct. rate and the night premium of at least 12 pct. under art. 35, §§ 2 to 5, of the Labour Act. The temporary § 1/1 inserted by various-fiscal-provisions-act-2024-05-12 art. 68 (p-669bc7eac53eb13a42f1e380) applies only to remuneration paid until 31 December 2026. Whether construction shift work commonly qualifies was not analysed. Current force not certified.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct Programme Act arts. 34 and 35; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm (16 November 2021, not law; p-b0105ce63820c57a12bf92dc, p-089f2921d45be64da64d31bd) requires for art. 275/5 §§ 1 and 2 that a shift premium (ploegenpremie) is paid, without a minimum percentage; defines night work for the exemption as work between 20:00 and 06:00, with the same exclusion of workers who only work between 06:00 and 24:00 or usually start from 05:00 as the present § 2; and for § 5 treats a minimum gross hourly wage paid to the team as meeting the premium requirement, which § 5, second paragraph, of the Code itself provides. It predates the 2% and 12% minimums of arts. 34 and 35 and does not contradict them. fisconet-faq-shift-night-work-one-third-norm (updated to 31 August 2015) covers only the one-third norm; fisconet-commentary-art-275-5-cit92 lists circulars and case law, including Constitutional Court judgment 74/2026 of 18 June 2026 on the shift-work definition (p-69b9488db2595cacb49b38c4); that judgment is now archived as constitutional-court-2026-074 and holds that the requirement of art. 275/5, § 2, 1° (as applicable for assessment year 2018) that teams follow each other in the course of the day does not breach arts. 10, 11 and 172 of the Constitution (p-db0e40337a33c3a3feff89d4)."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-c413117258a104c27d2b409b","quote":"die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 pct. doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd."},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-c413117258a104c27d2b409b","quote":"worden de woorden \"prestaties verrichten tussen 20 uur en 6 uur\" vervangen door de woorden \"nachtarbeid verrichten, zoals bedoeld in artikel 35, "},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-c413117258a104c27d2b409b","quote":"die de bezoldiging die aan de werknemer wordt toegekend voor een in nachtarbeid gepresteerd uur ten minste 12 pct. doet toenemen"},{"id":"e4","sourceId":"programme-act-2026","passageId":"p-7909b514d3e8858d6b7fedfb","quote":"Art. 35. Deze afdeling is van toepassing op de bezoldigingen die vanaf 1 juni 2026 worden betaald of toegekend."},{"id":"e5","sourceId":"programme-act-2026","passageId":"p-c413117258a104c27d2b409b","quote":"Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan"},{"id":"e6","sourceId":"programme-act-2026","passageId":"p-c413117258a104c27d2b409b","quote":"Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt."},{"id":"e7","sourceId":"programme-act-2026","passageId":"p-c413117258a104c27d2b409b","quote":"Voor de toepassing van deze paragraaf wordt onder nachtpremie, een premie begrepen"},{"id":"e8","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-29315a0fe98fff43446d9474","quote":"Voor de toepassing van deze paragraaf wordt onder ploegenpremie, de premie verstaan bedoeld in paragraaf 1, zevende lid."},{"id":"e9","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-29315a0fe98fff43446d9474","quote":"Deze paragraaf is enkel van toepassing op bezoldigingen die tot 31 december 2026 worden betaald of toegekend."},{"id":"e10","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag), betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend."},{"id":"e11","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing geldt enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie."},{"id":"e12","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-943d61f6c2fe23976457d5ad","quote":"met uitsluiting van de werknemers die enkel prestaties verrichten tussen 6 uur en 24 uur en de werknemers die gewoonlijk beginnen te werken vanaf 5 uur."},{"id":"e13","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"Op 1 januari van elk jaar wordt dat bedrag, desgevallend verhoogd bij toepassing van het achtste lid, aangepast"}]}
```

## lk-9c245777-4bd8-40a0-b16b-6098eb3df50e

- inputSha256: `345ba38410d5bf30d5634487b01beddd0f6a2d5b38bcb523a358e0dbfebd41ae`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-da9119f4a57261d0a5799a49 (cited), programme-act-2026/p-385220488e8a6cbcf6a31f8f (cited), programme-act-2026/p-92c633ae72c8adfefd68aa51 (context), programme-act-2026/p-f213934d6810efc081cd4681 (cited), programme-act-2026/p-4706fdcae1579d7590d21e03 (cited), programme-act-2026/p-d42c6588c92330adc657a591 (cited), programme-act-2026/p-b6ccf84820ed6d103e96b3a9 (cited), programme-act-2026/p-7112f73158e086df0f18ea08 (context), programme-act-2026/p-385d25ca99d1d9232e71ebd3 (context), programme-act-2026/p-587d581d25b32660052c249d (cited), programme-act-2026/p-4df8eb6e6b3ae8ca743eaf10 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9c245777-4bd8-40a0-b16b-6098eb3df50e","kind":"financial","title":"Wage index moderation: indexation of base wages for reference wages above EUR 4,000 has effect only up to 2 percent of the reference wage capped at EUR 4,000 until the moderation effect is reached (Programme Act 2026, arts. 56 to 63)","actor":{"text":"Employers and workers bound by an employment contract under the Act of 27 June 1969 (and listed public-sector and other persons), and sector or company wage scales within the Act of 5 December 1968, where the reference wage exceeds EUR 4,000.","evidenceIds":["e1","e2","e6"]},"action":{"text":"From 1 June 2026, legal, regulatory and contractual provisions linking scale and real base wages to an indexation mechanism have effect only up to 2 percent of the reference wage capped at EUR 4,000, until the moderation effect (cumulative index of 2% since the start of the period) is reached; afterwards indexation again has full effect and any index above 2% at that moment applies to the full reference wage. A second moderation period applies from 1 January 2028 on the same terms, with the EUR 4,000 limit then linked to the pivot index of 1 June 2026.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"The reference wage is the indexed fixed monthly basic wage of the scale, on a full-time basis; it is the indexed contractual basic wage where no scale wage was set or where the contractual wage is higher than the scale wage (art. 56). For workers paid by the hour, the monthly reference wage is the hourly wage multiplied by the full-time weekly working time for the function, multiplied by thirteen and divided by three; for a daily wage in a five-day week it is the daily wage multiplied by sixty-five and divided by three; part-time wages are converted to full time.","evidenceIds":["e6","e10","e11","e12"]},{"text":"Whether the EUR 4,000 is exceeded is assessed at the moment the indexation mechanism is applied.","evidenceIds":["e2"]},{"text":"The reference wage of a person who enters service after the start of the first moderation period is deemed to have undergone the index adjustments since the start of that period (art. 59, § 6); the same applies, for the second period, to a person who enters service with the employer concerned after 1 January 2028 (art. 60, § 6; that date moves with a date set by the King under art. 60, § 7). The 2 percent count therefore does not start again at the hiring date.","evidenceIds":["e8","e9"]},{"text":"Employers are deemed to apply index clauses in laws, regulations and individual or collective agreements in accordance with these rules; any contrary clause is treated as non-existent (art. 61).","evidenceIds":["e13"]}],"timing":[{"text":"First moderation period from 1 June 2026; second from 1 January 2028 or a date set by the King under art. 60, § 7; chapter in force on the day of publication in the Gazette (art. 63). The first period ends on the day, set by royal decree, on which the moderation effect was reached for all wages with an index mechanism (art. 56, 4°); for the individual worker the limit already stops when the index percentages since the start of the period add up to 2 percent (art. 59, §§ 3 and 5).","evidenceIds":["e3","e5","e7","e14","e15","e4"]}],"quantities":[{"text":"Threshold and cap EUR 4,000 reference wage per month (full-time); moderation 2 percent per period.","evidenceIds":["e2","e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the archived Justel page of the Programme Act of 30 May 2026 as published (Belgian Official Gazette of 1 June 2026). It shows amending wording only, not the consolidated amended codes.","The archived HTML renders some characters (degree sign, paragraph sign, accented letters) as U+FFFD and flattens superscript article numbers (for example 'artikel 2755' is art. 275^5 ITC 1992 and '2750/2' is a new art. 275^0/2 or similar); quotes keep the extracted characters.","Flie does not compute payroll or withholding tax; this is context for payroll-export reconciliation only. Current force and later amendments not verified.","Wording 'slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro' is reproduced. No implementing royal decree (art. 62) or end-of-period decision of the King was found in the archive (search for 'loonmatiging', 'indexmatiging' and '4.000'). pc124-minimum-wages-2026 (FOD WASO page last edited 8 October 2026, p-f05d945692af1c368dbca72d) records a PC 124 indexation of 0.834833 pct. in October 2026 and says sector-CAO indexation applies only to minimum wages; it does not mention the moderation, so how PC 124 applies it to hourly scales remains not established.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct Programme Act arts. 56 to 63; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm, fisconet-faq-shift-night-work-one-third-norm and fisconet-commentary-art-275-5-cit92 concern only the art. 275/5 withholding exemptions and do not address this measure.","Cross-check 2026-12-09 (bill and supplementary committee report, not law; chamber-doc-56-1378-001-programme-act-bill passage p-0ff4819b44e85e12e7d67159, chamber-doc-56-1378-039-supplementary-report-social-affairs passages p-c84ea3ebbb0883e1a371b391 and p-075d8ca3be83e31b25820ed5): the index chapters were bill arts. 52 to 84 and are Act arts. 56 to 88 (bill art. 55 is Act art. 59). The bill already set the first moderation period from 1 June 2026. In the second reading of 21 May 2026 the committee adopted the articles and rejected the amendments. Wording not compared line by line.","LR5 improvement 2026-12-11: the title said indexation 'has effect only on 2% of a reference wage', which can be read as indexing 2% of the wage; art. 59, § 1 ('slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro') means effect only up to 2 percent of the reference wage capped at EUR 4,000. The title now follows the action. Claims unchanged."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-385220488e8a6cbcf6a31f8f","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de werknemers en de werkgevers verbonden door een arbeidsovereenkomst"},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt."},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro."},{"id":"e4","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking."},{"id":"e5","sourceId":"programme-act-2026","passageId":"p-d42c6588c92330adc657a591","quote":"Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen"},{"id":"e6","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie."},{"id":"e7","sourceId":"programme-act-2026","passageId":"p-587d581d25b32660052c249d","quote":"Art. 63. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e8","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"Het referteloon van de personen bedoeld in artikel 57 die in dienst zijn getreden na de aanvangsdatum van de eerste matigingsperiode, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvangsdatum van de eerste matigingsperiode."},{"id":"e9","sourceId":"programme-act-2026","passageId":"p-d42c6588c92330adc657a591","quote":"Het referteloon van de in artikel 57 bedoelde personen die na 1 januari 2028 in dienst zijn getreden bij betreffende werkgever, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvang van de tweede matigingsperiode op 1 januari 2028."},{"id":"e10","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"referteloon: het geïndexeerd vast baremiek maandelijks basisloon of, in voorkomend geval, het geïndexeerd contractueel maandelijks basisloon uitgedrukt op voltijdse basis."},{"id":"e11","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"wanneer geen baremiek basisloon werd vastgesteld of wanneer het contractueel loon hoger is dan het baremiek basisloon."},{"id":"e12","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"bepaald door het dagloon te vermenigvuldigen met vijfenzestig en te delen door drie."},{"id":"e13","sourceId":"programme-act-2026","passageId":"p-b6ccf84820ed6d103e96b3a9","quote":"Elk tegenstrijdig beding wordt als niet-bestaande beschouwd."},{"id":"e14","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"eerste matigingsperiode: periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad;"},{"id":"e15","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent."}]}
```

## lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672

- inputSha256: `a1271e74810275d7a3861b8f29c22ba5917ac953cf099c12926da1eeda5c0c27`
- dependencyDigests: `{}`
- passages: recovery-code-art-55/p-ca666b97bb201a4a20e8cb9b (cited), recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (cited), recovery-code-art-55/p-2bba2ae34f1f7d38f95a79c2 (context), recovery-code-art-55/p-09cd636441a49a7fcd17daae (context), recovery-code-art-55/p-0092b24d6492a5a0f04cfbbd (cited), recovery-code-art-55/p-0efd8e5d3aecc5d521db4e14 (context), recovery-code-art-54/p-2972ee5f2782dd611601d0cd (context), recovery-code-art-54/p-db38d9a6a5ee242177fc6071 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672","kind":"exception","title":"Recovery code article 55, § 4: correct withholding releases the principal or contractor from the joint liability of article 54, §§ 1 and 2","actor":{"text":"Principal or contractor paying a (sub)contractor with fiscal and non-fiscal debts at the moment of payment.","evidenceIds":["e1"]},"action":{"text":"When the 15% withholding and payment over were correctly made at every payment of part or all of the price, the article 54, §§ 1 and 2 joint liability is not applied; when they were not, any amounts paid over are deducted from the amount for which the principal or contractor is held liable.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Correct withholding and payment at each payment, not only some payments. The amount to withhold and pay over is 15% of the amount owed, excluding VAT, but no more than the debts of the contractor or subcontractor at the moment of payment (art. 55, §§ 1 and 3; duty in lk-9de34325-7eaf-4a0b-8af3-506b18cb2e9f).","evidenceIds":["e1","e3","e6"]}],"exceptions":[{"text":"Article 55, § 4 names only the joint liability of article 54, §§ 1 and 2. It does not name the separate stepped liability of article 54, § 8, under which the principal, the contractor and every intervening subcontractor are jointly and severally liable when sums claimed from a subcontractor under §§ 1 and 2 are not or not fully paid (lk-1fa9d88c-d368-4d76-b1ba-3a1b01dc88aa). Whether correct withholding on one's own payments also releases from § 8 is not stated in § 4.","evidenceIds":["e1","e4","e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FisconetPlus consolidated Dutch text of the Code on amicable and forced recovery of fiscal and non-fiscal claims (Wetboek Invordering, inserted by the Act of 13 April 2019, Numac 2019041000); the archived page states entry into force on 1 January 2020. The French text, the authentic Belgian Official Gazette publication and later amendments were not checked; current applicability unverified."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"recovery-code-art-55","passageId":"p-bb3b7b39b51fa15c5cb201df","quote":"§ 4. Wanneer de in de paragrafen 1 en 2 bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, wordt de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid niet toegepast."},{"id":"e2","sourceId":"recovery-code-art-55","passageId":"p-bb3b7b39b51fa15c5cb201df","quote":"worden bij de toepassing van de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld."},{"id":"e3","sourceId":"recovery-code-art-55","passageId":"p-0092b24d6492a5a0f04cfbbd","quote":"is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden"},{"id":"e4","sourceId":"recovery-code-art-54","passageId":"p-db38d9a6a5ee242177fc6071","quote":"Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in de paragrafen 1 en 2, niet of niet volledig werd verricht, zullen de opdrachtgever"},{"id":"e5","sourceId":"recovery-code-art-54","passageId":"p-db38d9a6a5ee242177fc6071","quote":"alsook iedere tussenkomende onderaannemer, hiervoor hoofdelijk aansprakelijk zijn."},{"id":"e6","sourceId":"recovery-code-art-55","passageId":"p-ca666b97bb201a4a20e8cb9b","quote":"inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."}]}
```

## lk-b8c62e17-d86d-4673-86d4-9ed69327d93c

- inputSha256: `60559e8222cf371d2ce296690f69f4aa60446c9f35ff2da4fdc423e4ef760242`
- dependencyDigests: `{}`
- passages: recovery-code-art-54/p-8b1b19126d574efa3707e54d (cited), recovery-code-art-54/p-5998899fe58a59894274c8f7 (cited), recovery-code-art-54/p-c321c4a3656fc2aa98f03ac8 (cited), recovery-code-art-54/p-1155ca601a8191ea7a48d4f6 (cited), recovery-code-art-54/p-f0ba965b5ddf336a82b0af03 (cited), recovery-code-art-54/p-d22328da3ac76e998785adc9 (cited), recovery-code-art-54/p-ee3900eb7aca95b2eaf67fd9 (cited), recovery-code-art-54/p-2972ee5f2782dd611601d0cd (cited), recovery-code-art-54/p-db38d9a6a5ee242177fc6071 (context), recovery-code-art-55/p-ca666b97bb201a4a20e8cb9b (cited), recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (cited), recovery-code-art-55/p-2bba2ae34f1f7d38f95a79c2 (context), recovery-code-art-54/p-aa3280b3d544dc879473d44f (context), various-fiscal-provisions-act-2026-02-10/p-7539e7e53cab928dfeafc9c6 (context), various-fiscal-provisions-act-2026-02-10/p-3a164d50b13e72f8ea9e37b1 (cited), various-fiscal-provisions-act-2026-02-10/p-d9d23e8a432e43a64d4dfe25 (context), recovery-code-art-53/p-d6e0acba46cb3ad2b05c47d9 (context), recovery-code-art-53/p-8bce7cf4f3abf43d13f95723 (cited), recovery-code-art-55/p-0efd8e5d3aecc5d521db4e14 (context), recovery-code-art-55/p-09cd636441a49a7fcd17daae (context), recovery-code-art-55/p-0092b24d6492a5a0f04cfbbd (cited), recovery-code-art-58/p-82386ce7af8b966824855dbc (context), recovery-code-art-58/p-54dfe4105857b24085801843 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-b8c62e17-d86d-4673-86d4-9ed69327d93c","kind":"financial","title":"Recovery code article 54: joint liability for a (sub)contractor's tax debts, capped at 35% of the price","actor":{"text":"Principal engaging a contractor, or contractor engaging a subcontractor, for article 53 works.","evidenceIds":["e1","e2"]},"action":{"text":"Is jointly and severally liable for the fiscal and non-fiscal debts of its co-contractor, including debts of the partners of a company without legal personality acting as (sub)contractor; Civil Code articles 5.160 to 5.164 apply.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The co-contractor has fiscal and non-fiscal debts when the agreement is concluded; the liability also covers debts arising during performance of the agreement.","evidenceIds":["e1","e2","e6"]}],"exceptions":[{"text":"The liability is not applied where the 15% withholding of article 55 was correctly made at each payment to a (sub)contractor with debts (15% of the amount owed, excluding VAT, but no more than the debts of the contractor or subcontractor at the moment of payment; article 55, §§ 1 and 3), and amounts paid over reduce it where the withholding was not correctly made (article 55, § 4); it does not apply where the social security joint liability of article 30bis, § 3 or 30ter, § 2 of the Act of 27 June 1969 was already applied to the same principal or contractor (article 54, § 7).","evidenceIds":["e7","e8","e9","e13","e14"]},{"text":"Sums under a correctly observed instalment plan, and debts in the suspension during the suspension period of a judicial reorganisation (Code of Economic Law, book XX, title V), do not count as debts for the joint liability and the withholding (Recovery Code art. 53, second paragraph).","evidenceIds":["e12"]},{"text":"Arts. 54 and 55 do not apply to a principal who is a natural person in so far as the works are carried out for purely private purposes (Recovery Code art. 58; see lk-abd95904-7ee4-47cf-905d-4169aba39be0).","evidenceIds":["e15"]}],"timing":[{"text":"Debts existing at conclusion of the agreement may be claimed whatever their date of establishment.","evidenceIds":["e5"]}],"quantities":[{"text":"Liability limited to 35 percent of the total price of the works entrusted to the contractor or subcontractor, excluding VAT.","evidenceIds":["e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FisconetPlus consolidated Dutch text of the Code on amicable and forced recovery of fiscal and non-fiscal claims (Wetboek Invordering, inserted by the Act of 13 April 2019, Numac 2019041000); the archived page states entry into force on 1 January 2020. The French text, the authentic Belgian Official Gazette publication and later amendments were not checked; current applicability unverified.","The archived page states that article 54 was amended by article 35 of the Act of 10 February 2026 (Belgian Official Gazette of 27 February 2026, Numac 2026001286, archived as various-fiscal-provisions-act-2026-02-10), in force on 9 March 2026, and shows the text after that amendment. Art. 35 only replaces the Civil Code reference in § 3 (old arts. 1200 to 1216 by Book 5 arts. 5.160 to 5.164) and leaves §§ 1, 2 and 4 to 8, including the 35 percent cap, untouched. Whether the move to the Book 5 rules on joint and several debtors changes anything in substance is not shown by the archived text. The social counterpart, art. 30bis § 3 of the Act of 27 June 1969, still refers to old Civil Code arts. 1200 to 1216. vat-act-2026-02-10 is a different act of the same date (Numac 2026001291). Current force is not certified.","The stepped liability of contractors higher in the chain and, last, of the principal where a subcontractor does not pay a claim under §§ 1 and 2 (article 54, § 8) is in lk-1fa9d88c-d368-4d76-b1ba-3a1b01dc88aa; the duty to withhold (article 55) is in lk-9de34325-7eaf-4a0b-8af3-506b18cb2e9f."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"recovery-code-art-54","passageId":"p-5998899fe58a59894274c8f7","quote":"§ 1. De opdrachtgever die, voor de in artikel 53, eerste lid, 1°, vermelde werken een beroep doet op een aannemer die fiscale en niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de schulden van zijn medecontractant."},{"id":"e2","sourceId":"recovery-code-art-54","passageId":"p-c321c4a3656fc2aa98f03ac8","quote":"§ 2. De aannemer die, voor de in artikel 53, eerste lid, 1°, vermelde werken een beroep doet op een onderaannemer die fiscale en niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de schulden van zijn medecontractant."},{"id":"e3","sourceId":"recovery-code-art-54","passageId":"p-1155ca601a8191ea7a48d4f6","quote":"§ 3. De artikelen 5.160 tot en met 5.164 van het Burgerlijk Wetboek zijn toepasselijk op de in de paragrafen 1 en 2 bedoelde hoofdelijke aansprakelijkheid."},{"id":"e4","sourceId":"recovery-code-art-54","passageId":"p-d22328da3ac76e998785adc9","quote":"§ 5. De in dit artikel vermelde hoofdelijke aansprakelijkheid geldt ook voor de fiscale en niet-fiscale schulden van de vennoten van een vennootschap zonder rechtspersoonlijkheid die optreedt als aannemer of onderaannemer."},{"id":"e5","sourceId":"recovery-code-art-54","passageId":"p-f0ba965b5ddf336a82b0af03","quote":"§ 4. De hoofdelijke aansprakelijkheid wordt beperkt tot 35 percent van de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer, exclusief belasting over de toegevoegde waarde.\nZij kan worden aangewend voor de betaling van de fiscale en niet-fiscale schulden die bestaan op het ogenblik van het afsluiten van de overeenkomst, ongeacht hun datum van vestiging."},{"id":"e6","sourceId":"recovery-code-art-54","passageId":"p-ee3900eb7aca95b2eaf67fd9","quote":"§ 6. De hoofdelijke aansprakelijkheid bedoeld in dit artikel is eveneens van toepassing op de fiscale en niet-fiscale schulden van de aannemer of onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst."},{"id":"e7","sourceId":"recovery-code-art-54","passageId":"p-2972ee5f2782dd611601d0cd","quote":"De in dit artikel bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of aannemer is niet van toepassing wanneer de in artikel 30bis"},{"id":"e8","sourceId":"recovery-code-art-55","passageId":"p-bb3b7b39b51fa15c5cb201df","quote":"wordt de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid niet toegepast."},{"id":"e9","sourceId":"recovery-code-art-55","passageId":"p-bb3b7b39b51fa15c5cb201df","quote":"de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld."},{"id":"e10","sourceId":"recovery-code-art-54","passageId":"p-8b1b19126d574efa3707e54d","quote":"Artikel 54 gewijzigd door artikel 35 van de wet d.d. 10.02.2026 (B.S.: 27.02.2026; Numac: 2026001286). Inwerkingtreding: 09.03.2026"},{"id":"e11","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-3a164d50b13e72f8ea9e37b1","quote":"In artikel 54, § 3, van hetzelfde Wetboek, worden de woorden \"De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek\" vervangen door de woorden \"De artikelen 5.160 tot en met 5.164 van het Burgerlijk Wetboek\"."},{"id":"e12","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"De sommen waarvoor een correct nageleefd afbetalingsplan bestaat en de schulden in de opschorting tijdens de periode van opschorting die wordt bedoeld in het Wetboek van economisch recht, boek XX, titel V, met betrekking tot de gerechtelijke reorganisatie, worden niet beschouwd als schulden in de zin van de artikelen 54 tot 59."},{"id":"e13","sourceId":"recovery-code-art-55","passageId":"p-ca666b97bb201a4a20e8cb9b","quote":"inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e14","sourceId":"recovery-code-art-55","passageId":"p-0092b24d6492a5a0f04cfbbd","quote":"is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden"},{"id":"e15","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-09","evidenceIds":["e10","e11"],"note":"Start of the reference in art. 54, § 3, of the Recovery Code to arts. 5.160 to 5.164 of the Civil Code, the latest quoted part (Act of 10 February 2026, art. 35). The archived page shows no other amendment of art. 54, which with art. 55 is in force since 1 January 2020; the liability and the 35 percent cap therefore applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef

- inputSha256: `f71c5a36e329a5098ba7e19e2edd0afbf61b2b55526dfe78727e1bcea29676e2`
- dependencyDigests: `{}`
- passages: programme-act-2022-12-26/p-7a8ba394d30c01cd4d4566f6 (context), programme-act-2022-12-26/p-bfd190c47798070e3704145e (cited), programme-act-2022-12-26/p-5b3e6ec1dcce75a07c447afe (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef","kind":"obligation","title":"Presence registration for cleaning and/or maintenance activities within Programme Act 2022 art. 22, 2°: a contractor or subcontractor engaging a self-employed person ensures that person holds a compatible registration means, otherwise supplies one or contractually provides another registration method; a contractor working in person is responsible for its own compatible means (Programme Act 26 December 2022, art. 37, second to fourth paragraphs)","actor":{"text":"A contractor or subcontractor that engages a self-employed person for cleaning and/or maintenance activities at a workplace within the chapter; and a contractor that itself performs such activities in person.","evidenceIds":["e1","e3"]},"action":{"text":"The contractor or subcontractor engaging a self-employed person must make sure that the self-employed person holds a registration means compatible with the registration device at the workplace; if not, it must either supply one or contractually provide that it will carry out the self-employed person's registration through another registration method referred to in art. 24, section 1, first paragraph, 2°. A contractor that itself performs maintenance and/or cleaning activities in person bears responsibility for a registration means compatible with the registration device used at the workplace.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies only to cleaning and/or maintenance activities as defined in article 22, 2° (as replaced by the Act of 5 November 2023, art. 17, in force 3 December 2023): a cleaning and/or maintenance activity within article 1 § 1, fifth paragraph, of the royal decree of 9 February 1971 establishing certain joint committees, that is also work in immovable property within article 19 § 2, 2°, third paragraph, of the VAT Code and that is subject to a declaration under article 30bis § 7 of the Act of 27 June 1969, whatever the joint committee of the performing undertaking; the three elements are cumulative (scope recorded in lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8).","evidenceIds":["e6","e7","e8","e9"]},{"text":"What counts as compatible is defined by royal decree deliberated in the Council of Ministers after advice of the Data Protection Authority (art. 37, fifth paragraph).","evidenceIds":["e4"]},{"text":"Who is a contractor or subcontractor (art. 22, 5° and 6°). A contractor is (i) anyone who undertakes for a price to carry out cleaning and/or maintenance activities for a principal or have them carried out, (ii) the contractor of art. 30bis, § 7, fifth paragraph, a) and b), of the Act of 27 June 1969, and (iii) every subcontractor towards the subcontractors after it. Case (ii), a), needs no price and no client: it is the contractor that is its own principal, that is, carries out the works or has them carried out for its own account in order to dispose of the immovable property afterwards in whole or in part. Case (ii), b), works carried out for own account, as now worded excludes cleaning and/or maintenance activities. A subcontractor is anyone who undertakes for a price, directly or indirectly and at any stage, to carry out the activity entrusted to the contractor or a part of it, to have it carried out or to make workers available for it.","evidenceIds":["e10","e11","e12","e13","e14","e15"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Scope: Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (programme-act-2022-12-26, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out (arts. 22-23, see lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8); it is distinct from the construction-site presence registration of the Wellbeing at Work Act (Checkinatwork). A construction company is concerned only where it is itself a contractor or subcontractor for cleaning and/or maintenance activities within art. 22, 2° (see the scope condition), that is, where it undertakes for a price to carry them out, have them carried out or make workers available for them, or where it is its own principal and carries them out or has them carried out for its own account in order to dispose of the property afterwards (art. 22, 5° and 6°; see the condition on contractors), for example a developer-builder that has a building it is going to sell cleaned by a self-employed cleaner. Ordering them as a client in any other case does not by itself make it one.","Commencement of the chapter depends on a royal decree (art. 48, at the latest 1 January 2024; see lk-7a3e90a5-8c1f-4bfa-8abb-2dc5a6d68a47). The Justel annotation of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) gives 1 January 2024. Current force not certified.","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid them. Consult the original before independent review.","Compatibility is set by the royal decree of 15 May 2024 (cleaning-attendance-royal-decree-2024, in force 1 September 2024): art. 12 (passage p-971fc297d1ed247a2000ce8d) requires the device at the workplace to accept the art. 5 means listed in lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d. Not linked as a typed edge here; read that record for what counts as compatible.","The 'other registration method' of art. 24, section 1, first paragraph, 2° is recorded in lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91 (not linked as a typed edge here).","Sanction: social-penal-code-2010 art. 137/3, 1° (passage p-f4757ca2ab640871041b1e6b) punishes contractors and subcontractors, their appointees or agents with a level 3 sanction for a breach of art. 37, second, third and fourth paragraphs, the fine multiplied by the number of persons concerned; see lk-db569018-5d31-4d40-a247-49a71adc4ff6.","Not split further: the second to fourth paragraphs share the contractor/subcontractor as duty bearer and the same sanction line (art. 137/3, 1°); the fourth paragraph (contractor working in person) is kept here as the contractor's own-means duty.","Negative scenario: a contractor that engages only employees (no self-employed person) and does not itself work in person has no duty under these paragraphs; the employer duty of the first paragraph is in lk-d140d99d-3fec-496c-8de5-c319a92e287b.","LR5 improvement 2026-12-11: split from the compound record lk-5e43ecbb-4227-458d-8ca9-e3dec70293fb, which joined three duty bearers with different triggers and sanctions; this successor keeps only the contractors' and subcontractors' duties of art. 37, second to fourth paragraphs (sanction art. 137/3, 1°). Quotations are unchanged from the original.","LR5 improvement 2026-12-11: the action now states the art. 37 fourth-paragraph duty of the contractor working in person, whom the actor names."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-bfd190c47798070e3704145e","quote":"De aannemer of de onderaannemer die een beroep doet op een zelfstandige, moet zich ervan vergewissen dat deze zelfstandige in het bezit is van een registratiemiddel"},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-bfd190c47798070e3704145e","quote":"Zo niet dient de aannemer of de onderaannemer er hem een te bezorgen of contractueel te bepalen dat hij de registratie van de zelfstandige zal uitvoeren via een andere registratiewijze"},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-bfd190c47798070e3704145e","quote":"De aannemer die zelf in persoon onderhouds- en/of reinigingsactiviteiten verricht draagt de verantwoordelijkheid voor het registratiemiddel"},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-bfd190c47798070e3704145e","quote":"wat er onder deze compatibiliteit wordt verstaan."},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>"},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"eenieder die zich ertoe verbindt om tegen een prijs voor een opdrachtgever onderhouds- en/of reinigingsactiviteiten uit te voeren of te laten uitvoeren;"},{"id":"e11","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"- de aannemer, bedoeld in artikel 30bis"},{"id":"e12","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;"},{"id":"e13","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"tegen een prijs de aan de aannemer toevertrouwde onderhouds- en/of reinigingsactiviteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen."},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [14 , met uitzondering van de activiteiten van reiniging en/of onderhoud"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-5e43ecbb-4227-458d-8ca9-e3dec70293fb","evidenceIds":["e1","e3"],"note":"Atomic successor: the contractors' and subcontractors' duties under art. 37, second to fourth paragraphs, which the original combined with the employer's and the user's duties."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 37. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cea528cd-24b3-4235-8518-a8dad3138083

- inputSha256: `f7cb875ec35f5e5272c8e1f55e3536a63f3c929b954119e05b313d8ed1440db6`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-71cb68001458447a03c3279a (context), royal-decree-2014-02-11/p-83d021b5b8f853768ab857b0 (cited), royal-decree-2014-02-11/p-b17d1eb01de7807d48c45c01 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-3f238f838f8bc4529a23abea (context), checkinatwork-amendment-royal-decree-2026-09-16/p-c603c4996ac6e7824e269587 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-8277d5f64c7644bb84f890c4 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), rsz-dmfa-check-in-at-work/p-8230046f85589b2e80adcbae (context), rsz-dmfa-check-in-at-work/p-1525ce967fc7662bf0065994 (cited), rsz-dmfa-check-in-at-work/p-04e791e223909a40d165830a (cited), rsz-dmfa-check-in-at-work/p-6ef7f2c3988df4afdd6dae3d (context), liantis-checkinatwork-postponement-2026-09-11/p-11c7b10b1ca25d1f0689c960 (context), liantis-checkinatwork-postponement-2026-09-11/p-21f732a0a8e2cc773b8ef4da (cited), liantis-checkinatwork-postponement-2026-09-11/p-f6c14bf57f398e5839c4c493 (context), liantis-checkinatwork-postponement-2026-09-11/p-7f9e5914699349f4138ce20a (cited), liantis-checkinatwork-postponement-2026-09-11/p-b9e15aa6f19403b036ecdf39 (context), rsz-ciao-employer-page/p-0641e6d451465f0caf204963 (cited), rsz-ciao-employer-page/p-1bf8629313e90e92cfb2937d (cited), rsz-ciao-employer-page/p-73690db743d47a0ba420829d (context), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), rsz-ciao-leaflet-construction/p-4edcc0eb2095a8d3b70bae2e (context), rsz-ciao-leaflet-construction/p-adb995d376d6050a86c68b41 (cited), rsz-ciao-leaflet-construction/p-e269421b5f32aa4a895c40c4 (context), hrpbw-advice-281-check-out-construction/p-b3433341fcc687975bc0415e (context), hrpbw-advice-281-check-out-construction/p-3b680f377d402f932ce39af3 (cited), hrpbw-advice-281-check-out-construction/p-14d60db53a48869ba5d70323 (context), nar-advice-2465-attendance-registration/p-0cd5d89b427aa9ac3351b9ae (context), nar-advice-2465-attendance-registration/p-8945046442ec80d69e8d90cc (cited), nar-advice-2465-attendance-registration/p-1f4a58d40d77313b6530b667 (context), news-construction-check-out-2026-02-14/p-86fb15875223b8fe6e2ff18a (cited), rsz-checkinatwork-rest-user-guide-1-4/p-a963f7f824dae890095d9816 (context), rsz-checkinatwork-rest-user-guide-1-4/p-1926ae2ebd268f41dcf50512 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-8f50e2c9980143797eee9e2d (context), rsz-checkinatwork-rest-user-guide-1-4/p-4717a5e587848c87d19fb144 (context), rsz-checkinatwork-rest-user-guide-1-4/p-eefa8d21888b7ebcdd0a1e58 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-7d46518d74d570e5539cca33 (context), rsz-checkinatwork-webservice-page/p-476d8af9648181a65eddddf6 (context), rsz-checkinatwork-webservice-page/p-b98d0f43702bce13aae722c8 (cited), rsz-checkinatwork-webservice-page/p-b9be1eb694a99ac4497683a7 (context), rsz-checkinatwork-procedures-v5/p-b76043a35b1691c05c290d6d (context), rsz-checkinatwork-procedures-v5/p-247a43fafc1c1c262ba9acf9 (cited), rsz-checkinatwork-procedures-v5/p-7844157eba2b4cd8fa7607ba (context), chamber-doc-56-1378-001-programme-act-bill/p-0eec6baacefd0a3f7f8bf0aa (context), chamber-doc-56-1378-001-programme-act-bill/p-cc1ac5656cb7c8a297212a25 (cited), chamber-doc-56-1378-001-programme-act-bill/p-976cc57040869f2d6e6edf55 (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-382351b3d3131cc0fede9024 (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-b4bdfe12e05e792dfd89132c (cited), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-7fc486dba6e7deb19aa02d81 (context), rsz-checkinatwork-procedures-v5/p-9261597446c6e84e22dc01ae (cited), rsz-checkinatwork-faq-2025-10-15/p-cd559f01fa9d5c7e196f115a (context), rsz-checkinatwork-faq-2025-10-15/p-9e9fda5b5d508c7a3bbcfb43 (cited), rsz-checkinatwork-faq-2025-10-15/p-9428cb19d07149c099fce6e5 (context), rsz-checkinatwork-faq-2025-10-15/p-704ad14f90013fc9041292c9 (cited), rsz-checkinatwork-faq-2025-10-15/p-4df8753d33f184739255ac32 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cea528cd-24b3-4235-8518-a8dad3138083","kind":"deadline","title":"Royal decree 11 February 2014 art. 4: registration transmitted and acknowledged when the person enters the workplace","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-83d021b5b8f853768ab857b0","quote":"De gegevensbank maakt tegelijk een onmiddellijke registratie mogelijk wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-83d021b5b8f853768ab857b0","quote":"De registratiegegevens moeten zijn overgezonden en het voorwerp hebben uitgemaakt van een ontvangstbewijs naar het registratieapparaat"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-83d021b5b8f853768ab857b0","quote":"op het ogenblik dat de betrokkene de arbeidsplaats betreedt."},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-83d021b5b8f853768ab857b0","quote":"indien dit apparaat in die mogelijkheid voorziet"},{"id":"e5","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-c603c4996ac6e7824e269587","quote":"worden de woorden \"tegelijk\" en de woorden \"wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter"},{"id":"e6","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-c603c4996ac6e7824e269587","quote":"van voornoemde wet van 4 augustus 1996\", opgeheven."},{"id":"e7","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e8","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e9","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"De registratie moet dagelijks gebeuren"},{"id":"e10","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"de persoon die de werken uitvoert aan het werk gaat."},{"id":"e11","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e12","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e13","sourceId":"rsz-dmfa-check-in-at-work","passageId":"p-1525ce967fc7662bf0065994","quote":"Administratieve instructies RSZ - 2026/4"},{"id":"e14","sourceId":"rsz-dmfa-check-in-at-work","passageId":"p-04e791e223909a40d165830a","quote":"Via Checkinatwork moeten werkgevers en aannemers dagelijks en voorafgaand aan deze activiteiten de aanwezigheid registreren van hun eigen werknemers, van hun onderaannemers en van hun zelfstandige onderaannemers."},{"id":"e15","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-21f732a0a8e2cc773b8ef4da","quote":"De registratie moet gebeuren op het moment dat de betrokkene de werf betreedt en opnieuw wanneer hij de werf verlaat."},{"id":"e16","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-21f732a0a8e2cc773b8ef4da","quote":"Daarbij zal het niet langer mogelijk zijn om personen vooraf te registreren."},{"id":"e17","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-7f9e5914699349f4138ce20a","quote":"Tot en met 31 maart 2027 blijft het huidige systeem van aanwezigheidsregistratie van toepassing."},{"id":"e18","sourceId":"rsz-ciao-employer-page","passageId":"p-1bf8629313e90e92cfb2937d","quote":"Er zal een ‘in’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert op de werkplaats aankomt. Er zal een ‘out’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert de werkplaats verlaat. Rustpauzes moeten niet geregistreerd worden."},{"id":"e19","sourceId":"rsz-ciao-employer-page","passageId":"p-0641e6d451465f0caf204963","quote":"Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. De registratie kan niet op voorhand gebeuren."},{"id":"e20","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"(in ‘real time’) registreren."},{"id":"e21","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"• de werkplaats verlaat (OUT)"},{"id":"e22","sourceId":"hrpbw-advice-281-check-out-construction","passageId":"p-3b680f377d402f932ce39af3","quote":"time worden uitgevoerd door de betrokken persoon zelf, op de arbeidsplaats, bij het begin en het einde van de"},{"id":"e23","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-8945046442ec80d69e8d90cc","quote":"realtime moet gebeuren, zowel bij de check-IN als bij de check-OUT."},{"id":"e24","sourceId":"news-construction-check-out-2026-02-14","passageId":"p-86fb15875223b8fe6e2ff18a","quote":"De registratie moet onmiddellijk en ter plaatse gebeuren."},{"id":"e25","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-1926ae2ebd268f41dcf50512","quote":"de registraties moeten in real time plaatsvinden; registraties met"},{"id":"e26","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-1926ae2ebd268f41dcf50512","quote":"een vertraging van meer dan 10 minuten worden niet aanvaard."},{"id":"e27","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eefa8d21888b7ebcdd0a1e58","quote":"createdPresenceRegistration: deze eigenschap beschrijft de gecreëerde"},{"id":"e28","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eefa8d21888b7ebcdd0a1e58","quote":"notCreatedPresenceRegistration: als deze eigenschap niet leeg is, geeft dit aan dat"},{"id":"e29","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-b98d0f43702bce13aae722c8","quote":"De aanwezigheden moeten onmiddellijk en ter plaatse"},{"id":"e30","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"vrijgesteld van de verplichting om op dat moment aanwezigheden te registreren."},{"id":"e31","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"medewerkers zich bij het eerstvolgende registratiemoment (begin of einde van het werk)"},{"id":"e32","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"In dat geval is er geen aanwezigheidsregistratie gebeurd. Deze situatie kan niet rechtgezet"},{"id":"e33","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-cc1ac5656cb7c8a297212a25","quote":"bouwplaats bij elke aankomst en bij elk vertrek in real"},{"id":"e34","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-b4bdfe12e05e792dfd89132c","quote":"een check-out in real time voorziet en dat op 1 januari"},{"id":"e35","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-9261597446c6e84e22dc01ae","quote":"Check In and Out at Work: Procedures bij technisch defect, nalatigheid"},{"id":"e36","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"3. Lukt de registratie via geen enkel kanaal? Als het probleem niet veroorzaakt wordt door u of\ndoor middelen die u ter beschikking stelt, maar te wijten is aan de infrastructuur"},{"id":"e37","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-9e9fda5b5d508c7a3bbcfb43","quote":"Als een werker vergeten is om een IN te registreren bij de start van de activiteiten, moet hij dat doen\nzodra hij zich dat realiseert, als de activiteiten nog bezig zijn. Als de activiteiten echter al zijn voltooid,\nmoet hij de IN niet meer registreren."},{"id":"e38","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-704ad14f90013fc9041292c9","quote":"Alleen schoonmaakactiviteiten in opdracht van derden vallen onder deze"},{"id":"e39","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-b98d0f43702bce13aae722c8","quote":"REST-webservice van Check in and out at work"},{"id":"e40","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e41","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"De Koning kan het bedrag bedoeld in het eerste lid wijzigen."},{"id":"e42","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e43","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e44","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e45","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e46","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"actor":{"text":"Person registering presence and the registration device.","evidenceIds":["e2"]},"action":{"text":"Registration data must have been transmitted and acknowledged to the device. Until 31 December 2026 the database supports both immediate on-site registration and anticipatory registration; from 1 January 2027 the first paragraph, with the repealed words removed, only provides for immediate registration.","evidenceIds":["e1","e2","e5","e6"]},"conditions":[{"text":"Applies only within section 4 of chapter V of the Welfare Act, which this decree implements: temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (art. 31bis, § 2; the King may change the amount; see lk-35dba91e-200a-4627-ae4d-00bff61477f4). On a site below that amount this requirement does not apply.","evidenceIds":["e40","e41"]},{"text":"The acknowledgement to the device applies if the device provides for it.","evidenceIds":["e4"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) this section of the Welfare Act does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. Those fall under the separate registration regime of that Act, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under this section.","evidenceIds":["e42","e43","e44","e45","e46"]}],"timing":[{"text":"At the moment the person enters the workplace.","evidenceIds":["e3"]},{"text":"From 1 January 2027 the words \"tegelijk\" and the words on on-site and anticipatory registration in the first paragraph are repealed (royal decree of 16 September 2026, arts. 2 and 8). The second paragraph (transmission and acknowledgement when the person enters the workplace) is not amended.","evidenceIds":["e5","e6","e7","e8"]},{"text":"RSZ guidance (Checkinatwork portal page, INSTRUCTION, not law): registration in Checkinatwork must be made daily, before the person who carries out the works starts work; the notice of 30 July 2026 says the IN and OUT obligation only takes effect on 1 April 2027 and that from then works in immovable property can no longer be registered in Check in at work.","evidenceIds":["e9","e10","e11","e12"]},{"text":"RSZ guidance (DmfA administrative instructions 2026/4, INSTRUCTION, not law): through Checkinatwork employers and contractors must register presence daily and before the activities. SECONDARY commentary (Liantis, 11 September 2026, not law): under the new rules registration must happen when the person enters the site and again when leaving, advance registration will no longer be possible, and the current system applies until 31 March 2027.","evidenceIds":["e13","e14","e15","e16","e17"]},{"text":"RSZ guidance for works in immovable property from 1 April 2027 (Check in and out at work employer page and leaflet, INSTRUCTION, not law): an 'in' is registered when the person doing the work arrives at the workplace and an 'out' when that person leaves it; rest breaks are not registered; employees, self-employed persons, temporary agency workers, student workers and trainees register their own presence immediately and on site ('in real time'), and registration cannot be made in advance.","evidenceIds":["e18","e19","e20","e21"]},{"text":"Preparatory texts (not law): the Council of Ministers' press release of 14 February 2026 says registration on leaving must be immediate and on site; the National Labour Council (advice 2.465) records the minister's explanation that registration must be in real time at both check-IN and check-OUT; the High Council (advice 281) describes the draft as requiring registration in real time by the person concerned, at the workplace, at the start and end of the activity.","evidenceIds":["e22","e23","e24"]},{"text":"RSZ technical guidance (REST user guide 1.4 and webservice page, for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; not law): presences are registered immediately and on site; the webservice answers each IN or OUT with the created registration or an error list, so a departure is acknowledged in the same way as an arrival; registrations more than 10 minutes late are not accepted.","evidenceIds":["e25","e26","e27","e28","e29","e11","e39"]},{"text":"Preparatory texts (not law): the bill's explanatory memorandum says the persons concerned must register their presence at each arrival and each departure in real time; the committee report of 20 March 2026 speaks of check-in and check-out in real time from 1 January 2027.","evidenceIds":["e33","e34"]},{"text":"RSZ guidance (procedures v5.0, for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; INSTRUCTION, not law, and not a legal derogation from art. 4 of the decree or art. 31sexies of the Welfare Act): when no channel works because of an infrastructure failure (for example a power cut or internet outage) that is not caused by the employer or by means it provides, the workers are exempt at that moment from registering and register at the next registration moment (start or end of work); the reason invoked may be verified by the competent services; a forgotten registration cannot be put right; RSZ's FAQ of 15 October 2025 (written for cleaning activities) says that a worker who forgot an IN must still register it as soon as this is noticed while the activities are going on, and no longer once they are over.","evidenceIds":["e30","e31","e32","e11","e35","e36","e37","e38"]}],"limitations":["Text in force until 31 December 2026: the archived Justel consolidation of royal-decree-2014-02-11, updated only to 19 December 2022. The amendment from 1 January 2027 is verified in checkinatwork-amendment-royal-decree-2026-09-16 (Justel text, numac 2026201998, Dutch) and agrees with the Gazette excerpt royal-decree-2026-09-16 of 25 September 2026; its art. 8 puts the decree in force on 1 January 2027. Justel has no consolidated version of the 2014 decree from 2027 yet, so the amended wording stated here is reconstructed from the amending instructions and stays to be checked against a consolidation. Amendments between 19 December 2022 and 16 September 2026, if any, were not checked, and title 6, chapter 1 of the Programme Act of 30 May 2026 (in force on the same date) is archived as programme-act-2026 and was read on 9 December 2026 (see the follow-up below).","Reading of the amended first paragraph (\"De gegevensbank maakt een onmiddellijke registratie mogelijk.\") is reconstructed by deleting the repealed words; it is not quoted from a consolidation.","Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8. The portal's and the DmfA instructions' (2026/4, rsz-dmfa-check-in-at-work, guidance) description of daily registration before work describes the current Check in at work service; neither says whether that service still accepts registrations other than immediate ones between 1 January and 1 April 2027. Liantis (SECONDARY) says the current system applies until 31 March 2027, which is commentary, not a transitional rule against art. 8 of the royal decree of 16 September 2026.","Partly answered by guidance and preparatory texts only: the person registers immediately and on site at arrival and at departure (RSZ guidance; legislation on arrival and departure is the Welfare Act, art. 31sexies, § 1 as amended by Programme Act art. 127, recorded in lk-47f4364c-db3f-4846-b262-8988321a843c). The 2014 decree's art. 4, second paragraph (acknowledgement when the person enters the workplace) is not amended and says nothing about departure; whether and when a departure must be acknowledged to the device is not stated in any archived legal text. The High Council's wording 'start and end of the activity' differs from the Act's 'arrival and departure' and from RSZ's guidance that rest breaks are not registered; the Act's wording governs.","Research proposition based on the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: title 6, chapter 1 (arts. 124 to 131) of the Programme Act of 30 May 2026 is archived as `programme-act-2026` (Justel) and was read now. It amends arts. 31ter, § 2, 31quater, § 2, 31quinquies, 31sexies and 31septies of the Welfare Act and art. 132/1 of the Social Penal Code; it does not amend the royal decree of 11 February 2014 itself, and arts. 129 and 131 leave the start to the King, at the latest 1 January 2027. Art. 126 inserts 'onmiddellijk' in art. 31quinquies, first paragraph (data registered and sent immediately to the database), and replaces the third paragraph: each contractor and subcontractor makes sure every person entering the site on its behalf can register before entering or leaving it; art. 127 requires registration at each arrival and departure. This is consistent with the immediate registration of art. 4 from 1 January 2027; the Act does not say whether the current service still accepts other registrations between 1 January and 1 April 2027. Claims unchanged.","Follow-up 2026-12-10: RSZ's REST user guide 1.4, webservice page and procedures v5.0 (guidance) and the bill's memorandum and committee report 024 (preparatory) were added. The webservice acknowledges a departure like an arrival (guidance); still no legal text requires acknowledgement of a departure, and art. 4, second paragraph, is unchanged. Procedures v5.0 covers registrations that cannot be made on entry.","LR5 improvement 2026-12-10: the RSZ procedures v5.0 statement on infrastructure failure stands under timing as guidance, not under exceptions, because no archived legal text provides an exemption for infrastructure failure. The guidance's own limits are added: failures not caused by the employer or by means it provides, and the reason may be verified."]}
```

## lk-d140d99d-3fec-496c-8de5-c319a92e287b

- inputSha256: `d059417fb804b0efe96ef2777c72dfaee6d9e59277313aebbe7b2f17d5a875fc`
- dependencyDigests: `{"lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8": "5ec41511b04e02df6b996877a82c29e741d4bf4f3871506e58e0336638acb32e"}`
- passages: programme-act-2022-12-26/p-7a8ba394d30c01cd4d4566f6 (context), programme-act-2022-12-26/p-bfd190c47798070e3704145e (cited), programme-act-2022-12-26/p-5b3e6ec1dcce75a07c447afe (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (cited), programme-act-2022-12-26/p-a6b08808d447b97ba370501e (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d140d99d-3fec-496c-8de5-c319a92e287b","kind":"obligation","title":"Presence registration for cleaning and/or maintenance activities within Programme Act 2022 art. 22, 2°: the employer delivers to its employees, and to the persons equated with them such as apprentices and trainees, a registration means compatible with the device used at the workplace (Programme Act 26 December 2022, art. 37, first paragraph, read with art. 23)","actor":{"text":"An employer, or a person equated with an employer, that, as contractor or subcontractor, itself performs cleaning and/or maintenance activities within art. 22, 2° (art. 23, 2°), towards its employees and the persons equated with them who carry out those assignments for it (art. 23, 1°; see the condition on equated persons).","evidenceIds":["e1","e3","e9","e10","e11"]},"action":{"text":"Is responsible for delivering to its employees and the persons equated with them a registration means that is compatible with the registration device used at the workplace.","evidenceIds":["e1","e9","e10","e11"]},"conditions":[{"text":"Applies only to cleaning and/or maintenance activities as defined in article 22, 2° (as replaced by the Act of 5 November 2023, art. 17, in force 3 December 2023): a cleaning and/or maintenance activity within article 1 § 1, fifth paragraph, of the royal decree of 9 February 1971 establishing certain joint committees, that is also work in immovable property within article 19 § 2, 2°, third paragraph, of the VAT Code and that is subject to a declaration under article 30bis § 7 of the Act of 27 June 1969, whatever the joint committee of the performing undertaking; the three elements are cumulative (scope recorded in lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8).","evidenceIds":["e5","e6","e7","e8"]},{"text":"The chapter, and so this duty, applies to employers, and persons equated with them, that in the capacity of contractor or subcontractor perform cleaning and/or maintenance activities (art. 23, 2°), and to the employees, and persons equated with them, carrying out assignments for those employers (art. 23, 1°); presence at a workplace where another undertaking performs such activities does not by itself make an employer the bearer of this duty. The scope is recorded in lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8.","evidenceIds":["e3","e9"]},{"text":"What counts as compatible is defined by royal decree deliberated in the Council of Ministers after advice of the Data Protection Authority (art. 37, fifth paragraph).","evidenceIds":["e2"]},{"text":"Persons equated with employees for this chapter (art. 23, 1°): a) persons who work under the authority of another person otherwise than under an employment contract, except those who work for the remuneration of article 90, first paragraph, 1° bis, of the Income Tax Code 1992; b) posted workers and posted self-employed persons; c) persons in vocational training whose programme includes work; d) persons under an apprenticeship contract; e) trainees; f) pupils and students whose study programme includes work done in the educational institution; g) self-employed persons and their helpers. For a contractor or subcontractor that engages a self-employed person, art. 37, second and third paragraphs, has its own rule (lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef).","evidenceIds":["e9","e10","e11","e12","e13"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Scope: Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (programme-act-2022-12-26, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out (arts. 22-23, see lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8); it is distinct from the construction-site presence registration of the Wellbeing at Work Act (Checkinatwork). A construction company is concerned by this employer duty only where it itself performs cleaning and/or maintenance activities within art. 22, 2° (see the scope condition) as contractor or subcontractor (art. 23, 2°); engaging another firm to perform them does not make it the bearer of this duty.","Commencement of the chapter depends on a royal decree (art. 48, at the latest 1 January 2024; see lk-7a3e90a5-8c1f-4bfa-8abb-2dc5a6d68a47). The Justel annotation of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) gives 1 January 2024. Current force not certified.","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid them. Consult the original before independent review.","Compatibility is set by the royal decree of 15 May 2024 (cleaning-attendance-royal-decree-2024, in force 1 September 2024): art. 12 (passage p-971fc297d1ed247a2000ce8d) requires the device at the workplace to accept the art. 5 means listed in lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d. Not linked as a typed edge here; read that record for what counts as compatible.","Sanction: social-penal-code-2010 art. 137/3, 2° (passage p-f4757ca2ab640871041b1e6b) punishes the employer, its appointee or agent with a level 3 sanction for a breach of art. 37, first paragraph, the fine multiplied by the number of persons concerned; see lk-db569018-5d31-4d40-a247-49a71adc4ff6.","For temporary agency workers the employer's presence-registration duties rest on the user (art. 39); see lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61.","Negative scenario: a construction company whose workers renovate a building where an unrelated firm performs the cleaning or maintenance, and which itself performs no cleaning or maintenance activity within art. 22, 2° as contractor or subcontractor, is not bound by art. 37, first paragraph; its construction-site attendance falls under the separate Checkinatwork regime.","LR5 improvement 2026-12-11: split from the compound record lk-5e43ecbb-4227-458d-8ca9-e3dec70293fb, which joined three duty bearers with different triggers and sanctions; this successor keeps only the employer's duty of art. 37, first paragraph (sanction art. 137/3, 2°). Quotations are unchanged from the original.","LR5 improvement 2026-12-11: the duty rests on the employer that itself performs art. 22, 2° activities as contractor or subcontractor, not on every employer at the workplace (art. 23, passage p-b4dba33c250c01ca9294a416, evidence e3; scope record lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8). Existing quotations are unchanged."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-bfd190c47798070e3704145e","quote":"De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat."},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-bfd190c47798070e3704145e","quote":"wat er onder deze compatibiliteit wordt verstaan."},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer onderhouds- en/of reinigingsactiviteiten verrichten;"},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>"},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"Voor de toepassing van dit hoofdstuk worden gelijkgesteld met de werknemers:\na) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon"},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"b) de gedetacheerde werknemers en de gedetacheerde zelfstandigen"},{"id":"e11","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"c) de personen die een beroepsopleiding volgen waarvan het studieprogramma voorziet in een vorm van arbeid die al dan niet in de opleidingsinstelling wordt verricht;\nd) de personen verbonden door een leerovereenkomst;\ne) de stagiairs;\nf) de leerlingen en studenten die een studierichting volgen waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;"},{"id":"e12","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"g) de zelfstandigen en hun helpers"},{"id":"e13","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"behoudens de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-5e43ecbb-4227-458d-8ca9-e3dec70293fb","evidenceIds":["e1"],"note":"Atomic successor: the employer's duty under art. 37, first paragraph, which the original combined with the contractors' duties and the user's duties."},{"type":"DEPENDS_ON","target":"lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8","evidenceIds":["e3"],"note":"Art. 23, 2° limits the chapter, and so the art. 37 first-paragraph duty, to employers that perform cleaning and/or maintenance activities as contractor or subcontractor; the scope is recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 37, Art. 23. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d4842be8-5d62-4f06-96bf-ea0610b67846

- inputSha256: `7cc3e96c45ad358abc925b23b2334270f5514b26819be568ec9cb1c4dfd3c30e`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-ee15cf39e84629e515719c78 (context), royal-decree-2014-02-11/p-71cb68001458447a03c3279a (cited), royal-decree-2014-02-11/p-83d021b5b8f853768ab857b0 (context), royal-decree-2014-02-11/p-4e854163fe3416e25ad9ebc5 (context), royal-decree-2014-02-11/p-e58022b4c58a122767dd15ac (cited), royal-decree-2014-02-11/p-18f3c1f7dec3f33eac8340dd (context), cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (context), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (cited), cleaning-attendance-royal-decree-2024/p-287fe3173ff59e845a0b5e40 (context), cleaning-attendance-royal-decree-2024/p-273e8ffee38d7aad92867bb5 (context), cleaning-attendance-royal-decree-2024/p-598e2e53e1da91a14f50da5c (cited), cleaning-attendance-royal-decree-2024/p-a4a229587f45bd0443c55ec9 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d4842be8-5d62-4f06-96bf-ea0610b67846","kind":"definition","title":"Royal decree 11 February 2014 art. 3: accepted registration means on site","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-71cb68001458447a03c3279a","quote":"Het op de arbeidsplaats gebruikte registratiemiddel maakt de identificatie van de houder ervan mogelijk."},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-71cb68001458447a03c3279a","quote":"de door de Belgische overheid uitgereikte elektronische identiteitskaart;"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-71cb68001458447a03c3279a","quote":"de door de Belgische overheid uitgereikte elektronische verblijfskaart;"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-71cb68001458447a03c3279a","quote":"een ander middel vastgesteld door de Kruispuntbank van de sociale zekerheid;"},{"id":"e5","sourceId":"royal-decree-2014-02-11","passageId":"p-71cb68001458447a03c3279a","quote":"een ontvangstbewijs L1 dat wordt uitgereikt met toepassing van de artikelen 139 en 153 van de programmawet (I) van 27 december 2006."},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-71cb68001458447a03c3279a","quote":"enig ander document uitgegeven door een openbare instelling van sociale zekerheid of een Federale overheidsdienst en aanvaard door voornoemde Rijksdienst"},{"id":"e7","sourceId":"royal-decree-2014-02-11","passageId":"p-71cb68001458447a03c3279a","quote":"Ze moeten voldoende beveiligd zijn tegen vervalsing."},{"id":"e8","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"Inwerkingtreding : 1 april 2014"},{"id":"e9","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-1f28e9376a85a3ca085e3fd0","quote":"Dit besluit treedt in werking op 1 september 2024."},{"id":"e10","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-598e2e53e1da91a14f50da5c","quote":"Het moet ook de identificatie van de arbeidsplaats mogelijk maken."},{"id":"e11","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-598e2e53e1da91a14f50da5c","quote":"enig ander document met een QR-code mits het is uitgegeven door een openbare instelling van sociale zekerheid of een Federale overheidsdienst"},{"id":"e12","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e13","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e14","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e15","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e16","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e17","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e18","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"De Koning kan het bedrag bedoeld in het eerste lid wijzigen."}],"actor":{"text":"Person registering presence on site with a registration means.","evidenceIds":["e1"]},"action":{"text":"The registration means identifies its holder and may be: the Belgian eID card, the Belgian electronic residence card, another means set by the Crossroads Bank for Social Security, a Limosa L1 receipt, or another public social-security or federal document accepted by RSZ; means must ensure holder identification and be sufficiently protected against forgery.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Applies only within section 4 of chapter V of the Welfare Act, which this decree implements: temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (art. 31bis, § 2; the King may change the amount; see lk-35dba91e-200a-4627-ae4d-00bff61477f4). On a site below that amount this requirement does not apply.","evidenceIds":["e17","e18"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) the section of the Welfare Act that this decree implements does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969 (scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). For them the royal decree of 15 May 2024, in force since 1 September 2024, sets its own list of registration means (art. 5), under which the means must also make identification of the workplace possible and another public document needs a QR code. Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e12","e13","e14","e15","e16","e10","e11","e9"]}],"limitations":["Read from the archived Justel consolidated text of the royal decree of 11 February 2014, updated only to 19 December 2022. The amending royal decree of 16 September 2026 (royal-decree-2026-09-16, in force 1 January 2027) amends arts. 1, 4, 7, 8, 9 and 11, repeals art. 10 and does not amend art. 3; it removes anticipatory registration and makes RSZ's receipt timestamp the registration time. From the same date the Welfare Act, as amended by the Programme Act of 30 May 2026, requires registration of arrival and departure. Verify the version in force for each date.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e8"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation (updated to 19 December 2022); the royal decree of 16 September 2026 does not amend this article; other amendments after 19 December 2022 were not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d56c9991-e973-482e-a213-5946826ecaba

- inputSha256: `3b98da4fb4e71902a826ba6d8dec750fbfcfaeb9129c9cd138023fa41a3c1ed2`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-587d581d25b32660052c249d (context), programme-act-2026/p-4df8eb6e6b3ae8ca743eaf10 (cited), programme-act-2026/p-7c4e56fc5084585270ae07bf (cited), programme-act-2026/p-0508e827558d43cef5ed79b5 (cited), programme-act-2026/p-4719469082b383c2fdae2f72 (cited), programme-act-2026/p-bd126c5d4d10c23d5d776219 (cited), programme-act-2026/p-a34e890bd49b0a755903302c (context), programme-act-2026/p-ee8f6b1ddcbc60874b6d2328 (context), programme-act-2026/p-fc9508bb7ae58df5a07f76a1 (cited), programme-act-2026/p-c04341b770cb6572fc1aa2aa (context), social-security-principles-act-1981/p-5bf438201134e4bdd5e648fc (context), social-security-principles-act-1981/p-ef22a1323e68ee2b45c96faf (cited), social-security-principles-act-1981/p-6a856e865636f15bfbaa0f8c (context), social-security-principles-act-1981/p-314ac3c57ec1927ffae9b5a3 (context), social-security-principles-act-1981/p-fac2b299e90d5da30c5f3746 (cited), social-security-principles-act-1981/p-72683a7678a26b353292b6ef (cited), social-security-principles-act-1981/p-9ff1001e8a92d80c756ea288 (context), social-security-principles-act-1981/p-42d67396e8f055f754387a38 (cited), social-security-principles-act-1981/p-257daa01d24597abbcc89922 (context), social-security-principles-act-1981/p-55fc8a3e786fbe58d706d3a7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d56c9991-e973-482e-a213-5946826ecaba","kind":"financial","title":"Special wage moderation contribution owed to RSZ on moderated wages during the moderation periods (Programme Act 2026, arts. 64 to 72)","actor":{"text":"Employers and paying third parties (including the sector Funds for subsistence security) paying wages subject to RSZ contributions on which the wage moderation of art. 59 was applied. Scope of the chapter (art. 65): private-sector employers, employees and assimilated persons subject to all branches of social security as referred to in art. 21, § 1, of the Act of 29 June 1981; employers and employees under the merchant-navy seafarers' social security schemes; the appointed, trainee, contractual and auxiliary staff of the public-sector employers referred to in art. 57, § 2, 3°; and paying third parties. The King may extend or limit this scope by decree deliberated in the Council of Ministers.","evidenceIds":["e1","e2","e6","e7","e8","e9","e10"]},"action":{"text":"Owe RSZ, for each month of the first moderation period, a special wage moderation contribution equal to half of the yield of the moderation, calculated by the statutory formula using the reference wage, EUR 4,000 x (1 + index figure), the performance fraction and the global employer contribution; they calculate it and declare it to RSZ under chapter IV, section 1, of the Act of 27 June 1969, and RSZ collects it with the contributions for the quarter.","evidenceIds":["e2","e4"]},"conditions":[{"text":"The performance fraction a is J/D for full-time workers with incomplete performance and H/U for part-time workers, rounded to two decimals (0.005 rounded up) and never above 1; J is the working days of art. 24 of the royal decree of 28 November 1969, not counting the holidays of manual workers, holidays taken after the holiday year and certain overtime in the hospitality sector (art. 64, 8°), H the declared hours of a part-time worker, counted in line with J (9°), D the month's maximum working days, U the full-time monthly hours.","evidenceIds":["e3","e17","e18","e19","e20"]}],"timing":[{"text":"Each month of the first moderation period, which starts on 1 June 2026 and ends on the day, set by royal decree, on which the moderation effect of art. 59 was reached for all wages with an index mechanism (art. 64, 4°); art. 67 sets the equivalent for each month of the second period, which starts on 1 January 2028 or on a date set by the King under art. 60, § 7, and ends in the same way (art. 64, 5°); chapter in force on the day of publication in the Gazette (art. 72).","evidenceIds":["e1","e5","e21","e22","e23"]},{"text":"Related, separate contribution: art. 73 inserts art. 38, § 3vicies ter into the Act of 29 June 1981 (consolidated Justel text updated to 1 June 2026; annotated W 2026-05-30/01, art. 73, in force 1 June 2026), under which employers, assimilated persons and the paying third parties of art. 64 owe, to consolidate the wage moderation, a consolidated special wage moderation contribution on wages above EUR 4,000, calculated as the King sets by decree deliberated in the Council of Ministers. A provisional consolidated contribution is owed from the first day of the quarter following the quarter in which the moderation effect of art. 59 was reached for all wages subject to an indexation mechanism, and a definitive one from the first day of the quarter following the quarter in which the moderation effect of art. 60 was so reached, both as determined by royal decree deliberated in the Council of Ministers. NSSO collects the contribution quarterly. No royal decree determining when these effects were reached was found in the archive, so the calendar dates are unknown.","evidenceIds":["e11","e12","e13","e14","e15","e16"]}],"quantities":[{"text":"Contribution equals half of the moderation yield.","evidenceIds":["e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the archived Justel page of the Programme Act of 30 May 2026 as published (Belgian Official Gazette of 1 June 2026). It shows amending wording only, not the consolidated amended codes.","The archived HTML renders some characters (degree sign, paragraph sign, accented letters) as U+FFFD and flattens superscript article numbers (for example 'artikel 2755' is art. 275^5 ITC 1992 and '2750/2' is a new art. 275^0/2 or similar); quotes keep the extracted characters.","Flie does not compute payroll or withholding tax; this is context for payroll-export reconciliation only. Current force and later amendments not verified.","The formula of art. 67 for the second period and art. 69 (general social security rules) are not set out in this record. The Act of 29 June 1981 is archived as social-security-principles-act-1981 (Justel, text updated to 1 June 2026) and contains art. 38, § 3vicies ter as inserted by art. 73 (see the second timing entry). No royal decree under art. 68 (detailed calculation and declaration rules) or under § 3vicies ter was found in the archive.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct Programme Act arts. 64 to 73; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm, fisconet-faq-shift-night-work-one-third-norm and fisconet-commentary-art-275-5-cit92 concern only the art. 275/5 withholding exemptions and do not address this measure.","Cross-check 2026-12-09 (bill and supplementary committee report, not law; chamber-doc-56-1378-001-programme-act-bill passage p-0ff4819b44e85e12e7d67159, chamber-doc-56-1378-039-supplementary-report-social-affairs passages p-c84ea3ebbb0883e1a371b391 and p-075d8ca3be83e31b25820ed5): the index chapters were bill arts. 52 to 84 and are Act arts. 56 to 88 (bill art. 55 is Act art. 59). The bill already set the first moderation period from 1 June 2026. In the second reading of 21 May 2026 the committee adopted the articles and rejected the amendments. Wording not compared line by line.","LR5 improvement 2026-12-11: the limitation said the Act of 29 June 1981 was not archived; it is archived as social-security-principles-act-1981 and shows art. 38, § 3vicies ter as inserted by Programme Act art. 73 (in force 1 June 2026); a timing entry quoting it was added and the stale line corrected. The actor now also states the scope of art. 65 (private sector subject to all branches, seafarers, public-sector staff of art. 57, § 2, 3°, paying third parties; the King may extend or limit it), quoted."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-4df8eb6e6b3ae8ca743eaf10","quote":"betalende derde: partij die in naam en voor rekening van de werkgever loon uitbetaalt waarop bijdragen verschuldigd zijn aan de Rijksdienst voor Sociale Zekerheid en dat het voorwerp uitmaakt van indexering, met inbegrip van de Fondsen voor bestaanszekerheid"},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-0508e827558d43cef5ed79b5","quote":"een bijzondere loonmatigingsbijdrage verschuldigd ten bedrage van de helft van de opbrengst van de loonmatiging, berekend als volgt:"},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-4df8eb6e6b3ae8ca743eaf10","quote":"- voor de voltijdse werknemers met onvolledige prestaties: a = J/D;\n- voor de deeltijdse werknemers: a = H/U.\nDe prestatiebreuk a wordt afgerond tot het tweede cijfer na de komma, 0,005 wordt naar boven afgerond, en is steeds kleiner dan of gelijk aan 1;"},{"id":"e4","sourceId":"programme-act-2026","passageId":"p-bd126c5d4d10c23d5d776219","quote":"De bijzondere loonmatigingsbijdrage wordt door de Rijksdienst voor Sociale Zekerheid samen met de bijdragen voor het betreffende kwartaal ge"},{"id":"e5","sourceId":"programme-act-2026","passageId":"p-fc9508bb7ae58df5a07f76a1","quote":"Art. 72. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e6","sourceId":"programme-act-2026","passageId":"p-7c4e56fc5084585270ae07bf","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op alle werknemers, werkgevers en hiermee gelijkgestelde personen uit de private sector die onderworpen zijn aan alle takken van sociale zekerheid als bedoeld in artikel 21,"},{"id":"e7","sourceId":"programme-act-2026","passageId":"p-7c4e56fc5084585270ae07bf","quote":"De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de werkgevers, werknemers en hiermee gelijkgestelde personen die vallen onder de regelingen betreffende de sociale zekerheid van zeelieden ter koopvaardij."},{"id":"e8","sourceId":"programme-act-2026","passageId":"p-7c4e56fc5084585270ae07bf","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, onder de voorwaarden die Hij bepaalt, het toepassingsgebied van dit hoofdstuk uitbreiden of beperken."},{"id":"e9","sourceId":"programme-act-2026","passageId":"p-7c4e56fc5084585270ae07bf","quote":"stagedoende, contractuele en hulppersoneelsleden van de werkgevers van de publieke sector bedoeld in artikel 57,"},{"id":"e10","sourceId":"programme-act-2026","passageId":"p-7c4e56fc5084585270ae07bf","quote":"alsook op de betalende derden."},{"id":"e11","sourceId":"social-security-principles-act-1981","passageId":"p-ef22a1323e68ee2b45c96faf","quote":"Raadpleging van vroegere versies vanaf 13-04-1984 en tekstbijwerking tot 01-06-2026"},{"id":"e12","sourceId":"social-security-principles-act-1981","passageId":"p-fac2b299e90d5da30c5f3746","quote":"zijn de werkgevers en hiermee gelijkgestelde personen, alsook de betalende derden bedoeld in artikel 64 van de voormelde wet van 30 mei 2026 ter consolidatie van de loonmatiging bedoeld in titel 3, hoofdstuk 1, van de voormelde wet van 30 mei 2026 een geconsolideerde bijzondere loonmatigingsbijdrage verschuldigd op de door hen verschuldigde lonen die het bedrag van 4000 euro overschrijden, overeenkomstig de berekeningswijze bepaald door de Koning"},{"id":"e13","sourceId":"social-security-principles-act-1981","passageId":"p-42d67396e8f055f754387a38","quote":"(62)<W 2026-05-30/01, art. 73, 154; Inwerkingtreding : 01-06-2026>"},{"id":"e14","sourceId":"social-security-principles-act-1981","passageId":"p-72683a7678a26b353292b6ef","quote":"Een voorlopige geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 59 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad."},{"id":"e15","sourceId":"social-security-principles-act-1981","passageId":"p-72683a7678a26b353292b6ef","quote":"Een definitieve geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 60 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is"},{"id":"e16","sourceId":"social-security-principles-act-1981","passageId":"p-72683a7678a26b353292b6ef","quote":"De geconsolideerde bijzondere loonmatigingsbijdrage wordt door de Rijksdienst voor Sociale Zekerheid op trimestri"},{"id":"e17","sourceId":"programme-act-2026","passageId":"p-4df8eb6e6b3ae8ca743eaf10","quote":"met uitsluiting van de vakantiedagen voor handarbeiders"},{"id":"e18","sourceId":"programme-act-2026","passageId":"p-4df8eb6e6b3ae8ca743eaf10","quote":"met uitsluiting van de vakantiedagen opgenomen na het vakantiejaar"},{"id":"e19","sourceId":"programme-act-2026","passageId":"p-4df8eb6e6b3ae8ca743eaf10","quote":"bedoelde overuren in de horeca-sector"},{"id":"e20","sourceId":"programme-act-2026","passageId":"p-4df8eb6e6b3ae8ca743eaf10","quote":"het aantal voor een deeltijdse werknemer aangegeven arbeidsuren overeenkomstig de factor J;"},{"id":"e21","sourceId":"programme-act-2026","passageId":"p-4df8eb6e6b3ae8ca743eaf10","quote":"eerste matigingsperiode: periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad;"},{"id":"e22","sourceId":"programme-act-2026","passageId":"p-4df8eb6e6b3ae8ca743eaf10","quote":"tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7, en die eindigt op de dag waarop het in artikel 60 beoogde matigingseffect werd bereikt voor alle lonen"},{"id":"e23","sourceId":"programme-act-2026","passageId":"p-4719469082b383c2fdae2f72","quote":"voor iedere maand in de tweede matigingsperiode aan de Rijksdienst voor Sociale Zekerheid op de lonen waarop de loonmatiging bedoeld in artikel 60 werd toegepast, een bijzondere loonmatigingsbijdrage verschuldigd ten bedrage van de helft van de opbrengst van de loonmatiging"}]}
```

## lk-d993ccb1-e6a9-4b31-9bed-ed0703845710

- inputSha256: `23d5a1f714762badaee2f75d3c1be681a56a9363ab30b786e99dfbeb8931c6a6`
- dependencyDigests: `{}`
- passages: rsz-first-recruitment-reduction/p-48c21a68a699fcd695096989 (cited), rsz-first-recruitment-reduction/p-c8581a6b2f190570fb5abe80 (context), rsz-first-recruitment-reduction/p-8b8d478b836f940b5f2a1141 (context), rsz-first-recruitment-reduction/p-75fcdde9e0566e50485630a5 (cited), rsz-first-recruitment-reduction/p-9841dcaecd625a5d18945c4a (cited), rsz-first-recruitment-reduction/p-cc9a65f625a39ac31de4d5a7 (cited), rsz-first-recruitment-reduction/p-bc86ecf9ac0ce8338ea73792 (context), rsz-first-recruitment-reduction/p-08a05630b6aa10605fe3f154 (cited), rsz-first-recruitment-reduction/p-49aed2f0fe685be000c06c75 (context), rsz-first-recruitment-reduction/p-0554004cb249ebe2ca916014 (context), programme-act-2026/p-827740c8739e22977acf1fae (context), programme-act-2026/p-2e4f8b45a5558ad840c3b83c (cited), programme-act-2026/p-3d55dcc8a4346241fd3c2485 (context), programme-act-2026/p-821dbb1eaacf0e73a035722e (cited), programme-act-2026/p-78993d62a1de8d4d364c39c6 (cited), programme-act-2026/p-fe9d09387da200dce30b8a0c (context), rsz-first-recruitment-reduction-2026-12-08/p-4988cb4e2c1ba3be62a65321 (context), rsz-first-recruitment-reduction-2026-12-08/p-a351f5cecdbdf5ca2ce22461 (cited), rsz-first-recruitment-reduction-2026-12-08/p-6172c50c733d31659d1f3712 (context), rsz-first-recruitment-reduction-2026-12-08/p-cb44317884cc484316403820 (context), rsz-first-recruitment-reduction-2026-12-08/p-24d1a54234f232e4ce32116f (cited), rsz-first-recruitment-reduction-2026-12-08/p-b9fd4198166e307c838fa719 (context), rsz-first-recruitment-reduction-2026-12-08/p-bf83bba60092d4496a432a02 (cited), rsz-first-recruitment-reduction-2026-12-08/p-9d90a055ab17c48ffafb6043 (context), programme-act-2026/p-7511aeba68caa1e34022c685 (context), programme-act-i-2002-12-24/p-ba7f9f5924f32b7974348962 (context), programme-act-i-2002-12-24/p-bc16d7332da5307539568bb2 (cited), programme-act-i-2002-12-24/p-1bad26eb9ac218f81124bb3d (context), contribution-reductions-royal-decree-2003-05-16/p-eb61fc235205d54108b266fa (context), contribution-reductions-royal-decree-2003-05-16/p-200fefb1ebc12c6d3d9d39a0 (cited), contribution-reductions-royal-decree-2003-05-16/p-d730f26018bd398a596fa90a (context), contribution-reductions-royal-decree-2003-05-16/p-ee42c4ef836cec74ba288dc9 (cited), contribution-reductions-royal-decree-2003-05-16/p-2141e1486eb9c873b2fc7e61 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d993ccb1-e6a9-4b31-9bed-ed0703845710","kind":"financial","title":"RSZ instructions 2026/4 (not law): first-recruitment reduction amounts: 1st worker flat-rate G21 of EUR 2,000 per quarter without time limit (also for running rights from 1 July 2026); 2nd to 5th worker G1 of EUR 1,000 for at most 12 quarters within 20 for rights opened from 1 July 2026; older rights keep G14/G15/G16 schemes","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"Deze doelgroepvermindering wordt toegekend aan nieuwe werkgevers gedurende een aantal kwartalen voor maximaal 6 werknemers (3 werknemers vanaf 1 januari 2024 en opnieuw 5 werknemers vanaf 1 juli 2026 )."},{"id":"e2","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"Vanaf 1 juli 2026 voorziet de programmawet van 30 mei 2026 opnieuw in de vermindering voor een 4de en een 5de werknemer. De verminderingen voor de 2de, 3de, 4de en 5de werknemer kunnen gedurende 12 kwartalen toegepast worden binnen een periode van 20 kwartalen."},{"id":"e3","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"De vermindering voor een 1ste werknemer wordt (ook voor reeds lopende verminderingen) beperkt tot een maximaal forfait G21 van 2.000,00 EUR."},{"id":"e4","sourceId":"rsz-first-recruitment-reduction","passageId":"p-75fcdde9e0566e50485630a5","quote":"1ste G21 2.000,00 , onbeperkt in de tijd"},{"id":"e5","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"De werkgever geniet voor één fysieke persoon een forfaitaire vermindering G1 voor maximaal 12 kwartalen op te nemen binnen de 20 kwartalen te rekenen vanaf het kwartaal waarin de werkgever voor het eerst recht had op deze doelgroepvermindering."},{"id":"e6","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"Deze vermindering kan slechts toegepast worden als in de loop van het kwartaal minstens 2, respectievelijk 3, 4 en 5, werknemers tegelijkertijd werkzaam geweest zijn ."},{"id":"e7","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"5de 12 x G1 12 x 1.000,00"},{"id":"e8","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"heeft hij recht op een tussenkomst in de aansluitingskosten van 36,45 EUR voor de kwartalen waarin hij een doelgroepvermindering voor de aanwerving van een 1ste werknemer aanvraagt"},{"id":"e9","sourceId":"rsz-first-recruitment-reduction","passageId":"p-08a05630b6aa10605fe3f154","quote":"Wordt berekend door RSZ"},{"id":"e10","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"2de 5 x G14 4 x G15 4 x G16 5 x 1.550,00 4 x 1.050,00 4 x 450,00"},{"id":"e11","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"3de 5 x G15 4 x G15 4 x G16 5 x 1.050,00 4 x 1.050,00 4 x 450,00"},{"id":"e12","sourceId":"rsz-first-recruitment-reduction","passageId":"p-75fcdde9e0566e50485630a5","quote":"Het recht op de vermindering voor een 4de, 5de en 6de werknemer dat geopend werd voor 1 januari 2024 kan nog verder toegepast worden volgens de voorwaarden die bij opening recht golden"},{"id":"e13","sourceId":"rsz-first-recruitment-reduction","passageId":"p-75fcdde9e0566e50485630a5","quote":"Reeds toegekende verminderingen (na 1 januari 2024 en vóór 1 juli 2026) voor een 2de en een 3de werknemer blijven doorlopen volgens de regels die golden voor 1 juli 2026."},{"id":"e14","sourceId":"rsz-first-recruitment-reduction","passageId":"p-cc9a65f625a39ac31de4d5a7","quote":"3315 G20 - €3.100 Onbeperkt 3315 G21 - €2.000 Onbeperkt"},{"id":"e15","sourceId":"programme-act-2026","passageId":"p-2e4f8b45a5558ad840c3b83c","quote":"G21 is gelijk aan 2000 euro."},{"id":"e16","sourceId":"programme-act-2026","passageId":"p-78993d62a1de8d4d364c39c6","quote":"Art. 108. Dit hoofdstuk treedt in werking op 1 juli 2026."},{"id":"e17","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-a351f5cecdbdf5ca2ce22461","quote":"4de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023"},{"id":"e18","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-a351f5cecdbdf5ca2ce22461","quote":"5de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023"},{"id":"e19","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-a351f5cecdbdf5ca2ce22461","quote":"of DBR ≥ 01/07/2026"},{"id":"e20","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-a351f5cecdbdf5ca2ce22461","quote":"6de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023"},{"id":"e21","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-24d1a54234f232e4ce32116f","quote":"8 kwartalen*"},{"id":"e22","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-bf83bba60092d4496a432a02","quote":"G1 (1000 €)"},{"id":"e23","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-bf83bba60092d4496a432a02","quote":"G2 (400 €)"},{"id":"e24","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"Daarnaast werd de vermindering voor een 1ste werknemer beperkt tot een maximaal forfait G20 van 3.100,00 EUR."},{"id":"e25","sourceId":"rsz-first-recruitment-reduction","passageId":"p-cc9a65f625a39ac31de4d5a7","quote":"1ste werknemer Datum begin recht (DBR) ≥ 01/01/2016 DBR ≥ 01/01/2016"},{"id":"e26","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"Vanaf 1 januari 2024 voorziet de wet diverse bepalingen inzake sociale zekerheid van 16 oktober 2023 de schrapping van de vermindering voor een 4de, 5de en 6de werknemer met een overgangsmaatregel."},{"id":"e27","sourceId":"programme-act-2026","passageId":"p-821dbb1eaacf0e73a035722e","quote":"De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad, de overgangsregeling die geldt voor de toepassing van de doelgroepverminderingen voor de aanwervingen van een eerste, tweede en/of derde werknemer"},{"id":"e28","sourceId":"programme-act-i-2002-12-24","passageId":"p-bc16d7332da5307539568bb2","quote":"G1 is gelijk aan 1 000 euro."},{"id":"e29","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"1° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G21 gedurende zijn volledige tewerkstelling"},{"id":"e30","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"2° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum twee werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren"},{"id":"e31","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"5° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum vijf werknemers in dienst heeft."},{"id":"e32","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-ee42c4ef836cec74ba288dc9","quote":"ten belope van 36,45 EUR per kwartaal waarvoor de werkgever effectief de doelgroepvermindering waarin voorzien bij artikel 16, § 1, 1° heeft genoten."},{"id":"e33","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"kunnen maar genoten worden indien de betrokken werkgever in het betrokken kwartaal gelijktijdig minstens n werknemers tewerkstelt en de bijkomende tewerkstelling minstens één maand na de datum van indiensttreding aanhoudt."}],"actor":{"text":"Employer entitled to a first-recruitment reduction right for a 1st to 5th worker.","evidenceIds":["e1"]},"action":{"text":"Applies, per quarter and for one natural person per rank: for a 1st worker the flat-rate reduction G21 (EUR 2,000), unlimited in time; for a 2nd, 3rd, 4th or 5th worker whose right starts on or after 1 July 2026, the flat-rate reduction G1 (EUR 1,000) for at most 12 quarters chosen by the employer within 20 quarters from the quarter in which the right first existed.","evidenceIds":["e2","e3","e4","e5","e7","e15","e28","e29","e30","e31"]},"conditions":[{"text":"The reduction for an nth worker applies only in a quarter during which at least n workers were employed at the same time. By law the additional employment must also last at least one month after the date of hire, otherwise the reduction for the 2nd to 5th worker cannot be enjoyed (royal decree of 16 May 2003, art. 16, § 7; see lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba).","evidenceIds":["e6","e33"]},{"text":"An employer affiliated with a social secretariat receives EUR 36.45 towards affiliation costs for each quarter in which it claims the 1st-worker reduction (not prorated; calculated by RSZ outside the DmfA).","evidenceIds":["e8","e9","e32"]}],"exceptions":[{"text":"Rights opened before 1 July 2026 keep their earlier schemes: for a 2nd worker 5 x G14 (EUR 1,550), 4 x G15 (EUR 1,050), 4 x G16 (EUR 450); for a 3rd to 6th worker G15 and G16 quarters as listed; 4th to 6th-worker rights opened before 1 January 2024 continue under their opening conditions, and 2nd and 3rd-worker rights granted between 1 January 2024 and 30 June 2026 continue under the pre-July-2026 rules.","evidenceIds":["e10","e11","e12","e13","e27"]},{"text":"Per the RSZ table: no 4th- or 5th-worker right can open for start dates from 1 January 2024 to 30 June 2026 (only 2016-2023 or from 1 July 2026); the 6th-worker rank exists only for rights opened 2016-2023; rights opened in 2016 had other splits (3rd worker 5 x G15 and 8 x G16; 5th and 6th worker 5 x G1 of EUR 1,000 and 4 x G2 of EUR 400).","evidenceIds":["e17","e18","e19","e20","e21","e22","e23"]}],"timing":[{"text":"Per RSZ, from 1 July 2026 the 1st-worker reduction is capped at G21 (EUR 2,000), also for running reductions. From 1 January 2024 to 30 June 2026 the 1st-worker reduction was capped at G20 (EUR 3,100); the RSZ 2026/3 table shows G20 as the last applicable forfait for 1st-worker rights with start date from 1 January 2016.","evidenceIds":["e3","e16","e26","e24","e25","e14"]}],"quantities":[{"text":"G21 = EUR 2,000; G1 = EUR 1,000; G20 = EUR 3,100 (until 30 June 2026); G14 = EUR 1,550; G15 = EUR 1,050; G16 = EUR 450; 12 of 20 quarters; EUR 36.45 per quarter.","evidenceIds":["e4","e7","e10","e14","e8","e28","e32"]}],"limitations":["Research package rq-9b3086f45a0bfc94b754bba57be7d3bd. Passages p-48c21a68a699fcd695096989, p-75fcdde9e0566e50485630a5, p-9841dcaecd625a5d18945c4a, p-cc9a65f625a39ac31de4d5a7 and p-08a05630b6aa10605fe3f154. Programme Act 2026 passages p-2e4f8b45a5558ad840c3b83c and p-78993d62a1de8d4d364c39c6 are context; the amending act itself is covered by lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab, which this proposition does not duplicate (that one states the statutory amendment, this one the RSZ amounts and durations).","Source: RSZ administrative instructions for the DmfA, edition 2026/4, chapter on the first-recruitment target-group reduction (text-only snapshot). This is an administrative instruction of the social security office, not legislation; it explains the Programme Act (I) of 24 December 2002 (archived in consolidated form as programme-act-i-2002-12-24; see arts. 336 and 342 to 344), the Act of 16 October 2023 on various social security provisions (not archived) and the Programme Act of 30 May 2026 (archived as programme-act-2026; arts. 103 to 108 amend the reduction from 1 July 2026, see lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab). The royal decree of 16 May 2003 is archived in consolidated form (contribution-reductions-royal-decree-2003-05-16, text updated to 7 July 2026); its art. 16, as amended by the royal decree of 30 June 2026, grants the reductions for workers hired from 1 July 2026. The transitional rules under Programme Act 2026 art. 107 were not found in the archive.","The 2026/4 snapshot cited by the older evidence is a flattened text export (one table cell per line, some blocks out of order). The tables were checked on 8 December 2026 against the live page, archived as rsz-first-recruitment-reduction-2026-12-08 (same text apart from spacing and page navigation, table rows kept in order); the values above match it. Quotes are taken within single lines.","The opening sentence of p-48c21a68a699fcd695096989 ('maximaal 6 werknemers (3 werknemers vanaf 1 januari 2024 en opnieuw 5 werknemers vanaf 1 juli 2026)') is a historical summary; the amounts are the maximum for full-time performance and are reduced for part-time work under the general target-group rules (not in this package).","For Flie: Flie does not compute DmfA reductions; these rules matter for payroll-export reconciliation and for showing an administrator which hire may open which reduction rank. Any value shown is the company's or its social secretariat's, not a Flie determination.","LR5 improvement 2026-12-11: timing corrected: G20 (EUR 3,100) was the 1st-worker cap from 1 January 2024 to 30 June 2026 for rights with start date from 1 January 2016, not a forfait for rights opened from 2024 ('Vanaf 2024' is the period). Authority: the archived Programme Act 2026 chapter only adds 'G21 is gelijk aan 2000 euro' to art. 336 § 1 (art. 103), replaces 'drie' by 'vijf' in art. 342, first paragraph (art. 104), changes the French text of arts. 343 and 353ter (arts. 105-106), leaves the transitional rules for rights begun before 1 July 2026 to a royal decree (art. 107, e27) and sets entry into force on 1 July 2026 (art. 108). For workers hired from 1 July 2026 the legal basis is archived: art. 336, § 1, of the Programme Act (I) of 24 December 2002 sets the amounts G1, G14, G15, G16, G20 and G21 (programme-act-i-2002-12-24, p-bc16d7332da5307539568bb2, p-1bad26eb9ac218f81124bb3d), and art. 16, § 1, of the royal decree of 16 May 2003, as replaced by the royal decree of 30 June 2026, grants G21 for the 1st worker during the whole employment and G1 for the 2nd to 5th worker for at most 12 quarters within 20 (contribution-reductions-royal-decree-2003-05-16, p-200fefb1ebc12c6d3d9d39a0); art. 16bis of that decree sets the EUR 36.45. The application of G21 to running 1st-worker rights and the schemes for rights opened before 1 July 2026 are taken from RSZ guidance only: the archived consolidation prints art. 16 only in its present wording, and the transitional royal decree and the Act of 16 October 2023 were not found in the archive.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### rsz-first-recruitment-reduction p-9841dcaecd625a5d18945c4a (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
4de 12 x G1 12 x 1.000,00
5de 12 x G1 12 x 1.000,00
1ste werknemer
De werkgever geniet voor één fysieke persoon een forfaitaire vermindering G21. Indien de werkgever aangesloten is bij een sociaal secretariaat, heeft hij recht op een tussenkomst in de aansluitingskosten van 36,45 EUR voor de kwartalen waarin hij een doelgroepvermindering voor de aanwerving van een 1ste werknemer aanvraagt (deze tussenkomst wordt niet geproratiseerd).
2de, 3de, 4de en 5de werknemer
De werkgever geniet voor één fysieke persoon een forfaitaire vermindering G1 voor maximaal 12 kwartalen op te nemen binnen de 20 kwartalen te rekenen vanaf het kwartaal waarin de werkgever voor het eerst recht had op deze doelgroepvermindering. De werkgever bepaalt zelf de kwartalen waarin hij de vermindering wenst aan te rekenen, voor zover hij voor het gekozen kwartaal aan alle voorwaarden voldoet. Deze vermindering kan slechts toegepast worden als in de loop van het kwartaal minstens 2, respectievelijk 3, 4 en 5, werknemers tegelijkertijd werkzaam geweest zijn .
Forfaits en absolute bedragen bij maximale verminderingen en bij volledige prestaties(in EUR) voor rechten met begindatum vóór 1 juli 2026 (zie ook de hierboven besproken overgangsmaatregelen):
telling forfaits absolute bedragen in EUR
1ste G21 2.000,00 , onbeperkt in de tijd
2de 5 x G14 4 x G15 4 x G16 5 x 1.550,00 4 x 1.050,00 4 x 450,00
3de 5 x G15 4 x G15 4 x G16 5 x 1.050,00 4 x 1.050,00 4 x 450,00
4de 5 x G15 4 x G15 4 x G16 5 x 1.050,00 4 x 1.050,00 4 x 450,00
5de 5 x G15 4 x G15 4 x G16 5 x 1.050,00 4 x 1.050,00 4 x 450,00
6de 5 x G15 4 x G15 4 x G16 5 x 1.050,00 4 x 1.050,00 4 x 450,00
1ste werknemer
De werkgever geniet voor één fysieke persoon een forfaitaire vermindering G21 . Indien de werkgever aangesloten is bij een sociaal secretariaat, heeft hij recht op een tussenkomst in de aansluitingskosten van 36,45 EUR voor de kwartalen waarin hij een doelgroepvermindering voor de aanwerving van een 1ste werknemer aanvraagt (deze tussenkomst wordt niet geproratiseerd).
2de werknemer
De werkgever geniet voor één fysieke persoon een forfaitaire vermindering G14 voor maximaal 5 kwartalen, vervolgens G15 voor maximaal 4 kwartalen en daarna een forfaitaire vermindering G16 voor maximaal 4 kwartalen op te nemen binnen de 20 kwartalen te rekenen vanaf het kwartaal waarin de werkgever voor het eerst recht had op deze doelgroepvermindering. De werkgever bepaalt zelf de kwartalen waarin hij de vermindering wenst aan te rekenen, voor zover hij voor het gekozen kwartaal aan alle voorwaarden voldoet. Deze vermindering kan slechts toegepast worden als in de loop van het kwartaal minstens 2 werknemers tegelijkertijd werkzaam geweest zijn.
3de, 4de, 5de en 6de werknemer
De werkgever geniet voor één fysieke persoon een forfaitaire vermindering G15 voor maximaal 9 kwartalen en G16 voor maximaal 4 kwartalen op te nemen binnen de 20 kwartalen te rekenen vanaf het kwartaal waarin de werkgever voor het eerst recht had op deze doelgroepvermindering. De werkgever bepaalt zelf de kwartalen waarin hij de vermindering wenst aan te rekenen, voor zover hij voor het gekozen kwartaal aan alle voorwaarden voldoet. Deze vermindering kan slechts toegepast worden als in de loop van het kwartaal minstens 3, respectievelijk 4, 5 en 6, werknemers tegelijkertijd werkzaam geweest zijn .
```

### rsz-first-recruitment-reduction p-cc9a65f625a39ac31de4d5a7 (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Te vervullen formaliteiten
Geen bijzondere formaliteiten.
Bijkomende informatie 1
Bijkomende informatie DmfA - aangifte van de vermindering voor eerste aanwervingen
Vanaf 2026/3 :
Werknemer Situatie voorafgaand aan 01/07/2026 Situatie vanaf 01/07/2026
Code Laatste
toepasbare
FF Laatste
toepasbare
periode Code Forfait Periode
1ste werknemer Datum begin recht (DBR) ≥ 01/01/2016 DBR ≥ 01/01/2016
3315 G20 - €3.100 Onbeperkt 3315 G21 - €2.000 Onbeperkt
2de werknemer DBR ≥ 01/01/2016 DBR ≥ 01/01/2016 &
< 01/07/2026
3324 G14 - €1.550 5 KW 3324 G14 - €1.550 5 KW
3325 G15 - €1.050 4 KW 3325 G15 - €1.050 4 KW
3326 G16 - € 450 4 KW 3326 G16 - €450 4 KW
DBR ≥ 01/07/2026
3324 G1 - €1.000 12 KW
```

### rsz-first-recruitment-reduction p-0554004cb249ebe2ca916014 (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
3de werknemer DBR ≥ 01/01/2016 DBR ≥ 01/01/2016 &
< 01/07/2026
3333 G15 - €1.050 9 KW 3333 G15 - €1.050 9 KW
3334 G16 - €450 4 KW 3334 G16 - €450 4 KW
DBR ≥ 01/07/2026
3333 G1 - €1.000 12 KW
4de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023
of DBR ≥ 01/07/2026
3342 G15 - €1.050 9 KW DBR < 01/07/2026
3343 G16 - €450 4 KW 3342 G15 - €1.050 9 KW
3343 G16 - €450 4 KW
DBR ≥ 01/07/2026
3342 G1 - €1.000 12 KW
5de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023
of DBR ≥ 01/07/2026
3352 G15 - €1.050 9 KW DBR < 01/07/2026
3353 G16 - €450 4 KW 3352 G15 - €1.050 9 KW
3353 G16 - €450 4 KW
DBR ≥ 01/07/2026
3352 G1 - €1.000 12 KW
```

### rsz-first-recruitment-reduction p-bc86ecf9ac0ce8338ea73792 (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
6de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023
3360 G15 - €1.050 9 KW 3360 G15 - €1.050 9 KW
3361 G16 - €450 4 KW 3361 G16 - €450 4 KW
Voor 2026/3 :
De doelgroepvermindering voor eerste aanwervingen wordt aangegeven in blok 90109 "vermindering tewerkstelling" met volgende gegevens:
Doelgroep-
vermindering
Indienst-neming
Forfait/
bedrag
Duur
Verminderings-
code
Berekenings-
basis
Bedrag van
de vermindering
Begindatum recht
1ste werknemer
Vanaf 2024 G20 (3100€) onbeperkt in de tijd 3315 / ja Datum van aanwerving van de 1ste werknemer die het recht op de vermindering heeft geopend
```

### rsz-first-recruitment-reduction p-08a05630b6aa10605fe3f154 (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Tussenkomst in de administratiekosten
voor een ESS
36,45 €
kwartalen waarin de vermindering eerste aanwerving werd gevraagd
20011
/
/
Wordt berekend door RSZ
(buiten DMFA)
/
2de werknemer
Vanaf 2016
G14 (1550 €)
5 kwartalen*
3324
/
ja
Datum van aanwerving van de 2de werknemer die het recht op de vermindering heeft geopend
G15 (1050 €)
4 kwartalen*
```

### rsz-first-recruitment-reduction p-49aed2f0fe685be000c06c75 (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
3325
/
ja
idem
G16 (450 €)
4 kwartalen*
3326
/
ja
idem
3de werknemer
In 2016
G15 (1050 €)
5 kwartalen*
3333
/
ja
Datum van aanwerving van de 3de werknemer die het recht op de vermindering heeft geopend
G16 (450 €)
8 kwartalen*
```

### rsz-first-recruitment-reduction p-2bc021509c7fef497ddff53a (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4)

```text
3334
/
ja
idem
Vanaf 2017 G15 (1050€) 9 kwartalen* 3333 / ja idem
G16 (450 €)
4 kwartalen*
3334
/
ja
idem
4de werknemer
In 2016
G15 (1050 €)
5 kwartalen*
3342
/
ja
Datum van aanwerving van de 4de werknemer die het recht op de vermindering heeft geopend
G16 (450 €)
```

### rsz-first-recruitment-reduction p-02c4f78611e4566afe337b19 (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4)

```text
4 kwartalen*
3343
/
ja
idem
Vanaf 2017 G15 (1050€) 9 kwartalen* 3342 / ja idem
G16 (450 €)
4 kwartalen*
3343
/
ja
idem
5de werknemer
In 2016
G1 (1000 €)
5 kwartalen*
3352
/
ja
Datum van aanwerving van de 5de werknemer die het recht op de vermindering heeft geopend
```

### rsz-first-recruitment-reduction p-2c8233c2371651663c90b01b (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4)

```text
G2 (400 €)
4 kwartalen*
3353
/
ja
idem
Vanaf 2017
G15 (1050€)
9 kwartalen*
3352
/
ja
idem
G16 (450 €)
4 kwartalen*
3353
/
ja
idem
6de werknemer
```

### rsz-first-recruitment-reduction p-5c6d9c1ef4f168a90d1c2d2b (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4)

```text
In 2016
G1 (1000 €)
5 kwartalen*
3360
/
ja
Datum van aanwerving van de 6de werknemer die het recht op de vermindering heeft geopend
G2 (400 €)
4 kwartalen*
3361
/
ja
idem
Vanaf 2017
G15 (1050€)
9 kwartalen*
3360
/
ja
idem
```

### rsz-first-recruitment-reduction p-498e993ec88d8c0ed4af380d (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4)

```text
G16 (450 €)
4 kwartalen*
3361
/
ja
idem
* te kiezen uit 20 kwartalen vanaf de aanwerving van de werknemer die het recht op de vermindering geopend heeft.
1 in blok 90110 "vermindering werknemerslijn"
Bij aangifte via de webtoepassing worden de verminderingen automatisch berekend als ze worden aangeduid.
```

### rsz-first-recruitment-reduction p-75fcdde9e0566e50485630a5 (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
2de kwartaal 2022
B: er wordt recht geopend op de 6de , rang 6 mogelijk omdat er een meertewerkstelling is en slechts rang 1 tem 5 worden ingevuld door de mathematische verschuiving van 5 werknemers van A naar B.
volgende kwartalen kan de 6de verder worden toegepast
Overgangsbepalingen
het recht als gevolg van een indienstname vóór 1 januari 2022, blijft behouden
behalve in het geval meerdere 1ste of nde verminderingen bij 1 werkgever toegepast werden; dit was echter reeds uitzonderlijk
de werkgever zal dan moeten kiezen voor wie hij een bepaalde vermindering toepast
de nieuwe regels met betrekking tot de ranginname bij een simultane TBE gelden niet voor het verleden
de toepassing binnen een simultane TBE van de eerste aanwervingen voor eenzelfde rang, blijft mogelijk wanneer binnen een juridische entiteit het recht geopend was vóór 1 januari 2022 en dit bij verschillende juridische entiteiten
het recht op de eerste aanwervingen dat geopend werd vóór 1 januari 2022, door een indienstname die volgens de nieuwe regels niet meer in aanmerking zou komen, blijft behouden
wanneer vóór 1 januari 2022 het recht geopend werd door een flexi-jobwerknemer, kan dat recht na 31 december 2021 worden verdergezet door een gewone werknemer, maar omdat de flexi-jobwerknemer niet meer in rekening wordt gebracht om na te gaan of er een tewerkstelling was voor die bepaalde rang in de loop van de 12 voorafgaande maanden, kan het recht ook opnieuw worden geopend als aan alle voorwaarden wordt voldaan.
Het recht op de vermindering voor een 4de, 5de en 6de werknemer dat geopend werd voor 1 januari 2024 kan nog verder toegepast worden volgens de voorwaarden die bij opening recht golden voor de resterende kwartalen binnen de 20 kwartalen te rekenen vanaf het kwartaal waarin de werkgever voor het eerst recht had op deze doelgroepvermindering.
Reeds toegekende verminderingen (na 1 januari 2024 en vóór 1 juli 2026) voor een 2de en een 3de werknemer blijven doorlopen volgens de regels die golden voor 1 juli 2026.
Afhankelijk van de begindatum van de opening van het recht is de nieuwe of een overgangsmaatregel dus van toepassing.
Bedrag van de vermindering
Forfaits en absolute bedragen bij maximale verminderingen en bij volledige prestaties(in EUR), voor rechten met begindatum vanaf 1 juli 2026:
telling forfaits absolute bedragen in EUR
1ste G21 2.000,00 , onbeperkt in de tijd
2de 12 x G1 12 x 1.000,00
3de 12 x G1 12 x 1.000,00
```

### contribution-reductions-royal-decree-2003-05-16 p-eb61fc235205d54108b266fa (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 15/1. [1 In toepassing van artikel 344 van de wet van 24 december 2002, moet men, voor het bepalen van de hoedanigheid van vervanger van een werknemer, het volgende vergelijken:
- A: het maximum aantal werknemers dat gelijktijdig bij de technische bedrijfseenheid in dienst was in de loop van de twaalf maanden die de indiensttreding voorafgaan, waarbij geen rekening wordt gehouden met het hoogste aantal werknemers dat tewerkgesteld was op eenzelfde kalenderdag en dit voor maximum 5 dagen in diezelfde referteperiode van 12 maanden;
- B: het totale aantal werknemers dat bij de technische bedrijfseenheid in dienst is op de datum dat de nieuwe werknemer in dienst treedt.
Als B niet groter is dan A, dan wordt de nieuw aangeworven werknemer beschouwd als een vervanger.
Voor de toepassing van dit hoofdstuk wordt een werknemer beschouwd als zijnde in dienst wanneer hij op grond van zijn tewerkstelling onderworpen is aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, met uitzondering van de werknemers die niet in aanmerking worden genomen voor het onderzoek naar de hoedanigheid van nieuwe werkgever zoals bedoeld in artikel 343, § 1, 2° en 3°, van de wet van 24 december 2002.]1
----------
(1)<Ingevoegd bij KB 2022-01-27/12, art. 3, 068; Inwerkingtreding : 01-01-2022>
```

### contribution-reductions-royal-decree-2003-05-16 p-200fefb1ebc12c6d3d9d39a0 (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 16.§ 1.[10 § 1. Een doelgroepvermindering voor eerste aanwervingen wordt op de volgende wijze toegekend:
1° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G21 gedurende zijn volledige tewerkstelling, die een aanvang neemt vanaf het kwartaal dat de werkgever, in de hoedanigheid van nieuwe werkgever in de zin van artikel 343, § 1, 2°, van de programmawet van 24 december 2002, een eerste werknemer in dienst neemt;
2° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum twee werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren, die een aanvang neemt vanaf het kwartaal dat de werkgever, in de hoedanigheid van nieuwe werkgever in de zin van artikel 343, § 1, 3°, van de programmawet van 24 december 2002, een tweede werknemer in dienst neemt;
3° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum drie werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren, die een aanvang neemt vanaf het kwartaal dat de werkgever, in de hoedanigheid van nieuwe werkgever in de zin van artikel 343, § 1, 3°, van de programmawet van 24 december 2002, een derde werknemer in dienst neemt;
4° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum vier werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren, die een aanvang neemt vanaf het kwartaal dat de werkgever, in de hoedanigheid van nieuwe werkgever in de zin van artikel 343, § 1, 3°, van de programmawet van 24 december 2002, een vierde werknemer in dienst neemt;
5° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum vijf werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren, die een aanvang neemt vanaf het kwartaal dat de werkgever, in de hoedanigheid van nieuwe werkgever in de zin van artikel 343, § 1, 3°, van de programmawet van 24 december 2002, een vijfde werknemer in dienst neemt.]10
§ 2. Met (leerlingen), dienstboden, deeltijds leerplichtigen (, [7 gelegenheidswerknemers en flexi-jobwerknemers]7) wordt geen rekening gehouden voor wat betreft de toepassing van § 1. <KB 2004-01-21/33, art. 64, 002; Inwerkingtreding : 01-01-2004>
[7 § 3. Per werkgever kan de vermindering voor de n-de werknemer, bedoeld in § 1, telkens maar één keer per kwartaal worden genoten.
§ 4. De verminderingen bedoeld in § 1, kunnen telkens maar voor één werknemer per simultane technische bedrijfseenheid genoten worden.
De bepaling van het vorige lid is niet van toepassing op de vóór 1 januari 2022 reeds aangevatte verminderingen voor simultane technische bedrijfseenheden die als dusdanig bestonden op 1 januari 2022.
§ 5. In afwijking van § 3, wanneer de n-de werknemer bedoeld in § 1, in de loop van het betrokken kwartaal uit dienst gaat en een andere n-de werknemer in datzelfde kwartaal in dienst komt, dan kan de werkgever voor deze laatste werknemer de vermindering voor de n-de werknemer verder toepassen.
§ 6. [10 Wanneer werknemers deel uitmaken van een technische bedrijfseenheid, moet voor de bepaling van de rang n, zoals bedoeld in artikel 343, § 1, 3° van de wet van 24 december 2002, eerst het aantal werknemers in rekening gebracht worden dat op dezelfde dag in dienst treedt en die vervanger zijn in de zin van artikel 15/1. Deze werknemers openen bovendien geen recht op de vermindering eerste aanwervingen.]10
§ 7. De verminderingen voor de n-de werknemer, bedoeld in § 1, 2°[10 tot 5°]10, kunnen maar genoten worden indien de betrokken werkgever in het betrokken kwartaal gelijktijdig minstens n werknemers tewerkstelt en de bijkomende tewerkstelling minstens één maand na de datum van indiensttreding aanhoudt.]7
----------
(1)<KB 2013-03-04/12, art. 1, 028; Inwerkingtreding : 01-10-2012. In afwijking van het eerste lid, voor de werknemers die vóór het 4e kwartaal 2012 in dienst werden genomen, Inwerkingtreding : 01-01-2013>
(2)<KB 2014-02-16/02, art. 2, 033; Inwerkingtreding : 01-01-2014>
(3)<KB 2015-02-22/13, art. 2, 036; Inwerkingtreding : 01-01-2015>
(4)<KB 2016-01-26/05, art. 1, 037; Inwerkingtreding : 01-01-2016>
(5)<KB 2017-01-31/03, art. 1, 045; Inwerkingtreding : 01-01-2017>
(6)<KB 2021-01-05/01, art. 1, 064; Inwerkingtreding : 01-01-2021>
```

### contribution-reductions-royal-decree-2003-05-16 p-d730f26018bd398a596fa90a (context by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
(7)<KB 2022-01-27/12, art. 4, 068; Inwerkingtreding : 01-01-2022>
(8)<KB 2023-11-13/03, art. 2, 079; Inwerkingtreding : 01-01-2024>
(9)<KB 2023-11-13/03, art. 3, 079; Inwerkingtreding : 01-01-2024>
(10)<KB 2026-06-30/01, art. 2, 092; Inwerkingtreding : 01-07-2026>
```

### rsz-first-recruitment-reduction-2026-12-08 p-4988cb4e2c1ba3be62a65321 (context by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Bijkomende informatie 1
Bijkomende informatie DmfA - aangifte van de vermindering voor eerste aanwervingen
Vanaf 2026/3 :
Werknemer Situatie voorafgaand aan 01/07/2026 Situatie vanaf 01/07/2026
Code Laatste
toepasbare
FF Laatste
toepasbare
periode Code Forfait Periode
1ste werknemer Datum begin recht (DBR) ≥ 01/01/2016 DBR ≥ 01/01/2016
3315 G20 - €3.100 Onbeperkt 3315 G21 - €2.000 Onbeperkt
2de werknemer DBR ≥ 01/01/2016 DBR ≥ 01/01/2016 &
< 01/07/2026
3324 G14 - €1.550 5 KW 3324 G14 - €1.550 5 KW
3325 G15 - €1.050 4 KW 3325 G15 - €1.050 4 KW
3326 G16 - € 450 4 KW 3326 G16 - €450 4 KW
DBR ≥ 01/07/2026
3324 G1 - €1.000 12 KW
3de werknemer DBR ≥ 01/01/2016 DBR ≥ 01/01/2016 &
< 01/07/2026
```

### rsz-first-recruitment-reduction-2026-12-08 p-a351f5cecdbdf5ca2ce22461 (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
3333 G15 - €1.050 9 KW 3333 G15 - €1.050 9 KW
3334 G16 - €450 4 KW 3334 G16 - €450 4 KW
DBR ≥ 01/07/2026
3333 G1 - €1.000 12 KW
4de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023
of DBR ≥ 01/07/2026
3342 G15 - €1.050 9 KW DBR < 01/07/2026
3343 G16 - €450 4 KW 3342 G15 - €1.050 9 KW
3343 G16 - €450 4 KW
DBR ≥ 01/07/2026
3342 G1 - €1.000 12 KW
5de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023
of DBR ≥ 01/07/2026
3352 G15 - €1.050 9 KW DBR < 01/07/2026
3353 G16 - €450 4 KW 3352 G15 - €1.050 9 KW
3353 G16 - €450 4 KW
DBR ≥ 01/07/2026
3352 G1 - €1.000 12 KW
6de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023
3360 G15 - €1.050 9 KW 3360 G15 - €1.050 9 KW
```

### rsz-first-recruitment-reduction-2026-12-08 p-6172c50c733d31659d1f3712 (context by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
3361 G16 - €450 4 KW 3361 G16 - €450 4 KW
Voor 2026/3 :
De doelgroepvermindering voor eerste aanwervingen wordt aangegeven in blok 90109 "vermindering tewerkstelling" met volgende gegevens:
Doelgroep-
vermindering
Indienst-neming
Forfait/
bedrag
Duur
Verminderings-
code
Berekenings-
basis
Bedrag van
de vermindering
Begindatum recht
1ste werknemer
Vanaf 2024 G20 (3100€) onbeperkt in de tijd 3315 / ja Datum van aanwerving van de 1ste werknemer die het recht op de vermindering heeft geopend
Tussenkomst in de administratiekosten
voor een ESS
```

### rsz-first-recruitment-reduction p-c296d8562e725d52906fce08 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba)

```text
Indien hij deel uitmaakt van een historische TBE, mag hij geen werknemer vervangen die in de loop van de 12 maanden (dag op dag) voorafgaand aan de indienstneming in dezelfde technische bedrijfseenheid werkzaam geweest is.
De indienstname van de 1ste werknemer opent het recht van de werkgever op deze doelgroepvermindering voor één werknemer voor onbepaalde tijd. Als echter, gedurende 12 openeenvolgende maanden er geen werknemers in dienst zijn die in aanmerking komen, vervalt het recht en moet terug aan de beginvoorwaarden voldaan zijn. In sommige gevallen is het dus mogelijk dat het recht niet opnieuw kan worden geopend.
Aanwerving van een nde werknemer (met n = 2, 3, 4 of 5)
Op het moment van indienstneming mag de werkgever sedert ten minste 12 opeenvolgende maanden die de indienstneming voorafgaan (van dag op dag), nooit meer dan (n - 1) werknemers onderworpen aan de wet van 27 juni 1969 tegelijkertijd in dienst hebben gehad. De nde werknemer mag tevens geen werknemer vervangen die in de loop van de 12 maanden (dag op dag) voorafgaand aan de indienstneming in dezelfde technische bedrijfseenheid werkzaam geweest is.
De indienstname van de nde werknemer opent voor een periode van 20 kwartalen met ingang van het kwartaal van indienstneming, het recht van de werkgever op de doelgroepvermindering voor een nde werknemer, in zoverre tijdens het betreffende kwartaal minstens n werknemers tegelijkertijd bij de werkgever tewerkgesteld zijn of zijn geweest. Een volgende periode van 20 kwartalen kan enkel beginnen na een periode van 12 opeenvolgende maanden gedurende welke niet meer dan (n - 1) werknemers tegelijkertijd in dienst zijn geweest.
Ook als gedurende langer dan 12 maanden het recht voor een vermindering voor een nde werknemer niet kan worden ingevuld (geen n werknemers gelijktijdig in dienst), kan dat recht in tegenstelling tot het recht op de vermindering voor een 1ste, terug worden opgenomen na afloop van deze 12 maanden zolang de periode van 20 kwartalen niet verstreken zijn en er nog een saldo rechtopenende kwartalen beschikbaar is. Het is na 12 maanden echter ook mogelijk om indien aan de voorwaarden voldaan wordt, opnieuw een periode van 20 kwartalen op te starten met een nieuw saldo.
Voorwaarde vervanging:
Om het recht op de vermindering te openen mag de nieuwe werknemer geen werknemer vervangen binnen een TBE. Het moet dus gaan om een meertewerkstelling.
Dit geldt zowel voor de doelgroepvermindering eerste aanwerving van een 1ste werknemer als voor de daarop volgende verminderingen (2de, 3de, 4de of 5de werknemer).
Om na te gaan of er geen 'vervanging' is binnen een TBE, gaat men als volgt te werk:
eerst bepaalt men het maximum aantal werknemers (koppen) dat gelijktijdig binnen de TBE tewerkgesteld was in de loop van de 12 maanden (dag op dag) die de indienstname voorafgaan (A);
er wordt een tolerantie ingevoerd van maximaal 5 kalenderdagen waarop een tijdelijke verhoging van het aantal werknemers in de referteperiode van 12 maanden niet in rekening wordt gebracht; er zijn geen extra voorwaarden gekoppeld aan deze 'tolerantiedagen'; in de telberekening worden de 5 dagen met het hoogste aantal werknemers niet langer meegeteld om de maximumtewerkstelling te bepalen in de referteperiode van 12 maanden
vervolgens neemt men het totaal aantal werknemers dat op de eerste dag door de nieuwe werkgever in dienst genomen wordt, verhoogd met het aantal werknemers dat eventueel nog tewerkgesteld is door andere werkgevers in de TBE (B).
Indien (B) ten minste één meer bedraagt dan (A), wordt het recht op de doelgroepvermindering eerste aanwerving van een 1ste (2de, 3de, 4de of 5de) werknemer geopend.
Voorbeeld
Werkgever A neemt in februari 2022 zijn 1ste en 2de werknemer in dienst die het recht openen op de doelgroepvermindering eerste aanwervingen voor een 1ste en 2de werknemer. Op 15 januari 2023 start werkgever B die met werkgever A een historische TBE vormt, met één van de twee werknemers van werkgever A. Werkgever A heeft dus nog maar één werknemer in dienst waarvoor hij verder de doelgroepvermindering eerste aanwervingen voor een 1ste werknemer blijft genieten (saldo van de nog niet opgenomen kwartalen, maar dan met het forfait G18).
Werkgever B daarentegen kan niet genieten van de doelgroepvermindering eerste aanwervingen voor een 1ste werknemer, omdat zijn werknemer een werknemer van werkgever A vervangt die daar werkzaam was gedurende de 12 maanden voorafgaand aan zijn indiensttreding (namelijk zichzelf). Werkgever B kan evenmin de doelgroepvermindering eerste aanwervingen voor een 2de werknemer verkrijgen, want hij heeft slechts één werknemer tegelijkertijd in dienst in de loop van het 1ste kwartaal 2023.
Betrokken werknemers
Voorwaarden toekenning:
Het betreft alle werknemers die onderworpen zijn aan de wet van 27 juni 1969 behalve de reeds opgesomde werknemers. De werknemer moet dus vóór zijn aanwerving aan geen enkele specifieke voorwaarde voldoen. Om voor de doelgroepvermindering in aanmerking te komen moet de werknemer uiteraard wel voldoen aan de algemene voorwaarden om van een doelgroepvermindering gebruik te kunnen maken, in het bijzonder wat betreft de prestaties, die, als de werknemer niet verbonden is door een minstens halftijdse arbeidsovereenkomst, 27,5% moeten bedragen van voltijdse prestaties tijdens het ganse kwartaal (µ(glob) ten minste gelijk aan 0,275).
```

### rsz-first-recruitment-reduction p-f3f853a046224e55715f4d22 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba)

```text
De vermindering is niet gebonden aan een bepaalde werknemer. De werkgever kan dus elk kwartaal opnieuw kiezen voor welke werknemer hij de vermindering toepast. Het is dus best mogelijk dat de werknemer die oorspronkelijk het recht opende, niet meer in dienst is.
Wanneer een werknemer uit dienst treedt en vervangen wordt door een andere werknemer, kan vanaf 1 januari 2022 de nieuwe werknemer de vermindering die toegepast kon worden op de uit dienst getreden werknemer, verderzetten. In algemene zin kan een vermindering voor een bepaalde rang in de loop van een kwartaal bij meerdere werknemers worden toegepast, zolang de tewerkstellingslijn waarop de vermindering wordt toegepast, niet overlapt met een andere tewerkstellingslijn waarop ze reeds wordt toegepast. Dit geldt ook voor een werknemer die deeltijds gaat werken en dus een andere tewerkstellingslijn moet opstarten omdat de Q/S wijzigt.
Tellingen
Geen deel uitmakend van een TBE:
voor juridische entiteiten die geen deel uitmaken van een TBE, verandert er niets. Er wordt gekeken naar de voorwaarde waaraan de werknemer moet voldoen en naar de rang die kan ingenomen worden bij de werkgever.
Deel uitmakend van een TBE:
voor juridische entiteiten die wel deel uitmaken van een TBE, wijzigt de bepaling voor de ranginname
zoals gezegd, wordt bij simultane TBE's de rang bepaald binnen de TBE, dus niet binnen de juridische entiteit
wanneer er een meertewerkstelling is, kan de indiensttreding van een werknemer binnen een TBE het recht op de eerste aanwervingen openen, maar steeds met een rang rekening houdend met eventueel overgenomen werknemers
er wordt een tolerantie ingevoerd van maximaal 5 kalenderdagen waarop een tijdelijke verhoging van het aantal werknemers in de referteperiode van 12 maanden niet in rekening wordt gebracht
er zijn geen extra voorwaarden gekoppeld aan deze 'tolerantiedagen'; in de telberekening worden de 5 dagen met het hoogste aantal werknemers niet langer meegeteld om de maximumtewerkstelling te bepalen in de referteperiode van 12 maanden
wanneer bijvoorbeeld tijdens de referteperiode een evenement heeft plaatsgehad en er uitzonderlijk voor een zeer beperkte periode personeel werd aangetrokken, zal er met deze dagen geen rekening worden gehouden bij het nagaan of er een meertewerkstelling was
om te verzekeren dat de bijkomende tewerkstelling(en) op het moment van indienstname effectief een meer duurzame extra tewerkstelling is (zijn), wordt de voorwaarde toegevoegd dat deze meertewerkstelling 1 maand aangehouden moet worden ná datum van indienstname; het gaat om het aantal werknemers binnen de gehele TBE
De ranginname bij een simultane TBE wordt gekoppeld aan de juridische entiteit waar de rang initieel wordt ingenomen en kan nadien niet meer bij een andere juridische entiteit van de TBE worden ingevuld. Er is dus geen keuze binnen de simultane TBE bij welke werknemer de vermindering in rekening wordt gebracht, enkel binnen de juridische entiteit.
Bij de ranginname wordt steeds rekening gehouden met de werknemers die reeds voorheen in de TBE tewerkgesteld waren.
Dat wil zeggen dat als het aantal werknemers bij een (nieuwe) juridische entiteit dat geen deel uitmaakt van de meertewerkstelling binnen de TBE, groter is dan 5, de werknemer geen rang kan innemen die het recht opent op de vermindering ondanks een meertewerkstelling.
Voorbeeld
Een nieuwe werkgever B die deel uitmaakt van een historische TBE neemt 2 werknemers in dienst en bij werkgever A met initieel 14 werknemers vertrekt 1 werknemer. Het gaat dus om een meertewerkstelling van 1 werknemer, die rang 2 zal innemen (en niet zoals vóór 1 januari 2022 rang 1). De vermindering eerste aanwervingen voor een 2de werknemer kan dus bij werkgever B worden toegepast.
Een nieuwe werkgever B die deel uitmaakt van een historische TBE neemt 11 werknemers in dienst en bij werkgever A met initieel 10 werknemers vertrekken 9 werknemers. Het gaat dus om een meertewerkstelling van 2 werknemers, die echter geen rang openen die recht geeft op de vermindering (rang 1 tot en met 6 wordt reeds ingenomen door werknemers die geen deel uitmaken van de meertewerkstelling. De vermindering eerste aanwervingen kan dus bij werkgever B niet worden toegepast.
Regels voor de toepassing van de vermindering
```

### rsz-first-recruitment-reduction p-42094ae3fe9bbe765188d735 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba)

```text
Het recht op de vermindering wordt nagegaan op het moment dat een werknemer in dienst treedt. Dat wil zeggen dat:
een werknemer die in dienst treedt na 31 december 2021, voor de telling en de ranginname de nieuwe regels met betrekking tot simultane en historische TBE's volgt
wanneer werknemers opeenvolgend in de loop van het kwartaal in dienst treden, zij de vermindering voor een 1ste of een nde werknemer binnen eenzelfde kwartaal kunnen verderzetten zolang hun tewerkstellingsperiodes niet overlappen
zo kan in de loop van een kwartaal de doelgroepvermindering voor een 1ste werknemer toegepast worden op elkaar opvolgende werknemers
de werkgever kan zelf kiezen op wie hij de vermindering toepast, zelfs op tewerkstellingslijnen binnen het kwartaal die de opening van het recht voorafgaan maar met de beperking dat er geen overlap is voor de toepassing van een bepaalde rang tussen de periodes gedekt door de tewerkstellingslijnen
de vermindering voor een nde werknemer gekoppeld blijft aan de juridische entiteit bij wie de rechtopenende werknemer in dienst is getreden.
in tegenstelling tot de vermindering 1ste werknemer, de vermindering wel verder uitgeput kan worden binnen de periode van 20 kwartalen te rekenen vanaf het kwartaal van indienstname van de nde werknemer, ook wanneer meer dan 12 maanden geen n werknemers tegelijkertijd in dienst waren
met flexi-werknemers (ongeacht de notie FL in de DmfA) en gelegenheidswerknemers in de horeca geen rekening meer wordt gehouden (zij komen dus niet meer in aanmerking om een vermindering te openen, maar tellen ook niet mee om de rang te bepalen of om te beoordelen of er sprake is van meertewerkstelling).
Een exacte datum 'opening recht' is noodzakelijk om de verminderingen correct te kunnen uitvoeren.
Voorbeelden
Ranginname simultane TBE bijkomende juridische entiteit
WG
2022-1
2022-2
2022-3
2022-4
2023-1
A
2
2
```

### rsz-first-recruitment-reduction p-5a850e48d5dcf47b7a707de7 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba)

```text
klandizie
administratieve organisatie en/of personeelsbeheer.
Om een onderscheid te maken én een aparte telling voor de ‘rang’ in te voeren werden 2 definities ingevoerd:
simultane technische bedrijfseenheid
deze functioneert grotendeels als één geheel (nauw samenwerkende entiteiten), maar bestaat formeel uit verschillende juridische entiteiten
het bepalen van de rang gebeurt op het niveau van de technische bedrijfseenheid
het niveau om de vermindering toe te passen blijft nog steeds de juridische entiteit
eenmaal de rang bepaald, blijft deze vastgeklikt aan de juridische entiteit en kan de vermindering toegepast worden met respect voor de algemene voorwaarden die eraan gekoppeld zijn wat betreft het aantal in dienst zijnde werknemers bij die entiteit
omdat de technische bedrijfseenheid quasi als één werkgever gezien wordt wat betreft de telling, zal wanneer binnen de technische bedrijfseenheid 5 werknemers tegelijkertijd werkzaam zijn , er geen mogelijkheid meer zijn om nog een bijkomend recht te openen (gaat maar tot rang 5 voor nieuwe tewerkstellingen vanaf 1 juli 2026 )
elke vermindering (1ste, 2de, 3de , ...) kan maar één maal toegepast worden binnen een TBE
om de vermindering voor bijvoorbeeld een 3de te kunnen toepassen bij één van de juridische entiteiten binnen de TBE, moeten er in die juridische entiteit in de loop van het kwartaal minstens 3 werknemers tegelijkertijd tewerkgesteld zijn
historische technische bedrijfseenheid
het gaat om juridische entiteiten die elkaar chronologisch opvolgen en/of die het gevolg zijn van afsplitsingen maar waarbij op het moment van indienstname van een nieuwe werknemer, de beide juridische entiteiten niets meer met elkaar te maken hebben
het principe van de meertewerkstelling ten opzichte van de situatie juist voor de indienstname van de nieuwe werknemer blijft behouden (totaal aantal werknemers / koppen in de TBE op de dag van indienstname ten opzichte van het maximum aantal werknemers / koppen dat gelijktijdig in de TBE tewerkgesteld was in de loop van de 12 maanden die de indienstname voorafgaan)
het bepalen van de rang gebeurt nog steeds op het niveau van de juridische entiteit
elke vermindering (1ste, 2de, 3de , ...) kan maar één maal toegepast worden binnen dezelfde juridische entiteit (maar eventueel meermaals binnen de technische bedrijfseenheid).
Aanwerving van een 1ste werknemer
Op het moment van indienstneming mag de werkgever nooit onderworpen zijn geweest aan de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders of, sedert ten minste 12 opeenvolgende maanden die de indienstneming voorafgaan (van dag op dag), hieraan niet meer onderworpen geweest zijn (nieuwe werkgever).
Is deze voorwaarde vervuld, dan moet men nagaan of de werkgever samen met andere werkgevers geen zelfde technische bedrijfseenheid uitmaakt.
Indien hij deel uitmaakt van een simultane TBE waar al een werknemer in dienst is, is de vermindering voor een 1ste werknemer immers niet mogelijk.
```

### rsz-first-recruitment-reduction p-7db3218b2ecef5924e28cb03 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba)

```text
2
3
2
B
1
4
2
4
opening
recht
4de
2de kwartaal 2022
B: er wordt geen recht geopend omdat de mogelijke rang 1 en 2 al ingenomen zijn in de TBE en rang 3 nog niet; er wordt niet voldaan aan de voorwaarde dat er minstens 3 werknemers tegelijkertijd bij de juridische entiteit werkzaam moeten zijn om het recht op de eerste aanwerving voor een 3de werknemer te kunnen openen.
3de kwartaal 2022
B: neemt 3 extra werknemers op hetzelfde moment in dienst
B: rang 4 mogelijk
B: omdat de werkgever op dat moment ook 4 werknemers tegelijkertijd in dienst heeft, wordt het recht op de eerste aanwerving voor een 4de werknemer geopend
B: geen recht op vermindering voor 2de en 3de werknemer want reeds 3 werknemers in dienst in de simultane TBE.
4de kwartaal 2022
A: 3de rang is reeds ingenomen in TBE, er kan geen nieuw recht meer worden geopend.
```

### rsz-first-recruitment-reduction p-48c21a68a699fcd695096989 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Eerste aanwervingen
Deze doelgroepvermindering wordt toegekend aan nieuwe werkgevers gedurende een aantal kwartalen voor maximaal 6 werknemers (3 werknemers vanaf 1 januari 2024 en opnieuw 5 werknemers vanaf 1 juli 2026 ).
Vanaf 1 januari 2024 voorziet de wet diverse bepalingen inzake sociale zekerheid van 16 oktober 2023 de schrapping van de vermindering voor een 4de, 5de en 6de werknemer met een overgangsmaatregel. Daarnaast werd de vermindering voor een 1ste werknemer beperkt tot een maximaal forfait G20 van 3.100,00 EUR.
Vanaf 1 juli 2026 voorziet de programmawet van 30 mei 2026 opnieuw in de vermindering voor een 4de en een 5de werknemer. De verminderingen voor de 2de, 3de, 4de en 5de werknemer kunnen gedurende 12 kwartalen toegepast worden binnen een periode van 20 kwartalen.
De overgangsmaatregelen die golden voor rechten met begindatum vóór 1 januari 2024 blijven doorlopen.
Voor rechten met begindatum vanaf 1 januari 2024 en vóór 1 juli 2026 gelden eveneens overgangsmaatregelen.
De vermindering voor een 1ste werknemer wordt (ook voor reeds lopende verminderingen) beperkt tot een maximaal forfait G21 van 2.000,00 EUR.
Afhankelijk van de begindatum van de opening van het recht is dus de nieuwe regeling of een overgangsmaatregel van toepassing.
Betrokken werkgevers
Een werkgever die de 12 maanden voorafgaand aan de indienstname geen werknemer in dienst heeft gehad kan beschouwd worden als een nieuwe werkgever. Als de werknemer voldoet aan de voorwaarden komt hij in aanmerking voor de doelgroepvermindering eerste aanwervingen voor een 1ste werknemer. Kan niet in aanmerking komen voor de vermindering voor een 1ste werknemer:
de werknemer in dienst genomen door een werkgever die deel uitmaakt van een simultane TBE waar al een werknemer in dienst is
de werknemer in dienst genomen door een werkgever die deel uitmaakt van een historische TBE waarbij in de TBE bij de andere werkgever(s) het aantal werknemers afneemt (omdat bijvoorbeeld één of meerdere werknemers mee werden overgenomen); het gaat met andere woorden over een meertewerkstelling bij de TBE die echter kleiner is dan het aantal in dienst getreden werknemers bij de werkgever.
De werkgever die 12 opeenvolgende maanden geen werknemers in dienst heeft gehad, moet terug aan de voorwaarden voldoen om in aanmerking te komen voor de doelgroepvermindering eerste aanwervingen voor een 1ste werknemer.
De werkgever die de 12 maanden voorafgaand aan de indienstname geen 'n' werknemers gelijktijdig in dienst heeft gehad ('n' = 2, 3, 4 of 5), kan in aanmerking komen voor de doelgroepvermindering eerste aanwervingen voor een nde werknemer.
Enkel werkgevers uit de privésector die werknemers tewerkstellen die onderworpen zijn aan de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders, komen in aanmerking. In de bespreking die volgt wordt voor de kwalificatie ‘nieuwe werkgever’ en voor het toekennen van de vermindering, nooit rekening gehouden met:
jongeren tot 31 december van het jaar dat zij 18 worden;
leerlingen in het kader van het alternerend leren zoals bepaald in artikel 1bis van het koninklijk besluit van 28 november 1969;
dienstboden;
gelegenheidsarbeiders in de land- en tuinbouwsector;
gelegenheidswerknemers in de horeca
```

### rsz-first-recruitment-reduction p-c8581a6b2f190570fb5abe80 (context by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
flexi-jobwerknemers (ook niet met flexi-jobwerknemers met de notie FL in het blok 'tewerkstelling – inlichtingen' in de DmfA)
verenigingswerkers - socioculturele sector en sport - artikel 17
alle andere werknemers die niet onder de socialezekerheidswet van 27 juni 1969 vallen (jobstudenten, IBO'ers, vrijwilligers, bepaalde stagiairs, …).
Voor de doelgroepvermindering eerste aanwervingen is het dus alsof werknemers die tot een van deze categorieën behoren niet bestaan.
Technische bedrijfseenheid (TBE)
Omdat het begrip 'nieuwe werkgever voor een 1ste werknemer' en het bepalen van de rang voor de daarop volgende in dienst genomen werknemers, afhangen van het al dan niet behoren tot een 'simultane' TBE en ook om het begrip 'vervanging' te kunnen plaatsen, is het concept 'TBE' zeer belangrijk. Een omschrijving werd dan ook geïntroduceerd in de regelgeving zelf van de doelgroepvermindering eerste aanwervingen.
Als onderdeel van een TBE worden de juridische entiteiten beschouwd die
gemeenschappelijke personen hebben (sociale band)
werknemers die van de ene juridische entiteit overstappen naar een andere
werknemers die zelfstandig beginnen met dezelfde of een gelijkaardige activiteit
voortgezette ondernemingen met een andere eigenaar maar met (gedeeltelijk) hetzelfde personeel
na faillissement overgenomen werknemers in toepassing van hoofdstuk III van CAO 32bis worden niet mee in rekening genomen om te besluiten dat er een sociale band is; als op een andere manier een sociale band aanwezig is, worden ze wel mee in rekening gebracht bij de tellingen
en gelijkaardige of aanvullende activiteiten hebben, zoals bijvoorbeeld (socio-economische verwevenheid)
bankfilialen die opsplitsen in verschillende filialen – juridische entiteiten
verzelfstandigde informaticadiensten binnen eenzelfde groep
.... .
Het kan gaan over juridische entiteiten die gelijktijdig bestaan of juridische entiteiten die elkaar opvolgen.
Mogelijke elementen die ook kunnen wijzen op een socio-economische verwevenheid zijn:
plaats: wanneer de gebouwen waar de activiteiten worden uitgeoefend op dezelfde plaats of in elkaars nabijheid liggen;
bedrijfsmateriaal: geheel of gedeeltelijk hetzelfde
```

### royal-decree-2014-02-11 p-462b5b246adc111b2f362f4f (context by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e)

```text
Artikel 1.De gegevensbank moet de door de [1 Gegevensbeschermingsautoriteit]1 vastgestelde veiligheidsstandaarden naleven, de veiligheid van de opgeslagen informatie verzekeren en volgens de regels der kunst worden opgezet en beheerd.
De gegevensbank maakt het mogelijk de geregistreerde gegevens te traceren.
Ze heeft bewijskracht wat betreft de gegevens die zijn geregistreerd met het in artikel 31ter, § 1, derde lid, 2° en 3°, van voornoemde wet van 4 augustus 1996 bedoelde registratieapparaat en registratiemiddel of met een andere automatische registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, van dezelfde wet.
----------
(1)<KB 2022-11-22/05, art. 1, 002; Inwerkingtreding : 29-12-2022>
```

### royal-decree-2014-02-11 p-ee15cf39e84629e515719c78 (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 2. Het registratieapparaat maakt het mogelijk de gegevens online elektronisch door te sturen, hetzij via informaticatechnieken, hetzij via mobiele telefonietechnieken die online overzending van de gegevens mogelijk maken. Het apparaat in kwestie kan verbonden zijn met een systeem van geolokalisatie. Wanneer het registratieapparaat gebruik maakt van mobiele telefonietechnieken, mogen het registratieapparaat en het registratiemiddel één geheel vormen.
Het apparaat communiceert uitsluitend via een toegangskanaal dat is beveiligd door de identificatie- en authenticatieprocedures van de Rijksdienst voor Sociale Zekerheid of van de Federale Overheidsdienst Informatie- en Communicatietechnologie.
De elektronische aanwezigheidsregistratie kan worden uitgevoerd via meerdere interactieve elektronische applicaties die door voornoemde Rijksdienst ter beschikking worden gesteld.
Het registratieapparaat moet de niet-falsificatie van de gegevens en de veiligheid van de via het registratiemiddel ingezamelde informatie garanderen.
De gegevens die tijdelijk in het apparaat kunnen worden opgeslagen vormen geen bewijs van de correcte registratie van de aanwezigheid van een bepaalde persoon op de arbeidsplaats.
```

### royal-decree-2014-02-11 p-71cb68001458447a03c3279a (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-cea528cd-24b3-4235-8518-a8dad3138083, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 3. Het op de arbeidsplaats gebruikte registratiemiddel maakt de identificatie van de houder ervan mogelijk. Het kan ook de identificatie van de arbeidsplaats mogelijk maken. Het vergemakkelijkt de volledige of gedeeltelijke verkrijging van de andere te registreren gegevens. Het betreft :
1° de door de Belgische overheid uitgereikte elektronische identiteitskaart;
2° de door de Belgische overheid uitgereikte elektronische verblijfskaart;
3° een ander middel vastgesteld door de Kruispuntbank van de sociale zekerheid;
4° een ontvangstbewijs L1 dat wordt uitgereikt met toepassing van de artikelen 139 en 153 van de programmawet (I) van 27 december 2006.
5° enig ander document uitgegeven door een openbare instelling van sociale zekerheid of een Federale overheidsdienst en aanvaard door voornoemde Rijksdienst om de aanwezigheidsregistratie mogelijk te maken.
Voornoemde registratiemiddelen moeten de identificatie van hun houder verzekeren.
Ze moeten voldoende beveiligd zijn tegen vervalsing.
Afdeling 2. - De regels betreffende het bijhouden van het systeem
```

### royal-decree-2014-02-11 p-4e854163fe3416e25ad9ebc5 (context by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2014021105
Naar boven
Naar boven
```

### royal-decree-2014-02-11 p-e58022b4c58a122767dd15ac (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Titel
2014201196
11 FEBRUARI 2014. - Koninklijk besluit tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen(NOTA : Raadpleging van vroegere versies vanaf 21-02-2014 en tekstbijwerking tot 19-12-2022)
Bron: Sociale Zekerheid - Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 21 februari 2014
Nummer: 2014201196
bladzijde: 14399
Dossiernummer: 2014-02-11/05
Inwerkingtreding : 1 april 2014
1 gearchiveerde versie
2 uitvoeringbesluiten
```

### royal-decree-2014-02-11 p-18f3c1f7dec3f33eac8340dd (context by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Inhoudstafel
HOOFDSTUK 1. - Uitvoering van het artikel 31ter, § 3, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
Afdeling 1. - De eigenschappen van het registratiesysteem
```

### cleaning-attendance-royal-decree-2024 p-971fc297d1ed247a2000ce8d (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 12. Elke in artikel 23, 1°, g), 2° en 3°, van de programmawet van 26 december 2022 bedoelde persoon dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 5, die op de arbeidsplaats kunnen worden gebruikt. Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 5, 1°, 2°, 4° en 5° bedoelde middelen. Het mag ook de registratie mogelijk maken via het in artikel 5, 3° bedoelde middel.
HOOFDSTUK V. - Slotbepalingen
```

### cleaning-attendance-royal-decree-2024 p-1f28e9376a85a3ca085e3fd0 (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 13. Dit besluit treedt in werking op 1 september 2024.
```

### cleaning-attendance-royal-decree-2024 p-287fe3173ff59e845a0b5e40 (context by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 14. De minister bevoegd voor Werk, de minister bevoegd voor Sociale zaken, de minister bevoegd voor Middenstand, Zelfstandigen en K.M.O.'s, zijn, ieder wat hen betreft, belast met de uitvoering van dit besluit.(1) Verwijzingen naar het Belgisch Staatsblad
Programmawet van 26 december 2022, Belgisch Staatsblad 30 december 2022
```

### cleaning-attendance-royal-decree-2024 p-8c5b538aa5e08c9402fbac7e (context by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e)

```text
Art. 3. De gegevensbank maakt het mogelijk de geregistreerde gegevens te traceren.
Ze heeft bewijskracht wat betreft de gegevens die zijn geregistreerd met het in artikel 24, § 2, eerste lid, 2° en 3°, van de programmawet van 26 december 2022 bedoelde registratieapparaat en registratiemiddel of met een andere automatische registratiewijze bedoeld in artikel 24, § 1, eerste lid, 2°, van dezelfde wet.
```

### cleaning-attendance-royal-decree-2024 p-273e8ffee38d7aad92867bb5 (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 4. Het registratieapparaat maakt het mogelijk de gegevens online elektronisch door te sturen, hetzij via informaticatechnieken, hetzij via mobiele telefonietechnieken die online overzending van de gegevens bedoeld in artikelen 9 en 10 mogelijk maken. Het apparaat in kwestie kan verbonden zijn met een systeem van geolokalisatie. Wanneer het registratieapparaat gebruik maakt van mobiele telefonietechnieken, mogen het registratieapparaat en het registratiemiddel één geheel vormen.
Het apparaat communiceert uitsluitend via een toegangskanaal dat is beveiligd door de identificatie- en authenticatieprocedures van de Rijksdienst voor Sociale Zekerheid of van de Federale Overheidsdienst Beleid en Ondersteuning.
De gegevens met betrekking tot het tijdstip van de elektronische registraties kunnen worden uitgevoerd via meerdere interactieve elektronische applicaties die door de Rijksdienst voor Sociale Zekerheid ter beschikking worden gesteld.
Het registratieapparaat moet de niet-falsificatie van de gegevens en de veiligheid van de via het registratiemiddel ingezamelde informatie garanderen.
De gegevens die tijdelijk in het apparaat kunnen worden opgeslagen vormen geen bewijs van de correcte registratie van het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes van een bepaalde persoon.
```

### cleaning-attendance-royal-decree-2024 p-598e2e53e1da91a14f50da5c (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 5. Het op de arbeidsplaats gebruikte registratiemiddel maakt de identificatie van de houder ervan mogelijk. Het moet ook de identificatie van de arbeidsplaats mogelijk maken. Het vergemakkelijkt de volledige of gedeeltelijke verkrijging van de andere te registreren gegevens.
Het betreft:
1° de door de Belgische overheid uitgereikte elektronische identiteitskaart;
2° de door de Belgische overheid uitgereikte elektronische verblijfskaart;
3° een ander middel vastgesteld door de kruispuntbank van de sociale zekerheid;
4° een ontvangstbewijs L1 dat wordt uitgereikt met toepassing van de artikelen 139 en 153 van de programmawet (I) van 27 december 2006.
5° enig ander document met een QR-code mits het is uitgegeven door een openbare instelling van sociale zekerheid of een Federale overheidsdienst en aanvaard door de Rijksdienst voor Sociale Zekerheid om de aanwezigheidsregistratie mogelijk te maken.
Voornoemde registratiemiddelen moeten de identificatie van hun houder verzekeren.
Ze moeten voldoende beveiligd zijn tegen vervalsing.
Afdeling 2. - De regels betreffende het bijhouden van het systeem en de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen
```

### programme-act-2022-12-26 p-63bfc0831ceebbe3c3c790cf (context by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-cea528cd-24b3-4235-8518-a8dad3138083, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 46. Artikel 169 � 1, van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt vervangen als volgt:
" � 1. De documenten, controlemiddelen, systemen van tijdsopvolging, registers, bedoeld bij de artikelen 162 tot 165, en de gegevensbank bedoeld in artikel 24, � 2, van de programmawet van 26 december 2022, worden voor de toepassing van deze afdeling, gelijkgesteld met het document, bedoeld in artikel 160.".
Afdeling 7. - Slotbepaling en inwerkingtreding
```

### programme-act-2022-12-26 p-ecb70b6f1b047791a186efbb (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-cea528cd-24b3-4235-8518-a8dad3138083, lk-d140d99d-3fec-496c-8de5-c319a92e287b, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 47. Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23.
```

### programme-act-2022-12-26 p-9e2f13afb8ba9725839187ef (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-cea528cd-24b3-4235-8518-a8dad3138083, lk-d140d99d-3fec-496c-8de5-c319a92e287b, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 48. Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024.
HOOFDSTUK 2. - Wijzigingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Afdeling 1. - Aangifte van activiteiten in de Sector van onderhoud
```

### programme-act-2022-12-26 p-a7d96bbf0b5867d464604d0e (context by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-cea528cd-24b3-4235-8518-a8dad3138083, lk-d140d99d-3fec-496c-8de5-c319a92e287b, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 21. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
TITEL 4. - Werk
HOOFDSTUK 1. - Aanwezigheidsregistratie voor onderhouds- en/of reinigingsactiviteiten
Afdeling 1. - Definities
```

### programme-act-2022-12-26 p-c5fc14d2c5c093cce4712085 (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-cea528cd-24b3-4235-8518-a8dad3138083, lk-d140d99d-3fec-496c-8de5-c319a92e287b, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 22.Voor de toepassing van dit hoofdstuk, wordt verstaan onder:
1� "natuurlijke persoon": elke natuurlijke persoon bedoeld in artikel 23 van dit hoofdstuk;
2� [1 "activiteit van reiniging en/of onderhoud": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1, � 1, vijfde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comit�s en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat is in de zin van artikel 19, � 2, 2�, derde lid, van het Wetboek van de belasting over de toegevoegde waarde, die onderworpen is aan een verklaring met toepassing van artikel 30bis, � 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, en dit ongeacht het paritair comit� waartoe de onderneming die deze activiteit uitvoert, behoort;]1
3� "arbeidsplaats": elk onroerend goed waar onderhouds- en/of reinigingsactiviteiten worden verricht;
4� "registratiesysteem": elektronisch aanwezigheids- registratiesysteem;
5� "aannemer":
- eenieder die zich ertoe verbindt om tegen een prijs voor een opdrachtgever onderhouds- en/of reinigingsactiviteiten uit te voeren of te laten uitvoeren;
- de aannemer, bedoeld in artikel 30bis, � 7, vijfde lid, a) en b), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
6� "onderaannemer": eenieder die zich ertoe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welke fase ook, tegen een prijs de aan de aannemer toevertrouwde onderhouds- en/of reinigingsactiviteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
----------
(1)<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Toepassingsgebied
```

### programme-act-2022-12-26 p-b4dba33c250c01ca9294a416 (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-cea528cd-24b3-4235-8518-a8dad3138083, lk-d140d99d-3fec-496c-8de5-c319a92e287b, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 23. Dit hoofdstuk is van toepassing op:
1� de werknemers die opdrachten uitvoeren voor de in 2� bedoelde werkgevers;
Voor de toepassing van dit hoofdstuk worden gelijkgesteld met de werknemers:
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon, behoudens de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1� bis, van het Wetboek van de inkomstenbelastingen 1992;
b) de gedetacheerde werknemers en de gedetacheerde zelfstandigen, bedoeld in artikel 137 en volgende van de programmawet van 27 december 2006;
c) de personen die een beroepsopleiding volgen waarvan het studieprogramma voorziet in een vorm van arbeid die al dan niet in de opleidingsinstelling wordt verricht;
d) de personen verbonden door een leerovereenkomst;
e) de stagiairs;
f) de leerlingen en studenten die een studierichting volgen waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;
g) de zelfstandigen en hun helpers bedoeld in het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen;
2� de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer onderhouds- en/of reinigingsactiviteiten verrichten;
3� de aannemers en onderaannemers.
Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteit worden verricht.
Afdeling 3. - Elektronisch aanwezigheidsregistratiesysteem
```

### programme-act-2022-12-26 p-27cb870173d7974c2e43d2a2 (context by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-cea528cd-24b3-4235-8518-a8dad3138083, lk-d140d99d-3fec-496c-8de5-c319a92e287b, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 49.In artikel 30bis, � 9, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen door de wet van 8 december 2013 en gewijzigd door de wet van 20 juli 2015, worden de volgende wijzigingen aangebracht:
1� [1 het eerste lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.";]1
2� [1 het tweede lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.".]1
----------
(1)<W 2023-11-05/04, art. 18, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Gelegenheidswerk in de begrafenissector
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (context by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-cea528cd-24b3-4235-8518-a8dad3138083, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-cea528cd-24b3-4235-8518-a8dad3138083, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 31bis.[1 § 1. Deze afdeling is van toepassing op :
1° de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2° de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers;
3° de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4° de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, § 1, 8° ;
5° de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, § 1, 9° ;
6° de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, § 1, 10° ;
7° de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 12° ;
8° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 13°.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
§ 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, § 1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 7, 026; Inwerkingtreding : 01-04-2014>
(2)<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>
```

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (context by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-cea528cd-24b3-4235-8518-a8dad3138083, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 31ter.[1 § 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, § 1, eerste lid, geregistreerd :
1° door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;
2° door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1° en het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2° bedoelde registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid, 1°, omvat :
1° een gegevensbank : de gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2° een registratieapparaat : het apparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3° een registratiemiddel : het middel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
§ 2. Het registratiesysteem bedoeld in § 1, eerste lid, 1°, en de registratiewijze, bedoeld in § 1, eerste lid, 2°, geeft de volgende gegevens weer :
1° de identificatiegegevens van de natuurlijke persoon;
2° al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;
4° de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5° [4 wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;]4
6° [4 het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;]4
[4 7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]4
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de [2 verwerkingsverantwoordelijke zoals bedoeld in artikel 4, 7), van de verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming)]2.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### royal-decree-2024-07-17 p-a05a4fff5edb6230f38cdfd0 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het besluit waarvan ik de eer heb aan uwe Majesteit ter ondertekening voor te leggen, heeft als doel uitvoering te geven aan artikel 15/1 van het koninklijk besluit nr. 38 van 27 juli 1967, houdende inrichting van het sociaal statuut der zelfstandigen (hierna: "koninklijk besluit nr. 38").
```

### royal-decree-2024-07-17 p-6103db8a5140ebf49e5a18b8 (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Artikel 15/1 voert een inhoudingsplicht in voor opdrachtgevers en aannemers in de bouw- en de schoonmaaksector. Bij de betaling van facturen dienen zij 15% van het verschuldigde factuurbedrag in te houden en dit bedrag door te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, indien blijkt dat de (onder)aannemer schulden heeft in het sociaal statuut.
Daartoe wordt de invoering voorzien van een nieuw hoofdstuk IIbis in het koninklijk besluit van 19 december 1967 houdende algemeen reglement in uitvoering van het koninklijk besluit nr. 38 van 27 juli 1967, houdende inrichting van het sociaal statuut der zelfstandigen (hierna : "ARS"), getiteld "Bepalingen omtrent de inhoudingsplicht en de gegevensverwerking in de strijd tegen sociale fraude". Dit nieuwe hoofdstuk IIbis schrijft de modaliteiten voor met betrekking tot de overschrijving van het bedrag dat moet worden ingehouden in navolging van de inhoudingsplicht, bepaalt de nadere regels met betrekking tot de toewijzing aan en verdeling onder de sociale verzekeringsfondsen van het ingehouden bedrag en bepaalt de modaliteiten van teruggave van de gestorte bedragen aan de aannemer of onderaannemer wanneer het ingehouden bedrag het bedrag van de sociale schulden overschrijdt (nieuwe artikelen 53bis/1 tot 53bis/4 van het ARS).
Daarnaast wordt tevens een verwerkingsverantwoordelijke (het Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen) aangeduid voor een aantal verwerkingen van persoonsgegevens met toepassing van diverse bepalingen van het koninklijk besluit nr. 38, met name de artikelen 15/1 (inhoudingsplicht), 17bis, § § 1ter, 1quater en 1quinquies (administratieve geldboetes), 23bis/1, 23bis/2 en 23bis/3 (register van werkend vennoten en helpers). Daartoe wordt een artikel 53bis/4 ingevoegd in het ARS.
Gelet op het legaliteitsbeginsel worden alle essentiële modaliteiten van de gegevensverwerking bij of krachtens de wet geregeld.
Wat de opmerking van de Raad van State in zijn advies 76.165/1 van 17 mei 2024 betreft omtrent de maximale bewaartermijn, bepaalt artikel 15/1, § 2, tweede lid, van het koninklijk besluit nr. 38 de maximale bewaartermijn van de persoonsgegevens die in het kader van de inhoudingsplicht worden verwerkt in een gegevensbank (namelijk vijf jaar). Deze gegevensbank omvat niet enkel een overzicht van sociale schulden en de gegevens van de aannemers of onderaannemers, maar ook de facturatiegegevens die door het Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen worden opgevraagd. De verwerking van deze gegevens is onontbeerlijk voor de implementatie en de handhaving van de inhoudingsplicht voor zelfstandigen en beperkt tot wat noodzakelijk is voor de doeleinden waarvoor zij worden verwerkt.
Wat de opmerking van de Raad van State betreft omtrent het ontbrekende advies van de Gegevenbeschermingsautoriteit, wijs ik er op dat de bepalingen betreffende het register van de werkende vennoten en de helpers en de inhoudingsplicht uit de programmawet 22 december 2023 reeds het voorwerp vormden van het advies van de Gegevensbeschermingsautoriteit nr. 05/2024 van 19 januari 2024. Hoewel dit advies niet binnen de wettelijke termijnen werd verstrekt, werd het advies toch in grote lijnen gerespecteerd. Daarom werd geen nieuw advies gevraagd van de Gegevensbeschermingsautoriteit naar aanleiding van dit koninklijk besluit dat uitvoering geeft aan artikel 15/1 van het koninklijk besluit nr. 38, en louter nadere bepalingen en modaliteiten voorziet met betrekking tot de inhoudingsplicht. Bovendien blijkt uit de uitgevoerde gegevensbeschermingseffectbeoordeling dat er geen verhoogd residueel risico voor de verwerking van persoonsgegevens bestaat dat niet kan worden beperkt door maatregelen die volgens de beschikbare technologie en uitvoeringskosten redelijk zijn.
Het besluit werd voor het overige aangepast aan de bemerkingen geformuleerd door de Raad van State in zijn advies 76.165/1 van 17 mei 2024.
Ik heb de eer te zijn,
Sire,
Van Uwe Majesteit,
de zeer eerbiedige en zeer getrouwe dienaar,
De Minister van Zelfstandigen,
D. CLARINVAL
De Minister van Sociale Zaken,
F. VANDENBROUCKE
```

### royal-decree-2024-07-17 p-f5ec7d25df20e7e7089cc217 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2024/07/17/2024203814/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### royal-decree-38-1967 p-a8382f1f93e77579d87b517e (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan [2 de in § 6
bedoelde verplichting]2, kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in
paragraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit
artikel.
```

### royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de [2 voor het publiek
toegankelijke gegevensbank bedoeld in paragraaf 4]2, dat hij sociale schulden heeft, is verplicht bij die betaling 15
pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden
en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning
bepaalde regels.
De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek
toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem
verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het
Rijksinstituut, volgens de door de Koning bepaalde regels.
De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden,
alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het
bedrag van de sociale schulden overschrijden.
De Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte
bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder
verschillende sociale verzekeringsfondsen.
```

### royal-decree-38-1967 p-d12402609870d65fa559f543 (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### council-of-state-advice-74803-programme-act-2023 p-f992c62a2b92c740ee55c643 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Afdeling 1 – Wijzigingen van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting
van het sociaal statuut der zelfstandigen
```

### council-of-state-advice-74803-programme-act-2023 p-ecee34de15814329a7994ff8 (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Artikel 66
2. Het ontworpen artikel 15/1 van het koninklijk besluit nr. 38 bepaalt dat
opdrachtgevers van de in dit artikel vermelde werken die een deel of het geheel van de prijs
betalen aan een aannemer van wie, op het ogenblik van de betaling, op basis van een voor het
publiek toegankelijke gegevensbank werd vastgesteld dat hij sociale schulden heeft, verplicht is
vijftien procent van het door hem verschuldigde bedrag, exclusief BTW, in te houden en te
storten aan het Rijksinstituut. In tegenstelling tot de regelingen die voorzien zijn voor sociale
schulden in de artikelen 30bis en 30ter van de wet van 27 juni 1969 ‘tot herziening van de
besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders’,
wordt de bedoelde inhouding niet beperkt tot het bedrag van de schulden van de aannemer of de
onderaannemer op het ogenblik van de betaling.46-47
2.1. Het bestaan van sociale schulden moet volgens het ontworpen artikel 15/1, § 4,
van het koninklijk besluit nr. 38 worden vastgesteld “op basis van een voor het publiek
toegankelijke gegevensbank”, die in het voorontwerp niet verder wordt gedefinieerd.
Uit de antwoorden van de gemachtigde is gebleken dat daarmee in essentie wordt
gedoeld op de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst
voor sociale zekerheid, bedoeld in artikel 30bis, § 4, zesde lid, van de voormelde wet van
27 juni 1969.48
De wettelijke grondslag van de voor het publiek toegankelijke gegevensbank
wordt geboden door dat artikel 30bis, § 4, zesde lid, van de voormelde wet van 27 juni 1969.49
```

### council-of-state-advice-74803-programme-act-2023 p-181609fd1262ce9958ac057a (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Hoewel geen nieuwe gegevensbank wordt opgericht, voorziet het voorontwerp wel in een
bijkomende toepassing ervan. In advies 42.591/1-2-3 van 28 en 29 maart 2007,50 maakte de
afdeling Wetgeving van de Raad van State reeds een voorbehoud omtrent de verenigbaarheid van
de toegang tot die gegevensbank met het recht op bescherming van het privéleven dat onder meer
gegarandeerd wordt door artikel 22 van de Grondwet, zonder dat die kwestie echter ten gronde
werd onderzocht.
Sinds de oprichting van de gegevensbank bedoeld in artikel 30bis, § 4, zesde lid,
van de voormelde wet van 27 juni 1969 is de algemene verordening gegevensbescherming51 in
46
Artikelen 30bis, § 4, derde lid, en 30ter, § 4, derde lid, van de wet van 27 juni 1969.
47
Zie ook ontworpen artikel 15/1, § 4, derde lid, van het koninklijk besluit nr. 38, luidens hetwelk de Koning bepaalt
binnen welke termijn en volgens welke modaliteiten het eventueel saldo dat de stortingen van het bedrag van de
sociale schulden overschrijdt wordt terugbetaald.
‡LW-CILXKAGAD-HEIADVT‡
48
Zoals vervangen door artikel 55 van de programmawet van 27 april 2007.
49
Zoals vervangen door artikel 55 van de programmawet van 27 april 2007.
50
```

### rsz-withholding-contractors-clients-notice p-1d100a31c61619d1b7775d90 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Meer informatie over de procedure inzake het toepassen van de inhoudingsplicht in het geval van
fiscale schulden kan u terugvinden op de website van de FOD Financiën. Gebruik de mededeling
vermeld in het attest dat door de FOD Financiën wordt afgeleverd.
d. Geldigheidsduur en bijwerking van het statuut
De gepubliceerde statuten voor sociale en fiscale schulden worden maandelijks bijgewerkt op elke
vrijdag die volgt op de laatste donderdag van de maand.
Het statuut dat aangeeft dat de inhouding niet verplicht is (groen/noObligation) en het statuut dat
aangeeft dat de onderneming niet onder het toepassingsgebied valt (grijs/NotInDomain) worden
steeds vergezeld van een geldigheidsdatum die verstrijkt bij de volgende maandelijkse bijwerking.
Het statuut dat aangeeft dat de inhouding wel verplicht is (rood/Obligation), is steeds geldig op het
moment van de consultatie. Ondernemingen die sociale of fiscale schulden hebben, kunnen deze
namelijk op gelijk welk ogenblik vereffenen of een uitstel van betaling verkrijgen dat nauwkeurig
nageleefd wordt.
e. Attest voor het beperken van de inhouding op factuur
Voor het sociale luik:
De artikelen 30bis en 30ter § 4 lid 6 en 7 bepalen dat wanneer er een inhoudingsplicht is op de factuur
en het bedrag van deze factuur hoger ligt dan of gelijk is aan € 7.143,00, de betrokken aannemer of
onderaannemer van de RSZ een attest kan verkrijgen waarin verduidelijkt wordt wat het bedrag van
de sociale schulden is zodat desgevallend de inhouding beperkt wordt tot het bedrag van de sociale
schulden die bestaan op het ogenblik van de betaling van de factuur.
```

### rsz-withholding-contractors-clients-notice p-336c6516056c7f964822f266 (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Het afgeleverde attest is geldig tijdens de 20 dagen die volgen op de uitreiking ervan.
Stappen:
• De onderneming waarvoor een inhouding verplicht is, dient online een aanvraag in voor een attest
voor het beperken van de inhouding via de website
https://www.socialsecurity.be/site_nl/employer/infos/attests/invoices-limitation.html;
• De onderneming waarvoor een inhouding verplicht is, bezorgt dit attest aan de opdrachtgever;
• De opdrachtgever van de factuur bereidt de inhouding op factuur voor op de gebruikelijke wijze
en ontvangt een gestructureerde mededeling;
• Op het moment van de betaling stort de opdrachtgever het bedrag dat op het attest vermeld
wordt, vergezeld van de gestructureerde mededeling die werd verkregen in de vorige stap.
De wetgeving inzake de verplichting tot inhouding op factuur voor sociale schulden van zelfstandigen
voorziet geen beperking.
Voor het fiscale luik:
De aanvraag voor het attest moet online ingediend worden door uw (onder)aannemer op de website
van FOD Financiën.
6
Dit attest is geldig voor 20 dagen. Als u binnen deze 20 dagen betaalt, zijn er 2 mogelijkheden:
• Het verschuldigd bedrag op het attest is minder dan 15% van het te betalen bedrag (excl. btw): u
moet de inhouding beperking tot het bedrag dat op het attest vermeld wordt.
• Het verschuldigd bedrag op het attest is meer dan 15% van het te betalen bedrag (excl. btw): u
```

### rsz-withholding-contractors-clients-notice p-40118ea9112b643eccb7f27c (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
moet 15% van het totaalbedrag van de factuur (excl. BTW) inhouden.
f. Sancties bij nalatigheid van betaling van de inhouding op factuur
Voor het sociale luik:
• Administratieve boete
Onverminderd de toepassing van de sancties voorzien in artikel 35 alinea 1 , 3°, is de opdrachtgever
of de aannemer die de storting van de inhouding niet verricht heeft, aan de RSZ, naast het bedrag
van de te storten inhouding, een opslag verschuldigd die gelijk is aan de te betalen som.
De RSZ kan een volledige vrijstelling toestaan van de opslag die bij de inhouding gevoegd wordt
wanneer de betrokken medecontractant geen socialezekerheidsbijdragen verschuldigd is.
Een vrijstelling van 50% van deze bijslag kan toegestaan worden indien het niet betalen van de
inhouding te wijten is aan uitzonderlijke omstandigheden.
In het kader van het sociaal statuut der zelfstandigen kan, bij het niet naleven van de
inhoudingsplicht, een administratieve boete worden opgelegd aan de opdrachtgever of de
(onder)aannemer die de inhouding op factuur niet heeft toegepast. Deze boete kan ervoor
zorgen dat men op de website www.checkinhoudingsplicht.be wordt weergegeven als zijnde
onderworpen aan de inhoudingsplicht.
• Hoofdelijke aansprakelijkheid
• De opdrachtgever die voor de bedoelde werken (activiteiten vermeld in bijlagen) een
beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het
afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale
```

### council-of-state-advice-74803-programme-act-2023 p-672c8645bcf0dc854d00719b (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
bekomen, te behouden of te doen behouden, ofwel geen of minder bijdragen te betalen of te doen betalen dan die
welk hij of een ander verschuldigd is, gebruik maken van valse namen, valse hoedanigheden of valse adressen, of
‡LW-CILXKAGAD-HEIADVT‡
enige andere frauduleuze handeling aanwenden om te doen geloven aan het bestaan van een valse persoon, een valse
onderneming, een fictief ongeval of enige andere fictieve gebeurtenis of om op andere wijze misbruik te maken van
het vertrouwen”.
63
Artikelen 42 en 43 van het Strafwetboek.
64
Deze opmerkingen worden gemaakt onder voorbehoud van wat in de algemene opmerking is uiteengezet over de
verenigbaarheid van de verplichte vermelding van de naam van de werkende vennoten en helpers in de KBO met
richtlijn (EU) 2017/1132 van het Europees Parlement en de Raad van 14 juni 2017 aangaande bepaalde aspecten van
het vennootschapsrecht.
74.803/1-2-3-4 advies Raad van State/avis du Conseil d’État 63/187
plaatsvinden dan krachtens regels die zijn aangenomen door een democratisch verkozen
beraadslagende vergadering. Een delegatie aan een andere macht is evenwel niet in strijd met het
wettelijkheidsbeginsel voor zover de machtiging voldoende nauwkeurig is omschreven en
betrekking heeft op de tenuitvoerlegging van maatregelen waarvan de “essentiële elementen”
voorafgaandelijk door de wetgever vastgesteld zijn.65
Bijgevolg moeten de ‘essentiële elementen’ van de verwerking van
```

### council-of-state-advice-74803-programme-act-2023 p-f42a146fc079ef5174cdaa99 (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
persoonsgegevens in de wet zelf worden vastgelegd. In dat verband is de afdeling Wetgeving van
oordeel dat ongeacht de aard van de betrokken aangelegenheid, de volgende elementen in
beginsel ‘essentiële elementen’ uitmaken: 1°) de categorie van verwerkte gegevens; 2°) de
categorie van betrokken personen; 3°) de met de verwerking nagestreefde doelstelling; 4°) de
categorie van personen die toegang hebben tot de verwerkte gegevens; en 5°) de
maximumtermijn voor het bewaren van de gegevens.66
4.2. Vermits de categorie van betrokken personen als een essentieel element van de
verwerking van persoonsgegevens moet worden beschouwd, kan het uitbreiden van het personeel
toepassingsgebied van de regeling niet zonder meer worden gedelegeerd.
Afdeling 2 – Wijzigingen van het Wetboek van economisch recht
5. Bij deze afdeling zijn geen andere opmerkingen te maken dan aan de orde in de
algemene opmerking bij dit hoofdstuk.
Afdeling 3 – Inwerkingtreding en overgangsbepalingen
6. Bij deze afdeling zijn geen bijkomende opmerkingen te maken.
HOOFDSTUK 2 – MENTAAL WELZIJN OP HET WERK VOOR ZELFSTANDIGEN
Afdeling 1 – Wijziging van het koninklijk besluit nr. 38 houdende inrichting van het sociaal
statuut der zelfstandigen
```

### council-of-state-advice-74803-programme-act-2023 p-461586df1deccabf0f24ccc9 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Artikel 80
7. Het ontworpen artikel 20, § 2bis/1, eerste lid, van het koninklijk besluit nr. 38
bepaalt dat een “aantal minimale diensten [dienen] te worden ingevuld” (“doivent être garantis”)
door de in paragraaf 1 bedoelde sociale verzekeringskassen en de in paragraaf 3 bedoelde
‡LW-CILXKAGAD-HEIADVT‡
65
Vaste rechtspraak van het Grondwettelijk Hof: zie inzonderheid GwH 18 maart 2010, nr. 29/2010, B.16.1;
GwH 20 februari 2020, nr. 27/2020, B.17.
66
Adv.RvS 68.936/AV van 7 april 2021 over een voorontwerp dat heeft geleid tot de wet van 14 augustus 2021
‘betreffende de maatregelen van bestuurlijke politie tijdens een epidemische noodsituatie’, opmerking 101 (Parl.St.
Kamer 2020-21, nr. 55-1951/001, 119). Zie ook GwH 10 maart 2022, nr. 33/2022, B.13.1; GwH 22 september 2022,
nr. 110/2022, B.11.2; GwH 16 februari 2023, nr. 26/2023, B.74.1; GwH 17 mei 2023, nr. 75/2023, B.55.2.1.
64/187 advies Raad van State/avis du Conseil d’État 74.803/1-2-3-4
Nationale Hulpkas. Enkel de diensten bedoeld onder het ontworpen artikel 20, § 2bis/1, tweede
lid, 1°, 4° en 5°, van het koninklijk besluit nr. 38 zijn verplicht “voor alle kassen”.
7.1. Gevraagd of daaruit volgt dat de diensten onder 2° en 3° wel door minstens één
aanbieder moeten worden ingericht, maar dat de sociale verzekeringskassen en de Nationale
Hulpkas onderling kunnen afspreken wie deze diensten uiteindelijk voor zijn rekening neemt,
stelde de gemachtigde:
```

### royal-decree-38-1967 p-692043f80134e76e962c7885 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
(8)<W 2018-12-02/10, art. 2, 079; Inwerkingtreding : 01-01-2019>
(9)<W 2018-12-19/04, art. 2, 080; Inwerkingtreding : 01-01-2019>
(10)<W 2022-12-26/01, art. 205, 095; Inwerkingtreding : 01-01-2023>
```

### royal-decree-38-1967 p-2568cc1f49a6be9966f4b97e (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Art. 15/1.[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening
van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten
uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium
ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten
uitvoeren of daartoe werknemers ter beschikking te stellen;
5° sociale schulden:
- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld
in dit besluit of in zijn uitvoeringsbesluit;
- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1,
derde lid;
- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en
diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap
verschuldigde aanhorigheden.
Worden niet beschouwd als sociale schulden in de zin van dit artikel:
```

### royal-decree-38-1967 p-598ed73ca5f65638c93131da (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55
euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar
aangepast;
- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het
moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2
nagaat of er sociale schulden zijn;
- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd
afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;
- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat
zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het
Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot
maximaal 5.000 euro.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren,
na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies
uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of
het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen
vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der
zelfstandigen.
```

### royal-decree-38-1967 p-0816f0ee3c579c91e09a22ad (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
§ 3. Overeenkomstig artikel 20, § 1, vierde lid, c) delen de sociale verzekeringsfondsen de gegevens inzake de
openstaande sociale schulden van hun aangeslotenen, hierbij een onderscheid makend tussen de hoofdsom en
de aanhorigheden, ten laatste binnen de vijf werkdagen volgend op elke wijziging, mee aan het Rijksinstituut voor
de sociale verzekeringen der zelfstandigen.
```

### royal-decree-38-1967 p-128cadafd96d426933a3f9ca (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
§ 4. [2. Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer
of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met
een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending
waarborgt.
De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving
de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de
sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in een voor het
publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting.
Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als
schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in het
vorige lid ]2.
```

### royal-decree-38-1967 p-14a69a76698aa81f86c18665 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
§ 2. Met het oog op het bestrijden van sociale fraude en een betere inning van de sociale zekerheidsbijdragen,
Pagina 13 van 38 Copyright Belgisch S taatsblad 09-06-2026
beheert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een gegevensbank, waarin de in dit
artikel bedoelde sociale schulden worden opgenomen van de eveneens in dit artikel bedoelde aannemers en
onderaannemers. Daartoe kan het Rijksinstituut een beroep doen op de gegevensbank betreffende de aangifte
van werken bedoeld in artikel 30bis, § 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders teneinde de daarin beschikbare
gegevens over de aangifte van werken te gebruiken om de aannemers en onderaannemers bedoeld in dit artikel
te vatten.
Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank.
```

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
```

### royal-decree-38-1967 p-216aaa164670f6e799492f67 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Art. 16.<KB 1984-12-03/30, art. 2, 007> § 1. De inningsorganismen zijn belast met de invordering van de
bijdragen [2 en van de administratieve geldboeten, bedoeld in artikel 17bis]2, zo nodig langs gerechtelijke weg.
```

### programme-act-2023-12-22 p-9456777709dcfcc56f039770 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Art. 76. In artikel III.29, § 1, van hetzelfde wetboek worden de bepalingen 8° /1 en 8° /2 ingevoegd, luidende:
"8° /1 de naam en voornaam van de werkende vennoten;
8° /2 de naam en voornaam van de helpers;".
Afdeling 3. - Inwerkingtreding en overgangsbepalingen
```

### programme-act-2023-12-22 p-c9a192b1149e2e4c883e550f (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Art. 77. Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024.
```

### programme-act-2023-12-22 p-5294aead765ac16d3fcd1313 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Art. 78. § 1. De vennootschap waarin een persoon een activiteit aanvat als werkend vennoot tijdens het semester van inwerkingtreding van artikel 23bis/1, is gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de werkende vennoten die hun activiteit reeds uitoefenden in een vennootschap op het ogenblik van de inwerkingtreding van artikel 23bis/1, is deze vennootschap gehouden om de inlichtingen met betrekking tot de werkende vennoten door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
§ 2. De zelfstandige die bijgestaan wordt door een helper die een activiteit als helper aanvat tijdens het semester van inwerkingtreding van artikel 23bis/2, is ertoe gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de helpers die hun activiteit reeds uitoefenden op het ogenblik van de inwerkingtreding van artikel 23bis/2, is de zelfstandige ertoe gehouden om de inlichtingen met betrekking tot de helpers door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
HOOFDSTUK 2. - Mentaal welzijn op het werk voor zelfstandigen
Afdeling 1. - Wijziging van het koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen
```

### programme-act-2023-12-22 p-952817f3cc0f16228b7eb2d4 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Art. 63.
<Opgeheven bij W 2025-12-08/05, art. 4, 003; Inwerkingtreding : 01-01-2026>
TITEL 4. - Ontwikkelingssamenwerking
ENIG HOOFDSTUK. - Wijziging van de programmawet van 20 december 2020 - Wijziging van de vereffeningsmodaliteiten voor de Belgische deelname aan de algemene en selectieve kapitaalsverhoging van de Internationale Bank voor Wederopbouw en Ontwikkeling
```

### programme-act-2023-12-22 p-23d186a4b7dc169a2794c7f9 (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Art. 64. Artikel 95 van de programmawet van 20 december 2020 wordt vervangen als volgt:
"Art. 95. Een bedrag van 103.205.655 (honderd en drie miljoen tweehonderdenvijfduizend zeshonderdvijfenvijftig) USD wordt verrekend ten laste van de vastleggingskredieten van de algemene uitgavenbegroting voor het begrotingsjaar 2020, sectie 14 - FOD Buitenlandse Zaken, Buitenlandse Handel en Ontwikkelingssamenwerking organisatieafdeling 54, activiteitenprogramma 33, basisallocatie 84.23.06.
Dit bedrag zal in 2020 worden vastgelegd en in 5 schijven uitbetaald gedurende de volgende begrotingsjaren:
2020: 20.641.131 USD
2021: 0
2022: 20.641.131 USD
2023: 20.641.131 USD
2024: 41.282.262 USD.".
TITEL 5. - Zelfstandigen
HOOFDSTUK 1. - Register en werkende vennoten en helpers en inhoudingsplicht voor zelfstandigen
Afdeling 1. - Wijzigingen van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen
```

### programme-act-2023-12-22 p-b42e1df68b467648f98073f6 (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Art. 65. In hoofdstuk II van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen wordt een artikel 15/1 ingevoegd, luidende:
"Art. 15/1. § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° sociale schulden:
- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld in dit besluit of in zijn uitvoeringsbesluit;
- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1, derde lid;
- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap verschuldigde aanhorigheden.
Worden niet beschouwd als sociale schulden in de zin van dit artikel:
- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55 euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar aangepast;
- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2 nagaat of er sociale schulden zijn;
- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;
- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot maximaal 5.000 euro.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren, na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der zelfstandigen.
§ 2. Met het oog op het bestrijden van sociale fraude en een betere inning van de sociale zekerheidsbijdragen, beheert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een gegevensbank, waarin de in dit artikel bedoelde sociale schulden worden opgenomen van de eveneens in dit artikel bedoelde aannemers en onderaannemers. Daartoe kan het Rijksinstituut een beroep doen op de gegevensbank betreffende de aangifte van werken bedoeld in artikel 30bis, § 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders teneinde de daarin beschikbare gegevens over de aangifte van werken te gebruiken om de aannemers en onderaannemers bedoeld in dit artikel te vatten.
```

### programme-act-2023-12-22 p-79932ee0d71129741260fe12 (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank.
§ 3. Overeenkomstig artikel 20, § 1, vierde lid, c) delen de sociale verzekeringsfondsen de gegevens inzake de openstaande sociale schulden van hun aangeslotenen, hierbij een onderscheid makend tussen de hoofdsom en de aanhorigheden, ten laatste binnen de vijf werkdagen volgend op elke wijziging, mee aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen.
§ 4. Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt. De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2.
Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2.
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan de in § 4 bedoelde verplichting, kan de opdrachtgever of aannemer aan de hand van de gegevens bedoeld in paragraaf 2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit artikel.
§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning bepaalde regels.
De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut, volgens de door de Koning bepaalde regels.
De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden, alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het bedrag van de sociale schulden overschrijden.
De Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder verschillende sociale verzekeringsfondsen.
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privédoeleinden laat uitvoeren.
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering.".
```

### royal-decree-2024-07-17 p-443122627e71cf3172e5c7c5 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
- Indien de aannemer of onderaannemer slechts sociale schulden heeft bij één sociaal verzekeringsfonds gebeurt de overschrijving van het ontvangen bedrag naar dat sociaal verzekeringsfonds.
- Indien de aannemer of onderaannemer sociale schulden heeft bij meerdere sociale verzekeringsfondsen, gebeurt de overschrijving naar elk betrokken sociaal verzekeringsfonds naar evenredigheid van het bedrag van zijn vordering.
§ 3. De overschrijving bedoeld in de vorige paragrafen gebeurt door het Rijksinstituut binnen de 10 werkdagen na ontvangst van de bedragen en van de inlichtingen bedoeld in artikel 53bis/2, tweede lid. Deze termijn wordt met tien werkdagen verlengd indien het Rijksinstituut bijkomende inlichtingen of de voorlegging van documenten opvraagt overeenkomstig artikel 53bis/2, derde lid.
Onderafdeling 3. - Teruggave van het overgeschreven bedrag
Art. 53bis/4. § 1. Indien het overgeschreven bedrag niet of niet volledig wordt aangewend voor de aanzuivering van de sociale schulden, geeft het Rijksinstituut de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, daarvan kennis binnen een termijn van twee maanden te rekenen vanaf de ontvangst van het overgeschreven bedrag en van de inlichtingen bedoeld in artikel 53bis/2, tweede lid.
Deze kennisgeving vermeldt de mogelijkheid en de modaliteiten voor de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd om een aanvraag tot teruggave van het overschot van de overgeschreven bedragen in te dienen.
De aanvraag tot teruggave geschiedt door middel van een formulier waarvan het model wordt vastgesteld door het Rijksinstituut.
Het formulier vermeldt:
- de naam, het adres, het ondernemingsnummer en rekeningnummer van degene in wiens hoofde de inhouding werd doorgevoerd en
- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking had.
§ 2. Het in de eerste paragraaf bedoelde bedrag wordt zo snel mogelijk en uiterlijk binnen een termijn van twee maanden te rekenen vanaf de regelmatig ingediende aanvraag tot teruggave, door het Rijksinstituut aan de aanvrager overgemaakt op het door hem meegedeelde rekeningnummer.
Deze termijn kan evenwel niet aanvangen wanneer er een gerechtelijk onderzoek, een strafprocedure of een inspectieonderzoek lopende is.
Afdeling 3. - Gegevensverwerking
Art. 53bis/5. Voor de toepassing van de artikelen 15/1, 17bis, § § 1ter, 1quater en 1quinquies, 23bis/1, 23bis/2 en 23bis/3, van het koninklijk besluit nr. 38 neemt het Rijksinstituut de rol op van verwerkingsverantwoordelijke bedoeld in artikel 4, 7), van de Verordening (EU) 2016/679 van het Europees parlement en de raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) van de gegevens waarover zij beschikken of die haar worden meegedeeld krachtens artikel 5, § 1, van dezelfde verordening.".
```

### royal-decree-2024-07-17 p-f0991cc899676379ce52ffa8 (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Art. 3. Dit besluit treedt in werking op dezelfde dag als Hoofdstuk 1 van Titel 5 van de programmawet van 22 december 2023.
```

### royal-decree-2024-07-17 p-125f455513a26d5cf6a4e462 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Art. 4. De minister bevoegd voor Zelfstandigen en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### programme-act-2023-12-22 p-094699b71f8780533071e873 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Art. 66. In artikel 17bis van hetzelfde besluit, ingevoegd bij de wet van 23 december 2009 en laatst gewijzigd bij de wet van 1 juli 2016, worden de volgende wijzigingen aangebracht:
1° een paragraaf 1ter wordt ingevoegd, luidende:
" § 1ter. Loopt een administratieve geldboete van 500 tot 4.000 euro op per vastgestelde inbreuk, de vennootschap die de formaliteiten betreffende de werkend vennoot voorzien in artikel 23bis/1 niet of niet correct heeft vervuld binnen de in hetzelfde artikel bepaalde termijnen en wanneer deze inbreuk vastgesteld is door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen of door een persoon bedoeld in artikel 23bis.
Zijn hoofdelijk gehouden tot de betaling van die administratieve geldboete, elke bestuurder of zaakvoerder van de vennootschap die de formaliteiten betreffende de werkend vennoot, waarvan sprake in het eerste lid, niet of niet correct heeft uitgevoerd";
2° een paragraaf 1quater wordt ingevoegd, luidende:
" § 1quater. Loopt een administratieve geldboete van 500 tot 4.000 euro op per vastgestelde inbreuk, de zelfstandige die de formaliteiten betreffende de helper voorzien in artikel 23bis/2 niet of niet correct heeft vervuld binnen de in hetzelfde artikel bepaalde termijnen en wanneer deze inbreuk vastgesteld is door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen of door een persoon bedoeld in artikel 23bis.";
3° een paragraaf 1quinquies wordt ingevoegd, luidende:
" § 1quinquies. Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op per vastgestelde inbreuk, doch evenwel begrensd tot een bedrag van 2.232,14 euro, de opdrachtgever of aannemer die de in artikel 15/1, § 6, bedoelde storting niet verricht heeft en wanneer deze inbreuk vastgesteld is door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen. Het bedrag van 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar aangepast.";
4° in paragraaf 2 wordt het eerste lid vervangen als volgt:
"De ambtenaar bedoeld bij artikel 17ter kan, wanneer verzachtende omstandigheden aanwezig zijn, een administratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in § 1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag.";
5° een paragraaf 2/1 wordt ingevoegd, luidende:
" § 2/1. Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in § 1, kan een administratieve geldboete van 1.000 tot 4.000 euro worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in § 1bis, kan een administratieve geldboete van het dubbele van het bedrag bedoeld in § 1bis worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in de §§ 1ter en 1quater, kan een administratieve geldboete van 1000 tot 8000 euro worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het bedrag bedoeld in artikel 15/1, § 6, worden opgelegd.".
```

### programme-act-2026 p-6d3df61857b34ccc5971cbf7 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Art. 141. Dit hoofdstuk treedt in werking op 1 juli 2026.
TITEL 8. - Zelfstandigen
HOOFDSTUK 1. - Wijzigingen van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen
```

### programme-act-2026 p-dc87e38539ba4a87762e31f5 (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Art. 142. In artikel 15/1 van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, ingevoegd bij de programmawet van 22 december 2023, worden de volgende wijzigingen aangebracht:
1° paragraaf 4 wordt vervangen als volgt:
" § 4. Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt.
De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in een voor het publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting.
Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in het vorige lid.";
2° in paragraaf 5 worden de woorden "de in § 4 bedoelde verplichting" vervangen door de woorden "de in § 6 bedoelde verplichting" en worden de woorden "de gegevens bedoeld in paragraaf 2" vervangen door de woorden "de gegevens bedoeld in paragraaf 4";
3° in paragraaf 6 worden de woorden "voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2" vervangen door de woorden "voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 4".
```

### programme-act-2026 p-68630e150f3dac5bd771768c (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Art. 143. In artikel 17ter van hetzelfde koninklijk besluit, laatst gewijzigd bij de programmawet van 22 december 2023, wordt tussen het vierde en het vijfde lid een lid ingevoegd, luidende:
"Indien de betrokkene noch in België, noch in het buitenland een gekende woonplaats of verblijfplaats heeft, of indien de vennootschap geen gekend adres heeft, kan de kennisgeving van de mogelijkheid tot het opleggen van de administratieve geldboete en de beslissing tot het opleggen van een administratieve geldboete met een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt, meegedeeld worden aan de hoofdelijk aansprakelijke bedoeld in, naargelang het geval, artikel 15, § 1, derde lid, artikel 17bis, § 1bis of artikel 17bis, § 1ter.".
```

### rsvz-withholding p-3affbc604c201fc2c9a6870d (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Om welke activiteiten gaat het?
De inhoudingsplicht in het sociaal statuut van de zelfstandigen geldt in de bouw- en schoonmaaksector ("werken in onroerende staat"). Wegens praktische redenen werd een niet-exhaustieve lijst met 28 activiteiten opgesteld die onder het toepassingsgebied van het artikel 30bis, §1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (bouw- en schoonmaaksectoren) vallen.
Het gaat om dezelfde activiteiten als deze die onder het toepassingsgebied van de inschrijvingsverplichting voor werkende vennoten en helpers bij de Kruispuntbank van Ondernemingen vallen.
Bekijk de lijst met de activiteiten die onder het toepassingsgebied vallen
```

### rsvz-withholding p-fc4f6ce8d1e9452c02bf26cd (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Wat verstaat men onder sociale schulden in het kader van de inhoudingsplicht in het sociaal statuut van de zelfstandigen?
De volgende bedragen worden beschouwd als sociale schulden voor de toepassing van de inhoudingsplicht in het sociaal statuut van de zelfstandigen:
De opeisbare sociale bijdragen als zelfstandige (in hoofdsom en de aanhorigheden) alsook de administratieve geldboeten wegens niet-naleving van de inschrijvingsverplichting van de werkende vennoten en helpers in de KBO en de niet-naleving van de inhoudingsplicht. De administratieve geldboeten voor laattijdige en fictieve aansluiting en de eventueel gemaakte kosten zullen worden opgenomen in een latere fase.
De bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke (rechtspersonen zijn samen met hun vennoten of mandatarissen hoofdelijk gehouden tot de betaling van de bijdragen en administratieve geldboeten die laatstgenoemden verschuldigd zijn; dit geldt ook voor de zelfstandige, met betrekking tot de door zijn helper verschuldigde bijdragen en administratieve geldboeten).
De jaarlijkse forfaitaire bijdrage evenals de aanhorigheden die de vennootschap verschuldigd is.
Volgende bedragen worden niet beschouwd als sociale schulden voor de toepassing van de inhoudingsplicht in het sociaal statuut van de zelfstandigen:
De bedragen bedoeld hierboven voor zover de som van deze bedragen niet meer bedraagt dan een jaarlijks geïndexeerde drempelwaarde (vastgelegd op 2.647,00 euro voor het referentiejaar 2026). De invoering van de inhoudingsplicht zal gefaseerd verlopen in functie van het bedrag van de samengevoegde sociale schuld, te beginnen met de grootste samengevoegde sociale schulden.
De bedragen bedoeld hierboven waarvan de betalingstermijn nog niet vervallen is.
De bedragen bedoeld hierboven die het voorwerp uitmaken van een correct nageleefd afbetalingsplan bij het socialeverzekeringsfonds of bij de gerechtsdeurwaarder.
Opgelet! De sociale schulden blijven in principe verschuldigd en opeisbaar door je socialeverzekeringsfonds als hun vervaldag overschreden is, zelfs al zouden deze schulden niet in rekening gebracht worden in het kader van de inhoudingsplicht in het sociaal statuut van de zelfstandigen.
```

### rsvz-withholding p-afb09957dc88331aaa99ce81 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Ik ben opdrachtgever
```

### rsz-first-recruitment-reduction p-8b8d478b836f940b5f2a1141 (context by lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
2de kwartaal 2022
B: er wordt geen recht geopend, rang 1 tem 6 is niet meer mogelijk omdat de 10 eerste werknemers rang 1 tem 10 invullen; hier zou het dus gaan om de 11de rang
B: het gaat om de louter mathematische verschuiving van het aantal werknemers van A naar B.
Ranginname historische TBE voortzetting 3
WG
2022-1
2022-2
2022-3
2022-4
2023-1
A
5
B
11
10
16
13
opening
recht
6de
```

### rsz-first-recruitment-reduction p-c17a150c55c9bf7536ce6b24 (context by lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba)

```text
1ste kwartaal 2023
B: 4de kan verder toegepast worden.
ranginname historische TBE bijkomende juridische entiteit (splitsing) 1
WG
2022-1
2022-2
2022-3
2022-4
2023-1
A
2
2
2
3
2
B
1
4
2
4
```

### programme-act-i-2002-12-24 p-25dbef82668e7852605714f1 (cited by lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba)

```text
Art. 343.<W 2003-12-22/42, art. 49, 006 ; Inwerkingtreding : 01-01-2004> § 1. [4 Voor de toepassing van deze onderafdeling wordt verstaan onder:
1° "datum van indiensttreding": de dag waarop de contractuele arbeidsrelatie aanvangt;
2° "nieuwe werkgever van een eerste werknemer": een werkgever die nooit onderworpen is geweest aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, voor de tewerkstelling van werknemers andere dan leerlingen, dienstboden, deeltijds leerplichtigen, gelegenheidswerknemers en flexi-jobwerknemers of die, sedert ten minste twaalf opeenvolgende maanden die de datum van indiensttreding voorafgaan, hieraan niet meer onderworpen was en die, op de datum van indiensttreding van de eerste werknemer, geen deel uitmaakt van een simultane technische bedrijfseenheid waar al een werknemer in dienst is; is evenwel geen nieuwe werkgever van een eerste werknemer, de werkgever die deel uitmaakt van een historische technische bedrijfseenheid, en bij wie op de datum van indiensttreding van de eerste werknemer, tevens één of meer werknemers die vervanger zijn in de zin van artikel 344, in dienst treden;
3° "nieuwe werkgever van een n-de werknemer": een werkgever die sedert ten minste twaalf opeenvolgende maanden die de datum van indiensttreding van een n-de werknemer voorafgaan, niet onderworpen is geweest aan de voornoemde wet van 27 juni 1969 voor een gelijktijdige tewerkstelling van meer dan n-1 werknemers, andere dan leerlingen, dienstboden, deeltijds leerplichtigen, gelegenheidswerknemers en flexi-jobwerknemers, en die op de datum van indiensttreding van een n-de werknemer geen deel uitmaakt van een simultane technische bedrijfseenheid waar al n werknemers in dienst zijn;
De Koning verduidelijkt, bij een besluit vastgesteld na overleg in de Ministerraad, hoe de telling van de n-de werknemer bedoeld in het eerste lid, 3°, dient te gebeuren in geval de werkgever deel uitmaakt van een technische bedrijfseenheid;
4° "technische bedrijfseenheid": de eenheid bestaande uit meerdere juridische entiteiten, met een aantoonbare sociale band door middel van minstens één gemeenschappelijk betrokken persoon, ongeacht zijn functie binnen die entiteiten, en met een gemeenschappelijkheid die zich uit in een simultane of historische socio-economische verwevenheid, respectievelijk simultane of historische technische bedrijfseenheid genoemd;
Voor het bepalen van de sociale band bedoeld in het eerste lid, 4°, worden de werknemers, overgenomen in toepassing van hoofdstuk III van CAO 32bis, niet in aanmerking genomen;
5° "simultane technische bedrijfseenheid": twee of meer ondernemingen die op de datum van indiensttreding van de nieuwe werknemer voor wie de werkgever de doelgroepvermindering, bedoeld in deze onderafdeling, wenst toe te passen, in de tijd naast elkaar actief zijn en een sociale band en een socio-economische verwevenheid met elkaar hebben;
6° "historische technische bedrijfseenheid": twee of meer ondernemingen die op de datum van indiensttreding van de nieuwe werknemer voor wie de werkgever de doelgroepvermindering, bedoeld in deze onderafdeling, wenst toe te passen, een sociale band en een voorafgaandelijke socio-economische verwevenheid met elkaar hebben. De verwevenheid van de verschillende entiteiten is beperkt tot een periode van 12 maanden.]4
§ 2. [4 ...]4
§ 3. [4 ...]4
[1 § 3/1. [4 ...]4
§ 3/2. [4 ...]4]1
[3 § 3/3. [4 ...]4]3
§ 4. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, wat wordt verstaan onder leerlingen, dienstboden [4 , deeltijds leerplichtigen, gelegenheidswerknemers en flexi-jobwerknemers]4.
----------
(1)<W 2013-12-26/09, art. 19, 052; Inwerkingtreding : 01-01-2014>
(2)<W 2015-07-20/13, art. 18, 062; Inwerkingtreding : 01-09-2015>
(3)<W 2015-12-26/04, art. 15, 065; Inwerkingtreding : 01-01-2016>
(4)<W 2021-12-27/01, art. 126, 098; Inwerkingtreding : 01-01-2022>
```

### programme-act-i-2002-12-24 p-e1090602b2acc0bab4a9c0da (cited by lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba)

```text
Art. 344.[1 De in artikel 343 bedoelde werkgever kan het voordeel van deze onderafdeling niet genieten wanneer de nieuw in dienst genomen werknemer een werknemer vervangt die in de loop van de twaalfmaanden voorafgaand aan de datum van indiensttreding bij dezelfde technische bedrijfseenheid in dienst was.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, wat onder vervanger wordt verstaan.]1
----------
(1)<W 2021-12-27/01, art. 127, 098; Inwerkingtreding : 01-01-2022>
```

### programme-act-i-2002-12-24 p-d9d4d5e309033fcbb07a16ee (context by lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba)

```text
Art. 345. (§ 1.) Wanneer de nieuwe werkgever voor de aanwerving van een eerste werknemer van het voordeel geniet zoals bedoeld in artikel 342, dan worden de bijdragen voor de administratiekosten die hij, voor de betrokken werknemer, verschuldigd is aan een erkend sociaal secretariaat voor werkgevers, ten laste genomen door de Rijksdienst voor Sociale Zekerheid volgens de nadere regels en ten belope van de bedragen die zijn bepaald bij koninklijk besluit zolang hij van de voordelen geniet zoals bedoeld in artikel 342. <W 2007-04-27/35, art. 42, 026; Inwerkingtreding : 01-04-2007>
(§ 2. Bij een besluit vastgesteld na overleg in de Ministerraad, kan de Koning, voor de werkgevers van de sectoren die gelegenheidswerknemers tewerkstellen in de zin van de uitvoeringsbesluiten van de wet tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die onderworpen zijn aan het geheel der regelingen als bedoeld in artikel 21, § 1, van de wet van 29 juni 1981 en voor de categorieën van werknemers tewerkgesteld door deze werkgevers die Hij bepaalt, bepalen dat de bijdragen voor de administratiekosten die de werkgever verschuldigd is aan een erkend sociaal secretariaat van werkgevers voor de bedoelde werknemers ten laste worden genomen door de Rijksdienst voor sociale zekerheid volgens de modaliteiten en ten belope van de bedragen die Hij bepaalt. Hij bepaalt eveneens de periode tijdens welke dit voordeel wordt toegekend.) <W 2007-04-27/35, art. 42, 026; Inwerkingtreding : 01-04-2007>
Onderafdeling 5. - Jonge werknemers.
```

### contribution-reductions-royal-decree-2003-05-16 p-311519a2e3962efb0d54aa22 (context by lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba)

```text
Art. 15. De toepassing van de doelgroepvermindering voor eerste aanwervingen is beperkt tot de werkgevers van de privé-sector bedoeld in artikel 335 van de wet van 24 december 2002.
```

### programme-act-i-2002-12-24 p-dadb3e8409468677178e2c0b (context by lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba)

```text
Art. 342.Voor zover ze kunnen beschouwd worden als nieuwe werkgevers, kunnen de werkgevers bedoeld in artikel 335 aanspraak maken op een doelgroepvermindering tijdens een aantal kwartalen, die gespreid zijn over een periode van een aantal kwartalen, voor eerste aanwervingen van werknemers, en met name voor maximaal [3 vijf]3 werknemers.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de periode waarin de vermindering wordt toegekend en de periode waarin de vermindering moet worden uitgeput.
----------
(1)<W 2015-12-26/04, art. 14, 065; Inwerkingtreding : 01-01-2016>
(2)<W 2023-10-16/03, art. 9, 106; Inwerkingtreding : 01-01-2024>
(3)<W 2026-05-30/01, art. 104, 123; Inwerkingtreding : 01-07-2026>
```

### rsz-withholding-faq-invoice p-7e97c5d518e9031e741e504a (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
FAQ – Consultatie, voorbereiding en betaling van de inhouding op factuur
De basisbegrippen
Statuut: weergave van de beslissingen inzake de inhouding op factuur voor sociale en fiscale schulden van een onderneming die onder het toepassingsgebied valt.
Er zijn drie mogelijkheden: in orde (groen) / niet in orde (rood) / niet in het toepassingsgebied (grijs).
Maandelijkse publicatie: de statuten van ondernemingen worden maandelijks bijgewerkt. Dit gebeurt op elke vrijdag na de laatste donderdag van de maand.
Fiscale schuld: schuldentoestand van een onderneming bij de FOD Financiën.
Sociale schuld: schuldentoestand van een onderneming bij RSZ, PDOK/FBZB, of RSVZ. Het RSVZ verzamelt de verschillende schulden die bij de Sociale Verzekeringsfondsen voor zelfstandigen worden geregistreerd.
Neutralisatie: de inhouding op factuur van 15% omwille van het RSVZ-luik wordt niet weergegeven wanneer een algemene bovengrens van 50% inhouding op factuur voor zowel het fiscale als het sociale luik is bereikt.
Onderneming waarvoor er geen inhoudingsplicht geldt: een onderneming waarbij zowel het fiscale als het sociale luik in orde zijn voor alle instanties die betrokken zijn bij het stelsel van de inhouding op factuur (met name FOD Financiën, RSZ, PDOK/FBZB, en RSVZ).
Acroniemen:
FOD Financiën: Federale Overheidsdienst Financiën
RSZ: Rijksdienst voor Sociale Zekerheid
RSVZ: Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen
PDOK: Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidstelsels
FBZB: Fonds voor Bestaanszekerheid van de Bewaking
Wat houdt de inhoudingsplicht op factuur voor sociale en fiscale schulden in en voor wie geldt deze?
Opdrachtgevers, aannemers en onderaannemers die bepaalde geviseerde activiteiten uitvoeren (of laten uitvoeren), moeten nagaan of hun aannemers of onderaannemers sociale schulden (bij de RSZ, het PDOK/FBZB of het RSVZ) of fiscale schulden (bij de FOD Financiën) hebben. Als dat het geval is, moeten zij een bepaald percentage van hun facturen inhouden en storten op de daarvoor bedoelde rekening ‘Retenue Sociale Inhoudingen’ (in geval van sociale schulden) of op de daarvoor bedoelde rekening van de FOD Financiën (in geval van fiscale schulden).
Opmerking: opdrachtgevers die als natuurlijke persoon uitsluitend voor privédoeleinden werken laat uitvoeren, vallen niet onder deze verplichting.
Welke sectoren vallen onder de verplichting tot inhouding op factuur?
De verplichting tot inhouding op factuur geldt voor ondernemingen die onder het begrip ‘sociale schuld’ of ‘fiscale schuld’ vallen. Dit zijn ondernemingen die werkzaamheden verrichten in de sectoren bouw, bewaking, of verwerking van vlees.
```

### rsz-withholding-faq-invoice p-39724ffff6e0abd8e3c59e11 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Wat het begrip ‘sociale schuld’ in het sociale statuut der zelfstandigen betreft, geldt de verplichting alleen voor werken in onroerende staat (Wet van 22/12/2023, wijziging Koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen).
Wat zijn de risico’s bij het niet toepassen van de inhouding op factuur voor sociale/fiscale schulden?
Opdrachtgevers, aannemers en onderaannemers riskeren:
een administratieve boete;
hoofdelijk aansprakelijk te worden gesteld voor het betalen van de fiscale en sociale schulden van hun medecontractant.
Hoe en wanneer moet het sociale en fiscale statuut van ondernemingen worden geconsulteerd?
De consultatie kan individueel worden uitgevoerd op checkinhoudingsplicht.be Nieuw venster, of via de webservice BillRetainment voor een groot aantal ondernemingen of op een geautomatiseerde manier, aan de hand van het identificatienummer van de onderneming (KBO-nummer, intracommunautair btw-nummer, of andere buitenlandse identificatiegegevens).
De consultatie moet zowel bij het aangaan van een contract als vóór elke betaling van een factuur worden uitgevoerd.
Wat betekenen de verschillende antwoorden die ik krijg wanneer ik de webapplicatie checkinhoudingsplicht.be of de webservice Billretainment consulteer?
Groen scherm/noObligation: de onderneming is in orde, dus er moet geen inhouding op de factuur worden toegepast.
Rood scherm/Obligation: de situatie van de onderneming is niet in orde, dus de inhouding op de factuur moet worden toegepast volgens het weergegeven percentage.
Grijs scherm/NotInDomain: de informatie wordt gevraagd voor een onderneming die niet onder het toepassingsgebied valt; er moet dus geen inhouding op de factuur worden toegepast.
Technische foutmelding: er is een probleem opgetreden bij het analyseren van de gegevens. Probeer het later opnieuw.
Welk percentage moet worden toegepast voor inhoudingen op facturen?
Het mechanisme van inhouding op factuur bestaat uit twee afzonderlijke luiken:
Het fiscale luik vermeldt het statuut inzake inhouding voor fiscale schulden. Hier wordt een inhouding van 15% toegepast.
Het sociale luik vermeldt het statuut inzake inhouding voor sociale schulden. Hier zijn meerdere toe te passen percentages mogelijk:
35%: statuut RSZ (en/of PDOK/FZBZ)
15%: statuut RSVZ
50%: som van bovengenoemde statuten
```

### rsz-withholding-faq-invoice p-3facccfc250e8073957717a1 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Een inhouding mag de drempelwaarde van 50% niet overschrijden. Het systeem houdt hier, aan de hand van een algoritme, rekening mee bij het weergeven van het statuut door de situatie bij het RSVZ (15%) te neutraliseren wanneer het drempelbedrag wordt overschreden.
De geneutraliseerde schuld blijft verschuldigd, maar wordt tijdelijk niet weergegeven.
Deze geneutraliseerde inhouding (15%) zal echter opnieuw zichtbaar zijn van zodra de gepubliceerde situatie dit toelaat, zonder de drempel van 50% te overschrijden.
Ik wil consultaties uitvoeren voor een groot aantal ondernemingen of ik wil het automatiseren. Hoe ga ik te werk?
Wilt u graag de statuten van een groot aantal ondernemingen nagaan of wilt u deze informatie in uw facturatiesysteem integreren, dan kunt u een aanvraag indienen om toegang te krijgen tot de webservice BillRetainment door een e-mail te sturen naar billretainment30bis@rsz.fgov.be.
Raadpleeg alle informatie over deze toegang op onze website: https://www.socialsecurity.be/site_nl/employer/applics/30bis/introduction/webservice.htm.
Opgelet: de consultatie van deze gegevens is beperkt tot de wettelijke bepalingen en elk gebruik voor financiële doeleinden, prospectie, of exploitatie is uitgesloten.
Wanneer wordt de databank van checkinhoudingsplicht.be bijgewerkt en tot wanneer is deze geldig?
De databank wordt maandelijks bijgewerkt op elke vrijdag die volgt op de laatste donderdag van de maand.
Geldigheidsdatum van de maandelijkse bijwerking:
Een groen statuut (in orde) blijft geldig tot de volgende bijwerking.
Een rood statuut (inhoudingsplicht) kan op elk moment veranderen (naar groen).
Een grijs statuut (niet binnen het toepassingsgebied) blijft geldig tot de volgende bijwerking.
Moet ik een kopie / screenshot bewaren van mijn consultatie?
Neen.
Voor het sociale luik: De databank heeft bewijskracht. U kunt ook de consultatiereferentie gebruiken.
Voor het fiscale luik: U moet een attest aanvragen bij de FOD Financiën. Gelieve de stappen te volgen die bij het fiscale luik worden vermeld.
Hoe bereid ik de betaling van de inhouding op factuur voor?
Voor het sociale luik:
U kunt de betaling van de inhouding voorbereiden via de webapplicatie checkinhoudingsplicht.be Nieuw venster of via de webservice ‘BillRetainment’.
```

### rsz-withholding-overview p-6f0d61f2a8e00db11d22a19e (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Consulteren van de statuten inzake inhoudingsplicht op factuur voor sociale en/of fiscale schulden
```

### rsz-withholding-overview p-bd351af719a370b01b85c3c9 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Via de onlinedienst ‘checkinhoudingsplicht’
De onlinedienst CheckInhoudingsplicht Nieuw venster toont u in een oogopslag of een Belgische of buitenlandse aannemer sociale en/of fiscale schulden heeft.
Voer het ondernemingsnummer van de aannemer of het identificatienummer van de buitenlandse onderneming in op www.checkinhoudingsplicht.be Nieuw venster en volg de aangegeven stappen.
Het systeem die de beslissingen inzake inhouding op factuur verifieert, geeft het resultaat weer voor zowel het sociale als het fiscale luik. Is er een verplichting tot inhouding op factuur dan wordt er, afhankelijk van de aard van de schuld, ook een percentage weergegeven.
Aard van de schuld Organisatie Percentage van de inhouding Opmerking
Fiscaal luik FOD Financiën 15% Het bedrag van de inhouding op een factuur (excl. btw) is beperkt tot maximaal 50% voor beide luiken.
Sociaal luik RSZ en/of Fonds (PDOK/FBZB) 35%
RSVZ 15%
Via de onlinedienst checkinhoudingsplicht kunt u de betalingen van inhoudingen op factuur voor het sociale luik voorbereiden.
```

### rsz-withholding-overview p-86c00c41618dffb79526fc1d (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Via de webservice BillRetainment
U kunt gebruikmaken van de beveiligde webservice BillRetainment, waarmee u voor een lijst van ondernemingen kunt controleren of de inhoudingsplicht voor sociale en fiscale schulden van toepassing is.
Met deze webservice kunt u bovendien voor een lijst van ondernemingen de betalingen voor het sociale luik voorbereiden wanneer een inhouding op factuur moet worden toegepast. Voor meer informatie inzake de procedure om toegang te krijgen tot BillRetainment, kunt u contact met ons opnemen via het e-mailadres billretainment30bis@rsz.fgov.be of deze pagina over de webservice raadplegen.
Opgelet, via de webservice kunnen geen betalingen worden voorbereid voor het fiscale luik. Meer informatie over de betalingsprocedure voor fiscale schulden kan u terugvinden op de website van FOD Financiën.
```

### rsz-withholding-overview p-66f6339d9ef92c4c4a52dab9 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Sociaal luik
Wanneer u de onlinedienst CheckInhoudingsplicht Nieuw venster of de webservice Billretainment consulteert ter verificatie van de verplichting tot inhouding op factuur, kan u de betaling van de inhouding voor sociale schulden voorbereiden. Nadat u alle stappen heeft doorlopen, krijgt u een gestructureerde mededeling.
Vermeld deze gestructureerde mededeling bij de betaling van de inhouding, zodat de betaling automatisch verwerkt kan worden en de situatie van de betrokken onderneming sneller bijgewerkt kan worden.
De inhouding op factuur voor het sociale luik moet onmiddellijk gestort worden op de rekening ‘Retenue Sociale Inhoudingen’: BE76 6790 0001 9295; BIC: GEBABEBB.
De onderneming waarop de inhouding op factuur van toepassing is, ontvangt via e-Box Enterprise of per post een melding van uw inhouding op factuur.
```

### rsz-withholding-overview p-b2539731b4a7b85ab392e8a0 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Fiscaal luik
Wanneer de inhoudingsplicht op factuur voor fiscale schulden wordt weergegeven, moet een inhouding van 15% worden toegepast op de factuur van de onderneming (excl. btw) en rechtstreeks worden overgemaakt aan de FOD Financiën, Algemene Administratie van de Inning en Invordering, Inningscentrum (IBAN : BE63 6792 0036 4008 - BIC : GEBABEBB).
Meer informatie over de procedure inzake het toepassen van de inhoudingsplicht in het geval van fiscale schulden kan u terugvinden op de website van de FOD Financiën Nieuw venster. Gebruik de mededeling vermeld in het attest dat door de FOD Financiën wordt afgeleverd.
```

### rsz-withholding-overview p-41e4c0f75b643f196b2721e6 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Vrijstelling van inhouding op factuur
Een onderneming met sociale of fiscale schulden kan worden vrijgesteld van de verplichting tot inhouding op factuur voor sociale of fiscale schulden wanneer die
uitstel van betaling heeft gekregen zonder gerechtelijke procedure, of
de opgelegde termijnen strikt naleeft bij een in kracht van gewijsde gegane rechterlijke beslissing.
```

### rsz-withholding-contractors-clients-notice p-de56f64b3b46d3c02beff2d6 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
• De vennootschap is de forfaitaire jaarlijkse bijdrage en de bijkomende kosten nog verschuldigd.
Er is vrijstelling van inhouding op factuur (of er wordt van uitgegaan dat er geen ‘sociale schulden’ zijn)
indien voor de sociale schulden, zoals deze hierboven gedefinieerd zijn, de onderneming een
afbetalingsplan verkregen heeft zonder gerechtelijke procedure of bij gerechtelijke beslissing die in kracht
van gewijsde is getreden en zij de opgelegde termijnen strikt naleeft.
c. Fiscale schulden
Op fiscaal vlak is de inhouding van 15%, zoals voorzien in artikel 400, 1°b van het Wetboek van de
Inkomstenbelastingen 1992, van toepassing.
4. Praktische bepalingen
a. Consultatie
Via de website ‘Checkinhoudingsplicht’ kunt u in een oogopslag nagaan of een Belgische of
buitenlandse onderneming fiscale of sociale schulden heeft.
Voer het ondernemingsnummer van de aannemer of het identificatienummer van de buitenlandse
onderneming in op www.checkinhoudingsplicht.be en volg de aangegeven stappen.
Het systeem die de beslissingen inzake inhouding op factuur verifieert, geeft het resultaat weer voor
zowel het sociale als het fiscale luik. Is er een verplichting tot inhouding op factuur dan wordt er,
afhankelijk van de aard van de schuld, ook een percentage weergegeven.
Percentage van de
Aard van de schuld Organisatie Opmerking
inhouding
```

### rsz-withholding-contractors-clients-notice p-842ff44eb86faa0df38fb5f9 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Fiscaal luik FOD Financiën 15% Het bedrag van de
inhouding op een factuur
RSZ en/of Fonds
35% (excl. btw) is beperkt tot
Sociaal luik (PDOK/FBZB)
maximaal 50% voor beide
RSVZ 15% luiken.
U kunt deze gegevens ook op een grotere schaal, voor een lijst van ondernemingen, raadplegen via
de webservice BillRetainment.
De controle van de sociale en fiscale situatie van een onderneming voor geviseerde activiteiten moet
worden uitgevoerd op het moment van de ondertekening van het contract en bij elke betaling van
een factuur.
b. Mogelijke resultaten bij het raadplegen van sociale en fiscale schulden
• Groen scherm/noObligation: de situatie is in orde, dus er moet geen inhouding op de factuur
worden toegepast;
• Rood scherm/Obligation: de situatie is niet in orde, dus de inhouding op de factuur moet worden
toegepast volgens het weergegeven percentage;
• Grijs scherm/NotInDomain: de informatie wordt opgevraagd voor een onderneming die niet onder
het toepassingsgebied valt, er moet dus geen inhouding op de factuur worden toegepast;
• Technische foutmelding: er is een probleem opgetreden bij het analyseren van de gegevens,
```

### rsz-withholding-contractors-clients-notice p-3b47ea8befe15ace3cfdb5c0 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
probeer het later opnieuw.
6 De administratieve boetes voor laattijdige en valse aansluiting en de eventueel gemaakte kosten zullen in een latere fase worden behandeld.
5
c. Voorbereiding van de inhouding en betaling
Voor het sociale luik:
Wanneer u de webapplicatie CheckInhoudingsplicht of de webservice BillRetainment consulteert ter
verificatie van de verplichting tot inhouding op factuur, kan u de betaling van de inhouding voor sociale
schulden voorbereiden. Nadat u alle stappen heeft doorlopen, krijgt u een gestructureerde
mededeling. Vermeld deze gestructureerde mededeling bij de betaling van de inhouding, zodat de
betaling automatisch verwerkt kan worden en de situatie van de betrokken onderneming sneller
bijgewerkt kan worden.
De inhouding op factuur voor het sociale luik moet onmiddellijk, op hetzelfde moment als de betaling
van de factuur, gestort worden op de daarvoor bedoelde rekening ‘Inhoudingen’: BE76 6790 0001 9295;
BIC: GEBABEBB. De onderneming waarop de inhouding op factuur van toepassing is, ontvangt via e-
Box Enterprise of per post een melding van uw inhouding op factuur.
Voor het fiscale luik:
Wanneer de inhoudingsplicht op factuur voor fiscale schulden wordt weergegeven, moet een
inhouding van 15% worden toegepast op de factuur van de onderneming (excl. btw) en rechtstreeks
worden overgemaakt aan de FOD Financiën, Algemene Administratie van de Inning en Invordering,
Inningscentrum (IBAN : BE63 6792 0036 4008 - BIC : GEBABEBB).
```

### rsz-withholding-billretainment-test-scenarios-v2-1 p-27d3370f8a41abf19cc4e381 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
eventueel toe te passen inhoudingspercentage wanneer er een inhoudingsplicht geldt.
De methode paymentPreparations kan enkel gebruikt worden wanneer er een sociale inhoudingsplicht
bestaat, om een gestructureerde mededeling aan te maken.
De input- en outputwaarden worden uitgebreider beschreven in de OpenAPI die beschikbaar is op de
website van de RSZ:
https://www.socialsecurity.be/site_nl/employer/applics/30bis/introduction/webservice.htm
Aandachtspunten
De testgevallen zijn gebaseerd op statische data. Dit betekent dat de geldigheidsdatum
(nonRetainmentExpirationDate) in de datasets niet overeenkomt met de situatie in productie.
Wanneer er geen inhoudingsplicht van toepassing is, wordt in het consultatieresultaat de
geldigheidsdatum weergegeven als de datum van consultatie. In de praktijk is deze datum normaal
gesproken geldig tot de laatste donderdag van de maand.
Door het gebruik van statische gegevens zal de geldigheidsdatum in de testresultaten niet in de toekomst
liggen, waardoor de uitkomst in jullie resultaten kan afwijken van de weergegeven voorbeelden.
3
Testscenario’s
retainmentObligations/search methode
Overzicht testcases:
Sleutel RSZ RSVZ Fod Financiën Percentage Fiscal validity Percentage Social validity
fiscal decision : social decision :
```

### rsz-withholding-billretainment-test-scenarios-v2-1 p-6fed2588a6f6b5177ef4b467 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
"nonRetainment "nonRetainment
ExpirationDate" ExpirationDate"
(provided or not (provided or
) not)
1 663024001 obligation obligation obligation 15  35 
2 431480942 obligation obligation noObligation 0  50 
3 416708832 obligation obligation notInDomain 0  50 
4 458902248 obligation noObligation obligation 15  35 
5 465225262 obligation noObligation noObligation 0  35 
6 466586727 obligation noObligation notInDomain 0  35 
7 453804996 obligation notInDomain obligation 15  35 
8 441684649 obligation notInDomain noObligation 0  35 
9 464371167 obligation notInDomain notInDomain 0  35 
4
Sleutel RSZ RSVZ Fod Financiën Percentage Fiscal validity Percentage Social validity
fiscal decision : social decision :
"nonRetainment "nonRetainment
ExpirationDate" ExpirationDate"
(provided or not (provided or
) not)
```

### rsz-withholding-billretainment-test-scenarios-v2-1 p-d8a6a5ee0f7fb3907eebd075 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
10 415573734 noObligation obligation obligation 15  15 
11 450882526 noObligation obligation noObligation 0  15 
12 543494958 noObligation obligation notInDomain 0  15 
13 817420186 noObligation noObligation obligation 15  0 
14 441225581 noObligation noObligation noObligation 0  0 
15 447997369 noObligation noObligation notInDomain 0  0 
16 455005917 noObligation notInDomain obligation 15  0 
17 606820914 noObligation notInDomain noObligation 0  0 
18 724352844 noObligation notInDomain notInDomain 0  0 
19 783736541 notInDomain obligation obligation 15  15 
20 1024699189 notInDomain obligation noObligation 0  15 
21 476980573 notInDomain obligation notInDomain 0  15 
22 834073306 notInDomain noObligation obligation 15  0 
5
Sleutel RSZ RSVZ Fod Financiën Percentage Fiscal validity Percentage Social validity
fiscal decision : social decision :
"nonRetainment "nonRetainment
ExpirationDate" ExpirationDate"
(provided or not (provided or
) not)
```

### rsz-withholding-billretainment-test-scenarios-v2-1 p-8af355c9f039f379825978e6 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
23 745725805 notInDomain noObligation noObligation 0  0 
24 404429919 notInDomain noObligation notInDomain 0  0 
25 730815321 notInDomain notInDomain obligation 15  0 
26 404399730 notInDomain notInDomain noObligation 0  0 
27 402352634 notInDomain notInDomain notInDomain 0  0 
28 RO34040794 obligation obligation obligation 15  35 
29 NL815224953B01 noObligation obligation noObligation 0  15 
30 LU32337538 noObligation noObligation noObligation 0  0 
6
Voorbeelden in- en output
Nr Input Output
1
7
Nr Input Output
14
8
Nr Input Output
29
9
PaymentPreparations methode
```

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° [4 ...]4
§ 2. [4 ...]4
§ 3. De opdrachtgever die voor de in § 1 vermelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1 vermelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer [8 of de opdrachtgever]8 zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer [8 of de opdrachtgever]8 die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]11 De Koning stelt hiervan een lijst op. [9 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]9
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
[10 ...]10
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [12 in artikel 54, § 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]12 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
[11 § 3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comité voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969 in uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der werknemers.
```

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef; excerpt; retrieve the complete passage with source.passages)

```text
[... 651 characters before]
gezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11
[5 [11 § 3/2.]11 Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 3 eerste en tweede lid, niet of niet volledig werd verricht, zullen [8 de opdrachtgever,]8 de aannemer bedoeld in § 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
§ 4. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de §§ 3 en 4, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en modaliteiten inzake toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan voormelde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid, van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de modaliteiten van terugbetaling of aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 5. [9 De]9 opdrachtgever die de in § 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef)

```text
[9 De]9 aannemer die de in § 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [14 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]14 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [14 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.]14;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
§ 9. [7 De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
```

### recovery-code-art-55 p-09cd636441a49a7fcd17daae (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672, lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
Art. 55 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### recovery-code-art-55 p-0092b24d6492a5a0f04cfbbd (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672, lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
§ 1. De opdrachtgever die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### recovery-code-art-55 p-0efd8e5d3aecc5d521db4e14 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672, lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
§ 2. De aannemer die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### recovery-code-art-55 p-ca666b97bb201a4a20e8cb9b (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672, lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
§ 3. De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
```

### recovery-code-art-55 p-bb3b7b39b51fa15c5cb201df (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672, lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
§ 4. Wanneer de in de paragrafen 1 en 2 bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, wordt de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in paragrafen 1 en 2 bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, worden bij de toepassing van de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
```

### recovery-code-art-53 p-d6e0acba46cb3ad2b05c47d9 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
17) teelt van andere meerjarige gewassen;
18) boomkwekerijen, met uitzondering van bosboomkwekerijen;
19) overige plantenvermeerdering;
20) ondersteunende activiteiten in verband met de teelt van gewassen;
21) voorbereiden van landbouwvelden;
22) opzetten van een teelt;
23) besproeien van gewassen ook vanuit de lucht;
24) snoeien van fruitbomen en van wijnstokken;
25) overplanten van rijst en uitdunnen van bieten;
26) verhuur van landbouwmachines en -werktuigen met bedieningspersoneel;
27) ongediertebestrijding (ook konijnen) met betrekking tot de landbouw;
28) exploitatie van irrigatiesystemen voor de landbouw;
29) bosbouw en andere bosbouwactiviteiten;
30) exploitatie van bossen;
31) verzamelen van in het wild groeiende producten met uitzondering van hout;
32) ondersteunende diensten in verband met de bosbouw;
33) landschapsverzorging.
b) de door de Koning bepaalde activiteiten of werkzaamheden;
2° ‘opdrachtgever’: eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° ‘aannemer’:
```

### recovery-code-art-53 p-8bce7cf4f3abf43d13f95723 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
a) eenieder die zich er toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
b) iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
c) wanneer de Koning gebruik heeft gemaakt van de delegatie die hem is gegeven in het derde lid, de aannemer die gelijkgesteld wordt met de opdrachtgever.
4° ‘onderaannemer’: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° ‘fiscale en niet-fiscale schulden’:
a) de sommen verschuldigd uit hoofde van fiscale en niet-fiscale schuldvorderingen, met inbegrip van de niet-betaalde bedragen in het kader van de hoofdelijke aansprakelijkheid bedoeld in artikel 54;
b) de sommen verschuldigd uit hoofde van buitenlandse fiscale schuldvorderingen waarvoor invorderingsbijstand is gevraagd in het kader van internationale en communautaire rechtsinstrumenten.
De sommen waarvoor een correct nageleefd afbetalingsplan bestaat en de schulden in de opschorting tijdens de periode van opschorting die wordt bedoeld in het Wetboek van economisch recht, boek XX, titel V, met betrekking tot de gerechtelijke reorganisatie, worden niet beschouwd als schulden in de zin van de artikelen 54 tot 59.
De Koning kan, voor de in het eerste lid, 1°, b, bedoelde activiteiten of werkzaamheden, na het eenparig advies van de bevoegde paritaire comités of subcomités, de aannemer gelijkstellen met de opdrachtgever. In dat geval neemt de aannemer alle rechten en verplichtingen van de opdrachtgever bedoeld in de artikelen 54 tot 59 over.
```

### social-security-act-1969 p-f4131786eca0c3495969a230 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Art. 11. De Rijksdienst voor maatschappelijke zekerheid kan dadingen en compromissen sluiten.
```

### social-security-act-1969 p-62f5b1b07e136da829f175aa (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Art. 12.[1 § 1. Aan al wie het bij brief vraagt en een wettig belang doet gelden, deelt de Rijksdienst voor Sociale Zekerheid binnen de maand het bedrag mede van zijn schuldvordering ten laste van een met name aangeduide werkgever. De Koning bepaalt wat wordt begrepen onder sociale schulden in functie van de wettelijke basis die wordt ingeroepen om dergelijke mededeling te bekomen of in functie van het rechtmatig belang.
§ 2. Voor de gevallen waarin een opdrachtgever of een aannemer in aanmerking komt om hoofdelijk aansprakelijk te worden gesteld op basis van een bepaling van deze wet of haar uitvoeringsbesluiten, stelt de voornoemde Rijksdienst gegevensbanken ter beschikking van de opdrachtgever of de aannemer, die hem toelaat om na te gaan of hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen. Voor elk type van hoofdelijke aansprakelijkheid kan de Koning een bedrag bepalen vanaf hetwelk de factuur die hem wordt overgelegd, moet vergezeld zijn van een attest dat het bedrag vaststelt van zijn schuld zoals door de Koning bepaald teneinde de toepasselijke inhouding te beperken tot dit bedrag. Het attest houdt rekening met de schuld op de dag waarop het is aangemaakt. De Koning bepaalt de geldigheidsduur van het attest.
§ 3. Voor de toepassing van paragraaf 2 verstaat men onder sociale schulden, het geheel van de sommen die verschuldigd zijn door een werkgever aan de Rijksdienst voor Sociale Zekerheid. De Koning stelt hiervan de lijst op. Deze lijst kan verschillen naargelang de specifieke kenmerken die op elk type hoofdelijke aansprakelijkheid van toepassing zijn of in functie van het type van de mededeling.
Naast de gevallen bepaald door de Koning, rekening houdend met de specifieke wettelijke basissen of het specifieke rechtmatig belang, worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan.
De gegevensbanken hebben bewijskracht voor de toepassing van die wetten waarvan de Koning een lijst opstelt. In specifieke gevallen kunnen ze doorverwijzen naar de voornoemde Rijksdienst die een papieren attest aflevert.]1
----------
(1)<W 2012-03-29/08, art. 59, 044; Inwerkingtreding : 01-07-2012>
(2)<W 2016-12-01/22, art. 2, 065; Inwerkingtreding : 01-01-2017>
```

### social-security-act-1969 p-c17d9b1881032ca4403351b9 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Art. 12 TOEKOMSTIG RECHT.
[1 § 1. Aan al wie het bij brief vraagt en een wettig belang doet gelden, deelt de Rijksdienst voor Sociale Zekerheid binnen de maand het bedrag mede van zijn schuldvordering ten laste van een met name aangeduide werkgever. De Koning bepaalt wat wordt begrepen onder sociale schulden in functie van de wettelijke basis die wordt ingeroepen om dergelijke mededeling te bekomen of in functie van het rechtmatig belang.
§ 2. Voor de gevallen waarin een opdrachtgever of een aannemer in aanmerking komt om hoofdelijk aansprakelijk te worden gesteld op basis van een bepaling van deze wet of haar uitvoeringsbesluiten, stelt de voornoemde Rijksdienst gegevensbanken [3 , waarvan hij de verwerkingsverantwoordelijke is,]3 ter beschikking van de opdrachtgever of de aannemer, die hem toelaat om na te gaan of hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen. Voor elk type van hoofdelijke aansprakelijkheid kan de Koning een bedrag bepalen vanaf hetwelk de factuur die hem wordt overgelegd, moet vergezeld zijn van een attest dat het bedrag vaststelt van zijn schuld zoals door de Koning bepaald teneinde de toepasselijke inhouding te beperken tot dit bedrag. Het attest houdt rekening met de schuld op de dag waarop het is aangemaakt. De Koning bepaalt de geldigheidsduur van het attest.
§ 3. Voor de toepassing van paragraaf 2 verstaat men onder sociale schulden, het geheel van de sommen die verschuldigd zijn door een werkgever aan de Rijksdienst voor Sociale Zekerheid. De Koning stelt hiervan de lijst op. Deze lijst kan verschillen naargelang de specifieke kenmerken die op elk type hoofdelijke aansprakelijkheid van toepassing zijn of in functie van het type van de mededeling.
Naast de gevallen bepaald door de Koning, rekening houdend met de specifieke wettelijke basissen of het specifieke rechtmatig belang, worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan.
De gegevensbanken hebben bewijskracht voor de toepassing van die wetten waarvan de Koning een lijst opstelt. In specifieke gevallen kunnen ze doorverwijzen naar de voornoemde Rijksdienst die een papieren attest aflevert.]1
[3 § 4. De gegevensbanken bedoeld in paragraaf 2 kunnen enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die hoofdelijk aansprakelijk kunnen worden gesteld in de zin van de bepalingen van deze wet. Deze raadpleging heeft tot doel de voormelde natuurlijke of rechtspersonen op de hoogte te brengen, enerzijds, van het feit dat de onderneming vermeld in de gegevensbank, waarmee zij een aannemingsovereenkomst hebben afgesloten of overwegen af te sluiten met het oog op het uitvoeren van werkzaamheden, niet voldoet aan de in België toepasselijke voorwaarden inzake betaling van sociale zekerheidsbijdragen, en anderzijds van het risico voor diezelfde rechtspersonen of natuurlijke personen om als gevolg van die vermelding hoofdelijk aansprakelijk te worden gesteld in de zin van de bepalingen van deze wet.
De Koning kan specifieke voorwaarden voorzien voor het raadplegen van deze gegevensbanken.
Elke onderneming die de gegevensbanken raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de gegevensbanken raadpleegt. Zij moet deze raadpleging, die een andere onderneming betreft, kunnen verantwoorden met inachtneming van de wetgeving inzake gegevensbescherming en voor de in eerste lid genoemde doeleinden.
Het gebruik van deze gegevensbanken is onderworpen aan de naleving van het beleid inzake het gebruik van de gegevensbanken.
Voor bewijsdoeleinden krijgt de onderneming die de gegevensbanken raadpleegt een login toegewezen. Haar verbindingsgegevens worden opgeslagen in de gegevensbanken en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer.
In afwijking van het eerste lid, kunnen de databanken niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden uitsluitend voor privédoeleinden doet uitvoeren of overweegt te doen uitvoeren.]3
----------
(1)<W 2012-03-29/08, art. 59, 044; Inwerkingtreding : 01-07-2012>
(2)<W 2016-12-01/22, art. 2, 065; Inwerkingtreding : 01-01-2017>
(3)<W 2024-05-15/19, art. 202, 092; Inwerkingtreding : 01-01-2027>
```

### rsvz-withholding-press-release-2026-09-28 p-d4fe553620b0324611b8bafb (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
1/3
28 sep 2026 -10:00
Inhoudingsplicht op facturen: het RSVZ begeleidt de ondernemingen voor de regeling
ingaat
Vanaf 1 oktober 2026 zal het RSVZ ondernemingen in de bouw- en schoonmaaksector informeren die
mogelijk aan de inhoudingsplicht op facturen in het kader van het sociaal statuut van de
zelfstandigen onderworpen zullen zijn. Deze voorbereidende fase moet hen de mogelijkheid bieden
hun situatie te beoordelen en deze, indien nodig, in orde te brengen voordat de regeling van kracht
wordt.
Wat is de inhoudingsplicht?
De programmawet van 22 december 2023 voerde een inhoudingsplicht in op facturen in het sociaal
statuut van de zelfstandigen voor de ondernemingen die in bouw- en schoonmaaksector (onroerende
werkzaamheden) actief zijn. Deze verplichting schrijft voor dat opdrachtgevers, aannemers en
onderaannemers voor de betaling van de factuur moeten nagaan of hun medecontractant, die werken in
onroerende staat uitoefent, sociale schulden heeft in het sociaal statuut van de zelfstandigen. Is dat het
geval, dan moet 15 % van het factuurbedrag exclusief btw worden ingehouden en aan het RSVZ worden
gestort.
Deze maatregel sluit aan bij het al bestaand systeem van inhoudingen voor sociale schulden bij de RSZ en
voor ﬁscale schulden bij de FOD Financiën.
Wat is een sociale schuld?
```

### rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Een sociale schuld omvat voornamelijk onbetaalde sociale bijdragen als zelfstandige, bepaalde
administratieve geldboetes of de jaarlijkse vennootschapsbijdrage. Schulden die onder een nageleefd
afbetalingsplan vallen of waarover een geschil loopt voor de rechtbanken, tellen niet mee voor de
toepassing van de inhoudingsplicht. Ook leiden schulden waarvan het bedrag onder de wettelijke drempel
blijft (2.647 euro voor 2026) niet tot de toepassing van de regeling.
Waarschuwingsbrieven vanaf 1 oktober 2026
Om de regeling geleidelijk in te voeren, verstuurt het RSVZ vanaf 1 oktober 2026 waarschuwingsbrieven
naar ondernemingen die mogelijk onder de inhoudingsplicht zullen vallen. Deze brieven worden
maandelijks verstuurd, bij voorkeur via de e-Box, en informeren de ondernemingen over hun situatie
voordat de status van schuldenaar eventueel in werking treedt.
Het doel is duidelijk: de betrokken ondernemingen in staat stellen om tijdig de nodige maatregelen te
2/3
nemen en, waar mogelijk, de toepassing van de inhoudingsplicht te vermijden.
Controleer uw situatie in enkele muisklikken
De inhoudingsplicht treedt eind oktober in werking. Ondernemingen, opdrachtgevers, aannemers en
onderaannemers kunnen op elk moment de status van een onderneming raadplegen
via www.checkinhoudingsplicht.be. Er zijn drie mogelijke statussen:
Groen: er is geen inhouding verplicht;
Grijs: de onderneming valt niet onder het toepassingsgebied van de regelgeving;
Rood: er is een inhouding op facturen verplicht.
```

### rsvz-withholding-press-release-2026-09-28 p-0a19892e5d747a06f79f40d9 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Via het platform kan onmiddellijk worden nagegaan of een inhouding moet worden toegepast. Is dat het
geval is, dan wordt ook de nodige informatie gegeven om de betaling uit te voeren.
De rode status geldt alleen op het moment van raadpleging. De groene en grijze status blijven
daarentegen geldig tot de volgende maandelijkse update, tenzij de inhoudingplicht eindigt en de status
onmiddellijk wordt aangepast.
Het RSVZ ondersteunt de ondernemingen
Met deze voorafgaande communicatie wil het RSVZ de betrokken ondernemingen begeleiden bij het
begrijpen van deze nieuwe regelgeving en hen de mogelijkheid bieden hun situatie te regulariseren vóór
de daadwerkelijke inwerkingtreding van de maatregel.
Voor vragen over sociale schulden in het sociaal statuut van de zelfstandigen kunnen ondernemingen
terecht bij hun socialeverzekeringsfonds.
Voor alle vragen over de inhoudingsplicht in het sociaal statuut van de zelfstandigen kunnen
ondernemingen contact opnemen met de bevoegde dienst van het RSVZ via mailbox-ecl-ori@rsvz-
inasti.fgov.be of op 0800 12 018 (NL: code 4545).
Meer informatie over de inhoudingsplicht: www.rsvz.be
3/3
"Met deze voorafgaande informatiefase kiest het RSVZ
voor transparantie en begeleiding. Ons doel is om de
betrokken ondernemingen in staat te stellen te
anticiperen op deze nieuwe verplichting, hun situatie te
```

### rsvz-index-royal-decree-2025-11-25 p-36536957895e4e7b599e5155 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Tekst
```

### rsvz-index-royal-decree-2025-11-25 p-81cb17e8ca081ab0a73e28b2 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Artikel 1. Met het oog op de berekening van de bijdragen verschuldigd voor het jaar 2026:
1° wordt de breuk bedoeld in artikel 11, § 3, derde lid, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, vervangen bij de wet van 22 november 2013, vastgesteld op 676,50/630,85;
2° wordt de breuk bedoeld in artikel 14, § 1, van hetzelfde besluit, gewijzigd bij de wetten van 30 maart 1994, 21 december 2007, 22 november 2013 en 12 juli 2022, vastgesteld op 676,50/142,75.
```

### rsvz-index-royal-decree-2025-11-25 p-cb7f929800f8beb7018a62ca (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Art. 2. Dit koninklijk besluit treedt in werking op 1 januari 2026.
```

### rsvz-index-royal-decree-2025-11-25 p-0efdaa1f225394d0a34901c7 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Art. 3. De minister bevoegd voor Sociale Zaken en de minister bevoegd voor Zelfstandigen zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### recovery-code-art-58 p-82386ce7af8b966824855dbc (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
<span id="ms-rterangecursor-start" RteNodeId="1"></span><span id="ms-rterangecursor-end"></span>Artikel 58, Wetboek Invordering
```

### recovery-code-art-58 p-54dfe4105857b24085801843 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
Art. 58 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren.
```

### social-security-act-1969 p-424476065e5497d5fae724d0 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef)

```text
De Koning kan eveneens de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op één enkele onderaannemer.
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in § 1, 1°, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge § 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.]7 [9 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]9
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privé-doeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering [3 ...]3.
----------
(1)<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>
(2)<W 2010-06-06/06, art. 51, 041; Inwerkingtreding : 01-07-2011>
(3)<W 2013-05-27/15, art. 47, 047; Inwerkingtreding : 01-08-2013>
(4)<W 2011-11-07/02, art. 19, 043; Inwerkingtreding : 01-09-2012>
(5)<W 2012-03-29/08, art. 61, 044; Inwerkingtreding : 16-04-2012>
(6)<W 2012-12-27/06, art. 38, 046; Inwerkingtreding : 10-01-2013>
(7)<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>
(8)<W 2015-08-10/03, art. 18, 057; Inwerkingtreding : 28-08-2015>
(9)<W 2015-07-20/13, art. 7, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(10)<W 2016-12-01/22, art. 3, 065; Inwerkingtreding : 01-01-2017>
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
```

### social-security-act-1969 p-1cb965b4c927929995ec5798 (context by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248)

```text
Art. 30bis TOEKOMSTIG RECHT.
<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
```

### recovery-code-art-55 p-2bba2ae34f1f7d38f95a79c2 (cited by lk-4f602d18-9019-42d6-aaf0-ff30bf4d5248, lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672, lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
§ 5. Teneinde het bestaan van fiscale en niet-fiscale schulden in hoofde van de medecontractant te kunnen vaststellen, stelt de Federale Overheidsdienst Financiën een gegevensbank ter beschikking van het publiek die bewijskracht heeft voor de toepassing van de artikelen 54 en 55.
Wanneer de opdrachtgever of aannemer met behulp van die gegevensbank vaststelt dat hij de in de paragrafen 1 en 2 vermelde inhoudingen moet doen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft. Dit attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de fiscale en niet-fiscale schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het attest niet binnen de maand na de aanvraag overlegt, is de opdrachtgever of de aannemer ertoe gehouden 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten.
```

### public-holidays-act-1974 p-03868b11f2d0ad2bc16bce7e (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 9. Wanneer de vervangingsdag niet overeenkomstig het bepaalde in deze afdeling werd vastgesteld, wordt de feestdag vervangen door de eerste gewone activiteitsdag die in de onderneming op die feestdag volgt.
Afdeling 3. _ Tewerkstelling tijdens een feestdag.
```

### public-holidays-act-1974 p-fa4504dd88c364e53a767f6e (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 10. De werknemer mag tijdens een feestdag tewerkgesteld worden wanneer zondagsarbeid door of krachtens de arbeidswet van 16 maart 1971 is toegestaan.
De Koning bepaalt de duur of de frequentie van de toegelaten tewerkstelling tijdens de feestdagen wanneer de zondagsarbeid enkel tijdens een bepaalde periode van het jaar of volgens een beperkte frequentie is toegestaan.
Afdeling 4. _ Inhaalrust.
```

### public-holidays-act-1974 p-ea43371c55879a264aada94d (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 11. Wanneer een werknemer tijdens een feestdag werd tewerkgesteld, heeft hij recht op een inhaalrust.
De inhaalrust bedraagt een volle dag, indien de arbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd; in dit laatste geval moet de inhaalrust worden verleend vóór of na 13 uur en op die dag mag niet langer dan vijf uur arbeid worden verricht.
De Koning kan een andere regeling voor inhaalrust dan die bepaald in het tweede lid voorschrijven. Hij mag evenwel de daarin voorziene duur van de inhaalrust niet wijzigen, tenzij om deze vast te stellen op de werkelijke duur van de verrichte arbeid.
De inhaalrust dient op de arbeidsduur aangerekend te worden en mag niet met deze, toegekend op grond van hoofdstuk III van de arbeidswet van 16 maart 1971, samenvallen.
Deze rust wordt toegekend binnen de zes weken welke op de feestdag volgen.
In het geval waarin de inhaalrust niet tijdens bovenvermelde periode kan verleend worden, hetzij ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst, zo het de bij artikel 1, eerste lid, bedoelde werknemers betreft, hetzij ingevolge de tijdelijke gevolgen van een geval van overmacht, zo het de bij artikel 1, tweede lid, 1°, bedoelde werknemers betreft, wordt zij toegekend binnen de zes weken welke respectievelijk op de verdwijning van de schorsingsoorzaken of op het einde van de tijdelijke gevolgen van het geval van overmacht volgen.
Indien een opzeggingstermijn tijdens de voormelde periodes loopt, moet de inhaalrust worden toegekend vóór het verstrijken van die termijn.
```

### public-holidays-act-1974 p-4877576935ea42f3aa2402aa (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 12. De Koning kan, door bijzondere bepalingen voor sommige bedrijfstakken of categorieën van werknemers, andere dan de bij artikel 11 bedoelde toekenningsregelen van de inhaalrust vaststellen.
Afdeling 5. _ Bekendmaking.
```

### public-holidays-act-1974 p-665fdd4a1c52ecb27e4b7de8 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 13. § 1. De data van de feestdagen die bij koninklijk besluit worden bepaald moeten in het arbeidsreglement worden vermeld.
De werkgevers zijn verplicht vóór 15 december van elk jaar in de lokalen van hun onderneming een ondertekend en gedagtekend bericht aan te plakken waarin worden vermeld:
1° de bij de artikelen 7 en 8 bepaalde vervangingsdagen van de feestdagen;
2° de toepassingsregelen van de in afdeling 4 bedoelde inhaalrust.
Een kopie van dit bericht wordt aan het arbeidsreglement gehecht.
§ 2. De werkgevers die niet verplicht zijn tot het opstellen van een arbeidsreglement, zijn verplicht vóór 15 december van elk jaar in de lokalen van hun onderneming, een ondertekend en gedagtekend bericht aan te plakken waarin worden vermeld :
1° de data van de bij koninklijk besluit bepaalde feestdagen;
2° de bij de artikelen 7 en 8 bepaalde vervangingsdagen van de feestdagen;
3° de toepassingsregelen van de in afdeling 4 bedoelde inhaalrust.
§ 3. De door de Koning aangewezen ambtenaar moet door de werkgever uiterlijk acht dagen na de feestdag tijdens welke een werknemer tewerkgesteld werd, en in ieder geval vóór de dag waarop de inhaalrust verleend wordt, verwittigd worden. Dezelfde ambtenaar moet eveneens een afschrift ontvangen van het bericht bedoeld in § 2.
HOOFDSTUK III. _ Loon voor feestdagen.
```

### construction-works-act-1960 p-0c102377645fc933f9e8f671 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 3. Deze wet is niet van toepassing op :
1° De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4° graad;
2° De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;
3° De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;
4° De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;) <KBN5 23-10-1978, art. 21.>5° de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze.
```

### construction-works-act-1960 p-986609faabbe7913c762783c (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :
1°[1 ...]1
2° 's zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde (in het paritair comité gesloten collectieve arbeidsovereenkomst) aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan; <KB 01-03-1971, art. 11>
3° 's zondags;
4° op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.) <KBN5 23-10-1978, art. 22.>
----------
(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-971950b6d9bd33b7075df9f9 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 4bis.
<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-fe1d1ca5e81626ec3fc990c0 (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 5. Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen.
Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft. <KBN5 23-10-1978, art. 24, § 1>
(De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen.) <KBN5 23-10-1978, art. 24, § 2.>
```

### construction-works-act-1960 p-66615fc5718399624c7d620f (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 6.[1 De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze wet en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 42, 004; Inwerkingtreding : 01-07-2011>
```

### royal-decree-1974-04-18 p-5d8bbdb55762c59632f0a326 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Artikel 1. De tien feestdagen tijdens welke de werknemers krachtens de wet van 4 januari 1974 niet mogen worden tewerkgesteld, zijn :
1 januari;
Paasmaandag;
1 mei;
Hemelvaartsdag; (NOTA : vervangen door "2 mei" voor wat het jaar 2008 betreft <KB 2008-02-10/31, art. 1; Inwerkingtreding : 14-02-2008>)
Pinkstermaandag;
21 juli;
Tenhemelopneming;
Allerheiligen;
11 november;
Kerstmis.
Wanneer een of meer van die feestdagen voor bepaalde bedrijfstakken worden vervangen, mogen die vervangingen jaarlijks geen verplichting meebrengen om voor een kleiner aantal feestdagen loon uit te betalen.
Hoofdstuk Ibis. _ <KB 1981-08-12/01, art. 3, 002> Particuliere regels inzake de inhaalrust voor deeltijdse arbeid.
```

### royal-decree-1974-04-18 p-67ecaf19a1dc2da45b7c35b7 (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 1bis. <KB 1981-08-12, art. 3, 002> De deeltijdse werknemer die tijdens een feestdag wordt tewerkgesteld, heeft recht op inhaalrust waarvan de duur gelijk is aan de werkelijke duur van de op de feestdag verrichte arbeid.
HOOFDSTUK II. _ Betaling van het loon.
```

### royal-decree-1974-04-18 p-6433420fb6d929eae867e550 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 2. Het loon voor elke feestdag, vervangingsdag of inhaalrustdag wordt bepaald overeenkomstig de regels van dit artikel en de bij artikelen 3 tot 8 van dit hoofdstuk voorgeschreven bijzondere berekeningen.
Het loon omvat de geldpremies en de voordelen in natura die eventueel aan de werknemers worden toegekend. De voordelen in natura worden forfaitair geschat op de bedragen vastgesteld voor de toepassing van de wetten betreffende de jaarlijkse vakantie van werknemers geco�rdineerd op 28 juni 1971.
Premies en andere voordelen die, zelfs wanneer zij op de beschouwde periode betrekking hebben, op het einde van het jaar worden betaald, zijn in het loon niet begrepen.
Wanneer de arbeidsprestaties voor een bij overeenkomst bepaalde duur omvat, wordt het voor een feestdag verschuldigde loon vastgesteld in verhouding tot de arbeidsuren die gedurende die dag normaal zouden zijn gepresteerd indien deze dag een werkdag was geweest.
```

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld met:
1° werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° werkgevers: de personen die de onder 1°, genoemde personen tewerkstellen;
3° een bedrijfstak: de groepen van werkgevers en met werkgevers gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
4° een bedrijf: de inrichtingen van de werkgevers en met werkgevers gelijkgestelde personen, die een activiteit buiten het bedrijfsleven uitoefenen.
----------
(1)<W 2018-07-18/03, art. 33, 040; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 49, 044; Inwerkingtreding : 01-01-2021>
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 3. § 1. De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1°, 019; Inwerkingtreding : 27-12-1998>
1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;
2° (Opgeheven) <W 1996-12-06/30, art. 5, 016; Inwerkingtreding : 03-01-1997>;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
4° (...); <W 2005-07-20/41, art. 93, 025; Inwerkingtreding : 01-10-2005>
5° het varend personeel van de visserijbedrijven (...); <W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>
6° (...) <W 2002-08-02/45, art. 92, 022 Inwerkingtreding : 29-08-2002>
§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:
1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;
2° de werknemers tewerkgesteld in onderwijsinstellingen.
§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op: <W 1998-12-04/31, art. 2, 2°, 019; Inwerkingtreding : 27-12-1998>
1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;
2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;
3° de handelsvertegenwoordigers.
```

### labour-act-1971 p-5159e3ed5a47f964ed97d39d (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 31. <W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995> De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week. De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26.
```

### labour-act-1971 p-267d9e455235e379c9137f5f (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 32. § 1. (Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.
Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26.) <W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>
De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
§ 2. Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
§ 3. In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar.
```

### labour-act-1971 p-d4ab5a3e7943bd6840216d67 (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 33. § 1. Jeugdige werknemers die overwerk verrichten, hebben recht op inhaalrust, waarvan de duur gelijk is aan die van het verrichte overwerk. De inhaalrust wordt op de arbeidsduur aangerekend.
Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht.
§ 2. (Wanneer jeugdige werknemers op zondagen of op bijkomende rustdagen tewerkgesteld worden, mag de inhaalrust niet minder bedragen dan zesendertig opeenvolgende uren.
Jeugdige werknemers die arbeid op zondagen, bijkomende rustdagen of feestdagen verrichten, hebben recht op inhaalrust overeenkomstig het bepaalde respectievelijk in artikel 16 van deze wet wat betreft de zondagsrust en in de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen.) <W 1995-03-21/32, art. 9, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-c7f7c64dcd1660ca97aed747 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 11. Het is verboden werknemers 's zondags tewerk te stellen.
```

### labour-act-1971 p-cb2041321b97f068b281ac6e (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 12. Volgende werkzaamheden mogen 's zondags worden uitgevoerd in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren :
1° toezicht op de bedrijfsruimte;
2° schoonmaken, herstellen en onderhouden, in zover deze werkzaamheden voor de regelmatige voortzetting van het bedrijf nodig zijn, alsmede de werkzaamheden buiten de produktie, die nodig zijn voor de regelmatige hervatting van het bedrijf de volgende dag;
3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;
5° arbeid om beschadiging van grondstoffen of voortbrengselen te voorkomen.
De werkzaamheden bedoeld in het eerste lid mogen zowel door de werknemers van het bedrijf als door andere werknemers worden uitgevoerd.
De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### labour-act-1971 p-a78e32927b256e29166ba5f4 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 13. De werknemers mogen 's zondags tewerkgesteld worden in de bedrijven of voor het uitvoeren van werken aangewezen door de Koning.
```

### labour-act-1971 p-eb6a6fa9842a591b0eed81f4 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 34. Jeugdige werknemers mogen niet meer dan vier en een half uur ononderbroken arbeid verrichten.
Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen.
De Koning kan bijzondere regelingen ten aanzien van de voorgeschreven rust treffen, zonder de duur ervan te verminderen. Hij kan niettemin, met instemming van het bevoegde paritair comité, de rusttijd van een uur tot een half uur verminderen, wanneer zulks om technische redenen noodzakelijk is, inzonderheid wanneer ploegenarbeid wordt verricht.
```

### labour-act-1971 p-121770d601780853e9c32a7a (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 26bis.<KBN 07-12-1983, art. 6> (§ 1. De overschrijdingen bedoeld in de artikelen 22, 1° en 2°, 23, 24, 25, en 26, § 1, 3°, en § 2, zijn enkel toegelaten op voorwaarde dat gedurende een periode van een trimester, gemiddeld niet langer dan 40 uren per week wordt gewerkt.
Die bepaling is eveneens van toepassing op de overschrijdingen begaan in strijd met de bepalingen van deze wet of van andere wetsbepalingen.
De referteperiode van een trimester kan worden verlengd tot ten hoogste een jaar :
- door de Koning;
- door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- of bij ontstentenis, door het arbeidsreglement (....) <W 1996-07-26/32, art. 38, 015; Inwerkingtreding : onbepaald >
(Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders. Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4.) <W 1998-12-04/31, art. 5, 1°, 019; Inwerkingtreding : 27-12-1998>
In geval van toepassing van de door artikel 20bis bepaalde afwijking, is de periode bedoeld in het eerste lid, voor de toepassing van de artikelen 25 en 26, dezelfde als de periode vastgesteld door de collectieve arbeidsovereenkomst of het arbeidsreglement.
Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26, § 1, 1° en 2°.
De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen, alsmede door of krachtens een collectieve arbeidsovereenkomst, de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de rustdagen toegekend met toepassing van artikel 29, § 4, van deze wet, gelden als arbeidsduur voor de berekening van de gemiddelde arbeidsduur, bedoeld in het eerste lid.
[1 Achtste lid opgeheven.]1
Onder trimester in de zin van dit artikel wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in eenzelfde kalenderkwartaal is gelegen.) <W 1994-12-21/31, art. 79, 011; Inwerkingtreding : 02-01-1995>
[1 § 1bis. [2 In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren.
Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen.
[3 ...]3.]2]1
§ 2. De bij artikel 22, 3°, bedoelde overschrijdingen zijn enkel toegelaten op voorwaarde dat de inhaalrust die overeenstemt met de overschrijdingen van de bij artikel 19 vastgestelde grens van de wekelijkse arbeidsduur, toegekend worden binnen dertien weken die volgen op die overschrijdingen.
§ 2bis. [1 Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26, § 1, 3°, niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis.
De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is.
Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning. In het kader van deze procedures kan de Koning toelaten om af te wijken van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Bij de toepassing van deze procedures, zal bijzondere aandacht besteed worden aan de werkgelegenheid, de gezondheid en veiligheid van de werknemers en de kwaliteit van de arbeid.]1
§ 3. (In geval van toepassing van de artikelen 25 en 26, § 2, en voor zover er niet gelijktijdig gebruik wordt gemaakt van de afwijking bedoeld bij artikel 20bis, mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode, volgend op de bij § 1 bedoelde periode waarin de overschrijding is gebeurd). <W 1985-01-22/30, art. 80, 002>
```

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij § 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-46e096d631cc5f1c5a58fbb5 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 26ter. (opgeheven) <W 1996-07-26/32, art. 39, 015; Inwerkingtreding : onbepaald >
```

### labour-act-1971 p-a6e78a280b8b4f7b594cffef (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 15. De Koning kan toestaan dat de werknemers twaalf maal per jaar 's zondags tewerkgesteld worden, zonder dat evenwel meer dan vier opeenvolgende weken van dit recht mag gebruik worden gemaakt :
1° in bedrijven die gedurende slechts een gedeelte van het jaar werken of waarin gedurende zekere seizoenen van het jaar intenser wordt gewerkt;
2° in bedrijven die in openlucht worden uitgeoefend en waarin de arbeid kan worden belemmerd door ongunstig weder.
De werkgever die zondagsarbeid met toepassing van het eerste lid doet verrichten, brengt dit binnen vierentwintig uur ter kennis van de door de Koning aangewezen ambtenaar.
```

### labour-act-1971 p-56896541c7333c44d793c993 (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 16. De werknemers die zondagsarbeid verrichten met toepassing van de artikelen 12, 13, 14 en 15, hebben recht op inhaalrust in de loop van de zes dagen die op de bewuste zondag volgen.
De rusttijd bedraagt een volle dag, indien de zondagsarbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd; in dit laatste geval moet de inhaalrust worden verleend vóór of na 13 uur en op die dag mag niet langer dan vijf uur arbeid worden verricht.
De Koning kan een andere regeling voor inhaalrust voorschrijven. Hij mag evenwel de in het tweede lid bepaalde duur van de inhaalrust niet wijzigen, tenzij om deze vast te stellen op de werkelijke duur van de verrichte zondagsarbeid.
```

### labour-act-1971 p-30572a674f52503287340477 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 17. <W 1987-03-17/33, art. 19, 002; Inwerkingtreding : 01-07-1987> De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen. <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998>
```

### public-holidays-act-1974 p-949370b6f6e64dd7a3ba7108 (context by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Tekst
HOOFDSTUK I. _ Toepassingsgebied.
```

### public-holidays-act-1974 p-7d64d489c7bef15bd9812e81 (cited by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld :
1° met werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° met werkgevers: de personen die de onder 1° genoemde personen te werk stellen.
Deze wet is niet van toepassing op de personen tewerkgesteld door het Rijk, de provincies, de gemeenten, de openbare instellingen die eronder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen.
Deze wet blijft van toepassing, in de gevallen en binnen de termijnen die bij koninklijk besluit zullen worden vastgesteld, op de werknemers wier arbeidsovereenkomst of arbeidsprestaties een einde hebben genomen.
----------
(1)<W 2018-07-18/03, art. 34, 006; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 50, 007; Inwerkingtreding : 01-01-2021>
```

### public-holidays-act-1974 p-3ef70dbeed8d4d2faf1d2ab5 (cited by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 2. De Koning kan, op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de bepalingen van deze wet, zo nodig onder de door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in artikel 1, derde lid, genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepalingen vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien met eenparigheid van stemmen worden genomen.
```

### public-holidays-act-1974 p-2530f5f3042375633e6cdd95 (cited by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 3bis. <Ingevoegd bij W 1999-04-07/32, art. 25; Inwerkingtreding : 01-01-2000> De bepalingen van hoofdstuk II, afdeling 2 en hoofdstuk III zijn niet van toepassing op werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst.
HOOFDSTUK II. _ Verbod van tewerkstelling tijdens de feestdagen.
Eerste afdeling_ Algemene beginselen.
```

### public-holidays-act-1974 p-8d23a246bb64a4a061e36e77 (cited by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 4. De werknemer mag tijdens tien feestdagen per jaar niet tewerkgesteld worden.
De Koning kan het aantal feestdagen verhogen.
Hij bepaalt de data van die feestdagen hetzij door algemene bepalingen, hetzij door bijzondere bepalingen voor sommige bedrijfstakken of categorieën van werknemers.
```

### public-holidays-act-1974 p-2131697b27055a5de7f16b8a (context by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 5. De ingevolge de bepalingen van deze wet niet gepresteerde arbeidsuren mogen niet ingehaald worden tijdens andere dagen om ingevolge de toekenning van de feestdagen verloren arbeidsuren te compenseren, tenzij in de door de Koning bepaalde gevallen.
Afdeling 2. _ Vervanging van de feestdagen welke met een zondag of een gewone inactiviteitsdag samenvallen.
```

### public-holidays-act-1974 p-6dddbece621799c176ae471f (cited by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 3. De werkgevers zijn, wat de in het buitenland tewerkgestelde werknemers betreft, van de toepassing van deze wet vrijgesteld, wanneer laatstgenoemden, tijdens de periode van tewerkstelling aldaar, voordelen genieten, welke ten minste gelijkwaardig zijn aan deze waarop zij ingevolge deze wet aanspraak hadden kunnen maken.
De Koning kan nadere regelen voor de toepassing van het eerste lid bepalen.
```

### public-holidays-act-1974 p-7b69595e3cc79174ae6ba8cf (context by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 1974010401
Naar boven
Naar boven
```

### public-holidays-act-1974 p-863d37dbaf40933dd57c0f9b (cited by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Titel
1974010407
4 JANUARI 1974. - Wet betreffende de feestdagen. - (NOTA : Raadpleging van vroegere versies vanaf 30-12-1989 en tekstbijwerking tot 31-12-2020)
Publicatie: 31 januari 1974
Nummer: 1974010407
bladzijde: 1378
Dossiernummer: 1974-01-04/01
Inwerkingtreding : 1 februari 1974
6 gearchiveerde versies
117 uitvoeringbesluiten
```

### public-holidays-act-1974 p-3e9c5e11b93f0c8bf81fe957 (context by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Inhoudstafel
HOOFDSTUK I. _ Toepassingsgebied.
```

### association-work-act-2020-12-24 p-0bd272afcd481055e8b3e118 (context by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 60. In artikel 37bis, van het Wetboek van de inkomstenbelastingen 1992, wordt in de plaats van paragraaf 2, ingevoegd bij de wet van 1 juli 2016, vervangen bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, de als volgt luidende paragraaf 2 ingevoegd :
" § 2. Alle in artikel 90, eerste lid, 1°ter, vermelde inkomsten die voor een bepaalde kalendermaand zijn geregistreerd, worden als beroepsinkomsten aangemerkt wanneer het bruto bedrag van deze inkomsten, dat voor diezelfde kalendermaand is geregistreerd, meer bedraagt dan één twaalfde van het in het tweede lid vermelde bedrag, in voorkomend geval verhoogd voor specifieke categorieën van het verenigingswerk bij toepassing van artikel 27, § 3, tweede en derde lid, van de wet van 24 december 2020 betreffende het verenigingswerk.
De in artikel 90, eerste lid, 1°bis en 1°ter, vermelde inkomsten worden, behoudens tegenbewijs, als beroepsinkomsten aangemerkt wanneer het totale bruto bedrag van die inkomsten, met inbegrip van het bruto bedrag van de inkomsten die bij toepassing van het eerste lid als beroepsinkomsten worden aangemerkt, in het kalenderjaar of in het vorige kalenderjaar meer bedraagt dan 3 830 euro.
Wat de in artikel 90, eerste lid, 1°ter, vermelde inkomsten betreft, worden de in artikel 20 van de wet van 24 december 2020 betreffende het verenigingswerk bedoelde verbrekingsvergoedingen niet in rekening gebracht om te bepalen of de in het eerste en tweede lid bedoelde grenzen worden overschreden.".
```

### association-work-act-2020-12-24 p-082d03eff04406c129fa0396 (cited by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 61. In artikel 90 van het Wetboek van de inkomstenbelastingen 1992, worden de volgende wijzigingen aangebracht :
1° in het eerste lid, 1°, laatstelijk gewijzigd bij de wet 18 juli 2018 en gedeeltelijk vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, worden de woorden "1°ter," ingevoegd tussen de woorden "onverminderd het bepaalde in 1°bis, "en de woorden "8° en 10°, winst of baten,";
2° in het eerste lid, 1°bis, worden in de bepaling onder b), ingevoegd bij de wet van 1 juli 2016, gewijzigd bij de wet van 18 juli 2018 en gedeeltelijk vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, de woorden "of een elektronisch platform dat door een overheid wordt georganiseerd" opgeheven;
3° in het eerste lid wordt in de plaats van de bepaling onder 1°ter, ingevoegd bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, de volgende bepaling onder 1°ter ingevoegd :
"1°ter de vergoedingen voor verenigingswerk als bedoeld in hoofdstuk 8 van de wet van 24 december 2020 betreffende het verenigingswerk, wanneer aan alle onderstaande voorwaarden is voldaan :
a) het betreft vergoedingen die de belastingplichtige, die gewoonlijk en hoofdzakelijk een beroepsactiviteit uitoefent overeenkomstig één van de in artikel 4, § § 1 en 2, van de voormelde wet vermelde voorwaarden of bij toepassing van artikel 4, § § 3 en 4, van diezelfde wet van die tewerkstellingsvoorwaarde is vrijgesteld, verkrijgt van een organisatie als bedoeld in artikel 2, 3°, van diezelfde wet voor prestaties als bedoeld in artikel 3 van diezelfde wet en die vergoedingen beantwoorden aan de in artikel 27, § 1, derde lid, van dezelfde wet vastgelegde voorwaarde inzake de minimumvergoeding;
b) voor de prestaties is een schriftelijke overeenkomst gesloten overeenkomstig artikel 6 van de voormelde wet;
c) alle prestaties evenals de voor de prestaties overeengekomen vergoeding worden elektronisch geregistreerd overeenkomstig artikel 35 van de voormelde wet;".
```

### association-work-act-2020-12-24 p-b104184fe21b7ce18a03fd18 (context by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 62. In hetzelfde Wetboek, wordt een artikel 97/2 ingevoegd, luidende :
"Art. 97/2. De in artikel 90, eerste lid, 1°ter, vermelde inkomsten worden naar het netto bedrag ervan in aanmerking genomen, dit is het bruto bedrag verminderd met 50 pct. forfaitaire kosten.
Het brutobedrag van de in artikel 90, eerste lid, 1°ter, vermelde inkomsten omvat elk bedrag dat ten voordele van de belastingplichtige is geregistreerd overeenkomstig artikel 35 van de wet van 24 december 2020 betreffende het verenigingswerk, [evenals] [met inbegrip van] het bedrag van de in artikel 19 van de voormelde wet vermelde verbrekingsvergoedingen.".
```

### association-work-act-2020-12-24 p-3945f685b62929a9bd8a72cf (context by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 71. De regelgeving in deze wet valt onder de toepassing van de de-minimissteun zoals vervat in Verordening (EU) 1407/2013 van de Europese Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de-minimissteun en de eventuele latere wijzigingen van deze verordening.
De toekenning van de regeling als bedoeld in deze wet is verbonden aan de voorwaarde dat de organisatie de verbintenis aangaat dat ze het plafond vermeld in de Verordening (EU) 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de de-minimissteun, niet zal overschrijden.
```

### association-work-act-2020-12-24 p-e54550060ba14eee90adb94c (cited by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 72.Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021.
[1 In afwijking van het eerste lid, treden de artikelen 60 tot 66 in werking op 1 januari 2021 en zijn ze]1 van toepassing op de vanaf 1 januari 2021 behaalde of verkregen inkomsten.
[1 In afwijking van het eerste lid, treden de artikelen 67 en 68 in werking op 1 januari 2021.]1
In afwijking van het eerste en tweede lid :
- heeft artikel 64, 1°, uitwerking op de vanaf 1 juli 2016 betaalde of toegekende inkomsten;
- heeft artikel 64, 2°, uitwerking op de inkomsten die zijn verkregen of behaald vanaf 1 januari 2018.
----------
(1)<W 2022-01-21/03, art. 128, 003; Inwerkingtreding : 28-01-2022>
```

### association-work-act-2020-12-24 p-dfb0d78a200c88573eedf6fe (context by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-1433. Integraal Verslag : 17 december 2020.
```

### royal-decree-2014-02-11 p-f912da2f754f71af75f9143b (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 15. De meldingsplichtige aannemer moet zich ervan vergewissen dat de opdrachtgever, de vertegenwoordiger van het openbaar bestuur bij een overheidsopdracht, de bouwdirectie belast met het ontwerp, de bouwdirectie belast met de controle op de uitvoering en de coördinator inzake veiligheid en gezondheid in het bezit zijn van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats.
Zo niet dient hij er hun een te bezorgen of contractueel te bepalen dat hij de registratie zal uitvoeren via een andere automatische registratiewijze.
```

### royal-decree-2014-02-11 p-2e8ae3f48a88e0b23afd6aae (cited by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 16. Elke in artikel 31sexies, § 2, van voornoemde wet van 4 augustus 1996 bedoelde persoon dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 3, die op de arbeidsplaats kunnen worden gebruikt. Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 3, 1°, 2°, 4° en 5° bedoelde middelen. Het mag ook de registratie mogelijk maken via het in artikel 3, 3° bedoelde middel.
HOOFDSTUK 5. - Uitvoering van artikel 31septies, derde lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### royal-decree-2014-02-11 p-6308b1783fcaa4e9c3dc3a29 (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 17. Er wordt door de Rijksdienst voor Sociale Zekerheid een beveiligde elektronische applicatie ter beschikking gesteld op de portaalsite van de sociale zekerheid om :
1° de in artikel 31bis, § 1, eerste lid, 1°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van hun eigen werknemers te raadplegen;
2° de in artikel 31bis, § 1, eerste lid, 2° en 3°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de hen betreffende sociale persoonsgegevens te raadplegen;
3° de in artikel 31bis, § 1, eerste lid, 4° tot 6°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen;
4° de in artikel 31septies, derde lid, 3°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen;
5° de in artikel 31septies, derde lid, 4° tot 6°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen.
Het gebruik van die applicatie gebeurt met naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers, hetzij van het gebruikers reglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door burgers en hun lasthebbers.
HOOFDSTUK 6. - Slotbepalingen
```

### welfare-act-1996 p-0a8f45901d2b6dd94223209b (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
§ 3. [3 Na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]3, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 8, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2018-12-21/49, art. 53, 037; Inwerkingtreding : 01-10-2018>
(3)<W 2022-12-26/33, art. 6, 044; Inwerkingtreding : 25-02-2023>
(4)<W 2026-05-30/01, art. 124, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-08e7192b9c52777d0f568d10 (cited by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 31quater.[1 § 1. De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet, tenzij er onderling werd overeengekomen dat de aannemer een andere gelijkwaardige registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toepast.
Elke aannemer op wie de bouwdirectie belast met de uitvoering een beroep doet is ertoe gehouden het door deze bouwdirectie belast met de uitvoering ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een aannemer bedoeld in het tweede lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een onderaannemer bedoeld in het derde lid of op wie elke volgende onderaannemer een beroep doet is ertoe gehouden het hem door de onderaannemer waarmee hij een overeenkomst heeft gesloten ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
§ 2. [3 De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.]3
[3 ...]3
De Koning kan, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2, de maatregelen bedoeld in deze paragraaf nader bepalen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 9, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 7, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 125, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-d8919dc1c0c81555db9cadb4 (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 31quinquies.[1 Elke aannemer en elke onderaannemer zorgt er voor dat de in artikel 31ter, § 2, eerste lid, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en [3 onmiddellijk worden]3 doorgestuurd naar de gegevensbank.
Elke aannemer of onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
[3 Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten.]3
De Koning kan, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, de maatregelen bedoeld in het tweede lid nader bepalen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 10, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 8, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 126, 051; Inwerkingtreding : 01-01-2027>
```

### cleaning-attendance-royal-decree-2024 p-c592341104ba9553ccff9876 (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 11. Er wordt door de Rijksdienst voor Sociale Zekerheid een beveiligde elektronische applicatie ter beschikking gesteld op de portaalsite van de sociale zekerheid om:
1° de in artikel 23, 2°, van de programmawet van 26 december 2022 bedoelde personen in staat te stellen de sociale persoonsgegevens van hun eigen werknemers te raadplegen;
2° de in artikel 23 van de programmawet van 26 december 2022 bedoelde natuurlijke personen in staat te stellen de hen betreffende sociale persoonsgegevens te raadplegen;
De in artikel 23 van de programmawet van 26 december 2022 bedoelde personen die vaststellen dat de sociale persoonsgegevens niet op nauwkeurige, volledige of juiste wijze zijn opgeslagen, kunnen een aanvraag tot rechtzetting indienen bij de Rijksdienst voor Sociale Zekerheid.
De in artikel 23 van de programmawet van 26 december 2022 bedoelde personen die hun recht tot rechtzetting uitoefenen, zullen, ter ondersteuning van hun aanvraag, alle bewijsstukken die in aanmerking kunnen worden genomen, moeten indienen.
Het gebruik van die applicatie gebeurt met naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers, hetzij van het gebruikers reglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door burgers en hun lasthebbers.
HOOFDSTUK IV. - Uitvoering van artikel 37, vijfde lid, van de programmawet van 26 december 2022
```

### presence-registration-act-2013-12-08 p-2d48060660ea96eb7bf9df23 (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
§ 3. Na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.".
```

### presence-registration-act-2013-12-08 p-bd136e3cdc14d2d1361e6f8d (cited by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 9. In dezelfde afdeling 4, wordt een artikel 31quater ingevoegd, luidende :
"Art. 31quater. § 1. De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet, tenzij er onderling werd overeengekomen dat de aannemer een andere gelijkwaardige registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toepast.
Elke aannemer op wie de bouwdirectie belast met de uitvoering een beroep doet is ertoe gehouden het door deze bouwdirectie belast met de uitvoering ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een aannemer bedoeld in het tweede lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een onderaannemer bedoeld in het derde lid of op wie elke volgende onderaannemer een beroep doet is ertoe gehouden het hem door de onderaannemer waarmee hij een overeenkomst heeft gesloten ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
§ 2. Indien de registratie gebeurt via een registratieapparaat op de bouwplaats, zijn de in paragraaf 1 bedoelde personen verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.
Indien de registratie gebeurt op een andere plaats treffen zij de nodige maatregelen opdat deze registratie dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats.
De Koning kan, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer, de maatregelen bedoeld in deze paragraaf nader bepalen."
```

### presence-registration-act-2013-12-08 p-4f62e14a21f716067c3ed15c (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 10. In dezelfde afdeling 4, wordt een artikel 31quinquies ingevoegd, luidende :
"Art. 31quinquies. Elke aannemer en elke onderaannemer zorgt er voor dat de in artikel 31ter, § 2, eerste lid, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank.
Elke aannemer of onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
Elke aannemer en elke onderaannemer zorgt er voor dat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, wordt geregistreerd, vooraleer deze bouwplaats te betreden.
De Koning kan, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, de maatregelen bedoeld in het tweede lid nader bepalen.".
```

### royal-decree-2026-09-16 p-4617b88c54dead12f42851db (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5 Art. 7. Dans l’article 11 du même arrêté, le 5o est abrogé.
opgeheven.
```

### royal-decree-2026-09-16 p-234af3c95525b1b18e73b4d0 (cited by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 8. Treden in werking op 1 januari 2027: Art. 8. Entrent en vigueur le 1er janvier 2027 :
1o Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026; 1o le Chapitre 1er du Titre 6 de la loi-programme du 30 mai 2026;
o
2 dit besluit. 2o le présent arrêté.
```

### royal-decree-2026-09-16 p-6175793e8ece9fa4d3e1ed76 (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Art. 9. Le ministre qui a l’Emploi dans ses attributions, le ministre
Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding qui a les Affaires sociales dans ses attributions et le ministre qui a la
zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit. Lutte contre la Fraude sociale dans ses attributions sont chargés, chacun
en ce qui le concerne, de l’exécution du présent arrêté.
Gegeven te Brussel, 16 september 2026. Donné à Bruxelles, le 16 septembre 2026.
FILIP PHILIPPE
Van Koningswege: Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
D. CLARINVAL D. CLARINVAL
De Minister van Sociale Zaken, Le Ministre des Affaires sociales,
F. VANDENBROUCKE F. VANDENBROUCKE
De Minister van Sociale Fraudebestrijding, Le Ministre de la Lutte contre la Fraude sociale,
R. BEENDERS R. BEENDERS
*
FEDERALE OVERHEIDSDIENST ECONOMIE, SERVICE PUBLIC FEDERAL ECONOMIE,
K.M.O., MIDDENSTAND EN ENERGIE P.M.E., CLASSES MOYENNES ET ENERGIE
[C − 2026/006891] [C − 2026/006891]
7 SEPTEMBER 2026. — Koninklijk besluit tot wijziging van het 7 SEPTEMBRE 2026. — Arrêté royal modifiant l’arrêté royal du
koninklijk besluit van 12 maart 2002 betreffende de nadere regels 12 mars 2002 relatif aux modalités de pose de câbles qui pénètrent
voor het leggen van kabels die in de territoriale zee of het nationaal dans la mer territoriale ou dans le territoire national ou qui sont
```

### programme-act-2026 p-6393a50b6bff817441c78085 (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 124. In artikel 31ter, § 2, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
a) de bepaling onder 5° wordt vervangen als volgt:
"5° wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;";
b) de bepaling onder 6° wordt vervangen als volgt:
"6° het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;";
c) het lid wordt aangevuld met de bepaling onder 7°, luidende:
"7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.".
```

### programme-act-2026 p-53b2450c31c8663d5ce8efed (cited by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 125. In artikel 31quater, § 2, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd door de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt vervangen als volgt:
"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.";
2° het tweede lid wordt opgeheven.
```

### programme-act-2026 p-641cebde95f9dd3aa4ddd8f1 (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 126. In artikel 31quinquies, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "onmiddellijk worden" ingevoegd tussen de woorden "geregistreerd en" en de woorden "doorgestuurd naar";
2° het derde lid wordt vervangen als volgt:
"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten.".
```

### programme-act-2026 p-6ddb6a41b98cf86ba71cdfda (context by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
Art. 33. Deze afdeling treedt in werking op 1 januari 2027.
Afdeling 4. - Vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegen en nachtarbeid
```

### programme-act-2026 p-c413117258a104c27d2b409b (cited by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
Art. 34. In artikel 2755 van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij de wet van 23 december 2005 en laatstelijk gewijzigd bij de wet van 12 mei 2024, worden de volgende wijzigen aangebracht:
1° paragraaf 1, zevende lid, wordt vervangen als volgt:
"Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 pct. doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd. Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt.";
2° in paragraaf 2, tweede lid, worden de woorden "prestaties verrichten tussen 20 uur en 6 uur" vervangen door de woorden "nachtarbeid verrichten, zoals bedoeld in artikel 35, § 1, van de arbeidswet van 16 maart 1971";
3° paragraaf 2, zesde lid, wordt vervangen als volgt:
"Voor de toepassing van deze paragraaf wordt onder nachtpremie, een premie begrepen die in overeenstemming met de bepalingen van artikel 35, §§ 2 tot 5, van de arbeidswet van 16 maart 1971, wordt toegekend naar aanleiding van de nachtarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in nachtarbeid gepresteerd uur ten minste 12 pct. doet toenemen en die bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd.".
```

### programme-act-2026 p-7909b514d3e8858d6b7fedfb (cited by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
Art. 35. Deze afdeling is van toepassing op de bezoldigingen die vanaf 1 juni 2026 worden betaald of toegekend.
Afdeling 5. - Vrijstelling van doorstorting van bedrijfsvoorheffing voor de tewerkstelling van gelegenheidsarbeiders in de fruit- en groenteteelt
```

### programme-act-2026 p-82f7bd926ac983d912eac507 (context by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
Art. 36. Artikel 27513 van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij de programmawet van 22 december 2023 en vernietigd bij arrest nr. 86/2025 van het Grondwettelijk Hof, wordt vervangen als volgt:
"Art. 27513. § 1. De bepalingen van dit artikel zijn van toepassing op:
- de werkgevers die ressorteren onder het paritair comité voor het tuinbouwbedrijf en zich in hoofdzaak bezighouden met fruitteelt of groenteteelt;
- de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de in het eerste streepje bedoelde werkgevers, op voorwaarde dat zij van deze in het eerste streepje bedoelde werkgever waarbij de uitzendkrachten zijn tewerkgesteld op de door de Koning bepaalde wijze het akkoord hebben gekregen om de in dit artikel bedoelde vrijstelling toe te passen.
§ 2. Voor de toepassing van dit artikel wordt verstaan onder:
1° fruitteelt: de teelt van hard fruit, zacht fruit en steenvruchten met inbegrip van de druiventeelt;
2° groenteteelt: de teelt van groenten in open lucht of onder glas;
3° gelegenheidsarbeider in de fruit- of groenteteelt: gelegenheidsarbeider als bedoeld in artikel 8bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders die is tewerkgesteld door een in paragraaf 1 bedoelde werkgever;
4° uur gepresteerd als gelegenheidsarbeider in de fruit- of groenteteelt: een uur dat effectief wordt gepresteerd als gelegenheidsarbeider in de fruit- of groenteteelt evenals een uur dat met een effectief gepresteerd uur als gelegenheidsarbeider wordt gelijkgesteld en waarvoor het normale loon verschuldigd is door de werkgever.
§ 3. De in paragraaf 1 bedoelde werkgevers die bezoldigingen betalen of toekennen voor vanaf 1 januari 2026 geleverde prestaties als gelegenheidsarbeider in de fruit- of groenteteelt en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die zij verschuldigd zijn op de bezoldigingen van de betrokken gelegenheidsarbeiders in de Schatkist te storten, op voorwaarde dat de bedrijfsvoorheffing volledig op die bezoldigingen wordt ingehouden.
De niet te storten bedrijfsvoorheffing is gelijk aan 1,30 euro per uur vermenigvuldigd met het totaal aantal uren die zijn gepresteerd als gelegenheidsarbeider in de fruit- of groenteteelt en waarvoor voor het eerst bezoldigingen worden betaald of toegekend.
§ 4. De in paragraaf 3 bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt toegepast op de bedrijfsvoorheffing die ingehouden wordt op de bezoldigingen van alle gelegenheidsarbeiders in de fruit- of groenteteelt die door de betrokken werkgever worden tewerkgesteld en die aan de Schatkist verschuldigd is, in voorkomend geval na toepassing van de in de artikelen 2751, 2755, 2758 tot 27510 en 27512 bedoelde vrijstellingen van doorstorting van bedrijfsvoorheffing.
De in paragraaf 3 bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing kan niet worden toegepast op de bedrijfsvoorheffing die aanvullend wordt ingehouden bovenop de bedrijfsvoorheffing die reglementair minimaal verschuldigd is.
Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van paragraaf 3 niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de ingehouden bedrijfsvoorheffing bedoeld in het eerste en tweede lid, na toepassing van de in de artikelen 2751, 2755, 2758 tot 27510 en 27512 bedoelde vrijstellingen van doorstorting van bedrijfsvoorheffing, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.
§ 5. Het in paragraaf 3, tweede lid, bedoelde bedrag is gekoppeld aan de afgevlakte gezondheidsindex als bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van `s lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen, voor de maand september 2025. Op 1 januari van elk jaar wordt dat bedrag aangepast door het te vermenigvuldigen met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2025. Het aldus bekomen bedrag wordt afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.
§ 6. De Koning bepaalt de nadere regels voor de aanvraag van de toepassing van dit artikel en de manier waarop het bewijs wordt geleverd dat aan de voorwaarden voor de toepassing van dit artikel is voldaan.".
```

### income-tax-code-art-275-5-income-2026 p-54f596b7fda72274795960da (context by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af; excerpt; retrieve the complete passage with source.passages)

```text
§ 1. De ondernemingen waarin ploegenarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 % van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die ploegenpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
Voor de toepassing van het eerste lid wordt onder ondernemingen waar ploegenarbeid wordt verricht, de ondernemingen begrepen waar het werk wordt verricht in minstens twee ploegen van minstens twee werknemers, die hetzelfde werk doen, zowel qua inhoud als qua omvang en die elkaar in de loop van de dag opvolgen zonder dat er een onderbreking is tussen de opeenvolgende ploegen, zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak en waarbij alle werknemers die ploegenarbeid verrichten een ploegenpremie ontvangen:
a) hetzij door werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002;
b) hetzij door statutaire werknemers bij de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
c) hetzij door werknemers bij de naamloze vennootschap van publiek recht HR Rail met uitzondering van de door haar ter beschikking gestelde werknemers aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening;
Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.
De in het eerste lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 2, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 % doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd. Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd ploegenarbeid hebben verricht en voor deze prestaties ploegenpremies hebben verkregen tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
§ 1/1. De ondernemingen waarin ploegenarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld het in het vierde lid bedoelde bedrag aan bedrijfsvoorheffing in de Schatkist te storten, op voorwaarde dat de genoemde v
[... 1358 more characters]
```

### income-tax-code-art-275-5-income-2026 p-29315a0fe98fff43446d9474 (cited by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
Het bedrag aan bedrijfsvoorheffing dat in toepassing van deze paragraaf wordt vrijgesteld, wordt als volgt bepaald:
1) er wordt voor de betrokken maand waarvoor het voordeel wordt gevraagd, een bedrag vastgesteld van 22,8 % van het totaal van de belastbare bezoldigingen waarin de in het eerste lid bedoelde ploegenpremies zijn begrepen van al de werknemers op wie deze paragraaf van toepassing is samen;
2) vervolgens wordt voor elke werkdag dat er ploegenarbeid wordt verricht in die maand, enerzijds het verschil in omvang van het werk tussen de opeenvolgende ploegen ten opzichte van de ploeg met de kleinste omvang van het werk vastgesteld, en anderzijds de totale omvang van het werk van de opeenvolgende ploegen;
3) vervolgens wordt de afwijking op de omvang van het werk die betrekking heeft op die maand vastgesteld door middel van een breuk en uitgedrukt als een percentage, met in de teller de som van het voor elke werkdag van die maand vastgestelde verschil in omvang van het werk van de opeenvolgende ploegen en in de noemer de som van de voor elke werkdag van die maand vastgestelde totale omvang van het werk van de opeenvolgende ploegen;
4) tot slot wordt het bedrag aan bedrijfsvoorheffing dat in toepassing van deze paragraaf wordt vrijgesteld bekomen door het in 1) vastgestelde bedrag verhoudingsgewijs te verminderen a rato van het in 3) vastgestelde percentage van de afwijking van de omvang van het werk.
De in het vierde lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 1, 2, 3, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf wordt onder ploegenpremie, de premie verstaan bedoeld in paragraaf 1, zevende lid.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, voor zover aan de voorwaarden van paragraaf 1, achtste lid is voldaan.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd ploegenarbeid hebben verricht en voor deze prestaties ploegenpremies hebben verkregen tijdens de periode waarop die aangifte in de bedrijfsvoorheffing betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Deze paragraaf is enkel van toepassing op bezoldigingen die tot 31 december 2026 worden betaald of toegekend.
```

### income-tax-code-art-275-5-income-2026 p-943d61f6c2fe23976457d5ad (cited by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
§ 2. De ondernemingen waarin nachtarbeid wordt verricht, die een nachtpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 % van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die nachtpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
Voor de toepassing van het eerste lid wordt onder ondernemingen waar nachtarbeid wordt verricht, de ondernemingen begrepen waar werknemers overeenkomstig de in de onderneming toepasselijke arbeidsregeling, nachtarbeid verrichten, zoals bedoeld in artikel 35, § 1, van de arbeidswet van 16 maart 1971, met uitsluiting van de werknemers die enkel prestaties verrichten tussen 6 uur en 24 uur en de werknemers die gewoonlijk beginnen te werken vanaf 5 uur. De hier bedoelde werknemers zijn:
a) hetzij de werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002;
b) hetzij de statutaire werknemers bij de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
c) hetzij de werknemers bij de naamloze vennootschap van publiek recht HR Rail met uitzondering van de door haar ter beschikking gestelde werknemers aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening;
De in het eerste lid bedoelde belastbare bezoldigingen, nachtpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in nachtarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in nachtarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een nachtpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in nachtarbeid en hiervoor eveneens een nachtpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf wordt onder nachtpremie, een premie begrepen die in overeenstemming met de bepalingen van artikel 35, §§ 2 tot 5, van de arbeidswet van 16 maart 1971, wordt toegekend naar aanleiding van de nachtarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in nachtarbeid gepresteerd uur ten minste 12 % doet toenemen en die bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van nachtarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van de bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin nachtpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd nachtarbeid hebben verricht en voor deze prestaties nachtpremies hebben verkregen tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
```

### income-tax-code-art-275-5-income-2026 p-4500cac5b5f4a47e21e163d6 (context by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
§ 4. In afwijking van de paragrafen worden 1 tot 3 voor de toepassing van dit artikel eveneens verstaan onder ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen die onder het paritair comité voor de binnenscheepvaart ressorteren, met uitzondering van hun sleepdienstactiviteit;
- en in zover het gaat om werken onder het regime van systeemvaart, waar werknemers, die evenveel rustdagen als arbeidsdagen hebben, worden tewerkgesteld overeenkomstig de collectieve arbeidsovereenkomst van 3 oktober 2012 met betrekking tot het invoeren van een regime van systeemvaart en waarbij de periode aan boord niet meer bedraagt dan 30 opeenvolgende dagen.
De in paragraaf 1 bedoelde vrijstelling wordt aan ondernemingen bedoeld in het eerste lid enkel toegekend voor de werknemers aan wie een premie van 18,5 % van het basisloon wordt toegekend, zoals bepaald door de in het eerste lid vermelde collectieve arbeidsovereenkomst, en die overeenkomstig voormelde collectieve arbeidsovereenkomst over de betrokken maand waarvoor het voordeel wordt gevraagd, minstens een derde van hun werktijd in het regime van de systeemvaart tewerkgesteld zijn.
Voor de in het eerste lid bedoelde ondernemingen wordt de in paragraaf 1 bedoelde vrijstelling berekend op het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen, met uitzondering van de belastbare bezoldigingen van de werknemers die niet voldoen aan de in het eerste en tweede lid bedoelde voorwaarden.
De in deze paragraaf bedoelde vrijstelling kan niet worden toegekend aan een in het eerste lid bedoelde onderneming, indien het totaal van de krachtens deze paragraaf toegekende vrijstelling en andere door de federale overheid of door een gewest toegekende steun die onder het toepassingsgebied valt van Verordening (EU) nr. 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun, en die in de loop van het huidige en de laatste twee afgesloten belastbare tijdperken werd toegekend aan deze onderneming of aan een vennootschap die deel uitmaakt van dezelfde groep van vennootschappen als deze onderneming, meer bedraagt dan 200.000 euro.
De in het derde lid bedoelde belastbare bezoldigingen, premie inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen die voldoen aan de in het eerste lid bedoelde voorwaarden, worden voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de in het derde lid bedoelde belastbare bezoldigingen van deze uitzendkrachten gelijkgesteld met de in het eerste lid bedoelde ondernemingen waarvoor zij uitzendkrachten ter beschikking stellen op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
De in deze paragraaf bedoelde vrijstelling kan slechts worden toegekend indien samen met de aangifte een verklaring wordt overgemaakt, waarvan het model door de Koning wordt vastgelegd, en waarin het geheel is opgenomen van de krachtens deze paragraaf toegekende vrijstelling en andere door de federale overheid of door een gewest toegekende steun die onder het toepassingsgebied valt van de in het vierde lid bedoelde Verordening, en die in de loop van het huidige en de laatste twee afgesloten belastbare tijdperken werd toegekend aan deze onderneming of aan een vennootschap die deel uitmaakt van dezelfde groep van vennootschappen als deze onderneming.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
```

### income-tax-code-art-275-5-income-2026 p-8e67ee0e9ea68f8ac2f18d59 (cited by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af; excerpt; retrieve the complete passage with source.passages)

```text
[... 214 characters before]
are bezoldigingen en op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden, eveneens aangemerkt als ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen waar het werk wordt verricht in één of meerdere ploegen van minstens twee personen, zonder rekening te houden met studenten zoals bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en leerlingen in een alternerende opleiding als bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde die, indien ze onder het toepassingsgebied van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vallen, overeenkomstig dat artikel bij de Rijksdienst van Sociale Zekerheid werden aangemeld;
- en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag).
Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag), betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 18 % van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing geldt enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegverband gepresteerde arbeidsuren evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, in ploegverband werken in onroerende staat op locatie zou verrichten;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Het in het eerste lid, derde streepje, en tweede lid vermelde bedrag is gekoppeld aan de afgevlakte gezondheidsindex als bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van `s lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen voor de maand september 2017 (103,42). Op 1 januari van elk jaar wordt dat bedrag, desgevallend verhoogd bij toepassing van het achtste lid, aangepast door het te vermenigvuldigen met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2017. Het aldus bekomen bedrag wordt afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid, derde streepje, en tweede lid vermelde bedrag, verhogen. Die verhoging mag telkens niet meer bedragen dan 10 % van het in het eerste lid, derde streepje en tweede lid vermelde bedrag, desgevallend na toepassing van reeds in uitvoering van dit lid toegepaste verhogingen die overeenkomstig het volgende lid zijn bekrachtigd.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
```

### income-tax-code-art-275-5-income-2026 p-5df3128b5bbbadbb8420ed5f (context by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
§ 6. De Koning bepaalt de formaliteiten die moeten worden vervuld voor de toepassing van dit artikel. Hij bepaalt inzonderheid de nadere regels en modaliteiten voor het indienen van de in paragraaf 4, zevende lid, bedoelde verklaring.
```

### income-tax-code-art-275-5-income-2026 p-73dd481789e3d020b96ba872 (context by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
§ 3. De in § 1, eerste lid, bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt verhoogd met 2,2 procentpunten van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen, voor ondernemingen die werken in een volcontinu arbeidssysteem.
Onder ondernemingen die werken in een volcontinu arbeidssysteem wordt verstaan, de ondernemingen waar het werk wordt verricht door de werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002, in minstens vier ploegen van minstens 2 werknemers, die hetzelfde werk doen zowel qua inhoud als qua omvang, die een continue bezetting tijdens de gehele week en het weekend garanderen, en die elkaar opvolgen zonder dat er een onderbreking is tussen de opeenvolgende ploegen, zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak en waarbij alle werknemers die ploegenarbeid verrichten in een volcontinu arbeidssysteem een ploegenpremie ontvangen. De bedrijfstijd in dergelijke ondernemingen, zijnde de tijd dat het bedrijf functioneert, bedraagt minstens 160 uur op weekbasis.
Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.
§ 3/1. Het in § 1/1, vierde lid, 1), bedoelde bedrag wordt verhoogd met 2,2 procentpunten van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen, voor ondernemingen die werken in een volcontinu arbeidssysteem.
Onder ondernemingen die werken in een volcontinu arbeidssysteem wordt verstaan, de ondernemingen waar het werk wordt verricht door de werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002, in minstens vier ploegen van minstens 2 werknemers, die qua inhoud hetzelfde werk doen, die een continue bezetting tijdens de gehele week en het weekend garanderen, en die elkaar opvolgen zonder dat er een onderbreking is tussen de opeenvolgende ploegen en, zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak en waarbij alle werknemers die ploegenarbeid verrichten in een volcontinu arbeidssysteem een ploegenpremie ontvangen. De bedrijfstijd in dergelijke ondernemingen, zijnde de tijd dat het bedrijf functioneert, bedraagt minstens 160 uur op weekbasis.
Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.
Deze paragraaf is enkel van toepassing op bezoldigingen die tot 31 december 2026 worden betaald of toegekend.
```

### programme-act-2026 p-da9119f4a57261d0a5799a49 (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 56. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° referteloon: het geïndexeerd vast baremiek maandelijks basisloon of, in voorkomend geval, het geïndexeerd contractueel maandelijks basisloon uitgedrukt op voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt bepaald op basis van het geïndexeerd contractueel basisloon wanneer geen baremiek basisloon werd vastgesteld of wanneer het contractueel loon hoger is dan het baremiek basisloon.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor deeltijdse werknemers bepaald door het deeltijds loon overeenkomstig de tewerkstellingsbreuk om te rekenen naar voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor werknemers voor wie het basisloon wordt uitgedrukt als uurloon, bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie.
Voor werknemers van wie het basisloon wordt uitgedrukt als dagloon wordt het maandloon in een vijfdagenweek bepaald door het dagloon te vermenigvuldigen met vijfenzestig en te delen door drie.
2° tewerkstellingsbreuk: de verhouding tussen het gemiddeld aantal uren per week gedurende dewelke de werknemer geacht wordt arbeid te verrichten en het gemiddeld aantal uren per week gedurende dewelke de maatpersoon geacht wordt deze arbeid te verrichten;
3° globale werkgeversbijdrage: de som van de basiswerkgeversbijdrage bedoeld in artikel 38, § 3, eerste lid, 1°, 2° of 3°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, en de loonmatigingsbijdrage bedoeld in artikel 38, § 3bis, van dezelfde wet;
4° eerste matigingsperiode: periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad;
5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7, en die eindigt op de dag waarop het in artikel 60 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-385220488e8a6cbcf6a31f8f (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 57. § 1. De bepalingen van dit hoofdstuk zijn van toepassing op de werknemers en de werkgevers verbonden door een arbeidsovereenkomst en op de hiermee gelijkgestelde personen als bedoeld in de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en diens uitvoeringsbesluiten.
§ 2. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de in vast verband benoemde, stagedoende, contractuele en hulppersoneelsleden van de werkgevers van de publieke sector, met name:
1° de administraties en andere diensten van de federale overheid, met inbegrip van het Ministerie van Defensie, de federale politie, de rechterlijke macht, de Raad van State en het Grondwettelijk Hof;
2° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de federale overheid;
3° de autonome overheidsbedrijven die vallen onder het toepassingsgebied van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven en HR Rail;
4° de administraties en andere diensten van de Gemeenschappen en de Gewesten;
5° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de gemeenschappen en de gewesten, de Gemeenschappelijke Gemeenschapscommissie, de Vlaamse Gemeenschapscommissie en de Franse Gemeenschapscommissie;
6° de administraties en diensten van de provincies en gemeenten, evenals de instellingen van openbaar nut en publiekrechtelijke verenigingen onderworpen aan hun toezicht of voogdij, de agglomeraties en federaties van gemeenten en van elke publiekrechtelijke rechtspersoon opgericht en ingericht door of krachtens een wet, een decreet of een ordonnantie;
7° de door de gemeenschappen of de federale overheid gesubsidieerde officiële en vrije onderwijsinrichtingen, met daarin begrepen het universitair onderwijs en de door de gemeenschappen gesubsidieerde officiële en vrije psycho-medico-sociale centra;
8° de verenigingen van openbare besturen of gemengde economie, de verenigingen zonder winstoogmerk en de instellingen van openbaar nut in wiens oprichting of beheer een overwicht van de openbare overheid aanwezig is;
9° de lokale politie;
10° de administratieve rechtscolleges ingesteld krachtens artikel 161 van de Grondwet;
11° de wetgevende vergaderingen en de diensten die ervan afhangen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering.
§ 3. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op:
1° de ministers en Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering, de magistraten van de hoven en rechtbanken en van de Raad van State, de leden van het Rekenhof en het Grondwettelijk Hof en van de Vaste Comités van toezicht op de politie- en inlichtingendiensten;
2° de Gemeenschaps- en Gewestministers, de gewestelijke Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering;
3° de bedienaars van erkende erediensten en de lekenraadgevers die op de begroting van een ministerieel departement zijn ingeschreven;
4° de provinciegouverneurs, de vice-gouverneur van Brabant, de leden van de bestendige deputaties, de arrondissementscommissarissen, en adjunct-arrondissementscommissarissen, de provinciale griffiers, de gewestelijke ontvangers, de burgemeesters en de schepenen, de voorzitters van de Raden voor maatschappelijk welzijn en op het geheel der mandatarissen die genieten van een wedde ten laste van de in paragraaf 2, 2°, 3°, 4° en 6° bedoelde rechtspersonen;
5° de leden van de raad van bestuur, het beheerscomité en andere beheersorganen van de in paragraaf 2, 2°, 3°, 5°, 6° en 8° bedoelde rechtspersonen;
6° de werknemers, werkgevers en hiermee gelijkgestelde personen die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, voor zover zij niet reeds door de paragrafen 1 tot 3, 1° tot 5°, zijn omvat.
```

### programme-act-2026 p-92c633ae72c8adfefd68aa51 (context by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
§ 4. De Koning kan het toepassingsgebied van deze bepaling nader bepalen bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-f213934d6810efc081cd4681 (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.
Om de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast.
Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau Binnen sectoren en ondernemingen die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen.
```

### programme-act-2026 p-4706fdcae1579d7590d21e03 (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 59. § 1. Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Het in het eerste lid vastgestelde grensbedrag van 4000 euro is een vast bedrag dat gedurende de eerste matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer, in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigde loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage, hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de personen bedoeld in artikel 57 die in dienst zijn getreden na de aanvangsdatum van de eerste matigingsperiode, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvangsdatum van de eerste matigingsperiode.
```

### programme-act-2026 p-d42c6588c92330adc657a591 (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 60. § 1. Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in een koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Op de eerste dag van de tweede matigingsperiode wordt het in het eerste lid en het in artikel 58, eerste lid, bedoelde grensbedrag van 4000 euro, gekoppeld aan de spilindex die van kracht is op 1 juni 2026 en wordt het geïndexeerd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
Het overeenkomstig het eerste en tweede lid vastgestelde grensbedrag betreft een vast bedrag dat gedurende de tweede matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigd loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexpercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de in artikel 57 bedoelde personen die na 1 januari 2028 in dienst zijn getreden bij betreffende werkgever, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvang van de tweede matigingsperiode op 1 januari 2028.
§ 7. Wanneer het in artikel 59 beoogde matigingseffect nog niet op 1 januari 2028 werd bereikt voor alle lonen waarop een indexmechanisme van toepassing is, dan wordt de in dit artikel vermelde datum van 1 januari 2028, bij een besluit vastgesteld na overleg in de Ministerraad, telkens vervangen door de datum vastgesteld door de Koning.
```

### programme-act-2026 p-b6ccf84820ed6d103e96b3a9 (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 61. De in artikel 57 bedoelde werkgevers worden voor de toepassing van dit hoofdstuk geacht de wettelijke en reglementaire bepalingen, evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten, waardoor baremieke en reële basislonen gekoppeld worden aan een indexmechanisme, toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd.
```

### programme-act-2026 p-7112f73158e086df0f18ea08 (context by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 55. In dezelfde wet wordt een artikel 28/1 ingevoegd, luidende:
"Art. 28/1. In afwijking van artikel 22 worden de in bewaring gegeven goederen waarvan de in artikel 22, eerste lid, 1° en 2° bedoelde verjaringstermijnen op het moment van de inwerkingtreding van dit artikel zijn verstreken, onmiddellijk aan de Schatkist toegewezen.".
TITEL 3. - Maatregelen met betrekking tot de index
HOOFDSTUK 1. - Loonmatiging door tijdelijke beperking van de aanpassing van de lonen overeenkomstig een indexeringsmechanisme
```

### programme-act-2026 p-385d25ca99d1d9232e71ebd3 (context by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 62. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden voor de loonmatiging bepalen.
```

### programme-act-2026 p-587d581d25b32660052c249d (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e, lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 63. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
HOOFDSTUK 2. - Bijzondere loonmatigingsbijdrage verschuldigd tijdens de eerste en tweede matigingsperiode
```

### programme-act-2026 p-4df8eb6e6b3ae8ca743eaf10 (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e, lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 64. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° globale werkgeversbijdrage: de som van de basiswerkgeversbijdrage bedoeld in artikel 38, § 3, eerste lid, 1°, 2° of 3°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, en de loonmatigingsbijdrage, bedoeld in artikel 38, § 3bis, van dezelfde wet;
2° betalende derde: partij die in naam en voor rekening van de werkgever loon uitbetaalt waarop bijdragen verschuldigd zijn aan de Rijksdienst voor Sociale Zekerheid en dat het voorwerp uitmaakt van indexering, met inbegrip van de Fondsen voor bestaanszekerheid bedoeld bij de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid;
3° referteloon: het basisloon op voltijdse basis bedoeld in artikel 56, eerste lid, 1° :
4° eerste matigingsperiode: periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad;
5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7, en die eindigt op de dag waarop het in artikel 60 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij besluit vastgesteld na overleg in de Ministerraad;
6° indexcijfer: de som van de sedert de aanvang van de betrokken matigingsperiode toegepaste indexeringspercentages overeenkomstig de wettelijke, reglementaire en statutaire bepalingen, de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen;
7° prestatiebreuk a de verhouding tussen de geleverde arbeidsprestaties van de werknemer (factor J) en die van een voltijdse referentiepersoon, bepaald als volgt:
- voor de voltijdse werknemers met onvolledige prestaties: a = J/D;
- voor de deeltijdse werknemers: a = H/U.
De prestatiebreuk a wordt afgerond tot het tweede cijfer na de komma, 0,005 wordt naar boven afgerond, en is steeds kleiner dan of gelijk aan 1;
8° J: het aantal arbeidsdagen bedoeld in artikel 24 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, met uitsluiting van de vakantiedagen voor handarbeiders, en met uitsluiting van de in artikel 3, 5°, van de wet van 16 november 2015 houdende divere bepalingen inzake sociale zaken bedoelde overuren in de horeca-sector en met uitsluiting van de vakantiedagen opgenomen na het vakantiejaar in toepassing van artikel 64, 1° /1, van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
9° H: het aantal voor een deeltijdse werknemer aangegeven arbeidsuren overeenkomstig de factor J;
10° D: het maximumaantal arbeidsdagen voor de betrokken maand in de onderneming en in de betrokken werktijdregeling (werktijdregeling van 5 dagen per week en andere werktijdregeling voor werknemers die gemiddeld meer dan 5 dagen per week werken);
11° U: het aantal arbeidsuren voor de betrokken maand van een voltijdse werknemer die hetzelfde werk in dezelfde onderneming of, bij ontstentenis, in dezelfde sector verricht;
12° voltijdse werknemer met volledige prestaties: de voltijds tewerkgestelde werknemer voor wie J gelijk is aan D;
13° voltijdse werknemer met onvolledige prestaties: de voltijds tewerkgestelde werknemer voor wie J kleiner is dan D;
14° deeltijdse werknemer: de werknemer wiens wekelijkse arbeidsduur lager is dan bij een voltijdse werknemer van dezelfde categorie in dezelfde onderneming en de volgende werknemers, die voor de toepassing van de bepalingen van dit hoofdstuk met deeltijdse werknemers worden gelijkgesteld:
- de werknemers die bij een werkgever gedurende een maand gedeeltelijk voltijds en gedeeltelijk deeltijds zijn tewerkgesteld; en,
- de voltijdse werknemers voor wie de prestaties in uren moeten worden aangegeven bij de Rijksdienst voor Sociale Zekerheid.
```

### recovery-code-art-54 p-2972ee5f2782dd611601d0cd (cited by lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672, lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
§ 7. De in dit artikel bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of aannemer is niet van toepassing wanneer de in artikel 30bis, § 3, of in artikel 30ter, § 2, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, bedoelde hoofdelijke aansprakelijkheid reeds is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
```

### recovery-code-art-54 p-db38d9a6a5ee242177fc6071 (cited by lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672, lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
§ 8. Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in de paragrafen 1 en 2, niet of niet volledig werd verricht, zullen de opdrachtgever die de opdracht geeft om tegen een prijs de in artikel 53, eerste lid, 1°, a, bedoelde werken uit te voeren of te laten uitvoeren, de aannemer bedoeld in artikel 53, eerste lid, 3°, a, alsook iedere tussenkomende onderaannemer, hiervoor hoofdelijk aansprakelijk zijn.
De in het eerste lid vermelde aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van de paragrafen 1 en 2 worden gevorderd, niet of niet volledig heeft betaald.
Ze wordt in getrapte volgorde toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, en in de laatste plaats ten opzichte van de in het eerste lid bedoelde opdrachtgever, wanneer de in het tweede lid vermelde aannemer nagelaten heeft de van hem gevorderde sommen binnen dertig dagen na de betekening van een dwangbevel te vereffenen.
```

### recovery-code-art-54 p-8b1b19126d574efa3707e54d (cited by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
Artikel 54 gewijzigd door artikel 35 van de wet d.d. 10.02.2026 (B.S.: 27.02.2026; Numac: 2026001286). Inwerkingtreding: 09.03.2026
```

### recovery-code-art-54 p-5998899fe58a59894274c8f7 (cited by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
§ 1. De opdrachtgever die, voor de in artikel 53, eerste lid, 1°, vermelde werken een beroep doet op een aannemer die fiscale en niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de schulden van zijn medecontractant.
```

### recovery-code-art-54 p-c321c4a3656fc2aa98f03ac8 (cited by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
§ 2. De aannemer die, voor de in artikel 53, eerste lid, 1°, vermelde werken een beroep doet op een onderaannemer die fiscale en niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de schulden van zijn medecontractant.
```

### recovery-code-art-54 p-1155ca601a8191ea7a48d4f6 (cited by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
§ 3. De artikelen 5.160 tot en met 5.164 van het Burgerlijk Wetboek zijn toepasselijk op de in de paragrafen 1 en 2 bedoelde hoofdelijke aansprakelijkheid.
```

### recovery-code-art-54 p-f0ba965b5ddf336a82b0af03 (cited by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
§ 4. De hoofdelijke aansprakelijkheid wordt beperkt tot 35 percent van de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer, exclusief belasting over de toegevoegde waarde.
Zij kan worden aangewend voor de betaling van de fiscale en niet-fiscale schulden die bestaan op het ogenblik van het afsluiten van de overeenkomst, ongeacht hun datum van vestiging.
```

### recovery-code-art-54 p-d22328da3ac76e998785adc9 (cited by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
§ 5. De in dit artikel vermelde hoofdelijke aansprakelijkheid geldt ook voor de fiscale en niet-fiscale schulden van de vennoten van een vennootschap zonder rechtspersoonlijkheid die optreedt als aannemer of onderaannemer.
```

### recovery-code-art-54 p-ee3900eb7aca95b2eaf67fd9 (cited by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
§ 6. De hoofdelijke aansprakelijkheid bedoeld in dit artikel is eveneens van toepassing op de fiscale en niet-fiscale schulden van de aannemer of onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
```

### recovery-code-art-54 p-aa3280b3d544dc879473d44f (context by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
Art. 54 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### various-fiscal-provisions-act-2026-02-10 p-7539e7e53cab928dfeafc9c6 (context by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
Art. 34. In artikel 1, vijfde lid, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen, gewijzigd bij de wet van 12 maart 2023, worden de woorden "Boek III, Titel III, Hoofdstuk V, Afdeling IV" vervangen door de woorden "boek 5, titel 3, ondertitel 8, hoofdstuk 4".
```

### various-fiscal-provisions-act-2026-02-10 p-3a164d50b13e72f8ea9e37b1 (cited by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
Art. 35. In artikel 54, § 3, van hetzelfde Wetboek, worden de woorden "De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek" vervangen door de woorden "De artikelen 5.160 tot en met 5.164 van het Burgerlijk Wetboek".
TITEL 5. - WIJZIGING VAN DE WET VAN 5 MEI 1865 BETREFFENDE DE LENING TEGEN INTREST
```

### various-fiscal-provisions-act-2026-02-10 p-d9d23e8a432e43a64d4dfe25 (context by lk-b8c62e17-d86d-4673-86d4-9ed69327d93c)

```text
Art. 36. In artikel 2, § 2/2, van de wet van 5 mei 1865 betreffende de lening tegen intrest, ingevoegd bij de wet van 20 november 2022, worden de woorden "artikel 1154" vervangen door de woorden "artikel 5.207".
TITEL 6. - WIJZIGINGEN VAN HET WETBOEK VAN DE BELASTING OVER DE TOEGEVOEGDE WAARDE
```

### programme-act-2022-12-26 p-7a8ba394d30c01cd4d4566f6 (context by lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-d140d99d-3fec-496c-8de5-c319a92e287b)

```text
Art. 36. Elke aannemer en elke onderaannemer zorgt ervoor dat de in artikel 25, � 1, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank.
Elke aannemer en elke onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
Elke aannemer en elke onderaannemer zorgt er voor dat elke natuurlijke persoon die in zijn opdracht activiteiten verricht, het begin en het einde van zijn activiteiten op de arbeidsplaats evenals de rustpauzes registreert op het ogenblik dat deze activiteiten beginnen en dat ze eindigen.
De Koning kan, na advies van de Gegevens-beschermingsautoriteit, de maatregelen, bedoeld in het tweede lid, nader bepalen.
```

### programme-act-2022-12-26 p-bfd190c47798070e3704145e (cited by lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-d140d99d-3fec-496c-8de5-c319a92e287b)

```text
Art. 37. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De aannemer of de onderaannemer die een beroep doet op een zelfstandige, moet zich ervan vergewissen dat deze zelfstandige in het bezit is van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats.
Zo niet dient de aannemer of de onderaannemer er hem een te bezorgen of contractueel te bepalen dat hij de registratie van de zelfstandige zal uitvoeren via een andere registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�.
De aannemer die zelf in persoon onderhouds- en/of reinigingsactiviteiten verricht draagt de verantwoordelijkheid voor het registratiemiddel dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de gegevensbeschermingsautoriteit, bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
Onderafdeling 10. - Verplichtingen ten hoofde van de natuurlijke personen
```

### programme-act-2022-12-26 p-5b3e6ec1dcce75a07c447afe (context by lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-d140d99d-3fec-496c-8de5-c319a92e287b)

```text
Art. 38.Elke natuurlijke persoon bedoeld in artikel 23, 1�, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes te registreren op het ogenblik dat deze activiteiten beginnen en dat ze eindigen.
[1 Elke natuurlijke persoon, bedoeld in artikel 23, 2� en 3�, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden zijn aankomst op en vertrek van de arbeidsplaats te registreren op het ogenblik waarop hij aankomt op de arbeidsplaats en op het ogenblik waarop hij vertrekt van de arbeidsplaats]1.
----------
(1)<W 2026-03-16/16, art. 60, 009; Inwerkingtreding : 11-04-2026>
Onderafdeling 11. - Verplichtingen ten hoofde van de gebruiker
```

### royal-decree-2014-02-11 p-83d021b5b8f853768ab857b0 (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 4. De gegevensbank maakt tegelijk een onmiddellijke registratie mogelijk wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996.
De registratiegegevens moeten zijn overgezonden en het voorwerp hebben uitgemaakt van een ontvangstbewijs naar het registratieapparaat, indien dit apparaat in die mogelijkheid voorziet, op het ogenblik dat de betrokkene de arbeidsplaats betreedt.
```

### royal-decree-2014-02-11 p-b17d1eb01de7807d48c45c01 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Art. 5. Bij ontvangst van de in de artikelen 7 en 8 bedoelde gegevens en de registratie ervan in de gegevensbank vindt een automatische controle plaats zowel wat de vorm als de samenhang betreft.
Na registratie van de gegevens in de gegevensbank stuurt voornoemde Rijksdienst een ontvangstbewijs naar het registratieapparaat, indien dit apparaat in die mogelijkheid voorziet, of naar de andere registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-3f238f838f8bc4529a23abea (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Artikel 1. In artikel 1, eerste lid, van het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen, gewijzigd bij het koninklijk besluit van 22 november 2022, worden de woorden "de door de Gegevensbeschermingsautoriteit vastgestelde veiligheidsstandaarden" vervangen door de woorden "passende technische en organisatorische maatregelen overeenkomstig artikel 32 van de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG".
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-c603c4996ac6e7824e269587 (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Art. 2. In artikel 4 van hetzelfde besluit, worden de woorden "tegelijk" en de woorden "wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996", opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-8277d5f64c7644bb84f890c4 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Art. 3. In artikel 7, 4°, van hetzelfde besluit wordt de laatste zin, die aanvangt met de woorden "Wanneer een registratie" en eindigt met de woorden "te worden meegedeeld.", opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-d5b36c8d95586fed9cdd8a1f (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5° opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-58a882a36626cf89fd8e3060 (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Art. 8. Treden in werking op 1 januari 2027:
1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;
2° dit besluit.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-98b23182f24e79625c7b15d8 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### rsz-checkinatwork-portal p-09f1c32cefff2cab45e67547 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-checkinatwork-portal p-acdc708404197f2bf4df9764 (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Checkinatwork
Info
23/10/2026 ‘Check in at work’: wijzigingen in de toegangsrechten
Op 13/08/2026 heeft de RSZ de zichtbaarheid van de aanwezigheidsregistraties in ‘Check in at work’ aangepast conform de GDPR-regels die van kracht zijn voor de verschillende betrokkenen die in de Aangifte van werken zijn opgenomen. Elke onderneming die aangemeld is als (onder)aannemer in de Aangifte van werken kan de registraties voor de eigen personeelsleden en die van zijn eigen onderaannemers raadplegen en opvolgen.
Voor de opdrachtgevers was er geen consultatietoegang meer voorzien, maar die wordt in de loop van de maand oktober hersteld.
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131 verplicht de aanwezigheidsregistratie IN en OUT voor werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton. Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro.
Check in and out at work is de onlinedienst ter beschikking gesteld door de RSZ, die deze registraties mogelijk maakt.
Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027.
Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren.
Meer informatie volgt binnenkort op de portaalpagina van Check in and out at work.
Checkinatwork is de onlinedienst voor de aanwezigheidsregistratie bij werken in onroerende staat (met uitzondering van schoonmaakactiviteiten en bepaalde activiteiten uit de land- , tuin- en bosbouw die expliciet worden uitgesloten van het toepassingsgebied) de levering van stortklaar beton en activiteiten die behoren tot de vleessector. Het gaat om de registratie van:
iedereen die werken in onroerende staat uitvoert (met uitzondering van schoonmaakactiviteiten) op een werkplaats waarvan de totale kost gelijk is aan of hoger is dan een specifiek drempelbedrag, en
iedereen die activiteiten uitvoert in verband met vleesbereidingen of vleesproducten en het slachten of uitsnijden van hoefdieren, gevogelte en konijnen in inrichtingen onderworpen aan de erkenning (erkenningen, toelatingen en voorafgaande registraties) van het Federaal Agentschap voor de Veiligheid van de Voedselketen (FAVV).
Via Checkinatwork registreren werkgevers en aannemers de aanwezigheid van hun eigen werknemers, van hun onderaannemers en van hun zelfstandige onderaannemers. De werknemers of zelfstandige onderaannemers kunnen zich ook zelf in het systeem aanmelden.
De registratie moet dagelijks gebeuren, en wel vóór de persoon die de werken uitvoert aan het werk gaat.
De werkplaatsen die vallen onder de verplichte aanwezigheidsregistratie via Checkinatwork moeten aangegeven zijn in de Aangifte van werken.
Verbeteringen in Checkinatwork
Release note versie 1.13 (06/02/2020) Release note versie 1.12 (20/06/2019) Release note versie 1.11 (09/11/2017) Release note versie 1.10 (25/07/2017) Release note versie 1.8 (30/08/2016) Release note versie 1.7 (17/12/2015) Release note versie 1.6 (01/09/2015) Release note versie 1.5 (15/05/2015) Release note versie 1.4 (16/12/2014) Release note versie 1.3 (28/08/2014)
Go!
```

### rsz-checkinatwork-portal p-28b27154dc40c3df74ea3f01 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Checkinatwork
```

### rsz-dmfa-check-in-at-work p-8230046f85589b2e80adcbae (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Nieuwe "Maatregelen tot reorganisatie van de arbeidstijd"
De nieuwe "Arbeidstijdgegevens"
De nieuwe "Bezoldigingscode"
Loondata-transfer - transfert de données salariales (LTDS)
Context
Pilootproject Flexi-jobs
Het Fonds Sociale Maribel van de Overheidssector
Algemeenheden
Betrokken werkgevers
Bedrag van de financiële tussenkomst
Procedure en te realiseren bijkomende tewerkstelling
Modaliteiten
Opleidingsprojecten tot zorg- en verpleegkundigen
Andere opdrachten
Varia
Contact
Attesten
Schuldvorderingen
Toezicht
Trillium
```

### rsz-dmfa-check-in-at-work p-1525ce967fc7662bf0065994 (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Administratieve instructies RSZ - 2026/4
De verplichtingen
```

### rsz-dmfa-check-in-at-work p-04e791e223909a40d165830a (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Checkinatwork
Er geldt een verplichte online aanwezigheidsregistratie voor elke dag waarop werken in onroerende staat, de levering van stortklaar beton en activiteiten die behoren tot de vleessector uitgevoerd worden. Via Checkinatwork moeten werkgevers en aannemers dagelijks en voorafgaand aan deze activiteiten de aanwezigheid registreren van hun eigen werknemers, van hun onderaannemers en van hun zelfstandige onderaannemers.
Meer bepaald gaat het dus om de registratie van:
iedereen die werken in onroerende staat uitvoert (met uitzondering van schoonmaakactiviteiten en bepaalde activiteiten uit de land-, tuin- en bosbouw die expliciet worden uitgesloten van het toepassingsgebied) op een werkplaats waarvan de totale kost gelijk is aan of hoger is dan een specifiek drempelbedrag, en
iedereen die activiteiten uitvoert in verband met vleesbereidingen of vleesproducten en het slachten of uitsnijden van hoefdieren, gevogelte en konijnen in inrichtingen onderworpen aan de erkenning (erkenningen, toelatingen en voorafgaande registraties) van het Federaal Agentschap voor de Veiligheid van de Voedselketen (FAVV).
De werkplaatsen binnen het toepassingsgebied van de verplichte aanwezigheidsregistratie via Checkinatwork moeten ook aangegeven worden in de 'Aangifte van werken'.
Meer informatie over het gebruik van Checkinatwork en het toepassingsgebied vindt u terug op de volgende webpagina: https://www.socialsecurity.be/site_nl/employer/applics/checkinatwork/index.htm
Gebruikersreglement voor ondernemingenVoorwaarden voor het hergebruikPersoonsgegevensCookiebeleidToegankelijkheidsverklaring
© socialezekerheid.be
```

### rsz-dmfa-check-in-at-work p-6ef7f2c3988df4afdd6dae3d (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
search_nav
Zoekcriteria
Zoeken
Naar boven
```

### liantis-checkinatwork-postponement-2026-09-11 p-11c7b10b1ca25d1f0689c960 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Uitstel uitbreiding verplichte aanwezigheidsregistratie bij werken in onroerende staat
De uitbreiding van de verplichte aanwezigheidsregistratie (IN én OUT) bij werken in onroerende staat wordt uitgesteld. Eerder was voorzien dat de nieuwe regels vanaf 1 januari 2027 zouden gelden, maar intussen heeft de RSZ bevestigd dat de inwerkingtreding wordt verschoven naar 1 april 2027.
2 minuten leestijd 11 september 2026
```

### liantis-checkinatwork-postponement-2026-09-11 p-21f732a0a8e2cc773b8ef4da (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Wat verandert er ook alweer?
De Programmawet van 30 mei 2026 voert voor bouwwerkzaamheden in onroerende staat (met uitzondering van schoonmaakactiviteiten, want daar geldt dit al) een systeem van verplichte aanwezigheidsregistratie in bij aankomst én vertrek. De verplichting geldt op tijdelijke of mobiele bouwplaatsen waar de totale waarde van de werken minstens 500.000 euro exclusief btw bedraagt.
Daarbij zal het niet langer mogelijk zijn om personen vooraf te registreren. De registratie moet gebeuren op het moment dat de betrokkene de werf betreedt en opnieuw wanneer hij de werf verlaat. Het gaat dus om een verstrenging. De verplichting geldt niet alleen voor werknemers, maar ook voor zelfstandigen en onderaannemers.
```

### liantis-checkinatwork-postponement-2026-09-11 p-f6c14bf57f398e5839c4c493 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Waarom dit uitstel?
Volgens de RSZ is het uitstel bedoeld om voldoende tijd te bieden voor de verdere ontwikkeling en uitrol van de nodige toepassingen en om ondernemingen de kans te geven zich praktisch voor te bereiden op de nieuwe verplichtingen.
```

### liantis-checkinatwork-postponement-2026-09-11 p-7f9e5914699349f4138ce20a (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Wat betekent dit voor werkgevers?
Tot en met 31 maart 2027 blijft het huidige systeem van aanwezigheidsregistratie van toepassing. Werkgevers, aannemers en onderaannemers krijgen zo drie maanden extra om hun registratieprocessen, interne afspraken en eventuele technische oplossingen af te stemmen op de nieuwe IN- en OUT-registratieverplichting. Vanaf 1 april 2027 zullen de nieuwe regels effectief van kracht worden.
```

### liantis-checkinatwork-postponement-2026-09-11 p-b9e15aa6f19403b036ecdf39 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Vragen?
Heb je hier vragen over? Aarzel dan niet om ons te contacteren.
```

### rsz-ciao-employer-page p-0641e6d451465f0caf204963 (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Wat houdt de registratie in Check in and out at work precies in?
De verantwoordelijkheid voor de registratie ligt zowel bij u als ondernemer die iemand aan het werk zet, als bij de persoon die het werk uitvoert.
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. De registratie kan niet op voorhand gebeuren.
Er zijn twee soorten registraties: in en out. Het moment waarop de registraties precies moeten gebeuren, zal afhangen van het werk dat wordt uitgevoerd.
```

### rsz-ciao-employer-page p-1bf8629313e90e92cfb2937d (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Vanaf 1 april 2027 wordt deze verplichte aanwezigheidsregistratie uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton, voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag, exclusief btw, gelijk is aan of hoger is dan 500.000 euro.
Er zal een ‘in’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert op de werkplaats aankomt. Er zal een ‘out’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert de werkplaats verlaat. Rustpauzes moeten niet geregistreerd worden.
```

### rsz-ciao-employer-page p-73690db743d47a0ba420829d (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Informeer uw medewerkers
Breng uw medewerkers op de hoogte van de verplichting tot registratie en de manier waarop ze zich kunnen registreren:
Brochure voor medewerkers .pdf - Nieuw venster
Poster 1 voor de werkplaats .pdf - Nieuw venster
Poster 2 voor de werkplaats .pdf - Nieuw venster
```

### rsz-ciao-employer-page p-c43acfdf6305fef06f305ec1 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
inhoud
Wat houdt de registratie in Check in and out at work precies in?
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Aanwezigheidsregistratie voor schoonmaakactiviteiten
```

### rsz-ciao-leaflet-construction p-4edcc0eb2095a8d3b70bae2e (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Vanaf 1 april 2027 wijzigt de registratie Hoe doe je dat?
van aanwezigheden voor wie werken in
Je kunt je aanwezigheid op twee manieren registreren.
onroerende staat uitvoert of stortklaar beton
levert. Vanaf die datum moet je zelf, in ‘real 1. Met een smartphone
time’, je aanwezigheid op de werkplaats
Als je werkgever vraagt dat je je registreert met een
registreren. smartphone, heb je drie mogelijkheden:
• Je gaat naar de eigen app van je werkgever, waar je je
Dat doe je gemakkelijk en snel via een
aanwezigheid registreert.
smartphone of een toepassing van je
• Je krijgt van je werkgever een QR-code of een weblink.
werkgever. Die brengt je naar Check in and out at work, waar je je
aanwezigheid registreert.
• Je gaat zelf naar de onlinedienst Check in and out
at work, waar je de nodige gegevens invult en de
Waarom moet je dit doen? registratie uitvoert.
Met deze verplichting wil de overheid weten wie er op de Hou wel rekening met het volgende:
werkplek aanwezig is in het kader van de veiligheid van • Bij de laatste twee mogelijkheden moet je je
```

### rsz-ciao-leaflet-construction p-adb995d376d6050a86c68b41 (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
de werkplek en om sociale fraudebestrijding efficiënter aanmelden met Itsme of de MyGov app. Installeer dus
te maken. zeker één van deze apps. Niet-Belgen melden zich aan
via eIDAS of e-mail TOTP.
• Activeer de geolocatie op de smartphone.
Wanneer moet je je registreren? 2. Met je badge of een ander middel
Je werkgever kan er ook voor kiezen om de registratie
Je moet registreren wanneer je: automatisch uit te voeren als je je registreert met je
• aankomt op de werkplaats (IN) badge of met een ander middel van je werkgever.
Voer je werken in onroerende • de werkplaats verlaat (OUT)
staat uit of lever je stortklaar Je moet je aanwezigheid onmiddellijk en ter plaatse
(in ‘real time’) registreren.
beton?
Meer informatie
Dan moet je vanaf 1 april 2027 Twijfel je ergens over?
Wie doet wat? Neem dan zeker contact op met je werkgever.
zelf je aanwezigheid op de
Je registreert je aanwezigheid in Als je deze informatie graag met wat meer
werkplek registreren, in real een onlinedienst van de overheid: details naleest, scan dan de code of bezoek
checkinandout.fgov.be.
time. Check in and out at work.
```

### rsz-ciao-leaflet-construction p-e269421b5f32aa4a895c40c4 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Vraag aan je werkgever hoe je
de registratie uitvoert.
Jij kunt je registratie nakijken
en je werkgever kan dat ook.
FEDERALE OVERHEIDSDIENST
Werkgelegenheid, Arbeid
en Sociaal Overleg
Check in and out at work
```

### hrpbw-advice-281-check-out-construction p-b3433341fcc687975bc0415e (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
FEDERALE OVERHEIDSDIENST
WERKGELEGENHEID, ARBEID EN
SOCIAAL OVERLEG
------
Hoge Raad voor Preventie en Bescherming
op het werk
------
Advies nr. 281 van 2 juni 2026 over het ontwerp van koninklijk besluit tot wijziging van het koninklijk
besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid,
31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4
augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel
13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op
tijdelijke of mobiele bouwplaatsen (D299).
I. VOORSTEL EN MOTIVERING
Bij brief van 1 april 2026 hebben de Minister van Consumentenbescherming, Sociale Fraude-bestrijding,
Personen met een handicap en Gelijke Kansen en de Minister van Werk, het ontwerp van koninklijk besluit
(OKB) tot wijziging van het koninklijk besluit tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste
lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus
1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van
27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele
```

### hrpbw-advice-281-check-out-construction p-3b680f377d402f932ce39af3 (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
bouwplaatsen overgemaakt met de vraag hierover een advies te geven.
Toelichting betreffende het ontwerp van koninklijk besluit (hieronder OKB)
Dit OKB houdt rechtstreeks verband met Titel 6 “Strijd tegen sociale fraude”, Hoofdstuk 1 “Wijzigingen
betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen”, van de programmawet van 30 mei
2026 (B.S. van 1 juni 2026), meer bepaald de wijziging van de wet van 4 augustus 1996 betreffende het welzijn
van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot
invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen.
Het OKB brengt terminologische wijzigingen aan in het KB van 11 februari 20141, teneinde het aan te passen
aan de wijzigingen die werden ingevoerd door de programmawet.
Verder geeft het OKB uitvoering aan het federaal regeerakkoord 2025–2029 (p. 27), dat voorziet in de invoering
van een verplichte registratie bij het verlaten van de werf, naar het voorbeeld van hetgeen reeds werd beslist voor
de schoonmaak- en verhuissector, met als doel sociale dumping te bestrijden en de veiligheid op de werven te
verhogen.
Naast de invoering van de “OUT”-registratie werd ook het basisprincipe gewijzigd. Voortaan is het niet langer
mogelijk dat de registratie vooraf door de werkgever gebeurt. De uitgebreide registratie moet voortaan in real
time worden uitgevoerd door de betrokken persoon zelf, op de arbeidsplaats, bij het begin en het einde van de
activiteit.
1 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en
31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van
```

### hrpbw-advice-281-check-out-construction p-14d60db53a48869ba5d70323 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele
bouwplaatsen
-2-
De nieuwe maatregel past in het kader van de optimalisering van de strijd tegen sociale fraude en oneerlijke
concurrentie, en beoogt tevens de veiligheid op de arbeidsplaats te verbeteren.
De Nationale Arbeidsraad (NAR) heeft over het voorontwerp van wet en dit OKB reeds zijn advies verstrekt op
21 oktober 2025 (zie advies nr. 2.465).
Gelet op de hoogdringendheid, gemotiveerd door:
- het feit dat de maatregel intrinsiek verbonden is met de programmawet;
- het feit dat de juridische modaliteiten van de maatregel zo spoedig mogelijk duidelijk moeten worden
vastgesteld, zodat, met het oog op de rechtszekerheid, de betrokken werknemers kennis kunnen nemen van
de maatregel en deze zo snel mogelijk kunnen toepassen,
wordt het advies gevraagd binnen een termijn van 2 maanden.
Behandeling van het ontwerp van koninklijk besluit binnen de Hoge Raad en zijn organen
Het ontwerp van koninklijk besluit (OKB) werd op 19 mei 2026 aan het uitvoerend bureau voorgelegd (PPT/PBW
– D299 – BE1951).
De leden van het uitvoerend bureau hebben tijdens de vergadering van het uitvoerend bureau van 19 mei 2026
besloten om, gelet op de hoogdringendheid, hun eventuele bemerkingen en aanvullingen op het voorontwerp van
advies op elektronische wijze te bezorgen aan het secretariaat van de Hoge Raad tegen uiterlijk 27 mei 2026 en
vervolgens het ontwerp van koninklijk besluit ter advies voor te leggen aan de plenaire vergadering van de Hoge
```

### nar-advice-2465-attendance-registration p-0cd5d89b427aa9ac3351b9ae (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
fende tijdelijke of mobiele bouwplaatsen van de wet van 4 augustus 1996 betreffende
het welzijn van de werknemers bij de uitvoering van hun werk (hierna: "wet van 4
augustus 1996") gewijd is aan het aanwezigheidsregistratiesysteem.
In concreto bepaalt artikel 31ter van de wet van 4 augustus 1996 dat de aanwezig-
heidsregistratie moet gebeuren hetzij op de bouwplaats door middel van een elektro-
nisch aanwezigheidsregistratiesysteem, hetzij door middel van een andere automa-
tische registratiewijze die met name een voorafgaande registratie mogelijk maakt.
Advies nr. 2.465 2
De Raad stelt vast dat het systeem voor aanwezigheidsregistratie op tijdelijke of mo-
biele bouwplaatsen (check-IN), dat sinds 2014 van toepassing is, verloopt via een
onlinedienst met de naam "Checkinatwork".
Hij wijst er hierbij op dat de geplande hervorming tot doel heeft dat systeem uit te
breiden tot de verplichte registratie bij het verlaten van de bouwplaats (check-OUT)
en stelt vast dat het voorontwerp van wet de artikelen 31ter tot 31septies van de wet
van 4 augustus 1996 aanpast om een verplichte registratie bij het verlaten van een
tijdelijke of mobiele bouwplaats in het aanwezigheidsregistratiesysteem op te nemen.
De Raad stelt in dit verband vast dat artikel x van het voorontwerp van wet artikel
31ter, § 2, van de wet van 4 augustus 1996, dat betrekking heeft op de gegevens die
in het registratiesysteem moeten worden opgenomen, aanpast. Hij merkt op dat arti-
kel 31ter, § 2, eerste lid, 6°, dat betrekking heeft op het tijdstip van de registratie,
```

### nar-advice-2465-attendance-registration p-8945046442ec80d69e8d90cc (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
wordt vervangen door "het tijdstip van de registratie van elke aankomst op de tijdelijke
of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats".
Hij merkt ook op dat artikel x+3 van het voorontwerp van wet artikel 31sexies, § 1,
van diezelfde wet aanpast, dat voorziet in de verplichting voor elke persoon die zich
aanbiedt op een tijdelijke of mobiele bouwplaats, om onmiddellijk zijn aanwezigheid
op de bouwplaats te registreren. Met de hervorming zou de registratieplicht moeten
worden nageleefd bij elke aankomst op en bij elk vertrek van de bouwplaats.
De Raad maakt bovendien uit de toelichtingen van de vertegenwoordiger van de mi-
nister belast met Sociale Fraudebestrijding op dat de aanwezigheidsregistratie in
realtime moet gebeuren, zowel bij de check-IN als bij de check-OUT.
Uit die toelichtingen blijkt ook dat de nieuwe maatregel een aanwezigheidsregistra-
tiesysteem is, en in geen geval een arbeidstijdregistratiesysteem.
Verder werd gepreciseerd dat de maatregel geen wijzigingen aanbrengt aan het toe-
passingsgebied van de aanwezigheidsregistratie. Hij wijzigt evenmin de voor het re-
gistratiesysteem vereiste drempel van 500.000 euro exclusief btw voor werken in on-
roerende staat.
Volgens de hierboven vermelde toelichtingen zou de nieuwe maatregel bovendien
technologisch neutraal moeten zijn en tot een administratieve vereenvoudiging moe-
ten leiden.
De Raad werd er ook op gewezen dat de nieuwe regel het mogelijk zou moeten ma-
```

### nar-advice-2465-attendance-registration p-1f4a58d40d77313b6530b667 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
ken een verband te leggen met de 183-dagenregel, volgens welke beroepsinkomsten
worden belast in het land van verblijf van de betrokken werknemer, op voorwaarde
dat hij minder dan 183 dagen in het land van tewerkstelling verblijft.
Advies nr. 2.465 3
Hij merkt bovendien op dat de hervorming uiterlijk op 1 januari 2027 in werking treedt.
2.1.2 Afschaffing van de voorafgaande registratie
De Raad stelt vast dat de aanwezigheidsregistratie ook kan gebeuren door middel
van een voorafgaande registratie.
```

### news-construction-check-out-2026-02-14 p-86fb15875223b8fe6e2ff18a (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Verplichting inzake elektronische registratie bij het verlaten van een bouwplaats
14 februari 2026. Hoort bij Ministerraad van 13 februari 2026
De ministerraad keurt een ontwerp van koninklijk besluit goed dat de elektronische registratie van werknemers bij het verlaten van een tijdelijke of mobiele bouwplaats verplicht.
Naar analogie met de aanwezigheidsregistratie voor onderhouds- en reinigingsactiviteiten en voor verhuisactiviteiten voert het voorontwerp van programmawet een verplichte OUT-registratie voor bouwwerkzaamheden in onroerende staat in.
Naast de reeds bestaande registratie bij aankomst op de bouwplaats wordt nu ook een registratie bij vertrek verplicht. De registratie moet onmiddellijk en ter plaatse gebeuren. Op die manier kan op elk ogenblik de reële aanwezigheid van de betrokken personen geverifieerd worden.
Het ontwerp van koninklijk besluit wordt ter advies voorgelegd aan de Gegevensbeschermingsautoriteit, de Hoge Raad voor Preventie en Bescherming op het werk, en de Raad van State.
Ontwerp van koninklijk besluit tot wijziging van het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen
Gepubliceerd door FOD Kanselarij van de Eerste Minister - algemene directie Externe Communicatie
```

### rsz-checkinatwork-rest-user-guide-1-4 p-a963f7f824dae890095d9816 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Dagelijks wordt een batchverwerking uitgevoerd waarbij de opmerkingen van registraties met status FAILED
opnieuw worden geëvalueerd volgens onderstaande termijnen.
Tijd na het aanmaken van
Frequentie van oproepen om opmerkingen op te halen
de aanwezigheid
Eén enkele oproep om de 5 seconden zolang de status van de opmerking
PENDING is. Als de geldigheid (validity) staat op:
van 0 tot 1 minuut • FAILED: de opmerkingen zullen niet meer veranderen tot de
volgende dag, omdat ze zijn verwerkt
• VALIDATED: de opmerkingen zullen niet meer veranderen omdat de
aanwezigheid als geldig beschouwd wordt
Eén enkele oproep. De opmerkingen zullen niet meer worden verwerkt tot
Op dag D + 1 de volgende batch (op dag D + 7), en alleen als de geldigheid van de
aanwezigheid FAILED is.
Eén enkele oproep. De opmerkingen worden pas weer verwerkt bij de
Op dag D + 7 volgende batch (op dag D + 30), en alleen als de geldigheid van de
aanwezigheid FAILED is.
Eén enkele oproep. De opmerkingen worden niet opnieuw verwerkt tot de
Op dag D + 30 volgende batch (op dag D + 90), en alleen als de geldigheid van de
aanwezigheid FAILED is.
```

### rsz-checkinatwork-rest-user-guide-1-4 p-1926ae2ebd268f41dcf50512 (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Eén enkele oproep. De opmerkingen worden niet meer verwerkt, en alleen
Op dag D + 90
als de geldigheid van de aanwezigheid FAILED is.
Versie 1.4 14
Technische documentatie
RegisterInBulk
Beschrijving
De methode registerInBulk maakt het mogelijk om een of meerdere aanwezigheden te creëren (tot 200 per
aanvraag) met de volgende voorwaarde: de registraties moeten in real time plaatsvinden; registraties met
een vertraging van meer dan 10 minuten worden niet aanvaard. Deze aanwezigheden worden vervolgens
asynchroon verwerkt door Check in and out at work.
Aanvraag
HTTP POST /presenceRegistrations/registerInBulk
Body
De body van het verzoek moet een lijst van ‘presence’-objecten bevatten, vergelijkbaar met deze :
{
"items": [
{...},
{...}
]
```

### rsz-checkinatwork-rest-user-guide-1-4 p-8f50e2c9980143797eee9e2d (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
}
Elk object moet overeenkomen met de onderstaande beschrijving:
Naam van de eigenschap Type waarde Verplicht Beschrijving
De datum waarop de IN of OUT heeft
plaatsgevonden, in ISO 8601-
standaardformaat:
string <date- YYYY-MM-DDTHH:MM:SSZ
registrationDate Ja
time>
• YYYY-MM-DD voor de datum
• HH:MM:SS voor het uur
• Z om de zone of tijdzone weer te geven
waarin de datum wordt gegeven
string Het Rijksregisternummer (INSZ) van de werker die
ssin Ja
<^\d{11}$> de IN of OUT heeft gedaan
Versie 1.4 15
Het type aanwezigheid :
• IN: begin van een prestatie of einde van
string ["IN",
```

### rsz-checkinatwork-rest-user-guide-1-4 p-4717a5e587848c87d19fb144 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Dit onderdeel richt zich tot softwareleveranciers die hun diensten wensen aan te bieden aan ondernemingen die
onder Check in and out at work vallen.
Gebruiksscenario: registraties verzenden
Wanneer een softwareoplossing uitsluitend wordt gebruikt om aanwezigheidsregistraties naar de Sociale
Zekerheid te verzenden, volstaat het certificaat van de softwareleverancier.
Gebruiksscenario: registraties raadplegen
Wanneer een softwareoplossing eveneens de raadpleging van aanwezigheidsregistraties of bijhorende
opmerkingen aanbiedt, moet het certificaat van de klant worden gebruikt.
In dat geval moet de klant:
• een self-signed certificaat genereren;
Versie 1.4 7
• dit certificaat registreren in Channel Management;
• de omgeving waarop de toepassing wordt gehost ter beschikking stellen.
Versie 1.4 8
Asynchroniteit
De berekening van de opmerkingen die gekoppeld zijn aan een aanwezigheidsregistratie gebeurt niet synchroon.
Voor deze berekening zijn controles nodig waarbij verschillende systemen en diensten van de Sociale Zekerheid
betrokken zijn.
Daarom maakt de REST-webservice PresenceRegistration een onderscheid tussen:
• het registreren van aanwezigheden;
```

### rsz-checkinatwork-rest-user-guide-1-4 p-eefa8d21888b7ebcdd0a1e58 (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
• het raadplegen van aanwezigheden en hun opmerkingen.
Standaardverloop
Creatie
• De gebruiker moet het creatie-endpoint gebruiken om de aanwezigheden in te dienen.
(/presenceRegistrations/registerInBulk)
• Vervolgens ontvangt u één van de volgende codes:
o 200: in dit geval bevat het antwoord evenveel objecten als aanwezigheidsregistraties die
door de gebruiker zijn aangemaakt. Voor elke registratie bevat het bijbehorende object twee
elkaar uitsluitende eigenschappen :
▪ createdPresenceRegistration: deze eigenschap beschrijft de gecreëerde
aanwezigheidsregistratie. Er moet worden opgemerkt dat de eigenschap 'remarks'
leeg is. Zoals eerder vermeld, is de verwerking van opmerkingen asynchroon.
Daarom worden opmerkingen nog niet berekend bij het aanmaken van de
aanwezigheidsregistratie in Check in and out at work. Als deze eigenschap leeg is,
geeft dit aan dat er een fout is opgetreden bij het creëren van de aanwezigheid.
Deze fout wordt beschreven in de eigenschap ‘notCreatedPresenceRegistration’.
▪ notCreatedPresenceRegistration: als deze eigenschap niet leeg is, geeft dit aan dat
er een fout is opgetreden bij het creëren van de aanwezigheid. Het probleem wordt
beschreven in de eigenschappen van dit object:
▪ ‘presenceRegistrationSubmitted’: zoals de naam al aangeeft, bevat deze
```

### rsz-checkinatwork-rest-user-guide-1-4 p-7d46518d74d570e5539cca33 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
eigenschap de aanwezigheidsregistratie zoals deze door de gebruiker is
ingediend. Deze aanwezigheid bevat dus één (of meerdere) fout(en),
beschreven in de eigenschap ‘errorList’.
▪ ‘errorList’: bevat een lijst met fouten die de redenen beschrijven waarom de
registratie niet kon worden aangemaakt. Het is dus nodig om de vermelde
fouten te corrigeren en alleen de foutieve aanwezigheden opnieuw in te
dienen.
Versie 1.4 9
o 400, 401, 403 …: De server kan het verzoek niet verwerken. De oorzaak ligt bij de Client. Er
kunnen twee oorzaken zijn:
▪ Non-conformiteit met openAPI. Enkele voorbeelden zijn:
▪ Het NISS-nummer heeft niet het juiste formaat.
▪ Voorbeeld van foutcode wanneer een extra cijfer aan het einde
van een NISS toegevoegd wordt : "[Path '/items/0/ssin']
ECMA 262 regex \"^\\d{11}$\" does not match input string \"904101
963209\"" .
▪ Betekenis : een NISS-nummer moet altijd exact 11 tekens hebben
(nvdr : in dit voorbeeld zijn er 12 tekens).
▪ De referte aangifte (Catena) heeft niet het juiste formaat.
▪ Voorbeeld van foutcode wanneer er 2 streepjes zijn toegevoegd aan
```

### rsz-checkinatwork-webservice-page p-476d8af9648181a65eddddf6 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Stappen voorafgaand aan de integratie van de REST-webservice
Zoals bij elke REST-API (Representational State Transfer API), moet u vóór de integratie van de REST-webservice in uw IT-systeem een aantal stappen doorlopen:
Registreer uw onderneming op dit portaal en stel een Hoofdtoegangsbeheerder aan.
Configureer het REST-kanaal in Chaman.
Vraag een toegangstoken aan.
Gebruik het toegangstoken voor de oproepen.
Raadpleeg de REST Documentation-website (in het Engels) Nieuw venster voor technische informatie over deze stappen.
```

### rsz-checkinatwork-webservice-page p-b98d0f43702bce13aae722c8 (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
REST-webservice van Check in and out at work
Met de REST-webservice van Check in and out at work integreert u het beheer van de aanwezigheden gemakkelijk in uw bestaande systeem. Met de REST-webservice kunt u:
de aanwezigheid van werknemers registreren
de aanwezigheden van werknemers en eventuele opmerkingen raadplegen
De aanwezigheden moeten onmiddellijk en ter plaatse (in ‘real time’) geregistreerd worden. Daarna voert het systeem een asynchrone verwerking uit om eventuele opmerkingen bij deze registraties op te zoeken. Na enkele ogenblikken zijn de resultaten van de verwerking beschikbaar voor raadpleging.
```

### rsz-checkinatwork-webservice-page p-b9be1eb694a99ac4497683a7 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Versies van de REST-webservice voor Check in and out at work
Versie 1.4.1
Documentatie OpenAPI 1.4.1 .zip - Nieuw venster
Handleiding
Gebruikershandleiding REST-webservice .pdf - Nieuw venster
```

### rsz-checkinatwork-procedures-v5 p-b76043a35b1691c05c290d6d (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
beschikbaar. geen aanwezigheidsregistratie meer uit te
voeren voor de duur van de niet-
beschikbaarheid. Die moet wel verifieerbaar
zijn.
De medewerker is de smartphone vergeten of In dat geval kan er geen
de batterij is leeg. aanwezigheidsregistratie gebeuren. De
betrokken persoon riskeert een sanctie bij een
mogelijke controle.
1
CIaO – Procedure v5.0
Gedetailleerde procedure
1. Als medewerkers zich registreren via een systeem dat afkomstig is van een
softwareleverancier (Track & Trace, badgelezer, ERP-planningstool ...), neem dan eerst
contact op met uw leverancier. Ga na of het probleem niet veroorzaakt wordt door de
software en of de leverancier het kan oplossen. Als het probleem veroorzaakt wordt door de
software en uw leverancier kan het niet verhelpen, gaat u over naar stap 2.
2. Probeer om uw medewerkers de registratie via een ander kanaal in orde te laten brengen
(onlinedienst via desktop of mobiel). Bent u een onderaannemer? Bespreek dan op
voorhand, wanneer u met uw medecontractant afspraken maakt over het registratiemiddel,
dat het kanaal kan wijzigen wanneer het afgesproken middel niet bruikbaar blijkt te zijn.
```

### rsz-checkinatwork-procedures-v5 p-247a43fafc1c1c262ba9acf9 (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
3. Lukt de registratie via geen enkel kanaal? Als het probleem niet veroorzaakt wordt door u of
door middelen die u ter beschikking stelt, maar te wijten is aan de infrastructuur
(bijvoorbeeld: elektriciteitspanne, internet buiten dienst ...), dan zijn de medewerkers
vrijgesteld van de verplichting om op dat moment aanwezigheden te registreren. De reden
die u inroept om geen aanwezigheden te laten registreren kan eventueel geverifieerd
worden door de bevoegde diensten. Eens het technisch defect verholpen is, moeten de
medewerkers zich bij het eerstvolgende registratiemoment (begin of einde van het werk)
registreren.
2. De werknemer is vergeten de aanwezigheidsregistratie uit te voeren
In dat geval is er geen aanwezigheidsregistratie gebeurd. Deze situatie kan niet rechtgezet
worden.
3. De werknemer heeft zich vergist bij het uitvoeren van de registratie en/of u ziet
opmerkingen in de onlinedienst
Onderstaande tabel geeft alle opmerkingen weer die de onlinedienst Check In and Out at
Work kan genereren. U kunt die in de onlinedienst consulteren.
Raadpleeg de tabel om te weten welke actie u bij welke opmerking moet ondernemen. Slechts
in enkele gevallen kan u aan de RSZ een aanpassing van registraties aanvragen, door het
invullen van het webformulier waar in de tabel naar wordt verwezen.
2
CIaO – Procedure v5.0
```

### rsz-checkinatwork-procedures-v5 p-7844157eba2b4cd8fa7607ba (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Tabel met opmerkingen, oorzaken en acties
Opmerking in de onlinedienst Oorzaak van de opmerking Te ondernemen actie
Controleer of het om een
werknemer van uw
De Dimona-aangifte werd niet onderneming gaat. Is dat het
correct ingevuld. Er werd geen geval, doe dan de Dimona-
1. Er bestaat geen relatie tussen
aangifte ingediend, of de aangifte of pas ze aan. Is dat
de werknemer en de
werknemer registreerde zich niet het geval, dan registreerde
onderneming
voor de verkeerde de werknemer zich voor de
onderneming. verkeerde onderneming. Meld
deze situatie binnen de 30
dagen via het webformulier.
Controleer of het om een
werknemer van uw
De Dimona-aangifte werd niet onderneming gaat. Is dat het
correct ingevuld. Er werd geen geval, doe dan de Dimona-
2. De relatie tussen de
```

### chamber-doc-56-1378-001-programme-act-bill p-0eec6baacefd0a3f7f8bf0aa (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Art. 118 Art. 118
Dit artikel verduidelijkt het principe dat de gegevens Cet article clarifie le principe selon lequel les données
van de aanwezigheidsregistratie onmiddellijk moeten de présence doivent être immédiatement transmises à
worden doorgestuurd naar de gegevensbank. De (on- la base de données. Le (sous) entrepreneur prend les
der)aannemer dient de nodige maatregelen te nemen mesures nécessaires à ce que chaque personne puisse
opdat elke persoon die in zijn opdracht de arbeidsplaats s’enregistrer avant de pénétrer ou de quitter, pour son
betreedt en verlaat zich kan registreren. compte, sur le chantier temporaire ou mobile.
```

### chamber-doc-56-1378-001-programme-act-bill p-cc1ac5656cb7c8a297212a25 (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Art. 119 Art. 119
Overeenkomstig artikel 31sexies Welzijnswet moet elke Conformément à l’article 31sexies de la loi sur le
natuurlijke persoon die zich aanbiedt op een tijdelijke of bien-être des travailleurs, toute personne physique qui
mobiele bouwplaats onmiddellijk zijn aanwezigheid op se présente sur un chantier temporaire ou mobile doit
de bouwplaats registreren. Deze bepaling wordt aange- immédiatement enregistrer sa présence sur le chantier.
past vanwege de uitbreiding tot de verplichte registratie Cette disposition est modifiée en raison de l’extension
bij het verlaten van de bouwplaats (check-OUT) en het de l’enregistrement obligatoire au départ du chantier
afschaffen van de anticipatieve registratiemogelijkheid. (check-OUT) et de la suppression de la possibilité
Voortaan moeten betrokkenen hun aanwezigheid op de d’enregistrement anticipé. Désormais, les personnes
bouwplaats bij elke aankomst en bij elk vertrek in real concernées doivent enregistrer leur présence sur le
time registreren. Om die manier kan op elk ogenblik de chantier en temps réel à chaque arrivée et à chaque
reële aanwezigheid van de betrokken personen geverifi- départ. De cette manière, la présence réelle des per-
eerd worden. Hiertoe wordt in paragraaf 1 gepreciseerd sonnes concernées peut être vérifiée à tout moment. À
dat de registratie bij elke aankomst en vertrek dient te cette fin, le paragraphe 1er précise que l’enregistrement
gebeuren. Verder wordt de mogelijkheid tot registratie doit se faire à chaque arrivée et à chaque départ. En
vanop een andere plaats dan de werf, voorzien bij outre, la possibilité d’enregistrement à un autre endroit
paragraaf 3, opgeheven. De werkgever moet ervoor que le chantier, prévu au paragraphe 3, est supprimée.
zorgen dat zijn werknemer zich kan registreren. De L’employeur doit veiller à ce que son travailleur puisse
werknemer zelf is verantwoordelijk voor de registratie s’enregistrer. Le travailleur est lui-même responsable
van zijn aanwezigheid op de arbeidsplaats met behulp de l’enregistrement de sa présence sur le lieu de travail
```

### chamber-doc-56-1378-001-programme-act-bill p-976cc57040869f2d6e6edf55 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
van de door de werkgever verstrekte middelen zoals een à l’aide des moyens fournis par l’employeur, tels qu’un
QR-code of een andere methode. Als de werkgever aan code QR ou une autre méthode. Si l’employeur a rempli
zijn verplichtingen heeft voldaan, is hij niet verantwoor- ses obligations, il n’est pas responsable des oublis, des
delijk voor vergetelheden, fouten, of weigering van de erreurs ou du refus de l’employé de s’enregistrer. Il n’est
werknemer om zich te registreren. Het is niet voorzien pas prévu que l’employeur doive fournir un smartphone
dat de werkgever zijn werknemers een smartphone moet à ses travailleurs afin de garantir les enregistrements
verstrekken om te zorgen voor de nodige registraties. nécessaires.
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-382351b3d3131cc0fede9024 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
COM Commissievergadering COM Réunion de commission
Motions déposées en conclusion d’interpellations
MOT Moties tot besluit van interpellaties (beigekleurig papier) MOT
(papier beige)
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1378/024 3
Dames en Heren, Mesdames, Messieurs,
Uw commissie heeft de artikelen 116 tot 129 van het Votre commission a examiné les articles 116 à 129
ontwerp van programmawet besproken tijdens haar du projet de la loi-programme au cours de sa réunion
vergadering van 3 maart 2026. du 3 mars 2026.
I. — INLEIDENDE UITEENZETTING I. — EXPOSÉ INTRODUCTIF
De heer Rob Beenders, minister van Consumenten- M. Rob Beenders, ministre de la Protection des
bescherming, Sociale Fraudebestrijding, Personen consommateurs, de la Lutte contre la fraude sociale, des
met een handicap en Gelijke Kansen, stelt het ontwerp Personnes handicapées et de l’Égalité des chances,
van programmawet titel 6 voor en geeft aan dat dit drie présente le projet de loi-programme titre 6 et indique qu’il
maatregelen bevat die tot doel hebben de strijd tegen contient trois mesures visant à renforcer la lutte contre
sociale fraude te versterken en de efficiëntie van de la fraude sociale et à améliorer l’efficacité des contrôles.
controles te verbeteren.
Het eerste luik betreft de invoering van een check- Le premier volet concerne l’introduction d’un système
outsysteem dat het reeds bestaande verplichte check- d’enregistrement au départ du chantier (check-OUT)
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-b4bdfe12e05e792dfd89132c (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
insysteem aanvult, dat sinds 2014 van toepassing is qui viendra compléter le système d’enregistrement des
boven een bepaalde financiële drempel. Deze drempel présences (check-IN) obligatoire déjà en vigueur depuis
werd in de loop der jaren geleidelijk verlaagd. Het huidige 2014 au-delà d’un certain seuil financier. Ce seuil a été
systeem laat toe de aankomst van werknemers op een progressivement abaissé au fil des ans. Le système
werf of werkplaats te registreren, maar maakt het niet actuel permet d’enregistrer l’arrivée des travailleurs sur
mogelijk om nauwkeurig vast te stellen wanneer een un chantier ou un lieu de travail, mais il ne permet pas
werknemer de werkplaats daadwerkelijk verlaat. De de déterminer avec précision le moment où un travailleur
invoering van een systeem dat zowel een check-in als quitte effectivement le lieu de travail. La mise en place
een check-out in real time voorziet en dat op 1 januari d’un système prévoyant à la fois un enregistrement à
2027 in werking zou treden, moet daarom zorgen voor l’arrivée et au départ, en temps réel, qui entrerait en
een betere traceerbaarheid van de aanwezigheid van vigueur le 1er janvier 2027, devrait donc permettre une
werknemers op de werkplaats. meilleure traçabilité de la présence des travailleurs sur
le lieu de travail.
De minister verduidelijkt dat deze maatregel een Le ministre précise que cette mesure vise un objectif
dubbel doel heeft. Enerzijds zal hij bijdragen tot een double. D’une part, elle contribuera à renforcer la lutte
versterking van de strijd tegen sociale fraude doordat contre la fraude sociale en donnant aux services d’ins-
de inspectiediensten een nauwkeuriger beeld krijgen pection une image plus précise des prestations réellement
van de werkelijk geleverde prestaties. Anderzijds moet effectuées. D’autre part, elle devrait également améliorer
de maatregel ook de veiligheid op de werkplaatsen la sécurité sur les lieux de travail. En cas d’incident ou
verbeteren. In geval van een incident of ongeval is het d’accident, il est en effet essentiel de pouvoir déterminer
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-7fc486dba6e7deb19aa02d81 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
immers essentieel om snel te kunnen vaststellen welke rapidement quelles personnes se trouvaient à un endroit
personen zich op een bepaalde locatie bevinden. Het donné. Le nouveau système permettra aux services
nieuwe systeem zal de controlediensten in staat stel- d’inspection de disposer d’informations plus complètes
len om over meer volledige informatie te beschikken en et d’effectuer des contrôles plus ciblés.
gerichtere controles uit te voeren.
De minister voegt eraan toe dat de hervorming even- Le ministre ajoute que la réforme devrait éga-
eens tot een administratieve vereenvoudiging moet lement conduire à une simplification administrative.
leiden. De voorafgaande registratie zal worden afge- L’enregistrement préalable sera supprimé et la responsa-
schaft en de verantwoordelijkheid van de werkgever bilité de l’employeur consistera essentiellement à veiller
zal er in hoofdzaak in bestaan erop toe te zien dat de à ce que le travailleur soit correctement informé de la
werknemer correct geïnformeerd is over de procedure procédure et à ce qu’il respecte l’obligation d’enregistre-
en dat hij de registratieverplichting naleeft. Het uitvoe- ment. L’arrêté d’exécution a déjà été adopté en première
ringsbesluit werd reeds in eerste lezing goedgekeurd lecture par le Conseil des ministres et sera encore soumis
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
4 DOC 56 1378/024
door de Ministerraad en zal nog worden voorgelegd aux instances compétentes, notamment eu égard à la
aan de bevoegde instanties, met name wat betreft de protection des données à caractère personnel.
bescherming van persoonsgegevens.
Het tweede luik van het ontwerp heeft betrekking op Le deuxième volet du projet concerne les règles
de regels inzake verminderingen van sociale bijdra- relatives à la perte de l’avantage des réductions de
```

### rsz-checkinatwork-procedures-v5 p-9261597446c6e84e22dc01ae (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Check In and Out at Work: Procedures bij technisch defect, nalatigheid
en vergissing
Onderstaande procedures geven weer wat ondernemingen moeten doen bij de volgende situaties:
1. De werknemer is in de onmogelijkheid om aanwezigheidsregistraties uit te voeren wegens
een technisch defect.
2. De werknemer is vergeten om de aanwezigheidsregistratie uit te voeren.
3. De werknemer heeft zich vergist bij het uitvoeren van de registratie en/of de werkgever ziet
opmerkingen in de onlinedienst.
1. De werknemer is niet in de mogelijkheid om aanwezigheidsregistraties uit te
voeren wegens een technisch defect
Oorzaak van het technische probleem Oplossing
Softwareleverancier (Track & Trace, Contacteer eerst de leverancier of de
badgelezer, ERP-planningstool …) of het IT- onderneming/werkgever om samen met hen
systeem van de onderneming/werkgever een oplossing te zoeken.
Externe derde partij (leverancier van U hoeft niets te doen en de medewerker hoeft
internetverbinding, telefoonoperator, geen aanwezigheidsregistratie meer uit te
energieleverancier ...) voeren voor de duur van de niet-
beschikbaarheid. Die moet wel verifieerbaar
zijn.
De dienst Check In and Out at Work is niet U hoeft niets te doen en de medewerker hoeft
```

### rsz-checkinatwork-faq-2025-10-15 p-cd559f01fa9d5c7e196f115a (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Gebruik de specifieke QR code “Check In and Out at Work” om aanwezigheden bij
schoonmaakwerken te registreren in “Check In and Out at Work”. Deze QR-code wordt standaard
gegenereerd op alle aangiften. U hoeft niet langer alle werkplaatsen aan te geven.
Consultatie en correcties van prestaties
33 Welke gegevens kan mijn organisatie raadplegen en corrigeren?
Uw organisatie kan de gegevens van uw eigen werknemers en werknemers in de keten van
onderaannemers raadplegen. Wijzigingen kunnen echter alleen worden doorgevoerd door de RSZ.
34 Hoe kan ik een registratie annuleren?
Je kan een registratie niet annuleren. Enkel als de schoonmaker een foutief ondernemingsnummer
of aangiftenummer heeft gebruikt kan er een correctie worden aangevraagd. In de andere gevallen
blijven foutieve registraties geregistreerd.
35 Hoe worden opmerkingen bij een registratie opgelost?
Er kunnen verschillende opmerkingen worden gegenereerd. Een overzicht van de opmerkingen vindt
u in de noodprocedures op de portaalsite.
Niet elke fout moet aan de RSZ worden gemeld. Alleen kritieke fouten, zoals een foutief
ondernemingsnummer of aangiftenummer, kunnen worden doorgegeven via de
6
managementwebapp door op het enveloppe-icoon te klikken.
36 Er werd een foutief ondernemings- of aangiftenummer gebruikt. Hoe vraag ik een wijziging aan en
binnen welke termijn?
```

### rsz-checkinatwork-faq-2025-10-15 p-9e9fda5b5d508c7a3bbcfb43 (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Als de werknemer zich registreerde op (a) een foutief ondernemingsnummer of (b) een foutief
nummer van een aangifte van werken, dan kan de werkgever een wijziging aanvragen van de
registratiegegevens. Een aanvraag tot wijzigingen moet binnen de 30 dagen na de registratie in
kwestie gemeld worden door de RSZ te contacteren via de CIaO management webservice, door op
het enveloppe-icoon te klikken en het webformulier in te vullen.
37 Een werknemer is een IN of OUT registratie vergeten. Wat moet hij doen?
Als een werker vergeten is om een IN te registreren bij de start van de activiteiten, moet hij dat doen
zodra hij zich dat realiseert, als de activiteiten nog bezig zijn. Als de activiteiten echter al zijn voltooid,
moet hij de IN niet meer registreren.
Een werknemer die vergeet om zich uit te checken (OUT) bij het beëindigen van de activiteiten of
rustpauze moet dit later niet meer doen. Er zal dan een opmerking verschijnen in de CIaO
management app.
38 Wie moet een correctie aanvragen als een werknemer zich verkeerd heeft geregistreerd?
De onderneming waarvoor de registratie is gedaan, kan de registratie inzien en de correctie
aanvragen. Als beide ondernemingen toegang hebben tot de registratie, bijvoorbeeld in het geval van
een onderaannemer, kan onderling worden afgesproken wie de aanvraag tot correctie doet.
39 Hoe exporteer ik registraties?
U kunt de registraties exporteren via de online service of uw eigen registratiesysteem. De export is
beperkt tot een periode van maximaal 100 kalenderdagen.
40 Worden ondernemings- of rijksregisternummers gecontroleerd bij registratie?
```

### rsz-checkinatwork-faq-2025-10-15 p-9428cb19d07149c099fce6e5 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Er is geen toegangsbeperking op ondernemings- of rijksregisternummers bij registratie. Elke
registratie wordt geaccepteerd, maar achteraf worden controles uitgevoerd en eventuele
onregelmatigheden worden gesignaleerd door het systeem.
Verantwoordelijkheden
41 Wat zijn de verplichtingen van de aannemer?
Onderhouds- of schoonmaakactiviteiten die op een aangifte van werken zijn gemeld moeten
geregistreerd worden via CIaO. De aannemer die werken uitvoert, ongeacht of het om onderhoud,
schoonmaak- of andere activiteiten gaat die vallen onder de art.30bis wetgeving over werken in
onroerende staat, is verantwoordelijk voor de organisatie en de opvolging van het registratiesysteem.
• ORGANISATIE:
➔ De aannemer is verplicht om het registratiesysteem ter beschikking te stellen van
zijn schoonmakende onderaannemers. Hij kan afspraken maken met de
onderaannemer over de organisatie van een gelijkwaardig registratiesysteem.
➔ De aannemer is (mede)verantwoordelijk voor de levering, de plaatsing en de goede
werking van het registratieapparaat op de werkplaats. Hij maakt hiervoor goede
(lees schriftelijke) afspraken met zijn onderaannemers en zijn eigen
schoonmakende werknemers.
➔ De aannemer die beroep doet op een zelfstandige voor onderhouds- of
schoonmaakactiviteiten gaat na of de zelfstandige in het bezit is van een
registratiemiddel dat compatibel is met het registratieapparaat op de werkplaats.
```

### rsz-checkinatwork-faq-2025-10-15 p-704ad14f90013fc9041292c9 (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Veelgestelde vragen over Check In and Out at Work (CIaO)
*Laatst bijgewerkt op 15/10/2025
Wat, wanneer en wie?
1 Wat is CIaO en wie is erbij betrokken?
CIaO (Check In and Out at Work) is een systeem voor het registreren van de begin- en eindtijden van
prestaties en rustpauzes van mensen die onderhouds- of schoonmaakactiviteiten uitvoeren. Het doel
is om meer transparantie te bieden over de aanwezigheid op de werkplek. Dit geldt specifiek voor
werknemers die onroerende goederen schoonmaken in opdracht van een derde partij, vanaf 1
september 2024. Het is verplicht voor elke werknemer die bepaalde schoonmaakactiviteiten uitvoert
in België.
2 Wat is de wettelijke basis en wanneer gaat het in?
De wettelijke basis voor de CIaO aanwezigheidsregistratie is vastgelegd in de Programmawet van
26/12/2022, titel 4, hoofdstuk 1, artikel 22 tot 48, en hoofdstuk 2, artikel 49 (§9 artikel 30 bis van de
wet van 27/06/69). Alleen schoonmaakactiviteiten in opdracht van derden vallen onder deze
verplichting.
Vanaf 1 september 2024 is de registratie van het begin, het einde van de prestaties en de rustpauzes
verplicht voor specifieke schoonmaakactiviteiten. Tot en met 30 april 2025 is er echter een
gedoogperiode in voege. De maatregel treedt op 1 mei 2025 definitief in werking.
3 Zijn er drempelwaarden van toepassing voor de CIAO registratie?
Ja, de waarde van het hoofdcontract waarbinnen je werkt bepaalt of CIaO van toepassing is. In
```

### rsz-checkinatwork-faq-2025-10-15 p-4df8753d33f184739255ac32 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
afwezigheid van een koninklijk besluit tot uitvoering van art. 49 van de programmawet van
26/12/2022, blijven de voorwaarden voor de aangifte van schoonmaakwerken dezelfde als die voor
alle andere werken die vallen onder art. 30bis van de wet van 27 juni 1969. Met andere woorden,
werken in onroerende staat met een waarde van meer dan 30.000 euro zonder onderaannemer,
meer dan 5.000 euro met 1 onderaannemer en minder dan 5.000 euro met 2 of meer
onderaannemers moeten worden aangegeven. De waarde van de werken in onroerende staat
(schoonmaak en geen schoonmaak) van het hoofdcontract bepaalt of CIaO van toepassing is op de
onderhouds- of schoonmaakactiviteiten die onder hetzelfde contract vallen.
Kortom, als er een Aangifte van Werken nodig is of als de schoonmaakactiviteiten aan een bestaande
Aangifte van Werken worden toegevoegd, dan is de CIAO aanwezigheidsregistratie van toepassing
op de onderhouds- en schoonmaakactiviteiten die onder hetzelfde contract vallen.
4 Kan ik CIaO gebruiken als de drempelwaarden voor werken in onroerende staat niet worden
overschreden?
Ja, dat kan. Als de schoonmaakonderneming de aanwezigheid van zijn werknemers op al zijn
contracten wil registreren (ongeacht de drempelwaarden of het aantal onderaannemers), is het
technisch mogelijk om een Aangifte van Werken in te dienen die deze aanwezigheidsregistratie
mogelijk maakt. Een Aangifte van Werken is nodig om de aanwezigheidsregistraties te kunnen
registreren.
5 Wat gebeurt er bij een overname van een contract?
Als een contract met een opdrachtgever wordt overgenomen door een andere aannemer, moet er
```

### programme-act-2022-12-26 p-a6b08808d447b97ba370501e (context by lk-d140d99d-3fec-496c-8de5-c319a92e287b)

```text
Art. 24. � 1. Voor elke arbeidsplaats, worden de aanwezigheid en de rustpauzes van elke natuurlijke persoon, geregistreerd:
1� door middel van een registratiesysteem; of
2� door een andere automatische registratiewijze, indien dit apparaat of deze apparaten gelijkwaardige waarborgen bieden als het registratiesysteem bedoeld in 1�, en het bewijs geleverd wordt van het feit dat het begin en het einde van de activiteiten van de natuurlijke personen op de arbeidsplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2� bedoelde registratie ten minste moet beantwoorden.
� 2. Het registratiesysteem, bedoeld in � 1, eerste lid, 1�, omvat:
1� een gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2� een registratieapparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3� een registratiemiddel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
Afdeling 4. - Registratiegegevens en verwerking ervan
Onderafdeling 1. - Registratiegegevens
```

### cleaning-attendance-royal-decree-2024 p-a4a229587f45bd0443c55ec9 (context by lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 6. De gegevensbank maakt een onmiddellijke registratie mogelijk.
De registratiegegevens moeten zijn overgezonden en het voorwerp hebben uitgemaakt van een positief ontvangstbewijs op het ogenblik dat de betrokkene de arbeidsplaats betreedt.
```

### programme-act-2026 p-7c4e56fc5084585270ae07bf (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 65. § 1. De bepalingen van dit hoofdstuk zijn van toepassing op alle werknemers, werkgevers en hiermee gelijkgestelde personen uit de private sector die onderworpen zijn aan alle takken van sociale zekerheid als bedoeld in artikel 21, § 1, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de werkgevers, werknemers en hiermee gelijkgestelde personen die vallen onder de regelingen betreffende de sociale zekerheid van zeelieden ter koopvaardij.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, onder de voorwaarden die Hij bepaalt, het toepassingsgebied van dit hoofdstuk uitbreiden of beperken.
§ 2. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de in vast verband benoemde, stagedoende, contractuele en hulppersoneelsleden van de werkgevers van de publieke sector bedoeld in artikel 57, § 2, 3°, alsook op de betalende derden.
```

### programme-act-2026 p-0508e827558d43cef5ed79b5 (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 66. Onverminderd de toepassing van de loonmatigingsbijdrage bedoeld in artikel 38, § 3bis, van de voormelde wet van 29 juni 1981, zijn de werkgevers en betalende derden voor iedere maand in de eerste matigingsperiode aan de Rijksdienst voor Sociale Zekerheid op de door deze werkgevers en betalende derden verschuldigde lonen waarop de loonmatiging bedoeld in artikel 59 werd toegepast, een bijzondere loonmatigingsbijdrage verschuldigd ten bedrage van de helft van de opbrengst van de loonmatiging, berekend als volgt:
[[((referteloon aangepast overeenkomstig artikel 59) - (4.000 euro x (1+indexcijfer))) x prestatiebreuk x indexcijfer beperkt tot 2 procent] + [((referteloon aangepast overeenkomstig artikel 59) - (4.000 euro x (1+indexcijfer))) x prestatiebreuk x indexcijfer beperkt tot 2 procent] x globale werkgeversbijdrage]/2.
```

### programme-act-2026 p-4719469082b383c2fdae2f72 (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 67. Onverminderd de toepassing van artikel 38, § 3bis en § 3vicies ter van de voormelde wet van 29 juni 1981, zijn de werkgevers en betalende derden voor iedere maand in de tweede matigingsperiode aan de Rijksdienst voor Sociale Zekerheid op de lonen waarop de loonmatiging bedoeld in artikel 60 werd toegepast, een bijzondere loonmatigingsbijdrage verschuldigd ten bedrage van de helft van de opbrengst van de loonmatiging, berekend als volgt:
[[((referteloon aangepast overeenkomstig artikel 60) - (4.000 euro aangepast overeenkomstig artikel 60 x (1+indexcijfer))) x prestatiebreuk x indexcijfer beperkt tot 2 procent] + [((referteloon aangepast overeenkomstig artikel 60) - (4.000 euro aangepast overeenkomstig artikel 60) x (1+indexcijfer))) x prestatiebreuk x indexcijfer beperkt tot 2 procent] x globale werkgeversbijdrage]/2.
```

### programme-act-2026 p-bd126c5d4d10c23d5d776219 (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 68. De werkgevers en de betalende derden berekenen de bijzondere loonmatigingsbijdrage verschuldigd tijdens de eerste en tweede matigingsperiode en geven deze aan bij de Rijksdienst voor Sociale Zekerheid overeenkomstig de bepalingen van hoofdstuk IV., afdeling 1, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bijzondere loonmatigingsbijdrage wordt door de Rijksdienst voor Sociale Zekerheid samen met de bijdragen voor het betreffende kwartaal geïnd.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels voor de berekening, aangifte en inning van de bijzondere loonmatigingsbijdrage bepalen.
```

### programme-act-2026 p-a34e890bd49b0a755903302c (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 69. De bepalingen van het algemene stelstel van de sociale zekerheid voor werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake de betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst, zijn op dit hoofdstuk van toepassing.
```

### programme-act-2026 p-ee8f6b1ddcbc60874b6d2328 (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 71. De opbrengst van de bijzondere loonmatigingsbijdrage wordt door de voormelde Rijksdienst overgemaakt aan het RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
```

### programme-act-2026 p-fc9508bb7ae58df5a07f76a1 (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 72. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
HOOFDSTUK 3. - Geconsolideerde bijzondere loonmatigingsbijdrage
```

### programme-act-2026 p-c04341b770cb6572fc1aa2aa (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 73. Artikel 38 van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, laatstelijk gewijzigd bij wet van 18 december 2025, wordt aangevuld met een paragraaf 3vicies ter, luidende:
" § 3vicies ter. A. Onverminderd de toepassing van artikel 38, § 3bis en titel 3, hoofdstuk 2, van de programmawet van 30 mei 2026, zijn de werkgevers en hiermee gelijkgestelde personen, alsook de betalende derden bedoeld in artikel 64 van de voormelde wet van 30 mei 2026 ter consolidatie van de loonmatiging bedoeld in titel 3, hoofdstuk 1, van de voormelde wet van 30 mei 2026 een geconsolideerde bijzondere loonmatigingsbijdrage verschuldigd op de door hen verschuldigde lonen die het bedrag van 4000 euro overschrijden, overeenkomstig de berekeningswijze bepaald door de Koning, bij een besluit vastgesteld na overleg in de Ministerraad.
De Koning past, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid bedoelde bedrag van 4000 euro aan overeenkomstig het door Hem bepaalde indexmechanisme.
Een voorlopige geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 59 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad.
Een definitieve geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 60 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad.
B. De geconsolideerde bijzondere loonmatigingsbijdrage wordt door de Rijksdienst voor Sociale Zekerheid op trimestriële basis geïnd.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels voor de berekening, aangifte en inning van de bijzondere geconsolideerde loonmatigingsbijdrage bepalen.
C. De bepalingen van het algemene stelstel van de sociale zekerheid voor werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake de betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst, zijn op dit hoofdstuk van toepassing.
D. De opbrengst van de geconsolideerde bijzondere loonmatigingsbijdrage wordt door de voormelde Rijksdienst overgemaakt aan het RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
```

### social-security-principles-act-1981 p-5bf438201134e4bdd5e648fc (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 1981062902
Naar boven
Naar boven
```

### social-security-principles-act-1981 p-ef22a1323e68ee2b45c96faf (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Titel
1981001048
29 JUNI 1981. - Wet houdende de algemene beginselen van de sociale zekerheid voor werknemers. (NOTA : Raadpleging van vroegere versies vanaf 13-04-1984 en tekstbijwerking tot 01-06-2026)
Bron: Sociale Voorzorg
Publicatie: 2 juli 1981
Nummer: 1981001048
bladzijde: 8575
Dossiernummer: 1981-06-29/02
Inwerkingtreding :
1 juli 1981 (ART. 26) (ART. 35 - ART. 37)
1 januari 1982 (ART. 23) (ART. 38)
11 augustus 1996 (ART. 22) (ART. 29)
onbepaald (ART. (41))
Deze tekst wijzigt de volgende tekst:
1983021212
153 gearchiveerde versies
502 uitvoeringbesluiten
```

### social-security-principles-act-1981 p-6a856e865636f15bfbaa0f8c (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Inhoudstafel
HOOFDSTUK I. - Begripsbepalingen en toepassingsgebied.
```

### social-security-principles-act-1981 p-314ac3c57ec1927ffae9b5a3 (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
[43 § 3novodecies.
Op het saldo van het mobiliteitsbudget dat, overeenkomstig artikel 8, § 3, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget, ter beschikking wordt gesteld van de werknemer en wordt uitbetaald in geld, is de werknemer een bijzondere bijdrage verschuldigd van 38,07 pct.
De bijdragen worden door de werkgever betaald aan de instelling belast met de inning van de socialezekerheidsbijdragen, binnen dezelfde termijnen en onder dezelfde voorwaarden als de socialezekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdragen wordt overgemaakt aan de RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het algemene stelsel van de sociale zekerheid van werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor Sociale Zekerheid, zijn van toepassing.]43
[46 § 3vicies.[56 ...]56]46
[53 § 3vicies semel. A. Vanaf 1 januari 2023 wordt een responsabiliseringsbijdrage ingesteld wanneer uitzendkrachten te vaak worden aangeworven via opeenvolgende contracten voor uitzendarbeid van zeer korte duur.
Deze responsabiliseringsbijdrage is niet van toepassing op uitzendkrachten die een rustpensioen of overlevingspensioen genieten, op een flexi-job en op gelegenheidswerknemers bij een gebruiker die behoort tot het paritaire comité voor de landbouw (PC 144), voor het tuinbouwbedrijf (PC 145) en voor het hotelbedrijf (PC 302).
B. Voor de toepassing van de huidige bepaling wordt verstaan onder:
1° de wet van 24 juli 1987: de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers;
2° opeenvolgende contracten voor uitzendarbeid van zeer korte duur: de arbeidsovereenkomsten voor uitzendarbeid bij eenzelfde gebruiker die elk een looptijd van 24 uur niet overschrijden en die elkaar onmiddellijk opvolgen;
3° gebruiker: de persoon bij wie een uitzendkracht in de zin van artikel 7, eerste lid, 3°, van de wet van 24 juli 1987 ter beschikking wordt gesteld in het kader van een contract voor uitzendarbeid zoals bedoeld in artikel 7, eerste lid, 2°, van de wet van 24 juli 1987;
4° uitzendbureau: het uitzendbureau bedoeld in artikel 7, eerste lid, 1°, van de wet van 24 juli 1987.
C. De responsabiliseringsbijdrage wordt per periode van zes maanden berekend op basis van de frequentie van de opeenvolgende contracten voor uitzendarbeid van zeer korte duur tussen dezelfde uitzendkracht en hetzelfde uitzendbureau voor tewerkstelling bij dezelfde gebruiker. Het bedrag van de responsabiliseringsbijdrage wordt als volgt vastgesteld:
- 10 euro maal het totale aantal opeenvolgende dagcontracten voor uitzendarbeid, indien dit aantal gelijk is aan of groter dan 40 maar kleiner dan of gelijk aan 59 opeenvolgende dagcontracten voor uitzendarbeid;
- 15 euro maal het totale aantal opeenvolgende dagcontracten voor uitzendarbeid, indien dit aantal gelijk is aan of groter dan 60 maar kleiner dan of gelijk aan 79 opeenvolgende dagcontracten voor uitzendarbeid;
- 30 euro maal het totale aantal opeenvolgende dagcontracten voor uitzendarbeid, indien dit aantal gelijk is aan of groter dan 80 maar kleiner dan of gelijk aan 99 opeenvolgende dagcontracten voor uitzendarbeid;
- 40 euro maal het totale aantal opeenvolgende dagcontracten voor uitzendarbeid, indien dit aantal gelijk is aan of groter dan 100 opeenvolgende dagcontracten voor uitzendarbeid.
D. De berekeningsperioden lopen van 1 januari tot en met 30 juni van het kalenderjaar, en van 1 juli tot en met 31 december van hetzelfde kalenderjaar.
E. De Rijksdienst voor Sociale Zekerheid stelt het bedrag van de responsabiliseringsbijdrage vast en int deze bij de gebruikers.
```

### social-security-principles-act-1981 p-fac2b299e90d5da30c5f3746 (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
De bepalingen van het algemeen socialezekerheidsstelsel voor werknemers, zoals deze betreffende de betalingstermijnen, de toepassing van burgerlijke en strafrechtelijke sancties, de controle, de bevoegde rechter in geval van betwisting, de verjaringstermijn inzake rechtsvorderingen, de voorrechten en de mededeling van het bedrag van de schuld aan de Rijksdienst voor Sociale Zekerheid, zijn van toepassing.
De Koning kan andere voorwaarden en betaaltermijnen voor de betaling van de responsabiliseringsbijdrage door de gebruiker bepalen, met inbegrip van de vervaldag van de burgerlijke sancties.
F. De opbrengst van de bijdrage wordt overgemaakt aan de RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid van de werknemers.
G. De gebruiker kan een verzoek indienen tot gehele of gedeeltelijke terugbetaling van de responsabiliseringsbijdrage en de bijbehorende burgerlijke sancties wanneer hij aantoont dat de opeenvolgende tijdelijke contracten voor uitzendarbeid van zeer korte duur, geheel of gedeeltelijk het gevolg zijn van uitzonderlijke omstandigheden die voldoende worden gemotiveerd.
Voorafgaand aan het verzoek tot terugbetaling dient hij, na informatie en raadpleging van de ondernemingsraad, en bij ontstentenis van een ondernemingsraad, na informatie en raadpleging van de vakbondsafvaardiging, in de ondernemingen waarbinnen deze organen bestaan, ter advies een dossier in bij de Commissie van Goede diensten, opgericht bij de collectieve arbeidsovereenkomst van 8 juli 1993 in het Paritair Comité voor de uitzendarbeid.
Deze aanvraag moet eensdeels gepaard gaan met een bewijs dat de informatie en raadpleging heeft plaatsgevonden, en anderdeels, met een uiteenzetting van de uitzonderlijke omstandigheden en de redenen waarom de responsabiliseringsbijdrage niet verschuldigd is. Zonder die elementen zal de aanvraag als onvolledig worden beschouwd.
De gebruiker zal de gelegenheid krijgen om door de Commissie van Goede Diensten te worden gehoord.
De Commissie van Goede diensten maakt zijn gemotiveerd advies over aan de Rijksdienst voor Sociale Zekerheid. Dit advies is bindend.
Het vermelde verzoek tot terugbetaling wordt gericht aan de Rijksdienst voor Sociale Zekerheid, en wordt vergezeld van het advies van de Commissie van Goede diensten, samen met het dossier van de adviesaanvraag.
Bij gebrek aan de voorafgaande volledige betaling van de responsabiliseringsbijdrage en haar aanhorigheden, is de aanvraag niet ontvankelijk.]53
[52 § 3vicies bis. [59 Uit de opbrengst van de werkgeversbijdragen ter financiering van de inzetbaarheidsbevorderende maatregelen bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, maakt de Rijksdienst voor Sociale Zekerheid aan de Rijksdienst voor Arbeidsvoorziening, overeenkomstig de modaliteiten bepaald door de Koning, het gedeelte over waarvan het bedrag overeenstemt met het product van:
1° het eenmalig forfaitair budget bedoeld in artikel 39ter, § 1, eerste lid, van de voormelde wet van 3 juli 1978; en
2° het aantal werknemers voor wie tijdens de door de Koning te bepalen periode de eerste keer werkgeversbijdragen ter financiering van de inzetbaarheidsbevorderende maatregelen in artikel 39ter van de voormelde wet van 3 juli 1978 bij de Rijksdienst voor Sociale Zekerheid werden aangegeven.
Het gedeelte van de werkgeversbijdragen ter financiering van de inzetbaarheidsbevorderende maatregelen bedoeld in artikel 39ter van voormelde wet van 3 juli 1978 dat overblijft na de in het eerste lid bedoelde storting aan de Rijksdienst voor Arbeidsvoorziening, wordt in voorkomend geval door de Rijksdienst voor Sociale Zekerheid, overgemaakt aan de RSZ-Globaal Beheer bedoeld in artikel 5, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid van de werknemers, overeenkomstig de modaliteiten bepaald door de Koning.
Het gedeelte van het aan de Rijksdienst voor Arbeidsvoorziening gestorte bedrag dat niet voor zijn wettelijk doel wordt aangewend, wordt door de Rijksdienst voor Arbeidsvoorziening overgemaakt aan de RSZ-Globaal Beheer bedoeld in artikel 5, 2°, van de voormelde wet van 27 juni 1969, overeenkomstig de modaliteiten bepaald door de Koning.
De Rijksdienst voor Sociale Zekerheid deelt bij iedere storting aan de Rijksdienst voor Arbeidsvoorziening de volgende persoonsgegevens mee van iedere beëindigde arbeidsovereenkomst waarop de storting betrekking heeft:
1° het ondernemingsnummer van de werkgever;
2° het identificatienummer bedoeld in artikel 8, § 1, 1° of 2°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid van de werknemer;
3° de naam en voornaam van de werknemer.]59]52
[62 § 3vicies ter. A. Onverminderd de toepassing van artikel 38, § 3bis en titel 3, hoofdstuk 2, van de programmawet van 30 mei 2026, zijn de werkgevers en hiermee gelijkgestelde personen, alsook de betalende derden bedoeld in artikel 64 van de voormelde wet van 30 mei 2026 ter consolidatie van de loonmatiging bedoeld in titel 3, hoofdstuk 1, van de voormelde wet van 30 mei 2026 een geconsolideerde bijzondere loonmatigingsbijdrage verschuldigd op de door hen verschuldigde lonen die het bedrag van 4000 euro overschrijden, overeenkomstig de berekeningswijze bepaald door de Koning, bij een besluit vastgesteld na overleg in de Ministerraad.
```

### social-security-principles-act-1981 p-72683a7678a26b353292b6ef (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
De Koning past, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid bedoelde bedrag van 4000 euro aan overeenkomstig het door Hem bepaalde indexmechanisme.
Een voorlopige geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 59 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad.
Een definitieve geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 60 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad.
B. De geconsolideerde bijzondere loonmatigingsbijdrage wordt door de Rijksdienst voor Sociale Zekerheid op trimestriële basis geïnd.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels voor de berekening, aangifte en inning van de bijzondere geconsolideerde loonmatigingsbijdrage bepalen.
C. De bepalingen van het algemene stelstel van de sociale zekerheid voor werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake de betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst, zijn op dit hoofdstuk van toepassing.
D. De opbrengst van de geconsolideerde bijzondere loonmatigingsbijdrage wordt door de voormelde Rijksdienst overgemaakt aan het RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders. ]62
[48 § 3unvicies. De werkgever is een bijzondere bijdrage van 16,5 % verschuldigd op het bedrag van de coronapremie bedoeld in artikel 19quinquies, § 4, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, toegekend vanaf 1 augustus 2021.
[55 De werkgever is een bijzondere bijdrage van 16,5 % verschuldigd op het bedrag van de koopkrachtpremie bedoeld in artikel 19quinquies, § 5, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]55
De bijdragen worden door de werkgever betaald aan de instelling belast met de inning van de socialezekerheidsbijdragen, binnen dezelfde termijnen en onder dezelfde voorwaarden als de socialezekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdragen wordt overgemaakt aan de RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het algemene stelsel van de sociale zekerheid van werknemers, inzonderheid wat betreft de aangiften met verant-woording van de bijdragen, de termijnen inzake betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor sociale zekerheid, zijn van toepassing.]48
(§ 4. De Koning kan bij een in Ministerraad overlegd besluit dat ten vroegste uitwerking heeft met ingang van 1 april 1984, de bijdragen en de bijdragevoeten bedoeld in artikel 2 van de besluitwet van 10 januari 1945 betreffende de maatschappelijke zekerheid van de mijnwerkers en ermee gelijkgestelden, en het artikel 3 van de besluitwet van 7 februari 1945 betreffende de maatschappelijke zekerheid der zeelieden ter koopvaardij, wijzigen.) <KBN287 1984-03-31/39, art. 4, 002>
(NOTA: bij arrest nr.152/2019 van 24-10-2019 (B.St. 14-11-2019, p.105647), heeft het Grondwettelijk Hof artikel 38, § 3septdecies, tweede en derde lid, zoals aangevuld bij artikel 66 van de programmawet van 25 december 2017, in zoverre de vrijstellingen van de bijdrage die erin worden beoogd, niet van toepassing zijn op de werknemers die in een mechanisme van volledige vrijstelling van prestaties zijn gestapt met toepassing van een individuele of collectieve arbeidsovereenkomst die tussen 28 september 2017 en 29 december 2017 is gesloten.
----------
(1)<W 2009-06-17/01, art. 55, 084; Inwerkingtreding : 01-01-2009>
(10)<W 2013-12-26/08, art. 95, 101; Inwerkingtreding : 01-01-2014>
(11)<W 2013-12-26/08, art. 105, 101; Inwerkingtreding : 01-01-2014>
(12)<W 2009-12-30/01, art. 89, 086; Inwerkingtreding : 10-01-2010>
(13)<W 2014-04-24/44, art. 2, 104; Inwerkingtreding : 01-01-2014>
```

### social-security-principles-act-1981 p-9ff1001e8a92d80c756ea288 (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
(34)<W 2016-07-10/03, art. 36, 120; Inwerkingtreding : 01-01-2017>
(35)<W 2017-09-30/01, art. 2, 125; Inwerkingtreding : 01-01-2017>
(36)<W 2017-09-30/01, art. 5, 125; Inwerkingtreding : 01-01-2019>
(37)<W 2017-12-25/01, art. 27, 126; Inwerkingtreding : 01-01-2018>
(38)<W 2017-12-25/01, art. 28, 126; Inwerkingtreding : 01-01-2018>
(39)<W 2017-12-25/01, art. 42, 126; Inwerkingtreding : 01-01-2018>
(40)<W 2017-12-25/01, art. 66, 126; Inwerkingtreding : 01-01-2018>
(41)<W 2018-03-30/32, art. 22, 128; Inwerkingtreding : 01-01-2018>
(42)<W 2018-12-21/49, art. 66, 131; Inwerkingtreding : 01-01-2019>
(43)<W 2019-03-17/05, art. 22, 132; Inwerkingtreding : 01-03-2019>
(44)<W 2019-03-17/06, art. 11, 133; Inwerkingtreding : 01-03-2019>
(45)<W 2015-12-26/04, art. 19, 114; Inwerkingtreding : 01-01-2018>
(46)<W 2019-04-07/06, art. 21, 134; Inwerkingtreding : 29-04-2019>
(47)<W 2019-05-26/09, art. 3, 135; Inwerkingtreding : 17-06-2019> <W 2019-05-07/07, art. 10, 136; Inwerkingtreding : 01-04-2019>
(48)<W 2021-07-18/03, art. 56, 139; Inwerkingtreding : 01-08-2021>
(49)<W 2021-11-23/02, art. 7, 140; Inwerkingtreding : 15-06-2021>
(50)<W 2021-11-25/05, art. 34, 141; Inwerkingtreding : 01-10-2021>
(51)<W 2022-11-28/03, art. 1, 143; Inwerkingtreding : 01-01-2023>
(52)<W 2022-10-03/06, art. 25, 144; Inwerkingtreding : 01-01-2023>
(53)<W 2022-12-26/01, art. 144, 145; Inwerkingtreding : 01-01-2023>
```

### social-security-principles-act-1981 p-42d67396e8f055f754387a38 (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
(54)<W 2022-12-26/01, art. 170, 145; Inwerkingtreding : 09-01-2023>
(55)<W 2023-05-24/01, art. 2, 147; Inwerkingtreding : 01-05-2023>
(56)<W 2023-11-05/04, art. 1, 148; Inwerkingtreding : 03-12-2023>
(57)<W 2023-12-22/06, art. 92, 149; Inwerkingtreding : 01-01-2024>
(58)<W 2023-12-22/06, art. 181, 149; Inwerkingtreding : 01-01-2024>
(59)<W 2024-05-15/19, art. 142, 151; Inwerkingtreding : 01-04-2025>
(60)<W 2025-07-18/06, art. 81, 152; Inwerkingtreding : 01-07-2025>
(61)<W 2025-12-18/06, art. 146, 153; Inwerkingtreding : 01-07-2025>
(62)<W 2026-05-30/01, art. 73, 154; Inwerkingtreding : 01-06-2026>
(63)<W 2026-05-30/01, art. 109, 154; Inwerkingtreding : 01-07-2026>
```

### social-security-principles-act-1981 p-257daa01d24597abbcc89922 (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 38bis. (Opgeheven) <W 1992-06-26/30, art. 14, 023; Inwerkingtreding : 01-07-1992>
```

### social-security-principles-act-1981 p-55fc8a3e786fbe58d706d3a7 (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
(14)<W 2014-05-15/35, art. 73, 105; Inwerkingtreding : 01-01-2014>
(15)<W 2009-12-23/04, art. 105, 087; Inwerkingtreding : 01-01-2010>
(16)<W 2011-04-14/06, art. 93, 091; Inwerkingtreding : 06-05-2011>
(17)<W 2011-12-28/01, art. 78, 092; Inwerkingtreding : 01-01-2012>
(18)<W 2012-03-29/08, art. 53, 094; Inwerkingtreding : 01-01-2012; Opheffing : 31-12-2012>
(19)<W 2012-06-22/02, art. 24, 095; Inwerkingtreding : 01-01-2012; Opheffing : 01-01-2016>
(20)<W 2012-06-22/02, art. 26, 095; Inwerkingtreding : 01-01-2016; zie ook art 27, L2>
(21)<W 2012-12-27/06, art. 64, 096; Inwerkingtreding : 01-01-2012>
(22)<W 2014-04-25/77, art. 53, 106; Inwerkingtreding : 01-01-2015>
(23)<W 2014-04-25/77, art. 54, 106; Inwerkingtreding : 01-01-2015>
(24)<W 2014-04-25/77, art. 57, 106; Inwerkingtreding : 01-01-2015>
(25)<KB 2015-05-26/08, art. 1, 108; Inwerkingtreding : 01-01-2016>
(26)<KB 2015-06-07/03, art. 1, 109; Inwerkingtreding : 01-04-2015>
(27)<W 2015-07-20/13, art. 13, 112; Inwerkingtreding : 01-09-2015>
(28)<W 2015-07-20/13, art. 14, 112; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 15>
(29)<W 2015-07-20/13, art. 16, 112; Inwerkingtreding : 01-09-2015>
(30)<W 2015-11-16/05, art. 16, 113; Inwerkingtreding : 01-12-2015>
(31)<W 2015-12-26/04, art. 17, 114; Inwerkingtreding : 01-04-2016>
(32)<W 2012-12-27/06, art. 66, 096; Inwerkingtreding : 01-01-2017>
(33)<W 2016-05-16/01, art. 26, 117; Inwerkingtreding : 01-04-2016>
```

### programme-act-2026 p-827740c8739e22977acf1fae (context by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 102. Artikel 101 treedt in werking op 1 januari 2028.
HOOFDSTUK 2. - Eerste aanwervingen
```

### programme-act-2026 p-2e4f8b45a5558ad840c3b83c (cited by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 103. Artikel 336, § 1, van de programmawet (I) van 24 december 2002, gewijzigd bij de wetten van 26 december 2015 en van 16 oktober 2023, wordt aangevuld met een lid, luidende:
"G21 is gelijk aan 2000 euro."
```

### programme-act-2026 p-3d55dcc8a4346241fd3c2485 (context by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 104. In artikel 342, eerste lid, van dezelfde wet, gewijzigd bij de programmawet van 27 december 2021 en de wet van 16 oktober 2023, wordt het woord "drie" vervangen door het woord "vijf".
```

### programme-act-2026 p-821dbb1eaacf0e73a035722e (cited by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 107. De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad, de overgangsregeling die geldt voor de toepassing van de doelgroepverminderingen voor de aanwervingen van een eerste, tweede en/of derde werknemer die in toepassing van artikel 342 van de programmawet (I) van 24 december 2002, zijn aangevat voor de datum van inwerkingtreding van dit hoofdstuk.
```

### programme-act-2026 p-78993d62a1de8d4d364c39c6 (cited by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 108. Dit hoofdstuk treedt in werking op 1 juli 2026.
HOOFDSTUK 3. - Beperking van de vrijstelling van socialezekerheidsbijdragen boven het RSZ-loonplafond
```

### programme-act-2026 p-fe9d09387da200dce30b8a0c (context by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 109. Artikel 38, § 1, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, gewijzigd bij de wet van 18 juli 2025, wordt aangevuld met een lid, luidende:
"De bepalingen van het tweede tot en met vierde lid zijn niet van toepassing op het loon van betaalde sportbeoefenaars of beroepswielrenners tewerkgesteld door de werkgevers bedoeld in artikel 353bis/16 van de programmawet (I) van 24 december 2002."
```

### rsz-first-recruitment-reduction-2026-12-08 p-cb44317884cc484316403820 (context by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
36,45 €
kwartalen waarin de vermindering eerste aanwerving werd gevraagd
20011
/
/
Wordt berekend door RSZ
(buiten DMFA)
/
2de werknemer
Vanaf 2016
G14 (1550 €)
5 kwartalen*
3324
/
ja
Datum van aanwerving van de 2de werknemer die het recht op de vermindering heeft geopend
G15 (1050 €)
4 kwartalen*
3325
/
```

### rsz-first-recruitment-reduction-2026-12-08 p-24d1a54234f232e4ce32116f (cited by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
ja
idem
G16 (450 €)
4 kwartalen*
3326
/
ja
idem
3de werknemer
In 2016
G15 (1050 €)
5 kwartalen*
3333
/
ja
Datum van aanwerving van de 3de werknemer die het recht op de vermindering heeft geopend
G16 (450 €)
8 kwartalen*
3334
/
```

### rsz-first-recruitment-reduction-2026-12-08 p-b9fd4198166e307c838fa719 (context by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
ja
idem
Vanaf 2017 G15 (1050€) 9 kwartalen* 3333 / ja idem
G16 (450 €)
4 kwartalen*
3334
/
ja
idem
4de werknemer
In 2016
G15 (1050 €)
5 kwartalen*
3342
/
ja
Datum van aanwerving van de 4de werknemer die het recht op de vermindering heeft geopend
G16 (450 €)
4 kwartalen*
3343
```

### rsz-first-recruitment-reduction-2026-12-08 p-bf83bba60092d4496a432a02 (cited by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
/
ja
idem
Vanaf 2017 G15 (1050€) 9 kwartalen* 3342 / ja idem
G16 (450 €)
4 kwartalen*
3343
/
ja
idem
5de werknemer
In 2016
G1 (1000 €)
5 kwartalen*
3352
/
ja
Datum van aanwerving van de 5de werknemer die het recht op de vermindering heeft geopend
G2 (400 €)
4 kwartalen*
```

### rsz-first-recruitment-reduction-2026-12-08 p-9d90a055ab17c48ffafb6043 (context by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
3353
/
ja
idem
Vanaf 2017
G15 (1050€)
9 kwartalen*
3352
/
ja
idem
G16 (450 €)
4 kwartalen*
3353
/
ja
idem
6de werknemer
In 2016
G1 (1000 €)
```

### programme-act-2026 p-7511aeba68caa1e34022c685 (context by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 106. In de Franse tekst van artikel 353ter, tweede lid, van dezelfde wet, ingevoegd bij de wet van 27 december 2004 en vervangen bij de programmawet van 27 december 2021, worden de woorden "le transfert" vervangen door de woorden "l'opération".
```

### programme-act-i-2002-12-24 p-ba7f9f5924f32b7974348962 (context by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 335.De werkgevers die werknemers tewerkstellen die onderworpen zijn aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, kunnen voor elk van de bedoelde werknemers van een trimestriële doelgroepvermindering genieten zodra ze aan de voorwaarden van onderhavige wet voldoen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, voor elke doelgroepvermindering, onder de voorwaarden en volgens de nadere regels die Hij bepaalt :
1° de toepassing van onderhavige wet volledig of gedeeltelijk uitbreiden tot de werkgevers- en werknemerscategorieën van de privé-sector en/of van de openbare sector, die Hij bepaalt;
2° de toepassing van de onderhavige wet volledig of gedeeltelijk beperken tot de werkgevers- en de werknemerscategorieën van de privé-sector en/of van de openbare sector, die Hij bepaalt.
In afwijking van het eerste lid, [1 zijn onderafdelingen 6 en 8]1 van toepassing op de werkgevers en de werknemers die vallen onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités of het toepassingsgebied van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven.
----------
(1)<W 2009-06-19/04, art. 2, 033; Inwerkingtreding : 25-06-2009>
```

### programme-act-i-2002-12-24 p-bc16d7332da5307539568bb2 (cited by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 336.[1 § 1. Voor de werknemers voor wie het geheel van de tewerkstellingen bij één en dezelfde werkgever gedurende het kwartaal overeenstemt met volledige kwartaalprestaties, is de doelgroepvermindering gelijk aan een bedrag G per kwartaal. Afhankelijk van de beoogde doelgroep, stemt dit bedrag overeen met een bedrag zoals bepaald in dit artikel en wordt het toegekend gedurende een aantal kwartalen dat bepaald wordt door de Koning, bij een besluit vastgesteld na overleg in de Ministerraad.
G1 is gelijk aan 1 000 euro.
G2 is gelijk aan 400 euro.
G3 is gelijk aan 300 euro.
G4 is gelijk aan 600 euro.
G5 is gelijk aan 750 euro.
G6 is gelijk aan 1 150 euro.
G7 is gelijk aan het saldo van de verschuldigde bijdragen bedoeld in artikel 326, eerste lid, dat overblijft na toepassing van artikel 326, tweede, derde, vierde en vijfde lid. Artikel 337 is met uitzondering van de ondergrens inzake de globale arbeidsprestaties, niet van toepassing.
G8 is gelijk aan 1 500 euro.
G9 is gelijk aan 800 euro.
G10 is gelijk aan 500 euro.
G11 is gelijk aan 770 euro.
G12 is gelijk aan 726,50 euro.
G13 is gelijk aan het saldo van de verschuldigde bijdragen bedoeld in artikel 326, eerste lid, dat overblijft na toepassing van artikel 326, tweede, derde, vierde en vijfde lid. In dit geval wordt het bekomen bedrag verminderd met het bedrag van de loonmatigingsbijdrage bedoeld in artikel 38, § 3bis, van de wet van 29 juni 1981. Artikel 337 is niet van toepassing.
G14 is gelijk aan 1 550 euro.
G15 is gelijk aan 1 050 euro.
G16 is gelijk aan 450 euro.
G17 is gelijk aan 2 400 euro.
G18 is gelijk aan 4 000 euro.
G19 is gelijk aan een percentage, door de Koning te bepalen bij een besluit vastgesteld na overleg in de Ministerraad, van het saldo van de verschuldigde bijdragen bedoeld in artikel 326, eerste lid, dat overblijft na toepassing van artikel 326, tweede, derde, vierde en vijfde lid. Artikel 337 is met uitzondering van de ondergrens inzake de globale arbeidsprestaties, niet van toepassing.
```

### programme-act-i-2002-12-24 p-1bad26eb9ac218f81124bb3d (context by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
[2 G20 is gelijk aan 3.100 euro.]2
[3 G21 is gelijk aan 2000 euro.]3
§ 2. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, wat moet worden verstaan onder tewerkstelling en onder volledige kwartaalprestaties. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de bedragen van dit artikel wijzigen.]1
----------
(1)<W 2021-12-27/01, art. 124, 098; Inwerkingtreding : 01-01-2022>
(2)<W 2023-10-16/03, art. 8, 106; Inwerkingtreding : 01-01-2024>
(3)<W 2026-05-30/01, art. 103, 123; Inwerkingtreding : 01-07-2026>
```

### contribution-reductions-royal-decree-2003-05-16 p-ee42c4ef836cec74ba288dc9 (cited by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 16bis. <Ingevoegd bij KB 2004-01-21/33, art. 65; Inwerkingtreding : 01-01-2004> § 1. Het bedrag van de bijdrage voor administratiekosten verschuldigd aan een erkend sociaal secretariaat bedoeld in artikel 345 van de programmawet van 24 december 2002, wordt door de Rijksdienst voor sociale zekerheid ten laste genomen ten belope van 36,45 EUR per kwartaal waarvoor de werkgever effectief de doelgroepvermindering waarin voorzien bij artikel 16, § 1, 1° heeft genoten.
§ 2. Per kwartaal in de loop van de eerste maand van het tweede kwartaal dat volgt stelt de Rijksdienst voor sociale zekerheid het bedrag vast dat aan elk erkend sociaal secretariaat voor werkgevers is verschuldigd aan de hand van de binnen de wettelijke termijn ingediende kwartaalaangiften.
Bij het verstrijken van die maand maakt de Rijksdienst voor sociale zekerheid een kredietnota over aan het erkend sociaal secretariaat voor werkgevers.
Het bedrag verschuldigd voor een kwartaal op basis van de laattijdig ingediende kwartaalaangiften of aan de hand van de verbeterde kwartaalaangiften wordt opgesteld in de loop van de eerste maand van het tweede kwartaal dat volgt op dat van de ontvangst of de verbetering ervan. Een kredietnota wordt overgemaakt bij het verstrijken van die maand.
§ 3. Na ontvangst van het akkoord van het erkend sociaal secretariaat voor werkgevers betreffende het bedrag van de kredietnota stort de Rijksdienst voor sociale zekerheid dit bedrag op het krediet van het sociaal secretariaat bij DE POST.
§ 4. Een bedrag bestemd om de kosten te dekken die voortvloeien uit de toepassing van dit besluit wordt ingeschreven op de begroting van de Rijksdienst voor sociale zekerheid ten titel van administratiekosten.
HOOFDSTUK V. - Jonge werknemers.
```

### contribution-reductions-royal-decree-2003-05-16 p-2141e1486eb9c873b2fc7e61 (context by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 17.Dit hoofdstuk is van toepassing op de werkgevers bedoeld in artikel 26 van de wet van 24 december 1999.
Art. 17_DUITSTALIGE_GEMEENSCHAP.
<Opgeheven bij BVR 2024-02-23/18, art. 2, 077; Inwerkingtreding : 01-07-2024>
Art. 17_WAALS_GEWEST.
<Opgeheven bij BVR 2024-02-23/18, art. 2, 077; Inwerkingtreding : 01-07-2024>
Art. 17_VLAAMS_GEWEST.
<Opgeheven bij BVR 2024-02-23/18, art. 2, 077; Inwerkingtreding : 01-07-2024>
```

