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
  "seconds": 13.4,
  "detail": "run by the remote factory executor at e4f69b63a14bf006486ea00c1441caf0509f4e4f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at e4f69b63a14bf006486ea00c1441caf0509f4e4f"
 }
]
```

## lk-11d64c79-134a-466e-877c-cc60acf721e9

- inputSha256: `09164858fabd906e5e9eefabf430c6efe64debbd8834abb997b9fd0ce6f6a4fe`
- dependencyDigests: `{}`
- passages: rsz-withholding-overview/p-4510cd41d374c3d56a5f88c7 (context), rsz-withholding-overview/p-69258e4b53712e762acc1313 (cited), rsz-withholding-overview/p-1142618fc5f8ec7f8ab0642e (context), rsz-withholding-faq-invoice/p-7e97c5d518e9031e741e504a (context), rsz-withholding-faq-invoice/p-39724ffff6e0abd8e3c59e11 (cited), rsz-withholding-faq-invoice/p-3facccfc250e8073957717a1 (context), income-tax-code-art-393/p-b55a2e2c2d639a2d1ab69421 (context), income-tax-code-art-393/p-356c3025394cc8e9456234bb (cited), recovery-code-art-54/p-8b1b19126d574efa3707e54d (context), recovery-code-art-54/p-5998899fe58a59894274c8f7 (cited), recovery-code-art-54/p-c321c4a3656fc2aa98f03ac8 (context), recovery-code-art-54/p-1155ca601a8191ea7a48d4f6 (context), recovery-code-art-54/p-f0ba965b5ddf336a82b0af03 (cited), recovery-code-art-54/p-d22328da3ac76e998785adc9 (context), recovery-code-art-54/p-ee3900eb7aca95b2eaf67fd9 (cited), recovery-code-art-54/p-2972ee5f2782dd611601d0cd (cited), recovery-code-art-55/p-ca666b97bb201a4a20e8cb9b (context), recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (cited), recovery-code-art-55/p-2bba2ae34f1f7d38f95a79c2 (context), recovery-code-art-54/p-db38d9a6a5ee242177fc6071 (context), income-tax-decree-art-210/p-5517aa0011f42106a332a01e (cited), recovery-code-art-58/p-82386ce7af8b966824855dbc (context), recovery-code-art-58/p-54dfe4105857b24085801843 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-11d64c79-134a-466e-877c-cc60acf721e9","kind":"financial","title":"Tax-part sanctions: fine of double the amount not withheld and joint liability","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-overview","passageId":"p-69258e4b53712e762acc1313","quote":"administratieve boete gelijk aan het dubbele van het bedrag dat had moeten worden ingehouden en doorgestort;"},{"id":"e2","sourceId":"rsz-withholding-overview","passageId":"p-69258e4b53712e762acc1313","quote":"hoofdelijke aansprakelijkheid voor de betaling van de fiscale en niet-fiscale schulden van hun medecontractant."},{"id":"e3","sourceId":"rsz-withholding-faq-invoice","passageId":"p-39724ffff6e0abd8e3c59e11","quote":"Opdrachtgevers, aannemers en onderaannemers riskeren:\neen administratieve boete;"},{"id":"e4","sourceId":"income-tax-code-art-393","passageId":"p-356c3025394cc8e9456234bb","quote":"Wanneer de stortingen bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen niet werden verricht, wordt het verschuldigde bedrag verdubbeld en binnen de in artikel 354 bedoelde termijn als administratieve geldboete ingekohierd lastens de overtreder."},{"id":"e5","sourceId":"income-tax-code-art-393","passageId":"p-356c3025394cc8e9456234bb","quote":"De Koning kan bepalen onder welke voorwaarden de geldboete kan worden verminderd."},{"id":"e6","sourceId":"recovery-code-art-54","passageId":"p-5998899fe58a59894274c8f7","quote":"een beroep doet op een aannemer die fiscale en niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de schulden van zijn medecontractant."},{"id":"e7","sourceId":"recovery-code-art-54","passageId":"p-f0ba965b5ddf336a82b0af03","quote":"De hoofdelijke aansprakelijkheid wordt beperkt tot 35 percent van de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer, exclusief belasting over de toegevoegde waarde."},{"id":"e8","sourceId":"recovery-code-art-54","passageId":"p-ee3900eb7aca95b2eaf67fd9","quote":"De hoofdelijke aansprakelijkheid bedoeld in dit artikel is eveneens van toepassing op de fiscale en niet-fiscale schulden van de aannemer of onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst."},{"id":"e9","sourceId":"recovery-code-art-55","passageId":"p-bb3b7b39b51fa15c5cb201df","quote":"Wanneer de in de paragrafen 1 en 2 bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, wordt de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid niet toegepast."},{"id":"e10","sourceId":"recovery-code-art-54","passageId":"p-2972ee5f2782dd611601d0cd","quote":"De in dit artikel bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of aannemer is niet van toepassing wanneer de in artikel 30bis, § 3, of in artikel 30ter, § 2, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, bedoelde hoofdelijke aansprakelijkheid reeds is toegepast in hoofde van dezelfde opdrachtgever of aannemer."},{"id":"e11","sourceId":"recovery-code-art-55","passageId":"p-bb3b7b39b51fa15c5cb201df","quote":"worden bij de toepassing van de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld."},{"id":"e12","sourceId":"income-tax-decree-art-210","passageId":"p-5517aa0011f42106a332a01e","quote":"voor ten hoogste drie overtredingen, verminderd tot een achtste, een vierde of de helft van die boete naargelang het respectievelijk een eerste, een tweede of een derde overtreding betreft, op voorwaarde dat degene die de storting niet heeft verricht, een overeenkomst had afgesloten met een aannemer die op het ogenblik van het afsluiten ervan geen fiscale en niet-fiscale schulden had"},{"id":"e13","sourceId":"income-tax-decree-art-210","passageId":"p-5517aa0011f42106a332a01e","quote":"1° ofwel, geen fiscale en niet-fiscale schulden meer heeft;\n2° ofwel, nog steeds fiscale en niet-fiscale schulden heeft en degene die de storting niet heeft verricht, op verzoek van de administratie alsnog de vereiste storting heeft uitgevoerd binnen de door haar opgelegde termijn en het bewijs van storting wordt overgelegd."},{"id":"e14","sourceId":"income-tax-decree-art-210","passageId":"p-5517aa0011f42106a332a01e","quote":"Art. 210 treedt in werking op 01.01.2020"},{"id":"e15","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren."}],"actor":{"text":"Principals, contractors and subcontractors that do not apply the tax withholding.","evidenceIds":["e3"]},"action":{"text":"Risk an administrative fine equal to double the amount that should have been paid over (law: art. 393 § 2 ITC 1992, where the art. 55 Recovery Code payments were not made) and joint liability for the co-contractor's tax and non-tax debts existing when the contract is concluded and arising during its performance (law: Recovery Code art. 54 §§ 1, 2 and 6).","evidenceIds":["e1","e2","e3","e4","e6","e8"]},"exceptions":[{"text":"The joint liability is not applied where the withholding and payment were correctly made at each payment to a co-contractor that had tax or non-tax debts at the moment of that payment (Recovery Code art. 55 § 4).","evidenceIds":["e9"]},{"text":"The tax joint liability of the principal or contractor does not apply where the social joint liability of art. 30bis § 3 or art. 30ter § 2 of the Act of 27 June 1969 has already been applied to the same principal or contractor (Recovery Code art. 54 § 7).","evidenceIds":["e10"]},{"text":"Recovery Code arts. 54 and 55 (joint liability and withholding, and so the fine for not paying over) do not apply to a principal who is a natural person, to the extent that this person has the works carried out purely for private purposes (Recovery Code art. 58).","evidenceIds":["e15"]}],"quantities":[{"text":"Fine of twice the amount that should have been withheld and paid over; the King may set conditions for reducing it (art. 393 § 2 ITC 1992).","evidenceIds":["e1","e4","e5"]},{"text":"Reduced fine (art. 210 of the royal decree implementing the ITC 1992, in force 1 January 2020): for at most three infringements the fine is reduced to one eighth (first), one quarter (second) or one half (third), on condition that the contractor engaged had no tax or non-tax debts when the contract was concluded and that, when the infringement is established, that contractor either no longer has such debts, or still has them and the party that did not pay over has, at the administration's request, made the required payment within the period it set and proof of the payment is submitted.","evidenceIds":["e12","e13","e14"]},{"text":"Joint liability capped at 35% of the total price of the works excl. VAT (Recovery Code art. 54 § 4).","evidenceIds":["e7"]},{"text":"Where the withholding and payment were not correctly made at each payment, any amounts paid over are deducted from the amount for which the principal or contractor is held jointly liable (Recovery Code art. 55 § 4, second paragraph).","evidenceIds":["e11"]}],"limitations":["Source is an archived RSZ guidance web page (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","LR5 improvement 2026-12-11: added the archived law, which confirms the guidance: art. 393 § 2 ITC 1992 (in force 1 January 2020) doubles the amount not paid over as an administrative fine and lets the King set reductions; Recovery Code art. 54 (§§ 1, 2, 4, 6) gives the joint liability, capped at 35% of the price excl. VAT; art. 55 § 4 disapplies it where the withholding was correctly made at each payment. The earlier note that the 35% cap was only 'per the register' is replaced. The reductions of the fine are in art. 210 of the royal decree implementing the ITC 1992 (income-tax-decree-art-210).","LR5 improvement 2026-12-11: added the exception of Recovery Code art. 54 § 7 (no tax joint liability where the social joint liability of art. 30bis § 3 or art. 30ter § 2 was already applied to the same principal or contractor) and the deduction of amounts paid over of art. 55 § 4, second paragraph. The cascade of art. 54 § 8 and the assessment period of art. 354 ITC 1992 (not archived) are not modelled."]}
```

## lk-14f76993-3116-4502-9c21-5377d7196ed4

- inputSha256: `0494102d39b553cc9ac789733b7998d7d296d416cf27356afaf355d646c5c5bc`
- dependencyDigests: `{}`
- passages: rsz-first-recruitment-reduction/p-9841dcaecd625a5d18945c4a (cited), rsz-first-recruitment-reduction/p-cc9a65f625a39ac31de4d5a7 (cited), rsz-first-recruitment-reduction/p-0554004cb249ebe2ca916014 (cited), rsz-first-recruitment-reduction/p-bc86ecf9ac0ce8338ea73792 (cited), rsz-first-recruitment-reduction/p-08a05630b6aa10605fe3f154 (cited), rsz-first-recruitment-reduction/p-49aed2f0fe685be000c06c75 (cited), rsz-first-recruitment-reduction/p-2bc021509c7fef497ddff53a (cited), rsz-first-recruitment-reduction/p-02c4f78611e4566afe337b19 (cited), rsz-first-recruitment-reduction/p-2c8233c2371651663c90b01b (cited), rsz-first-recruitment-reduction/p-5c6d9c1ef4f168a90d1c2d2b (cited), rsz-first-recruitment-reduction/p-498e993ec88d8c0ed4af380d (cited), rsz-first-recruitment-reduction/p-75fcdde9e0566e50485630a5 (context), contribution-reductions-royal-decree-2003-05-16/p-eb61fc235205d54108b266fa (context), contribution-reductions-royal-decree-2003-05-16/p-200fefb1ebc12c6d3d9d39a0 (cited), contribution-reductions-royal-decree-2003-05-16/p-d730f26018bd398a596fa90a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-14f76993-3116-4502-9c21-5377d7196ed4","kind":"obligation","title":"RSZ instructions 2026/4 (not law): the first-recruitment reduction needs no special formality; it is declared in the DmfA with reduction code (3315 for the 1st worker; 3324, 3333, 3342, 3352 and older G15/G16 codes for further ranks) and the right-opening date; the RSZ table for declarations before 2026/3 names block 90109 \"vermindering tewerkstelling\", the 2026/3 table names no block","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-first-recruitment-reduction","passageId":"p-cc9a65f625a39ac31de4d5a7","quote":"Geen bijzondere formaliteiten."},{"id":"e2","sourceId":"rsz-first-recruitment-reduction","passageId":"p-cc9a65f625a39ac31de4d5a7","quote":"3315 G20 - €3.100 Onbeperkt 3315 G21 - €2.000 Onbeperkt"},{"id":"e3","sourceId":"rsz-first-recruitment-reduction","passageId":"p-cc9a65f625a39ac31de4d5a7","quote":"3324 G14 - €1.550 5 KW 3324 G14 - €1.550 5 KW"},{"id":"e4","sourceId":"rsz-first-recruitment-reduction","passageId":"p-bc86ecf9ac0ce8338ea73792","quote":"De doelgroepvermindering voor eerste aanwervingen wordt aangegeven in blok 90109 \"vermindering tewerkstelling\" met volgende gegevens:"},{"id":"e5","sourceId":"rsz-first-recruitment-reduction","passageId":"p-bc86ecf9ac0ce8338ea73792","quote":"Vanaf 2024 G20 (3100€) onbeperkt in de tijd 3315 / ja Datum van aanwerving van de 1ste werknemer die het recht op de vermindering heeft geopend"},{"id":"e6","sourceId":"rsz-first-recruitment-reduction","passageId":"p-bc86ecf9ac0ce8338ea73792","quote":"3360 G15 - €1.050 9 KW 3360 G15 - €1.050 9 KW"},{"id":"e7","sourceId":"rsz-first-recruitment-reduction","passageId":"p-08a05630b6aa10605fe3f154","quote":"Datum van aanwerving van de 2de werknemer die het recht op de vermindering heeft geopend"},{"id":"e8","sourceId":"rsz-first-recruitment-reduction","passageId":"p-49aed2f0fe685be000c06c75","quote":"Datum van aanwerving van de 3de werknemer die het recht op de vermindering heeft geopend"},{"id":"e9","sourceId":"rsz-first-recruitment-reduction","passageId":"p-2bc021509c7fef497ddff53a","quote":"Datum van aanwerving van de 4de werknemer die het recht op de vermindering heeft geopend"},{"id":"e10","sourceId":"rsz-first-recruitment-reduction","passageId":"p-02c4f78611e4566afe337b19","quote":"Datum van aanwerving van de 5de werknemer die het recht op de vermindering heeft geopend"},{"id":"e11","sourceId":"rsz-first-recruitment-reduction","passageId":"p-2c8233c2371651663c90b01b","quote":"Vanaf 2017"},{"id":"e12","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5c6d9c1ef4f168a90d1c2d2b","quote":"Datum van aanwerving van de 6de werknemer die het recht op de vermindering heeft geopend"},{"id":"e13","sourceId":"rsz-first-recruitment-reduction","passageId":"p-498e993ec88d8c0ed4af380d","quote":"* te kiezen uit 20 kwartalen vanaf de aanwerving van de werknemer die het recht op de vermindering geopend heeft."},{"id":"e14","sourceId":"rsz-first-recruitment-reduction","passageId":"p-498e993ec88d8c0ed4af380d","quote":"1 in blok 90110 \"vermindering werknemerslijn\""},{"id":"e15","sourceId":"rsz-first-recruitment-reduction","passageId":"p-498e993ec88d8c0ed4af380d","quote":"Bij aangifte via de webtoepassing worden de verminderingen automatisch berekend als ze worden aangeduid."},{"id":"e16","sourceId":"rsz-first-recruitment-reduction","passageId":"p-49aed2f0fe685be000c06c75","quote":"3333"},{"id":"e17","sourceId":"rsz-first-recruitment-reduction","passageId":"p-2bc021509c7fef497ddff53a","quote":"3342"},{"id":"e18","sourceId":"rsz-first-recruitment-reduction","passageId":"p-02c4f78611e4566afe337b19","quote":"3352"},{"id":"e19","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5c6d9c1ef4f168a90d1c2d2b","quote":"3361"},{"id":"e20","sourceId":"rsz-first-recruitment-reduction","passageId":"p-bc86ecf9ac0ce8338ea73792","quote":"Voor 2026/3 :"},{"id":"e21","sourceId":"rsz-first-recruitment-reduction","passageId":"p-cc9a65f625a39ac31de4d5a7","quote":"Vanaf 2026/3 :"},{"id":"e22","sourceId":"rsz-first-recruitment-reduction","passageId":"p-cc9a65f625a39ac31de4d5a7","quote":"3324 G1 - €1.000 12 KW"},{"id":"e23","sourceId":"rsz-first-recruitment-reduction","passageId":"p-0554004cb249ebe2ca916014","quote":"3333 G1 - €1.000 12 KW"},{"id":"e24","sourceId":"rsz-first-recruitment-reduction","passageId":"p-0554004cb249ebe2ca916014","quote":"3342 G1 - €1.000 12 KW"},{"id":"e25","sourceId":"rsz-first-recruitment-reduction","passageId":"p-0554004cb249ebe2ca916014","quote":"3352 G1 - €1.000 12 KW"},{"id":"e26","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"De werkgever geniet voor één fysieke persoon een forfaitaire vermindering G1 voor maximaal 12 kwartalen op te nemen binnen de 20 kwartalen te rekenen vanaf het kwartaal waarin de werkgever voor het eerst recht had op deze doelgroepvermindering."},{"id":"e27","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"2° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum twee werknemers in dienst heeft."},{"id":"e28","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"Deze vermindering kan slechts toegepast worden als in de loop van het kwartaal minstens 2, respectievelijk 3, 4 en 5, werknemers tegelijkertijd werkzaam geweest zijn"}],"actor":{"text":"Employer (or its social secretariat) declaring the first-recruitment reduction in the quarterly DmfA.","evidenceIds":["e4"]},"action":{"text":"Declares the reduction, without any special formality, in the DmfA with the reduction code for the rank and the start date of the right (the hiring date of the worker who opened it): code 3315 for the 1st worker; 3324 to 3326 for the 2nd; 3333/3334 for the 3rd; 3342/3343 for the 4th; 3352/3353 for the 5th; 3360/3361 for the 6th (older rights only). For rights opened from 1 July 2026 the table gives one code per rank for the 2nd to 5th worker: 3324, 3333, 3342 and 3352 (G1, EUR 1,000, 12 quarters); 3325, 3326, 3334, 3343 and 3353 belong to rights opened before that date. The block is named only in the RSZ table headed 'Voor 2026/3' (block 90109 \"vermindering tewerkstelling\"); the table headed 'Vanaf 2026/3' gives the codes and forfaits without naming a block. A footnote marked 1 refers to block 90110 \"vermindering werknemerslijn\" (worker-line reduction).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e12","e14","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25"]},"conditions":[{"text":"For the 2nd and later ranks the quarters are chosen within 20 quarters from the hire of the worker who opened the right. For rights opened from 1 July 2026 the reduction applies in at most 12 of those quarters, and only in quarters in which at least n workers (2 to 5, by rank) are employed at the same time (RSZ instructions; also art. 16, § 1, 2° to 5°, of the royal decree of 16 May 2003); for older rights the number of quarters per code is in the table.","evidenceIds":["e13","e26","e27","e28"]}],"exceptions":[{"text":"When the declaration is made through the RSZ web application, the reductions are calculated automatically once they are ticked.","evidenceIds":["e15"]}],"timing":[{"text":"The table distinguishes rights by start date (from 2016, from 2017, from 2024, before and from 1 July 2026); the new codes and forfaits apply from DmfA quarter 2026/3.","evidenceIds":["e2","e5","e11"]}],"limitations":["Research package rq-9b3086f45a0bfc94b754bba57be7d3bd. Passages p-cc9a65f625a39ac31de4d5a7, p-bc86ecf9ac0ce8338ea73792, p-08a05630b6aa10605fe3f154, p-49aed2f0fe685be000c06c75, p-2bc021509c7fef497ddff53a, p-02c4f78611e4566afe337b19, p-2c8233c2371651663c90b01b, p-5c6d9c1ef4f168a90d1c2d2b and p-498e993ec88d8c0ed4af380d (DmfA tables, lines 381-569).","Source: RSZ administrative instructions for the DmfA, edition 2026/4, chapter on the first-recruitment target-group reduction (text-only snapshot). This is an administrative instruction of the social security office, not legislation; it explains the Programme Act (I) of 24 December 2002 (archived in consolidated form as programme-act-i-2002-12-24; see arts. 336 and 342 to 344), the Act of 16 October 2023 on various social security provisions (not archived) and the Programme Act of 30 May 2026 (archived as programme-act-2026; arts. 103 to 108 amend the reduction from 1 July 2026, see lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab). The royal decree of 16 May 2003 is archived in consolidated form (contribution-reductions-royal-decree-2003-05-16, text updated to 7 July 2026); its art. 16, as amended by the royal decree of 30 June 2026, grants the reductions for workers hired from 1 July 2026. The transitional rules under Programme Act 2026 art. 107 were not found in the archive.","The snapshot is a flattened text export: tables are split into one cell per line and the order of some blocks is mixed (for example the end of the list of excluded workers appears in passage p-7db3218b2ecef5924e28cb03 after a worked example). Quotes are taken within single lines.","The tables were checked on 8 December 2026 against the live RSZ page, archived as rsz-first-recruitment-reduction-2026-12-08 (same 2026/4 text, apart from spacing and page navigation; its extraction keeps the table rows in order). Codes: 1st worker 3315 (rights from 1 January 2016; G20, EUR 3,100, in the situation before 1 July 2026, shown as 'Vanaf 2024' in the 'Voor 2026/3' table, and G21, EUR 2,000, from 1 July 2026, both unlimited in time); 2nd worker 3324/3325/3326; 3rd 3333/3334; 4th 3342/3343; 5th 3352/3353; 6th 3360/3361 (rights opened 2016-2023 only). The cost intervention for a social secretariat (EUR 36.45) is computed by RSZ outside the DmfA; its code is extracted as '20011', read as 2001 with footnote marker 1. The footnote marker '1 in blok 90110' indicates the employment-line reduction block. Block numbers and codes were not checked against the DmfA glossary.","For Flie: Flie does not compute DmfA reductions; these rules matter for payroll-export reconciliation and for showing an administrator which hire may open which reduction rank. Any value shown is the company's or its social secretariat's, not a Flie determination.","LR5 improvement 2026-12-11: block 90109 is no longer presented as the current block: the archived RSZ text names it under the heading 'Voor 2026/3' only; the 'Vanaf 2026/3' table keeps the codes without naming a block. Which block applies from 2026/3 is not stated in the archived texts and was not checked against the DmfA glossary (not archived; unknown).","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca

- inputSha256: `90c40c10d1a091c40d3012715d90e54b36ed7bf56efd1ca983c3ff68e704107a`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-bc2c13f68cc4a54755c32192 (context), rsz-royal-decree-1969/p-507ce632e278c8bd3e3a9d41 (cited), rsz-royal-decree-1969/p-8363fba96cb38cd32bd592c3 (context), rsz-royal-decree-1969/p-99e3eef37f1c437e07ceb8fe (cited), rsz-royal-decree-1969/p-d34f6e5d72c90a30c98b5148 (context), labour-act-1971/p-aed6f064a130d2550d5d5ae8 (context), labour-act-1971/p-51ce779de9f4a93954cf8def (cited), labour-act-1971/p-e680b244339027f674172ea0 (context), flexi-job-act-2015-11-16/p-f1c160fcdf42a9afa201be99 (cited), flexi-job-act-2015-11-16/p-df8bf2bbf90f3a6131585f5e (cited), flexi-job-act-2015-11-16/p-777b6cbeaf69a9d8960a0eaa (context), flexi-job-act-2015-11-16/p-507279eb7cb6f93a361ae698 (context), social-security-act-1969/p-810194da1ba63880aac46468 (context), social-security-act-1969/p-8376d1754d4c32ad1275def3 (cited), social-security-act-1969/p-f9f25d3289a96e8c88a923d4 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-0a4a897a5d43b75bb4ddeacf (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-e8aa37ad9c7135dd5b179c84 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-4775445c78f709ae36218e3a (context), various-fiscal-provisions-act-2026-02-10/p-ab6759248c8eab51632da036 (context), various-fiscal-provisions-act-2026-02-10/p-9538f5ae2620ff4d1798990a (cited), various-fiscal-provisions-act-2026-02-10/p-ce8b9af85c8cd411f28dd9ee (context), various-fiscal-provisions-act-2026-02-10/p-6b41d99aff1ab9f8a49869ef (cited), various-fiscal-provisions-act-2026-02-10/p-8aa6d1345de630f7de00e4de (context)

```json
{"schemaVersion":"1.1.0","id":"lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca","kind":"exception","title":"RSZ royal decree 1969 art. 19 para. 2, 29deg: the net pay for 240 voluntary overtime hours under Labour Act art. 25bis and, only for employers or users in PC 302 (hotel industry) with a registered cash system, for 360 overtime hours under art. 31/1 of the Act of 16 November 2015 is not wage; hours worked from 1 January to 31 March 2026 under the 2023 scheme are deducted from the 2026 exempt hours","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-507ce632e278c8bd3e3a9d41","quote":"de netto-vergoedingen voor de 240 overuren die gepresteerd zijn in toepassing van artikel 25bis van de Arbeidswet van 16 maart 1971 en voor 360 overuren die gepresteerd zijn in toepassing van artikel 31/1 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken."},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-507ce632e278c8bd3e3a9d41","quote":"wordt in mindering gebracht van het aantal overuren waarvoor bij toepassing van het eerste lid een vrijstelling kan worden verleend."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-507ce632e278c8bd3e3a9d41","quote":"moeten de overuren gepresteerd tussen 1 januari 2026 en 31 maart 2026 in toepassing van artikel 2,"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-507ce632e278c8bd3e3a9d41","quote":"in mindering worden gebracht van het aantal in 2026 vrijgestelde overuren bedoeld in het eerste lid."},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-99e3eef37f1c437e07ceb8fe","quote":"(33)<KB 2026-07-09/06, art. 1, 260; Inwerkingtreding : 01-04-2026>"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"Op initiatief van de werknemer en met zijn akkoord kunnen de grenzen vastgesteld door of krachtens deze afdeling worden overschreden met maximum [2 360 uren]2 per kalenderjaar. Deze overschrijding is slechts mogelijk in de mate dat de werkgever deze uren wenst te laten presteren."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"Het akkoord van de werknemer wordt uitdrukkelijk, voorafgaand, schriftelijk en voor een bepaalde duur van een jaar vastgesteld."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"is niet van toepassing op 240 uren van de 360 uren bedoeld in paragraaf 1."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"(2)<W 2026-05-18/09, art. 2, 051; Inwerkingtreding : 01-04-2026>"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"Een deeltijdse werknemer, buiten het kader van hoofdstuk IV, afdeling 5, van de voormelde herstelwet van 22 januari 1985, kan slechts toepassing maken van dit artikel wanneer zich een tijdelijke vermeerdering van werk voordoet"},{"id":"e11","sourceId":"flexi-job-act-2015-11-16","passageId":"p-df8bf2bbf90f3a6131585f5e","quote":"worden verhoogd tot [2 450 uren]2 bij de werkgevers of, in geval van uitzendarbeid, bij de gebruikers van wie de activiteit ressorteert onder het Paritair Comit"},{"id":"e12","sourceId":"flexi-job-act-2015-11-16","passageId":"p-df8bf2bbf90f3a6131585f5e","quote":"die in elke plaats van uitbating gebruik maken van het geregistreerd kassasysteem"},{"id":"e13","sourceId":"flexi-job-act-2015-11-16","passageId":"p-df8bf2bbf90f3a6131585f5e","quote":"(2)<W 2026-05-18/09, art. 4, 018; Inwerkingtreding : 01-04-2026>"},{"id":"e14","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f1c160fcdf42a9afa201be99","quote":"worden verhoogd tot 300 uren per kalenderjaar bij de werkgevers of, in geval van uitzendarbeid, bij de gebruikers van wie de activiteit ressorteert onder het paritair comit"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"de netto-vergoedingen voor de overuren in de horecasector, zoals omschreven in artikel 3, 5"},{"id":"e16","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f1c160fcdf42a9afa201be99","quote":"Zij worden verhoogd tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die in elke plaats van uitbating gebruik maken van het geregistreerd kassasysteem"},{"id":"e17","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-e8aa37ad9c7135dd5b179c84","quote":"De 100 uren bedoeld in artikel 25bis, § 1, eerste lid, van de Arbeidswet van 16 maart 1971 worden in alle sectoren verhoogd tot 220 uren"},{"id":"e18","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-9538f5ae2620ff4d1798990a","quote":"\", in de periode van 1 januari 2025 tot en met 31 december 2025 en in de periode van 1 januari 2026 tot en met 31 maart 2026\""},{"id":"e19","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-6b41d99aff1ab9f8a49869ef","quote":"Art. 55. De artikelen 53 en 54 hebben uitwerking met ingang van 1 januari 2026."}],"actor":{"text":"Employer whose workers perform voluntary overtime under Labour Act art. 25bis; the art. 31/1 regime of the 2015 Act concerns only employers or, for temporary work, users whose activity falls under PC 302 (hotel industry) and that use a registered cash system in every place of business.","evidenceIds":["e1","e11","e12"]},"action":{"text":"Does not count as wage the net pay for up to 240 voluntary overtime hours under Labour Act art. 25bis and, within the PC 302 regime of art. 31/1 of the 2015 Act, for 360 overtime hours performed under that article.","evidenceIds":["e1"]},"conditions":[{"text":"Overtime hours under art. 31, first paragraph, of the 2015 Act (a PC 302 regime of up to 300 hours per calendar year, raised to 360 hours by the second paragraph for workers of employers that use a registered cash system in every place of business and declared it to the tax administration) that are exempted under art. 14 para. 3bis of the Act of 27 June 1969 (net pay for overtime in the horeca sector) are deducted from the exempt hours.","evidenceIds":["e2","e14","e15","e16"]},{"text":"Overtime performed between 1 January and 31 March 2026 under art. 2, §§ 1 and 2, of the Act of 31 July 2023 is deducted from the hours exempted in 2026. That article raised the 100 hours then in Labour Act art. 25bis to 220 hours in all sectors for set periods; art. 53 of the Act of 10 February 2026 added the period from 1 January to 31 March 2026, with effect from 1 January 2026.","evidenceIds":["e3","e4","e17","e18","e19"]},{"text":"Labour Act art. 25bis: voluntary overtime at the worker's initiative and with the worker's agreement, only to the extent the employer wishes, up to 360 hours per calendar year, under an express, prior, written agreement for one year; the overtime premium does not apply to 240 of those 360 hours; part-time workers may use it only under restrictions (para. 4).","evidenceIds":["e6","e7","e8","e10"]},{"text":"Art. 31/1 of the 2015 Act raises the 360 hours of Labour Act art. 25bis to 450 hours only for employers or users whose activity falls under PC 302 and that use a registered cash system in every place of business; a construction employer outside PC 302 is not within it.","evidenceIds":["e11","e12"]}],"timing":[{"text":"Point 29deg inserted by royal decree of 9 July 2026, in force 1 April 2026.","evidenceIds":["e5"]},{"text":"Labour Act art. 25bis (360 hours, 240 without premium) and art. 31/1 of the 2015 Act (450 hours) in their current wording since 1 April 2026 (Act of 18 May 2026).","evidenceIds":["e9","e13"]}],"quantities":[{"text":"240 hours (Labour Act art. 25bis, the 240 of the 360 voluntary hours per calendar year without overtime premium); 360 hours (2015 Act art. 31/1, PC 302 only, within its 450-hour ceiling).","evidenceIds":["e1","e6","e8","e11"]}],"limitations":["Research package rq-b1d9200b9f5cc1461b1c30b99479f34b. Passage p-507ce632e278c8bd3e3a9d41 holds art. 19 para. 2, 26deg-29deg; footnote 33 is in p-99e3eef37f1c437e07ceb8fe (context). Points 24deg, 25deg and 27deg (earlier 120-hour schemes of 2020, 2021 and 2023) are historical and not covered.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","Labour Act art. 25bis (labour-act-1971) sets the 360 voluntary hours per calendar year, 240 of them without overtime premium; art. 31/1 of the 2015 Act (flexi-job-act-2015-11-16) refers to those hours. 29deg itself states no period for the exempt hours. Art. 2 of the Act of 31 July 2023 (the 2023 scheme) is archived as published (interprofessional-agreement-2023-2024-act-2023-07-31, p-e8aa37ad9c7135dd5b179c84), with periods up to 30 June 2025. Art. 67 of the Programme Act of 18 July 2025 (programme-act-2025-07-18, p-a8497067759df0dfcd9fa88f) extended it to 31 December 2025 and art. 53 of the Act of 10 February 2026 (various-fiscal-provisions-act-2026-02-10, p-9538f5ae2620ff4d1798990a) to 31 March 2026.","For Flie: Flie records overtime hours; whether hours were agreed as voluntary overtime under these schemes is an office decision. A counter could be a display aid, not a rule.","LR5 improvement 2026-12-11: the archived art. 31/1 of the Act of 16 November 2015 shows that the 360-hour exemption concerns only the PC 302 regime; title, actor, action and quantities now say so, and a construction employer relies only on the 240 hours of Labour Act art. 25bis. The per-calendar-year basis is settled by the archived Labour Act art. 25bis (e6-e10). Art. 14 para. 3bis of the Act of 27 June 1969 (e15) and art. 31 of the 2015 Act (e14, e16) were read for the deduction condition.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2

- inputSha256: `70ebe32586cc8c0143aaa28f3c8c73985ecf89af6d8d186871353021c5aa206a`
- dependencyDigests: `{}`
- passages: rsz-withholding-overview/p-d8c3fa188694fac07a8deabd (context), rsz-withholding-overview/p-4510cd41d374c3d56a5f88c7 (cited), rsz-withholding-overview/p-69258e4b53712e762acc1313 (context), royal-decree-38-1967/p-4c6c87b18309417acc0e3a2c (context), royal-decree-38-1967/p-480d18105e50960318975559 (cited), royal-decree-38-1967/p-072f5b1e24ca60449d04edec (cited), rsvz-index-royal-decree-2025-11-25/p-36536957895e4e7b599e5155 (context), rsvz-index-royal-decree-2025-11-25/p-81cb17e8ca081ab0a73e28b2 (cited), rsvz-index-royal-decree-2025-11-25/p-cb7f929800f8beb7018a62ca (cited), rsvz-index-royal-decree-2025-11-25/p-0efdaa1f225394d0a34901c7 (context), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (context), royal-decree-38-1967/p-0816f0ee3c579c91e09a22ad (context), royal-decree-38-1967/p-128cadafd96d426933a3f9ca (cited), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), rsvz-withholding/p-5f368046fac871b02eed15f9 (context), rsvz-withholding/p-cad576cd9653848a9dc1675c (cited), rsvz-withholding/p-58f81968a90bdee165ffc20f (context), dlpa-withholding-self-employed-2026-10-01/p-234261845802ecc2b5a7d0f5 (context), dlpa-withholding-self-employed-2026-10-01/p-7c1d5dff22339172a4742dfb (cited), dlpa-withholding-self-employed-2026-10-01/p-abdb076a6b6c468fc4aefdd8 (context), royal-decree-38-1967/p-2f2ee966dc507a7bc4fe10a6 (cited), royal-decree-38-1967/p-0f8b25bafad149baef83f111 (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (context), royal-decree-38-1967/p-d12402609870d65fa559f543 (cited), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2","kind":"financial","title":"RSVZ part: administrative fine for not applying withholding, possibly leading to own withholding status","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-overview","passageId":"p-4510cd41d374c3d56a5f88c7","quote":"In het kader van het sociaal statuut der zelfstandigen kan, bij het niet naleven van de inhoudingsplicht, een administratieve boete worden opgelegd aan de opdrachtgever of de (onder)aannemer die de inhouding op factuur niet heeft toegepast."},{"id":"e2","sourceId":"rsz-withholding-overview","passageId":"p-4510cd41d374c3d56a5f88c7","quote":"Deze boete kan ervoor zorgen dat men op de website www.checkinhoudingsplicht.be Nieuw venster wordt weergegeven als zijnde onderworpen aan de inhoudingsplicht."},{"id":"e3","sourceId":"royal-decree-38-1967","passageId":"p-480d18105e50960318975559","quote":"Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op\nper vastgestelde inbreuk, doch evenwel begrensd tot een bedrag van 2.232,14 euro, de opdrachtgever of\naannemer die de in artikel 15/1, § 6, bedoelde storting niet verricht heeft"},{"id":"e4","sourceId":"royal-decree-38-1967","passageId":"p-480d18105e50960318975559","quote":"Het bedrag\nvan 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar\naangepast."},{"id":"e5","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"vastgesteld op 676,50/142,75."},{"id":"e6","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-cb7f929800f8beb7018a62ca","quote":"Dit koninklijk besluit treedt in werking op 1 januari 2026."},{"id":"e7","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld\nin dit besluit of in zijn uitvoeringsbesluit;"},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-128cadafd96d426933a3f9ca","quote":"wordt als schuldenaar van sociale schulden opgenomen in een voor het\npubliek toegankelijke gegevensbank"},{"id":"e9","sourceId":"rsvz-withholding","passageId":"p-cad576cd9653848a9dc1675c","quote":"met een plafond van 10.578,23 euro voor 2026 (jaarlijks te indexeren)"},{"id":"e10","sourceId":"rsvz-withholding","passageId":"p-cad576cd9653848a9dc1675c","quote":"een administratieve geldboete van een bedrag dat gelijk is aan 15% van het totaalbedrag van de factuur"},{"id":"e11","sourceId":"dlpa-withholding-self-employed-2026-10-01","passageId":"p-7c1d5dff22339172a4742dfb","quote":"Bij herhaalde niet-naleving wordt deze geldboete verdubbeld, ditmaal zonder wettelijk plafond."},{"id":"e12","sourceId":"dlpa-withholding-self-employed-2026-10-01","passageId":"p-7c1d5dff22339172a4742dfb","quote":"Behoort de opdrachtgever zelf tot de bouw- of schoonmaaksector en blijft de opgelegde boete onbetaald, dan kan hij op zijn beurt met een rode status op de webapplicatie worden geconfronteerd."},{"id":"e13","sourceId":"royal-decree-38-1967","passageId":"p-2f2ee966dc507a7bc4fe10a6","quote":"Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-2f2ee966dc507a7bc4fe10a6","quote":"administratieve geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het\nbedrag bedoeld in artikel 15/1, § 6, worden opgelegd."},{"id":"e15","sourceId":"royal-decree-38-1967","passageId":"p-480d18105e50960318975559","quote":"door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen"},{"id":"e16","sourceId":"royal-decree-38-1967","passageId":"p-072f5b1e24ca60449d04edec","quote":"De ambtenaar bedoeld bij artikel 17ter kan, wanneer verzachtende omstandigheden aanwezig zijn, een\nadministratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in §\n1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag."},{"id":"e17","sourceId":"royal-decree-38-1967","passageId":"p-072f5b1e24ca60449d04edec","quote":"In dezelfde beslissing waarin hij een administratieve geldboete oplegt, kan de bevoegde ambtenaar geheel of\ngedeeltelijk uitstel van de tenuitvoerlegging van de betaling van die geldboete toekennen."},{"id":"e18","sourceId":"royal-decree-38-1967","passageId":"p-072f5b1e24ca60449d04edec","quote":"Het uitstel is enkel mogelijk indien de bevoegde ambtenaar in de referteperiode geen andere administratieve\ngeldboete heeft opgelegd aan de betrokkene."},{"id":"e19","sourceId":"royal-decree-38-1967","passageId":"p-128cadafd96d426933a3f9ca","quote":"Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer\nof onderaannemer sociale schulden heeft"},{"id":"e20","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken\nuitsluitend voor privédoeleinden laat uitvoeren."}],"actor":{"text":"Principal or (sub)contractor that did not apply the RSVZ withholding; in law, the principal or contractor that did not make the art. 15/1 § 6 transfer to RSVZ.","evidenceIds":["e1","e3"]},"action":{"text":"May be fined administratively; the fine can cause it to be shown on checkinhoudingsplicht.be as itself subject to withholding. In law the fine equals the art. 15/1 § 6 amount per infringement, capped; an unpaid fine is itself a social debt under art. 15/1 § 1, 5°. Listing in the public database after notice and fifteen calendar days (art. 15/1 § 4) applies only to a contractor or subcontractor, so only where the fined party is itself a contractor or subcontractor within art. 15/1 § 1, and only where the threshold and exclusions of art. 15/1 § 1 do not take the amounts out.","evidenceIds":["e1","e2","e3","e7","e8","e19"]},"conditions":[{"text":"The infringement is established by a competent RSVZ official.","evidenceIds":["e3","e15"]},{"text":"SECONDARY (DLPA article, not law): a principal that itself belongs to the construction or cleaning sector and leaves the fine unpaid can in turn be shown in red.","evidenceIds":["e12"]}],"exceptions":[{"text":"Law (art. 17bis § 2): where mitigating circumstances exist, the art. 17ter official may impose a fine below the § 1quinquies amount, but not below 40% of it; in the same decision the official may suspend payment of the fine in whole or in part, which is possible only if the official imposed no other administrative fine on the person in the reference period (five years in the consolidated text).","evidenceIds":["e16","e17","e18"]},{"text":"Law (art. 15/1 § 7): art. 15/1 does not apply to a principal who is a natural person having the works carried out exclusively for private purposes, so such a principal has no § 6 transfer to make and the fine for not making it does not apply.","evidenceIds":["e20","e3"]}],"quantities":[{"text":"Law: the art. 15/1 § 6 amount (15% of the amount owed excluding VAT) per infringement, capped at EUR 2,232.14 linked to the art. 14 § 1 index and adjusted on 1 January.","evidenceIds":["e3","e4"]},{"text":"2026 art. 14 § 1 fraction: 676,50/142,75, in force 1 January 2026.","evidenceIds":["e5","e6"]},{"text":"RSVZ guidance (not law): 15% of the total invoice amount, capped at EUR 10,578.23 for 2026.","evidenceIds":["e9","e10"]},{"text":"Law (art. 17bis § 2/1, fourth paragraph): on a repeat within the year following notice of the decision imposing the § 1quinquies fine, a fine of double the art. 15/1 § 6 amount may be imposed; the paragraph does not repeat the EUR 2,232.14 cap.","evidenceIds":["e13","e14"]},{"text":"SECONDARY (DLPA article, not law): on repeated non-compliance the fine is doubled, without a statutory cap.","evidenceIds":["e11"]}],"limitations":["e1, e2, e9 and e10 are RSZ and RSVZ guidance pages, not legislation; e11 and e12 are a DLPA law-firm article (SECONDARY commentary, not law and not official guidance); e3, e4, e7, e8 and e13 to e20 are royal decree no. 38 (royal-decree-38-1967, Justel consolidation to amendments published by 1 June 2026; § 1quinquies in force 1 July 2024) and e5 and e6 the royal decree of 25 November 2025 (rsvz-index-royal-decree-2025-11-25).","Indexation checked 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026) links the amount to 'het indexcijfer bedoeld in artikel 14, § 1' and adjusts it on 1 January each year. Art. 14 § 1 ties the amounts it names to consumer price index 142.75 and multiplies them, for each contribution year, by a fraction the King sets with denominator 142.75; rsvz-index-royal-decree-2025-11-25 art. 1, 2° (in force 1 January 2026, art. 2) sets that fraction for 2026 at 676,50/142,75. Neither art. 15/1 nor art. 17bis spells out a formula or a rounding rule for their own amounts, so the method is not confirmed by the text. As a consistency check only: applying the 2026 art. 14 § 1 fraction gives 558.55 x 676.50/142.75 = 2,646.9988 (EUR 2,647.00 rounded to the cent) and 2,232.14 x 676.50/142.75 = 10,578.2326 (EUR 10,578.23), exactly the RSVZ guidance figures. The differences are therefore explained by yearly indexation, not by a royal decree raising the threshold. The art. 11 § 3 fraction 676,50/630,85 in art. 1, 1° of the same decree concerns provisional contributions on income and is not the index these articles name.","Wording differences (guidance vs legislation): RSVZ guidance bases the fine on '15% van het totaalbedrag van de factuur' and names the subcontractor too; the law refers to the § 6 amount (15% of the amount owed, excluding VAT) and to the principal or contractor that did not make the transfer (a subcontractor paying its own subcontractor is a contractor under art. 15/1 § 1, 3°). Whether a red status follows a fine depends on the threshold and exclusions of art. 15/1 § 1 and the § 4 notice; the guidance's 'kan' is consistent with that, but no text links the fine to a status directly.","Repeat fine checked 2026-12-08 against royal-decree-38-1967 art. 17bis § 2/1 (Justel consolidation to 1 June 2026): the law says a doubled fine 'kan' be imposed for a repeat within one year of the notice of the first fine decision; DLPA (SECONDARY) says it 'wordt verdubbeld' and omits the one-year window. The law's wording governs. Reading the doubled amount as uncapped follows from the paragraph's text, which names only 'het dubbele van het bedrag bedoeld in artikel 15/1, § 6'; no archived decision or guidance confirms how RSVZ applies it. DLPA's red-status condition (sector principal, unpaid fine) is consistent with the fine being a social debt under art. 15/1 § 1, 5° but is not stated in any law. Secondary sources name no legal text for the start date or phasing.","The text setting the 30 October 2026 start and any phasing (registry rsvz-withholding-start-2026-10-30) is still EXISTENCE_UNCONFIRMED; the Justel notes date art. 15/1 from 1 July 2024 and the replaced § 4 from 11 June 2026. Product dates must stay configurable.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","LR5 improvement 2026-12-11: added the art. 17bis § 2 mitigation (not below 40% of the § 1quinquies amount) and suspension of payment as an exception (e16 to e18, passage p-072f5b1e24ca60449d04edec), and limited the public-database listing to a fined party that is itself a contractor or subcontractor, as art. 15/1 § 4 names only those (e19). The labour courts' power on appeal in the same paragraph refers to the art. 17bis minimum amount and is not applied here.","The condition that a competent RSVZ official establishes the infringement rests on art. 17bis § 1quinquies (e15). The law's own wording is 'loopt een administratieve geldboete ... op' (incurs), where the RSZ and RSVZ pages say a fine 'kan' be imposed."]}
```

## lk-3a1a1a63-7bd5-411f-be27-e567c85388bf

- inputSha256: `59e99b46f62a2f9ebeeb12a728779acb0fd4fb13a28c077178c38be496313a44`
- dependencyDigests: `{}`
- passages: royal-decree-2024-07-17/p-a05a4fff5edb6230f38cdfd0 (context), royal-decree-2024-07-17/p-6103db8a5140ebf49e5a18b8 (cited), royal-decree-2024-07-17/p-f5ec7d25df20e7e7089cc217 (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (cited), council-of-state-advice-74803-programme-act-2023/p-f992c62a2b92c740ee55c643 (context), council-of-state-advice-74803-programme-act-2023/p-ecee34de15814329a7994ff8 (cited), council-of-state-advice-74803-programme-act-2023/p-181609fd1262ce9958ac057a (context), rsz-withholding-contractors-clients-notice/p-1d100a31c61619d1b7775d90 (context), rsz-withholding-contractors-clients-notice/p-336c6516056c7f964822f266 (cited), rsz-withholding-contractors-clients-notice/p-40118ea9112b643eccb7f27c (context), council-of-state-advice-74803-programme-act-2023/p-672c8645bcf0dc854d00719b (context), council-of-state-advice-74803-programme-act-2023/p-f42a146fc079ef5174cdaa99 (cited), council-of-state-advice-74803-programme-act-2023/p-461586df1deccabf0f24ccc9 (context), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (cited), royal-decree-38-1967/p-0816f0ee3c579c91e09a22ad (context), royal-decree-38-1967/p-128cadafd96d426933a3f9ca (cited), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context), programme-act-2023-12-22/p-9456777709dcfcc56f039770 (context), programme-act-2023-12-22/p-c9a192b1149e2e4c883e550f (cited), programme-act-2023-12-22/p-5294aead765ac16d3fcd1313 (context), programme-act-2023-12-22/p-952817f3cc0f16228b7eb2d4 (context), programme-act-2023-12-22/p-23d186a4b7dc169a2794c7f9 (cited), programme-act-2023-12-22/p-b42e1df68b467648f98073f6 (cited), programme-act-2023-12-22/p-79932ee0d71129741260fe12 (cited), royal-decree-2024-07-17/p-443122627e71cf3172e5c7c5 (context), royal-decree-2024-07-17/p-f0991cc899676379ce52ffa8 (cited), royal-decree-2024-07-17/p-125f455513a26d5cf6a4e462 (context), programme-act-2023-12-22/p-094699b71f8780533071e873 (context), programme-act-2026/p-6d3df61857b34ccc5971cbf7 (context), programme-act-2026/p-dc87e38539ba4a87762e31f5 (cited), programme-act-2026/p-68630e150f3dac5bd771768c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3a1a1a63-7bd5-411f-be27-e567c85388bf","kind":"financial","title":"Royal decree no. 38, art. 15/1 (summarised in the report to the King): a principal or contractor withholds 15% of the amount owed excl. VAT when the public RSVZ database shows the (sub)contractor with self-employed social debts at payment","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2024-07-17","passageId":"p-6103db8a5140ebf49e5a18b8","quote":"Artikel 15/1 voert een inhoudingsplicht in voor opdrachtgevers en aannemers in de bouw- en de schoonmaaksector. Bij de betaling van facturen dienen zij 15% van het verschuldigde factuurbedrag in te houden en dit bedrag door te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, indien blijkt dat de (onder)aannemer schulden heeft in het sociaal statuut."},{"id":"e2","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"is verplicht bij die betaling 15 pct. van het door hem"},{"id":"e3","sourceId":"council-of-state-advice-74803-programme-act-2023","passageId":"p-ecee34de15814329a7994ff8","quote":"wordt de bedoelde inhouding niet beperkt tot het bedrag van de schulden van de aannemer of de"},{"id":"e4","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-336c6516056c7f964822f266","quote":"De wetgeving inzake de verplichting tot inhouding op factuur voor sociale schulden van zelfstandigen"},{"id":"e5","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-336c6516056c7f964822f266","quote":"voorziet geen beperking."},{"id":"e6","sourceId":"council-of-state-advice-74803-programme-act-2023","passageId":"p-f42a146fc079ef5174cdaa99","quote":"Bij deze afdeling zijn geen bijkomende opmerkingen te maken."},{"id":"e7","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969"},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"op het ogenblik van de betaling, werd vastgesteld, op basis van de"},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-128cadafd96d426933a3f9ca","quote":"De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving"},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de som van deze bedragen niet meer bedraagt dan 558,55"},{"id":"e11","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover er in hoofde van de schuldenaar reeds een schuld bestaat"},{"id":"e12","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken"},{"id":"e13","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"maximaal 5.000 euro"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e15","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>"},{"id":"e16","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"uitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e17","sourceId":"programme-act-2023-12-22","passageId":"p-c9a192b1149e2e4c883e550f","quote":"Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024."},{"id":"e18","sourceId":"programme-act-2023-12-22","passageId":"p-23d186a4b7dc169a2794c7f9","quote":"HOOFDSTUK 1. - Register en werkende vennoten en helpers en inhoudingsplicht voor zelfstandigen"},{"id":"e19","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"In hoofdstuk II van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen wordt een artikel 15/1 ingevoegd"},{"id":"e20","sourceId":"royal-decree-2024-07-17","passageId":"p-f0991cc899676379ce52ffa8","quote":"Dit besluit treedt in werking op dezelfde dag als Hoofdstuk 1 van Titel 5 van de programmawet van 22 december 2023."},{"id":"e21","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"op basis van een voor het publiek"},{"id":"e22","sourceId":"royal-decree-38-1967","passageId":"p-128cadafd96d426933a3f9ca","quote":"publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting."},{"id":"e23","sourceId":"programme-act-2023-12-22","passageId":"p-79932ee0d71129741260fe12","quote":"De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2."},{"id":"e24","sourceId":"programme-act-2026","passageId":"p-dc87e38539ba4a87762e31f5","quote":"1° paragraaf 4 wordt vervangen als volgt:"}],"actor":{"text":"A principal (opdrachtgever) or contractor that pays part or all of the price for works within art. 30bis, § 1, 1°, a) of the Act of 27 June 1969 (art. 15/1, §§ 1 and 6, of royal decree no. 38) to a contractor or subcontractor; the report to the King summarises this as principals and contractors in the construction and cleaning sectors.","evidenceIds":["e1","e2","e7"]},"action":{"text":"At that payment, withhold 15% of the amount it owes, excluding VAT, and pay it to RSVZ under the rules set by the King (art. 15/1, § 6); the report to the King's wording is '15% van het verschuldigde factuurbedrag'.","evidenceIds":["e1","e2"]},"conditions":[{"text":"At the moment of payment it was established that the contractor or subcontractor has social debts (art. 15/1, § 6). For a principal paying a contractor, the first paragraph of § 6 says this is established on the basis of 'the publicly accessible database referred to in § 4' (wording within the [2] markers of the Act of 30 May 2026); for a contractor paying a subcontractor, the second paragraph still reads 'on the basis of a publicly accessible database', without the § 4 reference. § 4 gives the database in which RSVZ lists debtors evidential value for the § 6 duty. The report to the King's broader wording ('indien blijkt dat de (onder)aannemer schulden heeft in het sociaal statuut') is a summary, not the trigger.","evidenceIds":["e8","e21","e22","e15","e2","e1"]},{"text":"Under § 4 as worded since its amendment by the Act of 30 May 2026 (the whole paragraph is within the [2] markers; Justel annotation 'Inwerkingtreding : 11-06-2026'; the earlier wording, in art. 65 of the Programme Act of 22 December 2023, had the same notice and fifteen-day rule, referred to the publicly accessible database 'bedoeld in paragraaf 2' and did not mention its evidential value): RSVZ lists a contractor or subcontractor in that database only after notifying it of its social debts (registered mail or another means guaranteeing date and delivery) and only if, within fifteen calendar days of the notice, it has neither paid them nor concluded a payment plan with its social insurance fund; it is no longer shown as a debtor once it has no social debts.","evidenceIds":["e9","e22","e15","e23","e24"]},{"text":"Not counted as social debts (art. 15/1, § 1, 5°, second paragraph): amounts totalling no more than EUR 558.55; amounts whose payment term has not expired when RSVZ checks; amounts under a correctly respected payment plan with the social insurance fund or the bailiff; and amounts of a debtor who already has a debt as referred to in arts. 30bis or 30ter of the Act of 27 June 1969 and in art. 55 WMGI.","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Art. 15/1 does not apply to a natural-person principal who has the works carried out exclusively for private purposes (art. 15/1, § 7).","evidenceIds":["e12","e16"]}],"timing":[{"text":"At each payment of part or all of the price; the database status at the moment of payment counts (art. 15/1, § 6). For the date from which the duty applies, see the next entry.","evidenceIds":["e8","e2"]},{"text":"Start of the withholding toward RSVZ, law text (the default): art. 65 of the Programme Act of 22 December 2023 inserts art. 15/1 (e19) in Title 5, chapter 1 of that Act (e18), and art. 77 puts that chapter into force on a date the King sets after deliberation in the Council of Ministers 'en uiterlijk op 1 juli 2024' (e17). No archived royal decree sets an earlier date; the royal decree of 17 July 2024 enters into force on the same day as that chapter (art. 3, e20), and the Justel annotation 'Inwerkingtreding : 01-07-2024' (e14) reflects that latest date. So art. 15/1 applies from 1 July 2024 at the latest, with a withholding at each payment to a payee that the public database lists as debtor at that moment. Official guidance, not a legal value: RSVZ gives 30 October 2026 as the date from which withholdings apply (not cited here; see lk-67bbe499-47ca-4496-aae6-fbfbfd282967). The two readings are conflict 4 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, whose company-value default is the law text's value; the company's administrator may record its own value, shown as the company's unvalidated value. The Council of State's advice 74.803 (SECONDARY) made no further remark on the entry-into-force section (e6).","evidenceIds":["e17","e18","e19","e20","e14","e6"]}],"quantities":[{"text":"Report to the King's wording: 15% of the invoice amount due ('verschuldigde factuurbedrag'); the normative base is the amount owed excluding VAT (next entry).","evidenceIds":["e1"]},{"text":"Law (art. 15/1, § 6 of royal decree no. 38): 15% of the amount owed excluding VAT. Unlike arts. 30bis and 30ter, the withholding is not limited to the amount of the debts: the Council of State said so of the draft (advice 74.803, SECONDARY), RSZ's notice (INSTRUCTION) says the law provides no limitation, and no limiting clause was found in art. 15/1 as saved.","evidenceIds":["e2","e3","e4","e5"]},{"text":"Social-debt floor: amounts totalling no more than EUR 558.55 are not social debts; the amount is linked to the index of art. 14, § 1, and adjusted on 1 January each year; the King may raise it to at most EUR 5,000 (art. 15/1, § 1).","evidenceIds":["e10","e13"]}],"limitations":["Explanatory report to the King summarising art. 15/1 of royal decree no. 38, not the normative text; read art. 15/1 itself for scope, base (with or without VAT), caps and exceptions.","Checked 2026-12-10 against the normative text (royal-decree-38-1967, Justel consolidation to amendments published by 1 June 2026): art. 15/1, § 6 sets the withholding at 15% of the amount owed excluding VAT, when the public database shows social debts at the moment of payment, and § 1 defines the works by reference to art. 30bis, § 1, 1°, a) of the Act of 27 June 1969 rather than by sector; the report's 'factuurbedrag' and 'bouw- en schoonmaaksector' are a summary, not the rule.","Art. 3 of the decree (e20) ties its entry into force to chapter 1 of title 5 of the Programme Act of 22 December 2023, which art. 77 of that Act puts into force at the latest on 1 July 2024 (e17), matching the Justel header's 1 July 2024. The regulatory register records this law-text value as the default of conflict 4 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d and RSVZ's 30 October 2026 as the guidance reading; whether RSVZ withheld in practice before its guidance date was not verified.","Justel copy of the royal decree of 17 July 2024 saved on 4 December 2026; consolidated text, later amendments and the authentic Gazette publication of 26 July 2024 were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: Council of State advice 74.803 (`council-of-state-advice-74803-programme-act-2023`) and RSZ's notice were read, with art. 15/1, § 6 itself (`royal-decree-38-1967`). The advice notes the 15% is not capped at the debt, which RSZ's notice confirms and art. 15/1 does not contradict (searched for 'beperk', none found); new quantity claim. On the start date the advice says nothing beyond 'no further remarks' on the entry-into-force section, so it does not explain a delegation and does not support 30 October 2026; the RSVZ start (register conflict 4) stays open.","Start date: conflict 4 (start of the RSVZ withholding) of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d has the law text's value, from 1 July 2024 at the latest, as its default; the company still settles the conflict (see the round 26 LR5 line).","The archived consolidated art. 15/1 carries the Justel annotations '(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>' and '(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>' (the [2] markers cover the amended wording of §§ 4 to 6). Under D-047877e9 an annotation is not itself a legal instrument; the 1 July 2024 annotation reflects the latest date of art. 77 of the Programme Act of 22 December 2023 (e17), which is the legal instrument (conflict 4 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d). The wording of §§ 4 to 6 before 11 June 2026 is archived in art. 65 of the Programme Act of 22 December 2023 (programme-act-2023-12-22, p-79932ee0d71129741260fe12), and the amending art. 142 of the Act of 30 May 2026 in programme-act-2026 (p-dc87e38539ba4a87762e31f5).","LR5 improvement 2026-12-10: Conditions restated from art. 15/1, §§ 1, 4 and 6 (database listing at the moment of payment, listing only after notice and fifteen calendar days without payment or payment plan, exclusions from 'social debts'); § 7 private natural-person principal exception added; actor restricted to the works of § 1; action and quantity 0 aligned with the VAT-exclusive base of § 6; the Council of State remark folded into a timing entry that states the start date as unknown; Justel annotations recorded with conflict 4 left open. (The start date 'unknown' was corrected in round 26.)","LR5 improvement 2026-12-10 (round 26): timing[1] said the start of the withholding toward RSVZ was unknown. Art. 77 of the Programme Act of 22 December 2023 (e17), a legal instrument in force, puts the chapter whose art. 65 inserts art. 15/1 (e18, e19) into force at the latest on 1 July 2024, and art. 3 of the royal decree of 17 July 2024 follows that chapter (e20). Following D-047877e9-2593-41f5-8123-bc55b8264a28, conflict 4 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d (default corrected on 10 December 2026) and lk-67bbe499-47ca-4496-aae6-fbfbfd282967, the default is now the law text's value, with RSVZ's 30 October 2026 shown as guidance. Stale limitations updated. Condition 0 now distinguishes § 6, first paragraph (database of § 4) from the second paragraph ('een voor het publiek toegankelijke gegevensbank', e21); condition 1 qualified as § 4 as worded since the Act of 30 May 2026. Review set to null."]}
```

## lk-3c073326-274c-41a4-b7e3-217331ef2a2a

- inputSha256: `e2f1f35ae6ba8c636404345047596e735e5fbf2c02246b9360216100b2709a7c`
- dependencyDigests: `{}`
- passages: royal-decree-2026-09-16/p-f52df19615d30c8ddf5c4a05 (cited), royal-decree-2026-09-16/p-ed566d012352c4f1d697d32c (context), checkinatwork-amendment-royal-decree-2026-09-16/p-b27de0daeb5fe0ee8a278c1e (context), checkinatwork-amendment-royal-decree-2026-09-16/p-0fe97914b0906c9da9b863e0 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-c1242918a01ddb28eb6199dd (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (cited), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-e05b5ba62f63ddd734aa2c24 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-3f238f838f8bc4529a23abea (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-c603c4996ac6e7824e269587 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-8277d5f64c7644bb84f890c4 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-f546d0b63c25d6d5a5e07ee9 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-4ee23068a98e01805696b683 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-e13d5c7e2ad47ec29a7c9659 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-ce19e5229ae3e1ee49ea98b4 (context), programme-act-2026/p-25f371e1113041ed758bc460 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (cited), programme-act-2026/p-6393a50b6bff817441c78085 (cited), programme-act-2026/p-53b2450c31c8663d5ce8efed (cited), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (cited), programme-act-2026/p-28c919c227d4b4a905e3c395 (cited), programme-act-2026/p-6f45c7903d3e138bf58d2fab (cited), programme-act-2026/p-47597634d45b168bbc6e784a (cited), programme-act-2026/p-b279b0d240c651b857093dd1 (cited), programme-act-2026/p-06a50aa47a73d628a4081a40 (cited), programme-act-2026/p-9d8091907b19bcb1f392e609 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), liantis-checkinatwork-postponement-2026-09-11/p-d7f9be2af68f26dd193d4337 (context), liantis-checkinatwork-postponement-2026-09-11/p-11c7b10b1ca25d1f0689c960 (cited), liantis-checkinatwork-postponement-2026-09-11/p-21f732a0a8e2cc773b8ef4da (context), liantis-checkinatwork-postponement-2026-09-11/p-f6c14bf57f398e5839c4c493 (context), liantis-checkinatwork-postponement-2026-09-11/p-7f9e5914699349f4138ce20a (cited), liantis-checkinatwork-postponement-2026-09-11/p-b9e15aa6f19403b036ecdf39 (context), news-construction-check-out-2026-02-14/p-86fb15875223b8fe6e2ff18a (cited), hrpbw-advice-281-check-out-construction/p-14d60db53a48869ba5d70323 (context), hrpbw-advice-281-check-out-construction/p-a88c1f49963a53d3602439b5 (cited), hrpbw-advice-281-check-out-construction/p-d84646e9001b33a9e79f8fb3 (context), hrpbw-advice-281-check-out-construction/p-b3433341fcc687975bc0415e (context), hrpbw-advice-281-check-out-construction/p-3b680f377d402f932ce39af3 (cited), hrpbw-advice-281-check-out-construction/p-23fbd5817c4c90410a355e2d (cited), nar-advice-2465-attendance-registration/p-b9aa19ddf939783e8d85abfa (cited), nar-advice-2465-attendance-registration/p-9a3725d80fd54c835bfa2c88 (cited), nar-advice-2465-attendance-registration/p-9f023fc84b0818ad77c1bd57 (context), nar-advice-2465-attendance-registration/p-1f4a58d40d77313b6530b667 (context), chamber-dossier-56k1378-programme-act-2026/p-14d7ef59d61e463a7ac28092 (context), chamber-dossier-56k1378-programme-act-2026/p-906b1be9578167fef9fab092 (cited), chamber-dossier-56k1378-programme-act-2026/p-85f98caa57279dcd536f683d (context), beswic-check-out-at-work-2026-10-09/p-4e0469e6a7a23e68b9093a41 (context), beswic-check-out-at-work-2026-10-09/p-2930d3634d838e7ad836b8fe (cited), beswic-check-out-at-work-2026-10-09/p-2dba88609328825894a05e79 (context), beswic-check-out-at-work-2026-10-09/p-b278fda4a3de262f73aafe01 (cited), beswic-check-out-at-work-2026-10-09/p-04779ecbd71dc9f6868c6033 (context), council-of-state-advice-79084-checkinatwork-2026-04-15/p-eac31bd69687c59e441c5132 (context), council-of-state-advice-79084-checkinatwork-2026-04-15/p-264ef9a640accfa1e686f2dc (cited), council-of-state-advice-79084-checkinatwork-2026-04-15/p-b58dcf3132c395b2bf5f883b (context), council-of-state-advice-79084-checkinatwork-2026-04-15/p-7afb3b54ec56f29da1ac85f2 (context), council-of-state-advice-79084-checkinatwork-2026-04-15/p-fce0ffc083ee50d5236494c6 (cited), council-of-state-advice-79084-checkinatwork-2026-04-15/p-47238a5ef17df6a6de24514b (context), council-of-state-advice-79084-checkinatwork-2026-04-15/p-4507aefd9b2661495eef0229 (cited), council-of-state-advice-79084-checkinatwork-2026-04-15/p-91c7af8b7b9eb5b1af06f69c (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-8682cab9d0bf2bdcb82cb559 (cited), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-72772a730fffdeb02506a31c (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-382351b3d3131cc0fede9024 (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-b4bdfe12e05e792dfd89132c (cited), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-7fc486dba6e7deb19aa02d81 (cited), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-8022941ba2ffba6aede46692 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3c073326-274c-41a4-b7e3-217331ef2a2a","kind":"amendment","title":"Royal decree of 16 September 2026 (Gazette 25 September 2026) amending the royal decree of 11 February 2014 on electronic presence registration: full title, amended articles and entry into force on 1 January 2027","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2026-09-16","passageId":"p-f52df19615d30c8ddf5c4a05","quote":"SOCIALE ZEKERHEID SECURITE SOCIALE"},{"id":"e2","sourceId":"royal-decree-2026-09-16","passageId":"p-f52df19615d30c8ddf5c4a05","quote":"16 SEPTEMBER 2026. — Koninklijk besluit tot wijziging van het"},{"id":"e3","sourceId":"royal-decree-2026-09-16","passageId":"p-f52df19615d30c8ddf5c4a05","quote":"koninklijk besluit van 11 februari 2014 tot uitvoering van de"},{"id":"e4","sourceId":"royal-decree-2026-09-16","passageId":"p-f52df19615d30c8ddf5c4a05","quote":"artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde"},{"id":"e5","sourceId":"royal-decree-2026-09-16","passageId":"p-f52df19615d30c8ddf5c4a05","quote":"van 27 december 2012 tot invoering van de elektronische registratie"},{"id":"e6","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-0fe97914b0906c9da9b863e0","quote":"16 SEPTEMBER 2026. - Koninklijk besluit tot wijziging van het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter"},{"id":"e7","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-0fe97914b0906c9da9b863e0","quote":"van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen"},{"id":"e8","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-0fe97914b0906c9da9b863e0","quote":"Publicatie: 25 september 2026"},{"id":"e9","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-0fe97914b0906c9da9b863e0","quote":"Inwerkingtreding : 1 januari 2027"},{"id":"e10","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e11","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e12","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e13","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e14","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-3f238f838f8bc4529a23abea","quote":"Artikel 1. In artikel 1, eerste lid, van het koninklijk besluit van 11 februari 2014"},{"id":"e15","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-c603c4996ac6e7824e269587","quote":"Art. 2. In artikel 4 van hetzelfde besluit"},{"id":"e16","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-8277d5f64c7644bb84f890c4","quote":"Art. 3. In artikel 7, 4"},{"id":"e17","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-f546d0b63c25d6d5a5e07ee9","quote":"Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6"},{"id":"e18","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-4ee23068a98e01805696b683","quote":"Art. 5. In artikel 9 van hetzelfde besluit"},{"id":"e19","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-e13d5c7e2ad47ec29a7c9659","quote":"Art. 6. Artikel 10 van hetzelfde besluit wordt opgeheven."},{"id":"e20","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-d5b36c8d95586fed9cdd8a1f","quote":"Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5"},{"id":"e21","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-98b23182f24e79625c7b15d8","quote":"belast met de uitvoering van dit besluit"},{"id":"e22","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen"},{"id":"e23","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;"},{"id":"e24","sourceId":"programme-act-2026","passageId":"p-53b2450c31c8663d5ce8efed","quote":"verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats."},{"id":"e25","sourceId":"programme-act-2026","passageId":"p-641cebde95f9dd3aa4ddd8f1","quote":"zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten."},{"id":"e26","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"paragraaf 1 wordt aangevuld met de woorden \"bij elke aankomst en vertrek\";"},{"id":"e27","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"zelf over een registratiemiddel beschikken."},{"id":"e28","sourceId":"programme-act-2026","passageId":"p-6f45c7903d3e138bf58d2fab","quote":"een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit"},{"id":"e29","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027."},{"id":"e30","sourceId":"programme-act-2026","passageId":"p-b279b0d240c651b857093dd1","quote":"op de bouwplaats registreert bij elke aankomst en elk vertrek"},{"id":"e31","sourceId":"programme-act-2026","passageId":"p-06a50aa47a73d628a4081a40","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum, en uiterlijk op 1 januari 2027."},{"id":"e32","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e33","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e34","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e35","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Meer informatie volgt binnenkort op de portaalpagina van Check in and out at work."},{"id":"e36","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-11c7b10b1ca25d1f0689c960","quote":"intussen heeft de RSZ bevestigd dat de inwerkingtreding wordt verschoven naar 1 april 2027"},{"id":"e37","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-7f9e5914699349f4138ce20a","quote":"Tot en met 31 maart 2027 blijft het huidige systeem van aanwezigheidsregistratie van toepassing."},{"id":"e38","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-7f9e5914699349f4138ce20a","quote":"Vanaf 1 april 2027 zullen de nieuwe regels effectief van kracht worden."},{"id":"e39","sourceId":"news-construction-check-out-2026-02-14","passageId":"p-86fb15875223b8fe6e2ff18a","quote":"De ministerraad keurt een ontwerp van koninklijk besluit goed dat de elektronische registratie van werknemers bij het verlaten van een tijdelijke of mobiele bouwplaats verplicht."},{"id":"e40","sourceId":"news-construction-check-out-2026-02-14","passageId":"p-86fb15875223b8fe6e2ff18a","quote":"De registratie moet onmiddellijk en ter plaatse gebeuren."},{"id":"e41","sourceId":"news-construction-check-out-2026-02-14","passageId":"p-86fb15875223b8fe6e2ff18a","quote":"Het ontwerp van koninklijk besluit wordt ter advies voorgelegd aan de Gegevensbeschermingsautoriteit, de Hoge Raad voor Preventie en Bescherming op het werk, en de Raad van State."},{"id":"e42","sourceId":"hrpbw-advice-281-check-out-construction","passageId":"p-a88c1f49963a53d3602439b5","quote":"De Hoge Raad voor Preventie en Bescherming op het Werk brengt een unaniem positief advies uit over het"},{"id":"e43","sourceId":"hrpbw-advice-281-check-out-construction","passageId":"p-3b680f377d402f932ce39af3","quote":"Het OKB brengt terminologische wijzigingen aan in het KB van 11 februari 20141, teneinde het aan te passen"},{"id":"e44","sourceId":"hrpbw-advice-281-check-out-construction","passageId":"p-23fbd5817c4c90410a355e2d","quote":"overgangstermijn, zodat alle betrokken partijen tijdig kunnen worden geïnformeerd en de noodzakelijke"},{"id":"e45","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-9a3725d80fd54c835bfa2c88","quote":"uiterlijk op 1 januari 2027 is vastgesteld."},{"id":"e46","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-b9aa19ddf939783e8d85abfa","quote":"van koninklijk besluit artikel 4 van het koninklijk besluit van 11 februari 2014 aanpast"},{"id":"e47","sourceId":"chamber-dossier-56k1378-programme-act-2026","passageId":"p-906b1be9578167fef9fab092","quote":"Indieningsdatum 23/02/2026"},{"id":"e48","sourceId":"chamber-dossier-56k1378-programme-act-2026","passageId":"p-906b1be9578167fef9fab092","quote":"Stemming Kamer 28/05/2026"},{"id":"e49","sourceId":"chamber-dossier-56k1378-programme-act-2026","passageId":"p-906b1be9578167fef9fab092","quote":"Staatsblad datum 01/06/2026"},{"id":"e50","sourceId":"beswic-check-out-at-work-2026-10-09","passageId":"p-2930d3634d838e7ad836b8fe","quote":"De regelgeving wordt nu verder uitgebreid met een verplichte registratie bij het verlaten van de werf vanaf 1 april 2027: Check Out at Work."},{"id":"e51","sourceId":"beswic-check-out-at-work-2026-10-09","passageId":"p-b278fda4a3de262f73aafe01","quote":"Dit besluit past het bestaande KB van 11 februari 2014 aan de nieuwe wettelijke context aan en legt de praktische regels vast voor de IN- en OUT-registratie."},{"id":"e52","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-264ef9a640accfa1e686f2dc","quote":"Het advies, waarvan de tekst hierna volgt, is gegeven op 15 april 2026."},{"id":"e53","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-fce0ffc083ee50d5236494c6","quote":"anticipatieve registratie uit te sluiten."},{"id":"e54","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-fce0ffc083ee50d5236494c6","quote":"Het ontwerp vindt rechtsgrond in het in de aanhef vermelde artikel 31ter, §§ 1,"},{"id":"e55","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-fce0ffc083ee50d5236494c6","quote":"Gegevensbeschermingsautoriteit werden gevraagd, maar nog"},{"id":"e56","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-4507aefd9b2661495eef0229","quote":"de Koning te bepalen datum en uiterlijk op 1 januari 2027"},{"id":"e57","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-4507aefd9b2661495eef0229","quote":"datum in werking te laten treden als de bepalingen van hoofdstuk 1 van titel 6 van de voormelde,"},{"id":"e58","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-4507aefd9b2661495eef0229","quote":"werking te laten treden bij het thans te nemen besluit,"},{"id":"e59","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-8682cab9d0bf2bdcb82cb559","quote":"20 maart 2026 20 mars 2026"},{"id":"e60","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-b4bdfe12e05e792dfd89132c","quote":"een check-out in real time voorziet en dat op 1 januari"},{"id":"e61","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-b4bdfe12e05e792dfd89132c","quote":"2027 in werking zou treden, moet daarom zorgen voor"},{"id":"e62","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-7fc486dba6e7deb19aa02d81","quote":"De voorafgaande registratie zal worden afge-"},{"id":"e63","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-7fc486dba6e7deb19aa02d81","quote":"ringsbesluit werd reeds in eerste lezing goedgekeurd"},{"id":"e64","sourceId":"programme-act-2026","passageId":"p-53b2450c31c8663d5ce8efed","quote":"het tweede lid wordt opgeheven"},{"id":"e65","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"paragraaf 3 wordt opgeheven"},{"id":"e66","sourceId":"programme-act-2026","passageId":"p-641cebde95f9dd3aa4ddd8f1","quote":"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt"}],"actor":{"text":"Royal decree of 16 September 2026, published under the Federal Public Service Social Security heading in the Gazette of 25 September 2026; the ministers for Work, Social Affairs and Combating Social Fraud are charged with its implementation.","evidenceIds":["e1","e2","e6","e8","e21"]},"action":{"text":"Amends the royal decree of 11 February 2014 implementing arts. 31ter, 31quinquies, 31sexies and 31septies of the Act of 4 August 1996 on well-being at work and art. 13 of the Act of 27 December 2012 introducing electronic presence registration on temporary or mobile construction sites: art. 1 (database security standard), art. 4 (simultaneous and anticipatory registration wording removed), art. 7, 4° (last sentence repealed), art. 8, 6° (replaced), art. 9 (immediate registration only), art. 10 (repealed) and art. 11, 5° (repealed). Its art. 8 also brings into force title 6, chapter 1 of the Programme Act of 30 May 2026 (arts. 124 to 131), which amends the Welfare Act of 4 August 1996: registration data include the time of each arrival on and each departure from the site (art. 31ter, § 2, 6°, with new 5° and 7°; art. 124); the persons of art. 31quater, § 1 are responsible for delivering, placing and keeping the on-site device working, and the second paragraph of art. 31quater, § 2 is repealed (art. 125; the content of the repealed paragraph is not read here); contractors and subcontractors make sure each person who enters the site on their behalf (in zijn opdracht) can register before entering or leaving the site, and data are sent immediately (art. 126); registration is at each arrival and departure instead of daily, with the social security online application each person must have own registration means, and paragraph 3 of art. 31sexies is repealed (art. 127, 4°; the content of the repealed paragraph is not read here); access to the data needs a prior deliberation of the information security committee instead of an authorisation of the sectoral committee (art. 128); and Social Penal Code art. 132/1 follows the arrival-and-departure wording (art. 130).","evidenceIds":["e2","e3","e4","e5","e6","e7","e14","e15","e16","e17","e18","e19","e20","e22","e23","e24","e25","e26","e27","e28","e30","e64","e65","e66"]},"timing":[{"text":"Art. 8: this decree and title 6, chapter 1 of the Programme Act of 30 May 2026 enter into force on 1 January 2027; the 2014 wording stays in force until 31 December 2026. Justel's metadata gives the same date.","evidenceIds":["e9","e10","e11","e12","e13"]},{"text":"Programme Act arts. 129 and 131 leave the entry into force of sections 1 (Welfare Act) and 2 (Social Penal Code) to a date set by the King and at the latest 1 January 2027; art. 8, 1° of this decree sets 1 January 2027 for the whole of chapter 1, so both sections and this decree start on the same day.","evidenceIds":["e11","e29","e31"]},{"text":"RSZ guidance (Checkinatwork portal notice of 30 July 2026, INSTRUCTION, not law): the IN and OUT registration obligation of title 6, chapter 1 of the Programme Act will only take effect on 1 April 2027, to ensure a fully working application, and from that date works in immovable property can no longer be registered in Check in at work; more information is to follow on the Check in and out at work portal page. This differs from the 1 January 2027 that art. 8 of this decree (legislation) sets.","evidenceIds":["e32","e33","e34","e35"]},{"text":"SECONDARY commentary (Liantis, 11 September 2026, not law): RSZ confirmed that the entry into force moves to 1 April 2027 and the current system applies until 31 March 2027; no legal instrument for 1 April 2027 is named. Art. 8 of this decree (legislation) still sets 1 January 2027.","evidenceIds":["e36","e37","e38"]},{"text":"Preparatory history (not law): the Council of Ministers approved the draft royal decree on 13 February 2026 (government press release, news.belgium.be, INSTRUCTION) and sent it for advice to the Data Protection Authority, the High Council for Prevention and Protection at Work and the Council of State; the High Council gave a unanimous positive advice on 2 June 2026, describing the draft as terminological changes adapting the 2014 decree to the Programme Act, and asked for a sufficiently broad transitional period; the National Labour Council (advice 2.465 of 21 October 2025) noted that the draft decree's entry into force was set at the latest on 1 January 2027. The Programme Act bill was filed on 23 February 2026, adopted by the Chamber on 28 May 2026 and published in the Gazette on 1 June 2026 (Chamber dossier 56K1378).","evidenceIds":["e39","e40","e41","e42","e43","e44","e45","e46","e47","e48","e49"]},{"text":"FOD WASO guidance (Beswic, 9 October 2026, INSTRUCTION, not law): describes this decree as adapting the 2014 decree to the new legal context and laying down the practical rules for IN and OUT registration, and puts compulsory registration on leaving the site from 1 April 2027; it names no text for the April date. Art. 8 of this decree (legislation) sets 1 January 2027.","evidenceIds":["e50","e51"]},{"text":"Council of State, advice 79.084/16 of 15 April 2026 (not law): the draft aims to exclude anticipatory registration and has its legal basis in Welfare Act art. 31ter, §§ 1, second paragraph, and 3; the advices of the High Council and of the Data Protection Authority had been requested but not yet received; draft art. 7 set entry into force on a date set by the King and at the latest 1 January 2027, which the Council found pointless as a delegation to the King himself; the delegate confirmed the aim was the same date as title 6, chapter 1 of the Programme Act, and the Council advised that the decree itself bring those provisions into force if that was intended. Art. 8 of the signed decree does that, setting 1 January 2027 for both.","evidenceIds":["e52","e53","e54","e55","e56","e57","e58"]},{"text":"Social Affairs committee report of 20 March 2026 (doc 56-1378/024, parliamentary record, not law): the minister says the system with check-in and check-out in real time would enter into force on 1 January 2027, that prior registration will be abolished, and that the implementing decree had been approved in first reading by the Council of Ministers.","evidenceIds":["e59","e60","e61","e62","e63"]}],"limitations":["Verified in checkinatwork-amendment-royal-decree-2026-09-16 (Justel text, numac 2026201998) and the Gazette excerpt royal-decree-2026-09-16 (printed pages 51471 and 51472): full title, operative arts. 1 to 9 and entry into force on 1 January 2027 (art. 8). The two texts agree; the Justel metadata line \"Inwerkingtreding\" is publisher metadata, art. 8 is the legislation.","Programme Act of 30 May 2026, title 6, chapter 1 (chapter heading and arts. 124 to 131) read in programme-act-2026 (Justel page as published); it shows the amending instructions, not the consolidated Welfare Act or Social Penal Code. The detailed claims are in separate propositions (arts. 124 to 127 and 130 to 131 from other batches, art. 128 in lk-d952d541-6347-4755-81a0-72dac444becd).","The decree contains no transitional provision. Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8. Still open after the RSZ pages, the Beswic article, the National Labour Council and High Council advices and the Liantis commentary: which legal rules apply to registrations between 1 January and 31 March 2027 (Liantis, SECONDARY, says only that the current system stays in place until 31 March 2027; the RSZ notice says only that from 1 April 2027 works in immovable property can no longer be registered in Check in at work, implying that service stays in use until then); the technical channel and data for a departure (OUT) (RSZ guidance in rsz-ciao-leaflet-construction and rsz-ciao-employer-page now says the person registers their own arrival and departure immediately and on site; no interface specification was archived); and how anticipatory registrations made before 1 January 2027 for later days are treated.","Justel has no consolidated version of the 2014 decree from 2027 yet; the archived base text royal-decree-2014-02-11 stops at 19 December 2022. The decree of 16 September 2026 does not add departure registration to the decree's own art. 7; departure registration rests on the Act (art. 31ter, § 2, 6° and art. 31sexies, § 1 as amended).","Gazette PDF is two-column (Dutch and French interleaved in extraction); the archived copy is an excerpt of the edition (PDF pages 37 and 38; ADR 0055).","The preparatory texts were read as archived: the press release of 14 February 2026 (news-construction-check-out-2026-02-14) and High Council advice 281 describe the draft, not the signed decree; the National Labour Council advice 2.465 cites draft article numbers (draft arts. 1, 4 and 5 for arts. 4, 9 and 10 of the 2014 decree) that differ from the signed decree (arts. 2, 5 and 6); the Council of State's advice 79.084/16 is now archived and read (council-of-state-advice-79084-checkinatwork-2026-04-15); the Data Protection Authority's advice 142/2026 of 1 July 2026 on the draft decree is archived (dpa-advice-2026-142-construction-attendance-royal-decree, French, not law; not used as evidence for the claims): it had no particular data-protection observation on the draft, referred back to its advice 24/2026 on the Programme Act, and asked to delete the reference in art. 1 of the 2014 decree to security standards set by the Authority, because it is not competent to set them; art. 1 of the signed decree replaces that reference by measures under art. 32 of Regulation (EU) 2016/679.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: Council of State advice 79.084/16 and committee report 024 are archived and read; two timing claims were added and the limitation that said the advice and the reports were not read was corrected. Both give only 1 January 2027; the advice explains why art. 8 itself brings the Act's chapter into force. No text gives a legal basis for 1 April 2027; the Data Protection Authority's advice 142/2026 (dpa-advice-2026-142-construction-attendance-royal-decree) names no start date.","LR5 improvement 2026-12-10: action now also records art. 125, 2° (repeal of the second paragraph of art. 31quater, § 2), art. 127, 4° (repeal of paragraph 3 of art. 31sexies) and the words 'in zijn opdracht' of art. 126, with new evidence from the Programme Act of 30 May 2026; what the repealed paragraphs said is not stated here because their text is not quoted in this record."]}
```

## lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba

- inputSha256: `21d4bebc845dd2f48b4a81bfa991c45f18b385151d22c2cae622094d8ad7a547`
- dependencyDigests: `{}`
- passages: rsz-first-recruitment-reduction/p-5a850e48d5dcf47b7a707de7 (cited), rsz-first-recruitment-reduction/p-c296d8562e725d52906fce08 (cited), rsz-first-recruitment-reduction/p-f3f853a046224e55715f4d22 (cited), rsz-first-recruitment-reduction/p-42094ae3fe9bbe765188d735 (cited), rsz-first-recruitment-reduction/p-c8581a6b2f190570fb5abe80 (context), rsz-first-recruitment-reduction/p-7db3218b2ecef5924e28cb03 (cited), rsz-first-recruitment-reduction/p-8b8d478b836f940b5f2a1141 (context), rsz-first-recruitment-reduction/p-75fcdde9e0566e50485630a5 (cited), rsz-first-recruitment-reduction/p-9841dcaecd625a5d18945c4a (context), rsz-first-recruitment-reduction/p-c17a150c55c9bf7536ce6b24 (context), programme-act-i-2002-12-24/p-25dbef82668e7852605714f1 (context), programme-act-i-2002-12-24/p-e1090602b2acc0bab4a9c0da (cited), programme-act-i-2002-12-24/p-d9d4d5e309033fcbb07a16ee (context), contribution-reductions-royal-decree-2003-05-16/p-311519a2e3962efb0d54aa22 (context), contribution-reductions-royal-decree-2003-05-16/p-eb61fc235205d54108b266fa (cited), contribution-reductions-royal-decree-2003-05-16/p-200fefb1ebc12c6d3d9d39a0 (cited), contribution-reductions-royal-decree-2003-05-16/p-d730f26018bd398a596fa90a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba","kind":"threshold","title":"RSZ instructions 2026/4 (not law): first-recruitment reduction requires additional employment within the technical business unit (TBE): heads on the hiring day must exceed the 12-month maximum (ignoring the 5 highest days) by at least one, and the increase must be kept for one month","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"Om het recht op de vermindering te openen mag de nieuwe werknemer geen werknemer vervangen binnen een TBE. Het moet dus gaan om een meertewerkstelling."},{"id":"e2","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"eerst bepaalt men het maximum aantal werknemers (koppen) dat gelijktijdig binnen de TBE tewerkgesteld was in de loop van de 12 maanden (dag op dag) die de indienstname voorafgaan (A);"},{"id":"e3","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"in de telberekening worden de 5 dagen met het hoogste aantal werknemers niet langer meegeteld om de maximumtewerkstelling te bepalen in de referteperiode van 12 maanden"},{"id":"e4","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"vervolgens neemt men het totaal aantal werknemers dat op de eerste dag door de nieuwe werkgever in dienst genomen wordt, verhoogd met het aantal werknemers dat eventueel nog tewerkgesteld is door andere werkgevers in de TBE (B)."},{"id":"e5","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"Indien (B) ten minste één meer bedraagt dan (A), wordt het recht op de doelgroepvermindering eerste aanwerving van een 1ste (2de, 3de, 4de of 5de) werknemer geopend."},{"id":"e6","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"wordt de voorwaarde toegevoegd dat deze meertewerkstelling 1 maand aangehouden moet worden ná datum van indienstname; het gaat om het aantal werknemers binnen de gehele TBE"},{"id":"e7","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5a850e48d5dcf47b7a707de7","quote":"deze functioneert grotendeels als één geheel (nauw samenwerkende entiteiten), maar bestaat formeel uit verschillende juridische entiteiten"},{"id":"e8","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5a850e48d5dcf47b7a707de7","quote":"het gaat om juridische entiteiten die elkaar chronologisch opvolgen en/of die het gevolg zijn van afsplitsingen"},{"id":"e9","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5a850e48d5dcf47b7a707de7","quote":"het bepalen van de rang gebeurt op het niveau van de technische bedrijfseenheid"},{"id":"e10","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5a850e48d5dcf47b7a707de7","quote":"het bepalen van de rang gebeurt nog steeds op het niveau van de juridische entiteit"},{"id":"e11","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"Bij de ranginname wordt steeds rekening gehouden met de werknemers die reeds voorheen in de TBE tewerkgesteld waren."},{"id":"e12","sourceId":"rsz-first-recruitment-reduction","passageId":"p-42094ae3fe9bbe765188d735","quote":"een werknemer die in dienst treedt na 31 december 2021, voor de telling en de ranginname de nieuwe regels met betrekking tot simultane en historische TBE"},{"id":"e13","sourceId":"rsz-first-recruitment-reduction","passageId":"p-75fcdde9e0566e50485630a5","quote":"het recht als gevolg van een indienstname vóór 1 januari 2022, blijft behouden"},{"id":"e14","sourceId":"rsz-first-recruitment-reduction","passageId":"p-7db3218b2ecef5924e28cb03","quote":"B: er wordt geen recht geopend omdat de mogelijke rang 1 en 2 al ingenomen zijn in de TBE en rang 3 nog niet"},{"id":"e15","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5a850e48d5dcf47b7a707de7","quote":"moeten er in die juridische entiteit in de loop van het kwartaal minstens 3 werknemers tegelijkertijd tewerkgesteld zijn"},{"id":"e16","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"voor juridische entiteiten die geen deel uitmaken van een TBE, verandert er niets."},{"id":"e17","sourceId":"rsz-first-recruitment-reduction","passageId":"p-75fcdde9e0566e50485630a5","quote":"behalve in het geval meerdere 1ste of nde verminderingen bij 1 werkgever toegepast werden; dit was echter reeds uitzonderlijk"},{"id":"e18","sourceId":"rsz-first-recruitment-reduction","passageId":"p-75fcdde9e0566e50485630a5","quote":"de werkgever zal dan moeten kiezen voor wie hij een bepaalde vermindering toepast"},{"id":"e19","sourceId":"programme-act-i-2002-12-24","passageId":"p-e1090602b2acc0bab4a9c0da","quote":"kan het voordeel van deze onderafdeling niet genieten wanneer de nieuw in dienst genomen werknemer een werknemer vervangt die in de loop van de twaalfmaanden voorafgaand aan de datum van indiensttreding bij dezelfde technische bedrijfseenheid in dienst was."},{"id":"e20","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-eb61fc235205d54108b266fa","quote":"- A: het maximum aantal werknemers dat gelijktijdig bij de technische bedrijfseenheid in dienst was in de loop van de twaalf maanden die de indiensttreding voorafgaan, waarbij geen rekening wordt gehouden met het hoogste aantal werknemers dat tewerkgesteld was op eenzelfde kalenderdag en dit voor maximum 5 dagen in diezelfde referteperiode van 12 maanden;\n- B: het totale aantal werknemers dat bij de technische bedrijfseenheid in dienst is op de datum dat de nieuwe werknemer in dienst treedt.\nAls B niet groter is dan A, dan wordt de nieuw aangeworven werknemer beschouwd als een vervanger."},{"id":"e21","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"de bijkomende tewerkstelling minstens één maand na de datum van indiensttreding aanhoudt."},{"id":"e22","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-eb61fc235205d54108b266fa","quote":"(1)<Ingevoegd bij KB 2022-01-27/12, art. 3, 068; Inwerkingtreding : 01-01-2022>"}],"actor":{"text":"Employer hiring a worker for whom it wants to open a first-recruitment reduction right (1st to 5th rank), in particular one that belongs to a technical business unit (TBE).","evidenceIds":["e1"]},"action":{"text":"For an employer that belongs to a simultaneous or historical TBE: opens the right only if the hire is additional employment and not a replacement within the TBE: A = the maximum number of heads employed at the same time in the TBE during the 12 months (day to day) before the hire, leaving out the 5 calendar days with the highest numbers; B = the workers hired on the first day by the new employer plus those still employed by the other employers in the TBE; the right opens if B exceeds A by at least one.","evidenceIds":["e1","e2","e3","e4","e5","e16"]},"conditions":[{"text":"The additional employment must be maintained for one month after the hiring date, counted over the whole TBE.","evidenceIds":["e6"]},{"text":"A simultaneous TBE (closely cooperating, formally separate entities) fixes the rank at TBE level; a historical TBE (successive or split-off entities) fixes it at the level of the legal entity; workers previously employed in the TBE always count for the rank.","evidenceIds":["e7","e8","e9","e10","e11"]},{"text":"In a simultaneous TBE, to apply for example the 3rd-worker reduction in one legal entity, that entity must itself employ at least 3 workers at the same time during the quarter; the RSZ worked example shows no right opening where ranks 1 and 2 are already taken in the TBE and the entity does not reach 3 workers.","evidenceIds":["e14","e15"]},{"text":"Law behind the RSZ test: art. 344 of the Programme Act (I) of 24 December 2002 refuses the reduction when the new worker replaces a worker who was employed in the same technical business unit during the twelve months before the hire, and art. 15/1 of the royal decree of 16 May 2003 (in force 1 January 2022) treats the new worker as a replacement when B, the total number of workers employed in the unit on the date of the hire, is not higher than A, the highest number employed there at the same time in the twelve months before, leaving out at most the 5 highest days. Art. 16, § 7, of that decree requires, for the reductions of the 2nd to 5th worker, that the additional employment lasts at least one month after the hire.","evidenceIds":["e19","e20","e21","e22"]}],"exceptions":[{"text":"Exception to the retention of rights opened by a hire before 1 January 2022: where several 1st or nth reductions were applied at one employer, the employer must choose for whom it applies a given reduction.","evidenceIds":["e17","e18"]}],"timing":[{"text":"These TBE counting rules apply to workers hired after 31 December 2021; rights opened by a hire before 1 January 2022 are kept.","evidenceIds":["e12","e13"]}],"quantities":[{"text":"B must be at least A + 1; 5 tolerance days in the 12-month reference period; one month of maintained additional employment.","evidenceIds":["e3","e5","e6"]}],"limitations":["Research package rq-9b3086f45a0bfc94b754bba57be7d3bd. Passages p-5a850e48d5dcf47b7a707de7, p-c296d8562e725d52906fce08, p-f3f853a046224e55715f4d22, p-42094ae3fe9bbe765188d735, p-75fcdde9e0566e50485630a5 and p-7db3218b2ecef5924e28cb03. The TBE definition indicators (social link, socio-economic links, same premises) are in context passage p-c8581a6b2f190570fb5abe80, outside this package, and are not proposed. Assigned passage p-7db3218b2ecef5924e28cb03 holds a worked example of rank-taking in a simultaneous TBE (evidence e14).","Source: RSZ administrative instructions for the DmfA, edition 2026/4, chapter on the first-recruitment target-group reduction (text-only snapshot). This is an administrative instruction of the social security office, not legislation; it explains the Programme Act (I) of 24 December 2002 (archived in consolidated form as programme-act-i-2002-12-24; see arts. 336 and 342 to 344), the Act of 16 October 2023 on various social security provisions (not archived) and the Programme Act of 30 May 2026 (archived as programme-act-2026; arts. 103 to 108 amend the reduction from 1 July 2026, see lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab). The royal decree of 16 May 2003 is archived in consolidated form (contribution-reductions-royal-decree-2003-05-16, text updated to 7 July 2026); its art. 16, as amended by the royal decree of 30 June 2026, grants the reductions for workers hired from 1 July 2026. The transitional rules under Programme Act 2026 art. 107 were not found in the archive. Its art. 15/1 lays down the A/B replacement test in law. The text was confirmed unchanged against the live page on 8 December 2026 (archived as rsz-first-recruitment-reduction-2026-12-08; same words apart from spacing and page navigation).","The snapshot is a flattened text export: tables are split into one cell per line and the order of some blocks is mixed (for example the end of the list of excluded workers appears in passage p-7db3218b2ecef5924e28cb03 after a worked example). Quotes are taken within single lines.","For Flie: Flie does not compute DmfA reductions; these rules matter for payroll-export reconciliation and for showing an administrator which hire may open which reduction rank. Any value shown is the company's or its social secretariat's, not a Flie determination.","LR5 improvement 2026-12-11: the A/B test is now stated for an employer in a TBE, as RSZ describes it ('geen werknemer vervangen binnen een TBE'); for legal entities outside a TBE RSZ says 'verandert er niets' (e16), but how the replacement test applies to them is not stated in the archived text (unknown). The RSZ exception to the retention of pre-2022 rights (several reductions of the same rank at one employer) was added.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3

- inputSha256: `bffe75d5f00825c93b970d20c0ca54888b982a2a9a95f5c7311aff15ce8bb9a1`
- dependencyDigests: `{}`
- passages: social-documents-royal-decree-1980/p-388e6db5c1e7c363f5c8f432 (context), social-documents-royal-decree-1980/p-340cfeac7f1cf70fba35bcbd (cited), social-documents-royal-decree-1980/p-8631a1a65a67b0d5fd88dff9 (cited), social-documents-royal-decree-1980/p-71e7d33f2123164fba734355 (context), social-documents-royal-decree-5-1978/p-1701321579b8bfee4dbd8c17 (context), social-documents-royal-decree-5-1978/p-b766be45c2b4e56bcf23d7ee (cited), social-documents-royal-decree-5-1978/p-cb6a4bd79e910ba3b9198a62 (context), dimona-royal-decree-2002/p-c9add839c3a5e69398edb453 (context), dimona-royal-decree-2002/p-383c723c1867d3d705485d7c (cited), dimona-royal-decree-2002/p-600810abf268859626c60a7f (context), social-documents-royal-decree-1980/p-2daae62c908d993830b406c7 (context), social-documents-royal-decree-1980/p-8ec18c7969b3c96608f8d7e6 (cited), social-documents-royal-decree-1980/p-768a1d2a66f7d93d15ba96b3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3","kind":"exception","title":"Royal decree of 8 August 1980, articles 3 and 3bis: Dimona replaces the general personnel register","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"De werkgever die de verplichting heeft om een onmiddellijke aangifte van tewerkstelling te verrichten krachtens het koninklijk besluit van 5 november 2002"},{"id":"e2","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"moet enkel een speciaal personeelsregister bijhouden in de gevallen bepaald in onderafdeling 2 van hoofdstuk II."},{"id":"e3","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"De werkgever die geen onmiddellijke aangifte van tewerkstelling moet verrichten"},{"id":"e4","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"algemeen personeelsregister bedoeld in onderafdeling 1 van hoofdstuk II en eveneens een speciaal personeelsregister bijhouden in de gevallen bepaald in onderafdeling 2 van hoofdstuk II."},{"id":"e5","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"Inwerkingtreding : 01-01-2003"},{"id":"e6","sourceId":"social-documents-royal-decree-1980","passageId":"p-8631a1a65a67b0d5fd88dff9","quote":"wordt vrijgesteld van de verplichting het personeelsregister bij te houden, op voorwaarde dat hij de gegevens bedoeld in artikel 2"},{"id":"e7","sourceId":"social-documents-royal-decree-1980","passageId":"p-8631a1a65a67b0d5fd88dff9","quote":"Inwerkingtreding : 01-10-2001"},{"id":"e8","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b766be45c2b4e56bcf23d7ee","quote":"vrijstellen van de verplichting om een algemeen personeelsregister bij te houden voor de werknemers wier gegevens medegedeeld worden."},{"id":"e9","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"moet, voor alle werknemers die uitgesloten worden uit het toepassingsgebied van hetzelfde besluit,"},{"id":"e10","sourceId":"social-documents-royal-decree-1980","passageId":"p-8631a1a65a67b0d5fd88dff9","quote":"van het koninklijk besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling"},{"id":"e11","sourceId":"dimona-royal-decree-2002","passageId":"p-383c723c1867d3d705485d7c","quote":"Het koninklijk besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven."},{"id":"e12","sourceId":"dimona-royal-decree-2002","passageId":"p-383c723c1867d3d705485d7c","quote":"Het koninklijk besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven."},{"id":"e13","sourceId":"dimona-royal-decree-2002","passageId":"p-383c723c1867d3d705485d7c","quote":"Ingevoegd bij W 2002-12-24/31, art. 207; Inwerkingtreding : 01-01-2003"},{"id":"e14","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"<KB 2003-02-25/31, art. 3, 009; Inwerkingtreding : 01-01-2003>"},{"id":"e15","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b766be45c2b4e56bcf23d7ee","quote":"<W 2003-01-24/33, art. 2, 011; Inwerkingtreding : 01-01-2003>"},{"id":"e16","sourceId":"dimona-royal-decree-2002","passageId":"p-383c723c1867d3d705485d7c","quote":"<Ingevoegd bij W 2002-12-24/31, art. 207; Inwerkingtreding : 01-01-2003>"},{"id":"e17","sourceId":"social-documents-royal-decree-1980","passageId":"p-8631a1a65a67b0d5fd88dff9","quote":"<Ingevoegd bij KB 2001-10-01/32, art. 1; Inwerkingtreding : 01-10-2001>"},{"id":"e18","sourceId":"social-documents-royal-decree-1980","passageId":"p-8ec18c7969b3c96608f8d7e6","quote":"§ 1. De werkgever bedoeld in artikel 3, § 1, die de werknemers op meerdere plaatsen tewerkstelt houdt een speciaal personeelsregister bij."},{"id":"e19","sourceId":"social-documents-royal-decree-1980","passageId":"p-8ec18c7969b3c96608f8d7e6","quote":"Worden vrijgesteld van de verplichting een speciaal personeelsregister bij te houden :\n1° de werkgever die zijn werknemers gewoonlijk minder dan vijf achtereenvolgende arbeidsdagen op éénzelfde plaats tewerkstelt;\n2° de werkgever die zijn werknemers tewerkstelt aan werken opgesomd in artikel 1 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken;\n3° de werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid, voor zijn uitzendkrachten."},{"id":"e20","sourceId":"social-documents-royal-decree-1980","passageId":"p-8ec18c7969b3c96608f8d7e6","quote":"Art. 11. <KB 2003-02-25/31, art. 5, 009; Inwerkingtreding : 01-01-2003>"}],"actor":{"text":"An employer that must make the immediate declaration of employment (Dimona) under the royal decree of 5 November 2002.","evidenceIds":["e1"]},"action":{"text":"Keeps only a special personnel register, in the cases set out in subsection 2 of chapter II (so no general personnel register).","evidenceIds":["e2"]},"conditions":[{"text":"An employer that does not have to make the immediate declaration keeps, for all workers excluded from the scope of that decree, one general personnel register and, in the cases of subsection 2, also a special personnel register.","evidenceIds":["e3","e9","e4"]},{"text":"Article 4 § 1bis of royal decree No. 5 empowers the King to exempt employers that communicate the prescribed data to the social-security collecting institution from keeping a general personnel register for the workers whose data are communicated.","evidenceIds":["e8"]},{"text":"Article 3bis (inserted in 2001) still refers to the earlier royal decrees of 22 February 1998 and 24 September 1998 on the immediate declaration: the employer covered by them is exempted from the personnel register on condition that it communicated the data listed in article 2 of that decree to the collecting institution. Both decrees were repealed by article 12quater of the Dimona royal decree of 5 November 2002 (inserted by the Act of 24 December 2002, in force 1 January 2003), so article 3bis now points to repealed decrees and the exemption for Dimona employers rests on article 3, § 1.","evidenceIds":["e6","e10","e11","e12","e13"]}],"exceptions":[{"text":"Article 11, § 1: a special personnel register is due from an employer that employs its workers at several places, but the following are exempted: the employer that usually employs its workers for fewer than five consecutive working days at one and the same place; the employer that employs its workers on works listed in article 1 of the Act of 6 April 1960 on construction works; and the employer under the joint committee for temporary agency work, for its agency workers.","evidenceIds":["e18","e19"]}],"timing":[{"text":"The Justel amendment notes give entry into force on 1 January 2003 for the article 3 wording and 1 October 2001 for article 3bis.","evidenceIds":["e5","e7"]}],"limitations":["Research package rq-2fbf2b3eccea22884c50c692b1d13e49, rq-b0c18e728742a4cc86f09533901e19bb (p-340cfeac7f1cf70fba35bcbd, p-8631a1a65a67b0d5fd88dff9, p-b766be45c2b4e56bcf23d7ee).","9 December 2026, archived texts: Justel's current pages of both decrees show no amendment after the text updates of the saved copies (see the source lines). Entry-into-force dates are still taken from Justel amendment notes and were not checked in the Gazette.","Flie relevance: Flie does not replace Dimona; a construction employer that makes Dimona declarations is not by article 3 required to keep a general personnel register in Flie, nor, for works listed in article 1 of the Act of 6 April 1960, a special personnel register (article 11, § 1; see lk-738f8d47-b135-4a65-ba46-42fbef72f6c0).","9 December 2026 follow-up: the status of the two 1998 decrees named in article 3bis was settled from the saved Dimona royal decree of 5 November 2002 (dimona-royal-decree-2002, art. 12quater): both are repealed from 1 January 2003, the date on which the present article 3 took effect. Article 3bis itself has not been repealed in the consolidated text.","9 December 2026, archived texts: Justel's page of the royal decree of 8 August 1980 as retrieved on 9 December 2026 (social-documents-royal-decree-1980-justel-2026-12-09) is byte-identical to the saved copy used here (same SHA-256), so Justel shows no amendment after the text update to 29 July 2019; an amendment Justel has not yet processed would not appear. Source: Justel consolidated text of the royal decree of 8 August 1980 on keeping social documents (Gazette 27 August 1980, in force 1 January 1981, text update to 29 July 2019); legislation. The extraction renders the section sign, the degree sign and some accented letters as a replacement character; quotes avoid those characters.","9 December 2026, archived texts: Justel's page of royal decree No. 5 as retrieved on 9 December 2026 (social-documents-royal-decree-5-1978-justel-2026-12-09) is byte-identical to the saved copy used here (same SHA-256), so Justel shows no amendment after the text update to 11 July 2022; an amendment Justel has not yet processed would not appear. Source: Justel consolidated text of royal decree No. 5 of 23 October 1978 on keeping social documents (Gazette 2 December 1978, text update to 11 July 2022); legislation. The extraction renders the section sign, the degree sign and some accented letters as a replacement character; quotes avoid those characters.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e14","e15","e16","e17","e20"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 3, Art. 4, Art. 11, Art. 12quater, Art. 3bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-58cb3cba-d2cc-4f21-acfc-f60f90f88e88

- inputSha256: `15ae8f9ea3656f7f7cc5165701a8048f927de7a36e4a36877ef85990d19faf19`
- dependencyDigests: `{}`
- passages: siod-checklist-2026/p-3ff5c5779f38de0f53e400f1 (context), siod-checklist-2026/p-c35b841b521993d0bb71ad19 (cited), siod-checklist-2026/p-030838670f60b112233c3da5 (cited), siod-checklist-2026/p-42a4c22da02b9d712d7d5688 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-58cb3cba-d2cc-4f21-acfc-f60f90f88e88","kind":"reference","title":"SIOD checklist 2026: documents to be shown immediately on a construction site","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"siod-checklist-2026","passageId":"p-c35b841b521993d0bb71ad19","quote":"Documenten (onmiddellijk voor te leggen)"},{"id":"e2","sourceId":"siod-checklist-2026","passageId":"p-c35b841b521993d0bb71ad19","quote":"1. Identiteitsdocumenten"},{"id":"e3","sourceId":"siod-checklist-2026","passageId":"p-c35b841b521993d0bb71ad19","quote":"2. Arbeidskaarten en verblijfsvergunningen (voor niet EU-onderdanen)"},{"id":"e4","sourceId":"siod-checklist-2026","passageId":"p-c35b841b521993d0bb71ad19","quote":"3. Deeltijdse werknemers: Arbeidsovereenkomst met werkroosters en afwijkingsdocumenten"},{"id":"e5","sourceId":"siod-checklist-2026","passageId":"p-c35b841b521993d0bb71ad19","quote":"4. Werklozen: controlekaarten die kunnen worden aangevraagd (behalve wanneer werknemers"},{"id":"e6","sourceId":"siod-checklist-2026","passageId":"p-c35b841b521993d0bb71ad19","quote":"2. EC3.2A (elektronische kaart): tijdelijke werkloze"},{"id":"e7","sourceId":"siod-checklist-2026","passageId":"p-c35b841b521993d0bb71ad19","quote":"Belangrijk: de prestaties moeten voorafgaandelijk aangeduid worden op de"},{"id":"e8","sourceId":"siod-checklist-2026","passageId":"p-c35b841b521993d0bb71ad19","quote":"worden naar zijn/haar: “Toestemming deeltijdse werkhervatting (TDWH)” afgeleverd door"},{"id":"e9","sourceId":"siod-checklist-2026","passageId":"p-c35b841b521993d0bb71ad19","quote":"Aan een uitzendkracht kan de inspecteur vragen zijn/haar elektronische"},{"id":"e10","sourceId":"siod-checklist-2026","passageId":"p-030838670f60b112233c3da5","quote":"toepassing is”) (kan eventueel achteraf worden voorgelegd);"},{"id":"e11","sourceId":"siod-checklist-2026","passageId":"p-030838670f60b112233c3da5","quote":"8. LIMOSA"},{"id":"e12","sourceId":"siod-checklist-2026","passageId":"p-030838670f60b112233c3da5","quote":"9. Het verslag van de periodieke keuring door een EDTC van de torenkraan, de"},{"id":"e13","sourceId":"siod-checklist-2026","passageId":"p-c35b841b521993d0bb71ad19","quote":"Indien een arbeidsongeschikte werknemer aan het werk wordt aangetroffen zal gevraagd\nworden naar zijn/haar: “Toestemming deeltijdse werkhervatting (TDWH)” afgeleverd door\nde adviserend geneesheer."},{"id":"e14","sourceId":"siod-checklist-2026","passageId":"p-030838670f60b112233c3da5","quote":"snelmontagekraan, de autolaadkraan, de hoogwerker, de vorkheftruck met heffunctie, de\nhijs- en hefhulpstukken, enz."}],"actor":{"text":"Persons working on a construction site and, through them, their employer.","evidenceIds":["e1"]},"action":{"text":"The checklist lists documents to be shown immediately on site: identity documents, work and residence permits for non-EU nationals, the employment contract with schedules and deviation documents for part-time workers, and unemployment control cards where applicable.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"For temporarily unemployed workers the electronic control card (EC3.2A) applies, and performance must be marked on it beforehand.","evidenceIds":["e6","e7"]},{"text":"The same list of documents to be shown immediately also names: for a worker who is incapacitated for work and is found working, the partial-resumption authorisation (TDWH) issued by the advisory physician; the Limosa declaration; and the periodic inspection report by an EDTC of lifting equipment such as a tower crane, quick-assembly crane, truck-mounted crane, aerial work platform, forklift with lifting function or lifting accessories. For temporary agency workers it says that the inspector may ask the worker to show the electronic contract with the agency.","evidenceIds":["e1","e8","e9","e11","e12","e13","e14"]}],"exceptions":[{"text":"The A1 certificate is on the same list but may, where applicable, be shown afterwards.","evidenceIds":["e10"]}],"limitations":["Research package rq-25cc0233a7925a036edac9016b6efcca (p-c35b841b521993d0bb71ad19). Context passages outside the package: p-030838670f60b112233c3da5.","Flie relevance: the list does not include Flie data; a company may decide whether workers keep digital copies of documents in Flie, which would raise personal-data questions not settled here.","Source: SIOD construction-sector checklist, version 31 March 2026: an administrative instruction (guidance), not legislation. It gives non-exhaustive examples, creates no obligation by itself and states that inspectors may ask for any document they consider necessary.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-5ee4c2a3-c56e-4236-9e6c-8f4f43ec013a

- inputSha256: `6e2664e709966b44ae12fc4a9766a3ef256ce6a9ec9fd948b21f959fd23a2e02`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-6d44341ae971e779efdf791b (context), royal-decree-2007-12-27-gazette/p-71c0c934e4113550e7117225 (cited), royal-decree-2007-12-27-gazette/p-933102734d68e99d9f6a885f (context), royal-decree-2007-12-27-gazette/p-c0a67699300c93bd898a795a (cited), royal-decree-2007-12-27-gazette/p-2c6ae17513b97de301ebca88 (context), royal-decree-2007-12-27-gazette/p-ab08b8238093c1ca0ddcfa2e (cited), royal-decree-2007-12-27-gazette/p-4c8144a57832b6f4f4aac1f2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5ee4c2a3-c56e-4236-9e6c-8f4f43ec013a","kind":"amendment","title":"Act of 27 December 2007: during 2008, contractor registration and radiation decisions published in the Moniteur belge, radiation effective against third parties from the tenth day of the following month","actor":{"text":"Federal legislator (Act of 27 December 2007 amending article 30bis of the Act of 27 June 1969); decisions of contractor registration commissions.","evidenceIds":["e1","e2"]},"action":{"text":"Replaces article 30bis, § 2, paragraphs 10 to 12: registration decisions, radiation decisions (without their reasons) and the operative part of final appeal rulings are published in the Moniteur belge; the registration publication states the granted work categories and whether the contractor is an employer.","evidenceIds":["e2","e3","e4"]},"exceptions":[{"text":"Radiation takes effect towards third parties only from the tenth day of the first month after its publication, without prejudice to paragraph 5 of § 2.","evidenceIds":["e5"]}],"timing":[{"text":"Article 2 applies from 1 January 2008 and ceases to apply on 31 December 2008.","evidenceIds":["e6","e7"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.","Contractor registration (enregistrement / registratie) was later abolished; verify current law before any use. This proposition describes the text as first published only.","Amending act as first published; the amended text of article 30bis must be read in its consolidated version for the relevant period. The referenced fifth paragraph (alinéa 5, vijfde lid) of § 2, in its 2007 version, was not traced in this archive; § 2 as a whole was later repealed (see the cross-check below), so the consolidated art. 30bis (social-security-act-1969) no longer shows it. It is not § 5 of art. 30bis, a different provision, which concerns the surcharge for a missed payment of the social withholding (p-07a31f6a647d23be01194a45, p-d256381376ae461ceb970f84).","Cross-check 2026-12-08: royal-decree-2007-12-27 (consolidated, amendments published up to 12.02.2026) shows the registration articles 4 to 18 as repealed by the royal decree of 3 August 2012, in force 1 September 2012 (e.g. p-209820b78b043e864cdc7609, p-4ec1b005ec0dc766170b4a1c), and social-security-act-1969 art. 30bis (Justel text updated to 02.07.2026) shows § 1, 5° and § 2 as repealed by the Act of 7 November 2011, in force 1 September 2012 (p-2e81f493b150b2b7a3791242). The act that removed registration from the Income Tax Code 1992 is not archived."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-71c0c934e4113550e7117225","quote":"27 DECEMBRE 2007. — Loi modifiant l’article 30bis de la loi du"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c0a67699300c93bd898a795a","quote":"27 avril 2007, les alinéas 10 à 12 sont remplacés par les dispositions"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c0a67699300c93bd898a795a","quote":"de chose jugée, sont publiées au Moniteur belge. La publication de"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c0a67699300c93bd898a795a","quote":"travaux accordées et si l’entrepreneur a ou non la qualité d’employeur."},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c0a67699300c93bd898a795a","quote":"qu’à partir du dixième jour du premier mois suivant la publication de"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-ab08b8238093c1ca0ddcfa2e","quote":"Art. 4. L’article 2 entre en vigueur le 1er janvier 2008 et cessera d’être"},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-ab08b8238093c1ca0ddcfa2e","quote":"en vigueur le 31 décembre 2008. L’article 3 entre en vigueur le"}]}
```

## lk-62e29324-da47-4caf-824c-dee7f27924b9

- inputSha256: `b4b54b33ce7e0732d2da1c9f15c383427a6dd024ea02b97f5af976e2f4fea617`
- dependencyDigests: `{}`
- passages: rsvz-withholding/p-afb09957dc88331aaa99ce81 (context), rsvz-withholding/p-ce1e3209ab973ec87bfae7b9 (cited), rsvz-withholding/p-5f368046fac871b02eed15f9 (context), rsz-withholding-billretainment-test-scenarios-v2-1/p-27d3370f8a41abf19cc4e381 (context), rsz-withholding-billretainment-test-scenarios-v2-1/p-6fed2588a6f6b5177ef4b467 (cited), rsz-withholding-billretainment-test-scenarios-v2-1/p-d8a6a5ee0f7fb3907eebd075 (cited), rsz-withholding-billretainment-test-scenarios-v2-1/p-8af355c9f039f379825978e6 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (context), royal-decree-38-1967/p-598ed73ca5f65638c93131da (cited), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), recovery-code-art-55/p-0efd8e5d3aecc5d521db4e14 (context), recovery-code-art-55/p-ca666b97bb201a4a20e8cb9b (cited), recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (context), rsz-withholding-contractors-clients-notice/p-1d100a31c61619d1b7775d90 (context), rsz-withholding-contractors-clients-notice/p-336c6516056c7f964822f266 (cited), rsz-withholding-contractors-clients-notice/p-40118ea9112b643eccb7f27c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62e29324-da47-4caf-824c-dee7f27924b9","kind":"threshold","title":"RSVZ guidance: combined withholding percentages on an invoice and 50% cap","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsvz-withholding","passageId":"p-ce1e3209ab973ec87bfae7b9","quote":"35% inhouding:\nEr is enkel een inhoudingsplicht van toepassing voor sociale schulden ten aanzien van de RSZ"},{"id":"e2","sourceId":"rsvz-withholding","passageId":"p-ce1e3209ab973ec87bfae7b9","quote":"15% inhouding:\nEr is enkel een inhoudingsplicht van toepassing voor sociale schulden in het kader van het sociaal statuut van de zelfstandigen."},{"id":"e3","sourceId":"rsvz-withholding","passageId":"p-ce1e3209ab973ec87bfae7b9","quote":"50% inhouding:"},{"id":"e4","sourceId":"rsvz-withholding","passageId":"p-ce1e3209ab973ec87bfae7b9","quote":"(15 %). Dit scenario impliceert dat er geen fiscale schulden zijn."},{"id":"e5","sourceId":"rsvz-withholding","passageId":"p-ce1e3209ab973ec87bfae7b9","quote":"De totale inhouding op de factuur (alle stelsels samen) kan nooit meer bedragen dan 50% van het totale factuurbedrag (exclusief btw)."},{"id":"e6","sourceId":"rsz-withholding-billretainment-test-scenarios-v2-1","passageId":"p-6fed2588a6f6b5177ef4b467","quote":"Sleutel RSZ RSVZ Fod Financiën Percentage Fiscal validity Percentage Social validity"},{"id":"e7","sourceId":"rsz-withholding-billretainment-test-scenarios-v2-1","passageId":"p-6fed2588a6f6b5177ef4b467","quote":"obligation obligation obligation 15  35"},{"id":"e8","sourceId":"rsz-withholding-billretainment-test-scenarios-v2-1","passageId":"p-6fed2588a6f6b5177ef4b467","quote":"obligation obligation noObligation 0  50"},{"id":"e9","sourceId":"rsz-withholding-billretainment-test-scenarios-v2-1","passageId":"p-d8a6a5ee0f7fb3907eebd075","quote":"noObligation obligation obligation 15  15"},{"id":"e10","sourceId":"rsvz-withholding","passageId":"p-ce1e3209ab973ec87bfae7b9","quote":"Een onderneming zal niet als schuldenaar van sociale schulden in het sociaal statuut van de zelfstandigen worden aangeduid als de onderneming al gelijktijdig werd aangeduid als schuldenaar van sociale schulden bij de RSZ en als schuldenaar van fiscale schulden bij de FOD Financiën."},{"id":"e11","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat\nzoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969"},{"id":"e12","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"en zoals bedoeld in artikel 55 van het\nWetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen."},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e14","sourceId":"recovery-code-art-55","passageId":"p-ca666b97bb201a4a20e8cb9b","quote":"De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e15","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-336c6516056c7f964822f266","quote":"De wetgeving inzake de verplichting tot inhouding op factuur voor sociale schulden van zelfstandigen"},{"id":"e16","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-336c6516056c7f964822f266","quote":"voorziet geen beperking."}],"actor":{"text":"A client consulting Check Inhoudingsplicht for a contractor.","evidenceIds":["e1"]},"action":{"text":"Withholds the percentage shown, which depends on which schemes' debts apply, never exceeding 50% in total.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"35%: only social debts towards the RSZ and/or PDOK and/or FBZB.","evidenceIds":["e1"]},{"text":"15%: only social debts under the self-employed social status.","evidenceIds":["e2"]},{"text":"50%: RSZ/fund debts (35%) together with self-employed social debts (15%); this scenario implies there are no tax debts.","evidenceIds":["e3","e4"]},{"text":"Not marked as RSVZ debtor: an undertaking already marked at the same time as debtor with the RSZ and with FPS Finance (RSVZ page). This matches the law: art. 15/1, § 1, 5° of royal decree no. 38 does not count as social debts the amounts of a debtor that already has a debt under art. 30bis or 30ter of the Act of 27 June 1969 and under art. 55 of the Recovery Code.","evidenceIds":["e10","e11","e12"]},{"text":"Limit to the debts, not mentioned on the RSVZ page: by law the 35% for RSZ and fund debts (art. 30bis, § 4, of the Act of 27 June 1969) and the 15% for tax debts (art. 55, § 3, of the Recovery Code) are limited, where applicable, to the amount of the debts at the moment of payment; for the 15% for self-employed social debts RSZ's notice (INSTRUCTION) says the law provides no such limit.","evidenceIds":["e13","e14","e15","e16"]}],"quantities":[{"text":"35%, 15% or 50% of the invoice amount excluding VAT; total withholding across all schemes capped at 50%.","evidenceIds":["e1","e2","e3","e5"]},{"text":"RSZ's BillRetainment test scenarios v2.1 (INSTRUCTION, simulation data of 13 March 2026), columns RSZ, RSVZ, FOD Financiën, fiscal %, social %: with obligations towards all three the result is 15% fiscal and 35% social, the RSVZ 15% not being shown; RSZ and RSVZ without tax debts give 0% and 50%; RSVZ and tax debts without RSZ debts give 15% and 15%. The first result matches the RSVZ page, which says that an undertaking already marked as debtor with both the RSZ and FPS Finance is not marked as RSVZ debtor; the page gives no percentage for tax debts together with RSVZ debts only, which the scenarios put at 15% and 15%.","evidenceIds":["e6","e7","e8","e9","e10"]}],"limitations":["RSVZ web guidance (instruction, not legislation) paraphrasing Programme Law of 22 December 2023 arts. 65-78 and Royal Decree No. 38; the archived page's publication date is not recorded. Verify against the authentic legal texts and implementing royal decrees, which may differ.","Research proposition only; empty arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and no executable rule.","The RSVZ page says that an undertaking already marked as debtor with both the RSZ and FPS Finance is not marked as RSVZ debtor; it gives no percentages for combinations with tax debts. RSZ's BillRetainment test scenarios v2.1 (`rsz-withholding-billretainment-test-scenarios-v2-1`, INSTRUCTION) do: RSZ, RSVZ and tax debts give 15% plus 35% (RSVZ part not shown, see lk-9416e834); RSVZ and tax debts give 15% plus 15%. These are simulation data, not law. No legal text stating a 50% cap as such was found, but the exclusion in art. 15/1, § 1, 5° of royal decree no. 38 has the same effect where debts exist in all three schemes.","Follow-up 2026-12-10: the BillRetainment test scenarios v2.1 were added as evidence for the combinations with tax debts (quantity claim).","Register 2026-12-10: the regulatory register entry REG-d2071c64-671b-403c-ba2f-cf46b0781181 (invoice withholding and joint liability) was added; its scope names the 15% for self-employed social debts and the caps, which is this proposition's subject."]}
```

## lk-8141b1c7-7adf-4832-88bc-77251c81cc7a

- inputSha256: `d5a3e1904536c7b8ab028a3b9c24bc0a5c6a6f275233abe737d64e2b0b82c826`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-4d79049d3254b2f748d06979 (context), rsz-royal-decree-1969/p-105cdcc27d1557d8fa0ea296 (cited), rsz-royal-decree-1969/p-a038692009c04d63cc8e40c1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8141b1c7-7adf-4832-88bc-77251c81cc7a","kind":"deadline","title":"RSZ royal decree 1969 art. 35bis: contributions on termination indemnities counted as wage are declared and paid by the end of the month after the quarter in which they are due (or, for a period wholly or partly past, in the month after the right was recognised); contributions on wage arrears in the month after recognition, at the rates of the quarters concerned","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"moeten de bijdragen die op het bedrag van (de door artikel 19,"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"ten laatste aangegeven en betaald worden, de laatste dag van de maand volgend op het kwartaal gedurende welke deze vergoedingen verschuldigd zijn indien ze op een toekomstige periode betrekking hebben"},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"moeten de bijdragen die op loonachterstallen verschuldigd zijn, ten laatste aangegeven en betaald worden in de maand die volgt op deze gedurende welke het recht van de werknemer op deze achterstallen werd erkend door de werkgever of door een in kracht van gewijsde gegane rechterlijke beslissing."},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"Op die achterstallen worden de bijdragepercentages en, in voorkomend geval, de loongrenzen toegepast die golden voor de kwartalen waarop de achterstallen betrekking hebben."},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"(1)<KB 2026-04-14/05, art. 5, 259; Inwerkingtreding : 02-05-2026>"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"zijn deze in voege op het ogenblik dat de werkgever, een einde stelde aan de dienstbetrekking van de werknemer"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"indien ze een periode dekken die geheel of gedeeltelijk voorbij is."},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"een aanvang vanaf het verstrijken van de termijnen vastgesteld in het eerste lid."},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-105cdcc27d1557d8fa0ea296","quote":"een aanvang vanaf het verstrijken van de termijn vastgesteld in het eerste lid."}],"actor":{"text":"Employer that owes termination indemnities counted as wage or pays wage arrears.","evidenceIds":["e1","e3"]},"action":{"text":"Declares and pays the contributions on these indemnities and arrears within the art. 35bis terms instead of the ordinary quarterly terms.","evidenceIds":["e2","e3"]},"conditions":[{"text":"For indemnities, the rates and ceilings are those in force when the employer ended the employment; for arrears, those of the quarters the arrears relate to.","evidenceIds":["e4","e6"]}],"timing":[{"text":"Indemnities: by the last day of the month after the quarter in which they are due (future period), or, for a period wholly or partly past, in the month after the right was recognised by the employer or a final decision; arrears: in the month after the right was recognised by the employer or a final judgment. Cross-references amended by royal decree of 14 April 2026, in force 2 May 2026.","evidenceIds":["e2","e3","e5","e7"]},{"text":"For recognised social secretariats, the 14 and 6 working-day terms (indemnities) and the 14 working-day term (arrears) run from the expiry of these deadlines.","evidenceIds":["e8","e9"]}],"limitations":["Research package rq-a0a87d75cdea664e33f46f193a070972. Passage p-105cdcc27d1557d8fa0ea296 is art. 35bis. The first quote stops before a U+FFFD paragraph sign.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","For Flie: a correction that creates wage arrears (for example a late-approved time correction) changes the payroll file; the contribution deadline is the payroll provider's task.","LR5 improvement 2026-12-11: the past-period branch for indemnities (e7) and the social-secretariat terms (e8, e9) were added to timing.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-a0e51658-3309-4c6d-b596-b84d52da1b3d

- inputSha256: `5a9e81112453eb0df27ad29b1f5e31f8cfb5613683249ce027ac79adbd9ec9e7`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-462b5b246adc111b2f362f4f (context), royal-decree-2014-02-11/p-ee15cf39e84629e515719c78 (cited), royal-decree-2014-02-11/p-71cb68001458447a03c3279a (context), rsz-checkinatwork-rest-user-guide-1-4/p-a963f7f824dae890095d9816 (context), rsz-checkinatwork-rest-user-guide-1-4/p-1926ae2ebd268f41dcf50512 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-8f50e2c9980143797eee9e2d (context), rsz-checkinatwork-rest-user-guide-1-4/p-4717a5e587848c87d19fb144 (context), rsz-checkinatwork-rest-user-guide-1-4/p-eefa8d21888b7ebcdd0a1e58 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-7d46518d74d570e5539cca33 (context), rsz-checkinatwork-procedures-v5/p-b76043a35b1691c05c290d6d (cited), rsz-checkinatwork-procedures-v5/p-247a43fafc1c1c262ba9acf9 (cited), rsz-checkinatwork-procedures-v5/p-7844157eba2b4cd8fa7607ba (context), rsz-checkinatwork-procedures-v5/p-9261597446c6e84e22dc01ae (cited), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), rsz-checkinatwork-faq-2025-10-15/p-cd559f01fa9d5c7e196f115a (context), rsz-checkinatwork-faq-2025-10-15/p-9e9fda5b5d508c7a3bbcfb43 (cited), rsz-checkinatwork-faq-2025-10-15/p-9428cb19d07149c099fce6e5 (context), rsz-checkinatwork-faq-2025-10-15/p-704ad14f90013fc9041292c9 (cited), rsz-checkinatwork-faq-2025-10-15/p-4df8753d33f184739255ac32 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a0e51658-3309-4c6d-b596-b84d52da1b3d","kind":"exception","title":"Royal decree 11 February 2014 art. 2, last paragraph: data stored temporarily in a device are not proof of registration","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-ee15cf39e84629e515719c78","quote":"De gegevens die tijdelijk in het apparaat kunnen worden opgeslagen vormen geen bewijs van de correcte registratie van de aanwezigheid van een bepaalde persoon op de arbeidsplaats."},{"id":"e2","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-1926ae2ebd268f41dcf50512","quote":"de registraties moeten in real time plaatsvinden; registraties met"},{"id":"e3","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-1926ae2ebd268f41dcf50512","quote":"een vertraging van meer dan 10 minuten worden niet aanvaard."},{"id":"e4","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eefa8d21888b7ebcdd0a1e58","quote":"createdPresenceRegistration: deze eigenschap beschrijft de gecreëerde"},{"id":"e5","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"vrijgesteld van de verplichting om op dat moment aanwezigheden te registreren."},{"id":"e6","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"die u inroept om geen aanwezigheden te laten registreren kan eventueel geverifieerd"},{"id":"e7","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"In dat geval is er geen aanwezigheidsregistratie gebeurd. Deze situatie kan niet rechtgezet"},{"id":"e8","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-b76043a35b1691c05c290d6d","quote":"betrokken persoon riskeert een sanctie bij een"},{"id":"e9","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e10","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-9261597446c6e84e22dc01ae","quote":"Check In and Out at Work: Procedures bij technisch defect, nalatigheid"},{"id":"e11","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"3. Lukt de registratie via geen enkel kanaal? Als het probleem niet veroorzaakt wordt door u of\ndoor middelen die u ter beschikking stelt, maar te wijten is aan de infrastructuur"},{"id":"e12","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-9e9fda5b5d508c7a3bbcfb43","quote":"Als een werker vergeten is om een IN te registreren bij de start van de activiteiten, moet hij dat doen\nzodra hij zich dat realiseert, als de activiteiten nog bezig zijn. Als de activiteiten echter al zijn voltooid,\nmoet hij de IN niet meer registreren."},{"id":"e13","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-704ad14f90013fc9041292c9","quote":"Alleen schoonmaakactiviteiten in opdracht van derden vallen onder deze"},{"id":"e14","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"medewerkers zich bij het eerstvolgende registratiemoment (begin of einde van het werk)"}],"actor":{"text":"Person or employer relying on data held temporarily in a registration device.","evidenceIds":["e1"]},"action":{"text":"Data temporarily stored in the device do not prove that the presence of a given person at the workplace was correctly registered.","evidenceIds":["e1"]},"conditions":[{"text":"RSZ's REST user guide 1.4 of 3 September 2026 (rsz-checkinatwork-rest-user-guide-1-4, technical guidance for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; INSTRUCTION, not law): that webservice accepts only registrations made in real time, not those sent more than 10 minutes late, and confirms each created registration in its answer; a time held in a device and sent later than that is not accepted as a registration there.","evidenceIds":["e2","e3","e4","e9"]},{"text":"RSZ procedures v5.0 (for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; INSTRUCTION, not law, undated; not a legal derogation): when no channel works because of an infrastructure failure (for example a power cut or internet outage) that is not caused by the employer or by means it provides, workers are exempt from registering at that moment and register at the next registration moment once the failure is fixed; the reason invoked may be verified by the competent services. A forgotten registration cannot be put right; RSZ's FAQ of 15 October 2025 (written for cleaning activities) says that a worker who forgot an IN must still register it as soon as this is noticed while the activities are going on, and no longer once they are over. A person who forgot the smartphone or has a flat battery cannot register and risks a sanction.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e14","e12","e13"]}],"limitations":["Read from the archived Justel consolidated text of royal-decree-2014-02-11, updated only to 19 December 2022. The royal decree of 16 September 2026 (checkinatwork-amendment-royal-decree-2026-09-16, in force 1 January 2027) amends arts. 1, 4, 7, 8, 9 and 11 and repeals art. 10 but does not amend art. 2, so this paragraph keeps its wording before and after 1 January 2027 as far as that decree is concerned. Amendments between 19 December 2022 and 16 September 2026, if any, were not checked; the Programme Act of 30 May 2026 (programme-act-2026, arts. 124 to 131) does not amend the decree and requires data to be sent immediately to the database (art. 126, recorded in lk-8d0d007c-fcb1-432b-9199-299fdf755dfe); Justel has no 2027 consolidation yet.","Relevant to offline operation: an offline-queued check-in is not an official registration until it reaches the RSZ database. Research proposition based on the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-10: RSZ's REST user guide 1.4 and procedures v5.0 (guidance, not law) were added: late data are not accepted and a forgotten registration cannot be entered afterwards, which agrees with art. 2. Both concern Check in and out at work; until 31 December 2026 art. 4 of the decree still allows anticipatory registration in the current service (lk-cea528cd-24b3-4235-8518-a8dad3138083). No archived legal text provides an exemption for infrastructure failure, so it is recorded as guidance among the conditions, not as an exception. The limitation that the Programme Act of 30 May 2026 was not checked was corrected (it does not amend art. 2). Committee report 024 says nothing on device data."]}
```

## lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1

- inputSha256: `53020f9288ba7410a750f8e5f09f890cb9b5bb96b2042bd1c634bc447c6fb73f`
- dependencyDigests: `{}`
- passages: rsz-dmfa-working-time-codification/p-fd695a8eae795d1f432dd1c3 (context), rsz-dmfa-working-time-codification/p-d5e68ef60a65925295f74e91 (cited), rsz-dmfa-working-time-codification/p-2acf779e02f5e3d7af1e1f17 (cited), rsz-dmfa-working-time-codification/p-0d3b82aeb947f93f35941e04 (cited), rsz-dmfa-working-time-codification/p-86134ec69646b0ed06219fce (cited), rsz-dmfa-working-time-codification/p-65da66fa58cbab6683f4e04a (cited), rsz-dmfa-working-time-codification/p-a43dfaf5965ebda9f0d42810 (context), rsz-dmfa-working-time-codification/p-5bdb2fb244373b2d498e2086 (context), rsz-dmfa-working-time-codification/p-953515024bae198dda712600 (cited), rsz-dmfa-working-time-codification/p-bf5e51f8197cad7508731cfe (cited), rsz-dmfa-working-time-codification/p-004fa27709c85edffa295ae3 (context), rsz-dmfa-declaration-method-worker-services/p-9bec057797486e0c5c4d87d1 (context), rsz-dmfa-declaration-method-worker-services/p-8254ca668eb2ae2fdf0c7b3f (cited), rsz-dmfa-declaration-method-worker-services/p-b7713c094591d0f1aace4ebb (cited), rsz-dmfa-declaration-method-worker-services/p-627a347b349d2ffca769b81d (context), rsz-dmfa-declaration-method-worker-services/p-ae3ee8ae9f93118457099083 (context), rsz-dmfa-declaration-method-worker-services/p-5ce85d3b6735a0c5001c4d2f (cited), rsz-dmfa-declaration-method-worker-services/p-453fb25f6e1352098676098d (cited), rsz-dmfa-declaration-method-worker-services/p-da04d50a4d342a35f339442b (context), annual-holidays-royal-decree-1967/p-23da641cab9149f5d3e9fb50 (context), annual-holidays-royal-decree-1967/p-a3947e53321173d3d4dc5a2c (cited), annual-holidays-royal-decree-1967/p-2dea5fa6fff1957683c97cf1 (context), rsz-dmfa-declaration-method-worker-services/p-bcc293263721ab70ed8da14f (cited), rsz-dmfa-declaration-method-worker-services/p-afc91d7276e6cfc3a617924d (context), pc124-cao-2020-01-09-working-time-reduction/p-07887b5cc3591f2533e84a94 (cited), pc124-cao-2020-01-09-working-time-reduction/p-2161587aef55eb3f40638313 (context), pc124-cao-2020-01-09-working-time-reduction/p-75b8351e8a59cd332aa751e4 (cited), pc124-cao-2020-01-09-working-time-reduction/p-25a33495559ec3f574892572 (cited), pc124-cao-2020-01-09-working-time-reduction/p-bf4d18eb7e13ac06d74edd46 (context), pc124-cao-2020-01-09-working-time-reduction/p-9078123cf091b07423159527 (context), pc124-cao-2020-01-09-working-time-reduction/p-9cf155da8b0086aeb7d82a8f (cited), pc124-cao-2020-01-09-working-time-reduction/p-7668ae8917c1e83b797a9110 (cited), pc124-cao-2020-01-09-working-time-reduction/p-04495b5fb58aa3b3fdea716c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1","kind":"obligation","title":"RSZ DmfA instructions 2026/4 (guidance): service codes for holiday, construction working-time-reduction rest days and absences of manual workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-d5e68ef60a65925295f74e91","quote":"Alle arbeidstijdgegevens worden voor de aangifte gegroepeerd in codes."},{"id":"e2","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-d5e68ef60a65925295f74e91","quote":"Verder is het belangrijk te weten dat een bepaalde dag of periode slechts één keer wordt aangegeven. U kan dus nooit een bepaalde dag onder meer dan één code plaatsen."},{"id":"e3","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-d5e68ef60a65925295f74e91","quote":"inhaalrust andere dan inhaalrust bouwbedrijf en inhaalrust in het kader van arbeidsduurvermindering"},{"id":"e4","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-2acf779e02f5e3d7af1e1f17","quote":"feestdagen tijdens de arbeidsovereenkomst, feestdagen na beëindiging van de arbeidsovereenkomst en vervangingsdagen van een feestdag;"},{"id":"e5","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-0d3b82aeb947f93f35941e04","quote":"Hier vermeldt u de dagen wettelijke vakantie die de arbeider tijdens het kwartaal opnam. Het zijn de dagen gedekt door een vakantiecheque."},{"id":"e6","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-0d3b82aeb947f93f35941e04","quote":"Onder deze code worden de dagen aangegeven waarop de arbeider vakantie heeft genomen en die niet worden aangegeven onder code 2 of code 12."},{"id":"e7","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-0d3b82aeb947f93f35941e04","quote":"U mag deze code enkel gebruiken voor dagen waarop de werkzaamheden reeds een aanvang hebben genomen."},{"id":"e8","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-0d3b82aeb947f93f35941e04","quote":"feestdagen en vervangingsdagen tijdens periode van tijdelijke werkloosheid;"},{"id":"e9","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-86134ec69646b0ed06219fce","quote":"de dagen van inhaalrust die in de bouwsector worden toegekend in het kader van de arbeidsduurvermindering;"},{"id":"e10","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-86134ec69646b0ed06219fce","quote":"Het gaat hier enkel om de dagen die de werknemer in het kwartaal effectief opnam."},{"id":"e11","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-65da66fa58cbab6683f4e04a","quote":"Arbeiders ontvangen dit vakantiegeld van de RJV of van een vakantiefonds."},{"id":"e12","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-65da66fa58cbab6683f4e04a","quote":"Het gaat om vakantiedagen opgenomen gedurende de eerste 12 maanden na het vakantiejaar"},{"id":"e13","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-65da66fa58cbab6683f4e04a","quote":"de prestatiecode 17 kan dus enkel vanaf het 1ste kwartaal 2026 worden toegepast"},{"id":"e14","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-953515024bae198dda712600","quote":"Het gaat steeds om afwezigheden waarvoor de werkgever geen loon uitbetaalt."},{"id":"e15","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-953515024bae198dda712600","quote":"Code 50: ziekte (ziekte of ongeval van gemeen recht );"},{"id":"e16","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-953515024bae198dda712600","quote":"Code 71: economische werkloosheid;"},{"id":"e17","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-953515024bae198dda712600","quote":"Code 72: tijdelijke werkloosheid ingevolge slecht weer;"},{"id":"e18","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-bf5e51f8197cad7508731cfe","quote":"maximum 6 dagen inhaalrust krachtens het KB nr 213 van 26/09/1983, namelijk op 4, 5, 6 en 7 januari, 14 en 15 april 2022 ;"},{"id":"e19","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-bf5e51f8197cad7508731cfe","quote":"Deze inhaalrustdagen moeten aangegeven worden onder prestatiecode “12”."},{"id":"e20","sourceId":"rsz-dmfa-declaration-method-worker-services","passageId":"p-8254ca668eb2ae2fdf0c7b3f","quote":"De arbeidstijd van voltijdse werknemers wordt enkel in dagen aangegeven."},{"id":"e21","sourceId":"rsz-dmfa-declaration-method-worker-services","passageId":"p-8254ca668eb2ae2fdf0c7b3f","quote":"In plaats daarvan wordt de arbeidstijd in volledige dagen uitgedrukt, maar in halve dagen afgerond."},{"id":"e22","sourceId":"rsz-dmfa-declaration-method-worker-services","passageId":"p-b7713c094591d0f1aace4ebb","quote":"In alle gevallen waarin de werknemer deeltijds werkt, wordt de arbeidstijd zowel in uren als in dagen uitgedrukt."},{"id":"e23","sourceId":"rsz-dmfa-declaration-method-worker-services","passageId":"p-5ce85d3b6735a0c5001c4d2f","quote":"Daarnaast bestaan er ook arbeidsduurverminderingsdagen die betaald (en aangegeven) worden door een fonds voor bestaanszekerheid. Deze dagen moeten door de werkgever aangeduid worden met prestatiecode 12."},{"id":"e24","sourceId":"rsz-dmfa-declaration-method-worker-services","passageId":"p-453fb25f6e1352098676098d","quote":"Inhaalrust en het gewone loon ervoor moet u aangeven op het moment dat de inhaalrust opgenomen wordt en niet op het moment dat de meerprestaties geleverd worden."},{"id":"e25","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-a3947e53321173d3d4dc5a2c","quote":"de dagen inhaalrust in de sector bouwbedrijf en de dagen inhaalrust in het kader van arbeidsduurvermindering"},{"id":"e26","sourceId":"rsz-dmfa-declaration-method-worker-services","passageId":"p-bcc293263721ab70ed8da14f","quote":"behalve de inhaalrustdagen in de bouw, diamant en handel in brandstoffen waarvoor de werkgever een prestatiecode 12 moet gebruiken zonder een looncode"},{"id":"e27","sourceId":"pc124-cao-2020-01-09-working-time-reduction","passageId":"p-07887b5cc3591f2533e84a94","quote":"W: 157426/CO/124"},{"id":"e28","sourceId":"pc124-cao-2020-01-09-working-time-reduction","passageId":"p-75b8351e8a59cd332aa751e4","quote":"arbeiders recht op 6 rustdagen voor 2021 en op 6"},{"id":"e29","sourceId":"pc124-cao-2020-01-09-working-time-reduction","passageId":"p-75b8351e8a59cd332aa751e4","quote":"Vrijdag 12 november 2021;"},{"id":"e30","sourceId":"pc124-cao-2020-01-09-working-time-reduction","passageId":"p-25a33495559ec3f574892572","quote":"Vrijdag 30 december 2022."},{"id":"e31","sourceId":"pc124-cao-2020-01-09-working-time-reduction","passageId":"p-9cf155da8b0086aeb7d82a8f","quote":"dagelijkse forfaitaire vergoeding die gelijk is aan de"},{"id":"e32","sourceId":"pc124-cao-2020-01-09-working-time-reduction","passageId":"p-7668ae8917c1e83b797a9110","quote":"§ 2. Deze vergoeding valt ten laste van Constructiv"},{"id":"e33","sourceId":"rsz-dmfa-declaration-method-worker-services","passageId":"p-b7713c094591d0f1aace4ebb","quote":"geldt eveneens voor bepaalde voltijdse werknemers. Het gaat om werknemers\nbij gedeeltelijke werkhervatting na ziekte of (arbeids)ongeval,"},{"id":"e34","sourceId":"rsz-dmfa-declaration-method-worker-services","passageId":"p-b7713c094591d0f1aace4ebb","quote":"werknemers bij tussenpozen (uitzendkrachten, tijdelijke arbeid, thuisarbeid),\nwerknemers met gelimiteerde prestaties,\nseizoenarbeiders,\nonthaalouders niet verbonden met een arbeidsovereenkomst,\nwerknemers bezoldigd met dienstencheques,\nalle werknemers tewerkgesteld in de horeca en alle flexi-jobwerknemers."},{"id":"e35","sourceId":"rsz-dmfa-declaration-method-worker-services","passageId":"p-b7713c094591d0f1aace4ebb","quote":"onderbreking van de loopbaan (tijdskrediet, tijdelijke deeltijdse prestaties contractuele werknemers openbare sector),"},{"id":"e36","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-65da66fa58cbab6683f4e04a","quote":"enerzijds het systeem waarbij de recuperatiedag betaald wordt op het moment dat de werknemer zijn recuperatie neemt: deze dagen moeten aangegeven worden met prestatiecode 1;"},{"id":"e37","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-65da66fa58cbab6683f4e04a","quote":"deze dagen moeten aangegeven worden met prestatiecode 20; de code 20 moet dus ook gebruikt worden indien de arbeidsduurvermindering gepaard gaat met gedeeltelijk of volledig loonverlies."},{"id":"e38","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-65da66fa58cbab6683f4e04a","quote":"geeft u aan onder code 1 (met uitzondering van de inhaalrust in de sector bouwbedrijf, waarvoor een aparte code (code 12) voorzien is."}],"actor":{"text":"Employers (or their social secretariat) filing the quarterly DmfA social security declaration for their workers (RSZ guidance).","evidenceIds":["e1"]},"action":{"text":"According to RSZ's DmfA instructions for 2026/4 (INSTRUCTION, not law), the employer groups all working-time data per occupation line under service codes ('prestatiecodes') and declares each day under one code only.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Code 1 (normal work) also covers paid public holidays and substitute days, and compensatory rest other than construction rest days (code 12) and working-time-reduction rest days that are not paid when they are taken. Outside construction and the other sectors for which RSZ prescribes code 12 (diamond, fuel trade), working-time-reduction rest days paid when they are taken also go under code 1; those not paid when taken (paid indirectly through a raised hourly wage, or where the reduction comes with a partial or full loss of pay) go under code 20.","evidenceIds":["e3","e4","e36","e37","e38","e26"]},{"text":"Manual workers: code 2 for legal holiday days taken in the quarter (days covered by a holiday cheque); code 3 for other holiday days paid by the employer that are not code 2 or 12; code 14 for supplementary holiday on starting or resuming activity (manual workers receive that pay from the RJV or a holiday fund); codes 16 and 17 for carried-over holiday taken in the first 12 months, or months 13 to 24, after the holiday year.","evidenceIds":["e5","e6","e11","e12","e13"]},{"text":"Construction: working-time-reduction rest days granted in construction are declared under code 12 when actually taken, without a wage code, because a subsistence fund pays them; RSZ's additional information lists a maximum of six days under royal decree no. 213 and a maximum of six under the sector collective agreement of 9 January 2020 per year (dates given for 2021 and 2022 only) and repeats that they go under code 12.","evidenceIds":["e9","e10","e23","e18","e19","e26"]},{"text":"Code 4: first day of absence for bad weather in construction, only for days on which work had already started; code 10 covers public holidays and substitute days during temporary unemployment.","evidenceIds":["e7","e8"]},{"text":"Indicative codes, always for absences the employer does not pay: among them 50 sickness or non-work accident, 71 economic unemployment and 72 bad-weather temporary unemployment.","evidenceIds":["e14","e15","e16","e17"]},{"text":"Legislation, for context: art. 36 of the royal decree of 30 March 1967 counts construction catch-up rest days and working-time-reduction rest days as normal work days for the length of a manual worker's holiday.","evidenceIds":["e25"]},{"text":"The sector agreement RSZ names is PC 124 agreement no. 157426/CO/124 of 9 January 2020 (collective agreement, historical): besides the royal decree no. 213 days, manual workers had six rest days for 2021 and six for 2022 on fixed dates (from 12 November 2021 to 30 December 2022), for which Constructiv bears a flat daily allowance rather than the employer paying a wage, which fits RSZ's code 12 without a wage code.","evidenceIds":["e27","e28","e29","e30","e31","e32","e23","e26"]}],"timing":[{"text":"Per quarter; compensatory rest and its wage are declared in the quarter the rest is taken, not when the extra hours were worked.","evidenceIds":["e24","e10"]},{"text":"Code 17 can be used only from the first quarter of 2026.","evidenceIds":["e13"]}],"quantities":[{"text":"Full-time workers are declared in days, rounded to half days; part-time workers in hours and days. Hours and days are also required for certain full-time workers: those on partial resumption of work after illness or an accident (at work or not), those on a regulated career interruption (among others time credit), intermittent workers (agency, temporary and home workers), workers with limited performance, seasonal workers, childminders without an employment contract, workers paid with service vouchers, all workers in the hotel and catering sector and all flexi-job workers.","evidenceIds":["e20","e21","e22","e33","e35","e34"]}],"limitations":["Guidance only: rsz-dmfa-working-time-codification and rsz-dmfa-declaration-method-worker-services are RSZ's DmfA administrative instructions for quarter 2026/4 (INSTRUCTION, not law). They cite no legal article for the codes; the legal basis of the DmfA (Act of 27 June 1969 and its implementing decrees) was not read here, and guidance never overrides legislation. Later quarters may change codes.","The construction rest-day dates on the 2026/4 page are only for 2021 and 2022. The sector agreement of 9 January 2020 (pc124-cao-2020-01-09-working-time-reduction) is now read: it covers only 2021 and 2022 and is history. The 2026 dates under royal decree no. 213 are in art. 5 of the royal decree of 18 May 2022 as replaced by the royal decree of 19 December 2025 (2 January, 15 May and 21 to 24 December 2026); the original art. 5 in the Gazette text of 13 June 2022 (pc124-rest-days-royal-decree-2022-05-18-gazette) had other dates and is covered by lk-84e79a18. Later sector agreements (10 February 2022 for 2023 to 2026, 28 October 2025 and 2 July 2026) are covered by other propositions.","That the 'kwartaalstaat' with absence reasons in art. 21 of the royal decree of 30 March 1967 is this DmfA is the agent's inference (lk-b5b70724-e258-4736-b8bb-5c9d82a94ef0). The page does not say which absence days count as worked days for holiday; that is decided by the holiday rules (arts. 16 to 19 and 36 of that royal decree), not by the code.","For Flie: Flie does not file the DmfA. A payroll export can carry an absence type per day so that the payroll provider can choose the service code (for example holiday, construction rest day, bad weather, sickness); the mapping is the provider's responsibility and Flie must not present a code as officially declared (product inference).","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Construction rest days 2026-12-08: RSZ says 'maximum 6 dagen' for each set of rest days, not a fixed six; 'without a wage code' rests on e26, from the same RSZ instructions (how to declare worker services). Royal decree no. 213, art. 2 (legislation) itself gives a right to six rest days.","Follow-up 2026-12-10: the agreement of 9 January 2020 (157426/CO/124) named by RSZ is now archived and read (arts. 1, 2 and 5); a condition citing it was added. It confirms the six sector rest days for 2021 and 2022 and Constructiv's allowance; it does not affect the 2026/4 codes."]}
```

## lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd

- inputSha256: `9bc7d888c57fdc205ed2d7da7c99066d8f7b49ed7a7cd4a9701b43a753c5631f`
- dependencyDigests: `{}`
- passages: rsz-checkinatwork-who-registers/p-38872d2e908bcb3b8ed23e19 (context), rsz-checkinatwork-who-registers/p-ece70ab99569aedae306df63 (cited), rsz-checkinatwork-who-registers/p-04c412ac08a22063bc698f3a (context), rsz-ciao-who/p-487602b358727ca124d4c4dc (context), rsz-ciao-who/p-1a5c618601d342f94901b74c (cited), rsz-ciao-who/p-bfa84f645166527572e18812 (context), workinginbelgium-check-in-and-out-at-work/p-d3a1b710f41ddb664565ce87 (context), workinginbelgium-check-in-and-out-at-work/p-bf05d542fc380a6c0278a3ad (cited), workinginbelgium-check-in-and-out-at-work/p-1150bcaaffdd114b7255fb08 (context), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), rsz-ciao-employer-page/p-0641e6d451465f0caf204963 (cited), rsz-ciao-employer-page/p-1bf8629313e90e92cfb2937d (context), rsz-checkinatwork-rest-user-guide-1-4/p-c8d11dd9ba88f9340595c091 (context), rsz-checkinatwork-rest-user-guide-1-4/p-eddac79f3e0d35030fcc88b6 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-dbd65c389457370263d6b869 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-8570e9f1a7a71062027cf3ef (context), rsz-checkinatwork-faq-2025-10-15/p-704ad14f90013fc9041292c9 (cited), rsz-checkinatwork-faq-2025-10-15/p-4df8753d33f184739255ac32 (context), rsz-checkinatwork-faq-2025-10-15/p-b110ea43f6575c2a46fbc045 (context), rsz-checkinatwork-faq-2025-10-15/p-9373eed659b2de95b7ed0bdf (cited), rsz-checkinatwork-faq-2025-10-15/p-7ea66b0ef22f0889aa2ba239 (context), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (context), welfare-act-1996/p-47634b600e5998c07f35c260 (cited), welfare-act-1996/p-759e811ed8ffedaf490a8bdf (context), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (cited), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (cited), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (context), programme-act-2026/p-28c919c227d4b4a905e3c395 (cited), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), programme-act-2026/p-47597634d45b168bbc6e784a (cited), programme-act-2026/p-b279b0d240c651b857093dd1 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), temporary-work-act-1987/p-ec9736e0e062a0560d9ca04b (context), temporary-work-act-1987/p-fc06f506f0299ed63b7d6473 (cited), temporary-work-act-1987/p-e58adcbb4e3ad1f76b2dec2d (context), welfare-act-1996/p-08e7192b9c52777d0f568d10 (context), presence-registration-act-2013-12-08/p-bd136e3cdc14d2d1361e6f8d (context), presence-registration-act-2013-12-08/p-4f62e14a21f716067c3ed15c (cited), presence-registration-act-2013-12-08/p-91d278f8b0e1fb6715456796 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd","kind":"obligation","title":"RSZ guidance (not law): current Checkinatwork service: user undertaking registers presence of temporary agency workers","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-ece70ab99569aedae306df63","quote":"Voor de melding van werken 30bis is het uitzendbureau onderaannemer van de onderneming die van de interimwerknemers gebruik maakt."},{"id":"e2","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-ece70ab99569aedae306df63","quote":"De onderneming die van de interimwerknemer gebruik maakt, moet zijn aanwezigheid aangeven."},{"id":"e3","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-ece70ab99569aedae306df63","quote":"De band tussen de werknemer zelf, het uitzendbureau en de onderneming die van de interimwerknemer gebruikt maakt, wordt vastgesteld op basis van de Dimonagegevens van de werknemer."},{"id":"e4","sourceId":"rsz-ciao-who","passageId":"p-1a5c618601d342f94901b74c","quote":"Organisaties die gebruik maken van een uitzendkracht moeten het registratiemiddel ter beschikking stellen aan die uitzendkracht, en/of de registratiemethode contractueel vastleggen."},{"id":"e5","sourceId":"workinginbelgium-check-in-and-out-at-work","passageId":"p-bf05d542fc380a6c0278a3ad","quote":"Organisaties die gebruik maken van een uitzendkracht moeten het registratiemiddel ter beschikking stellen aan die uitzendkracht, of de registratiemethode contractueel vastleggen."},{"id":"e6","sourceId":"rsz-ciao-employer-page","passageId":"p-0641e6d451465f0caf204963","quote":"Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse."},{"id":"e7","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eddac79f3e0d35030fcc88b6","quote":"Het kan een probleem zijn met de Dimona-aangifte."},{"id":"e8","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-dbd65c389457370263d6b869","quote":"CAW_1 Er bestaat geen relatie tussen de werknemer en de"},{"id":"e9","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-704ad14f90013fc9041292c9","quote":"*Laatst bijgewerkt op 15/10/2025"},{"id":"e10","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-704ad14f90013fc9041292c9","quote":"Alleen schoonmaakactiviteiten in opdracht van derden vallen onder deze"},{"id":"e11","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-9373eed659b2de95b7ed0bdf","quote":"De onderneming die gebruik maakt van de tijdelijke werknemers, uitzendkrachten of ter beschikking"},{"id":"e12","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-9373eed659b2de95b7ed0bdf","quote":"ondernemingsnummer van het uitzendkantoor waarvoor ze werken."},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-47634b600e5998c07f35c260","quote":"De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van deze afdeling berusten bij de werkgever zijn"},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-47634b600e5998c07f35c260","quote":"ten laste van de gebruiker."},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers"},{"id":"e16","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"zijn aanwezigheid op de bouwplaats te registreren"},{"id":"e17","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken."},{"id":"e18","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"in paragraaf 1, worden de woorden \"en dagelijks\" opgeheven"},{"id":"e19","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"paragraaf 1 wordt aangevuld met de woorden \"bij elke aankomst en vertrek\""},{"id":"e20","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027."},{"id":"e21","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Treden in werking op 1 januari 2027"},{"id":"e22","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan"},{"id":"e23","sourceId":"temporary-work-act-1987","passageId":"p-fc06f506f0299ed63b7d6473","quote":"Gedurende de periode waarin de uitzendkracht bij de gebruiker werkt staat deze in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk."},{"id":"e24","sourceId":"welfare-act-1996","passageId":"p-d8919dc1c0c81555db9cadb4","quote":"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten."},{"id":"e25","sourceId":"presence-registration-act-2013-12-08","passageId":"p-4f62e14a21f716067c3ed15c","quote":"Elke aannemer en elke onderaannemer zorgt er voor dat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, wordt geregistreerd, vooraleer deze bouwplaats te betreden."},{"id":"e26","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"}],"actor":{"text":"The undertaking that uses temporary agency workers (user undertaking).","evidenceIds":["e2"]},"action":{"text":"Must, according to RSZ's guidance for the current Checkinatwork service, declare the temporary agency worker's presence; in RSZ's guidance for Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027 (the law sets 1 January 2027 for the IN and OUT regime), agency workers register their own presence.","evidenceIds":["e2","e6","e21","e26"]},"conditions":[{"text":"For the 30bis declaration of works, the temporary work agency is treated as a subcontractor of the user undertaking.","evidenceIds":["e1"]},{"text":"The link between worker, agency and user undertaking is established from the worker's Dimona data.","evidenceIds":["e3"]},{"text":"RSZ guidance for Check in and out at work (INSTRUCTION, not law; also repeated on the Working in Belgium page): organisations using a temporary agency worker must make the registration means available to that worker and/or lay down the registration method by contract; temporary agency workers register their own presence immediately and on site. The two pages differ slightly ('and/or' on RSZ's page, 'or' on Working in Belgium). Second reading, law in force from 1 January 2027 (the default under D-047877e9): where the registration means used on the site is the social security online application, which is what Check in and out at work is, art. 31sexies, § 2, last paragraph, requires every person presenting on the site to have a registration means of their own, in derogation from the employer's delivery duty (see the binding-basis condition and the exception); the duty to deliver the registration means then lapses, and with it the user's delivery duty under art. 31octies. That derogation concerns only the delivery of the registration means. It does not lift art. 31quinquies, third paragraph, under which each contractor and each subcontractor takes the necessary measures so that every person who enters the site on its order can register before entering or leaving it (wording from 1 January 2027, Programme Act of 30 May 2026, art. 126, 2°; until 31 December 2026: ensures that every such person is registered before entering, Act of 8 December 2013, art. 10). That duty rests on the user in its own capacity where it is a contractor or subcontractor on the site and the agency worker enters the site on its order; whether an agency worker enters on the order of the user, of the agency or of both is not settled by the texts read and remains unknown (see lk-8d0d007c-fcb1-432b-9199-299fdf755dfe and lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c). RSZ's 'make the registration means available and/or lay down the registration method by contract' can be read as a way of taking such measures; no conflict between this guidance and the law is established. Where another registration means is used on the site, the user's delivery duty under arts. 31octies and 31sexies, § 2 remains.","evidenceIds":["e4","e5","e6","e17","e24","e25"]},{"text":"RSZ REST user guide 1.4 (guidance, not law): after a registration, RSZ's checks can flag a problem with the Dimona declaration (remark CAW_1: no relation between the worker and the enterprise), to be solved in Dimona; the link between worker and enterprise is therefore still checked against Dimona.","evidenceIds":["e7","e8"]},{"text":"RSZ FAQ of 15 October 2025 (INSTRUCTION, not law), for cleaning activities only: the enterprise that uses temporary, agency or seconded workers provides the registration means, and those workers use the enterprise number of the agency they work for.","evidenceIds":["e9","e10","e11","e12"]},{"text":"Binding basis (law, Welfare at Work Act, art. 31octies, inserted by the Act of 8 December 2013, in force 1 April 2014): the presence-registration obligations that rest on the employer under the section on presence registration (arts. 31bis to 31octies) are borne by the user, in accordance with art. 19 of the Act of 24 July 1987 on temporary work (during the assignment the user is responsible for applying the rules on the regulation and protection of work that apply at the place of work). The section applies only to the persons listed in art. 31bis, § 1, first paragraph, and only on temporary or mobile construction sites where works are carried out whose total amount excluding VAT is equal to or higher than EUR 500,000 (art. 31bis, § 2; the King may change the amount). The employer obligations so shifted include delivering to the workers a registration means compatible with the registration device used on the site (art. 31sexies, § 2, first paragraph), except where the registration means used on the site is the social security online application from 1 January 2027 (see the exception). Each person on the site registers his own presence (art. 31sexies, § 1): immediately and daily until 31 December 2026, immediately at each arrival and departure from 1 January 2027 (Programme Act of 30 May 2026, art. 127, 1° and 2°). The law thus shifts the employer's duties to the user; it does not itself say that the user registers the worker's presence, which is RSZ's wording.","evidenceIds":["e13","e14","e23","e22","e15","e16","e18","e19"]}],"exceptions":[{"text":"From 1 January 2027 (Programme Act of 30 May 2026, art. 127, 3°, which adds a last paragraph to art. 31sexies, § 2; art. 129: in force on a date set by the King and at the latest 1 January 2027; royal decree of 16 September 2026, art. 8: 1 January 2027 for chapter 1 of title 6 of that Act): where the registration means used on the site is the social security online application, every person presenting on a temporary or mobile construction site must, in derogation from the preceding paragraphs of § 2, have a registration means of their own. In that case the employer's duty to deliver the registration means, and with it the user's under art. 31octies, does not apply to the agency worker; the worker's own duty to register remains, and so does the duty of each contractor and subcontractor under art. 31quinquies, third paragraph, to take the necessary measures so that every person entering the site on its order can register (see the RSZ-guidance condition). Negative scenario: an agency worker on a site where works total less than EUR 500,000 excluding VAT is outside the section, so art. 31octies puts no presence-registration duty on the user for that site.","evidenceIds":["e17","e20","e21","e22","e24"]}],"timing":[{"text":"Wording of art. 31sexies from 1 January 2027 (Programme Act of 30 May 2026, arts. 127 and 129; royal decree of 16 September 2026, art. 8): § 1 loses 'en dagelijks' (and daily) and gains 'bij elke aankomst en vertrek' (at each arrival and departure); § 2 gains the online-application derogation; § 3 is repealed. Justel's consolidated Welfare Act already shows the 2027 wording but, in § 1, shows only the deletion and not the added words; the Act is the legal instrument.","evidenceIds":["e17","e18","e19","e20","e21"]}],"limitations":["Sources e1 to e12 are archived RSZ and Working in Belgium pages and guides (INSTRUCTION), not law. The binding basis cited is the consolidated Welfare at Work Act (arts. 31octies and 31sexies, e13 to e16); art. 19 of the Act of 24 July 1987 on temporary work was read in the archived consolidation (temporary-work-act-1987, e23: the user is responsible during the assignment for the rules on regulation and protection of work at the place of work, its second paragraph listing among others working time and health and safety); any royal decree under its third paragraph dividing those obligations between user and agency is not archived here and was not read.","The page does not say what happens if Dimona data are missing or inconsistent.","The Check in and out at work pages (rsz-ciao-who, workinginbelgium-check-in-and-out-at-work, rsz-ciao-employer-page) are guidance for the IN and OUT regime that RSZ announces for 1 April 2027 (the royal decree of 16 September 2026, legislation, sets 1 January 2027; see lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1). They no longer say that the user undertaking itself declares the agency worker's presence; RSZ's REST user guide 1.4 (guidance) shows that registrations are still checked against Dimona; which enterprise number an agency worker enters in construction is not stated (the 2025 FAQ gives the agency's number for cleaning only).","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","Title 2026-12-08: the title says that this is RSZ guidance, not law.","Follow-up 2026-12-10: RSZ's REST user guide 1.4 and the 2025 FAQ (guidance, not law) were added; the Dimona link is now documented at guidance level. The FAQ's rule on the agency's enterprise number concerns cleaning and is not stated for construction.","LR5 improvement 2026-12-15: added the binding basis, Welfare at Work Act art. 31octies (user bears the employer's presence-registration obligations for agency workers, art. 19 of the Act of 24 July 1987) and art. 31sexies, §§ 1 and 2 (own registration; employer delivers the registration means), with quotes e13 to e16; see also lk-020cdcb6-e8f2-4397-b781-e212327b8346. The RSZ wording remains guidance; the record's main claim is RSZ's.","LR5 improvement 2026-12-15 (second): the binding-basis condition now gives the scope of the section (art. 31bis, § 1 persons; sites with works of EUR 500,000 or more excluding VAT, § 2) and the 2027 change of art. 31sexies, § 1 (each arrival and departure instead of daily); a new exception records the last paragraph of art. 31sexies, § 2, in force 1 January 2027 (Programme Act of 30 May 2026, arts. 127, 3° and 129; royal decree of 16 September 2026, art. 8): with the social security online application each person must have a registration means of their own, so the user's delivery duty does not apply; a timing claim records the 2027 wording; the RSZ-guidance condition now shows that RSZ's statement that the user must make the registration means available differs from the law in force from that date (law as the default reading, D-047877e9; not recorded in open question Q-e694eb3e by this edit). The stale statement that art. 19 of the Act of 24 July 1987 was not archived was corrected. See also lk-47f4364c-db3f-4846-b262-8988321a843c and lk-2551526e-3b3f-4686-8dfe-486144fecdae, which state the same derogation.","LR5 improvement 2026-12-15 (third): the RSZ-guidance condition and the exception no longer say that from 1 January 2027 the law puts no duty on the user towards the agency worker where the online application is used, or that RSZ's guidance differs from the law. The online-application derogation of art. 31sexies, § 2, last paragraph lifts only the delivery of the registration means; art. 31quinquies, third paragraph (quoted as e24 for the 2027 wording and e25 for the wording until 31 December 2026) still requires each contractor and subcontractor to take the measures so that every person entering the site on its order can register. Whether an agency worker enters on the user's order is recorded as unknown. No conflict with RSZ's guidance is recorded."]}
```

## lk-c26bff5b-7b49-4d24-9548-fb84f698308f

- inputSha256: `00a2dd86f027507cb1f5f53779c5412981c13d02c5e810319aa6992ed0619b9a`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-52573a8ddf3aefc1ef19bf42 (context), rsz-royal-decree-1969/p-4df1edfe35f129b667a03ebb (cited), rsz-royal-decree-1969/p-7c6c2126877ad1e46e68d0f9 (context), rsz-royal-decree-1969/p-e5b4ea8013efe96c543edc68 (context), rsz-royal-decree-1969/p-31eb33aa4714c070f7f2c9a4 (cited), rsz-royal-decree-1969/p-eaa01d816f871706b590a854 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c26bff5b-7b49-4d24-9548-fb84f698308f","kind":"exception","title":"RSZ royal decree 1969 art. 19 para. 2, 5deg and 6deg: work tools and work clothing, and employer payments in lieu of providing them or of board and lodging when the worker works far from home, are not wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"de voordelen toegekend in de vorm van arbeidsgereedschap of werkkleding;"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"de bedragen die de werkgever aan de werknemer betaalt ten einde zich te kwijten van zijn verplichting om arbeidsgereedschap of werkkleding te bezorgen of om te zorgen voor kost en inwoning, wanneer de werknemer ver van zijn woning tewerkgesteld is;"},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-31eb33aa4714c070f7f2c9a4","quote":"Inwerkingtreding : 1 januari 1970"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-31eb33aa4714c070f7f2c9a4","quote":"Inwerkingtreding : 1 januari 1970"}],"actor":{"text":"Employer that provides tools or work clothing, or that pays the worker amounts to discharge its obligation to provide tools or work clothing or, where the worker is employed far from home, to provide board and lodging.","evidenceIds":["e1","e2"]},"action":{"text":"Does not count these benefits and amounts as wage for social security contributions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Payments count only where they discharge the employer's obligation to supply tools or clothing or to provide board and lodging when the worker works far from home.","evidenceIds":["e2"]}],"timing":[{"text":"Decree in force since 1 January 1970.","evidenceIds":["e3"]}],"limitations":["Research package rq-7f12a7f9624eb6ee9adeaa0cf34ec035. Passage p-4df1edfe35f129b667a03ebb holds art. 19 para. 2, 4deg (end) to 15deg.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","Whether a given allowance (for example a PC 124 tool or clothing allowance) meets these conditions depends on the sector agreement and was not checked.","For Flie: context for allowance codes in a payroll file; no rule built.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1970-01-01","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 19."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-cea528cd-24b3-4235-8518-a8dad3138083

- inputSha256: `05ceede7e75eb6bfbec3c367229e14f83ef2bdfb0b835bc8b803ecc88bd61d21`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-71cb68001458447a03c3279a (context), royal-decree-2014-02-11/p-83d021b5b8f853768ab857b0 (cited), royal-decree-2014-02-11/p-b17d1eb01de7807d48c45c01 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-3f238f838f8bc4529a23abea (context), checkinatwork-amendment-royal-decree-2026-09-16/p-c603c4996ac6e7824e269587 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-8277d5f64c7644bb84f890c4 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), rsz-dmfa-check-in-at-work/p-8230046f85589b2e80adcbae (context), rsz-dmfa-check-in-at-work/p-1525ce967fc7662bf0065994 (cited), rsz-dmfa-check-in-at-work/p-04e791e223909a40d165830a (cited), rsz-dmfa-check-in-at-work/p-6ef7f2c3988df4afdd6dae3d (context), liantis-checkinatwork-postponement-2026-09-11/p-11c7b10b1ca25d1f0689c960 (context), liantis-checkinatwork-postponement-2026-09-11/p-21f732a0a8e2cc773b8ef4da (cited), liantis-checkinatwork-postponement-2026-09-11/p-f6c14bf57f398e5839c4c493 (context), liantis-checkinatwork-postponement-2026-09-11/p-7f9e5914699349f4138ce20a (cited), liantis-checkinatwork-postponement-2026-09-11/p-b9e15aa6f19403b036ecdf39 (context), rsz-ciao-employer-page/p-0641e6d451465f0caf204963 (cited), rsz-ciao-employer-page/p-1bf8629313e90e92cfb2937d (cited), rsz-ciao-employer-page/p-73690db743d47a0ba420829d (context), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), rsz-ciao-leaflet-construction/p-4edcc0eb2095a8d3b70bae2e (context), rsz-ciao-leaflet-construction/p-adb995d376d6050a86c68b41 (cited), rsz-ciao-leaflet-construction/p-e269421b5f32aa4a895c40c4 (context), hrpbw-advice-281-check-out-construction/p-b3433341fcc687975bc0415e (context), hrpbw-advice-281-check-out-construction/p-3b680f377d402f932ce39af3 (cited), hrpbw-advice-281-check-out-construction/p-14d60db53a48869ba5d70323 (context), nar-advice-2465-attendance-registration/p-0cd5d89b427aa9ac3351b9ae (context), nar-advice-2465-attendance-registration/p-8945046442ec80d69e8d90cc (cited), nar-advice-2465-attendance-registration/p-1f4a58d40d77313b6530b667 (context), news-construction-check-out-2026-02-14/p-86fb15875223b8fe6e2ff18a (cited), rsz-checkinatwork-rest-user-guide-1-4/p-a963f7f824dae890095d9816 (context), rsz-checkinatwork-rest-user-guide-1-4/p-1926ae2ebd268f41dcf50512 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-8f50e2c9980143797eee9e2d (context), rsz-checkinatwork-rest-user-guide-1-4/p-4717a5e587848c87d19fb144 (context), rsz-checkinatwork-rest-user-guide-1-4/p-eefa8d21888b7ebcdd0a1e58 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-7d46518d74d570e5539cca33 (context), rsz-checkinatwork-webservice-page/p-476d8af9648181a65eddddf6 (context), rsz-checkinatwork-webservice-page/p-b98d0f43702bce13aae722c8 (cited), rsz-checkinatwork-webservice-page/p-b9be1eb694a99ac4497683a7 (context), rsz-checkinatwork-procedures-v5/p-b76043a35b1691c05c290d6d (context), rsz-checkinatwork-procedures-v5/p-247a43fafc1c1c262ba9acf9 (cited), rsz-checkinatwork-procedures-v5/p-7844157eba2b4cd8fa7607ba (context), chamber-doc-56-1378-001-programme-act-bill/p-0eec6baacefd0a3f7f8bf0aa (context), chamber-doc-56-1378-001-programme-act-bill/p-cc1ac5656cb7c8a297212a25 (cited), chamber-doc-56-1378-001-programme-act-bill/p-976cc57040869f2d6e6edf55 (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-382351b3d3131cc0fede9024 (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-b4bdfe12e05e792dfd89132c (cited), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-7fc486dba6e7deb19aa02d81 (context), rsz-checkinatwork-procedures-v5/p-9261597446c6e84e22dc01ae (cited), rsz-checkinatwork-faq-2025-10-15/p-cd559f01fa9d5c7e196f115a (context), rsz-checkinatwork-faq-2025-10-15/p-9e9fda5b5d508c7a3bbcfb43 (cited), rsz-checkinatwork-faq-2025-10-15/p-9428cb19d07149c099fce6e5 (context), rsz-checkinatwork-faq-2025-10-15/p-704ad14f90013fc9041292c9 (cited), rsz-checkinatwork-faq-2025-10-15/p-4df8753d33f184739255ac32 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cea528cd-24b3-4235-8518-a8dad3138083","kind":"deadline","title":"Royal decree 11 February 2014 art. 4: registration transmitted and acknowledged when the person enters the workplace","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-83d021b5b8f853768ab857b0","quote":"De gegevensbank maakt tegelijk een onmiddellijke registratie mogelijk wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-83d021b5b8f853768ab857b0","quote":"De registratiegegevens moeten zijn overgezonden en het voorwerp hebben uitgemaakt van een ontvangstbewijs naar het registratieapparaat"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-83d021b5b8f853768ab857b0","quote":"op het ogenblik dat de betrokkene de arbeidsplaats betreedt."},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-83d021b5b8f853768ab857b0","quote":"indien dit apparaat in die mogelijkheid voorziet"},{"id":"e5","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-c603c4996ac6e7824e269587","quote":"worden de woorden \"tegelijk\" en de woorden \"wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter"},{"id":"e6","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-c603c4996ac6e7824e269587","quote":"van voornoemde wet van 4 augustus 1996\", opgeheven."},{"id":"e7","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e8","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e9","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"De registratie moet dagelijks gebeuren"},{"id":"e10","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"de persoon die de werken uitvoert aan het werk gaat."},{"id":"e11","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e12","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e13","sourceId":"rsz-dmfa-check-in-at-work","passageId":"p-1525ce967fc7662bf0065994","quote":"Administratieve instructies RSZ - 2026/4"},{"id":"e14","sourceId":"rsz-dmfa-check-in-at-work","passageId":"p-04e791e223909a40d165830a","quote":"Via Checkinatwork moeten werkgevers en aannemers dagelijks en voorafgaand aan deze activiteiten de aanwezigheid registreren van hun eigen werknemers, van hun onderaannemers en van hun zelfstandige onderaannemers."},{"id":"e15","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-21f732a0a8e2cc773b8ef4da","quote":"De registratie moet gebeuren op het moment dat de betrokkene de werf betreedt en opnieuw wanneer hij de werf verlaat."},{"id":"e16","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-21f732a0a8e2cc773b8ef4da","quote":"Daarbij zal het niet langer mogelijk zijn om personen vooraf te registreren."},{"id":"e17","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-7f9e5914699349f4138ce20a","quote":"Tot en met 31 maart 2027 blijft het huidige systeem van aanwezigheidsregistratie van toepassing."},{"id":"e18","sourceId":"rsz-ciao-employer-page","passageId":"p-1bf8629313e90e92cfb2937d","quote":"Er zal een ‘in’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert op de werkplaats aankomt. Er zal een ‘out’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert de werkplaats verlaat. Rustpauzes moeten niet geregistreerd worden."},{"id":"e19","sourceId":"rsz-ciao-employer-page","passageId":"p-0641e6d451465f0caf204963","quote":"Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. De registratie kan niet op voorhand gebeuren."},{"id":"e20","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"(in ‘real time’) registreren."},{"id":"e21","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"• de werkplaats verlaat (OUT)"},{"id":"e22","sourceId":"hrpbw-advice-281-check-out-construction","passageId":"p-3b680f377d402f932ce39af3","quote":"time worden uitgevoerd door de betrokken persoon zelf, op de arbeidsplaats, bij het begin en het einde van de"},{"id":"e23","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-8945046442ec80d69e8d90cc","quote":"realtime moet gebeuren, zowel bij de check-IN als bij de check-OUT."},{"id":"e24","sourceId":"news-construction-check-out-2026-02-14","passageId":"p-86fb15875223b8fe6e2ff18a","quote":"De registratie moet onmiddellijk en ter plaatse gebeuren."},{"id":"e25","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-1926ae2ebd268f41dcf50512","quote":"de registraties moeten in real time plaatsvinden; registraties met"},{"id":"e26","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-1926ae2ebd268f41dcf50512","quote":"een vertraging van meer dan 10 minuten worden niet aanvaard."},{"id":"e27","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eefa8d21888b7ebcdd0a1e58","quote":"createdPresenceRegistration: deze eigenschap beschrijft de gecreëerde"},{"id":"e28","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eefa8d21888b7ebcdd0a1e58","quote":"notCreatedPresenceRegistration: als deze eigenschap niet leeg is, geeft dit aan dat"},{"id":"e29","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-b98d0f43702bce13aae722c8","quote":"De aanwezigheden moeten onmiddellijk en ter plaatse"},{"id":"e30","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"vrijgesteld van de verplichting om op dat moment aanwezigheden te registreren."},{"id":"e31","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"medewerkers zich bij het eerstvolgende registratiemoment (begin of einde van het werk)"},{"id":"e32","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"In dat geval is er geen aanwezigheidsregistratie gebeurd. Deze situatie kan niet rechtgezet"},{"id":"e33","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-cc1ac5656cb7c8a297212a25","quote":"bouwplaats bij elke aankomst en bij elk vertrek in real"},{"id":"e34","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-b4bdfe12e05e792dfd89132c","quote":"een check-out in real time voorziet en dat op 1 januari"},{"id":"e35","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-9261597446c6e84e22dc01ae","quote":"Check In and Out at Work: Procedures bij technisch defect, nalatigheid"},{"id":"e36","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"3. Lukt de registratie via geen enkel kanaal? Als het probleem niet veroorzaakt wordt door u of\ndoor middelen die u ter beschikking stelt, maar te wijten is aan de infrastructuur"},{"id":"e37","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-9e9fda5b5d508c7a3bbcfb43","quote":"Als een werker vergeten is om een IN te registreren bij de start van de activiteiten, moet hij dat doen\nzodra hij zich dat realiseert, als de activiteiten nog bezig zijn. Als de activiteiten echter al zijn voltooid,\nmoet hij de IN niet meer registreren."},{"id":"e38","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-704ad14f90013fc9041292c9","quote":"Alleen schoonmaakactiviteiten in opdracht van derden vallen onder deze"},{"id":"e39","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-b98d0f43702bce13aae722c8","quote":"REST-webservice van Check in and out at work"}],"actor":{"text":"Person registering presence and the registration device.","evidenceIds":["e2"]},"action":{"text":"Registration data must have been transmitted and acknowledged to the device. Until 31 December 2026 the database supports both immediate on-site registration and anticipatory registration; from 1 January 2027 the first paragraph, with the repealed words removed, only provides for immediate registration.","evidenceIds":["e1","e2","e5","e6"]},"conditions":[{"text":"The acknowledgement to the device applies if the device provides for it.","evidenceIds":["e4"]}],"timing":[{"text":"At the moment the person enters the workplace.","evidenceIds":["e3"]},{"text":"From 1 January 2027 the words \"tegelijk\" and the words on on-site and anticipatory registration in the first paragraph are repealed (royal decree of 16 September 2026, arts. 2 and 8). The second paragraph (transmission and acknowledgement when the person enters the workplace) is not amended.","evidenceIds":["e5","e6","e7","e8"]},{"text":"RSZ guidance (Checkinatwork portal page, INSTRUCTION, not law): registration in Checkinatwork must be made daily, before the person who carries out the works starts work; the notice of 30 July 2026 says the IN and OUT obligation only takes effect on 1 April 2027 and that from then works in immovable property can no longer be registered in Check in at work.","evidenceIds":["e9","e10","e11","e12"]},{"text":"RSZ guidance (DmfA administrative instructions 2026/4, INSTRUCTION, not law): through Checkinatwork employers and contractors must register presence daily and before the activities. SECONDARY commentary (Liantis, 11 September 2026, not law): under the new rules registration must happen when the person enters the site and again when leaving, advance registration will no longer be possible, and the current system applies until 31 March 2027.","evidenceIds":["e13","e14","e15","e16","e17"]},{"text":"RSZ guidance for works in immovable property from 1 April 2027 (Check in and out at work employer page and leaflet, INSTRUCTION, not law): an 'in' is registered when the person doing the work arrives at the workplace and an 'out' when that person leaves it; rest breaks are not registered; employees, self-employed persons, temporary agency workers, student workers and trainees register their own presence immediately and on site ('in real time'), and registration cannot be made in advance.","evidenceIds":["e18","e19","e20","e21"]},{"text":"Preparatory texts (not law): the Council of Ministers' press release of 14 February 2026 says registration on leaving must be immediate and on site; the National Labour Council (advice 2.465) records the minister's explanation that registration must be in real time at both check-IN and check-OUT; the High Council (advice 281) describes the draft as requiring registration in real time by the person concerned, at the workplace, at the start and end of the activity.","evidenceIds":["e22","e23","e24"]},{"text":"RSZ technical guidance (REST user guide 1.4 and webservice page, for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; not law): presences are registered immediately and on site; the webservice answers each IN or OUT with the created registration or an error list, so a departure is acknowledged in the same way as an arrival; registrations more than 10 minutes late are not accepted.","evidenceIds":["e25","e26","e27","e28","e29","e11","e39"]},{"text":"Preparatory texts (not law): the bill's explanatory memorandum says the persons concerned must register their presence at each arrival and each departure in real time; the committee report of 20 March 2026 speaks of check-in and check-out in real time from 1 January 2027.","evidenceIds":["e33","e34"]},{"text":"RSZ guidance (procedures v5.0, for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; INSTRUCTION, not law, and not a legal derogation from art. 4 of the decree or art. 31sexies of the Welfare Act): when no channel works because of an infrastructure failure (for example a power cut or internet outage) that is not caused by the employer or by means it provides, the workers are exempt at that moment from registering and register at the next registration moment (start or end of work); the reason invoked may be verified by the competent services; a forgotten registration cannot be put right; RSZ's FAQ of 15 October 2025 (written for cleaning activities) says that a worker who forgot an IN must still register it as soon as this is noticed while the activities are going on, and no longer once they are over.","evidenceIds":["e30","e31","e32","e11","e35","e36","e37","e38"]}],"limitations":["Text in force until 31 December 2026: the archived Justel consolidation of royal-decree-2014-02-11, updated only to 19 December 2022. The amendment from 1 January 2027 is verified in checkinatwork-amendment-royal-decree-2026-09-16 (Justel text, numac 2026201998, Dutch) and agrees with the Gazette excerpt royal-decree-2026-09-16 of 25 September 2026; its art. 8 puts the decree in force on 1 January 2027. Justel has no consolidated version of the 2014 decree from 2027 yet, so the amended wording stated here is reconstructed from the amending instructions and stays to be checked against a consolidation. Amendments between 19 December 2022 and 16 September 2026, if any, were not checked, and title 6, chapter 1 of the Programme Act of 30 May 2026 (in force on the same date) is archived as programme-act-2026 and was read on 9 December 2026 (see the follow-up below).","Reading of the amended first paragraph (\"De gegevensbank maakt een onmiddellijke registratie mogelijk.\") is reconstructed by deleting the repealed words; it is not quoted from a consolidation.","Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8. The portal's and the DmfA instructions' (2026/4, rsz-dmfa-check-in-at-work, guidance) description of daily registration before work describes the current Check in at work service; neither says whether that service still accepts registrations other than immediate ones between 1 January and 1 April 2027. Liantis (SECONDARY) says the current system applies until 31 March 2027, which is commentary, not a transitional rule against art. 8 of the royal decree of 16 September 2026.","Partly answered by guidance and preparatory texts only: the person registers immediately and on site at arrival and at departure (RSZ guidance; legislation on arrival and departure is the Welfare Act, art. 31sexies, § 1 as amended by Programme Act art. 127, recorded in lk-47f4364c-db3f-4846-b262-8988321a843c). The 2014 decree's art. 4, second paragraph (acknowledgement when the person enters the workplace) is not amended and says nothing about departure; whether and when a departure must be acknowledged to the device is not stated in any archived legal text. The High Council's wording 'start and end of the activity' differs from the Act's 'arrival and departure' and from RSZ's guidance that rest breaks are not registered; the Act's wording governs.","Research proposition based on the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: title 6, chapter 1 (arts. 124 to 131) of the Programme Act of 30 May 2026 is archived as `programme-act-2026` (Justel) and was read now. It amends arts. 31ter, § 2, 31quater, § 2, 31quinquies, 31sexies and 31septies of the Welfare Act and art. 132/1 of the Social Penal Code; it does not amend the royal decree of 11 February 2014 itself, and arts. 129 and 131 leave the start to the King, at the latest 1 January 2027. Art. 126 inserts 'onmiddellijk' in art. 31quinquies, first paragraph (data registered and sent immediately to the database), and replaces the third paragraph: each contractor and subcontractor makes sure every person entering the site on its behalf can register before entering or leaving it; art. 127 requires registration at each arrival and departure. This is consistent with the immediate registration of art. 4 from 1 January 2027; the Act does not say whether the current service still accepts other registrations between 1 January and 1 April 2027. Claims unchanged.","Follow-up 2026-12-10: RSZ's REST user guide 1.4, webservice page and procedures v5.0 (guidance) and the bill's memorandum and committee report 024 (preparatory) were added. The webservice acknowledges a departure like an arrival (guidance); still no legal text requires acknowledgement of a departure, and art. 4, second paragraph, is unchanged. Procedures v5.0 covers registrations that cannot be made on entry.","LR5 improvement 2026-12-10: the RSZ procedures v5.0 statement on infrastructure failure moves from exceptions to timing as guidance; no archived legal text provides an exemption for infrastructure failure, so exceptions are now empty. The guidance's own limits are added: failures not caused by the employer or by means it provides, and the reason may be verified."]}
```

## lk-d993ccb1-e6a9-4b31-9bed-ed0703845710

- inputSha256: `b2eb2dbe31f424d975b4ed49e4e9f1c03685a25883e7596faf7c96dee3de7b48`
- dependencyDigests: `{}`
- passages: rsz-first-recruitment-reduction/p-48c21a68a699fcd695096989 (cited), rsz-first-recruitment-reduction/p-c8581a6b2f190570fb5abe80 (context), rsz-first-recruitment-reduction/p-8b8d478b836f940b5f2a1141 (context), rsz-first-recruitment-reduction/p-75fcdde9e0566e50485630a5 (cited), rsz-first-recruitment-reduction/p-9841dcaecd625a5d18945c4a (cited), rsz-first-recruitment-reduction/p-cc9a65f625a39ac31de4d5a7 (cited), rsz-first-recruitment-reduction/p-bc86ecf9ac0ce8338ea73792 (context), rsz-first-recruitment-reduction/p-08a05630b6aa10605fe3f154 (cited), rsz-first-recruitment-reduction/p-49aed2f0fe685be000c06c75 (context), rsz-first-recruitment-reduction/p-0554004cb249ebe2ca916014 (context), programme-act-2026/p-827740c8739e22977acf1fae (context), programme-act-2026/p-2e4f8b45a5558ad840c3b83c (cited), programme-act-2026/p-3d55dcc8a4346241fd3c2485 (context), programme-act-2026/p-821dbb1eaacf0e73a035722e (cited), programme-act-2026/p-78993d62a1de8d4d364c39c6 (cited), programme-act-2026/p-fe9d09387da200dce30b8a0c (context), rsz-first-recruitment-reduction-2026-12-08/p-4988cb4e2c1ba3be62a65321 (context), rsz-first-recruitment-reduction-2026-12-08/p-a351f5cecdbdf5ca2ce22461 (cited), rsz-first-recruitment-reduction-2026-12-08/p-6172c50c733d31659d1f3712 (context), rsz-first-recruitment-reduction-2026-12-08/p-cb44317884cc484316403820 (context), rsz-first-recruitment-reduction-2026-12-08/p-24d1a54234f232e4ce32116f (cited), rsz-first-recruitment-reduction-2026-12-08/p-b9fd4198166e307c838fa719 (context), rsz-first-recruitment-reduction-2026-12-08/p-bf83bba60092d4496a432a02 (cited), rsz-first-recruitment-reduction-2026-12-08/p-9d90a055ab17c48ffafb6043 (context), programme-act-2026/p-7511aeba68caa1e34022c685 (context), programme-act-i-2002-12-24/p-ba7f9f5924f32b7974348962 (context), programme-act-i-2002-12-24/p-bc16d7332da5307539568bb2 (cited), programme-act-i-2002-12-24/p-1bad26eb9ac218f81124bb3d (context), contribution-reductions-royal-decree-2003-05-16/p-eb61fc235205d54108b266fa (context), contribution-reductions-royal-decree-2003-05-16/p-200fefb1ebc12c6d3d9d39a0 (cited), contribution-reductions-royal-decree-2003-05-16/p-d730f26018bd398a596fa90a (context), contribution-reductions-royal-decree-2003-05-16/p-ee42c4ef836cec74ba288dc9 (cited), contribution-reductions-royal-decree-2003-05-16/p-2141e1486eb9c873b2fc7e61 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d993ccb1-e6a9-4b31-9bed-ed0703845710","kind":"financial","title":"RSZ instructions 2026/4 (not law): first-recruitment reduction amounts: 1st worker flat-rate G21 of EUR 2,000 per quarter without time limit (also for running rights from 1 July 2026); 2nd to 5th worker G1 of EUR 1,000 for at most 12 quarters within 20 for rights opened from 1 July 2026; older rights keep G14/G15/G16 schemes","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"Deze doelgroepvermindering wordt toegekend aan nieuwe werkgevers gedurende een aantal kwartalen voor maximaal 6 werknemers (3 werknemers vanaf 1 januari 2024 en opnieuw 5 werknemers vanaf 1 juli 2026 )."},{"id":"e2","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"Vanaf 1 juli 2026 voorziet de programmawet van 30 mei 2026 opnieuw in de vermindering voor een 4de en een 5de werknemer. De verminderingen voor de 2de, 3de, 4de en 5de werknemer kunnen gedurende 12 kwartalen toegepast worden binnen een periode van 20 kwartalen."},{"id":"e3","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"De vermindering voor een 1ste werknemer wordt (ook voor reeds lopende verminderingen) beperkt tot een maximaal forfait G21 van 2.000,00 EUR."},{"id":"e4","sourceId":"rsz-first-recruitment-reduction","passageId":"p-75fcdde9e0566e50485630a5","quote":"1ste G21 2.000,00 , onbeperkt in de tijd"},{"id":"e5","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"De werkgever geniet voor één fysieke persoon een forfaitaire vermindering G1 voor maximaal 12 kwartalen op te nemen binnen de 20 kwartalen te rekenen vanaf het kwartaal waarin de werkgever voor het eerst recht had op deze doelgroepvermindering."},{"id":"e6","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"Deze vermindering kan slechts toegepast worden als in de loop van het kwartaal minstens 2, respectievelijk 3, 4 en 5, werknemers tegelijkertijd werkzaam geweest zijn ."},{"id":"e7","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"5de 12 x G1 12 x 1.000,00"},{"id":"e8","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"heeft hij recht op een tussenkomst in de aansluitingskosten van 36,45 EUR voor de kwartalen waarin hij een doelgroepvermindering voor de aanwerving van een 1ste werknemer aanvraagt"},{"id":"e9","sourceId":"rsz-first-recruitment-reduction","passageId":"p-08a05630b6aa10605fe3f154","quote":"Wordt berekend door RSZ"},{"id":"e10","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"2de 5 x G14 4 x G15 4 x G16 5 x 1.550,00 4 x 1.050,00 4 x 450,00"},{"id":"e11","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"3de 5 x G15 4 x G15 4 x G16 5 x 1.050,00 4 x 1.050,00 4 x 450,00"},{"id":"e12","sourceId":"rsz-first-recruitment-reduction","passageId":"p-75fcdde9e0566e50485630a5","quote":"Het recht op de vermindering voor een 4de, 5de en 6de werknemer dat geopend werd voor 1 januari 2024 kan nog verder toegepast worden volgens de voorwaarden die bij opening recht golden"},{"id":"e13","sourceId":"rsz-first-recruitment-reduction","passageId":"p-75fcdde9e0566e50485630a5","quote":"Reeds toegekende verminderingen (na 1 januari 2024 en vóór 1 juli 2026) voor een 2de en een 3de werknemer blijven doorlopen volgens de regels die golden voor 1 juli 2026."},{"id":"e14","sourceId":"rsz-first-recruitment-reduction","passageId":"p-cc9a65f625a39ac31de4d5a7","quote":"3315 G20 - €3.100 Onbeperkt 3315 G21 - €2.000 Onbeperkt"},{"id":"e15","sourceId":"programme-act-2026","passageId":"p-2e4f8b45a5558ad840c3b83c","quote":"G21 is gelijk aan 2000 euro."},{"id":"e16","sourceId":"programme-act-2026","passageId":"p-78993d62a1de8d4d364c39c6","quote":"Art. 108. Dit hoofdstuk treedt in werking op 1 juli 2026."},{"id":"e17","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-a351f5cecdbdf5ca2ce22461","quote":"4de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023"},{"id":"e18","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-a351f5cecdbdf5ca2ce22461","quote":"5de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023"},{"id":"e19","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-a351f5cecdbdf5ca2ce22461","quote":"of DBR ≥ 01/07/2026"},{"id":"e20","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-a351f5cecdbdf5ca2ce22461","quote":"6de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023"},{"id":"e21","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-24d1a54234f232e4ce32116f","quote":"8 kwartalen*"},{"id":"e22","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-bf83bba60092d4496a432a02","quote":"G1 (1000 €)"},{"id":"e23","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-bf83bba60092d4496a432a02","quote":"G2 (400 €)"},{"id":"e24","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"Daarnaast werd de vermindering voor een 1ste werknemer beperkt tot een maximaal forfait G20 van 3.100,00 EUR."},{"id":"e25","sourceId":"rsz-first-recruitment-reduction","passageId":"p-cc9a65f625a39ac31de4d5a7","quote":"1ste werknemer Datum begin recht (DBR) ≥ 01/01/2016 DBR ≥ 01/01/2016"},{"id":"e26","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"Vanaf 1 januari 2024 voorziet de wet diverse bepalingen inzake sociale zekerheid van 16 oktober 2023 de schrapping van de vermindering voor een 4de, 5de en 6de werknemer met een overgangsmaatregel."},{"id":"e27","sourceId":"programme-act-2026","passageId":"p-821dbb1eaacf0e73a035722e","quote":"De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad, de overgangsregeling die geldt voor de toepassing van de doelgroepverminderingen voor de aanwervingen van een eerste, tweede en/of derde werknemer"},{"id":"e28","sourceId":"programme-act-i-2002-12-24","passageId":"p-bc16d7332da5307539568bb2","quote":"G1 is gelijk aan 1 000 euro."},{"id":"e29","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"1° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G21 gedurende zijn volledige tewerkstelling"},{"id":"e30","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"2° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum twee werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren"},{"id":"e31","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"5° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum vijf werknemers in dienst heeft."},{"id":"e32","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-ee42c4ef836cec74ba288dc9","quote":"ten belope van 36,45 EUR per kwartaal waarvoor de werkgever effectief de doelgroepvermindering waarin voorzien bij artikel 16, § 1, 1° heeft genoten."}],"actor":{"text":"Employer entitled to a first-recruitment reduction right for a 1st to 5th worker.","evidenceIds":["e1"]},"action":{"text":"Applies, per quarter and for one natural person per rank: for a 1st worker the flat-rate reduction G21 (EUR 2,000), unlimited in time; for a 2nd, 3rd, 4th or 5th worker whose right starts on or after 1 July 2026, the flat-rate reduction G1 (EUR 1,000) for at most 12 quarters chosen by the employer within 20 quarters from the quarter in which the right first existed.","evidenceIds":["e2","e3","e4","e5","e7","e15","e28","e29","e30","e31"]},"conditions":[{"text":"The reduction for an nth worker applies only in a quarter during which at least n workers were employed at the same time.","evidenceIds":["e6"]},{"text":"An employer affiliated with a social secretariat receives EUR 36.45 towards affiliation costs for each quarter in which it claims the 1st-worker reduction (not prorated; calculated by RSZ outside the DmfA).","evidenceIds":["e8","e9","e32"]}],"exceptions":[{"text":"Rights opened before 1 July 2026 keep their earlier schemes: for a 2nd worker 5 x G14 (EUR 1,550), 4 x G15 (EUR 1,050), 4 x G16 (EUR 450); for a 3rd to 6th worker G15 and G16 quarters as listed; 4th to 6th-worker rights opened before 1 January 2024 continue under their opening conditions, and 2nd and 3rd-worker rights granted between 1 January 2024 and 30 June 2026 continue under the pre-July-2026 rules.","evidenceIds":["e10","e11","e12","e13","e27"]},{"text":"Per the RSZ table: no 4th- or 5th-worker right can open for start dates from 1 January 2024 to 30 June 2026 (only 2016-2023 or from 1 July 2026); the 6th-worker rank exists only for rights opened 2016-2023; rights opened in 2016 had other splits (3rd worker 5 x G15 and 8 x G16; 5th and 6th worker 5 x G1 of EUR 1,000 and 4 x G2 of EUR 400).","evidenceIds":["e17","e18","e19","e20","e21","e22","e23"]}],"timing":[{"text":"Per RSZ, from 1 July 2026 the 1st-worker reduction is capped at G21 (EUR 2,000), also for running reductions. From 1 January 2024 to 30 June 2026 the 1st-worker reduction was capped at G20 (EUR 3,100); the RSZ 2026/3 table shows G20 as the last applicable forfait for 1st-worker rights with start date from 1 January 2016.","evidenceIds":["e3","e16","e26","e24","e25","e14"]}],"quantities":[{"text":"G21 = EUR 2,000; G1 = EUR 1,000; G20 = EUR 3,100 (until 30 June 2026); G14 = EUR 1,550; G15 = EUR 1,050; G16 = EUR 450; 12 of 20 quarters; EUR 36.45 per quarter.","evidenceIds":["e4","e7","e10","e14","e8","e28","e32"]}],"limitations":["Research package rq-9b3086f45a0bfc94b754bba57be7d3bd. Passages p-48c21a68a699fcd695096989, p-75fcdde9e0566e50485630a5, p-9841dcaecd625a5d18945c4a, p-cc9a65f625a39ac31de4d5a7 and p-08a05630b6aa10605fe3f154. Programme Act 2026 passages p-2e4f8b45a5558ad840c3b83c and p-78993d62a1de8d4d364c39c6 are context; the amending act itself is covered by lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab, which this proposition does not duplicate (that one states the statutory amendment, this one the RSZ amounts and durations).","Source: RSZ administrative instructions for the DmfA, edition 2026/4, chapter on the first-recruitment target-group reduction (text-only snapshot). This is an administrative instruction of the social security office, not legislation; it explains the Programme Act (I) of 24 December 2002 (archived in consolidated form as programme-act-i-2002-12-24; see arts. 336 and 342 to 344), the Act of 16 October 2023 on various social security provisions (not archived) and the Programme Act of 30 May 2026 (archived as programme-act-2026; arts. 103 to 108 amend the reduction from 1 July 2026, see lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab). The royal decree of 16 May 2003 is archived in consolidated form (contribution-reductions-royal-decree-2003-05-16, text updated to 7 July 2026); its art. 16, as amended by the royal decree of 30 June 2026, grants the reductions for workers hired from 1 July 2026. The transitional rules under Programme Act 2026 art. 107 were not found in the archive.","The 2026/4 snapshot cited by the older evidence is a flattened text export (one table cell per line, some blocks out of order). The tables were checked on 8 December 2026 against the live page, archived as rsz-first-recruitment-reduction-2026-12-08 (same text apart from spacing and page navigation, table rows kept in order); the values above match it. Quotes are taken within single lines.","The opening sentence of p-48c21a68a699fcd695096989 ('maximaal 6 werknemers (3 werknemers vanaf 1 januari 2024 en opnieuw 5 werknemers vanaf 1 juli 2026)') is a historical summary; the amounts are the maximum for full-time performance and are reduced for part-time work under the general target-group rules (not in this package).","For Flie: Flie does not compute DmfA reductions; these rules matter for payroll-export reconciliation and for showing an administrator which hire may open which reduction rank. Any value shown is the company's or its social secretariat's, not a Flie determination.","LR5 improvement 2026-12-11: timing corrected: G20 (EUR 3,100) was the 1st-worker cap from 1 January 2024 to 30 June 2026 for rights with start date from 1 January 2016, not a forfait for rights opened from 2024 ('Vanaf 2024' is the period). Authority: the archived Programme Act 2026 chapter only adds 'G21 is gelijk aan 2000 euro' to art. 336 § 1 (art. 103), replaces 'drie' by 'vijf' in art. 342, first paragraph (art. 104), changes the French text of arts. 343 and 353ter (arts. 105-106), leaves the transitional rules for rights begun before 1 July 2026 to a royal decree (art. 107, e27) and sets entry into force on 1 July 2026 (art. 108). For workers hired from 1 July 2026 the legal basis is archived: art. 336, § 1, of the Programme Act (I) of 24 December 2002 sets the amounts G1, G14, G15, G16, G20 and G21 (programme-act-i-2002-12-24, p-bc16d7332da5307539568bb2, p-1bad26eb9ac218f81124bb3d), and art. 16, § 1, of the royal decree of 16 May 2003, as replaced by the royal decree of 30 June 2026, grants G21 for the 1st worker during the whole employment and G1 for the 2nd to 5th worker for at most 12 quarters within 20 (contribution-reductions-royal-decree-2003-05-16, p-200fefb1ebc12c6d3d9d39a0); art. 16bis of that decree sets the EUR 36.45. The application of G21 to running 1st-worker rights and the schemes for rights opened before 1 July 2026 are taken from RSZ guidance only: the archived consolidation prints art. 16 only in its present wording, and the transitional royal decree and the Act of 16 October 2023 were not found in the archive.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-efcbca33-67b6-4dd6-be8c-bef67414e55c

- inputSha256: `bdf10fd2d01b24742bf0d89b3c06e69ec68ff5feb331fd80a8e5914b1377bba7`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-52573a8ddf3aefc1ef19bf42 (cited), rsz-royal-decree-1969/p-4df1edfe35f129b667a03ebb (cited), rsz-royal-decree-1969/p-7c6c2126877ad1e46e68d0f9 (context), rsz-royal-decree-1969/p-6af628efe49e0bbd53dfb359 (context), rsz-royal-decree-1969/p-507ce632e278c8bd3e3a9d41 (context), rsz-royal-decree-1969/p-8363fba96cb38cd32bd592c3 (cited), rsz-royal-decree-1969/p-99e3eef37f1c437e07ceb8fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-efcbca33-67b6-4dd6-be8c-bef67414e55c","kind":"threshold","title":"RSZ royal decree 1969 art. 19 para. 2, 14deg: gifts are not wage only if they take a form allowed for the occasion and their total does not exceed its cap: in kind, cash or gift cheques at Saint Nicholas, Christmas or New Year (EUR 40 a year per worker plus EUR 40 per dependent child); only cash or gift cheques for an honorary distinction (EUR 120 a year) or on retirement (EUR 40 per full year of service, total at least EUR 120 and at most EUR 1,000); in kind, cash or payment vouchers on marriage or legal cohabitation (EUR 245)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"EUR per jaar voor elk kind ten laste van deze werknemer niet overschrijden en toegekend worden naar aanleiding van het Sinterklaasfeest, Kerstmis of Nieuwjaar;"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"de geschenken in natura, in speci"},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"als ze een totaal bedrag van [9 40]9 EUR per jaar per werknemer en [9 40]9 EUR per jaar voor elk kind"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"wanneer hij een eervolle onderscheiding ontvangt als ze een totaal bedrag van [9 120]9 EUR per jaar per werknemer niet overschrijden;"},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"ter gelegenheid van zijn pensionering als ze een bedrag van [9 40]9 EUR niet overschrijden per volledig dienstjaar dat de werknemer bij de betrokken werkgever in dienst is en met een totaal bedrag van tenminste [9 120]9 EUR en maximum [9 1000]9 EUR;"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"ter gelegenheid van zijn huwelijk of van het afleggen van een verklaring van wettelijke samenwoning, voor zover het toegekend bedrag geen [9 245]9 EUR per werknemer overschrijdt."},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"moeten een beperkte looptijd hebben en mogen aan de begunstigde niet in speci"},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"KB 2007-07-13/58, art. 1, 140; Inwerkingtreding : 01-10-2007"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-52573a8ddf3aefc1ef19bf42","quote":"worden niet als loon aangemerkt"},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-8363fba96cb38cd32bd592c3","quote":"(9)<KB 2018-07-03/02, art. 1, 201; Inwerkingtreding : 01-01-2017>"},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"a) de geschenken in natura, in speci"},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"in de vorm van betaalbons, geschenkcheques genaamd, als ze een totaal bedrag van"},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"b) de geschenken in speci"},{"id":"e14","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"in de vorm van geschenkcheques die aan de werknemer worden overhandigd wanneer hij een eervolle onderscheiding ontvangt"},{"id":"e15","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"c) de geschenken in speci"},{"id":"e16","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"in de vorm van geschenkcheques die aan een werknemer worden overhandigd ter gelegenheid van zijn pensionering"},{"id":"e17","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"d) de geschenken in natura, in speci"},{"id":"e18","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"in de vorm van betaalbons die aan een werknemer worden overhandigd ter gelegenheid van zijn huwelijk"},{"id":"e19","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"met een totaal bedrag van tenminste [9 120]9 EUR en maximum [9 1000]9 EUR"}],"actor":{"text":"Employer that gives a worker a gift on one of the occasions listed in 14deg, a) to d).","evidenceIds":["e11","e13","e15","e17"]},"action":{"text":"Does not count the gifts of an occasion as wage when they take a form allowed for that occasion and their total does not exceed the cap for that occasion.","evidenceIds":["e1","e3","e4","e5","e6","e9"]},"conditions":[{"text":"Allowed forms per occasion: a) Saint Nicholas, Christmas or New Year: in kind, in cash or as payment vouchers called gift cheques; b) honorary distinction and c) retirement: only in cash or as gift cheques (gifts in kind are not listed); d) marriage or legal cohabitation: in kind, in cash or as payment vouchers.","evidenceIds":["e2","e11","e12","e13","e14","e15","e16","e17","e18"]},{"text":"The exclusion is conditional on the cap: a), b) and c) apply 'als ze ... niet overschrijden' (if the gifts do not exceed the amount) and d) 'voor zover het toegekend bedrag geen 245 EUR per werknemer overschrijdt'. The text does not provide that only the part above the cap is wage: gifts whose total exceeds the cap, or that take a form not listed for their occasion, do not meet 14deg and are not excluded by it. Whether any part of them is excluded on another ground is not covered here.","evidenceIds":["e3","e4","e5","e6"]},{"text":"Gift vouchers may be exchanged only at businesses that agreed with the issuer, must have a limited validity and may not be paid out in cash.","evidenceIds":["e7"]}],"timing":[{"text":"Point 14deg as replaced with effect from 1 October 2007; amounts as amended by royal decree of 3 July 2018, in force 1 January 2017 (footnote 9).","evidenceIds":["e8","e10"]}],"quantities":[{"text":"Caps (the total must stay within them; they are not allowances above which only the excess counts): a) EUR 40 per worker per year plus EUR 40 per year per dependent child; b) EUR 120 per worker per year; c) not more than EUR 40 per full year of service with the employer, 'with a total amount of at least EUR 120 and at most EUR 1,000' (the text says no more on how the minimum applies); d) EUR 245 per worker.","evidenceIds":["e1","e3","e4","e5","e6","e19"]}],"limitations":["Research package rq-7f12a7f9624eb6ee9adeaa0cf34ec035. Passage p-4df1edfe35f129b667a03ebb holds 14deg, including the temporary 2020-2021 extensions of gift-voucher validity (expired, not covered).","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","Quotes are cut before U+FFFD characters ('speci[e]n').","For Flie: out of the product's scope; recorded for payroll context only.","LR5 improvement 2026-12-11: footnote 9 of art. 19 (p-8363fba96cb38cd32bd592c3) read: the current amounts apply from 1 January 2017.","LR5 improvement 2026-12-11: title, actor, action, conditions and quantities corrected: gifts for an honorary distinction or on retirement are covered only in cash or gift cheques, not in kind (14deg, b and c; e13-e16), and each exclusion applies only if the total stays within the cap; the earlier wording ('not wage up to', 'within the per-occasion caps') read as if only the excess were wage.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e8","e10"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 19, § 2, 14° (the amounts, footnote 9; the rest of 14° was replaced from 1 October 2007). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f386f890-6de1-4aec-931c-1f300c10c705

- inputSha256: `82be2c74c6bcb21bc239c8e8be56e429b6053231944b6345b161e90284b8a25f`
- dependencyDigests: `{}`
- passages: social-documents-royal-decree-5-1978/p-dd17952e04340ed04357a556 (context), social-documents-royal-decree-5-1978/p-2721b2268f7c34ea0c131f7d (cited), social-documents-royal-decree-5-1978/p-8e68d695bc29f708a419597f (context), programme-act-2006-12-27/p-aba640a41a729a653285cbbf (context), programme-act-2006-12-27/p-b7e6698841eecec6d50484ab (cited), programme-act-2006-12-27/p-c308957dbae2eae3979e2ff3 (context), temporary-work-act-1987-recopy-2026-12/p-a623cfed67fe2aa4855f623c (context), temporary-work-act-1987-recopy-2026-12/p-ba20600c9b24bbc92ae04aa0 (cited), temporary-work-act-1987-recopy-2026-12/p-e0b391030540aa808bfc3c8d (context), social-documents-royal-decree-5-1978/p-b04323817756abfdd55d3f4b (cited), social-documents-royal-decree-5-1978/p-c99ccdd889dd94338146e3a0 (context), social-documents-royal-decree-5-1978/p-d7a296d10f012ecd0391c386 (context), social-documents-royal-decree-5-1978/p-ba0f2772ec9c9232b3a3ee76 (cited), social-documents-royal-decree-5-1978/p-4eba4fa6ee3364e37106d347 (cited), social-documents-royal-decree-5-1978/p-509c0bca5ea367f578f531a9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f386f890-6de1-4aec-931c-1f300c10c705","kind":"obligation","title":"Royal Decree No. 5 of 1978 art. 6bis, c) (inserted by Programme Act (I) 2006 art. 182): the written temporary-work contract under art. 4 of the Act of 24 July 1987 is a social document to be kept (from 1 January 2007)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"Worden eveneens beschouwd als sociale documenten waarvan het bijhouden voorgeschreven is door dit besluit"},{"id":"e2","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"(c) het geschrift bedoeld in artikel 4 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, en opgesteld overeenkomstig ditzelfde artikel 4.)"},{"id":"e3","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"<W 2006-12-27/30, art. 182, 012; Inwerkingtreding : 01-01-2007>"},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-b7e6698841eecec6d50484ab","quote":"Artikel 6bis van het koninklijk besluit nr 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten"},{"id":"e5","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-ba20600c9b24bbc92ae04aa0","quote":"Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitvoering van tijdelijke arbeid wordt eveneens bij een verlener van een elektronische archiveringsdienst opgeslagen. Deze elektronische opslag is kosteloos in hoofde van de werknemer en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid is verstreken."},{"id":"e6","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b04323817756abfdd55d3f4b","quote":"zijn gedurende een door de Koning vastgestelde periode vrijgesteld van het opstellen en het bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit, met uitzondering van de individuele rekening bedoeld bij artikel 4, § 1, 2, van dit besluit."},{"id":"e7","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b04323817756abfdd55d3f4b","quote":"De werkgevers die de voorafgaande aangifte, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006 hebben verricht, en de werkgevers die ervan vrijgesteld zijn krachtens artikel 138, tweede lid, van dezelfde wet"},{"id":"e8","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-ba0f2772ec9c9232b3a3ee76","quote":"Na afloop van de door de Koning krachtens de artikelen 6quater en 6quinquies vastgestelde periode zijn de werkgevers verplicht de bij of krachtens hoofdstuk II bepaalde sociale documenten op te stellen en bij te houden."},{"id":"e9","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4eba4fa6ee3364e37106d347","quote":"zijn vrijgesteld van het opstellen en bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit."}],"actor":{"text":"An employer that concludes a written contract for temporary work under art. 4 of the Act of 24 July 1987.","evidenceIds":["e2"]},"action":{"text":"Keeps that written contract as a social document under Royal Decree No. 5 of 23 October 1978, with the other social documents whose keeping the decree prescribes.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Employers posting workers to Belgium that made the prior declaration of art. 139 of the Programme Act (I) of 27 December 2006, or that are exempt from it under art. 138, second paragraph, of that Act, are exempt for a period set by the King from drawing up and keeping the social documents of chapter II of Royal Decree No. 5, except the individual account (art. 6quater); after that period they must draw up and keep them (art. 6septies). For employers that employ posted drivers in road transport, arts. 6quater and 6septies do not apply; art. 6octies exempts them from the chapter II social documents.","evidenceIds":["e7","e6","e8","e9"]}],"timing":[{"text":"Item c) was inserted by art. 182 of the Programme Act (I) 2006, in force 1 January 2007.","evidenceIds":["e3","e4"]},{"text":"Where the temporary-work contract was concluded with an electronic signature, a copy is also stored with a provider of an electronic archiving service, at least until five years after the end of the contract (art. 4, § 2, of the Act of 24 July 1987).","evidenceIds":["e5"]}],"limitations":["Research package rq-961af47ce79863919bdd4fd6384f98d6. Real articles: Programme Act art. 182 amending art. 6bis of Royal Decree No. 5 of 23 October 1978; the consolidated decree text shows item c) still in force, with items d) and e) added in 2018 and 2019.","Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. It is legislation (an Act), so no generally-binding royal decree is involved. Royal Decree No. 5 is a special-powers decree with force of law.","Royal Decree No. 5 does not itself set where and how long social documents must be kept: its art. 5 leaves that to the King (social-documents-royal-decree-5-1978, p-cb6a4bd79e910ba3b9198a62). The implementing royal decree of 8 August 1980 (social-documents-royal-decree-1980, text updated to 29 July 2019) lists the documents whose keeping it governs in art. 1 (p-eb14a224bdfdc42fabdc7e7f) and those to be kept for five years in art. 25 (p-eec69824dbb5009ec0310eab); neither list names the contract of art. 4 of the Act of 24 July 1987. Apart from the storage of electronically signed contracts under art. 4, § 2, of that Act (see timing), no place or keeping period for this contract was found. Art. 4, § 1, requires the contract in writing at the latest when the worker starts, stating the reason, where applicable the duration and the reason for the replacement, and the length and rules of the trial period (temporary-work-act-1987-recopy-2026-12, p-ba20600c9b24bbc92ae04aa0).","For Flie: if Flie stores employment documents, a written temporary-work contract should be classed as a social document. The five-year period of art. 25 of the royal decree of 8 August 1980 does not name this contract, so applying the same period to a paper contract is a company choice, not a period set by that article.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### rsz-withholding-overview p-4510cd41d374c3d56a5f88c7 (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Sociaal luik
Administratieve boete
Onverminderd de toepassing van de sancties voorzien in artikel 35 alinea 1 , 3°, is de opdrachtgever of de aannemer die de storting van de inhouding niet verricht heeft, aan de RSZ, naast het bedrag van de te storten inhouding, een opslag verschuldigd die gelijk is aan de te betalen som.
De RSZ kan een volledige vrijstelling toestaan van de opslag die bij de inhouding gevoegd wordt wanneer de betrokken medecontractant geen socialezekerheidsbijdragen verschuldigd is.
Een vrijstelling van 50% van deze bijslag kan toegestaan worden indien het niet betalen van de inhouding te wijten is aan uitzonderlijke omstandigheden.
In het kader van het sociaal statuut der zelfstandigen kan, bij het niet naleven van de inhoudingsplicht, een administratieve boete worden opgelegd aan de opdrachtgever of de (onder)aannemer die de inhouding op factuur niet heeft toegepast. Deze boete kan ervoor zorgen dat men op de website www.checkinhoudingsplicht.be Nieuw venster wordt weergegeven als zijnde onderworpen aan de inhoudingsplicht.
Hoofdelijke aansprakelijkheid
De opdrachtgever die voor de bedoelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de bedoelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of van de aannemer is echter beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief btw. Deze is bovendien beperkt tot 65 % van de totale prijs van de werken exclusief btw wanneer de hoofdelijke aansprakelijkheid bedoeld in artikel 402, § 4 van het Wetboek van de inkomstenbelastingen 1992 toegepast is in hoofde van dezelfde opdrachtgever of aannemer.
```

### rsz-withholding-overview p-69258e4b53712e762acc1313 (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Fiscaal luik
administratieve boete gelijk aan het dubbele van het bedrag dat had moeten worden ingehouden en doorgestort;
hoofdelijke aansprakelijkheid voor de betaling van de fiscale en niet-fiscale schulden van hun medecontractant.
Voor meer informatie: MyMinfin Nieuw venster (pagina 'Interactieve diensten').
```

### rsz-withholding-overview p-1142618fc5f8ec7f8ab0642e (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
Contact
Heeft u verder nog vragen inzake de inhouding op factuur, dan kan u de FAQ op deze website raadplegen of contact opnemen met de verschillende organisaties. U vindt hun contactgegevens hieronder.
```

### rsz-withholding-faq-invoice p-7e97c5d518e9031e741e504a (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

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

### rsz-withholding-faq-invoice p-39724ffff6e0abd8e3c59e11 (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9)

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

### rsz-withholding-faq-invoice p-3facccfc250e8073957717a1 (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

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

### income-tax-code-art-393 p-b55a2e2c2d639a2d1ab69421 (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 1. De ambtenaren van de administratie van de Federale Overheidsdienst Financiën belast met de vestiging van de inkomstenbelastingen gaan na of de inhoudings- en stortingsplicht bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen wordt nageleefd door de opdrachtgever en de aannemer.
```

### income-tax-code-art-393 p-356c3025394cc8e9456234bb (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 2. Wanneer de stortingen bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen niet werden verricht, wordt het verschuldigde bedrag verdubbeld en binnen de in artikel 354 bedoelde termijn als administratieve geldboete ingekohierd lastens de overtreder.
De Koning kan bepalen onder welke voorwaarden de geldboete kan worden verminderd.
```

### recovery-code-art-54 p-8b1b19126d574efa3707e54d (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
Artikel 54 gewijzigd door artikel 35 van de wet d.d. 10.02.2026 (B.S.: 27.02.2026; Numac: 2026001286). Inwerkingtreding: 09.03.2026
```

### recovery-code-art-54 p-5998899fe58a59894274c8f7 (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 1. De opdrachtgever die, voor de in artikel 53, eerste lid, 1°, vermelde werken een beroep doet op een aannemer die fiscale en niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de schulden van zijn medecontractant.
```

### recovery-code-art-54 p-c321c4a3656fc2aa98f03ac8 (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 2. De aannemer die, voor de in artikel 53, eerste lid, 1°, vermelde werken een beroep doet op een onderaannemer die fiscale en niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de schulden van zijn medecontractant.
```

### recovery-code-art-54 p-1155ca601a8191ea7a48d4f6 (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 3. De artikelen 5.160 tot en met 5.164 van het Burgerlijk Wetboek zijn toepasselijk op de in de paragrafen 1 en 2 bedoelde hoofdelijke aansprakelijkheid.
```

### recovery-code-art-54 p-f0ba965b5ddf336a82b0af03 (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 4. De hoofdelijke aansprakelijkheid wordt beperkt tot 35 percent van de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer, exclusief belasting over de toegevoegde waarde.
Zij kan worden aangewend voor de betaling van de fiscale en niet-fiscale schulden die bestaan op het ogenblik van het afsluiten van de overeenkomst, ongeacht hun datum van vestiging.
```

### recovery-code-art-54 p-d22328da3ac76e998785adc9 (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 5. De in dit artikel vermelde hoofdelijke aansprakelijkheid geldt ook voor de fiscale en niet-fiscale schulden van de vennoten van een vennootschap zonder rechtspersoonlijkheid die optreedt als aannemer of onderaannemer.
```

### recovery-code-art-54 p-ee3900eb7aca95b2eaf67fd9 (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 6. De hoofdelijke aansprakelijkheid bedoeld in dit artikel is eveneens van toepassing op de fiscale en niet-fiscale schulden van de aannemer of onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
```

### recovery-code-art-54 p-2972ee5f2782dd611601d0cd (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 7. De in dit artikel bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of aannemer is niet van toepassing wanneer de in artikel 30bis, § 3, of in artikel 30ter, § 2, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, bedoelde hoofdelijke aansprakelijkheid reeds is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
```

### recovery-code-art-55 p-ca666b97bb201a4a20e8cb9b (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-62e29324-da47-4caf-824c-dee7f27924b9)

```text
§ 3. De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
```

### recovery-code-art-55 p-bb3b7b39b51fa15c5cb201df (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9, lk-62e29324-da47-4caf-824c-dee7f27924b9)

```text
§ 4. Wanneer de in de paragrafen 1 en 2 bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, wordt de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in paragrafen 1 en 2 bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, worden bij de toepassing van de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
```

### recovery-code-art-55 p-2bba2ae34f1f7d38f95a79c2 (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 5. Teneinde het bestaan van fiscale en niet-fiscale schulden in hoofde van de medecontractant te kunnen vaststellen, stelt de Federale Overheidsdienst Financiën een gegevensbank ter beschikking van het publiek die bewijskracht heeft voor de toepassing van de artikelen 54 en 55.
Wanneer de opdrachtgever of aannemer met behulp van die gegevensbank vaststelt dat hij de in de paragrafen 1 en 2 vermelde inhoudingen moet doen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft. Dit attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de fiscale en niet-fiscale schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het attest niet binnen de maand na de aanvraag overlegt, is de opdrachtgever of de aannemer ertoe gehouden 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten.
```

### recovery-code-art-54 p-db38d9a6a5ee242177fc6071 (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
§ 8. Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in de paragrafen 1 en 2, niet of niet volledig werd verricht, zullen de opdrachtgever die de opdracht geeft om tegen een prijs de in artikel 53, eerste lid, 1°, a, bedoelde werken uit te voeren of te laten uitvoeren, de aannemer bedoeld in artikel 53, eerste lid, 3°, a, alsook iedere tussenkomende onderaannemer, hiervoor hoofdelijk aansprakelijk zijn.
De in het eerste lid vermelde aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van de paragrafen 1 en 2 worden gevorderd, niet of niet volledig heeft betaald.
Ze wordt in getrapte volgorde toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, en in de laatste plaats ten opzichte van de in het eerste lid bedoelde opdrachtgever, wanneer de in het tweede lid vermelde aannemer nagelaten heeft de van hem gevorderde sommen binnen dertig dagen na de betekening van een dwangbevel te vereffenen.
```

### income-tax-decree-art-210 p-5517aa0011f42106a332a01e (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
Art. 210 treedt in werking op 01.01.2020 (art. 38 en 44, KB 09.12.2019 - B.S. 16.12.2019; Numac: 2019042701​)
Wanneer de in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen opgelegde storting niet is verricht, wordt de in artikel 393 van het Wetboek van de inkomstenbelastingen 1992 bedoelde administratieve boete, voor ten hoogste drie overtredingen, verminderd tot een achtste, een vierde of de helft van die boete naargelang het respectievelijk een eerste, een tweede of een derde overtreding betreft, op voorwaarde dat degene die de storting niet heeft verricht, een overeenkomst had afgesloten met een aannemer die op het ogenblik van het afsluiten ervan geen fiscale en niet-fiscale schulden had, en dat die aannemer op het ogenblik van de vaststelling van de overtreding:
1° ofwel, geen fiscale en niet-fiscale schulden meer heeft;
2° ofwel, nog steeds fiscale en niet-fiscale schulden heeft en degene die de storting niet heeft verricht, op verzoek van de administratie alsnog de vereiste storting heeft uitgevoerd binnen de door haar opgelegde termijn en het bewijs van storting wordt overgelegd.​
```

### recovery-code-art-58 p-82386ce7af8b966824855dbc (context by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
<span id="ms-rterangecursor-start" RteNodeId="1"></span><span id="ms-rterangecursor-end"></span>Artikel 58, Wetboek Invordering
```

### recovery-code-art-58 p-54dfe4105857b24085801843 (cited by lk-11d64c79-134a-466e-877c-cc60acf721e9)

```text
Art. 58 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren.
```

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

### contribution-reductions-royal-decree-2003-05-16 p-eb61fc235205d54108b266fa (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 15/1. [1 In toepassing van artikel 344 van de wet van 24 december 2002, moet men, voor het bepalen van de hoedanigheid van vervanger van een werknemer, het volgende vergelijken:
- A: het maximum aantal werknemers dat gelijktijdig bij de technische bedrijfseenheid in dienst was in de loop van de twaalf maanden die de indiensttreding voorafgaan, waarbij geen rekening wordt gehouden met het hoogste aantal werknemers dat tewerkgesteld was op eenzelfde kalenderdag en dit voor maximum 5 dagen in diezelfde referteperiode van 12 maanden;
- B: het totale aantal werknemers dat bij de technische bedrijfseenheid in dienst is op de datum dat de nieuwe werknemer in dienst treedt.
Als B niet groter is dan A, dan wordt de nieuw aangeworven werknemer beschouwd als een vervanger.
Voor de toepassing van dit hoofdstuk wordt een werknemer beschouwd als zijnde in dienst wanneer hij op grond van zijn tewerkstelling onderworpen is aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, met uitzondering van de werknemers die niet in aanmerking worden genomen voor het onderzoek naar de hoedanigheid van nieuwe werkgever zoals bedoeld in artikel 343, § 1, 2° en 3°, van de wet van 24 december 2002.]1
----------
(1)<Ingevoegd bij KB 2022-01-27/12, art. 3, 068; Inwerkingtreding : 01-01-2022>
```

### contribution-reductions-royal-decree-2003-05-16 p-200fefb1ebc12c6d3d9d39a0 (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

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

### contribution-reductions-royal-decree-2003-05-16 p-d730f26018bd398a596fa90a (context by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
(7)<KB 2022-01-27/12, art. 4, 068; Inwerkingtreding : 01-01-2022>
(8)<KB 2023-11-13/03, art. 2, 079; Inwerkingtreding : 01-01-2024>
(9)<KB 2023-11-13/03, art. 3, 079; Inwerkingtreding : 01-01-2024>
(10)<KB 2026-06-30/01, art. 2, 092; Inwerkingtreding : 01-07-2026>
```

### rsz-royal-decree-1969 p-bc2c13f68cc4a54755c32192 (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
d) de vergoeding voor de werknemer die overgaat van een voltijdse naar een 4/5de tewerkstelling, is enkel vrijgesteld van sociale zekerheidsbijdragen indien de werknemer de leeftijd van 60 jaar heeft bereikt;
e) het bedrag van de vergoeding mag niet hoger zijn dan het loonverlies dat de werknemer heeft geleden ingevolge de maatregelen in het kader van de verlichting van de werklast en niet tot gevolg hebben dat het nettoloon van de werknemer hoger is dan voor de verlichting van de werklast;
f) deze vergoeding wordt geïndexeerd volgens het algemeen geldende indexeringsmechanisme dat binnen die onderneming van toepassing is. Het aldus berekende bedrag wordt op de hogere euro afgerond;]7
[8 23° het voordeel bedoeld in artikel 38, § 1, eerste lid, 14°, b) van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992).]8
[10 Het voordeel bedoeld in artikel 38, § 1, eerste lid, 14°, b) van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992) dat wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2°, van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 9, § 3, van voormelde wet van 30 maart 2018;]10
[12 Het voordeel bedoeld in artikel 38, § 1, eerste lid, 14°, b) van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992) dat wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget bedoeld in artikel 3, § 1, 2° van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 10, § 3, van de voormelde wet van 17 maart 2019;]12
24° [19 de netto-vergoedingen voor de 120 bijkomende overuren die gepresteerd zijn in toepassing van artikel 52, § § 1 en 2, van de wet van 20 december 2020 houdende tijdelijke ondersteuningsmaatregelen ten gevolge van de COVID-19-pandemie;]19
[20 25° de netto-vergoedingen voor de 120 bijkomende overuren die gepresteerd zijn in toepassing van artikel 2, § § 1 en 2, van de wet van 12 december 2021 tot uitvoering van het sociaal akkoord in het kader van de interprofessionele onderhandelingen voor de periode 2021-2022.
De bijkomende gepresteerde overuren in toepassing van artikel 52, § 1, van de wet van 20 december 2020 houdende tijdelijke ondersteuningsmaatregelen ten gevolge van de COVID-19-pandemie, tijdens de periode van 1 januari 2021 tot en met 30 september 2021, die niet worden aangemerkt als loon in toepassing van 24° van deze paragraaf, worden in mindering gebracht op de bijkomende overuren die niet worden aangemerkt als loon in toepassing van het eerste lid, voor wat betreft de periode van 1 januari 2021 tot en met 31 december 2021;]20
[24 26° het bedrag van de vergoeding voortkomende uit:
- de overdracht of de verlening van een licentie door de oorspronkelijke rechthebbende van auteursrechten en naburige rechten, alsook van de wettelijke en verplichte licenties die bij wet zijn geregeld, bedoeld in boek XI, titel 5, van het Wetboek van economisch recht of in analoge bepalingen van buitenlands recht;
- die betrekking hebben op originele werken van letterkunde of kunst zoals bedoeld in artikel XI.165 van het Wetboek van economisch recht of op prestaties van uitvoerende kunstenaars zoals bedoeld in artikel XI.205 van hetzelfde Wetboek;
- met het oog op de exploitatie of het daadwerkelijk gebruik van deze rechten, behalve in het geval van een gebeurtenis veroorzaakt buiten de wil van de overeenkomstsluitende partijen, overeenkomstig de eerlijke beroepsgebruiken, door de verkrijger, de licentiehouder of een derde;
- op voorwaarde dat de voormelde oorspronkelijke rechthebbende beschikt over een kunstwerkattest als bedoeld in artikel 6 van de wet van 16 december 2022 tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers, of in analoge bepalingen of met gelijkaardige gevolgen heeft genomen door een andere lidstaat van de Europese Economische Ruimte; of
- bij gebrek daaraan, dat de rechthebbende in het kader van de overdracht of de verlening van een licentie in overeenstemming met de eerste drie streepjes deze rechten overdraagt of in licentie geeft aan een derde voor mededeling aan het publiek, voor openbare uitvoering of opvoering, of voor reproductie.
Volgende voorwaarden zijn van toepassing op de in het eerste lid vermelde vergoeding:
a) tijdens de periode van de vier kwartalen van het kalenderjaar, mag het bedrag van de toegekende vergoedingen voor de overdracht of het in licentie geven van auteursrechten en naburige rechten, ten hoogste 30 pct. bedragen van de som van:
- het totaalbedrag van het loon onderworpen aan socialezekerheidsbijdragen waarop de werknemer recht heeft;
- het totaalbedrag van de door de werkgever aan de betrokken werknemer toegekende vergoedingen voor de overdracht of het in licentie geven van auteursrechten en naburige rechten;
indien het bedrag van de toegekende vergoedingen meer bedraagt dan 30 pct. van de bovenvermelde som, dan wordt het bedrag dat deze 30 pct. overschrijdt onderworpen aan socialezekerheidsbijdragen;
```

### rsz-royal-decree-1969 p-507ce632e278c8bd3e3a9d41 (cited by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca, lk-efcbca33-67b6-4dd6-be8c-bef67414e55c)

```text
b) zowel het loon als de vergoeding voor de overdracht of het in licentie geven van de rechten zijn op een marktconforme manier vastgesteld. De werkgever houdt de bewijstukken van de verschillende beoordelingselementen ter beschikking van de Rijksdienst voor sociale zekerheid;
c) het bedrag van de vergoeding wordt vermeld in de kwartaalaangifte aan de Rijksdienst voor Sociale Zekerheid van het kwartaal waarin de vergoeding wordt toegekend.
[26 De aldus toegekende vergoeding wordt toch als loon voor de berekening van de socialezekerheidsbijdragen aangemerkt, indien ze werd of wordt]26 verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid, [26 ...]26 behalve indien aan volgende voorwaarden cumulatief is voldaan:
- de werkgever heeft voor deze werknemer deze vergoeding als roerende inkomsten, bedoeld in artikel 17, § 1, 5°, van het WIB 92, aangegeven in de personenbelasting voor het belastbaar tijdperk 2022 of 2021, 2020, 2019 of 2018 in geval van regularisatie;
- het bedrag van de vergoeding is beperkt tot het kleinste van volgende bedragen voor het jaar 2022 of 2021, 2020, 2019 of 2018 in geval van regularisatie:
o het bedrag in de personenbelasting als roerende inkomsten bedoeld in artikel 17, § 1, 5°, WIB 92, aangegeven;
o het verschil tussen de vergoeding die bij de fiscus en de vergoeding die bij de RSZ werd aangegeven als tegenprestatie voor de geleverde arbeid verricht in uitvoering van de arbeidsovereenkomst;
- de werkgever geeft voor eind 2023 het om te zetten bedrag bij de RSZ aan en legt op verzoek het bewijs van het omgezette bedrag voor;]24
[25 27° de netto-vergoedingen voor de 120 bijkomende overuren die gepresteerd zijn in toepassing van artikel 2, § § 1 en 2, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024;]25
[29 28° de prijzen toegekend door de organisatoren van sportwedstrijden aan betaalde sportbeoefenaars wegens het behalen van een bepaald individueel resultaat, voor zover volgende voorwaarden vervuld zijn:
a) het recht op de prijzen wordt uitsluitend door de organisator van de sportwedstrijd toegekend;
b) de organisator draagt de volledige financiële last van de prijzen;
c) het bedrag en de verdeling van de prijzen in functie van het resultaat van een individuele prestatie van een sportbeoefenaar worden vóór de aanvang van de wedstrijd door de organisator vastgelegd;
d) de prijs wordt rechtstreeks aan de individuele sportbeoefenaar betaald door de organisator van de sportwedstrijd, hetzij door een vereniging zonder winstuitkeringsdoel die de organisatie, de promotie en/of de verspreiding van sport tot doel heeft en enkel als tussenpersoon optreedt tussen de organisator en de sporter voor het uitkeren van de prijs.
Het vorige lid is eveneens van toepassing indien de individuele sportbeoefenaar de prijzen nadien deelt met ploeggenoten of medewerkers van zijn ploeg.
De prijs wordt toch als loon voor de berekening van de socialezekerheidsbijdragen aangemerkt, indien hij werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid.]29
[33 29° de netto-vergoedingen voor de 240 overuren die gepresteerd zijn in toepassing van artikel 25bis van de Arbeidswet van 16 maart 1971 en voor 360 overuren die gepresteerd zijn in toepassing van artikel 31/1 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken.
Het aantal overuren bedoeld in artikel 31, eerste lid, van voornoemde wet van 16 november 2015 waarvoor een vrijstelling wordt verleend in toepassing van artikel 14, § 3bis, van voornoemde wet van 27 juni 1969, wordt in mindering gebracht van het aantal overuren waarvoor bij toepassing van het eerste lid een vrijstelling kan worden verleend.
In afwijking van het eerste lid moeten de overuren gepresteerd tussen 1 januari 2026 en 31 maart 2026 in toepassing van artikel 2, § § 1 en 2, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024 in mindering worden gebracht van het aantal in 2026 vrijgestelde overuren bedoeld in het eerste lid.]33
----------
```

### rsz-royal-decree-1969 p-8363fba96cb38cd32bd592c3 (cited by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca, lk-efcbca33-67b6-4dd6-be8c-bef67414e55c)

```text
(1)<KB 2009-02-13/35, art. 1, 142; Inwerkingtreding : 01-01-2009>
(2)<KB 2010-02-03/11, art. 1, 146; Inwerkingtreding : 01-01-2010>
(3)<KB 2010-06-17/11, art. 1, 148; Inwerkingtreding : 01-01-2010>
(4)<KB 2013-09-24/02, art. 1, 160; Inwerkingtreding : 01-10-2013>
(5)<KB 2013-12-21/30, art. 1, 167; Inwerkingtreding : 01-10-2013>
(6)<KB 2013-12-21/30, art. 2, 167; Inwerkingtreding : 01-10-2013>
(7)<KB 2018-01-09/11, art. 1, 196; Inwerkingtreding : 01-01-2018>
(8)<KB 2018-02-07/06, art. 1, 197; Inwerkingtreding : 01-01-2017>
(9)<KB 2018-07-03/02, art. 1, 201; Inwerkingtreding : 01-01-2017>
(10)<KB 2018-11-16/04, art. 1, 202; Inwerkingtreding : 01-01-2018>
(11)<KB 2018-12-12/05, art. 1, 203; Inwerkingtreding : 01-01-2019>
(12)<KB 2019-05-02/05, art. 1, 205; Inwerkingtreding : 01-03-2019>
(13)<KB 2020-03-26/12, art. 1, 210; Inwerkingtreding : 01-05-2020>
(14)<KB 2020-05-20/10, art. 1, 211; Inwerkingtreding : 01-03-2020>
(15)<KB 2020-06-05/12, art. 1, 212; Inwerkingtreding : 01-04-2020; Opheffing : 30-06-2020>
(16)<KB 2020-12-22/17, art. 1, 216; Inwerkingtreding : 01-11-2020>
(17)<KB 2020-12-28/04, art. 3, 217; Inwerkingtreding : 01-10-2020; Opheffing : 31-03-2021>
(18)<KB 2021-05-18/06, art. 1, 218; Inwerkingtreding : 01-04-2021; Opheffing : 30-06-2021>
(19)<KB 2021-08-14/11, art. 1, 220; Inwerkingtreding : 01-07-2021; Opheffing : 30-09-2021>
(20)<KB 2022-01-23/01, art. 1, 227; Inwerkingtreding : 01-07-2021>
```

### rsz-royal-decree-1969 p-99e3eef37f1c437e07ceb8fe (cited by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca, lk-efcbca33-67b6-4dd6-be8c-bef67414e55c)

```text
(21)<KB 2022-02-14/05, art. 2, 228; Inwerkingtreding : 01-01-2022>
(22)<KB 2022-03-17/08, art. 1, 229; Inwerkingtreding : 01-01-2022>
(23)<W 2022-07-20/13, art. 2, 232; Inwerkingtreding : 18-08-2022>
(24)<KB 2023-04-07/03, art. 1, 238; Inwerkingtreding : 01-01-2023>
(25)<KB 2023-09-15/03, art. 1, 240; Inwerkingtreding : 01-07-2023>
(26)<KB 2023-09-27/02, art. 1, 241; Inwerkingtreding : 01-01-2023>
(27)<KB 2024-01-31/06, art. 1, 246; Inwerkingtreding : 01-01-2024>
(28)<KB 2024-03-21/19, art. 1, 249; Inwerkingtreding : 01-01-2024>
(29)<KB 2024-04-09/10, art. 1, 250; Inwerkingtreding : 29-04-2024>
(30)<KB 2024-05-18/04, art. 1, 251; Inwerkingtreding : 01-07-2024>
(31)<KB 2025-10-19/03, art. 1, 255; Inwerkingtreding : 01-12-2024>
(32)<KB 2026-01-14/07, art. 1, 257; Inwerkingtreding : 01-10-2025>
(33)<KB 2026-07-09/06, art. 1, 260; Inwerkingtreding : 01-04-2026>
```

### rsz-royal-decree-1969 p-d34f6e5d72c90a30c98b5148 (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca; excerpt; retrieve the complete passage with source.passages)

```text
Art. 19bis.[1 § 1. Het voordeel toegekend onder de vorm van een maaltijdcheque wordt als loon beschouwd.
Indien een maaltijdcheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid, is § 2 niet toepasselijk. § 2 is echter wel toepasselijk op maaltijdcheques die worden verleend ter vervanging of ter omzetting van ecocheques die niet bijdrageplichtig voor de sociale zekerheid zijn.
Onverminderd § 2 worden de maaltijdcheques voor dagen waarvoor de werknemer het voordeel van artikel 19, § 2, 11° geniet, als loon beschouwd, tenzij die maaltijdcheques integraal worden aangewend om dat voordeel te verwerven.
Een maaltijdcheque mag niet gecumuleerd worden met een onkostenvergoeding voor een zelfde maaltijd voor dezelfde dag.
§ 2. Opdat zij niet als loon worden beschouwd, moeten elektronische maaltijdcheques terzelfder tijd aan alle volgende voorwaarden voldoen :
1° de toekenning van de maaltijdcheque moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak. Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst. Deze overeenkomst moet schriftelijk zijn en het bedrag van de maaltijdcheque mag niet hoger zijn dan dat toegekend bij collectieve arbeidsovereenkomst in dezelfde onderneming, die de hoogste nominale waarde van de maaltijdcheque bepaalt.
Al de maaltijdcheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform is met de voorwaarden vastgesteld bij deze paragraaf, worden als loon beschouwd;
2° het aantal toegekende maaltijdcheques moet gelijk zijn aan het aantal dagen waarop de werknemer normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust verricht. Ondernemingen waarin gelijktijdig, hetzij voor prestaties van voltijdse werknemers, hetzij voor prestaties van deeltijdse werknemers, hetzij voor beide, verschillende arbeidsregelingen van toepassing zijn en die inzake meerprestaties verplicht zijn om artikel 26bis van de arbeidswet van 16 maart 1971 toe te passen, kunnen dit aantal dagen berekenen door het aantal uren normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust die de werknemer tijdens het kwartaal heeft gepresteerd, te delen door het normale aantal uren per dag van de maatpersoon. Indien deze bewerking een decimaal getal oplevert, wordt het afgerond op de hogere eenheid. Indien het aldus verkregen getal groter is dan het maximum aantal werkbare dagen van de maatpersoon in het kwartaal, wordt het tot dit laatste beperkt. Ondernemingen die deze berekeningswijze willen toepassen moeten dat vaststellen bij collectieve arbeidsovereenkomst of, voor de ondernemingen die noch een ondernemingsraad noch een comité voor preventie en bescherming op het werk noch een syndicale delegatie hebben opgericht, in het arbeidsreglement; deze collectieve arbeidsovereenkomst of dit arbeidsreglement bepaalt tevens het normale aantal uren per dag van de maatpersoon en de wijze waarop het maximum aantal werkbare dagen van de maatpersoon in het kwartaal wordt berekend.
De elektronische maaltijdcheques worden iedere maand, in één of meer keren, gecrediteerd op de maaltijdchequerekening van de werknemer in functie van het aantal dagen van die maand waarop de werknemer vermoedelijk prestaties zal verrichten, zoals bedoeld in het voorgaand lid. De elektronische maaltijdcheques worden geacht te zijn toegekend aan de werknemer op het moment waarop diens maaltijdchequerekening wordt gecrediteerd. Uiterlijk de laatste dag van de eerste maand die volgt op het kwartaal wordt het aantal cheques in overeenstemming gebracht met het aantal dagen waarop de werknemer tijdens het kwartaal prestaties heeft verricht zoals bepaald in het voorgaande lid.
De maaltijdchequerekening is een databank waarop voor een werknemer een aantal elektronische maaltijdcheques zullen worden opgeslagen en die beheerd wordt door een uitgever erkend volgens de modaliteiten voorzien in het koninklijk besluit van 12 oktober 2010 [8 tot vaststelling van de erkenningsvoorwaarden en erkenningsprocedure voor uitgevers van maaltijd-, sport/cultuur-, eco-, en consumptiecheques in een elektronische vorm, tot uitvoering van artikelen 183 tot 185 van de wet van 30 december 2009 houdende diverse bepalingen]8.
De maaltijdcheques die het aantal dagen normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust van de werknemer overschrijden worden als loon beschouwd; indien de werknemer minder cheques ontvangt dan het totaal van deze dagen, wordt het bedrag van de werkgeverstussenkomst in de te weinig ontvangen cheques als loon beschouwd. De vaststelling van het aantal maaltijdcheques dat te veel of te weinig werd toegekend, gebeurt op basis van de toestand bij het verstrijken van de eerste maand die volgt op het kwartaal waarop de maaltijdcheques betrekking hebben;
3° de maaltijdcheque wordt op naam van de werknemer afgeleverd; deze voorwaarde wordt geacht te zijn vervuld als de toekenning ervan en de daarop betrekking hebbende gegevens (aantal maaltijdcheques, brutobedrag van de maaltijdcheques verminderd met het persoonlijk aandeel van de werknemer) voorkomen op de individuele rekening van de werknemer, overeenkomstig de reglementering betreffende het bijhouden van de sociale documenten.
Al de maaltijdcheques toegekend zonder dat deze voorwaarde vervuld is worden als loon beschouw
[... 2747 more characters]
```

### labour-act-1971 p-aed6f064a130d2550d5d5ae8 (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 25. <KBN225 07-12-1983, art. 4> Om het hoofd te bieden aan een buitengewone vermeerdering van werk mogen de grenzen, vastgesteld bij of krachtens de bepalingen van deze afdeling, overschreden worden ingevolge een toelating verleend door de door de Koning aangewezen ambtenaar, mits akkoord van de vakbondsafvaardiging van de onderneming wanneer er een bestaat.
```

### labour-act-1971 p-51ce779de9f4a93954cf8def (cited by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 25bis.[1 § 1. Op initiatief van de werknemer en met zijn akkoord kunnen de grenzen vastgesteld door of krachtens deze afdeling worden overschreden met maximum [2 360 uren]2 per kalenderjaar. Deze overschrijding is slechts mogelijk in de mate dat de werkgever deze uren wenst te laten presteren.
[2 ...]2.
§ 2. [2 Het akkoord van de werknemer wordt uitdrukkelijk, voorafgaand, schriftelijk en voor een bepaalde duur van een jaar vastgesteld. Het akkoord wordt telkens stilzwijgend verlengd voor een nieuwe periode van een jaar. Het akkoord kan te allen tijde door elke partij schriftelijk worden opgezegd mits naleving van een opzeggingstermijn van een maand die ingaat de dag na de opzegging.
De werkgever kan de werknemer niet verplichten dergelijk akkoord te aanvaarden noch hem onderwerpen aan een nadelige behandeling omwille van zijn weigering om dergelijk akkoord te aanvaarden]2.]1
[2 § 3. Het overloon bepaald bij artikel 29, § 1, is niet van toepassing op 240 uren van de 360 uren bedoeld in paragraaf 1.
§ 4. Dit artikel is niet van toepassing op de werknemers die hun arbeidsprestaties verminderen in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen.
Een deeltijdse werknemer, buiten het kader van hoofdstuk IV, afdeling 5, van de voormelde herstelwet van 22 januari 1985, kan slechts toepassing maken van dit artikel wanneer zich een tijdelijke vermeerdering van werk voordoet en op voorwaarde dat hij al minstens drie jaar werkt op basis van een deeltijdse arbeidsovereenkomst als bedoeld in artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
Het tweede lid geldt niet voor deeltijdse werknemers die op de datum van bekendmaking in het Belgisch Staatsblad van de wet van 18 mei 2026 houdende wijzigingen met betrekking tot de regeling van de vrijwillige overuren en van het Sociaal Strafwetboek verbonden waren door een akkoord als bedoeld in dit artikel met de desbetreffende werkgever.]2
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 4, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2026-05-18/09, art. 2, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-e680b244339027f674172ea0 (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 26. <KBN225 07-12-1983,art. 5> § 1. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen door de werknemers van de onderneming overschreden worden voor het verrichten van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de arbeidsuren onontbeerlijk is om een ernstige belemmering van de normale werking van het bedrijf te voorkomen;
3° arbeid die door een onvoorziene noodzakelijkheid wordt vereist mits het voorafgaande akkoord van de vakbondsafvaardiging van de onderneming of indien men in de onmogelijkheid is om het akkoord te vragen, mits mededeling achteraf; de door de Koning aangewezen ambtenaar wordt in beide gevallen op de hoogte gebracht.
§ 2. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen worden overschreden voor de uitvoering voor rekening van een derde van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel.
§ 3. De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### flexi-job-act-2015-11-16 p-f1c160fcdf42a9afa201be99 (cited by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 31.De [1 91 uren]1 als bedoeld in [1 artikel 26bis, § 2bis, eerste lid]1, van de arbeidswet van 16 maart 1971, die op vraag van de werknemer niet moeten worden ingehaald, worden verhoogd tot 300 uren per kalenderjaar bij de werkgevers of, in geval van uitzendarbeid, bij de gebruikers van wie de activiteit ressorteert onder het paritair comité voor het hotelbedrijf (PC 302).
Zij worden verhoogd tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die in elke plaats van uitbating gebruik maken van het geregistreerd kassasysteem als bedoeld in het koninklijk besluit van 30 december 2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd kassasysteem in de horecasector moet voldoen, en die dit kassasysteem overeenkomstig dat besluit hebben aangegeven bij de belastingadministratie.
----------
(1)<W 2016-08-03/17, art. 25, 003; Inwerkingtreding : 01-01-2016>
```

### flexi-job-act-2015-11-16 p-df8bf2bbf90f3a6131585f5e (cited by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 31/1.[1 De [2 360 uren]2 bedoeld in artikel 25bis, § 1, eerste lid, van de arbeidswet van 16 maart 1971 worden verhoogd tot [2 450 uren]2 bij de werkgevers of, in geval van uitzendarbeid, bij de gebruikers van wie de activiteit ressorteert onder het Paritair Comité voor het hotelbedrijf (PC 302), die in elke plaats van uitbating gebruik maken van het geregistreerd kassasysteem als bedoeld in het koninklijk besluit van 30 december 2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd kassasysteem in de horecasector moet voldoen, en die dit kassasysteem overeenkomstig dat besluit hebben aangegeven bij de belastingadministratie.]1
----------
(1)<Ingevoegd bij W 2018-01-15/02, art. 49, 007; Inwerkingtreding : 15-02-2018>
(2)<W 2026-05-18/09, art. 4, 018; Inwerkingtreding : 01-04-2026>
```

### flexi-job-act-2015-11-16 p-777b6cbeaf69a9d8960a0eaa (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 32.
<Opgeheven bij W 2026-05-18/09, art. 5, 018; Inwerkingtreding : 01-04-2026>
```

### flexi-job-act-2015-11-16 p-507279eb7cb6f93a361ae698 (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 30. Artikel 52, 3°, van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 21 december 2007, wordt aangevuld met een bepaling onder e), luidende :
"e) de bijzondere bijdragen die verschuldigd zijn krachtens artikel 38, § 3sexdecies, eerste lid, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.".
Afdeling 6. - Verhoging overuren
```

### social-security-act-1969 p-810194da1ba63880aac46468 (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 13. De Rijksdienst voor maatschappelijke zekerheid mag een mechanografische dienst oprichten en die ter beschikking stellen van de instellingen bedoeld bij artikel 19. Hij kan zich eveneens verenigen met genoemde instellingen met het oog op de oprichting ervan. De werkingskosten van deze dienst worden onder die verschillende instellingen verdeeld.
Deze Rijksdienst kan eveneens de uitvoering van mechanografische werkzaamheden aan een private instelling toevertrouwen, op voorwaarde dat hij bij deze instelling over een permanent vertegenwoordiger beschikt, die met het regelmatig toezicht op deze voor zijn rekening uitgevoerde werkzaamheden wordt belast. Het Beheerscomité van de Rijksdienst duidt die permanente vertegenwoordiger aan onder de leidende ambtenaren van die dienst en met de goedkeuring van de Minister die de sociale voorzorg in zijn bevoegdheid heeft. (...) <W 1996-04-29/32, art. 133, 011; Inwerkingtreding : 01-01-1999>
HOOFDSTUK III. - BIJDRAGEN VOOR SOCIALE ZEKERHEID.
Afdeling 1. - Berekening van de bijdragen.
```

### social-security-act-1969 p-8376d1754d4c32ad1275def3 (cited by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 14.§ 1. De bijdragen voor sociale zekerheid worden berekend op grond van het loon van de werknemer.
§ 2. Het begrip loon wordt bepaald bij artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers. Evenwel kan de Koning het aldus bepaalde begrip, bij in Ministerraad overlegd besluit, verruimen of beperken.
§ 3. (De voordelen zoals bedoeld in hoofdstuk II van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008, en in Titel XIII, Enig Hoofdstuk " Invoering van een stelsel van niet-recurrente resultaatsgebonden voordelen voor de autonome overheidsbedrijven " van de wet van 24 juli 2008 houdende diverse bepalingen (I) zijn uitgesloten uit het loonbegrip ten belope van het bedrag bepaald in artikel 38, § 3novies, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.) <W 2008-07-24/35, art. 166, 037; Inwerkingtreding : 01-01-2008>
[2 § 3bis. Het flexiloon als bedoeld in [3 artikel 3, 2°]3, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, het flexivakantiegeld als bedoeld in artikel 3, 6°, van dezelfde wet en de netto-vergoedingen voor de overuren in de horecasector, zoals omschreven in artikel 3, 5°, van dezelfde wet, zijn uitgesloten uit het loonbegrip.]2
[4 § 3ter. De bedragen die toegekend worden als mobiliteitsvergoeding overeenkomstig de bepalingen van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding zijn uitgesloten uit het loonbegrip.]4
[5 § 3quater. Het saldo van het mobiliteitsbudget dat overeenkomstig artikel 8, § 3, van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget ter beschikking wordt gesteld van de werknemer, wordt uitgesloten uit het loonbegrip.]5
[1 § 4. Bij betwisting van de realiteit van de kosten ten laste van de werkgever, dient de werkgever de realiteit van deze kosten aan te tonen door middel van bewijsstukken of, ingeval zulks niet mogelijk is, door alle andere door het gemeen recht toegelaten bewijsmiddelen, met uitzondering van de eed.
Bij gebreke aan bewijskrachtige gegevens aangeleverd door de werkgever kan de Rijksdienst voor sociale zekerheid, op voorstel van de bevoegde inspectiediensten die de werkgever gehoord hebben, ambtshalve een bijkomende aangifte uitvoeren, rekening houdende met alle nuttige inlichtingen waarover zij beschikt.]1
----------
(1)<W 2009-12-23/04, art. 64, 039; Inwerkingtreding : 01-01-2010>
(2)<W 2015-11-16/05, art. 14, 059; Inwerkingtreding : 01-12-2015>
(3)<W 2015-12-26/03, art. 94, 060; Inwerkingtreding : 01-12-2015>
(4)<W 2018-03-30/32, art. 19, 069; Inwerkingtreding : 01-01-2018>
(5)<W 2019-03-17/05, art. 19, 073; Inwerkingtreding : 01-03-2019>
```

### social-security-act-1969 p-f9f25d3289a96e8c88a923d4 (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 15. (De bijdragen worden berekend naargelang van het onderscheid bepaald bij artikel 17 op het geheel of een gedeelte van het loon. In het laatste geval zijn de grenzen tot waar het loon wordt in aanmerking genomen vastgesteld op (16 375 F, 27 075 F en 34 500 F) per maand. Deze bedragen evenals de grenzen die voortvloeien uit de toepassing van de in artikel 17 bedoelde herwaarderingscoëfficiënten kunnen, naargelang van de economische noodwendigheden en na advies van de Nationale Arbeidsraad, door de Koning bij een in Ministerraad overlegd besluit worden gewijzigd.) <W 24-12-1974, art. 1> <W 08-08-1980, art. 124, § 1>
De Koning kan andere grenzen bepalen, wanneer het loon slaat op een arbeidsperiode die niet met de maand samenvalt, zonder dat echter de verschuldigde bijdragen op een bedrag mogen slaan dat per kalenderjaar de som overschrijdt van de maandloongrenzen van dit jaar.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-0a4a897a5d43b75bb4ddeacf (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
TITEL 2. - Werk
HOOFDSTUK 1. - Herinvoering van de maatregel van de relance-uren
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-e8aa37ad9c7135dd5b179c84 (cited by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 2. § 1. De 100 uren bedoeld in artikel 25bis, § 1, eerste lid, van de Arbeidswet van 16 maart 1971 worden in alle sectoren verhoogd tot 220 uren in de periode van 1 juli 2023 tot en met 31 december 2023, in de periode van 1 januari 2024 tot en met 31 december 2024 en in de periode van 1 januari 2025 tot en met 30 juni 2025. Deze bijkomende overuren worden relance-uren genoemd en dienen te worden gepresteerd tijdens de periode waarop zij betrekking hebben.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-4775445c78f709ae36218e3a (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
§ 2. De bijkomende overuren, relance-uren genaamd, die met toepassing van artikel 25bis, § 1, eerste lid, van de arbeidswet van 16 maart 1971 worden gepresteerd tijdens de periode van 1 juli 2023 tot en met 31 december 2023, tijdens de periode van 1 januari 2024 tot en met 31 december 2024 en tijdens de periode van 1 januari 2025 tot en met 30 juni 2025, worden niet aangerekend bij de berekening van het gemiddelde bedoeld in artikel 26bis, § 1, van dezelfde wet en worden niet in aanmerking genomen voor de naleving van de grens bedoeld bij artikel 26bis, § 1bis, van dezelfde wet.
```

### various-fiscal-provisions-act-2026-02-10 p-ab6759248c8eab51632da036 (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 52. Artikel 50 heeft uitwerking voor terugbetalingen uitgevoerd vanaf 1 december 2025.
TITEL 8. - VERLENGING VAN DE BESTAANDE BEPALINGEN INZAKE NETTO-OVERUREN
```

### various-fiscal-provisions-act-2026-02-10 p-9538f5ae2620ff4d1798990a (cited by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 53. In artikel 2 van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024, gewijzigd bij de programmawet van 18 juli 2025, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 worden de woorden "en in de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", in de periode van 1 januari 2025 tot en met 31 december 2025 en in de periode van 1 januari 2026 tot en met 31 maart 2026";
2° in paragraaf 2 worden de woorden "en tijdens de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", tijdens de periode van 1 januari 2025 tot en met 31 december 2025 en tijdens de periode van 1 januari 2026 tot en met 31 maart 2026";
3° in paragraaf 3 worden de woorden "en tijdens de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", tijdens de periode van 1 januari 2025 tot en met 31 december 2025 en tijdens de periode van 1 januari 2026 tot en met 31 maart 2026".
```

### various-fiscal-provisions-act-2026-02-10 p-ce8b9af85c8cd411f28dd9ee (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 54. Artikel 9, § 1, eerste lid, van dezelfde wet, gewijzigd bij de programmawet van 18 juli 2025, wordt aangevuld met een bepaling onder 4°, luidende:
"4° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2026 tot en met 31 maart 2026 overeenkomstig artikel 2 worden gepresteerd."
```

### various-fiscal-provisions-act-2026-02-10 p-6b41d99aff1ab9f8a49869ef (cited by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 55. De artikelen 53 en 54 hebben uitwerking met ingang van 1 januari 2026.
TITEL 9. - AUTOFISCALITEIT
```

### various-fiscal-provisions-act-2026-02-10 p-8aa6d1345de630f7de00e4de (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 56. In artikel 66 van het Wetboek van de inkomstenbelastingen 1992, vervangen bij de wet van 6 juli 1994 en laatstelijk gewijzigd bij de wet van 18 december 2025, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2 worden de woorden "Paragraaf 1 en artikel 550 zijn niet van toepassing" vervangen door de woorden "De paragrafen 1 en 1/1 en artikel 550 zijn niet van toepassing";
2° in paragraaf 3 worden de woorden "in paragraaf 1 en in artikel 550" vervangen door de woorden "in de paragrafen 1 en 1/1 en in artikel 550";
3° in paragraaf 4 worden de woorden "In afwijking van paragraaf 1 van dit artikel en artikel 550" vervangen door de woorden "In afwijking van paragrafen 1 en 1/1 van dit artikel en artikel 550".
```

### rsz-withholding-overview p-d8c3fa188694fac07a8deabd (context by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Sancties
```

### royal-decree-38-1967 p-4c6c87b18309417acc0e3a2c (context by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
[5 § 1quater. Loopt een administratieve geldboete van 500 tot 4.000 euro op per vastgestelde inbreuk, de
zelfstandige die de formaliteiten betreffende de helper voorzien in artikel 23bis/2 niet of niet correct heeft vervuld
binnen de in hetzelfde artikel bepaalde termijnen en wanneer deze inbreuk vastgesteld is door een bevoegde
ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen of door een persoon bedoeld in
```

### royal-decree-38-1967 p-480d18105e50960318975559 (cited by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
artikel 23bis.]5
[5 § 1quinquies. Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op
per vastgestelde inbreuk, doch evenwel begrensd tot een bedrag van 2.232,14 euro, de opdrachtgever of
aannemer die de in artikel 15/1, § 6, bedoelde storting niet verricht heeft en wanneer deze inbreuk vastgesteld is
door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen. Het bedrag
van 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar
aangepast.]5
```

### royal-decree-38-1967 p-072f5b1e24ca60449d04edec (cited by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
§ 2. [5 De ambtenaar bedoeld bij artikel 17ter kan, wanneer verzachtende omstandigheden aanwezig zijn, een
administratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in §
1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag.]5
In geval van beroep tegen de beslissing van de bevoegde ambtenaar kunnen de arbeidsgerechten, wanneer
verzachtende omstandigheden aanwezig zijn, het bedrag van een opgelegde administratieve geldboete onder het
in het artikel 17bis vermelde minimumbedrag verminderen, zonder dat de geldboete lager mag zijn dan 40 pct.
van het minimum van het in artikel 17bis bepaalde bedrag.
In dezelfde beslissing waarin hij een administratieve geldboete oplegt, kan de bevoegde ambtenaar geheel of
gedeeltelijk uitstel van de tenuitvoerlegging van de betaling van die geldboete toekennen.
Het uitstel is enkel mogelijk indien de bevoegde ambtenaar in de referteperiode geen andere administratieve
geldboete heeft opgelegd aan de betrokkene.
De referteperiode is de periode van [4 vijf jaar]4 voorafgaand aan de datum waarop de inbreuk gepleegd wordt
die achteraf aanleiding geeft tot de beslissing tot oplegging van een administratieve geldboete waarin de
bevoegde ambtenaar het uitstel toekent.
Het uitstel geldt voor een proefperiode van [4 vijf jaar]4. De proefperiode gaat in vanaf de datum van
kennisgeving van de beslissing tot oplegging van de administratieve geldboete.
Het uitstel wordt van rechtswege herroepen wanneer een nieuwe inbreuk wordt gepleegd binnen de
proefperiode en deze nieuwe inbreuk leidt tot een beslissing tot de oplegging van een nieuwe administratieve
geldboete.
Het uitstel wordt herroepen in dezelfde beslissing waarin een administratieve geldboete wordt opgelegd voor
```

### rsvz-index-royal-decree-2025-11-25 p-36536957895e4e7b599e5155 (context by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Tekst
```

### rsvz-index-royal-decree-2025-11-25 p-81cb17e8ca081ab0a73e28b2 (cited by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Artikel 1. Met het oog op de berekening van de bijdragen verschuldigd voor het jaar 2026:
1° wordt de breuk bedoeld in artikel 11, § 3, derde lid, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, vervangen bij de wet van 22 november 2013, vastgesteld op 676,50/630,85;
2° wordt de breuk bedoeld in artikel 14, § 1, van hetzelfde besluit, gewijzigd bij de wetten van 30 maart 1994, 21 december 2007, 22 november 2013 en 12 juli 2022, vastgesteld op 676,50/142,75.
```

### rsvz-index-royal-decree-2025-11-25 p-cb7f929800f8beb7018a62ca (cited by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Art. 2. Dit koninklijk besluit treedt in werking op 1 januari 2026.
```

### rsvz-index-royal-decree-2025-11-25 p-0efdaa1f225394d0a34901c7 (context by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Art. 3. De minister bevoegd voor Sociale Zaken en de minister bevoegd voor Zelfstandigen zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### royal-decree-38-1967 p-692043f80134e76e962c7885 (context by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2, lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
(8)<W 2018-12-02/10, art. 2, 079; Inwerkingtreding : 01-01-2019>
(9)<W 2018-12-19/04, art. 2, 080; Inwerkingtreding : 01-01-2019>
(10)<W 2022-12-26/01, art. 205, 095; Inwerkingtreding : 01-01-2023>
```

### royal-decree-38-1967 p-2568cc1f49a6be9966f4b97e (cited by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2, lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-62e29324-da47-4caf-824c-dee7f27924b9)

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

### royal-decree-38-1967 p-598ed73ca5f65638c93131da (cited by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2, lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-62e29324-da47-4caf-824c-dee7f27924b9)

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

### royal-decree-38-1967 p-0816f0ee3c579c91e09a22ad (context by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2, lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
§ 3. Overeenkomstig artikel 20, § 1, vierde lid, c) delen de sociale verzekeringsfondsen de gegevens inzake de
openstaande sociale schulden van hun aangeslotenen, hierbij een onderscheid makend tussen de hoofdsom en
de aanhorigheden, ten laatste binnen de vijf werkdagen volgend op elke wijziging, mee aan het Rijksinstituut voor
de sociale verzekeringen der zelfstandigen.
```

### royal-decree-38-1967 p-128cadafd96d426933a3f9ca (cited by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2, lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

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

### royal-decree-38-1967 p-a8382f1f93e77579d87b517e (context by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2, lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan [2 de in § 6
bedoelde verplichting]2, kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in
paragraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit
artikel.
```

### rsvz-withholding p-5f368046fac871b02eed15f9 (context by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2, lk-62e29324-da47-4caf-824c-dee7f27924b9)

```text
Webservice Inhoudingsplicht
Wil je de beslissingen over de inhoudingsplicht voor sociale schulden voor een reeks ondernemingen nagaan? Dan bestaat er een beveiligde webservice Billretainment. Met die webservice kan je ook de betalingen voorbereiden als er een inhouding op een factuur van toepassing is.
Meer informatie?
Mail dan naar mailbox-ecl-ori@rsvz-inasti.fgov.be.
```

### rsvz-withholding p-cad576cd9653848a9dc1675c (cited by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Zijn er sancties als je de inhoudingsplicht niet naleeft?
Het RSVZ staat in voor het toezicht op de naleving van deze nieuwe verplichting.
Bij niet-naleving van de inhoudingsplicht, kan een administratieve geldboete van een bedrag dat gelijk is aan 15% van het totaalbedrag van de factuur opgelegd worden aan de opdrachtgever, aannemer of onderaannemer die de inhouding niet heeft toegepast op de factuur, met een plafond van 10.578,23 euro voor 2026 (jaarlijks te indexeren).
Deze boete kan er voor zorgen dat je onderneming in het rood verschijnt op de website www.checkinhoudingsplicht.be.
```

### rsvz-withholding p-58f81968a90bdee165ffc20f (context by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Wat moet ik doen als mijn medecontractant al sociale schulden heeft bij de RSZ en/of fiscale schulden bij de FOD Financiën?
Een onderneming kan niet als schuldenaar van sociale schulden in het sociaal statuut van de zelfstandigen aangeduid worden, indien zij al gelijktijdig is aangeduid als schuldenaar van sociale schulden ten aanzien van de RSZ en/of de fondsen (PDOK/FBZB) en fiscale schulden bij de FOD Financiën.
Als er al een inhoudingsplicht verschuldigd is bij de RSZ en bij de FOD Financiën, dan zal de inhoudingsplicht in het sociaal statuut van de zelfstandigen niet toegepast worden. Je kan in dat geval het ingehouden bedrag van de factuur enkel overmaken aan de RSZ en aan de FOD Financiën.
Opgelet! Als je medecontractant niet langer in het rood verschijnt voor de inhoudingsplicht bij de RSZ en/of bij de FOD FIN, dan kan de inhoudingsplicht in het sociaal statuut van de zelfstandigen worden geactiveerd.
```

### dlpa-withholding-self-employed-2026-10-01 p-234261845802ecc2b5a7d0f5 (context by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
bedragen verschuldigd in de hoedanigheid van ‘hoofdelijke aansprakelijke’;
de jaarlijkse forfaitaire bijdrage (evenals de aanhorigheden die de vennootschap verschuldigd is).
Uitzonderingen op de inhoudingsplicht
De inhoudingsplicht voor sociale bijdrageschulden in het sociaal statuut van zelfstandigen is niet van toepassing in een aantal gevallen:
de opdrachtgever is een particulier;
de betalingstermijn voor de sociale bijdragen is nog niet verstreken;
er werd een afbetalingsplan afgesloten dat correct wordt nageleefd;
de betrokken bedragen worden betwist voor de rechtbank;
er zijn eveneens RSZ-schulden of fiscale schulden vastgesteld, in welk geval de hierboven vermelde percentages van toepassing zijn.
Bedrag van de inhouding
Als er wordt vastgesteld dat een (onder)aannemer een sociale bijdrageschuld heeft boven een bepaalde drempel (voor 2026 vastgesteld op 2.647,00 EUR), dan wordt 15% van het factuurbedrag, excl. btw, ingehouden en doorgestort aan het RSVZ.
Heeft de (onder)aannemer daarnaast ook schulden bij de RSZ of de fiscus, dan gelden afwijkende percentages. Onderstaand overzicht geeft de toepasselijke regels weer:
Opgelet: een onderneming zal niet als schuldenaar van sociale bijdrageschulden (RSVZ) in het sociaal statuut van zelfstandigen worden aangeduid als de onderneming al gelijktijdig werd aangeduid als schuldenaar van sociale schulden bij de RSZ én als schuldenaar van fiscale schulden bij de FOD Financiën.
De totale inhouding op de factuur (alle stelsels samen) kan aldus nooit meer bedragen dan 50% van het factuurbedrag (excl. BTW).
Controle van de inhoudingsplicht
Voorafgaand aan de betaling van een factuur, dient te worden nagegaan of er een inhouding op de factuur van de (onder)aannemer moet worden uitgevoerd.
Dat kan via de webapplicatie www.checkinhoudingsplicht.be door het ondernemingsnummer of de identificatiegegevens van de (buitenlandse) (onder)aannemer in te voeren.
De (onder)aannemer wordt vervolgens aangeduid met een groene dan wel een rode status.
Een groene status betekent dat er geen inhouding vereist is. Bij een rode status berekent de webapplicatie automatisch het toepasselijke percentage en worden het rekeningnummer en de mededeling voor de doorstorting meegedeeld.
Opgelet: het is steeds belangrijk eerst de inhouding door te storten en pas nadien het saldo van de factuur te betalen aan de (onder)aannemer. Wanneer geen inhouding vereist is, kan een controleattest worden gedownload en als bewijs worden bewaard, op voorwaarde dat de factuur wordt betaald vóór het verstrijken van de geldigheidsduur ervan.
```

### dlpa-withholding-self-employed-2026-10-01 p-7c1d5dff22339172a4742dfb (cited by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Sancties bij niet-naleving van de inhoudingsplicht
Wie de inhoudingsplicht niet naleeft, riskeert een administratieve geldboete gelijk aan 15% van het factuurbedrag, met een wettelijk plafond (voor 2026 vastgesteld op 10.578,23 EUR). Bij herhaalde niet-naleving wordt deze geldboete verdubbeld, ditmaal zonder wettelijk plafond. Behoort de opdrachtgever zelf tot de bouw- of schoonmaaksector en blijft de opgelegde boete onbetaald, dan kan hij op zijn beurt met een rode status op de webapplicatie worden geconfronteerd.
Daarnaast kan een opdrachtgever die de inhoudingsplicht niet toepast, mee verantwoordelijk worden gesteld voor de schulden van de betrokken (onder)aannemer.
Inwerkingtreding
De invoering van de nieuwe inhoudingsplicht voor sociale bijdrageschulden bij het RSVZ was oorspronkelijk gepland op 1 januari 2026, maar werd uitgesteld en zal uiteindelijk vanaf 1 oktober 2026 in werking treden: vanaf die datum wordt het systeem operationeel en verstuurt het RSVZ de eerste aanmaningsbrieven. De eerste effectieve inhoudingen op facturen kunnen worden toegepast vanaf 30 oktober 2026.
Professionele opdrachtgevers en aannemers doen er goed aan zich tijdig voor te bereiden op de nieuwe bepalingen, aangezien deze een aangepaste werkwijze en bijkomende controlemaatregelen zullen vereisen ten aanzien van hun (onder)aannemers.
Wil je weten welke concrete gevolgen dit heeft voor jouw onderneming? Neem contact op met ons team.
DELEN:
Contactpersonen
Matthias Dhaene
Marjoline Muylle
Schrijf u hier in op onze nieuwsbrief
```

### dlpa-withholding-self-employed-2026-10-01 p-abdb076a6b6c468fc4aefdd8 (context by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
Recent nieuws
```

### royal-decree-38-1967 p-2f2ee966dc507a7bc4fe10a6 (cited by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
de nieuwe inbreuk gepleegd gedurende de proefperiode.
De administratieve geldboete waarvan de betaling uitvoerbaar wordt door de herroeping van het uitstel, wordt
zonder beperking samengevoegd met deze die wordt opgelegd voor de nieuwe inbreuk.
In geval van beroep tegen de beslissing van de bevoegde ambtenaar hebben de arbeidsgerechten dezelfde
bevoegdheden als deze ambtenaar wat betreft het uitstel. Alle voornoemde nadere regels betreffende het uitstel
zijn van toepassing.
[5 § 2/1. Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging
van de administratieve geldboete bedoeld in § 1, kan een administratieve geldboete van 1.000 tot 4.000 euro
worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in § 1bis, kan een administratieve geldboete van het dubbele van het bedrag
bedoeld in § 1bis worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in de §§ 1ter en 1quater, kan een administratieve geldboete van 1000 tot 8000
euro worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het
bedrag bedoeld in artikel 15/1, § 6, worden opgelegd.]5
Pagina 18 van 38 Copyright Belgisch S taatsblad 09-06-2026
```

### royal-decree-38-1967 p-0f8b25bafad149baef83f111 (context by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2)

```text
§ 3. Voor de toepassing van § 1, 3°, bepaalt de Koning wat dient te worden verstaan onder " vaststelling van
een geval van fiscale fraude ".
```

### royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c (cited by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2, lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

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

### royal-decree-38-1967 p-d12402609870d65fa559f543 (cited by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2, lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (cited by lk-38572eb4-2b58-4da8-8bd2-0fd8012697a2, lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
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

### rsz-withholding-contractors-clients-notice p-1d100a31c61619d1b7775d90 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-62e29324-da47-4caf-824c-dee7f27924b9)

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

### rsz-withholding-contractors-clients-notice p-336c6516056c7f964822f266 (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-62e29324-da47-4caf-824c-dee7f27924b9)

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

### rsz-withholding-contractors-clients-notice p-40118ea9112b643eccb7f27c (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-62e29324-da47-4caf-824c-dee7f27924b9)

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

### royal-decree-38-1967 p-14a69a76698aa81f86c18665 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-62e29324-da47-4caf-824c-dee7f27924b9)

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

### royal-decree-2026-09-16 p-f52df19615d30c8ddf5c4a05 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
BELGISCH STAATSBLAD — 25.09.2026 — MONITEUR BELGE 51471
FEDERALE OVERHEIDSDIENST SERVICE PUBLIC FEDERAL
SOCIALE ZEKERHEID SECURITE SOCIALE
[2026/201998] [2026/201998]
16 SEPTEMBER 2026. — Koninklijk besluit tot wijziging van het 16 SEPTEMBRE 2026. — Arrêté royal modifiant l’arrêté royal du
koninklijk besluit van 11 februari 2014 tot uitvoering van de 11 février 2014 portant exécution des articles 31ter, § 1er, alinéa 2 et
artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde § 3, alinéa 1er, 31quinquies, alinéa 4, 31sexies, § 2, alinéas 3 et 4 et
lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de 31septies, alinéa 3 de la loi du 4 août 1996 relative au bien-être des
wet van 4 augustus 1996 betreffende het welzijn van de werkne- travailleurs lors de l’exécution de leur travail et de l’article 13 de la
mers bij de uitvoering van hun werk en van artikel 13 van de wet loi du 27 décembre 2012 établissant l’enregistrement électronique
van 27 december 2012 tot invoering van de elektronische registratie des présences sur les chantiers temporaires ou mobiles
van aanwezigheden op tijdelijke of mobiele bouwplaatsen
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 4 augustus 1996 betreffende het welzijn van de Vu la loi du 4 août 1996 relative au bien-être des travailleurs lors de
werknemers bij de uitvoering van hun werk, artikel 31ter, § 1, l’exécution de leur travail, l’article 31ter, § 1er, alinéa 2, inséré par la loi
tweede lid, ingevoegd bij de wet van 8 december 2013, en § 3, du 8 décembre 2013, et § 3, inséré par la loi du 8 décembre 2013 et
ingevoegd bij de wet van 8 december 2013 en gewijzigd bij de wet van modifié par la loi du 26 décembre 2022;
26 december 2022;
Gelet op het koninklijk besluit van 11 februari 2014 tot uitvoering van Vu l’arrêté royal du 11 février 2014 portant exécution des arti-
```

### royal-decree-2026-09-16 p-ed566d012352c4f1d697d32c (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, cles 31ter, § 1er, alinéa 2 et § 3, alinéa 1er, 31quinquies, alinéa 4, 31sexies,
vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de § 2, alinéas 3 et 4 et 31septies, alinéa 3 de la loi du 4 août 1996 relative
wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij au bien-être des travailleurs lors de l’exécution de leur travail et de
de uitvoering van hun werk en van artikel 13 van de wet van l’article 13 de la loi du 27 décembre 2012 établissant l’enregistrement
27 december 2012 tot invoering van de elektronische registratie van électronique des présences sur les chantiers temporaires ou mobiles;
aanwezigheden op tijdelijke of mobiele bouwplaatsen;
Gelet op het advies van de inspecteur van Financiën, gegeven op Vu l’avis de l’Inspecteur des Finances, donnés le 10 juillet 2025;
10 juli 2025;
Gelet op het advies nr. 2.465 van de Nationale Arbeidsraad, gegeven Vu l’avis du Conseil national du travail, no 2.465 donné le
op 21 oktober 2025; 21 octobre 2025;
Gelet op de akkoordbevinding van de Minister van Begroting, Vu l’accord du Ministre du Budget, donné le 12 février 2026;
d.d. 12 februari 2026;
Gelet op advies nr. 281 van de Hoge Raad voor Preventie en Vu l’avis no 281 du Conseil supérieur pour la prévention et la
Bescherming op het werk, gegeven op 2 juni 2026; protection au travail, donné le 2 juin 2026;
Gelet op het advies van de Gegevensbeschermingsautoriteit Vu l’avis de l’Autorité de protection des données no 142/2026, donné
nr. 142/2026, gegeven op 1 juli 2026; le 1er juillet 2026;
Gelet op de regelgevingsimpactanalyse uitgevoerd op 4 februari 2026 Vu l’analyse d’impact de la réglementation réalisée le 4 février 2026
overeenkomstig artikelen 6 en 7 van de wet van 15 december 2013 conformément aux articles 6 et 7 de la loi du 15 décembre 2013 portant
houdende diverse bepalingen inzake administratieve vereenvoudiging; des dispositions diverses concernant la simplification administrative;
Gelet op advies nr. 79.084/16 van de Raad van State, gegeven op Vu l’avis no 79.084/16 du Conseil d’État, donné le 15 avril 2026, en
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-b27de0daeb5fe0ee8a278c1e (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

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
Dossiernummer : 2026091601
Naar boven
Naar boven
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-0fe97914b0906c9da9b863e0 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Titel
2026201998
16 SEPTEMBER 2026. - Koninklijk besluit tot wijziging van het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen
Bron: Sociale Zekerheid
Publicatie: 25 september 2026
Nummer: 2026201998
bladzijde: 51471
Dossiernummer: 2026-09-16/01
Inwerkingtreding : 1 januari 2027
Deze tekst heeft de volgende teksten gewijzigd:
2014201196 2026003986
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-c1242918a01ddb28eb6199dd (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Inhoudstafel
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-d5b36c8d95586fed9cdd8a1f (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd, lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5° opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-58a882a36626cf89fd8e3060 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd, lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Art. 8. Treden in werking op 1 januari 2027:
1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;
2° dit besluit.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-98b23182f24e79625c7b15d8 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd, lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### royal-decree-2026-09-16 p-4617b88c54dead12f42851db (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5 Art. 7. Dans l’article 11 du même arrêté, le 5o est abrogé.
opgeheven.
```

### royal-decree-2026-09-16 p-234af3c95525b1b18e73b4d0 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 8. Treden in werking op 1 januari 2027: Art. 8. Entrent en vigueur le 1er janvier 2027 :
1o Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026; 1o le Chapitre 1er du Titre 6 de la loi-programme du 30 mai 2026;
o
2 dit besluit. 2o le présent arrêté.
```

### royal-decree-2026-09-16 p-6175793e8ece9fa4d3e1ed76 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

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

### checkinatwork-amendment-royal-decree-2026-09-16 p-e05b5ba62f63ddd734aa2c24 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Tekst
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-3f238f838f8bc4529a23abea (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Artikel 1. In artikel 1, eerste lid, van het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen, gewijzigd bij het koninklijk besluit van 22 november 2022, worden de woorden "de door de Gegevensbeschermingsautoriteit vastgestelde veiligheidsstandaarden" vervangen door de woorden "passende technische en organisatorische maatregelen overeenkomstig artikel 32 van de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG".
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-c603c4996ac6e7824e269587 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Art. 2. In artikel 4 van hetzelfde besluit, worden de woorden "tegelijk" en de woorden "wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996", opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-8277d5f64c7644bb84f890c4 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Art. 3. In artikel 7, 4°, van hetzelfde besluit wordt de laatste zin, die aanvangt met de woorden "Wanneer een registratie" en eindigt met de woorden "te worden meegedeeld.", opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-f546d0b63c25d6d5a5e07ee9 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6° vervangen als volgt:
"6° het tijdstip van de registratie: het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.".
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-4ee23068a98e01805696b683 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 5. In artikel 9 van hetzelfde besluit worden de woorden "hetzij onmiddellijk hetzij anticipatief" vervangen door het woord "onmiddellijk".
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-e13d5c7e2ad47ec29a7c9659 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 6. Artikel 10 van hetzelfde besluit wordt opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-ce19e5229ae3e1ee49ea98b4 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Handtekening
Gegeven te Brussel, 16 september 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
De Minister van Sociale Zaken,
F. VANDENBROUCKE
De Minister van Sociale Fraudebestrijding,
R. BEENDERS
```

### programme-act-2026 p-25f371e1113041ed758bc460 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 122. In het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht, wordt het artikel 6/5, ingevoegd bij het koninklijk besluit van 12 mei 2019, opgeheven.
```

### programme-act-2026 p-217a232c81a3b94c5be967dc (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 123. Dit hoofdstuk treedt in werking op 1 juli 2026.
Wat echter artikel 6/5 van het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van sociaal strafrecht betreft, blijft dit van toepassing op overtredingen die vóór die datum zijn begaan, zelfs als ze worden vastgesteld vanaf 1 juli 2026.
TITEL 6. - Strijd tegen sociale fraude
HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen
Afdeling 1. - Wijziging van hoofdstuk 5 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### programme-act-2026 p-6393a50b6bff817441c78085 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 124. In artikel 31ter, § 2, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
a) de bepaling onder 5° wordt vervangen als volgt:
"5° wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;";
b) de bepaling onder 6° wordt vervangen als volgt:
"6° het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;";
c) het lid wordt aangevuld met de bepaling onder 7°, luidende:
"7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.".
```

### programme-act-2026 p-53b2450c31c8663d5ce8efed (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 125. In artikel 31quater, § 2, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd door de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt vervangen als volgt:
"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.";
2° het tweede lid wordt opgeheven.
```

### programme-act-2026 p-641cebde95f9dd3aa4ddd8f1 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Art. 126. In artikel 31quinquies, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "onmiddellijk worden" ingevoegd tussen de woorden "geregistreerd en" en de woorden "doorgestuurd naar";
2° het derde lid wordt vervangen als volgt:
"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten.".
```

### programme-act-2026 p-28c919c227d4b4a905e3c395 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Art. 127. In artikel 31sexies van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd bij de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, worden de woorden "en dagelijks" opgeheven;
2° paragraaf 1 wordt aangevuld met de woorden "bij elke aankomst en vertrek";
3° paragraaf 2 wordt aangevuld met een lid, luidende als volgt:
"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.";
4° paragraaf 3 wordt opgeheven.
```

### programme-act-2026 p-6f45c7903d3e138bf58d2fab (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Art. 128. In artikel 31septies, eerste lid, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de woorden "een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet" vervangen door de woorden "een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité bedoeld in artikel 41 van voormelde wet".
```

### programme-act-2026 p-47597634d45b168bbc6e784a (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Art. 129. Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027.
Afdeling 2. - Wijziging van het Sociaal Strafwetboek
```

### programme-act-2026 p-b279b0d240c651b857093dd1 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Art. 130. In artikel 132/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 29 februari 2016, worden de woorden "en dagelijks registreert op de bouwplaats" vervangen door de woorden "op de bouwplaats registreert bij elke aankomst en elk vertrek".
```

### programme-act-2026 p-06a50aa47a73d628a4081a40 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 131. Deze afdeling treedt in werking op de door de Koning te bepalen datum, en uiterlijk op 1 januari 2027.
HOOFDSTUK 2. - Verlies van het voordeel van RSZ-bijdrageverminderingen
```

### programme-act-2026 p-9d8091907b19bcb1f392e609 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 132. In boek 1, titel 6, hoofdstuk 2, van het Sociaal Strafwetboek, wordt een artikel 107/1/1 ingevoegd, luidende:
"Art. 107/1/1. Verlies van het voordeel van bijdrageverminderingen
Voor de opzettelijk gepleegde inbreuken bedoeld in artikel 181 en 181/1 alsook voor de inbreuken bedoeld in de artikelen 232, 234 en 235, die opzettelijk werden begaan door de werkgever, zijn aangestelde of zijn lasthebber, kan de rechter beslissen om de werkgever bijkomend het voordeel te ontnemen van de toepassing van artikel 38, § 1, tweede en vierde lid, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers en van de bijdrageverminderingen bedoeld in afdeling 2 en in onderafdeling 4, 6, 9 en 16 van afdeling 3 van hoofdstuk 7 van titel IV van de programmawet (I) van 24 december 2002 voor de werknemers waarvoor en de kwartalen waarin voor deze werknemers de inbreuk werd vastgesteld.
In voorkomend geval wordt de Rijksdienst voor Sociale Zekerheid gelast om namens het openbaar ministerie het ontnomen voordeel te innen bij de veroordeelde werkgever overeenkomstig de bepalingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van de uitvoeringsbesluiten ervan.".
```

### rsz-checkinatwork-portal p-09f1c32cefff2cab45e67547 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-a0e51658-3309-4c6d-b596-b84d52da1b3d, lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### rsz-checkinatwork-portal p-acdc708404197f2bf4df9764 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-a0e51658-3309-4c6d-b596-b84d52da1b3d, lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### rsz-checkinatwork-portal p-28b27154dc40c3df74ea3f01 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-a0e51658-3309-4c6d-b596-b84d52da1b3d, lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd, lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Checkinatwork
```

### liantis-checkinatwork-postponement-2026-09-11 p-d7f9be2af68f26dd193d4337 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Meest gezocht
hervorming vennootschapsrecht
Klantenadviseur
mobiliteitsbudget
ondernemingsnummer aanvragen
zaak starten
My Liantis
Kruimelpad
/
Nieuws /
Uitstel uitbreiding verplichte aanwezigheidsregistratie bij werken in onroerende staat
```

### liantis-checkinatwork-postponement-2026-09-11 p-11c7b10b1ca25d1f0689c960 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Uitstel uitbreiding verplichte aanwezigheidsregistratie bij werken in onroerende staat
De uitbreiding van de verplichte aanwezigheidsregistratie (IN én OUT) bij werken in onroerende staat wordt uitgesteld. Eerder was voorzien dat de nieuwe regels vanaf 1 januari 2027 zouden gelden, maar intussen heeft de RSZ bevestigd dat de inwerkingtreding wordt verschoven naar 1 april 2027.
2 minuten leestijd 11 september 2026
```

### liantis-checkinatwork-postponement-2026-09-11 p-21f732a0a8e2cc773b8ef4da (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Wat verandert er ook alweer?
De Programmawet van 30 mei 2026 voert voor bouwwerkzaamheden in onroerende staat (met uitzondering van schoonmaakactiviteiten, want daar geldt dit al) een systeem van verplichte aanwezigheidsregistratie in bij aankomst én vertrek. De verplichting geldt op tijdelijke of mobiele bouwplaatsen waar de totale waarde van de werken minstens 500.000 euro exclusief btw bedraagt.
Daarbij zal het niet langer mogelijk zijn om personen vooraf te registreren. De registratie moet gebeuren op het moment dat de betrokkene de werf betreedt en opnieuw wanneer hij de werf verlaat. Het gaat dus om een verstrenging. De verplichting geldt niet alleen voor werknemers, maar ook voor zelfstandigen en onderaannemers.
```

### liantis-checkinatwork-postponement-2026-09-11 p-f6c14bf57f398e5839c4c493 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Waarom dit uitstel?
Volgens de RSZ is het uitstel bedoeld om voldoende tijd te bieden voor de verdere ontwikkeling en uitrol van de nodige toepassingen en om ondernemingen de kans te geven zich praktisch voor te bereiden op de nieuwe verplichtingen.
```

### liantis-checkinatwork-postponement-2026-09-11 p-7f9e5914699349f4138ce20a (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Wat betekent dit voor werkgevers?
Tot en met 31 maart 2027 blijft het huidige systeem van aanwezigheidsregistratie van toepassing. Werkgevers, aannemers en onderaannemers krijgen zo drie maanden extra om hun registratieprocessen, interne afspraken en eventuele technische oplossingen af te stemmen op de nieuwe IN- en OUT-registratieverplichting. Vanaf 1 april 2027 zullen de nieuwe regels effectief van kracht worden.
```

### liantis-checkinatwork-postponement-2026-09-11 p-b9e15aa6f19403b036ecdf39 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Vragen?
Heb je hier vragen over? Aarzel dan niet om ons te contacteren.
```

### news-construction-check-out-2026-02-14 p-86fb15875223b8fe6e2ff18a (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### hrpbw-advice-281-check-out-construction p-14d60db53a48869ba5d70323 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### hrpbw-advice-281-check-out-construction p-a88c1f49963a53d3602439b5 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Raad voor Preventie en Bescherming op het Werk van 2 juni 2026 (PPT/PBW – D299 – 943).
De Hoge Raad heeft nota genomen van de bekommernissen van de leden van het uitvoerend bureau en hun
bemerkingen en aanvullingen.
De Hoge Raad voor Preventie en Bescherming op het Werk heeft zijn advies geformuleerd tijdens de plenaire
vergadering van 2 juni 2026.
II. ADVIES VAN DE HOGE RAAD VAN 2 JUNI 2026
De Hoge Raad voor Preventie en Bescherming op het Werk brengt een unaniem positief advies uit over het
ontwerp van koninklijk besluit (OKB) tot wijziging van het koninklijk besluit tot uitvoering van de artikelen
31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies,
derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun
werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van
aanwezigheden op tijdelijke of mobiele bouwplaatsen.
Dit advies vormt een aanvulling op het eerdere advies nr. 2.465 van de Nationale Arbeidsraad (NAR). Beide
adviezen zijn complementair aan elkaar, waarbij er niet wordt geraakt aan de eerder ingenomen (unanieme en
verdeelde) standpunten.
De Hoge Raad kan zich aansluiten bij de doelstellingen van de nieuwe maatregel nl. het bestrijden van sociale
dumping en oneerlijke concurrentie, alsook het verhogen van de veiligheid op de werven en wenst bijkomend
een aantal opmerkingen te formuleren.
De Hoge Raad:
-3-
```

### hrpbw-advice-281-check-out-construction p-d84646e9001b33a9e79f8fb3 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
- herinnert eraan dat de werknemers moeten worden geïnformeerd betreffende het registratiesysteem zoals
bedoeld in artikel II.1-4, 9° van de codex over het welzijn op het werk;
- merkt op dat, ten gevolge van het afschaffen van de mogelijkheid voor werkgevers om op voorhand vanop
afstand de aanwezigheid van hun werknemers te registreren, het moeilijk is voor buitenlandse werkkrachten
om zich op de bouwplaats te registeren wanneer er geen registratieapparaat ter plaatse is. Het zou immers op
dit ogenblik technisch niet mogelijk zijn om de mobiele applicatie te gebruiken.
Hij wenst bijgevolg dat er specifieke aandacht wordt besteed aan personen voor wie de Checkin@Work- app
niet toegankelijk is en die, door het wegvallen van de mogelijkheid tot voorafgaande registratie, moeilijkheden
kunnen ondervinden om hun aanwezigheid (IN-OUT) op de bouwplaats in real time te registreren wanneer er
geen registratieapparaat ter plaatse beschikbaar is.
Hij stelt daarom voor om, in navolging van het door de NAR in zijn advies nr. 2465 geformuleerde punt 2.2.6
met betrekking tot de digitale inclusie, in overleg met de betrokken sectoren:
o oplossingen uit te werken om ervoor te zorgen dat die personen kunnen voldoen aan de verplichting om
hun aanwezigheid (IN-OUT) op bouwplaatsen te registreren;
o deze oplossingen op een precieze en formele wijze uit te werken en vast te leggen zodat elk risico op
juridische onduidelijkheid zoveel mogelijk uitgesloten wordt;
- wijst erop dat er ook voldoende aandacht moet worden geschonken aan de zeer kleine ondernemingen die
wellicht nog niet over alle elektronische mogelijkheden beschikken om aan de nieuwe registratie-eisen te
voldoen;
- uit zijn bekommernis over het feit dat niet elke betrokken werkgever op de hoogte zal zijn van de nieuwe
```

### hrpbw-advice-281-check-out-construction p-b3433341fcc687975bc0415e (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### hrpbw-advice-281-check-out-construction p-3b680f377d402f932ce39af3 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### hrpbw-advice-281-check-out-construction p-23fbd5817c4c90410a355e2d (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
regelgeving bij de inwerkingtreding ervan. De Hoge Raad verzoekt dan ook te voorzien in een voldoende ruime
overgangstermijn, zodat alle betrokken partijen tijdig kunnen worden geïnformeerd en de noodzakelijke
aanpassingen kunnen doorvoeren met het oog op de naleving van de nieuwe regelgeving door alle betrokken
personen;
- onderstreept dat de AVG moet worden gerespecteerd door alle betrokkenen.
III. BESLISSING
Overmaken van het advies aan de Minister van Consumentenbescherming, Sociale Fraude-bestrijding, Personen
met een handicap en Gelijke Kansen en de Minister van Werk.
```

### nar-advice-2465-attendance-registration p-b9aa19ddf939783e8d85abfa (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Artikel 4 van het koninklijk besluit van 11 februari 20141 bepaalt immers het volgende:
"De gegevensbank maakt tegelijk een onmiddellijke registratie mogelijk wanneer die
op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaats-
vindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4
augustus 1996.
De registratiegegevens moeten zijn overgezonden en het voorwerp hebben uitge-
maakt van een ontvangstbewijs naar het registratieapparaat, indien dit apparaat in
die mogelijkheid voorziet, op het ogenblik dat de betrokkene de arbeidsplaats be-
treedt."
De Raad stelt in dit verband vast dat artikel 1 van het ter advies voorgelegde ontwerp
van koninklijk besluit artikel 4 van het koninklijk besluit van 11 februari 2014 aanpast
door de mogelijkheid van een anticipatieve registratie van de aanwezigheid uit de
regelgeving te schrappen.
```

### nar-advice-2465-attendance-registration p-9a3725d80fd54c835bfa2c88 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Artikel 4 van het ontwerp van koninklijk besluit schrapt die mogelijkheid ook uit arti-
kel 9 van het koninklijk besluit van 11 februari 2014. Artikel 10 van het koninklijk be-
sluit van 11 februari 2014, dat betrekking heeft op het begrip "anticipatieve registra-
tie", wordt opgeheven door artikel 5 van het ontwerp van koninklijk besluit.
De Raad merkt ook op dat de inwerkingtreding van het ontwerp van koninklijk besluit
uiterlijk op 1 januari 2027 is vastgesteld.
2.1.3 Wijziging van het Sociaal Strafwetboek
De Raad stelt vast dat niet-naleving van de registratieplicht op tijdelijke of mobiele
bouwplaatsen kan worden bestraft met een sanctie zoals bedoeld in artikel 132/1 van
het Sociaal Strafwetboek.
1 Koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3,
eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de
wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie
van aanwezigheden op tijdelijke of mobiele bouwplaatsen.
Advies nr. 2.465 4
```

### nar-advice-2465-attendance-registration p-9f023fc84b0818ad77c1bd57 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Artikel 132/1 van het Sociaal Strafwetboek bepaalt het volgende: "Met een sanctie
van niveau 1 wordt bestraft elke persoon die zich, in strijd met artikel 31sexies, § 1,
van voormelde wet van 4 augustus 1996, aanbiedt op een tijdelijke of mobiele bouw-
plaats en zijn aanwezigheid niet onmiddellijk en dagelijks registreert op de bouw-
plaats."
In het kader van zijn werkzaamheden werd de Raad er door de vertegenwoordiger
van de beleidscel van de minister belast met Sociale Fraudebestrijding van in kennis
gesteld dat een sanctie van niveau 1 overeenkomt met een administratieve boete. In
de praktijk blijkt dat de administratieve boetes die voortvloeien uit de toepassing van
```

### nar-advice-2465-attendance-registration p-1f4a58d40d77313b6530b667 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### chamber-dossier-56k1378-programme-act-2026 p-14d7ef59d61e463a7ac28092 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Parlementair Document 56K1378
```

### chamber-dossier-56k1378-programme-act-2026 p-906b1be9578167fef9fab092 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Ontwerp van programmawet.
Volledige Fiche
AANGENOMEN KAMER
Indieningsdatum 23/02/2026
Artikel Grondwet 74 monocamerale procedure
Stemming Kamer 28/05/2026
Datum wet 30/05/2026
Staatsblad datum 01/06/2026
Staatsblad nr. 119
Hoofddocumenten 00/000-K1378/001-2025/2026-0
Document Kamer 56K1378001 9643 Kb
WETSONTWERP - KAMER
Zittingsperiode : 56 - Zitting : 2025/2026-0
Indieningsdatum 23/02/2026
Document type 02 WETSONTWERP
Datum ronddeling 23/02/2026
Verzendingsdatum 23/02/2026
Auteur(s) Gouvernement/Regering (AUTEUR)
Einddatum 28/05/2026
Status 16 AANGENOMEN
```

### chamber-dossier-56k1378-programme-act-2026 p-85f98caa57279dcd536f683d (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Subdocumenten
002 [207 Kb] 25/02/2026 AMENDEMENT
Datum ronddeling 02/03/2026
Auteur(s) Charlotte, Verkeyn N-VA (AUTEUR)
Beno�t, Piedboeuf MR (AUTEUR)
St�phane, Lasseaux Les Engag�s (AUTEUR)
Niels, Tas Vooruit (AUTEUR)
Steven, Mathe� cd&v (AUTEUR)
003 [91 Kb] 02/03/2026 AMENDEMENT
Datum ronddeling 03/03/2026
Auteur(s) Vincent, Van Quickenborne Anders. (AUTEUR)
004 [213 Kb] 02/03/2026 AMENDEMENT
Datum ronddeling 05/03/2026
Auteur(s) Dieter, Vanbesien Ecolo-Groen (AUTEUR)
Sarah, Schlitz Ecolo-Groen (AUTEUR)
Hugues, Bayet PS (AUTEUR)
Fr�d�ric, Daerden PS (AUTEUR)
Vincent, Van Quickenborne Anders. (AUTEUR)
Charlotte, Verkeyn N-VA (AUTEUR)
Beno�t, Piedboeuf MR (AUTEUR)
```

### beswic-check-out-at-work-2026-10-09 p-4e0469e6a7a23e68b9093a41 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Regelgeving
Parlementaire vragen
Home
Nieuws en evenementen
Current Page:Check Out at Work: uitvoeringsbesluit verschenen
Print
RSS
```

### beswic-check-out-at-work-2026-10-09 p-2930d3634d838e7ad836b8fe (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Check Out at Work: uitvoeringsbesluit verschenen
09.10.2026
Sinds 2014 geldt in België een systeem van elektronische aanwezigheidsregistratie op tijdelijke of mobiele bouwplaatsen, beter bekend als “Checkinatwork”. Dit systeem werd ingevoerd om sociale fraude en illegale tewerkstelling te bestrijden en om meer transparantie te creëren over wie zich op een bouwplaats bevindt.
De regelgeving wordt nu verder uitgebreid met een verplichte registratie bij het verlaten van de werf vanaf 1 april 2027: Check Out at Work.
```

### beswic-check-out-at-work-2026-10-09 p-2dba88609328825894a05e79 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Van Check In at Work naar Check Out at Work
De wettelijke basis van de verplichte aanwezigheidsregistratie werd gelegd door de wet van 8 december 2013, die de bepalingen inzake elektronische aanwezigheidsregistratie invoegde in de welzijnswet van 4 augustus 1996. De praktische modaliteiten werden vervolgens vastgelegd in het Koninklijk besluit van 11 februari 2014 tot uitvoering van de betrokken artikelen van de welzijnswet. Hierdoor werd de elektronische registratie verplicht voor personen die werkzaamheden uitvoeren op bepaalde tijdelijke of mobiele bouwplaatsen.
Van 1 april 2014 tot en met 29 februari 2016 was dit verplicht vanaf een totale werfwaarde van 800.000 euro. Vanaf 1 maart 2016 werd dit verlaagd naar 500.000 euro.
```

### beswic-check-out-at-work-2026-10-09 p-b278fda4a3de262f73aafe01 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Programmawet van 30 mei 2026 en uitvoeringsbesluit
Met de Programmawet van 30 mei 2026 heeft de federale wetgever het systeem grondig hervormd. Titel 6, hoofdstuk 1, artikelen 124 tot 131 van deze wet voeren een verplichte IN- én OUT-registratie in voor werken in onroerende staat. Hierdoor wordt niet alleen geregistreerd wanneer iemand een werf betreedt, maar ook wanneer die persoon de werf verlaat. Met deze artikelen worden de welzijnswet en het Sociaal Strafwetboek aangepast.
Daarnaast wijzigt de Programmawet een fundamenteel uitgangspunt van het bestaande systeem: de registratie moet voortaan in real time door de betrokken persoon zelf worden uitgevoerd op de arbeidsplaats. De mogelijkheid voor werkgevers om werknemers vooraf of op afstand te registreren (de zogenaamde anticipatieve registratie) wordt afgeschaft. Het is de verantwoordelijkheid van de (onder)aannemer om ervoor te zorgen dat de elektronische check-out in de praktijk mogelijk is.
De nieuwe wettelijke bepalingen werden verder uitgewerkt in het Koninklijk besluit van 16 september 2026. Dit besluit past het bestaande KB van 11 februari 2014 aan de nieuwe wettelijke context aan en legt de praktische regels vast voor de IN- en OUT-registratie. Het besluit zorgt er onder meer voor dat de terminologie van de regelgeving wordt afgestemd op de wijzigingen uit de Programmawet en operationaliseert de nieuwe verplichting tot registratie bij het verlaten van de bouwplaats.
De maatregel past binnen het bredere federale beleid inzake de bestrijding van sociale fraude en moet tegelijk bijdragen tot een betere kennis van wie zich op elk moment op een bouwplaats bevindt, wat ook vanuit het oogpunt van veiligheid en noodsituaties een belangrijke meerwaarde biedt.
```

### beswic-check-out-at-work-2026-10-09 p-04779ecbd71dc9f6868c6033 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Meer informatie
Meer uitleg over de applicatie is beschikbaar op de portaalsite van de Federale Overheidsdienst Sociale Zekerheid:
voor de burger:
Checkinatwork (werken in onroerende staat),
Check In and Out at Work (schoonmaak);
voor de werkgever:
checkinatwork,
Check In and Out at Work.
Het advies van de Nationale Arbeidsraad (NAR) hierover kwam aan bod in volgend artikel: Bouwsector: adviezen rond asbest (HRPBW) en de aanwezigheidsregistratie voor werken in onroerende staat (NAR).
Op 2 juni 2026 gaf de Hoge Raad voor Preventie en Bescherming op het Werk (HRPBW) volgend advies: Advies nr. 281 van 2 juni 2026 over het ontwerp van koninklijk besluit tot wijziging van het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen (PDF, 223 KB).
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-eac31bd69687c59e441c5132 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
RAAD VAN STATE CONSEIL D’ÉTAT
afdeling Wetgeving section de législation
advies 79.084/16 avis 79.084/16
van 15 april 2026 du 15 avril 2026
over sur
een ontwerp van koninklijk besluit ‘tot un projet d’arrêté ‘royal modifiant
wijziging van het koninklijk besluit van l’arrêté royal du 11 février 2014 portant
11 februari 2014 tot uitvoering van de exécution des articles 31ter, § 1er,
artikelen 31ter, § 1, tweede lid en § 3, alinéa 2 et § 3, alinéa 1er, 31quinquies,
eerste lid, 31quinquies, vierde lid, alinéa 4, 31sexies, § 2, alinéas 3 et 4 et
31sexies, § 2, derde en vierde lid en 31septies, alinéa 3 de la loi du
31septies, derde lid van de wet van 4 août 1996 relative au bien-être des
4 augustus1996 betreffende het welzijn travailleurs lors de l’exécution de leur
van de werknemers bij de uitvoering travail et de l’article 13 de la loi du
van hun werk en van artikel 13 van de 27 décembre 2012 établissant
wet van 27 december 2012 tot l’enregistrement électronique des
invoering van de elektronische présences sur les chantiers temporaires
‡LW-CBE[OEEAE-HJAIEUQ‡
registratie van aanwezigheden op ou mobiles’
tijdelijke of mobiele bouwplaatsen’
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-264ef9a640accfa1e686f2dc (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
2/6 advies Raad van State/avis du Conseil d’État 79.084/16
Op 19 maart 2026 is de Raad van State, afdeling Wetgeving, door de Minister van
Sociale Fraudebestrijding verzocht binnen een termijn van dertig dagen een advies te verstrekken
over een ontwerp van koninklijk besluit ‘tot wijziging van het koninklijk besluit van
11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies,
vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus1996
betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de
wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op
tijdelijke of mobiele bouwplaatsen’.
Het ontwerp is door de zestiende kamer onderzocht op 7 april 2026. De kamer was
samengesteld uit Pierre LEFRANC, kamervoorzitter, Koen MUYLLE en Toon MOONEN, staatsraden,
en Wim GEURTS, griffier.
Het verslag is uitgebracht door Laurens LAVRYSEN, adjunct-auditeur.
De overeenstemming tussen de Franse en de Nederlandse tekst van het advies is
nagezien onder toezicht van Toon MOONEN, staatsraad.
Het advies, waarvan de tekst hierna volgt, is gegeven op 15 april 2026.
*
Le 19 mars 2026, le Conseil d’État, section de législation, a été invité par le Ministre
de la Lutte contre la Fraude sociale, à communiquer un avis dans un délai de trente jours, sur un
projet d’arrêté royal ‘modifiant l’arrêté royal du 11 février 2014 portant exécution des
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-b58dcf3132c395b2bf5f883b (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
articles 31ter, § 1er, alinéa 2 et § 3, alinéa 1er, 31quinquies, alinéa 4, 31sexies, § 2, alinéas 3 et 4
et 31septies, alinéa 3 de la loi du 4 août 1996 relative au bien-être des travailleurs lors de
l’exécution de leur travail et de l’article 13 de la loi du 27 décembre 2012 établissant
l’enregistrement électronique des présences sur les chantiers temporaires ou mobiles’.
Le projet a été examiné par la seizième chambre le 7 avril 2026. La chambre était
composée de Pierre LEFRANC, président de chambre, Koen MUYLLE et Toon MOONEN, conseillers
d’État, et Wim GEURTS, greffier.
Le rapport a été présenté par Laurens LAVRYSEN, auditeur adjoint.
La concordance entre la version française et la version néerlandaise de l’avis a été
vérifiée sous le contrôle de Toon MOONEN, conseiller d’État.
L’avis, dont le texte suit, a été donné le 15 avril 2026.
‡LW-CBE[OEEAE-HJAIEUQ‡
*
79.084/16 advies Raad van State/avis du Conseil d’État 3/6
1. Met toepassing van artikel 84, § 3, eerste lid, van de wetten op de Raad van State,
gecoördineerd op 12 januari 1973, heeft de afdeling Wetgeving zich toegespitst op het onderzoek
van de bevoegdheid van de steller van de handeling, van de rechtsgrond, alsmede van de vraag of
aan de te vervullen vormvereisten is voldaan.
*
STREKKING EN RECHTSGROND VAN HET ONTWERP
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-7afb3b54ec56f29da1ac85f2 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
2. Het voor advies voorgelegde ontwerp van koninklijk besluit wijzigt het koninklijk
besluit van 11 februari 2014 ‘tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid,
31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van
4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-fce0ffc083ee50d5236494c6 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van
aanwezigheden op tijdelijke of mobiele bouwplaatsen’ teneinde de mogelijkheid van een
anticipatieve registratie uit te sluiten.1
3. Het ontwerp vindt rechtsgrond in het in de aanhef vermelde artikel 31ter, §§ 1,
tweede lid, en 3,2 van de wet van 4 augustus 1996. Deze bepalingen machtigen de Koning om de
voorwaarden en de nadere regels te bepalen waaraan een elektronisch
aanwezigheidsregistratiesysteem moet beantwoorden, evenals de gelijkwaardige waarborgen
waaraan een alternatieve automatische registratiewijze moet beantwoorden.
Zoals de gemachtigde bevestigde, moet geen beroep worden gedaan op de algemene
uitvoeringsbevoegdheid die de Koning ontleent aan artikel 108 van de Grondwet.
VORMVEREISTEN
4. De gemachtigde bevestigde dat de adviezen van de Hoge Raad voor Preventie en
Bescherming op het Werk en van de Gegevensbeschermingsautoriteit werden gevraagd, maar nog
niet ontvangen.
Indien de aan de Raad van State voorgelegde tekst ten gevolge van het inwinnen van
de voornoemde adviezen nog wijzigingen zou ondergaan,3 moeten de gewijzigde of toegevoegde
bepalingen, ter inachtneming van het voorschrift van artikel 3, § 1, eerste lid, van de wetten op de
Raad van State, aan de afdeling Wetgeving worden voorgelegd.
‡LW-CBE[OEEAE-HJAIEUQ‡
1
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-47238a5ef17df6a6de24514b (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Deze maatregel hangt samen met de wijzigingen die worden aangebracht in de wet van 4 augustus 1996 ‘betreffende
het welzijn van de werknemers bij de uitvoering van hun werk’ en in het Sociaal Strafwetboek bij de artikelen 120
tot 127 van het door de commissies van de Kamer van volksvertegenwoordigers aangenomen ontwerp van
programmawet (Parl.St. Kamer 2025-26, nr. 56-1378/28).
2
Vermits die paragraaf slechts één lid telt, is het niet zinvol om in de aanhef te verwijzen naar het eerste lid ervan.
3
Namelijk andere wijzigingen dan deze waarvan in dit advies melding wordt gemaakt of dan deze die ertoe strekken
tegemoet te komen aan hetgeen in dit advies wordt opgemerkt.
4/6 advies Raad van State/avis du Conseil d’État 79.084/16
ONDERZOEK VAN DE TEKST
Aanhef
5. De aanhef van het ontwerp dient in overeenstemming te worden gebracht met wat
hiervoor werd opgemerkt over de rechtsgrond ervan.
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-4507aefd9b2661495eef0229 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Artikel 7
6. Luidens artikel 7 van het ontwerp treedt het te nemen besluit in werking “op de door
de Koning te bepalen datum en uiterlijk op 1 januari 2027”. Het is echter niet zinvol voor de Koning
om zichzelf een machtiging te verlenen.
De gemachtigde bevestigde dat wordt beoogd om het te nemen besluit op dezelfde
datum in werking te laten treden als de bepalingen van hoofdstuk 1 van titel 6 van de voormelde,
nog aan te nemen programmawet. Indien het de bedoeling is om die wettelijke bepalingen in
werking te laten treden bij het thans te nemen besluit,4 moet dat zo worden bepaald in de tekst en
moet de datum van inwerkingtreding ervan daarop worden afgestemd. Indien dat niet de bedoeling
is, kan bepaald worden dat het te nemen besluit in werking treedt op de datum van inwerkingtreding
van de betrokken artikelen van de programmawet.
*
‡LW-CBE[OEEAE-HJAIEUQ‡
4
Daarvoor kan als rechtsgrond een beroep worden gedaan op de artikelen 125 en 127 van het ontwerp van
programmawet, volgens dewelke de afdelingen 1 en 2 van hoofdstuk 1 van titel 6 ervan in werking treden “op de door
de Koning te bepalen datum en uiterlijk op 1 januari 2027”.
79.084/16 advies Raad van State/avis du Conseil d’État 5/6
1. En application de l’article 84, § 3, alinéa 1er, des lois sur le Conseil d’État,
coordonnées le 12 janvier 1973, la section de législation a fait porter son examen essentiellement
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-91c7af8b7b9eb5b1af06f69c (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
sur la compétence de l’auteur de l’acte, le fondement juridique et l’accomplissement des formalités
prescrites.
*
PORTÉE ET FONDEMENT JURIDIQUE DU PROJET
2. Le projet d’arrêté royal soumis pour avis modifie l’arrêté royal du 11 février 2014
‘portant exécution des articles 31ter, § 1er, alinéa 2 et § 3, alinéa 1er, 31quinquies, alinéa 4, 31sexies,
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-8682cab9d0bf2bdcb82cb559 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
DOC 56 1378/024 DOC 56 1378/024
Belgische Kamer van Chambre des représentants
volksvertegenwoordigers de Belgique
20 maart 2026 20 mars 2026
ONTWERP VAN PROGRAMMAWET PROJET DE LOI-PROGRAMME
(art. 116 tot 129) (art. 116 à 129)
Verslag Rapport
namens de commissie fait au nom de la commission
voor Sociale Zaken, Werk en des Affaires sociales, de l’Emploi et
Pensioenen des Pensions
uitgebracht door par
mevrouw Ellen Samyn Mme Ellen Samyn
Inhoud Blz. Sommaire Pages
I. Inleidende uiteenzetting..................................................3 I. Exposé introductif............................................................3
II. Algemene bespreking......................................................4 II. Discussion générale........................................................4
A. Vragen van de leden...................................................4 A. Questions des membres.............................................4
B. Antwoorden van de minister.......................................5 B. Réponses du ministre.................................................5
C. Replieken van de leden..............................................6 C. Répliques des membres.............................................6
III. Stemmingen....................................................................6 III. Votes................................................................................6
Zie: Voir:
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-72772a730fffdeb02506a31c (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Doc 56 1378/ (2025/2026): Doc 56 1378/ (2025/2026):
001: Ontwerp van programmawet. 001: Projet de loi-programme.
002: Amendementen (Financiën). 002: Amendements (Finances).
003: Amendement (Sociale Zaken). 003: Amendement (Affaires sociales).
004: Amendementen (Financiën). 004: Amendements (Finances).
005 en 006: Bijlagen. 005 et 006: Annexes.
007 en 008: Amendementen. 007 et 008: Amendements.
009: Verslag van de eerste lezing (Pensioenen). 009: Rapport de la première lecture (Pensions).
010: Artikelen aangenomen in eerste lezing (Pensioenen). 010: Articles adoptés en première lecture (Pensions).
011: Verslag van de eerste lezing (Financiën). 011: Rapport de la première lecture (Finances).
012: Artikelen aangenomen in eerste lezing (Financiën). 012: Articles adoptés en première lecture (Finances).
013: Verslag (Economie). 013: Rapport (Économie).
014: Verslag van de eerste lezing (Werk). 014: Rapport de la première lecture (Emploi).
015: Artikelen aangenomen in eerste lezing (Sociale Zaken). 015: Articles adoptés en première lecture (Affaires sociales).
016: Verslag (Energie). 016: Rapport (Énergie).
017 tot 019: Amendementen. 017 à 019: Amendements.
020: Verslag (Mobiliteit). 020: Rapport (Mobilité).
021: Verslag (Gezondheid). 021: Rapport (Santé publique).
022: Verslag (Sociale Zaken). 022: Rapport (Affaires sociales).
023: Verslag (Zelfstandigen). 023: Rapport (Indépendants).
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-382351b3d3131cc0fede9024 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-b4bdfe12e05e792dfd89132c (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-7fc486dba6e7deb19aa02d81 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-8022941ba2ffba6aede46692 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
gen in geval van fraude. De minister herinnert eraan cotisations sociales en cas de fraude sociale. Le ministre
dat de huidige wetgeving in bepaalde gevallen toelaat rappelle que la législation actuelle permet dans certains
dat een werkgever die schuldig wordt bevonden aan cas à un employeur reconnu coupable de fraude sociale
sociale fraude, bij een regularisatie toch nog bepaalde de bénéficier malgré tout de certaines réductions de
bijdrageverminderingen kan genieten. Volgens hem cotisations lors d’une régularisation. Selon lui, cette
is deze situatie moeilijk te verantwoorden en creëert situation est difficilement justifiable et elle crée une
zij een ongelijke behandeling tussen werkgevers. De inégalité de traitement entre les employeurs. C’est
nieuwe regeling zal daarom de rechter de mogelijk- pourquoi, la nouvelle réglementation permettra au juge
heid bieden om, naast de bestaande sancties, ook het de prononcer, en plus des sanctions existantes, la perte
verlies van de betrokken bijdrageverminderingen uit te des réductions de cotisations concernées. Dans ce cas,
spreken. In dat geval zal de RSZ deze verminderingen l’ONSS ne pourra plus appliquer ces réductions lors du
niet langer kunnen toepassen bij de herberekening van recalcul des cotisations dues.
de verschuldigde bijdragen.
Het derde luik heeft betrekking op de versterking van Le troisième volet concerne le renforcement de la lutte
de strijd tegen sociale dumping in de transportsector. contre le dumping social dans le secteur des transports.
De bevoegde sociaalinspecteurs zullen de hoedanigheid Les inspecteurs sociaux compétents obtiendront la qualité
van officier van gerechtelijke politie krijgen, waardoor zij d’officier de police judiciaire, grâce à laquelle ils pourront
onder meer onmiddellijk geldboeten zullen kunnen innen notamment percevoir ou consigner immédiatement des
of consigneren in geval van een inbreuk. De minister amendes en cas d’infraction. Le ministre souligne que
onderstreept dat sommige buitenlandse ondernemingen certaines entreprises étrangères échappent aujourd’hui à
```

### rsz-first-recruitment-reduction p-5a850e48d5dcf47b7a707de7 (cited by lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba)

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

### rsz-first-recruitment-reduction p-c296d8562e725d52906fce08 (cited by lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba)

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

### rsz-first-recruitment-reduction p-f3f853a046224e55715f4d22 (cited by lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba)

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

### rsz-first-recruitment-reduction p-42094ae3fe9bbe765188d735 (cited by lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba)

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

### rsz-first-recruitment-reduction p-c8581a6b2f190570fb5abe80 (context by lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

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

### rsz-first-recruitment-reduction p-7db3218b2ecef5924e28cb03 (cited by lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba)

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

### programme-act-i-2002-12-24 p-25dbef82668e7852605714f1 (context by lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba)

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

### social-documents-royal-decree-1980 p-388e6db5c1e7c363f5c8f432 (context by lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3)

```text
Art. 2.Voor de toepassing van dit besluit wordt verstaan onder:
1° het bijhouden: het inschrijven van de vermeldingen in de sociale documenten en het opbergen ervan buiten de periode van het bewaren bedoeld in 2°; de betekenis van eventueel gebruikte afkortingen en codes wordt op het document aangegeven.
2° het bewaren: het opbergen van de sociale documenten tijdens de periode die een aanvang neemt:
a. wat (het algemeen personeelsregister en het speciaal personeelsregister) betreft: vanaf de datum van de inschrijving van de laatste verplichte vermelding; <KB 2003-02-25/31, art. 2, 009; Inwerkingtreding : 01-01-2003>
b. wat de individuele rekening betreft: vanaf het verstrijken van de periode van het bijhouden van dit document;
(c) wat de overeenkomst voor tewerkstelling van studenten betreft : vanaf de dag die volgt op die van het einde van de uitvoering van de overeenkomst;) <KB 1991-06-24/30, art. 2, 003; Inwerkingtreding : 1991-06-29>
[1 d) voor de overeenkomst over de mobiliteitsvergoeding : vanaf de dag die volgt op die van het einde van de uitvoering van de overeenkomst over de mobiliteitsvergoeding;]1
[1 e) voor de overeenkomst over het mobiliteitsbudget: vanaf de dag die volgt op die van het einde van de uitvoering van de overeenkomst over het mobiliteitsbudget.]1
----------
(1)<KB 2019-07-17/01, art. 2, 011; Inwerkingtreding : 08-08-2019>
```

### social-documents-royal-decree-1980 p-340cfeac7f1cf70fba35bcbd (cited by lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3)

```text
Art. 3. <KB 2003-02-25/31, art. 3, 009; Inwerkingtreding : 01-01-2003> § 1. De werkgever die de verplichting heeft om een onmiddellijke aangifte van tewerkstelling te verrichten krachtens het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, moet enkel een speciaal personeelsregister bijhouden in de gevallen bepaald in onderafdeling 2 van hoofdstuk II.
§ 2. De werkgever die geen onmiddellijke aangifte van tewerkstelling moet verrichten krachtens voornoemd koninklijk besluit van 5 november 2002 moet, voor alle werknemers die uitgesloten worden uit het toepassingsgebied van hetzelfde besluit, één enkel algemeen personeelsregister bedoeld in onderafdeling 1 van hoofdstuk II en eveneens een speciaal personeelsregister bijhouden in de gevallen bepaald in onderafdeling 2 van hoofdstuk II.
§ 3. De werkgever moet per jaar voor iedere werknemer een individuele rekening bijhouden.
```

### social-documents-royal-decree-1980 p-8631a1a65a67b0d5fd88dff9 (cited by lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3)

```text
Art. 3bis. <Ingevoegd bij KB 2001-10-01/32, art. 1; Inwerkingtreding : 01-10-2001> De werkgever bedoeld in artikel 1, § 1, van het koninklijk besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt vrijgesteld van de verplichting het personeelsregister bij te houden, op voorwaarde dat hij de gegevens bedoeld in artikel 2, §§ 1, 1bis en 1ter, van dat besluit heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de nadere regelen bepaald in datzelfde besluit.
De werkgever bedoeld in artikel 1 van het koninklijk besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt vrijgesteld van de verplichting het personeelsregister bij te houden, op voorwaarde dat hij de gegevens bedoeld in artikel 2, § 1, van dat besluit heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de nadere regelen bepaald in datzelfde besluit.
HOOFDSTUK II. - HET BIJHOUDEN VAN DE SOCIALE DOCUMENTEN.
Afdeling 1. <KB 2003-02-25/31, art. 4, 009; Inwerkingtreding : 01-01-2003> - Het algemeen personeelsregister en het speciaal personeelsregister.
Onderafdeling 1. <Ingevoegd bij KB 2003-02-25/31, art. 5; Inwerkingtreding : 01-01-2003> - Het algemeen personeelsregister.
```

### social-documents-royal-decree-1980 p-71e7d33f2123164fba734355 (context by lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3)

```text
Art. 4. <KB 2003-02-25/31, art. 5, 009; Inwerkingtreding : 01-01-2003> § 1. Iedere werknemer bedoeld in artikel 3, § 2, krijgt in het algemeen personeelsregister een nummer toegewezen volgens een doorlopende nummering, en de chronologische orde van zijn tewerkstelling.
§ 2. Het algemeen personeelsregister is samengesteld uit ingebonden bladen; de bladzijden zijn doorlopend genummerd.
Het mag uit één blad bestaan, indien de werkgever minder dan vijf werknemers in dienst heeft.
Het mag uit meerdere delen bestaan, indien de vermeldingen wegens plaatsgebrek niet meer in het vorige deel kunnen ingeschreven worden. De nummering toegewezen aan de werknemers en de nummering van de bladzijden lopen door van het ene deel naar het volgende.
§ 3. Het algemeen personeelsregister mag door een nieuw register vervangen worden, op voorwaarde dat de vermeldingen betreffende de werknemers die op dat ogenblik nog in dienst zijn in het nieuw register overgeschreven worden. Voor ieder van deze werknemers wordt het nummer dat hun toegewezen is, in het nieuw register gevolgd door het nummer dat zij in het vervangen register hadden.
```

### social-documents-royal-decree-5-1978 p-1701321579b8bfee4dbd8c17 (context by lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3)

```text
Art. 3. Dit besluit is niet van toepassing op de aan een statuut onderworpen werknemers die zijn tewerkgesteld door het Rijk, de provincies, de agglomeraties, de federaties van gemeenten en de gemeenten.
De Koning kan, na advies van de Nationale Arbeidsraad, hetzij eenvoudigweg, hetzij met inachtneming van bepaalde regels, sommige categorieën van personen waarvoor dit besluit geldt aan de toepassing van het geheel of een gedeelte ervan onttrekken.
Hoofdstuk II- Sociale documenten.
```

### social-documents-royal-decree-5-1978 p-b766be45c2b4e56bcf23d7ee (cited by lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3)

```text
Art. 4. § 1. De sociale documenten waarvan het bijhouden door dit besluit is opgelegd, zijn de volgende:
1. (het algemeen personeelsregister en het speciaal personeelsregister;) <W 2003-01-24/33, art. 2, 011; Inwerkingtreding : 01-01-2003>soneelsregister;
2. de individuele rekening (, hetzij in papieren vorm, hetzij in elektronische vorm " ingevoegd na " rekening). <W 2007-06-03/81, art. 23, 014; Inwerkingtreding : 02-08-2007>
(§ 1bis. De Koning kan de werkgevers, die de gegevens zoals door Hem bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, moeten mededelen aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, vrijstellen van de verplichting om een algemeen personeelsregister bij te houden voor de werknemers wier gegevens medegedeeld worden.) <W 2003-01-24/33, art. 2, 011; Inwerkingtreding : 01-01-2003>
(§ 2. Wordt bovendien beschouwd als sociaal document waarvan het bijhouden voorgeschreven is door dit besluit, het aanwezigheidsregister dat moet worden bijgehouden in de bedrijfstakken of de categorieën van ondernemingen bepaald door de Koning bij een in Ministerraad overlegd besluit.
De Koning bepaalt eveneens bij een in Ministerraad overlegd besluit welke personen ertoe gehouden zijn een aanwezigheidsregister bij te houden, alsmede de werknemers die erin vermeld zullen moeten worden.) <W 1999-03-26/30, art. 79, 008; Inwerkingtreding : 01-01-1999>
§ 3. (Wordt eveneens beschouwd als sociaal document waarvan het bijhouden voorgeschreven is door dit besluit, het register voor werktijdregeling dat moet worden bijgehouden in de bedrijfstakken of de categorieën van ondernemingen bepaald door de Koning bij een besluit vastgesteld na overleg in de Ministerraad.
De Koning bepaalt eveneens bij een besluit vastgesteld na overleg in de Ministerraad welke personen ertoe gehouden zijn een register voor werktijdregeling bij te houden, alsmede de werknemers die erin vermeld zullen moeten worden.) <Hersteld bij W 2007-03-01/37, art. 77, 013; Inwerkingtreding : 24-03-2007>
(§ 4. De Koning bepaalt de sociale documenten die moeten worden bijgehouden in het kader van de tewerkstelling van werknemers die verbonden zijn door een PWA-arbeidsovereenkomst alsook de persoon die deze documenten zal moeten bijhouden.) <W 1999-04-07/32, art. 26, 009; Inwerkingtreding : 01-01-2000>
```

### social-documents-royal-decree-5-1978 p-cb6a4bd79e910ba3b9198a62 (context by lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3)

```text
Art. 5. De Koning bepaalt de inhoud van de sociale documenten, hun vorm, het tijdstip waarop zij moeten worden opgemaakt en aangevuld, het tijdperk gedurende hetwelk zij dienen te worden bewaard, de plaats waar zij moeten worden opgeborgen en bewaard en elke andere modaliteit voor het bijhouden van deze documenten.
Hij bepaalt ook de documenten waarvan een afschrift aan de werknemers dient te worden bezorgd, de gezette tijden waarop en de termijnen waarbinnen dat afschrift moet worden bezorgd.
```

### dimona-royal-decree-2002 p-c9add839c3a5e69398edb453 (context by lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3)

```text
Art. 12ter. <Ingevoegd bij W 2002-12-24/31, art. 206; Inwerkingtreding : 01-01-2003> De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het toepassingsgebied wijzigen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de in de artikelen 4 tot en met 9 bedoelde gegevens wijzigen en bepalen dat bijkomende gegevens in de aangifte moeten worden opgenomen.
```

### dimona-royal-decree-2002 p-383c723c1867d3d705485d7c (cited by lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3)

```text
Art. 12quater. <Ingevoegd bij W 2002-12-24/31, art. 207; Inwerkingtreding : 01-01-2003> Het koninklijk besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
Het koninklijk besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
```

### dimona-royal-decree-2002 p-600810abf268859626c60a7f (context by lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3)

```text
Art. 13. Dit besluit treedt in werking op 1 januari 2003, met uitzondering van artikel 3, � 1, 3� en 4�, welke bepalingen in werking treden op 1 januari 2003 en ophouden uitwerking te hebben op (1 januari 2005). <W 2004-06-23/47, art. 2, 004 ; Inwerkingtreding : 01-01-2004>
```

### social-documents-royal-decree-1980 p-2daae62c908d993830b406c7 (context by lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3)

```text
Art. 10bis. (Opgeheven) <KB 2003-02-25/31, art. 5, 009; Inwerkingtreding : 01-01-2003>
Onderafdeling 2. <Ingevoegd bij KB 2003-02-25/31, art. 5; Inwerkingtreding : 01-01-2003> - Het speciaal personeelsregister.
```

### social-documents-royal-decree-1980 p-8ec18c7969b3c96608f8d7e6 (cited by lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3)

```text
Art. 11. <KB 2003-02-25/31, art. 5, 009; Inwerkingtreding : 01-01-2003> § 1. De werkgever bedoeld in artikel 3, § 1, die de werknemers op meerdere plaatsen tewerkstelt houdt een speciaal personeelsregister bij.
De werkgever bedoeld in artikel 3, § 2, die de werknemers op meerdere plaatsen tewerkstelt houdt een speciaal personeelsregister bij.
Worden vrijgesteld van de verplichting een speciaal personeelsregister bij te houden :
1° de werkgever die zijn werknemers gewoonlijk minder dan vijf achtereenvolgende arbeidsdagen op éénzelfde plaats tewerkstelt;
2° de werkgever die zijn werknemers tewerkstelt aan werken opgesomd in artikel 1 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken;
3° de werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid, voor zijn uitzendkrachten.
§ 2. De werkgever schrijft in het speciaal personeelsregister volgende vermeldingen in :
1° voor de werkgever en vóór elke andere vermelding:
a) het nummer waaronder de werkgever is ingeschreven bij de instelling, die belast is met de inning van de sociale zekerheidsbijdragen. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn identificatienummer van de sociale zekerheid, bedoeld in artikel 1, 4°, van het voormeld koninklijk besluit van 18 december 1996, of, bij het ontbreken daarvan, zijn naam, voornaam en hoofdverblijfplaats. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere identificatiewijzen die worden bepaald door de instelling;
b) de plaats van het werk;
2° voor iedere werknemer:
a) het identificatienummer van de sociale zekerheid van de werknemer, bedoeld in artikel 1, 4° van het voormeld koninklijk besluit van 18 december 1996, uiterlijk op het tijdstip van de tewerkstelling van de werknemer; zo dit nummer niet voorhanden is, de gegevens opgesomd in artikel 5, 2°, b en c ;
b) de aanvangsdatum van de tewerkstelling, uiterlijk op het tijdstip van de tewerkstelling van de werknemer;
c) de datum van de beëindiging van de overeenkomst, binnen zeven kalenderdagen na de dag van de beëindiging van de overeenkomst.
Het speciaal personeelsregister moet bijgehouden worden op een papieren of elektronische drager voorzover de ambtenaren en beambten belast met het toezicht op de uitvoering van dit besluit op elk ogenblik er inzage kunnen van nemen op de plaats van het werk.
```

### social-documents-royal-decree-1980 p-768a1d2a66f7d93d15ba96b3 (context by lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3)

```text
Art. 12. (Opgeheven) <KB 2003-02-25/31, art. 6, 009; Inwerkingtreding : 01-01-2003>
AFDELING 2. - INDIVIDUELE REKENING.
```

### siod-checklist-2026 p-3ff5c5779f38de0f53e400f1 (context by lk-58cb3cba-d2cc-4f21-acfc-f60f90f88e88)

```text
thuisland indien het geen Belgische werknemer betreft)
 Wat is zijn statuut?
 Indien werknemer: wat is de aanvangsdatum van de tewerkstelling bij de huidige werkgever
(contract)?
 Vanaf wanneer is hij op deze werf werkzaam?
 Heeft hij al gewerkt in zijn thuisland voor de huidige werkgever (indien het geen Belgische
werknemer betreft)?
 Indien zelfstandige: sedert wanneer is hij aangesloten bij een kas voor zelfstandigen, het
aansluitingsnummer?
Over zijn statuut als sociaal verzekerde (werkloos, arbeidsongeschikt, leefloon, pensioen …)
 Geniet de aangetroffen persoon uitkeringen? Van welke instantie? Kan hij de noodzakelijke
documenten hieromtrent voorleggen (bv. werkloosheidsdocumenten)?
Over zijn loon-en arbeidsduur gegevens
 Wie betaalt het loon?
 Hoe wordt het loon betaald?
 Moet de person nog achterstallig loon ontvangen?
 Waar worden sociale lasten en belastingen betaald?
 Indien het geen Belgische werknemer betreft, worden vergoedingen betaald voor:
o voeding, zo ja: hoeveel bedragen ze en door wie betaald?
o logies, zo ja: hoeveel bedragen ze en door wie betaald?
```

### siod-checklist-2026 p-c35b841b521993d0bb71ad19 (cited by lk-58cb3cba-d2cc-4f21-acfc-f60f90f88e88)

```text
o verplaatsingskosten, zo ja: hoeveel bedragen ze en door wie betaald?
o andere (diety, diurna,…), zo ja: hoeveel bedragen ze en door wie betaald?
Documenten (onmiddellijk voor te leggen)
1. Identiteitsdocumenten
2. Arbeidskaarten en verblijfsvergunningen (voor niet EU-onderdanen)
3. Deeltijdse werknemers: Arbeidsovereenkomst met werkroosters en afwijkingsdocumenten
4. Werklozen: controlekaarten die kunnen worden aangevraagd (behalve wanneer werknemers
gebruik maken van een elektronische controlekaart):
1. C3A (blauwe kaart of elektronisch): volledig werkloze
2. EC3.2A (elektronische kaart): tijdelijke werkloze
3. C3-Deeltijds (wit blad): deeltijdse werknemer met een inkomensgarantie-uitkering
4. C3C (gele kaart): werkloze die geniet van een vrijstelling
Belangrijk: de prestaties moeten voorafgaandelijk aangeduid worden op de
controlekaart.
5. Arbeidsongeschikte werknemers– Rijksinstituut voor ziekte en invaliditeitsverzekering (RIZIV)
Indien een arbeidsongeschikte werknemer aan het werk wordt aangetroffen zal gevraagd
worden naar zijn/haar: “Toestemming deeltijdse werkhervatting (TDWH)” afgeleverd door
de adviserend geneesheer.
6. Uitzendkrachten:
Aan een uitzendkracht kan de inspecteur vragen zijn/haar elektronische
```

### siod-checklist-2026 p-030838670f60b112233c3da5 (cited by lk-58cb3cba-d2cc-4f21-acfc-f60f90f88e88)

```text
arbeidsovereenkomst met het uitzendbureau te tonen, via smartphone, laptop of tablet.
7. A1-Attest (“Verklaring betreffende de socialezekerheidswetgeving die op de houder van
toepassing is”) (kan eventueel achteraf worden voorgelegd);
8. LIMOSA
9. Het verslag van de periodieke keuring door een EDTC van de torenkraan, de
snelmontagekraan, de autolaadkraan, de hoogwerker, de vorkheftruck met heffunctie, de
hijs- en hefhulpstukken, enz.
Lijst met de belangrijkste inbreuken die de RVA tijdens controleacties kan vaststellen.
Deze lijst is echter niet exhaustief.
 Inbreuken werkloosheid begaan door werknemers:
o Niet in het bezit zijn van de controlekaart werkloosheid
o Niet aanduiden van de arbeidsprestaties op de controlekaart van de werkloosheid
o Niet onmiddellijk voorleggen van de controlekaart werkloosheid wanneer de sociaal
inspecteur erom verzoekt.
o Niet aangeven van een nevenactiviteit door een volledig werkloze
 Inbreuken begaan door werkgevers :
o De werkgever doet een maandelijkse mededeling van de eerste effectieve dag
tijdelijke werkloosheid wegens economische redenen voor een werknemer, maar laat
deze toch werken. Op het einde van de maand bevestigt de werkgever de dagen
waarop de werknemer gewerkt heeft valselijk als dagen tijdelijke werkloosheid.
```

### siod-checklist-2026 p-42a4c22da02b9d712d7d5688 (context by lk-58cb3cba-d2cc-4f21-acfc-f60f90f88e88)

```text
o Misbruik of oneigenlijk gebruik van tijdelijke werkloosheid.
Wat met “toegestane afwezigheid”?
Bij eventuele controle door inspectiediensten zal u mogelijks om een verantwoording worden
gevraagd indien u met regelmaat toegestane afwezigheid in de sociale documenten boekt. De
inspectie aanvaardt “toegestane afwezigheid” enkel onder volgende voorwaarden:
 Het moet kunnen blijken dat ze op verzoek van de werknemer werd aangevraagd.
 Het akkoord der partijen zal voor elke dergelijke afwezigheidsdag moeten blijken uit een
geschrift met opgave van de reden.
 Op deze dagen moesten er normale arbeidsprestaties overeengekomen zijn.
 Indien het om een deeltijdse werknemer gaat moet de werkgever het “afwijkingsdocument”
(artikel 160 Programmawet) effectief gebruiken, voor het niet presteren van deze uren.
 Bovendien moet de afwijking “telkens” door de werknemer ondertekend te worden
```

### royal-decree-2007-12-27-gazette p-6d44341ae971e779efdf791b (context by lk-5ee4c2a3-c56e-4236-9e6c-8f4f43ec013a)

```text
Art. 8. La présente convention est conclue pour une durée détermi- Art. 8. Deze overeenkomst is gesloten voor een bepaalde tijd. Zij
née. Elle produit ses effets le 1er janvier 2007 et cessera d’être en vigueur heeft uitwerking met ingang van 1 januari 2007 en treedt buiten
le 31 décembre 2008. werking op 31 december 2008.
Vu pour être annexé à l’arrêté royal du 20 décembre 2007. Gezien om te worden gevoegd bij het koninklijk besluit van 20
december 2007.
Le Ministre de l’Emploi, De Minister van Werkgelegenheid,
J. PIETTE J. PIETTE
ANNEXE BIJLAGE
MODELE MODEL
Mise en œuvre de l’article 4 de la convention collective de travail n° 93 Uitvoering van artikel 4 van de collectieve arbeidsovereenkomst nr. 93
du 20 décembre 2007 instaurant et déterminant la procédure de mise van 20 december 2007 tot instelling en vaststelling van de procedure
en œuvre et les conditions d’octroi d’un régime d’indemnisation van tenuitvoerlegging en van de voorwaarden voor de toekenning
complémentaire au bénéfice de certains travailleurs âges licenciés, van een regeling van aanvullende vergoeding voor sommige oudere
occupés dans une branche d’activité qui ne relève pas d’une werknemers die worden ontslagen en die tewerkgesteld zijn in een
commission paritaire instituée ou lorsque la commission paritaire bedrijfstak die niet onder een opgericht paritair comite ressorteert of
instituée ne fonctionne pas wanneer het opgericht paritair comite niet werkt
ACTE D’ADHESION TOETREDINGSAKTE
A renvoyer au Greffe de la Direction générale Relations collectives de Terug te sturen aan de Griffie van de Algemene Directie Collectieve
travail du Service public fédéral Emploi, Travail et Concertation sociale. Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegen-
heid, Arbeid en Sociaal Overleg.
```

### royal-decree-2007-12-27-gazette p-71c0c934e4113550e7117225 (cited by lk-5ee4c2a3-c56e-4236-9e6c-8f4f43ec013a)

```text
Identification de l’entreprise : Identificatie van de onderneming :
Adresse : Adres :
Numéro d’immatriculation à l’O.N.S.S. : RSZ-inschrijvingsnummer :
Numéro de commission paritaire : Nummer paritair comité :
Je soussigné(e), ..................................................................... représentant Ondergetekende, ............................................................................, die de
l’entreprise susmentionnée, déclare adhérer à la convention collective voornoemde onderneming vertegenwoordigt, verklaart toe te treden
de travail n° 93 du 20 décembre 2007. tot de collectieve arbeidsovereenkomst nr. 93 van 20 december 2007.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66267
SERVICE PUBLIC FEDERAL AFFAIRES SOCIALES ET DE LA FEDERALE OVERHEIDSDIENST SOCIALE ZAKEN EN VOLKSGE-
SANTE PUBLIQUE, SERVICE PUBLIC FEDERAL FINANCES ET ZONDHEID, FEDERALE OVERHEIDSDIENST FINANCIEN EN
SERVICE PUBLIC FEDERAL JUSTICE FEDERALE OVERHEIDSDIENST JUSTITIE
F. 2007 — 4943 [C − 2007/23608] N. 2007 — 4943 [C − 2007/23608]
27 DECEMBRE 2007. — Loi modifiant l’article 30bis de la loi du 27 DECEMBER 2007. — Wet tot wijziging van artikel 30bis van de wet
27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant la van 27 juni 1969 tot herziening van de besluitwet van 28 decem-
sécurité sociale des travailleurs (1) ber 1944 betreffende de maatschappelijke zekerheid der
arbeiders (1)
ALBERT II, Roi des Belges, ALBERT II, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Les Chambres ont adopté et Nous sanctionnons ce qui suit : De Kamers hebben aangenomen en Wij bekrachtigen hetgeen volgt :
```

### royal-decree-2007-12-27-gazette p-933102734d68e99d9f6a885f (context by lk-5ee4c2a3-c56e-4236-9e6c-8f4f43ec013a)

```text
Article 1er. La présente loi règle une matière visée à l’article 78 de la Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in
Constitution. artikel 78 van de Grondwet.
```

### royal-decree-2007-12-27-gazette p-c0a67699300c93bd898a795a (cited by lk-5ee4c2a3-c56e-4236-9e6c-8f4f43ec013a)

```text
Art. 2. A l’article 30bis, § 2, de la loi du 27 juin 1969 révisant Art. 2. In artikel 30bis, § 2, van de wet van 27 juni 1969 tot herziening
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des van de besluitwet van 28 december 1944 betreffende de maatschappe-
travailleurs, inséré par la loi du 4 août 1978 et remplacé par la loi du lijke zekerheid der arbeiders, ingevoegd bij de wet van 4 augustus 1978
27 avril 2007, les alinéas 10 à 12 sont remplacés par les dispositions en vervangen bij de wet van 27 april 2007, worden de leden 10 tot en
suivantes : met 12 vervangen als volgt :
« Les décisions d’enregistrement et les décisions de radiation, à « De beslissingen tot registratie en de beslissingen tot schrapping,
l’exclusion de la motivation de ces dernières, et le dispositif des met uitzondering van de motivering van deze laatsten, en het
décisions relatives au recours visé a l’alinéa 6, qui sont passées en force beschikkend gedeelte van de in kracht van gewijsde gegane uitspraken
de chose jugée, sont publiées au Moniteur belge. La publication de over het in het zesde lid bedoelde verhaal worden in het Belgisch
l’enregistrement comme entrepreneur mentionne les catégories de Staatsblad gepubliceerd. De publicatie van de registratie als aannemer
travaux accordées et si l’entrepreneur a ou non la qualité d’employeur. vermeldt de toegekende categorieën van werken en of de aannemer al
dan niet de hoedanigheid van werkgever heeft.
Sans préjudice de l’alinéa 5, les décisions de radiation de l’enregis- Onverminderd het vijfde lid hebben de beslissingen tot schrapping
trement comme entrepreneur ne sortent leurs effets vis-à-vis de tiers van de registratie als aannemer tegenover derden slechts uitwerking
qu’à partir du dixième jour du premier mois suivant la publication de met ingang van de tiende dag van de eerste maand volgend op de
ces décisions au Moniteur belge. » bekendmaking van die beslissingen in het Belgisch Staatsblad. »
```

### royal-decree-2007-12-27-gazette p-2c6ae17513b97de301ebca88 (context by lk-5ee4c2a3-c56e-4236-9e6c-8f4f43ec013a)

```text
Art. 3. A l’article 30bis, § 2, de la loi du 27 juin 1969 révisant Art. 3. In artikel 30bis, § 2, van de wet van 27 juni 1969 tot herziening
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des van de besluitwet van 28 december 1944 betreffende de maatschappe-
travailleurs, inséré par la loi du 4 août 1978 et remplacé par la loi du lijke zekerheid der arbeiders, ingevoegd bij de wet van 4 augustus 1978
27 avril 2007, les alinéas 10 et 11 sont remplacés par les dispositions en vervangen bij de wet van 27 april 2007, worden de leden 10 en 11
suivantes : vervangen als volgt :
« Les décisions d’enregistrement et les décisions de radiation, à « De beslissingen tot registratie en de beslissingen tot schrapping van
l’exclusion de la motivation de ces dernières, sont publiées par l’ajout de registratie, met uitzondering van de motivering van deze laatste,
ou le retrait de la qualité d’entrepreneur enregistré sur le site internet de worden bekendgemaakt door de invoeging of de schrapping van de
la Banque-carrefour des Entreprises. hoedanigheid van geregistreerd aannemer op de website van de
Kruispuntbank van Ondernemingen.
Le dispositif des décisions relatives au recours visé à l’alinéa 5, qui Het beschikkend gedeelte van de in kracht van gewijsde gegane
sont coulées en force de chose jugée, est en outre publié au Moniteur uitspraken over het in het vijfde lid bedoelde verhaal wordt bovendien
belge. in het Belgisch Staatsblad bekendgemaakt.
Sans préjudice de l’alinéa 4, les décisions de radiation de l’enregis- Onverminderd het vierde lid hebben de beslissingen tot schrapping
trement comme entrepreneur ne sortent leurs effets vis-à-vis de tiers van de registratie als aannemer tegenover derden slechts uitwerking
qu’à partir du lendemain de leur publication sur le site Internet de la met ingang van de dag volgend op hun bekendmaking op de website
Banque-Carrefour des Entreprises. » van de Kruispuntbank van Ondernemingen. »
```

### royal-decree-2007-12-27-gazette p-ab08b8238093c1ca0ddcfa2e (cited by lk-5ee4c2a3-c56e-4236-9e6c-8f4f43ec013a)

```text
Art. 4. L’article 2 entre en vigueur le 1er janvier 2008 et cessera d’être Art. 4. Artikel 2 treedt in werking op 1 januari 2008 en treedt buiten
en vigueur le 31 décembre 2008. L’article 3 entre en vigueur le werking op 31 december 2008. Artikel 3 treedt in werking op
1er janvier 2009. 1 januari 2009.
Promulguons la présente loi, ordonnons qu’elle soit revêtue de sceau Kondigen deze wet af, bevelen dat zij met ’s Lands zegel zal worden
de l’Etat et publiée par le Moniteur belge. bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Donné à Châteauneuf-de-Grasse, le 27 décembre 2007. Gegeven te Châteauneuf-de-Grasse, 27 december 2007.
ALBERT ALBERT
Par le Roi : Van Koningswege :
La Ministre des Affaires sociales et de la Santé publique, De Minister van Sociale Zaken en Volksgezondheid,
Mme L. ONKELINX Mevr. L. ONKELINX
Le Ministre des Finances De Minister van Financiën,
D. REYNDERS D. REYNDERS
Le Ministre de la Justice, De Minister van Justitie,
J. VANDEURZEN J. VANDEURZEN
Scellé du sceau de l’Etat : Met ’s Lands zegel gezegeld :
Le Ministre de la Justice, De Minister van Justitie,
J. VANDEURZEN J. VANDEURZEN
66268 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
Note Nota
(1) Documents législatifs : (1) Wetgevingsstukken :
```

### royal-decree-2007-12-27-gazette p-4c8144a57832b6f4f4aac1f2 (context by lk-5ee4c2a3-c56e-4236-9e6c-8f4f43ec013a)

```text
Chambre des représentants : Kamer van volksvertegenwoordigers :
52-596/1 : Proposition de loi. 52-596/1 : Wetsvoorstel.
52-596/2 : Texte adopté. 52-596/2 : Tekst aangenomen.
Compte rendu intégral : 19 décembre 2007. Integraal verslag : 19 december 2007.
Sénat : Senaat :
4-488/1 : Projet évoqué par le Senat. Décision de ne pas amender. 4-488/1 : Ontwerp geëvoceerd door de Senaat. Beslissing om niet te
amenderen.
*
SERVICE PUBLIC FEDERAL AFFAIRES SOCIALES FEDERALE OVERHEIDSDIENST SOCIALE ZAKEN
ET DE LA SANTE PUBLIQUE EN VOLKSGEZONDHEID
ET SERVICE PUBLIC FEDERAL JUSTICE EN FEDERALE OVERHEIDSDIENST JUSTITIE
F. 2007 — 4944 [C − 2007/23606] N. 2007 — 4944 [C − 2007/23606]
21 DECEMBRE 2007. — Loi modifiant la loi du 15 mai 2007 relative à 21 DECEMBER 2007. — Wet tot wijziging van de wet van 15 mei 2007
l’indemnisation des dommages résultant de soins de santé en ce betreffende de vergoeding van schade als gevolg van gezondheids-
qui concerne la date d’entrée en vigueur (1) zorg wat betreft de datum van inwerkingtreding (1)
ALBERT II, Roi des Belges, ALBERT II, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Les Chambres ont adopté et Nous sanctionnons ce qui suit : De Kamers hebben aangenomen en Wij bekrachtigen hetgeen volgt :
```

### rsvz-withholding p-afb09957dc88331aaa99ce81 (context by lk-62e29324-da47-4caf-824c-dee7f27924b9)

```text
Ik ben opdrachtgever
```

### rsvz-withholding p-ce1e3209ab973ec87bfae7b9 (cited by lk-62e29324-da47-4caf-824c-dee7f27924b9)

```text
Onlinedienst Check Inhoudingsplicht
Voordat je een factuur betaalt voor werkzaamheden in de bedoelde sectoren, moet je nagaan of er een inhouding op de factuur moet worden uitgevoerd.
Dat kan je nagaan via www.checkinhoudingsplicht.be. Je hoeft enkel het ondernemingsnummer van de aannemer (KBO-nummer) of de identificatiegegevens van het buitenlandse bedrijf in te voeren en je krijgt onmiddellijk het antwoord.
Heeft je aannemer of onderaannemer sociale schulden in het sociaal statuut van de zelfstandigen? Dan wordt de onderneming aangeduid met een rode status onder het luik ‘Sociale Zekerheid' en moet je mogelijk 15% inhouden van het bedrag dat je hem verschuldigd bent en dit storten aan het Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen.
Opgelet! De onlinedienst zal aanduiden welk percentage van de factuur ingehouden moet worden. Er werd geen aparte status voorzien voor de inhoudingsplicht in het sociaal statuut van de zelfstandigen.
Er zijn verschillende scenario’s mogelijk:
35% inhouding:
Er is enkel een inhoudingsplicht van toepassing voor sociale schulden ten aanzien van de RSZ en/of de Patronale dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels (PDOK) en/of het Fonds voor bestaanszekerheid van de bewaking(FBZB).
15% inhouding:
Er is enkel een inhoudingsplicht van toepassing voor sociale schulden in het kader van het sociaal statuut van de zelfstandigen.
50% inhouding:
Er is een inhoudingsplicht van toepassing voor sociale schulden ten aanzien van de fondsen (PDOK/FBZB) en/of de RSZ (35 %) en er is tegelijkertijd een inhoudingsplicht van toepassing voor sociale schulden in het kader van het sociaal statuut van de zelfstandigen (15 %). Dit scenario impliceert dat er geen fiscale schulden zijn.
De totale inhouding op de factuur (alle stelsels samen) kan nooit meer bedragen dan 50% van het totale factuurbedrag (exclusief btw).
Opgelet! Een onderneming zal niet als schuldenaar van sociale schulden in het sociaal statuut van de zelfstandigen worden aangeduid als de onderneming al gelijktijdig werd aangeduid als schuldenaar van sociale schulden bij de RSZ en als schuldenaar van fiscale schulden bij de FOD Financiën.
Moet je een inhouding uitvoeren? Dan helpt de onlinedienst Check Inhoudingsplicht je om de storting van het bedrag van de inhouding op de factuur voor te bereiden die voor rekening van een medecontractant moet worden uitgevoerd. Je ontvangt dan ook de gestructureerde mededeling die bij deze betaling moet worden vermeld.
Een beslissing die aangeeft dat een inhouding op facturen wel verplicht is ('rode status’), is enkel geldig op het moment van de consultatie en wordt bij elke consultatie geüpdatet.
Een beslissing die aangeeft dat een inhouding op facturen niet verplicht is (’groene status’) of dat de onderneming niet onder het toepassingsgebied valt ('grijze status'), vermeldt altijd een geldigheidsdatum die verstrijkt bij de eerstvolgende maandelijkse bijwerking (elke vrijdag na de laatste donderdag van de maand).
Opgelet! Als de inhoudingsplicht in de loop van de maand vervalt, dan wordt de beslissing onmiddellijk aangepast
```

### rsz-withholding-billretainment-test-scenarios-v2-1 p-27d3370f8a41abf19cc4e381 (context by lk-62e29324-da47-4caf-824c-dee7f27924b9)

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

### rsz-withholding-billretainment-test-scenarios-v2-1 p-6fed2588a6f6b5177ef4b467 (cited by lk-62e29324-da47-4caf-824c-dee7f27924b9)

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

### rsz-withholding-billretainment-test-scenarios-v2-1 p-d8a6a5ee0f7fb3907eebd075 (cited by lk-62e29324-da47-4caf-824c-dee7f27924b9)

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

### rsz-withholding-billretainment-test-scenarios-v2-1 p-8af355c9f039f379825978e6 (context by lk-62e29324-da47-4caf-824c-dee7f27924b9)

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

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (context by lk-62e29324-da47-4caf-824c-dee7f27924b9)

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

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-62e29324-da47-4caf-824c-dee7f27924b9; excerpt; retrieve the complete passage with source.passages)

```text
[... 1285 characters before]
oor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
§ 4. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de §§ 3 en 4, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning
[... 1946 characters after]
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (context by lk-62e29324-da47-4caf-824c-dee7f27924b9)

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

### recovery-code-art-55 p-0efd8e5d3aecc5d521db4e14 (context by lk-62e29324-da47-4caf-824c-dee7f27924b9)

```text
§ 2. De aannemer die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### rsz-royal-decree-1969 p-4d79049d3254b2f748d06979 (context by lk-8141b1c7-7adf-4832-88bc-77251c81cc7a)

```text
Art. 35.De door de werkgevers verschuldigde bedragen worden op [2 de Staatsrekening van de Rijksdienst voor Sociale Zekerheid]2 gestort.
[1 In afwijking van het vorige lid worden de door de provinciale en plaatselijke besturen verschuldigde bedragen gestort op de rekening van de Rijksdienst voor Sociale Zekerheid bij Belfius Bank.]1
----------
(1)<KB 2017-03-15/07, art. 3, 189; Inwerkingtreding : 01-01-2017>
(2)<KB 2026-02-04/02, art. 2, 258; Inwerkingtreding : 15-12-2025>
```

### rsz-royal-decree-1969 p-105cdcc27d1557d8fa0ea296 (cited by lk-8141b1c7-7adf-4832-88bc-77251c81cc7a)

```text
Art. 35bis.<KB 15-06-1970, art. 6> § 1. Met afwijking van de [1 artikelen 33, § 2, eerste lid, en 34, eerste en vierde lid]1, moeten de bijdragen die op het bedrag van (de door artikel 19, § 2, 2°, als loon beschouwde vergoedingen) verschuldigd zijn, ten laatste aangegeven en betaald worden, de laatste dag van de maand volgend op het kwartaal gedurende welke deze vergoedingen verschuldigd zijn indien ze op een toekomstige periode betrekking hebben, of in de maand die volgt op deze gedurende welke het recht van de werknemer op deze vergoedingen werd erkend door de werkgever of door een in kracht van gewijsde gegane beslissing , indien ze een periode dekken die geheel of gedeeltelijk voorbij is. <KB 1984-01-20/31, art. 3, 002>
Met afwijking van de [1 artikelen 33, § 2, tweede lid en 34, vijfde lid, nemen de termijnen van veertien en van zes werkdagen]1 waarover de erkende sociale secretariaten van werkgevers beschikken om de [1 bijdragen]1 die op deze vergoedingen verschuldigd zijn, aan te geven en te betalen, een aanvang vanaf het verstrijken van de termijnen vastgesteld in het eerste lid.
De bijdragepercentages en loongrenzen welke op het bedrag van deze vergoedingen toepasselijk zijn, zijn deze in voege op het ogenblik dat de werkgever, een einde stelde aan de dienstbetrekking van de werknemer, schuldeiser van de vergoeding.
(§ 2. Met afwijking van de artikelen 33, § 2, eerste lid, [1 en 34, eerste en vierde lid]1, moeten de bijdragen die op loonachterstallen verschuldigd zijn, ten laatste aangegeven en betaald worden in de maand die volgt op deze gedurende welke het recht van de werknemer op deze achterstallen werd erkend door de werkgever of door een in kracht van gewijsde gegane rechterlijke beslissing.
Met afwijking van de artikelen 33, § 2, tweede lid, [1 en 34, vijfde lid, neemt de termijn van veertien werkdagen]1 waarover de erkende sociale secretariaten van werkgevers beschikken om de bijdragen die op deze achterstallen verschuldigd zijn, aan te geven en te betalen een aanvang vanaf het verstrijken van de termijn vastgesteld in het eerste lid.
Op die achterstallen worden de bijdragepercentages en, in voorkomend geval, de loongrenzen toegepast die golden voor de kwartalen waarop de achterstallen betrekking hebben.) <KB 1991-08-05/59, art. 1, 041; Inwerkingtreding : 05-10-1991>
----------
(1)<KB 2026-04-14/05, art. 5, 259; Inwerkingtreding : 02-05-2026>
Afdeling 2. _ Bijzondere regelingen.
```

### rsz-royal-decree-1969 p-a038692009c04d63cc8e40c1 (context by lk-8141b1c7-7adf-4832-88bc-77251c81cc7a)

```text
Art. 36.[1 § 1.]1 Wanneer een gedeelte van het loon door tussenkomst van een derde aan een werknemer wordt uitbetaald, treedt deze derde in de plaats van de werkgever voor de vervulling van alle verplichtingen betreffende dit loon welke op die werkgever rusten in toepassing van dit besluit. Deze bepaling vindt geen toepassing op het gedeelte van het loon dat bestaat uit fooien en bedieningsgeld, en op het loon voor de wettelijke feestdagen dat de Rijksverlofkas voor de diamantnijverheid betaalt aan de werknemers van de ' diamantnijverheid.
Voor de berekening van de bijdragen, wordt dit loon beperkt overeenkomstig het bepaalde bij het tweede hoofdstuk zonder dat er met het rechtstreeks door de werkgever toegekende loon rekening wordt gehouden.
De derde wordt van zijn verplichtingen die uit de voorgaande bepalingen voortvloeien ontlast, op voorwaarde dat hij aan de werkgever alle inlichtingen verschaft, welke vereist zijn om hem deze loonaangifte mogelijk te maken binnen de reglementaire termijn, en dat hij het bedrag v n de op dat loon verrichte inhoudingen doorgeeft, van zodra zij gedaan zijn.
(Zo de derde geen gebruik maakt van deze mogelijkheid tot ontlasting deelt hij aan de werkgever, onmiddellijk na de uitbetaling, het brutobedrag mee van het gedeelte van de lonen die door zijn tussenkomst werden betaald.) <KB 1994-03-31/30, art. 5, 0053; Inwerkingtreding : 01-04-1994>
[1 § 2. § 1 is niet van toepassing op de personen bedoeld bij artikel 1bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]1
----------
(1)<KB 2014-03-26/14, art. 7, 170; Inwerkingtreding : 01-01-2014>
```

### royal-decree-2014-02-11 p-462b5b246adc111b2f362f4f (context by lk-a0e51658-3309-4c6d-b596-b84d52da1b3d)

```text
Artikel 1.De gegevensbank moet de door de [1 Gegevensbeschermingsautoriteit]1 vastgestelde veiligheidsstandaarden naleven, de veiligheid van de opgeslagen informatie verzekeren en volgens de regels der kunst worden opgezet en beheerd.
De gegevensbank maakt het mogelijk de geregistreerde gegevens te traceren.
Ze heeft bewijskracht wat betreft de gegevens die zijn geregistreerd met het in artikel 31ter, § 1, derde lid, 2° en 3°, van voornoemde wet van 4 augustus 1996 bedoelde registratieapparaat en registratiemiddel of met een andere automatische registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, van dezelfde wet.
----------
(1)<KB 2022-11-22/05, art. 1, 002; Inwerkingtreding : 29-12-2022>
```

### royal-decree-2014-02-11 p-ee15cf39e84629e515719c78 (cited by lk-a0e51658-3309-4c6d-b596-b84d52da1b3d)

```text
Art. 2. Het registratieapparaat maakt het mogelijk de gegevens online elektronisch door te sturen, hetzij via informaticatechnieken, hetzij via mobiele telefonietechnieken die online overzending van de gegevens mogelijk maken. Het apparaat in kwestie kan verbonden zijn met een systeem van geolokalisatie. Wanneer het registratieapparaat gebruik maakt van mobiele telefonietechnieken, mogen het registratieapparaat en het registratiemiddel één geheel vormen.
Het apparaat communiceert uitsluitend via een toegangskanaal dat is beveiligd door de identificatie- en authenticatieprocedures van de Rijksdienst voor Sociale Zekerheid of van de Federale Overheidsdienst Informatie- en Communicatietechnologie.
De elektronische aanwezigheidsregistratie kan worden uitgevoerd via meerdere interactieve elektronische applicaties die door voornoemde Rijksdienst ter beschikking worden gesteld.
Het registratieapparaat moet de niet-falsificatie van de gegevens en de veiligheid van de via het registratiemiddel ingezamelde informatie garanderen.
De gegevens die tijdelijk in het apparaat kunnen worden opgeslagen vormen geen bewijs van de correcte registratie van de aanwezigheid van een bepaalde persoon op de arbeidsplaats.
```

### royal-decree-2014-02-11 p-71cb68001458447a03c3279a (context by lk-a0e51658-3309-4c6d-b596-b84d52da1b3d, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### rsz-checkinatwork-rest-user-guide-1-4 p-a963f7f824dae890095d9816 (context by lk-a0e51658-3309-4c6d-b596-b84d52da1b3d, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### rsz-checkinatwork-rest-user-guide-1-4 p-1926ae2ebd268f41dcf50512 (cited by lk-a0e51658-3309-4c6d-b596-b84d52da1b3d, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### rsz-checkinatwork-rest-user-guide-1-4 p-8f50e2c9980143797eee9e2d (context by lk-a0e51658-3309-4c6d-b596-b84d52da1b3d, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### rsz-checkinatwork-rest-user-guide-1-4 p-4717a5e587848c87d19fb144 (context by lk-a0e51658-3309-4c6d-b596-b84d52da1b3d, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### rsz-checkinatwork-rest-user-guide-1-4 p-eefa8d21888b7ebcdd0a1e58 (cited by lk-a0e51658-3309-4c6d-b596-b84d52da1b3d, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### rsz-checkinatwork-rest-user-guide-1-4 p-7d46518d74d570e5539cca33 (context by lk-a0e51658-3309-4c6d-b596-b84d52da1b3d, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### rsz-checkinatwork-procedures-v5 p-b76043a35b1691c05c290d6d (cited by lk-a0e51658-3309-4c6d-b596-b84d52da1b3d, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### rsz-checkinatwork-procedures-v5 p-247a43fafc1c1c262ba9acf9 (cited by lk-a0e51658-3309-4c6d-b596-b84d52da1b3d, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### rsz-checkinatwork-procedures-v5 p-7844157eba2b4cd8fa7607ba (context by lk-a0e51658-3309-4c6d-b596-b84d52da1b3d, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### rsz-checkinatwork-procedures-v5 p-9261597446c6e84e22dc01ae (cited by lk-a0e51658-3309-4c6d-b596-b84d52da1b3d, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### rsz-checkinatwork-faq-2025-10-15 p-cd559f01fa9d5c7e196f115a (context by lk-a0e51658-3309-4c6d-b596-b84d52da1b3d, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### rsz-checkinatwork-faq-2025-10-15 p-9e9fda5b5d508c7a3bbcfb43 (cited by lk-a0e51658-3309-4c6d-b596-b84d52da1b3d, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### rsz-checkinatwork-faq-2025-10-15 p-9428cb19d07149c099fce6e5 (context by lk-a0e51658-3309-4c6d-b596-b84d52da1b3d, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### rsz-checkinatwork-faq-2025-10-15 p-704ad14f90013fc9041292c9 (cited by lk-a0e51658-3309-4c6d-b596-b84d52da1b3d, lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### rsz-checkinatwork-faq-2025-10-15 p-4df8753d33f184739255ac32 (context by lk-a0e51658-3309-4c6d-b596-b84d52da1b3d, lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd, lk-cea528cd-24b3-4235-8518-a8dad3138083)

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

### rsz-dmfa-working-time-codification p-fd695a8eae795d1f432dd1c3 (context by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
Codering van de arbeidstijdgegevens
```

### rsz-dmfa-working-time-codification p-d5e68ef60a65925295f74e91 (cited by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
Inhoudstafel
Manier van aangeven van de prestaties van de werknemers
Codering van de arbeidstijdgegevens
Alle arbeidstijdgegevens worden voor de aangifte gegroepeerd in codes. Dat betekent dat u niet elke component uit de code apart moet aangeven, maar dat u deze componenten moet samenvoegen en aangeven onder de voorgeschreven code. Hierbij wordt nogmaals herhaald dat het essentieel is dat de prestaties (net als de lonen die erop betrekking hebben) opgesplitst worden per tewerkstellingslijn.
Op die manier hebben alle sectoren van sociale zekerheid voldoende gegevens om hun opdracht te vervullen. Enkel waar er zich in de loop van een kwartaal een sociaal risico voordoet moeten bijkomende gegevens worden doorgestuurd, via de aangifte van een sociaal risico. Verder is het belangrijk te weten dat een bepaalde dag of periode slechts één keer wordt aangegeven. U kan dus nooit een bepaalde dag onder meer dan één code plaatsen.
De codes zijn opgedeeld in "gewone codes" en " indicatieve codes". Voor de gewone codes is de werkgever de authentieke bron: enkel hij kan aanduiden om welk soort arbeidstijdgegeven het gaat. Met de indicatieve codes duidt men bepaalde toestanden aan, waarvoor de werkgever wel de authentieke bron is voor het aantal dagen of uren afwezigheid, maar meestal niet voor de kwalificatie ervan. Zo kan een werkgever enkel aanduiden dat het gaat om een dag waarop er zich een situatie van tijdelijke werkloosheid heeft voorgedaan. Hij weet echter niet altijd zeker of die dag ook effectief zal worden vergoed. Het gebruik van indicatieve codes laat toe dat de verschillende instellingen van sociale zekerheid die bepaalde dag kunnen terugvinden in de aangifte. Ze zijn daarnaast ook van belang in het kader van de bijdrageverminderingen.
Om de bespreking van de codes niet te verzwaren wordt bij de codes steeds gesproken van de aangifte van dagen. Het zal duidelijk zijn dat voor de werknemers voor wie zowel dagen als uren moeten worden aangegeven (o.a. deeltijdse werknemers), per code ook het aantal uren moet worden meegedeeld.
Een aantal prestatiecodes die alleen gelden voor de overheid worden uitgelegd bij de bespreking van Capelo
Gewone codes
CODE 1
normale werkelijke arbeid (ook aangepaste arbeid met loonverlies);
meerprestaties zonder inhaalrust;
inhaalrust andere dan inhaalrust bouwbedrijf en inhaalrust in het kader van arbeidsduurvermindering (zie echter code 20 voor inhaalrust met het systeem van verhoogd uurloon);
arbeidsongeschiktheid met gewaarborgd loon 1ste week of gewaarborgd maandloon;
periode van opzegtermijn of periode gedekt door de verbrekingsvergoeding of de inschakelingsvergoeding;
kort verzuim;
dwingende reden met behoud van loon;
afwezigheid met gewaarborgd dagloon wegens arbeidsongeschiktheid;
gewaarborgd dagloon wegens een andere reden dan arbeidsongeschiktheid;
technische stoornis in de onderneming;
```

### rsz-dmfa-working-time-codification p-2acf779e02f5e3d7af1e1f17 (cited by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
sluiting van de onderneming ter bescherming van het leefmilieu;
feestdagen tijdens de arbeidsovereenkomst, feestdagen na beëindiging van de arbeidsovereenkomst en vervangingsdagen van een feestdag;
andere afwezigheid met behoud van normaal loon met RSZ-bijdragen (b.v. toegestane afwezigheid met behoud van loon, politiek verlof, ...);
wettelijke en bijkomende vakantie voor bedienden.
Deze code bevat alle dagen waarvoor er een loon wordt betaald waarop RSZ-bijdragen verschuldigd zijn, en die niet apart moeten worden opgegeven. Elke dag waarvoor u een loon heeft betaald en die u niet onder een andere code kan plaatsen, wordt in deze code gegroepeerd.
Ook de periode waarin het gaat om de verbreking van de arbeidsovereenkomst met betaling van een verbrekingsvergoeding wordt onder deze code aangegeven als volgt:
op de eerste tewerkstellingslijn de dagen die overeenstemmen met de periode van tewerkstelling;
op een tweede tewerkstellingslijn de dagen die overeenstemmen met het gedeelte van de verbrekingsvergoeding m.b.t. het kwartaal van de verbreking;
op een volgende tewerkstellingslijn de dagen die overeenstemmen met het gedeelte van de vergoeding m.b.t. de overige kwartalen van het lopende kalenderjaar;
enz. voor elk der latere kalenderjaren
De aanduiding van de periode waarop de vergoeding betrekking heeft (d.w.z. de begin- en einddatum van iedere tewerkstellingslijn), gebeurt dus altijd op het moment waarop de vergoeding zelf wordt aangegeven.
De periode gedekt door een verbrekingsvergoeding die in maandelijkse termijnen wordt uitbetaald en de periode gedekt door een inschakelingsvergoeding toegekend in het kader van een herstructurering, worden gespreid aangegeven over de verschillende kwartalen waarin de vergoeding wordt betaald. Indien de vergoeding dus meerdere kwartalen dekt, wordt per volledig kwartaal voor de begin- en einddatum van de tewerkstellingslijn de begin- en einddatum van dit kwartaal vermeld, zodat de begin- en einddatum van de periode gedekt door de verbrekingsvergoeding slechts voorkomen in respectievelijk het eerste en laatste kwartaal van de gedekte periode
Zoals reeds gezegd wordt een feestdag die de werkgever moet betalen en die valt na het einde van de arbeidsovereenkomst, steeds vermeld op de aangifte van het kwartaal waarin de arbeidsovereenkomst eindigt, zelfs als die feestdag in het daaropvolgende kw artaal valt
Wat betreft de afwezigheden met gewaarborgd loon is het belangrijk te noteren dat bij herval na een werkhervatting in geval van een ziekte van gemeen recht of een ongeval dat geen arbeidsongeval is, er slechts opnieuw gewaarborgd loon verschuldigd is indien de herneming ten minste veertien dagen duurt. Bij een arbeidsongeval en bij beroepsziekte daarentegen is er bij herval na een werkhervatting steeds opnieuw gewaarborgd loon verschuldigd
De wettelijke vakantiedagen die een bediende niet heeft kunnen opnemen omwille van arbeidsongeschiktheid, mogen niet onder deze code worden aangegeven. U moet ze aangeven met de indicatieve code voor de arbeidsongeschiktheid.
CODE 101
vaartdagen zeevarenden
Omwille van de bijzondere pensioenregeling van zeevarenden moet de werkgever de vaartdagen aangeven onder deze code en niet onder code 1. De standby-dagen, de bijwerkdagen en de dagen waarvoor een opzeggingsvergoeding verschuldigd is, blijven aangegeven onder prestatiecode 1.
CODE 102
opgenomen vakantiedagen zeevarenden
```

### rsz-dmfa-working-time-codification p-0d3b82aeb947f93f35941e04 (cited by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
Omdat de vakantieregeling van zeevarenden op een zeer specifieke manier georganiseerd is, worden de opgenomen vakantiedagen aangegeven met een aparte prestatiecode 102. Het betreft slechts enkele aangevers.
CODE 2
wettelijke vakantie voor arbeiders
Hier vermeldt u de dagen wettelijke vakantie die de arbeider tijdens het kwartaal opnam. Het zijn de dagen gedekt door een vakantiecheque.
CODE 3
bijkomende vakantie voor arbeiders
Onder deze code worden de dagen aangegeven waarop de arbeider vakantie heeft genomen en die niet worden aangegeven onder code 2 of code 12. Het zijn dus door de werkgever betaalde dagen met loon waarop socialezekerheidsbijdragen verschuldigd zijn.
CODE 4
afwezigheid eerste dag wegens slecht weer bouwbedrijf
Het gaat hier om dagen waarvoor een onvolledig loon wordt uitbetaald. U mag deze code enkel gebruiken voor dagen waarop de werkzaamheden reeds een aanvang hebben genomen.
CODE 5
betaald educatief verlof
Het gaat hier om de dagen waarvoor de werkgever het loon betaalt en waarop de werknemer geniet van de regeling van het betaald educatief verlof. Binnen de wettelijk voorziene regels wordt het loon voor deze dagen door de bevoegde geregionaliseerde entiteit terugbetaald. Vanaf 1 april 2015 zal het contact tussen de werkgevers en de administratie met betrekking tot de aanvragen om terugbetaling nog enkel via deze weg gebeuren. Meer informatie en contactadressen zijn terug te vinden op de website FOD Werkgelegenheid, Arbeid en Sociaal Overleg.
Voor opleidingen met startdatum 1 september 2019, treedt het Vlaams equivalent in werking. Voor het Vlaams Opleidingsverlof (VOV) zal in de DmfA eveneens deze code moeten worden gebruikt om een tegemoetkoming te kunnen krijgen.
Vanaf het 1ste kwartaal 2020 moet daarbij ook in de zone 'Aantal uren Vlaams opleidingsverlof' het aantal uren afwezigheid om deze opleiding te volgen, meegegeven worden.
CODE 10
gewaarborgd loon tweede week;
feestdagen en vervangingsdagen tijdens periode van tijdelijke werkloosheid;
schorsing van de arbeidsovereenkomst voor een functie van rechter sociale zaken;
De dagen tijdelijke volledige arbeidsongeschiktheid ingevolge een arbeidsongeval of een beroepsziekte die recht geven op schadeloosstelling zijn niet in deze code vervat, maar worden aangegeven onder een specifieke indicatieve code.
```

### rsz-dmfa-working-time-codification p-86134ec69646b0ed06219fce (cited by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
CODE 11
arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de C.A.O. 12bis/13bis
Hier gaat het:
om de dagen na de tweede week ziekte of ongeval van gemeen recht, waarvoor de werkgever een supplement betaalt bovenop de uitkering van de ziekteverzekering;
om de dagen na de eerste week in geval van arbeidsongeval of beroepsziekte, waarvoor de werkgever een supplement betaalt bovenop de uitkering in het kader van de arbeidsongevallen- of beroepsziekteverzekering.
De 7 dagen die volgen op de eerste zeven dagen arbeidsongeschiktheid ingevolge ziekte of ongeval van gemeen recht worden niet vermeld onder deze code, maar zoals gezegd onder code 10. Het gaat dan namelijk over dagen " arbeidsongeschiktheid met gewaarborgd loon tweede week".
CODE 12
vakantie krachtens algemeen verbindend verklaarde C.A.O.;
inhaalrust bouwbedrijf
Deze code bevat uitsluitend:
de niet door de werkgever betaalde vakantiedagen toegekend bij algemeen verbindend verklaarde CAO (=in de textielsector, de landbouwsector waarvan de hoofdactiviteit bestaat uit de teelt en eerste verwerking van vlas en/of hennep, de diamantsector en de binnenscheepvaart);
de dagen van inhaalrust die in de bouwsector worden toegekend in het kader van de arbeidsduurvermindering;
de door het fonds voor bestaanszekerheid betaalde inhaalrust in de sector van de handel in brandstoffen en in de diamantsector.
U mag deze code dan ook enkel gebruiken indien u actief bent in één van deze sectoren. Het gaat hier enkel om de dagen die de werknemer in het kwartaal effectief opnam.
In de "bijkomende informatie" onderaan, vindt u de datums waarop de inhaalrustdagen in de bouwsector vallen.
CODE 13
sociale promotie
Het gaat hier om een schorsing van de arbeidsovereenkomst wegens het volgen van cursussen sociale promotie.
CODE 14
aanvullende vakantiedagen bij activiteitsaanvang of -hervatting
```

### rsz-dmfa-working-time-codification p-65da66fa58cbab6683f4e04a (cited by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
De prestatiecode 14 geldt voor arbeiders en bedienden. Bedienden krijgen voor deze dagen een vakantiegeld bij activiteitsaanvang of -hervatting van hun werkgever. Arbeiders ontvangen dit vakantiegeld van de RJV of van een vakantiefonds.
CODE 15
flexivakantiedagen
Gezien het eigen specifieke systeem van vakantiegeld is de gewone prestatiecode die met vakantie te maken heeft (2) niet toepasselijk voor de flexi-jobwerknemers. Evenmin is bij vertrek vertrekvakantiegeld verschuldigd (looncodes 7 en 11). De flexivakantiedagen moeten dan ook aangegeven worden met deze aparte prestatiecode.
CODE 16 (vanaf 1 januari 2025)
Binnen de 12 maanden opgenomen overgedragen vakantiedagen
Het gaat om vakantiedagen opgenomen gedurende de eerste 12 maanden na het vakantiejaar, gedekt door enkel vakantiegeld uitbetaald op het einde van het vakantiejaar of door de vakantiecheque, in het geval de vakantie bijvoorbeeld wegens ziekte of arbeidsongeschiktheid niet opgenomen kan worden tijdens het vakantiejaar zelf (enkel vakantieregeling privé-sector). De prestatiecode 16 mag dus enkel gebruikt worden voor de opname van dagen gedekt door dit specifieke enkel vakantiegeld (looncode 15 of 16 voor bedienden).
CODE 17 (vanaf 1 januari 2026)
Tijdens de periode van 13 tot 24 maanden opgenomen overgedragen vakantiedagen
Deze prestatiecode staat voor de opname van de eventueel resterende overgedragen vakantiedagen vanaf de 13de maand tot en met de 24ste maand na het vakantiejaar; de prestatiecode 17 kan dus enkel vanaf het 1ste kwartaal 2026 worden toegepast (enkel vakantieregeling privé-sector). De prestatiecode 17 mag dus enkel gebruikt worden voor de opname van dagen gedekt door dit specifieke enkel vakantiegeld (looncode 15 of 16 voor bedienden).
CODE 20
inhaalrust in het kader van arbeidsduurvermindering
Onder deze code plaatst u de opgenomen inhaalrustdagen die kaderen in een systeem waarbij een vermindering van de arbeidstijd verwezenlijkt wordt door de toekenning van compensatiedagen die niet betaald worden op het moment dat deze dagen effectief genomen worden, maar indirect door de techniek van het verhoogde uurloon. Deze techniek houdt in dat het uurloon dat aangegeven wordt, eigenlijk een langere periode dekt dan louter dat uur. De werknemer creëert immers een aan de arbeidsduurvermindering overeenkomstige periode van niet-betaalde recuperatie.
Samengevat kan men dus twee verschillende systemen gebruiken om via recuperatiedagen een arbeidsduurvermindering in te voeren:
enerzijds het systeem waarbij de recuperatiedag betaald wordt op het moment dat de werknemer zijn recuperatie neemt: deze dagen moeten aangegeven worden met prestatiecode 1;
anderzijds het systeem waarbij de recuperatiedag niet betaald wordt op het moment dat de werknemer zijn recuperatie neemt: deze dagen moeten aangegeven worden met prestatiecode 20; de code 20 moet dus ook gebruikt worden indien de arbeidsduurvermindering gepaard gaat met gedeeltelijk of volledig loonverlies.
Het is voor dit systeem van recuperatie in het kader van een arbeidsduurvermindering waarbij de recuperatiedag niet betaald wordt op het moment dat hij wordt opgenomen, dat tevens het percentage bezoldiging op jaarbasis moet worden vermeld.
Let op: enkel de dagen die werkelijk werden opgenomen in de loop van het kwartaal mogen onder deze code worden aangegeven.
De inhaalrust die wel degelijk betaald wordt op het moment dat de inhaalrust genomen wordt, geeft u aan onder code 1 (met uitzondering van de inhaalrust in de sector bouwbedrijf, waarvoor een aparte code (code 12) voorzien is.
CODE 21
```

### rsz-dmfa-working-time-codification p-a43dfaf5965ebda9f0d42810 (context by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
de dagen staking/lock-out
Onder deze code plaatst u de dagen van staking waaraan de werknemer heeft deelgenomen en de dagen waarop de werknemer van het werk afwezig was ingevolge een lock-out. Indien er sprake is van tijdelijke werkloosheid voor volledige dagen ingevolge een staking waaraan de werknemers niet hebben deelgenomen, worden die dagen aangegeven onder de indicatieve code voor tijdelijke werkloosheid.
CODE 22
syndicale opdracht
Onder deze code plaatst u de dagen van syndicale opdracht, waarvoor u geen loon heeft uitbetaald. Heeft u voor deze periode wel een loon betaald, dan plaatst u ze onder code 1.
CODE 24
verlof om dwingende redenen zonder behoud van loon
Het gaat hier om afwezigheid op het werk ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst in toepassing van artikel 30bis van de arbeidsovereenkomstenwet van 3 juli 1978, wegens een niet voorziene gebeurtenis die losstaat van het werk. Dit omvat onder andere het zorgverlof.
Voor de contractuelen in het federaal openbaar ambt gaat het om 5 dagen onbetaald zorgverlof en maximum 10 dagen verlof om dwingende redenen.
De werkgevers van onthaalouders moeten deze code gebruiken voor de maximum 20 onbezoldigde vakantiedagen en de wettelijke feestdagen zonder opvang van kinderen.
CODE 25
schorsing van de arbeidsovereenkomst voor het vervullen van burgerplichten zonder behoud van loon voor de afwezigheden bovenop de door de werkgever te betalen afwezigheden (zoals oproeping als getuige voor de rechtbank, uitoefening van het ambt van bijzitter in een stembureau, …)
afwezigheden op het werk van werknemers in de openbare sector voor het bekleden van een openbare functie, uitgeoefend krachtens een benoeming door de overheid of krachtens verkiezing
afwezigheden op het werk van werknemers van het vrij gesubsidieerd onderwijs voor het bekleden van een openbare functie, uitgeoefend krachtens een benoeming door de overheid of krachtens verkiezing.
Ook hier gaat het uitsluitend om de dagen waarvoor u geen loon uitbetaalt.
CODE 26
militieverplichtingen
Het gaat hier om een schorsing van de arbeidsovereenkomst wegens militieverplichtingen.
CODE 30
verlof zonder wedde;
```

### rsz-dmfa-working-time-codification p-5bdb2fb244373b2d498e2086 (context by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
alle andere arbeidstijdgegevens waarvoor de werkgever geen loon of vergoeding betaalt, met uitzondering van deze die onder een andere code vermeld worden
Deze code is een restcategorie. Zij groepeert alle dagen waarop de werknemer niet gewerkt heeft en waarvoor u geen loon heeft betaald en die niet ten laste kunnen worden genomen van de sociale zekerheid. U plaatst dus enkel dagen onder deze code indien ze niet onder een andere (gewone of indicatieve) code kunnen worden geplaatst.
Gezien de gevolgen die het gebruik van deze code kan hebben op de rechten inzake sociale zekerheid, moet ze met omzichtigheid gebruikt worden. In geen geval mag ze gebruikt worden voor werknemers die overstappen van een voltijdse naar een deeltijdse tewerkstelling. In dat geval (zelfs al gaat het om een vrij korte periode) moet men een nieuwe tewerkstellingslijn beginnen, en de we rknemer aangeven als een deeltijdse werknemer.
CODE 80
niet-onderworpen overuren in de horeca
Het gaat hier om de aangifte van bepaalde overuren in de horeca, waarvoor geen socialezekerheidsbijdragen betaald moeten worden en die, voor zover er geen overloon betaald wordt, vrijgesteld zijn van belastingen.
CODE 81
niet-onderworpen vrijwillige overuren
Het gaat hier om de aangifte van vrijwillige overuren, waarvoor geen socialezekerheidsbijdragen betaald moeten worden en die, voor zover er geen overloon betaald wordt, vrijgesteld zijn van belastingen.
CODE 110
niet-onderworpen parlementaire prestaties en prestaties van lokale mandatarissen
Het gaat hier om
de aangifte van de prestaties in het kader van een mandaat als federaal / regionaal parlements - of regeringslid en de door de uittredingsvergoeding gedekte periode
de aangifte van prestaties van beschermde lokale mandatarissen
de prestaties gelinkt aan de uittredingsvergoeding van de leden van de Bestendige Deputatie of van het provinciecollege (beschermde en niet-beschermde lokale mandatarissen).
```

### rsz-dmfa-working-time-codification p-953515024bae198dda712600 (cited by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
Indicatieve codes
Naast de hierboven besproken "gewone" codes, moet u eventueel ook een aantal gegevens met een indicatieve code meedelen. Aan de hand van deze indicatieve codes weten de verschillende sectoren van sociale zekerheid dat het om prestaties gaat waarvoor niet de werkgever en de RSZ voor de uiteindelijke kwalificatie de authentieke bron zijn maar dat een andere externe instelling als authentieke bron de gegevens controleert en bevestigt. Het gebruik van deze codes vermijdt hiaten in het aangiftekwartaal en is daarenboven noodzakelijk omdat het de RSZ in staat stelt te zien met welke dagen/uren de werkgever rekening hield bij de berekening van de bijdrageverminderingen.
De aangifte met een indicatieve code gebeurt op dezelfde manier als de aangifte van de andere arbeidstijdgegevens (d.w.z. dus ook in uren of dagen naargelang de hoedanigheid van de werknemer). De volgende indicatieve codes worden voorzien:
Het gaat steeds om afwezigheden waarvoor de werkgever geen loon uitbetaalt.
Deze indicatieve codes worden slechts gebruikt voor afwezigheden die niet met een gewone code worden meegedeeld; ieder type van aan- of afwezigheid mag immers slechts met één code worden meegedeeld.
Code 50: ziekte (ziekte of ongeval van gemeen recht );
Code 51: moederschapsbescherming (= maatregel van moederschapsbescherming, moederschapsrust en omgezet moederschapsverlof bij overlijden of hospitalisatie van de moeder) en borstvoedingspauzes (CAO nr. 80);
Code 52: vaderschaps- of geboorteverlof, adoptieverlof en pleegouderverlof (alleen de dagen ten laste van de RIZIV-sector 'uitkeringen');
Code 53: profylactisch verlof;
Code 60: arbeidsongeval;
Code 61: beroepsziekte;
Code 70: tijdelijke werkloosheid - andere dan economische werkloosheid en slecht weer ;
Code 71: economische werkloosheid;
Code 72: tijdelijke werkloosheid ingevolge slecht weer;
Code 73: jeugdvakantiedagen en seniorvakantiedagen;
Code 74: voorziene maar niet geleverde prestaties van onthaalouders wegens de afwezigheid van kinderen om redenen buiten de wil van de onthaalouder;
Code 75: pleegzorg (te gebruiken voor de door de RVA betaalde dagen afwezigheid op het werk met het oog op het verstrekken van pleegzorgen);
Code 76: schorsingsdagen bedienden wegens werkgebrek.
De dagen waarop er sprake is van een gereglementeerde onderbreking van de loopbaan worden niet opgegeven onder een indicatieve code, omdat dit gegeven al voorkomt op de tewerkstellingslijn.
De regel die voor de vroegere RSZ aangifte gold, nl. dat bepaalde afwezigheden slechts gedurende twaalf maanden moesten worden aangegeven, vervalt. Dit betekent dat een werknemer met de indicatieve code voor de arbeidsongeschiktheid moet worden aangegeven tot hij het werk opnieuw aanvat of tot zijn arbeidsovereenkomst verbroken wordt.
```

### rsz-dmfa-working-time-codification p-bf5e51f8197cad7508731cfe (cited by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
Bijkomende informatie 1
Bijkomende informatie DmfA - Inhaalrust bouwsector
Tijdens het jaar 2022, hebben de handarbeiders in de bouwsector (kengetallen 024, 026, 044,054) alsook de interims aangeworven bij een werkgever uit de bouwsector (kengetallen 224, 226, 244 en 254) recht op :
maximum 6 dagen inhaalrust krachtens het KB nr 213 van 26/09/1983, namelijk op 4, 5, 6 en 7 januari, 14 en 15 april 2022 ;
en een maximum van 6 dagen inhaalrust krachtens de C.A.O. van 09/01/2020, namelijk op 31 oktober, 2 november, 27 28, 29 en 30 december 2022.
Tijdens het jaar 2021, hebben de handarbeiders in de bouwsector (kengetallen 024, 026, 044,054) alsook de interims aangeworven bij een werkgever uit de bouwsector (kengetallen 224, 226, 244 en 254) recht op :
maximum 6 dagen inhaalrust krachtens het KB nr 213 van 26/09/1983, namelijk op 6, 7, 8, en 9 april, 2 en 3 november 2021 ;
en een maximum van 6 dagen inhaalrust krachtens de C.A.O. van 09/01/2020, namelijk op 12 november, 24 28, 29, 30, en 31 december 2021.
Deze inhaalrustdagen moeten aangegeven worden onder prestatiecode “12”. Zij worden in aanmerking genomen voor de bepaling van de prestatiebreuk (µ) gebruikt in het systeem van de geharmoniseerde bijdrageverminderingen en de µ(c) die tussenkomt in de berekening van de forfaitaire bijdrage voor het fonds van de bouw.
Gebruikersreglement voor ondernemingenVoorwaarden voor het hergebruikPersoonsgegevensCookiebeleidToegankelijkheidsverklaring
© socialezekerheid.be
```

### rsz-dmfa-working-time-codification p-004fa27709c85edffa295ae3 (context by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
search_nav
Zoekcriteria
Zoeken
Naar boven
```

### rsz-dmfa-declaration-method-worker-services p-9bec057797486e0c5c4d87d1 (context by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
Inhoudstafel
Manier van aangeven van de prestaties van de werknemers
Codering van de arbeidstijdgegevens
Hoe u de arbeidstijdgegevens uitdrukt, hangt af van de manier waarop uw werknemer is tewerkgesteld. Daarbij is er een essentieel onderscheid tussen deeltijds en voltijds tewerkgestelden.
```

### rsz-dmfa-declaration-method-worker-services p-8254ca668eb2ae2fdf0c7b3f (cited by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
De werknemer werkt voltijds
De arbeidstijd van voltijdse werknemers wordt enkel in dagen aangegeven.
Waar er dagen vermeld worden geldt niet langer de regel dat elke begonnen dag telt voor een volledige dag. In plaats daarvan wordt de arbeidstijd in volledige dagen uitgedrukt, maar in halve dagen afgerond.
Het is dus niet zo dat het aantal halve dagen wordt aangegeven, maar wel het aantal dagen tot op een halve dag precies.
Voorbeeld 1: een arbeider werkt in een kwartaal van 65 dagen gedurende 62 dagen; hij neemt verder ook 3 dagen vakantie.
In dat geval vermeldt u op de aangifte 62 dagen normale werkelijke arbeid en 3 dagen wettelijke vakantie.
Voorbeeld 2: een arbeider heeft in de loop van een kwartaal van 65 dagen twee keer een hele en drie keer een halve dag vakantie genomen. In dat geval geeft u op het einde van het kwartaal 61,5 dagen normale werkelijke arbeid en 3,5 dagen wettelijke vakantie aan.
```

### rsz-dmfa-declaration-method-worker-services p-b7713c094591d0f1aace4ebb (cited by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
De werknemer werkt deeltijds
In alle gevallen waarin de werknemer deeltijds werkt, wordt de arbeidstijd zowel in uren als in dagen uitgedrukt.
Dit (aangifte in uren én in dagen) geldt eveneens voor bepaalde voltijdse werknemers. Het gaat om werknemers
bij gedeeltelijke werkhervatting na ziekte of (arbeids)ongeval,
bij (gereglementeerde) onderbreking van de loopbaan (tijdskrediet, tijdelijke deeltijdse prestaties contractuele werknemers openbare sector),
werknemers bij tussenpozen (uitzendkrachten, tijdelijke arbeid, thuisarbeid),
werknemers met gelimiteerde prestaties,
seizoenarbeiders,
onthaalouders niet verbonden met een arbeidsovereenkomst,
werknemers bezoldigd met dienstencheques,
alle werknemers tewerkgesteld in de horeca en alle flexi-jobwerknemers.
Voorbeeld 1: een deeltijdse arbeider die elke dag 4 uur werkt heeft tijdens een kwartaal van 65 dagen 3 dagen (3 keer 4 uur) vakantie genomen. In dat geval vermeldt u op de aangifte 62 dagen normale werkelijke arbeid en 3 dagen wettelijke vakantie. Tevens vermeldt u het aantal uren normale werkelijke arbeid en het aantal vakantie-uren.
Voorbeeld 2: een deeltijdse arbeider die de ene week twee en de andere week drie volledige dagen werkt, heeft tijdens het kwartaal 1 hele en 3 halve dagen vakantie genomen en de rest (28 volledige dagen en 3 halve dagen) gewoon gewerkt. In dat geval vermeldt u op de aangifte 29,5 dagen normale werkelijke arbeid en 2,5 dagen wettelijke vakantie. Tevens vermeldt u het aantal uren normale werkelijke arbeid en het aantal vakantie-uren.
```

### rsz-dmfa-declaration-method-worker-services p-627a347b349d2ffca769b81d (context by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
De berekening van het aantal dagen
Als een (voltijdse of deeltijdse) werknemer zich op eenzelfde dag in twee toestanden bevindt die onder een verschillende prestatiecode moeten worden vermeld, dan geldt als regel dat u een zo juist mogelijk evenwicht tussen de verschillende codes moet vinden. Het niet naleven van deze handelwijze kan in bepaalde gevallen immers erge vertekeningen van de realiteit tot gevolg hebben, en dus rechtstreeks invloed hebben op de sociale rechten van de werknemers. Het nauwkeurigste resultaat verkrijgt u als u dit evenwicht op kwartaalbasis berekent. Wie dat verkiest mag deze berekening echter per betaalperiode doen.
Om dit evenwicht te vinden moet u uitgaan van het normaal aantal uren dat voor de werknemer met een halve dag overeenstemt. Dit aantal verkrijgt u door het aantal uren per week dat hij normaal moet presteren te delen door zijn arbeidsregime en dat resultaat door twee te delen. Voor een voltijdse werknemer in een regime van 38 uur per week verdeeld over vijf dagen is een halve dag dus 3 uur en 48 minuten (de helft van 38 gedeeld door 5), voor een voltijdse werknemer in een regime 38 uur per week verdeeld over vier dagen is een halve dag 4 uur en 45 minuten. Voor een deeltijdse werknemer die 19 uur per week werkt verdeeld over 5 dagen is een halve dag 1 uur en 54 minuten. Indien deze deeltijdse werknemer zijn 19 uur presteert door de ene week twee en de andere week drie dagen van 7 uur 36 te werken, dan is voor hem een halve dag 3 uur en 48 minuten (de helft van 19 gedeeld door 2,5).
Indien u het totaal aantal uren per prestatiecode deelt door het getal dat met een halve dag overeenstemt, verkrijgt u het aantal (halve) dagen per prestatiecode. De rest (= de onvolledige halve dagen) groepeert u onder de code die tijdens het kwartaal resp. de betaalperiode het meest voorkomt. Het aantal onder die code vermelde dagen stemt dus overeen met het maximum aantal werkbare dagen van het kwartaal, verminderd met het totaal van de dagen die onder een andere prestatiecode worden vermeld.
Voorbeelden
een voltijdse werknemer die werkt in een vijfdagenweekregeling (5 dagen van 7 uur 36 per week), komt met zijn werkgever overeen dat hij gedurende twee weken elke dag twee uren verlof zonder wedde neemt. Al de andere dagen werkt hij volledig. Een halve dag stemt voor hem overeen met 3 uur 48 minuten (de helft van 38 gedeeld door 5). Die twintig uren verlof zonder wedde komen in zijn geval dus overeen met 5,26 halve dagen (20 gedeeld door 3,8). Hij wordt aangegeven met 62,5 dagen normale werkelijke arbeid en 2,5 dagen verlof zonder wedde en met een arbeidsregime "5".
een deeltijdse werknemer (16 uur per week) werkt in een vierdagenweekregeling (3 dagen van 3 uur 30 en één dag van 5 uur 30). Hij komt met zijn werkgever overeen dat hij gedurende vijf weken telkens twee uur verlof zonder wedde neemt op de dag dat hij 5 uur 30 moet presteren. Een halve dag stemt voor hem overeen met 2 uren (de helft van 16 gedeeld door 4). Die tien uren verlof zonder wedde komen in zijn geval dus overeen met 5 halve dagen. Hij wordt aangegeven met 49,5 dagen normale werkelijke arbeid aan en 2,5 dagen verlof zonder wedde en met een arbeidsregime "4".
Voor een werknemer die werkt in een regeling waarin lange en korte dagen elkaar afwisselen mag u vertrekken van het uitgangspunt dat voor zover alle op een dag geleverde "prestaties" onder dezelfde code vallen, iedere dag voor één dag telt. Slechts in de zeer uitzonderlijke gevallen waarin deze manier van tellen een belangrijk verschil zou opleveren met een telling op basis van de normale duur van een dag, moet u op dezelfde manier als hierboven uitgelegd, een juister evenwicht zoeken tussen de codes.
Voorbeeld
een voltijdse arbeider die werkt in een vijfdagenweekregeling in een regime van 38 uur per week waarbij vier dagen 8 uur 30 en één dag (de vrijdag) 4 uur wordt gewerkt, neemt tijdens het kwartaal vijf vrijdagen verlof zonder wedde en werkt de andere dagen. Alhoewel de werknemer vijf "volledige" dagen niet komt werken, heeft hij slechts 20 uren niet gepresteerd. Aangezien de gemiddelde dagelijkse arbeidsduur 7 uur 36 minuten is, stemt twintig uren overeen met 5,26 halve dagen (zie hierboven). In dat geval geeft u 62,5 dagen normale werkelijke arbeid aan en 2,5 dagen verlof zonder wedde. Vasthouden aan het principe dat iedere dag voor één dag telt zou in dergelijke gevallen immers een te groot verschil opleveren tussen de werknemer in het voorbeeld, en een werknemer die vijf keer een namiddag verlof zonder wedde neemt op een dag dat hij de andere halve dag werkt.
```

### rsz-dmfa-declaration-method-worker-services p-ae3ee8ae9f93118457099083 (context by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
Vliegend personeel van een luchtvaartmaatschappij
Naast de dagen of uren zoals hierboven uiteengezet, moet u voor deze werknemers ook het aantal vluchtminuten vermelden. Ook een uitzendkantoor moet deze gegevens meedelen voor zijn vliegend personeel.
Dit geldt evenwel niet voor militairen die deel uitmaken van het vliegend personeel van Landsverdediging. Voor hen moet u deze zone niet invullen.
```

### rsz-dmfa-declaration-method-worker-services p-5ce85d3b6735a0c5001c4d2f (cited by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
De aangifte van inhaalrust
De wijze waarop meerprestaties aangegeven worden verschilt naargelang het gaat om recupereerbare meerprestaties, niet-recupereerbare meerprestaties of meerprestaties in het kader van een arbeidsduurvermindering.
De prestatiecodes die gebruikt worden zijn deze van normale werkelijke arbeid ( = prestatiecode 1) voor recupereerbare meerprestaties, niet-recupereerbare meerprestaties en meerprestaties in het kader van een arbeidsduurvermindering betaald op het moment van recuperatie.
Een specifieke prestatiecode moet gebruikt worden indien het gaat om meerprestaties in het kader van een arbeidsduurvermindering niet betaald op het moment dat de inhaalrust ervoor wordt opgenomen, maar indirect door de techniek van het verhoogde uurloon ( = prestatiecode 20).
Daarnaast bestaan er ook arbeidsduurverminderingsdagen die betaald (en aangegeven) worden door een fonds voor bestaanszekerheid. Deze dagen moeten door de werkgever aangeduid worden met prestatiecode 12.
```

### rsz-dmfa-declaration-method-worker-services p-453fb25f6e1352098676098d (cited by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
Meerprestaties die gerecupereerd worden (niet in het kader van een arbeidsduurvermindering):
Algemene regel:
Inhaalrust en het gewone loon ervoor moet u aangeven op het moment dat de inhaalrust opgenomen wordt en niet op het moment dat de meerprestaties geleverd worden. Dit kan dus in een ander kwartaal zijn (als beide binnen één kwartaal vallen maakt dat voor de kwartaalaangifte uiteraard geen verschil uit). Het gaat zowel over de prestatiecode 1 als de looncode 1.
Voorbeeld
Een werknemer met een vastgestelde contractuele arbeidsduur van 13 uren per week levert zijn prestaties op een variabele basis. Dit houdt in dat hij drukke werkweken van bijvoorbeeld 26 uren afwisselt met werkweken waarin hij niet presteert. Op jaarbasis wordt het contractueel vastgesteld aantal uren (13) gerespecteerd. Bovendien ontvangt de werknemer op het einde van elke betaalperiode hetzelfde loon, ongeacht de gepresteerde uren.
Een correcte aangifte houdt in dat u geen gebruik maakt van de zone verantwoording dagen maar de dagen inhaalrust en het eraan gekoppelde loon aangeeft in het kwartaal waarin de dagen worden opgenomen. De werknemer zal op die manier elk kwartaal worden aangegeven met het aantal uren per week vastgesteld in zijn contract (Q/S) en met het aantal dagen per week dat hij gemiddeld op jaarbasis zou werken.
Voorbeeld
Een deeltijdse werknemer werkt normaal 19 uren per week. In de maand juni is er echter abnormaal veel werk en komt hij met zijn werkgever overeen dat hij 4 weken van 25 uren zal werken (totaal 24 uren meerprestaties) en als compensatie in de maand juli gedurende 2 weken slechts 7 uren zal werken.
Hij wordt zowel voor juni (2de kwartaal) als voor juli (3de kwartaal) aangegeven met 19 uren per week code 1.
Het loon voor die 24 uren meerprestaties in juni wordt steeds vermeld op de aangifte van het derde kwartaal ongeacht wanneer het uitbetaald werd. Het spreekt voor zich dat de wetgeving deeltijdse arbeid gerespecteerd moet worden (o.a. bijhouden van het afwijkingsregister).
```

### rsz-dmfa-declaration-method-worker-services p-da04d50a4d342a35f339442b (context by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
Meerprestaties die niet gerecupereerd worden (niet in het kader van een arbeidsduurvermindering):
Als er meerprestaties geleverd worden, zonder dat deze gerecupereerd worden, dan vermeldt u de prestaties (dagen en, voor deeltijdsen en als deeltijds beschouwde voltijdsen, tevens uren) op de aangifte van het kwartaal waarin zij gepresteerd worden. In dergelijke gevallen verhoogt het aantal dagen aangegeven met prestatiecode 1 niet indien de meerprestaties geleverd worden op een dag dat er ook gewone prestaties zijn. Immers die dag wordt al aangegeven. Slechts als er meerprestaties geleverd worden op een dag dat er normaal niet gewerkt wordt (bv. de zaterdag) zal het aantal dagen verhogen.
Voor werknemers voor wie uren moeten worden aangegeven, verhogen deze uren meerprestaties het aantal uren meegedeeld met code 1.
```

### annual-holidays-royal-decree-1967 p-23da641cab9149f5d3e9fb50 (context by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
van 39 tot 47 3
van 20 tot 38 2
van 10 tot 19 1
van 0 tot 9 0
]1
Het totaal aantal normale werkelijke arbeidsdagen en gelijkgestelde dagen, bedoeld in artikel 36, wordt bepaald door de som van de dagen in elke tewerkstellingssituatie tijdens het vakantiedienstjaar, en omgezet in het standaardarbeidsstelsel van vijf dagen per week, vermenigvuldigd met de tewerkstellingsbreuk van de werknemer, volgens volgende formule :
A x 5/R x Q/S
*A : totaal aantal dagen omschreven in artikel 36 voor de in overweging genomen tewerkstellingssituatie;
*R : gemiddeld aantal dagen per week waarin de werknemer geacht wordt te werken op basis van zijn contract;
*Q : gemiddeld aantal uren per week waarin de werknemer geacht wordt te werken op basis van zijn contract;
*S : gemiddeld aantal uren per week waarin de voltijdse maatman van de werknemer geacht wordt te werken.
De resultaten van de verschillende tewerkstellingssituaties van een vakantiedienstjaar, uitgedrukt in dagen met twee decimalen, worden opgeteld.
Indien een werknemer tijdens éénzelfde vakantiedienstjaar volgens verschillende arbeidsstelsels tewerkgesteld werd, dan wordt enkel het eindresultaat afgerond. In zo'n geval zal er geen rekening gehouden worden met kleinere decimalen dan vijftig. In geval van decimalen, hoger dan of gelijk aan vijftig, zullen ze op basis van de hogere eenheid afgerond worden.
§ 2. De wettelijke vakantie mag geen vier weken overstijgen [2 , behalve in de gevallen van de overdracht voorzien bij artikel 64, 1°/1.]2.
----------
(1)<KB 2012-06-19/03, art. 2, 048; Inwerkingtreding : onbepaald , dat in werking treedt vanaf het vakantiedienstjaar 2012 - vakantiejaar 2013, wat betreft de vakantie bedoeld in artikel 3 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers>
(2)<KB 2023-02-08/08, art. 2, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-a3947e53321173d3d4dc5a2c (cited by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
Art. 36. <KB 2003-03-12/42, art. 8, 034; Inwerkingtreding : 01-01-2003> Voor de berekening van de duur van de vakantie, worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen van arbeidsonderbreking die voor de berekening van het vakantiegeld in aanmerking komen krachtens de artikelen 16 tot 19, de andere dagen afwezigheid waarvoor een loon verschuldigd is dat in aanmerking genomen wordt voor de berekening van de bijdragen voor de wettelijke vakantie en de dagen wettelijke vakantie, vakantie krachtens een algemeen verbindend verklaarde collectieve arbeidsovereenkomst, de bijkomende vakantie (, de dagen inhaalrust in de sector bouwbedrijf en de dagen inhaalrust in het kader van arbeidsduurvermindering). <KB 2004-06-22/31, art. 5, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje>
Afdeling II- Aanvullende vakantie der jeugdige arbeiders.
```

### annual-holidays-royal-decree-1967 p-2dea5fa6fff1957683c97cf1 (context by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
Art. 37. (Opgeheven) <KB 2001-06-13/32, art. 10, 032; Inwerkingtreding : 01-01-2001>
HOOFDSTUK IV. - <Ingevoegd bij KB 1992-12-17/41, art. 3, 015; Inwerkingtreding : 01-04-1993> Inzameling van de informatiegegevens.
```

### rsz-dmfa-declaration-method-worker-services p-bcc293263721ab70ed8da14f (cited by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
Inhaalrust in het kader van een arbeidsduurvermindering betaald op het moment van recuperatie:
De inhaalrustdagen moeten aangegeven worden op moment van recuperatie (prestatiecode 1 en looncode 1, behalve de inhaalrustdagen in de bouw, diamant en handel in brandstoffen waarvoor de werkgever een prestatiecode 12 moet gebruiken zonder een looncode).
De uren begrepen in de arbeidsduurvermindering moeten ook aangegeven worden op moment van prestatie (prestatiecode 1).
De Q/S is hetzelfde als vóór de arbeidsduurvermindering.
Voorbeeld
Een voltijdse werknemer werkt in een kwartaal met 65 arbeidsdagen in een systeem van arbeidsduurvermindering met inhaalrust betaald op moment van opname (40 uur per week effectief werken met 12 compensatierustdagen per jaar). In het kwartaal vallen 2 van die inhaalrustdagen. Daarenboven presteert de werknemer één week van 44 uren en hij recupereert die 4 uren meerprestaties niet.
Hij wordt aangegeven met 65 dagen prestatiecode 1 indien hij die 4 uren meerprestaties levert op dagen waarop hij ook andere prestaties levert.
Als hij die uren op een andere dag presteert, wordt hij aangegeven met 66 dagen code 1.
Als hij in uren moet worden aangegeven zal hij effectief 40 uur/week worden aangegeven.
Q/S = 40/40
```

### rsz-dmfa-declaration-method-worker-services p-afc91d7276e6cfc3a617924d (context by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
Inhaalrust in het kader van een arbeidsduurvermindering niet betaald op het moment van recuperatie:
Het gaat om inhaalrust in een systeem met een verhoogd uurloon (enkel in het kader van arbeidsduurverminderingsdagen).
De volgens de arbeidsduurvermindering te veel gepresteerde uren worden aangegeven op moment van recuperatie als inhaalrustdagen/uren met prestatiecode 20 (zonder looncode)
Het loon wordt aangegeven op moment van prestatie met looncode 1 (zonder prestatiecode)
Een percentage op jaarbasis moet vermeld worden.
Wanneer op eenzelfde dag een gedeelte valt onder prestatiecode 1 en een gedeelte onder pretstatiecode 20 gelden de algemene regels (totaal aantal uren per prestatiecode per kwartaal resp. betaalperiode omrekenen tot op de halve dag precies). Een dag waarop naast gewone prestaties, een aantal uren inhaalrust (andere dan systeem verhoogd uurloon) vallen, stelt geen bijzondere problemen, omdat beide 'prestaties' onder code 1 vermeld worden.
Voorbeeld
Een voltijdse werknemer werkt in een systeem van arbeidsduurvermindering met verhoogd uurloon (40 uur per week effectief werken met 12 compensatierustdagen per jaar). In het kwartaal vallen 2 van die inhaalrustdagen. Daarenboven presteert de werknemer één week van 44 uren en hij recupereert die 4 uren meerprestaties niet.
Hij wordt aangegeven met 63 dagen prestatiecode 1 en 2 dagen prestatiecode 20 indien hij die 4 uren meerprestaties levert op dagen waarop hij ook andere prestaties levert.
Als hij die uren op een andere dag presteert, wordt hij aangegeven met 64 dagen code 1 en 2 dagen code 20.
Als hij in uren moet worden aangegeven zal hij slechts 38 uur/week worden aangegeven. De teveel gepresteerde uren worden op een ander moment onder prestatiecode 20 aangegeven.
Het loon voor de volgens de arbeidsduurvermindering teveel gepresteerde uren wordt wel aangegeven tijdens het kwartaal.
Voor hem moet steeds het 'percentage van de bezoldiging op jaarbasis' (in zijn geval 104,84%) vermeld worden.
Q/S = 38/38
```

### pc124-cao-2020-01-09-working-time-reduction p-07887b5cc3591f2533e84a94 (cited by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
Neerlegging-Dépôt: 15/01/2020
Regist.-Enregistr.: 03/03/2020
W: 157426/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 9 januari 2020 CCT du 9 janvier 2020
Arbeidsduurvermindering Réduction de la durée du travail
Hoofdstuk 1 - Toepassingsgebied Chapitre 1er - Champ d'application
```

### pc124-cao-2020-01-09-working-time-reduction p-2161587aef55eb3f40638313 (context by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
Artikel 1. Deze cao is van toepassing op de Article 1er. La présente CCT s'applique aux
werkgevers van de ondernemingen die onder het employeurs des entreprises ressortissant à la
Paritair Comité voor het Bouwbedrijf ressorteren en Commission paritaire de la Construction et aux
op de arbeiders die zij tewerkstellen. ouvriers qu'ils occupent.
In deze cao verstaat men onder: Dans cette CCT, on entend par:
arbeiders: de arbeiders en arbeidsters; ouvriers: les ouvriers et les ouvrières;
Constructiv: het fonds voor bestaanszekerheid Constructiv: le fonds de sécurité d'existence
opgericht voor de sector van het bouwbedrijf institué pour le secteur de la construction (CP
(PC 124). 124).
Deze cao is eveneens van toepassing op de Cette CCT s'applique également aux intérimaires
uitzendkrachten tewerkgesteld bij een onderneming occupés chez une entreprise visée à l'alinéa 1er, et
bedoeld in het ie lid, en op het uitzendkantoor dat aux agences d'intérim qui les mettent à disposition.
hen ter beschikking stelt.
Hoofdstuk 2 - Arbeidsduurvermindering Chapitre 2 - Réduction de la durée du
travail
```

### pc124-cao-2020-01-09-working-time-reduction p-75b8351e8a59cd332aa751e4 (cited by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
Artikel 2. Onverminderd het aantal rustdagen Article 2. Sans préjudice du nombre de jours de
vastgesteld in toepassing van artikel 2 van het repos fixé en application de l'article 2 de l'arrêté
koninklijk besluit nr. 213 van 26 september 1983 royal n° 213 du 26 septembre 1983 relatif à la durée
betreffende de arbeidsduur in de ondernemingen du travail dans les entreprises ressortissant à la
die onder het Paritair Comité voor het Bouwbedrijf Commission paritaire de la Construction, les
ressorteren, hebben de bij artikel 1 bedoelde ouvriers visés à l'article 1er ont droit à 6 jours de
arbeiders recht op 6 rustdagen voor 2021 en op 6 repos pour 2021 et à 6 jours de repos pour 2022.
rustdagen voor 2022.
Deze rustdagen moeten genomen worden op de Ces jours de repos doivent être pris aux dates
volgende data: suivantes:
Voor 2021: Pour 2021 :
Vrijdag 12 november 2021; Le vendredi 12 novembre 2021 ;
Vrijdag 24 december 2021; Le vendredi 24 décembre 2021 ;
Dinsdag 28 december 2021; Le mardi 28 décembre 2021 ;
Woensdag 29 december 2021; Le mercredi 29 décembre 2021 ;
Donderdag 30 december 2021 ; Le jeudi 30 décembre 2021 ;
Vrijdag 31 december 2021. Le vendredi 31 décembre 2021.
cao arbeidsduurvermindering 2021-2022 -09/01/2020 - CCT Réduction de la durée de travai12021-2022 - 1
Voor 2022: Pour 2022 :
Maandag 31 oktober 2022; Le lundi 31 octobre 2022 ;
```

### pc124-cao-2020-01-09-working-time-reduction p-25a33495559ec3f574892572 (cited by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
Woensdag 2 november 2022; Le mercredi 2 novembre 2022 ;
Dinsdag 27 december 2022; Le mardi 27 décembre 2022 ;
Woensdag 28 december 2022; Le mercredi 28 décembre 2022 ;
Donderdag 29 december 2022; Le jeudi 29 décembre 2022 ;
Vrijdag 30 december 2022. Le vendredi 30 décembre 2022.
```

### pc124-cao-2020-01-09-working-time-reduction p-bf4d18eb7e13ac06d74edd46 (context by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
Artikel 3. Het is verboden de bij artikel 1 bedoelde Article 3. " est interdit d'occuper des ouvriers visés
arbeiders gedurende de bij artikel 2 bepaalde à l'article 1er pendant les jours de repos prévus par
rustdagen tewerk te stellen. l'article 2.
In afwijking van dit verbod mogen de arbeiders Par dérogation à cette interdiction, ces ouvriers
gedurende deze rustdagen worden tewerkgesteld: peuvent être occupés pendant ces jours de repos:
1° Wanneer de ondernemingen waarin ze 1° Lorsque les entreprises dans lesquelles ils sont
tewerkgesteld zijn, gewoonlijk een periode van occupés connaissent habituellement une
intense activiteit kennen op het ogenblik van de période d'intense activité à l'époque de l'octroi
toekenning van de rustdagen; des jours de repos;
2° Wanneer zij belast zijn met de klantendienst bij 2° Lorsqu'ils sont chargés du service à la clientèle
handelaars in bouwmaterialen, met des négociants en matériaux de construction, à
uitzondering van het vervoer; l'exclusion du transport ;
3° In de gevallen waar arbeid op zondag is 3° Dans les cas où le travail est autorisé le
toegestaan bij artikel 12 van de Arbeidswet van dimanche en vertu de l'article 12 de la loi du 16
16 maart 1971. mars 1971 sur le travail.
```

### pc124-cao-2020-01-09-working-time-reduction p-9078123cf091b07423159527 (context by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
artikel 3, tweede lid, 2° en 3°. de l'article 3, alinéa 2, 2° et 3°.
Bij beëindiging van de arbeidsovereenkomst, moet Lorsque le contrat de travail prend fin, l'employeur
de werkgever het aantal niet-toegekende doit mentionner sur le certificat de chômage
inhaalrustdagen vermelden op het bewijs van complet C4 le nombre de jours de repos
volledige werkloosheid C4. compensatoire qui n'ont pas été octroyés.
cao arbeidsduurvermindering 2021-2022 -09/01/2020 - CCT Réduction de la durée de travai12021-2022 - 2
```

### pc124-cao-2020-01-09-working-time-reduction p-9cf155da8b0086aeb7d82a8f (cited by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
Artikel 5. § 1. De in artikel 2 bedoelde rustdagen Article 5. § 1. Les jours de repos visés à l'article 2
schorsen de uitvoering van de suspendent l'exécution du contrat de travail et
arbeidsovereenkomst en geven recht op een donnent droit à une indemnité forfaitaire
dagelijkse forfaitaire vergoeding die gelijk is aan de quotidienne égale à l'allocation de chômage,
werkloosheidsuitkering, vermeerderd met de augmentée de l'allocation complémentaire de
aanvullende werkloosheidsuitkering die door chômage octroyée par Constructiv.
Constructiv wordt toegekend.
```

### pc124-cao-2020-01-09-working-time-reduction p-7668ae8917c1e83b797a9110 (cited by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
§ 2. Deze vergoeding valt ten laste van Constructiv § 2. Cette indemnité est à charge de Constructiv et
en wordt betaald door de organisaties die deze cao est payée par les organisations signataires de cette
ondertekenen en door de Patronale Dienst bedoeld CCT et par l'Office patronal visé à l'article 12 des
bij artikel 12 van de statuten van Constructiv, aan statuts de Constructiv, aux ouvriers qui, à la date du
de arbeiders die op datum van de rustdag door een jour de repos, sont liés par un contrat de travail à un
arbeidsovereenkomst gebonden zijn aan een bij employeur visé à l'article 1er.
```

### pc124-cao-2020-01-09-working-time-reduction p-04495b5fb58aa3b3fdea716c (context by lk-ab73aeef-314d-4919-ba48-1c6ebc06a9f1)

```text
artikel 1 bedoelde werkgever.
```

### rsz-checkinatwork-who-registers p-38872d2e908bcb3b8ed23e19 (context by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Zelfstandigen
Zelfstandigen die als onderaannemer bouwwerkzaamheden (met uitzondering van schoonmaakwerkzaamheden) of activiteiten in de vleessector uitvoeren, moeten worden geregistreerd. De regels die gelden voor werknemers gelden ook voor hen. Zij spreken met hun medecontractanten af wie de registratie doet. Zij kunnen:
zichzelf registreren, als dat zo afgesproken is met de opdrachtgever, of
de registratie door hun opdrachtgever nakijken in de onlinedienst Checkinatwork.
```

### rsz-checkinatwork-who-registers p-ece70ab99569aedae306df63 (cited by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Interimwerknemers
Voor de melding van werken 30bis is het uitzendbureau onderaannemer van de onderneming die van de interimwerknemers gebruik maakt.
De onderneming die van de interimwerknemer gebruik maakt, moet zijn aanwezigheid aangeven. De band tussen de werknemer zelf, het uitzendbureau en de onderneming die van de interimwerknemer gebruikt maakt, wordt vastgesteld op basis van de Dimonagegevens van de werknemer.
```

### rsz-checkinatwork-who-registers p-04c412ac08a22063bc698f3a (context by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Buitenlandse werknemers en zelfstandigen
```

### rsz-ciao-who p-487602b358727ca124d4c4dc (context by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Fouten in de registratie melden
Neem binnen de 30 dagen na de registratiedatum contact op met de RSZ om wijzigingen aan registraties van uw eigen personeel aan te vragen. U moet daarbij ook de nodige bewijsstukken leveren.
```

### rsz-ciao-who p-1a5c618601d342f94901b74c (cited by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten, en stagiairs gebruiken Check in and out at work om:
zichzelf onmiddellijk en ter plaatse te registreren, en
hun eigen registraties te raadplegen.
Zelfstandigen die beroep doen op onderaannemers zijn gebonden aan dezelfde regels als werkgevers.
Organisaties die gebruik maken van een uitzendkracht moeten het registratiemiddel ter beschikking stellen aan die uitzendkracht, en/of de registratiemethode contractueel vastleggen.
```

### rsz-ciao-who p-bfa84f645166527572e18812 (context by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Fouten in de registratie melden
Werknemers die een fout zien in hun registratie, moeten die binnen de 30 dagen na de registratiedatum aan hun werkgever melden.
Zelfstandigen nemen contact op met de RSZ voor eventuele wijzigingen in hun registraties.
```

### workinginbelgium-check-in-and-out-at-work p-d3a1b710f41ddb664565ce87 (context by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Fouten in de registratie melden
Neem binnen de 30 dagen na de registratiedatum contact op met de RSZ om wijzigingen aan registraties van uw eigen personeel aan te vragen. U moet daarbij ook de nodige bewijsstukken leveren.
```

### workinginbelgium-check-in-and-out-at-work p-bf05d542fc380a6c0278a3ad (cited by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs die bepaalde schoonmaakactiviteiten uitvoeren, moeten het begin en het einde van hun activiteiten op de werkplaats registreren. Ook hun rustpauzes moeten ze aangeven.
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs die bepaalde andere werken in onroerende staat uitvoeren, zullen hun aankomst op en hun vertrek van de werkplaats moeten registreren. Hun rustpauzes zullen niet geregistreerd moeten worden.
Zij gebruiken Check in and out at work om:
zichzelf onmiddellijk en ter plaatse te registreren, en
hun eigen registraties te raadplegen.
Zelfstandigen die beroep doen op onderaannemers zijn gebonden aan dezelfde regels als werkgevers.
Organisaties die gebruik maken van een uitzendkracht moeten het registratiemiddel ter beschikking stellen aan die uitzendkracht, of de registratiemethode contractueel vastleggen.
```

### workinginbelgium-check-in-and-out-at-work p-1150bcaaffdd114b7255fb08 (context by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Fouten in de registratie melden
Werknemers die een fout zien in hun registratie, moeten die binnen de 30 dagen na de registratiedatum aan hun werkgever melden.
Zelfstandigen nemen contact op met de RSZ voor eventuele wijzigingen in hun registraties.
```

### rsz-ciao-employer-page p-c43acfdf6305fef06f305ec1 (context by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd, lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
inhoud
Wat houdt de registratie in Check in and out at work precies in?
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Aanwezigheidsregistratie voor schoonmaakactiviteiten
```

### rsz-ciao-employer-page p-0641e6d451465f0caf204963 (cited by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd, lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Wat houdt de registratie in Check in and out at work precies in?
De verantwoordelijkheid voor de registratie ligt zowel bij u als ondernemer die iemand aan het werk zet, als bij de persoon die het werk uitvoert.
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. De registratie kan niet op voorhand gebeuren.
Er zijn twee soorten registraties: in en out. Het moment waarop de registraties precies moeten gebeuren, zal afhangen van het werk dat wordt uitgevoerd.
```

### rsz-ciao-employer-page p-1bf8629313e90e92cfb2937d (cited by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd, lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Vanaf 1 april 2027 wordt deze verplichte aanwezigheidsregistratie uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton, voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag, exclusief btw, gelijk is aan of hoger is dan 500.000 euro.
Er zal een ‘in’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert op de werkplaats aankomt. Er zal een ‘out’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert de werkplaats verlaat. Rustpauzes moeten niet geregistreerd worden.
```

### rsz-checkinatwork-rest-user-guide-1-4 p-c8d11dd9ba88f9340595c091 (context by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
▪ “403 forbidden”
▪ Meer info is beschikbaar op : Additional guidelines for calling REST APIs |
REST Documentation
o 500: er heeft zich een onbeheerde fout voorgedaan, de aanwezigheidsregistraties zijn niet
aangemaakt.
Versie 1.4 10
Raadpleging
Er zijn twee methoden om de aanwezigheidsregistraties te raadplegen:
• Op basis van een ID, om de informatie van een specifieke aanwezigheid te krijgen
(/presenceRegistrations/{id}), en
• Op basis van zoekcriteria, om de aanwezigheden op te lijsten die overeenkomen met de genoemde
criteria (/presenceRegistration/search).
Een gebruiker van de webservices zal altijd worden geassocieerd met de werkgever die het certificaat bezit.
Daarom zal de raadpleging van de aanwezigheidsregistraties beperkt zijn tot de registraties voor deze
werkgever, of zijn keten van onderaannemers.
Zoals eerder vermeld, zal het veld remarks leeg zijn bij het aanmaken van de registraties. Het is dus
noodzakelijk om te wachten tot Check in and out at work de opmerkingen heeft verwerkt vooraleer ze te
proberen raadplegen.
Verwerkingstermijnen
Om onnodige belasting van de PresenceRegistration-webservice te voorkomen, is het essentieel om rekening
```

### rsz-checkinatwork-rest-user-guide-1-4 p-eddac79f3e0d35030fcc88b6 (cited by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
te houden met de volgende informatie :
• Na registratie krijgt elke aanwezigheidsregistratie onmiddellijk een geldigheidsstatus toegekend.
Deze status kan één van de volgende waarden aannemen:
• PENDING: de aanwezigheidsregistratie werd aangemaakt, maar nog niet verwerkt. De lijst
met opmerkingen is momenteel leeg, maar kan nog wijzigen na verdere controles.
• VALIDATED: de aanwezigheidsregistratie werd verwerkt zonder dat opmerkingen werden
gegenereerd. De lijst met opmerkingen blijft leeg en er zullen geen bijkomende
opmerkingen meer worden berekend.
• FAILED: betekent dat de registratie werd verwerkt maar dat één of meerdere opmerkingen
werden vastgesteld tijdens de controles. Een status FAILED betekent niet dat de
aanwezigheidsregistratie werd geweigerd. De registratie blijft geldig en kan geraadpleegd
worden.
Wat betekent de geldigheid ("validity") "failed" precies?
De status "failed" geeft aan dat de aanwezigheidsregistratie met succes werd opgeslagen door de RSZ.
Tijdens de daaropvolgende controles werden echter één of meerdere opmerkingen gegenereerd. Deze
opmerkingen zijn beschikbaar in de eigenschap "remarks". De aanwezigheidsregistratie blijft opgeslagen
en raadpleegbaar, ook wanneer de status "failed" is.
• Het kan een probleem zijn met de Dimona-aangifte. In dit geval moet het probleem worden
opgelost in de 'Dimona'-applicatie. Wanneer dit probleem is opgelost in Dimona, zal dit worden
weergegeven in Check in and out at work (zie het volgende punt "Batch").
```

### rsz-checkinatwork-rest-user-guide-1-4 p-dbd65c389457370263d6b869 (cited by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Versie 1.4 11
• Het kan een probleem zijn met de aangifte in Catena. Dit moet in Catena opgelost worden.
Bijvoorbeeld, de opmerking "12. De onderneming heeft geen contract in Catena". Als u een
aangevende ondernemer bent, betekent dit dat een werker van een onderneming die niet is
aangegeven in Catena, voor uw aangifte heeft gewerkt. In dit geval moet de aangifte in Catena zo
snel mogelijk aangepast worden.
• Het kan ook een probleem zijn met het gebruik van Check in and out at work door uw werkers.
Bijvoorbeeld, de opmerking "21. Ontbrekende registratie OUT" betekent dat twee opeenvolgende
‘IN’-registraties voor deze werker werden ontvangen.
De opmerkingen
Dit zijn de verschillende mogelijke opmerkingen. Raadpleeg titel 3 van het document met procedures bij
technisch defect, nalatigheid of vergissing om te weten te komen welke actie u moet ondernemen.
Code van de opmerking Benaming
CAW_1 Er bestaat geen relatie tussen de werknemer en de
onderneming
CAW_2 De relatie tussen de werker en de onderneming is niet
meer actief
CAW_3 De onderneming is geen werkgever of zelfstandige
CAW_4 De onderneming bestaat niet
CAW_5 De geregistreerde persoon is geen houder van een
```

### rsz-checkinatwork-rest-user-guide-1-4 p-8570e9f1a7a71062027cf3ef (context by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
wettelijke functie voor deze onderneming
CAW_6 Er bestaat geen Limosa voor deze identificatie
CAW_7 Limosa bestaat maar is niet actief
CAW_8 Geen Limosa voor dit INSZ-BIS
CAW_9 Geen actieve Limosa voor dit INSZ-BIS
CAW_10 De aangifte in Catena bestaat niet voor deze
identificatie
CAW_11 De aangifte in Catena bestaat maar is niet actief
CAW_12 De onderneming heeft geen contract in Catena
CAW_14 Een gelijkaardige registratie bestaat al
CAW_15 INSZ is onbekend
Versie 1.4 12
Code van de opmerking Benaming
CAW_16 De werkgever is inactief in het repertorium
CAW_17 Contract is inactief in Catena
CIAO_21 Twee of meer IN's na elkaar
CIAO_22 Twee of meer OUT's na elkaar
CIAO_24 OUT zonder dat er in de 24 uur voordien een IN was
CIAO_25 Geen GPS-coördinaten
CIAO_32 Termijn voor ontvangst van de registratie
```

### rsz-checkinatwork-faq-2025-10-15 p-b110ea43f6575c2a46fbc045 (context by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
• Het nummer van de aangifte van werken
• Het type registratie IN of OUT.
20 Moet een werkgever een smartphone voorzien?
De keuze voor het registratiemiddel ligt bij de aannemer. Als de aannemer kiest voor registratie via
een smartphone, moeten hierover duidelijke afspraken worden gemaakt met de werknemer. De
afspraken kunnen vastgelegd worden in het arbeidsreglement of arbeidscontract. De werkgever kan
de smartphone verstrekken, maar werknemers kunnen ook hun eigen smartphone gebruiken. Als de
werknemer zijn eigen smartphone gebruikt, heeft hij recht op een vergoeding van 7 euro (zie
Collectieve Arbeidsovereenkomst). Als de werknemer niet akkoord gaat met de afspraken en zijn
eigen smartphone weigert te gebruiken, heeft hij geen recht op deze vergoeding.
21 Kan de werkgever de registraties doen van zijn personeel?
Nee, de personeelsleden die onderhouds- of schoonmaakwerken van onroerende goederen
verrichten moeten zichzelf registreren in CIAO bij aanvang van de activiteiten en de rustpauze en aan
het einde van de activiteiten en de rustpauze.
22 Is het verplicht om de QR-code op de werkplek te plaatsen?
Nee, het is niet verplicht om de QR-code op de werkplek te afficheren, mits er een andere methode
beschikbaar is voor de registratie van activiteiten, zoals een badge via de webservice of een URL.
23 Kan je de QR-code van CheckinatWork (CAW) gebruiken om je te registreren in Check IN and OUT
at work (CIaO)?
Nee, de QR-codes die worden gegenereerd voor CAW en CIaO zijn niet dezelfde. Als je onderhouds-
```

### rsz-checkinatwork-faq-2025-10-15 p-9373eed659b2de95b7ed0bdf (cited by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
of schoonmaakactiviteiten van onroerende goederen uitvoert dan moet je de CIaO QR-code
gebruiken.
24 Moeten hoofdaannemers en onderaannemers hetzelfde registratiemiddel gebruiken?
Nee, de hoofdaannemer en de onderaannemers mogen verschillende registratiemethodes
gebruiken, mits deze methoden gelijkwaardige waarborgen bieden en het begin en einde van de
activiteiten correct worden geregistreerd. Het is belangrijk dat de afspraken hierover schriftelijk
worden vastgelegd, bijvoorbeeld in contracten.
25 Wie voorziet het registratiemiddel voor tijdelijke werknemers, uitzendkrachten of ter beschikking
gestelde werknemers?
De onderneming die gebruik maakt van de tijdelijke werknemers, uitzendkrachten of ter beschikking
gestelde werknemers voorziet het registratiemiddel.
5
26 Welk ondernemingsnummer moeten tijdelijke werknemers, uitzendkrachten en ter beschikking
gestelde werknemers gebruiken in CIaO?
Tijdelijke werknemers, uitzendkrachten en ter beschikking gestelde werknemers gebruiken het
ondernemingsnummer van het uitzendkantoor waarvoor ze werken. De onderneming die gebruikt
maakt van deze werknemers organiseert echter het gebruik van het registratiemiddel en volgt de
registraties op.
27 Kunnen er op één locatie meerdere registratiemiddelen worden gebruikt?
Ja, het is mogelijk om op één locatie meerdere registratiemiddelen te gebruiken. Verschillende
```

### rsz-checkinatwork-faq-2025-10-15 p-7ea66b0ef22f0889aa2ba239 (context by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
aannemers en onderaannemers kunnen elk hun eigen methode toepassen, zolang dit gebeurt
volgens de onderlinge afspraken en geldende regelgeving.
28 Hoe kan ik meerdere locaties ingeven in CIaO?
Voor werknemers die werken op meerdere locaties hebben we enkele pragmatische oplossingen
uitgewerkt die afhankelijk zijn van de situatie waarin de werknemer zich bevindt. Bekijk de
pragmatische oplossingen op onze portaalsite.
29 Waar kan ik de CIaO-applicatie downloaden?
CIaO is een online webservice. Er hoeft geen app te worden gedownload. Werknemers kunnen de QR-
code scannen of een URL gebruiken om toegang te krijgen tot de toepassing via deze link. Werkgevers
kunnen de managementapplicatie gebruiken via de portaalsite van de sociale zekerheid om de
aanwezigheidsregistraties in te kijken.
30 Moeten werknemers hun locatie via GPS delen?
Nee, locatiebepaling via GPS is niet verplicht. Werknemers kunnen kiezen tussen automatische
locatiebepaling of het handmatig invoeren van een adres. Werkgevers en werknemers kunnen
onderling schriftelijke afspraken maken waarin de werknemer akkoord gaat met locatiebepaling via
GPS.
31 Wat is de noodprocedure bij systeemstoringen?
Indien de systemen (webservice en/of eigen applicatie) niet werken, is er een noodprocedure
beschikbaar op de portaalsite van de sociale zekerheid.
32 Hoe moet ik een QR-code aanmaken om de CIaO registraties te kunnen uitvoeren?
```

### welfare-act-1996 p-fd58771d2eff8f8c5d5849a5 (context by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Art. 31septies.[1 Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van [3 een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit&#1097; bedoeld in artikel 41 van voormelde wet]3, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :
1° elke persoon bedoeld in artikel 31bis, § 1,eerste lid : voor zijn eigen prestaties;
2° de opdrachtgever : voor zijn bouwplaats;
3° het openbaar bestuur : bij een overheidsopdracht;
4° de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
5° de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
6° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 12, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 10, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 128, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-47634b600e5998c07f35c260 (cited by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Art. 31octies. [1 De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van deze afdeling berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 13, 026; Inwerkingtreding : 01-04-2014>
Afdeling 5. [1 - Coördinatiestructuur]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 14, 026; Inwerkingtreding : 01-04-2014>
```

### welfare-act-1996 p-759e811ed8ffedaf490a8bdf (context by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Art. 32. De Koning bepaalt vanaf welke omvang van de bouwplaats, een coördinatiestructuur op de bouwplaats wordt opgericht.
Hij bepaalt eveneens, rekening houdend met de omvang van de bouwplaats en de risicograad, de voorwaarden en de nadere regelen betreffende de instelling van deze coördinatiestructuur op de bouwplaats.
HOOFDSTUK Vbis.[1 - Bijzondere bepalingen betreffende de preventie van psychosociale risico's op het werk, waaronder stress, geweld, pesterijen en ongewenst seksueel gedrag op het werk.]1
----------
(1)<W 2014-02-28/21, art. 4, 029; Inwerkingtreding : 01-09-2014>
Afdeling 1. [1 - Algemeenheden.]1
----------
(1)<W 2014-02-28/21, art. 5, 029; Inwerkingtreding : 01-09-2014>
Onderafdeling 1. [1 - Definitie van psychosociale risico's op het werk.]1
----------
(1)<Ingevoegd bij W 2014-02-28/21, art. 6, 029; Inwerkingtreding : 01-09-2014>
```

### welfare-act-1996 p-d8919dc1c0c81555db9cadb4 (cited by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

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

### welfare-act-1996 p-8e9bd7ac6be1801242e271d9 (cited by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Art. 31sexies.[1 § 1. Elke persoon bedoeld in artikel 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk [3 ...]3 zijn aanwezigheid op de bouwplaats te registreren.
§ 2. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, wie verantwoordelijk is voor de aflevering van het registratiemiddel voor de andere personen.
De Koning bepaalt ook, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
[3 Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.]3
§ 3. [3 ...]3]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 11, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 9, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 127, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (context by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (cited by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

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

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (context by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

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

### temporary-work-act-1987 p-ec9736e0e062a0560d9ca04b (context by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Art. 18.[1 Wanneer de uitzendkracht vanuit een ander land ter beschikking wordt gesteld aan een gebruiker gevestigd in Belgi�, informeert de gebruiker het uitzendkantoor, via geschrift op papier of op elektronische wijze, van de arbeids-, en tewerkstellingsvoorwaarden die van toepassing zijn in zijn onderneming en die betrekking hebben op de arbeidstijd, overwerk, pauze, rusttijden, nachtarbeid, vakantie, feestdagen, loon, bescherming van zwangere vrouwen en moeders tijdens de lactatie, bescherming van kinderen en jongeren, gelijke behandeling van mannen en vrouwen en alle maatregelen ter bestrijding van discriminatie op grond van geslacht, ras of etnische afstamming, godsdienst of overtuiging, handicap, leeftijd of seksuele geaardheid.]1
----------
(1)<W 2020-06-12/05, art. 13, 030; Inwerkingtreding : 30-07-2020>
Afdeling 3. - Verplichtingen van de gebruiker.
```

### temporary-work-act-1987 p-fc06f506f0299ed63b7d6473 (cited by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Art. 19.Gedurende de periode waarin de uitzendkracht bij de gebruiker werkt staat deze in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk.
[1 Voor de toepassing van het eerste lid, worden de bepalingen die betrekking hebben op de bestrijding van discriminatie, de gelijke behandeling van mannen en vrouwen, de arbeidsduur, de feestdagen, de zondagsrust, de vrouwenarbeid, de moederschapsbescherming, de bescherming van zogende moeders, de arbeid van jeugdige personen, de nachtarbeid, de arbeidsreglementen, de bepalingen inzake het toezicht op de prestaties van de deeltijdse werknemers zoals bepaald in de artikelen 157 tot 169 van de programmawet van 22 december 1989, [2 de bepalingen inzake het toezicht op de prestaties van de flexi-jobwerknemers zoals bepaald in artikel 24 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, de bepalingen inzake het bijhouden van een register voor werktijdregeling in de ondernemingen die onder het Paritair Comit� voor het hotelbedrijf ressorteren, de bepalingen inzake het bijhouden van de overeenkomst voor een tewerkstelling van student die men tewerkstelt op de plaats waar de student is tewerkgesteld en inzake het treffen van de nodige maatregelen opdat de overeenkomst voor tewerkstelling van deze student te allen tijde ter beschikking van de met het toezicht belaste ambtenaren en beambten wordt gehouden]2 de gezondheid en de veiligheid van de werknemers, alsmede de salubriteit van het werk en van de werkplaatsen, beschouwd als bepalingen die gelden op de plaats van het werk.]1
De Koning kan, na advies van het Paritair Comit� voor de uitzendarbeid en voor wat de bepalingen betreft inzake de gezondheid en de veiligheid van de werknemers, evenals inzake de salubriteit van het werk en van de werkplaatsen na advies van de Hoge Raad voor veiligheid, gezondheid en verfraaiing van de werkplaatsen :
1� de in het tweede lid vermelde opsomming wijzigen of aanvullen;
2� bepalen welke de verplichtingen van genoemde wetgevingen zijn die respectievelijk op de gebruiker en op het uitzendbureau rusten.
----------
(1)<W 2012-07-09/04, art. 4, 016; Inwerkingtreding : 05-08-2012>
(2)<W 2024-05-15/19, art. 133, 033; Inwerkingtreding : 01-07-2024>
```

### temporary-work-act-1987 p-e58adcbb4e3ad1f76b2dec2d (context by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Art. 20.De gebruiker en de uitzendkracht worden beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd wanneer :
1� de gebruiker doorgaat met de tewerkstelling van een uitzendkracht terwijl het uitzendbureau hem kennis heeft gegeven van zijn beslissing die werknemer terug te trekken;
2� de gebruiker een uitzendkracht tewerkstelt in strijd met de bepalingen van de artikelen 21 en 23.
[1 3� de gebruiker foutieve informatie doorgeeft aan het uitzendbureau omtrent het aantal verschillende uitzendkrachten dat met toepassing van artikel 1, � 1bis te zijner beschikking werd gesteld voor de invulling van eenzelfde vacante betrekking, waardoor het maximaal aantal verschillende uitzendkrachten wordt overschreden dat krachtens artikel 1, � 5bis mag worden ter beschikking gesteld voor deze vacante betrekking.]1
----------
(1)<W 2013-06-26/04, art. 5, 018; Inwerkingtreding : 01-09-2013>
```

### welfare-act-1996 p-08e7192b9c52777d0f568d10 (context by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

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

### presence-registration-act-2013-12-08 p-bd136e3cdc14d2d1361e6f8d (context by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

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

### presence-registration-act-2013-12-08 p-4f62e14a21f716067c3ed15c (cited by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Art. 10. In dezelfde afdeling 4, wordt een artikel 31quinquies ingevoegd, luidende :
"Art. 31quinquies. Elke aannemer en elke onderaannemer zorgt er voor dat de in artikel 31ter, § 2, eerste lid, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank.
Elke aannemer of onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
Elke aannemer en elke onderaannemer zorgt er voor dat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, wordt geregistreerd, vooraleer deze bouwplaats te betreden.
De Koning kan, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, de maatregelen bedoeld in het tweede lid nader bepalen.".
```

### presence-registration-act-2013-12-08 p-91d278f8b0e1fb6715456796 (context by lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd)

```text
Art. 11. In dezelfde afdeling 4 wordt een artikel 31sexies ingevoegd, luidende :
"Art. 31sexies. § 1. Elke persoon bedoeld in artikel 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk en dagelijks zijn aanwezigheid op de bouwplaats te registreren.
§ 2. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, wie verantwoordelijk is voor de aflevering van het registratiemiddel voor de andere personen.
De Koning bepaalt ook, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
§ 3. Indien de registratie gebeurt op een andere plaats dan de bouwplaats, is § 1 niet van toepassing.
In dat geval treffen de in § 2, eerste tot derde lid bedoelde personen de nodige maatregelen opdat deze registratie daadwerkelijk gebeurt en dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats.
De minister van Werk controleert of de registratie dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats."
```

### rsz-royal-decree-1969 p-52573a8ddf3aefc1ef19bf42 (cited by lk-c26bff5b-7b49-4d24-9548-fb84f698308f, lk-efcbca33-67b6-4dd6-be8c-bef67414e55c; excerpt; retrieve the complete passage with source.passages)

```text
[... 1848 characters before]
etaalde bedragen, met uitzondering van de aanvullende bedragen die bepaald zijn bij nationale collectieve arbeidsovereenkomsten die voor 31 december 1974 in paritair comité zijn gesloten, en de bedragen die betaald worden aan de begunstigden bedoeld in de collectieve arbeidsovereenkomst van 7 juni 2006, afgesloten in het nationaal paritair comité voor de sport, betreffende het vakantiegeld van de betaalde voetballer, ten belope van het deel van de daarin vermelde vergoeding dat het wettelijk dubbel vakantiegeld overschrijdt.]21
[4 Met afwijking van artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, wordt als loon beschouwd, de vergoeding die rechtstreeks of onrechtstreeks door de werkgever in deze arbeidsovereenkomst, wordt betaald, aan de werknemer in deze arbeidsovereenkomst, ingevolge een binnen een termijn van 12 maanden na het einde van de arbeidsovereenkomst gesloten overeenkomst op grond waarvan de vroegere werknemer zich ertoe verbindt om geen personeel of zelfstandige medecontractanten af te werven van zijn vroegere werkgever hetzij in eigen naam en voor eigen rekening hetzij in naam en voor rekening van één of meerdere derden, en/of zich ertoe verbindt om geen soortgelijke activiteiten uit te oefenen als dewelke hij uitoefende bij zijn vroegere werkgever, hetzij door zelf een onderneming uit te baten, hetzij door in dienst te treden van een concurrerende werkgever.]4
§ 2. Met afwijking van voornoemd artikel 2, eerste lid, worden niet als loon aangemerkt :
1° [de sluitingsvergoeding ten belope van een bedrag toegekend aan de werknemer per jaar anciënniteit in de onderneming en het totaal bedrag vermeld in artikel 23 van de wet van 26 juni 2002 betreffende de sluiting van de ondernemingen, die wordt uitgekeerd aan werknemers in geval van sluiting van de onderneming die hen tewerkstelt onder de voorwaarden bedoeld in artikel 3, van voormelde wet van 26 juni 2002 en de sluitingsvergoeding die aan werknemers wordt toegekend in geval van de stopzetting van de activiteiten van de natuurlijke persoon of van de vereniging die hen tewerkstelt, voor zover de natuurlijke persoon of de onderneming aan de voorwaarden voldoet bedoeld in artikel 3 van voornoemde wet van 26 juni 2002, ten belope van dezelfde bedragen als bedoeld in artikel 23 van bovenvermelde wet van 26 juni 2002;] <KB 2007-07-13/34, art. 1, 138; Inwerkingtreding : 01-07-2007>
2° [5 de aan de werknemers verschuldigde vergoedingen, wanneer de werkgever zijn wettelijke, contractuele of statutaire verplichtingen niet nakomt, met uitzondering nochtans van de vergoedingen, verschuldigd naar aanleiding van :
a) de onregelmatige beëindiging van de arbeidsovereenkomst door de werkgever;
b) de eenzijdige beëindiging van de arbeidsovereenkomst voor personeelsafgevaardigden;
c) de eenzijdige beëindiging van de arbeidsovereenkomst voor syndicale afgevaardigden;
d) de beëindiging van de arbeidsovereenkomst in gemeenschappelijk akkoord;]5
3° [6 ...]6
4° de bedragen die gelden als terugb
[... 2232 characters after]
```

### rsz-royal-decree-1969 p-4df1edfe35f129b667a03ebb (cited by lk-c26bff5b-7b49-4d24-9548-fb84f698308f, lk-efcbca33-67b6-4dd6-be8c-bef67414e55c)

```text
[10 De vergoeding of het voordeel voor verplaatsingen tussen de woonplaats en de plaats van tewerkstelling die wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2°, van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 9, § 3, van voormelde wet van 30 maart 2018;]10
[12 De vergoeding of het voordeel voor verplaatsingen tussen de woonplaats en de plaats van tewerkstelling die wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget bedoeld in artikel 3, § 1, 2°, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 10, § 3, van de voormelde wet van 17 maart 2019;]12
5° de voordelen toegekend in de vorm van arbeidsgereedschap of werkkleding;
6° de bedragen die de werkgever aan de werknemer betaalt ten einde zich te kwijten van zijn verplichting om arbeidsgereedschap of werkkleding te bezorgen of om te zorgen voor kost en inwoning, wanneer de werknemer ver van zijn woning tewerkgesteld is;
7° de bedragen die aan de werknemers worden toegekend wegens hun aansluiting bij een vakorganisatie ten belope van het bedrag door de Minister van Sociale Voorzorg bepaald;
8° [de voordelen die door een Fonds voor bestaanszekerheid aan de werknemers worden toegekend in de vorm van zegels en die bepaald zijn bij regelingen welke vóór 1 januari 1970 werden ingevoerd;] <KB 24-10-1973, art. 1>
[9° de vergoedingen voor het toezicht in het kleuter- en lager onderwijs of voor de begeleiding van leerlingen in het leerlingenvervoer, toegekend aan leden van het onderwijzend of ander personeel die het bedoelde toezicht of de begeleiding bij wijze van bijkomende prestatie verrichten;] <KB 1985-08-12/42, art. 1, 008>
[10° de vergoeding voor de periode van arbeidsongeschiktheid met gewaarborgd loon tweede week, alsook de vergoeding verschuldigd voor de periode van arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de collectieve arbeidsovereenkomst nr. 12bis of nr. 13bis en de gelijkaardige voordelen betaald door een bestuur aangesloten bij de Rijksdienst voor sociale zekerheid van de provinciale en plaatselijke overheidsdiensten;] <KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003>
[11° het verschaffen van eetmalen beneden de kostprijs in het bedrijfsrestaurant;] <KB 1987-12-11/49, art. 1, 021; volgens art. 3 : " Dit besluit treedt in werking op 1 januari 1988 behoudens voor de werkgevers en werknemers die gebonden zijn door een collectieve arbeidsovereenkomst waarin een maaltijdcheque ten voordele van de werknemers is voorzien. In dit geval zijn de bepalingen van dit besluit van toepassing bij het verstrijken van bedoelde collectieve arbeidsovereenkomst en uiterlijk op 1 januari 1989. ">
[12° het forfaitair loon gelijk aan de werkloosheidsuitkering vermeerderd met de aanvullende werkloosheidsuitkering die door het Fonds voor Bestaanszekerheid voor de Arbeiders van de Bouwnijverheid wordt uitbetaald voor de dagen inhaalrust bouwbedrijf, met een maximum van 12 dagen per kalenderjaar;] <KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003>
[13° de vergoeding overeenstemmend met het loon voor de feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid;] <KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003>
14° [de volgende geschenken :
a) de geschenken in natura, in speciën of in de vorm van betaalbons, geschenkcheques genaamd, als ze een totaal bedrag van [9 40]9 EUR per jaar per werknemer en [9 40]9 EUR per jaar voor elk kind ten laste van deze werknemer niet overschrijden en toegekend worden naar aanleiding van het Sinterklaasfeest, Kerstmis of Nieuwjaar;
b) de geschenken in speciën of in de vorm van geschenkcheques die aan de werknemer worden overhandigd wanneer hij een eervolle onderscheiding ontvangt als ze een totaal bedrag van [9 120]9 EUR per jaar per werknemer niet overschrijden;
c) de geschenken in speciën of in de vorm van geschenkcheques die aan een werknemer worden overhandigd ter gelegenheid van zijn pensionering als ze een bedrag van [9 40]9 EUR niet overschrijden per volledig dienstjaar dat de werknemer bij de betrokken werkgever in dienst is en met een totaal bedrag van tenminste [9 120]9 EUR en maximum [9 1000]9 EUR;
d) de geschenken in natura, in speciën of in de vorm van betaalbons die aan een werknemer worden overhandigd ter gelegenheid van zijn huwelijk of van het afleggen van een verklaring van wettelijke samenwoning, voor zover het toegekend bedrag geen [9 245]9 EUR per werknemer overschrijdt.
De in voorgaande lid bedoelde geschenkcheques mogen enkel worden ingeruild bij de ondernemingen die vooraf een akkoord hebben gesloten met de emittenten van die betaalbons, moeten een beperkte looptijd hebben en mogen aan de begunstigde niet in speciën worden uitbetaald;] <KB 2007-07-13/58, art. 1, 140; Inwerkingtreding : 01-10-2007>
[14 De geldigheidsduur van de geschenkcheques, die in maart, april, mei en juni 2020 aflopen, wordt met 6 maanden verlengd. De minister bevoegd voor Sociale Zaken kan bij ministerieel besluit, na advies van de Nationale Arbeidsraad, een periode van meer dan 6 maanden vaststellen;]14
[16 De geldigheidsduur van de geschenkcheques, die in de periode van 1 november 2020 tot en met 31 maart 2021 aflopen, wordt met 6 maanden verlengd.]16
[15° het voordeel bedoeld in artikel 38, § 3quater, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;] <KB 1996-12-20/31, art. 1, 067; Inwerkingtreding : 01-01-1997>
```

### rsz-royal-decree-1969 p-7c6c2126877ad1e46e68d0f9 (context by lk-c26bff5b-7b49-4d24-9548-fb84f698308f, lk-efcbca33-67b6-4dd6-be8c-bef67414e55c; excerpt; retrieve the complete passage with source.passages)

```text
[2 16° de kilometervergoeding toegekend door de werkgever aan de werknemer voor verplaatsingen [8 met behulp van een vervoermiddel bedoeld in artikel 38, § 1, eerste lid, 14°, a) van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992)]8 tussen de woonplaats en de plaats van tewerkstelling, voor een bedrag van maximaal [28 0,178 euro]28. Dit bedrag wordt aan het indexcijfer van de consumptieprijzen van het Rijk aangepast. De aanpassing gebeurt met behulp van de coëfficiënt [3 vermeld in artikel 178, § 3, [27 eerste lid,]27 2° van het Wetboek van de inkomstenbelastingen 1992]3. Na de toepassing van de coëfficiënt wordt dit bedrag afgerond tot de hogere of lagere cent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.]2 [27 Het gedeelte van de kilometervergoeding dat het bedrag van [28 1.795 euro]28 per kalenderjaar vanaf 1 januari 2024 overschrijdt, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen. Dit bedrag wordt ook aan het indexcijfer van de consumptieprijzen van het Rijk aangepast met behulp van de coëfficiënt vermeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992. Na de toepassing van de coëfficiënt wordt dit bedrag afgerond tot het hogere of lagere veelvoud van 10 euro naargelang het cijfer van de eenheden al dan niet 5 bereikt. De kilometervergoeding wordt eveneens als loon voor de berekening van de socialezekerheidsbijdragen aangemerkt, indien ze werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid.]27
[10 De kilometervergoeding bedoeld in het eerste lid die wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2°, van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 9, § 3, van de voormelde wet van 30 maart 2018;]10
[12 De kilometervergoeding bedoeld in het eerste lid die wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget bedoeld in artikel 3, § 1, 2°, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 10, § 3, van de voormelde wet van 17 maart 2019;]12
[17° de bijzondere forfaitaire vergoeding die is vastgelegd bij collectieve arbeidsovereenkomst en bedoeld is voor de werknemers van de inrichtingen en diensten welke ressorteren onder het Paritair Comité voor de opvoedings- en huisvestingsinrichtingen, voorzover zij erkend en gesubsidieerd worden door de Gemeenschap of het Gewest waarvan zij afhangen, bestaande uit de kampvergoeding voor vakantieverblijven die door de genoemde inrichtingen en diensten georganiseerd worden. Die vergoeding wordt gedurende maximaal dertig dagen per jaar toegekend aan het begeleidende personeel tot dekking van hun bijkomende werkelijke lasten of kosten. Ze bedraagt maximaal [28,48 EUR] per dag. <KB 2001-12-11/45, art. 3, 101; Inwerkingtreding : 01-01-2002>
Het bedrag waarin dit nummer voorziet, wordt [aan spilindexcijfer 103,14 (basis 1996 = 100)] gekoppeld en varieert zoals bepaald bij de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de algemene schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld;] <KB 1999-10-05/32, art. 1, 088; Inwerkingtreding : 01-07-1998> <KB 2001-12-11/45, art. 3, 101; Inwerkingtreding : 01-01-2002>
[18° het voordeel opgeleverd door opties op aandelen, zoals bepaald bij artikel 42 van de wet van 26 maart 1999 betreffende het Belgisch actieplan voor werkgelegenheid 1998 en houdende diverse bepalingen. Indien de prijs van de uitoefening van de optie lager is dan de op het ogenblik van het aanbod geldende waarde van de aandelen waarop de optie betrekking heeft, wordt dat verschil toch als loon aangemerkt voor de berekening van de sociale zekerheidsbijdragen.
Het zeker voordeel bedoeld in artikel 43, § 8, van de voornoemde wet wordt toch als loon aangemerkt voor de berekening van de sociale zekerheidsbijdragen;] <KB 1999-10-05/33, art. 1, 089; Inwerkingtreding : 01-01-1999>
[19° de vermindering, ten laste van de werkgever, van de normale prijs van de gefabriceerde of verkochte producten, of diensten geleverd door de werkgever, op voorwaarde dat de hoeveelheid van de aan elke werknemer verkochte producten of geleverde diensten het normale verbruik van het gezin van de werknemer niet overschrijdt. De werkgever moet kunnen aantonen dat hij zijn werknemers op deze voorwaarde heeft gewezen.
Onder normale prijs wordt de prijs verstaan die de werknemer als particuliere consument had moeten betalen, indien hij niet zou tewerkgesteld zijn door de werkgever die het product fabriceert of verkoopt of de dienst levert.
Levert de werkgever niet rechtstreeks producten of diensten aan de particuliere klant, dan is de normale prijs die welke een particuliere klant met een vergelijkbaar profiel als de werknemer in de detailhandel moet betalen.
De werkgever moet de nodige elementen kunnen voorleggen om de normale prijs te staven.
Is de prijsvermindering groter dan 30 % van het bedrag van de normale prijs, dan wordt het bedrag van de vermindering dat 30 % van de normale prijs overschrijdt, als loon beschouwd.
Is de prijs die de werknemer na aftrek van de prijsvermindering betaalt, lager dan de kostprijs van het product of de dienst, dan wordt het verschil tussen de prijs betaald door de werknemer en de kos
[... 2905 more characters]
```

### rsz-royal-decree-1969 p-e5b4ea8013efe96c543edc68 (context by lk-c26bff5b-7b49-4d24-9548-fb84f698308f)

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
Dossiernummer : 1969112801
Naar boven
Naar boven
```

### rsz-royal-decree-1969 p-31eb33aa4714c070f7f2c9a4 (cited by lk-c26bff5b-7b49-4d24-9548-fb84f698308f)

```text
Titel
1969112813
28 NOVEMBER 1969. - Koninklijk besluit tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders. (NOTA : Raadpleging van vroegere versies vanaf 27-01-1984 en tekstbijwerking tot 17-07-2026)
Publicatie: 5 december 1969
Nummer: 1969112813
bladzijde: 11753
Dossiernummer: 1969-11-28/01
Inwerkingtreding : 1 januari 1970
Erratum :Publicatie van 22 december 1970, nummer 1969112812, ERRATUM
Deze tekst wijzigt de volgende tekst:
1969112813
259 gearchiveerde versies
268 uitvoeringbesluiten
```

### rsz-royal-decree-1969 p-eaa01d816f871706b590a854 (context by lk-c26bff5b-7b49-4d24-9548-fb84f698308f)

```text
Inhoudstafel
```

### royal-decree-2014-02-11 p-83d021b5b8f853768ab857b0 (cited by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Art. 4. De gegevensbank maakt tegelijk een onmiddellijke registratie mogelijk wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996.
De registratiegegevens moeten zijn overgezonden en het voorwerp hebben uitgemaakt van een ontvangstbewijs naar het registratieapparaat, indien dit apparaat in die mogelijkheid voorziet, op het ogenblik dat de betrokkene de arbeidsplaats betreedt.
```

### royal-decree-2014-02-11 p-b17d1eb01de7807d48c45c01 (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Art. 5. Bij ontvangst van de in de artikelen 7 en 8 bedoelde gegevens en de registratie ervan in de gegevensbank vindt een automatische controle plaats zowel wat de vorm als de samenhang betreft.
Na registratie van de gegevens in de gegevensbank stuurt voornoemde Rijksdienst een ontvangstbewijs naar het registratieapparaat, indien dit apparaat in die mogelijkheid voorziet, of naar de andere registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996.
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

### rsz-ciao-employer-page p-73690db743d47a0ba420829d (context by lk-cea528cd-24b3-4235-8518-a8dad3138083)

```text
Informeer uw medewerkers
Breng uw medewerkers op de hoogte van de verplichting tot registratie en de manier waarop ze zich kunnen registreren:
Brochure voor medewerkers .pdf - Nieuw venster
Poster 1 voor de werkplaats .pdf - Nieuw venster
Poster 2 voor de werkplaats .pdf - Nieuw venster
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

### rsz-first-recruitment-reduction p-48c21a68a699fcd695096989 (cited by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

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

### rsz-first-recruitment-reduction-2026-12-08 p-4988cb4e2c1ba3be62a65321 (context by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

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

### rsz-first-recruitment-reduction-2026-12-08 p-a351f5cecdbdf5ca2ce22461 (cited by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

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

### rsz-first-recruitment-reduction-2026-12-08 p-6172c50c733d31659d1f3712 (context by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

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

### rsz-royal-decree-1969 p-6af628efe49e0bbd53dfb359 (context by lk-efcbca33-67b6-4dd6-be8c-bef67414e55c)

```text
Art. 18.
<Opgeheven bij KB 2014-07-13/04, art. 2, 172; Inwerkingtreding : 01-10-2014>
HOOFDSTUK II. - Berekening van de bijdragen.
Afdeling I. - Algemene regeling.
```

### social-documents-royal-decree-5-1978 p-dd17952e04340ed04357a556 (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6. Wordt eveneens beschouwd als sociaal document waarvan het bijhouden voorgeschreven is door dit besluit, het geschrift bedoeld in artikel 123 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
(Dit geschrift moet worden opgesteld overeenkomstig de artikelen 123 en 124 van voornoemde wet van 3 juli 1978.) <W 2003-01-24/33, art. 3, 011; Inwerkingtreding : 01-01-2003>
```

### social-documents-royal-decree-5-1978 p-2721b2268f7c34ea0c131f7d (cited by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6bis.<L 2002-08-02/45, art. 110, 010; Inwerkingtreding : 29-08-2002> Worden eveneens beschouwd als sociale documenten waarvan het bijhouden voorgeschreven is door dit besluit :
a) het geschrift bedoeld in artikel 119.4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en opgesteld overeenkomstig de bepalingen van artikel 119.4;
b) het geschrift dat de (beroepsinleverings-overeenkomst) vaststelt bedoeld in artikel 105 van de wet van... en opgesteld overeenkomstig artikel 106 van dezelfde wet. <Erratum, zie B.St. 04.10.2002, p. 45091>
(c) het geschrift bedoeld in artikel 4 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, en opgesteld overeenkomstig ditzelfde artikel 4.)
[1 d) de overeenkomst bedoeld in artikel 7 van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding;]1
[2 e) de overeenkomst bedoeld in artikel 7 van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget.]2 <W 2006-12-27/30, art. 182, 012; Inwerkingtreding : 01-01-2007>
----------
(1)<W 2018-03-30/32, art. 16, 017; Inwerkingtreding : 01-01-2018>
(2)<W 2019-03-17/05, art. 16, 019; Inwerkingtreding : 01-03-2019>
Hoofdstuk IIbis. <Ingevoegd bij W 2002-03-05/30, art. 9; Inwerkingtreding : 01-04-2002> Bijzondere reglementering voor werkgevers die in België werknemers [1 detacheren]1.
----------
(1)<W 2020-06-12/05, art. 12, 020; Inwerkingtreding : 30-07-2020>
```

### social-documents-royal-decree-5-1978 p-8e68d695bc29f708a419597f (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6ter.[1 Voor de toepassing van dit hoofdstuk wordt verstaan onder :
1° werkgevers : de werkgevers, in de zin van artikel 1, van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht, namelijk activiteiten andere dan uitsluitend intern beheer of administratieve activiteiten, in de zin van artikel 2, 3°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, en die op het Belgisch grondgebied één of meerdere werknemers in de zin van de bepaling onder 2° van dit artikel tewerkstellen;
2° werknemers : de werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in België en die, hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België.]1
----------
(1)<W 2016-12-11/03, art. 19, 016; Inwerkingtreding : 30-12-2016>
```

### programme-act-2006-12-27 p-aba640a41a729a653285cbbf (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 181. De Koning kan de bepalingen van artikelen 177, 179 en 180 wijzigen, aanvullen en opheffen.
Afdeling 3. - Wijziging van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten.
```

### programme-act-2006-12-27 p-b7e6698841eecec6d50484ab (cited by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 182. Artikel 6bis van het koninklijk besluit nr 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, ingevoegd bij de wet van 6 december 1996 en vervangen bij de wet van 2 augustus 2002, wordt aangevuld als volgt :
" c) het geschrift bedoeld in artikel 4 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, en opgesteld overeenkomstig ditzelfde artikel 4. "
Afdeling 4. - Wijziging van het koninklijk besluit van 17 januari 2000 tot uitvoering van artikel 2 van de wet van 20 december 1999 tot toekenning van een werkbonus onder de vorm van een vermindering van de persoonlijke bijdragen van sociale zekerheid aan werknemers met lage lonen en aan sommige werknemers die het slachtoffer waren van een herstructurering.
```

### programme-act-2006-12-27 p-c308957dbae2eae3979e2ff3 (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 183. In artikel 1 van het koninklijk besluit van 17 januari 2000 tot uitvoering van artikel 2 van de wet van 20 december 1999 tot toekenning van een werkbonus onder de vorm van een vermindering van de persoonlijke bijdragen van sociale zekerheid aan werknemers met lage lonen en aan sommige werknemers die het slachtoffer waren van een herstructurering laatste gewijzigd bij koninklijk besluit van 10 oktober 2005 worden volgende wijzigingen aangebracht :
1� in � 1, 2�, eerste lid, wordt een vierde streepje toegevoegd, luidend als volgt :
" - Het enkel vertrekvakantiegeld zoals bedoeld in artikel 23bis, � 1, 3�, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers. ";
2� in � 1, 2�, wordt tussen de tweede en derde alinea, een nieuw lid ingevoegd, luidend als volgt :
" De factor W wordt verhoogd met het gedeelte van het vakantiegeld dat overeenstemt met het normale loon voor de vakantiedagen bedoeld bij dit artikel en dat vervroegd werd uitbetaald door de vroegere werkgever. ";
3� � 4 wordt aangevuld met volgende alinea :
" In geval van overschrijding van de verschuldigde bijdragen door de vermindering bedoeld onder � 2, 2�, mag het bedrag van de overschrijding door deze vermindering worden afgetrokken van de verschuldigde bijdragen van de volgende maand, voor zover deze zich in hetzelfde kwartaal bevindt. De overdracht naar de volgende maand is enkel mogelijk indien het niet volledig kunnen toepassen van de vermindering bedoeld onder � 2, 2�, een gevolg is van het in mindering brengen van het gedeelte van het vakantiegeld dat overeenstemt met het normale loon van de vakantiedagen en dat vervroegd werd uitbetaald door de vroegere werkgever. ".
Afdeling 5. - Wijziging van het Hoofdstuk 7 van Titel IV van de programmawet van 24 december 2002 (I), betreffende de harmonisering en vereenvoudiging van de regelingen inzake verminderingen van de sociale zekerheidsbijdragen.
```

### temporary-work-act-1987-recopy-2026-12 p-a623cfed67fe2aa4855f623c (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 3. Wanneer de partijen, met inachtneming van de bepalingen van dit hoofdstuk, opeenvolgende arbeidsovereenkomsten sluiten voor de uitvoering van tijdelijke arbeid in de zin van deze wet, worden zij niet verondersteld een overeenkomst voor onbepaalde tijd te hebben aangegaan.
```

### temporary-work-act-1987-recopy-2026-12 p-ba20600c9b24bbc92ae04aa0 (cited by lk-f386f890-6de1-4aec-931c-1f300c10c705; excerpt; retrieve the complete passage with source.passages)

```text
[... 1991 characters before]
onische handtekening die hun vrijwillige aangifte voor een opname op deze lijst hebben gedaan en wier aangifte aanvaard is wordt door het Beheerscomité van de Kruispuntbank voor Sociale Zekerheid opgemaakt en ter bekrachtiging doorgestuurd naar de minister die Werk onder zijn bevoegdheid heeft. Indien de minister die Werk onder zijn bevoegdheid heeft, geen opmerkingen formuleert binnen een termijn van vijftien dagen te rekenen vanaf de datum van het versturen van de lijst, wordt ze als bekrachtigd beschouwd. De lijst wordt bekendgemaakt op de website van de Kruispuntbank voor Sociale Zekerheid.
Voor de toepassing van deze paragraaf worden verstaan onder :
1° " aanbieder van een systeem voor het gebruik van een elektronische handtekening " : elke natuurlijke of rechtspersoon die een systeem voor het gebruik van de elektronische handtekening aanbiedt, waarbij het gebruik van de elektronische handtekening een essentieel element vormt van de aangeboden dienst;
2° " systeem voor het gebruik van een elektronische handtekening " : het geheel van middelen, gegevens, processen en technieken aan de hand waarvan een elektronische handtekening kan worden aangemaakt en geverifieerd.
De werkgever kan niet worden verplicht om het elektronisch afsluiten van arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in te voeren.
De werknemer kan niet worden verplicht om een arbeidsovereenkomst voor uitvoering van tijdelijke arbeid door middel van een elektronische handtekening aan te gaan.
Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitvoering van tijdelijke arbeid wordt eveneens bij een verlener van een elektronische archiveringsdienst opgeslagen. Deze elektronische opslag is kosteloos in hoofde van de werknemer en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid is verstreken. De toegang van de werknemer tot het bewaarde exemplaar is te allen tijde gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst aan de werknemer, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitvoering van tijdelijke arbeid. Wanneer de werknemer dit wenst, maakt de verlener van de elektronische archiveringsdienst dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken en de werkgever niet beschikt over een eigen elektronisch opgeslagen exemplaar van dezelfde arbeidsovereenkomst dat onmiddellijk kan worden voorgelegd, dan moet de werkgever onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan de door de Koning aangewezen ambtenaren kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, § 1, 17°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Voor de toepassing van deze paragraaf wordt onde
[... 805 characters after]
```

### temporary-work-act-1987-recopy-2026-12 p-e0b391030540aa808bfc3c8d (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 5.Behoudens strijdige overeenkomst worden de eerste drie arbeidsdagen als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst beëindigen, zonder opzegging noch vergoeding.
[2 De overeenkomst bedoeld in het eerste lid kan een afwijkende proeftijd voorzien op voorwaarde dat de duur van de overeengekomen proeftijd in verhouding staat tot de verwachte duur van de overeenkomst en de aard van het werk.]2
[1 Ingeval een uitzendkracht, via opeenvolgende arbeidsovereenkomsten voor uitzendarbeid, in dezelfde functie [2 ...]2 en bij dezelfde gebruiker tewerkgesteld wordt, zijn opeenvolgende proeftermijnen verboden.]1
[2 Wanneer een werknemer via opeenvolgende arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 74, 019; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 24, 032; Inwerkingtreding : 10-11-2022>
```

### social-documents-royal-decree-5-1978 p-b04323817756abfdd55d3f4b (cited by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6quater.<W 2006-12-27/30, art. 144, 012; Inwerkingtreding : 01-04-2007> De werkgevers die de voorafgaande aangifte, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006 hebben verricht, en de werkgevers die ervan vrijgesteld zijn krachtens artikel 138, tweede lid, van dezelfde wet, zijn gedurende een door de Koning vastgestelde periode vrijgesteld van het opstellen en het bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit, met uitzondering van de individuele rekening bedoeld bij artikel 4, § 1, 2, van dit besluit.
[1 Het huidige artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]1
----------
(1)<W 2022-06-19/01, art. 20, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-c99ccdd889dd94338146e3a0 (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6quinquies.[1 De werkgevers zijn gedurende een door de Koning bepaalde periode vrijgesteld van het opstellen en het bijhouden van de individuele rekening bedoeld in artikel 4, § 1, van dit besluit voor zover zij, gedurende de periode van tewerkstelling bedoeld in artikel 6ter, aan de door de Koning aangewezen ambtenaren, op hun verzoek, bezorgen :
1° een kopie van de documenten betreffende het loon bepaald door de wetgeving van het land waar de werkgever gevestigd is en welke vergelijkbaar zijn met de in artikel 4, § 1, bedoelde individuele rekening en/of;
2° in afwijking van artikel 36 van het Sociaal Strafwetboek, een vertaling, hetzij in één van de landstalen, hetzij in het Engels, van de documenten bedoeld in de bepaling onder 1°.
De werkgevers bedoeld in het eerste lid kunnen door de Koning, volgens de voorwaarden die Hij bepaalt, rekening houdende met de beperkte duur van hun activiteiten in België of de bijzondere aard van deze activiteiten, worden vrijgesteld van de verplichting om de documenten bedoeld in het eerste lid, 1° en 2°, te bezorgen.
De documenten bedoeld in het eerste lid, 1° en 2°, kunnen op papieren drager of in elektronische vorm worden bezorgd.]1
[2 Het huidige artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]2
----------
(1)<W 2016-12-11/03, art. 20, 016; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 21, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-d7a296d10f012ecd0391c386 (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6sexies.[1 § 1. Na afloop van de tewerkstellingsperiode bedoeld in artikel 6ter zijn de werkgevers, gedurende een periode van één jaar, ertoe gehouden de documenten bedoeld in artikel 6quinquies, eerste lid, 1° en 2°, op papieren drager of in elektronische vorm, te bezorgen aan de door de Koning aangewezen ambtenaren, op hun verzoek.
§ 2. Wanneer de werkgevers de in artikel 6quinquies bedoelde documenten niet bezorgen overeenkomstig dit artikel en overeenkomstig § 1 van dit artikel, wanneer het verzoek werd gedaan, zijn zij ertoe gehouden de in artikel 4, § 1, bedoelde individuele rekening op te stellen en bij te houden.]1
[2 § 3. Het huidig artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]2
----------
(1)<W 2016-12-11/03, art. 21, 016; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 22, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-ba0f2772ec9c9232b3a3ee76 (cited by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6septies.<Ingevoegd bij W 2006-12-27/30, art. 147; Inwerkingtreding : 01-04-2007> Na afloop van de door de Koning krachtens de artikelen 6quater en 6quinquies vastgestelde periode zijn de werkgevers verplicht de bij of krachtens hoofdstuk II bepaalde sociale documenten op te stellen en bij te houden.
[1 Het huidig artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]1
----------
(1)<W 2022-06-19/01, art. 23, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-4eba4fa6ee3364e37106d347 (cited by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6octies. [1 De werkgevers, die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002, zijn vrijgesteld van het opstellen en bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit.]1
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 24, 023; Inwerkingtreding : 11-07-2022>
Hoofdstuk III. _ Toezicht.
```

### social-documents-royal-decree-5-1978 p-509c0bca5ea367f578f531a9 (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 7. [1 De inbreuken op de bepalingen van dit koninklijk besluit en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van dit koninklijk besluit en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 7, 015; Inwerkingtreding : 01-07-2011>
```

