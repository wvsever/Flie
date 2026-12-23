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
  "seconds": 33.4,
  "detail": "run by the remote factory executor at 27db7f5e97e0e4426c665560bf2b433a3f11fdfe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.8,
  "detail": "run by the remote factory executor at 27db7f5e97e0e4426c665560bf2b433a3f11fdfe"
 }
]
```

## lk-17ea4bdd-3d3f-4dcf-9f14-8f021772583b

- inputSha256: `e37f09d4d2872f91f6e11d7096f77c2914677e33916b0701c412291e94e3cacf`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-8e3fd153c2108021d1ce7701 (context), flemish-gipod-decree-2014/p-4f3c8da72c4bc8b20e8464df (cited), flemish-gipod-decree-2014/p-f665f22f236c0893616f7b7c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-17ea4bdd-3d3f-4dcf-9f14-8f021772583b","kind":"obligation","title":"GIPOD decree of 4 April 2014, art. 7 (version from 1 July 2016): every natural or legal person using GIPOD under articles 8 to 12 registers in GIPOD at least five working days before the final deadline for entering the information expires","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-4f3c8da72c4bc8b20e8464df","versionId":"1243454","versionStart":"2016-07-01","quote":"Elke natuurlijke persoon of rechtspersoon die het GIPOD gebruikt conform artikel 8 tot en met 12, registreert zich in het GIPOD ten minste vijf werkdagen vóór de uiterlijke termijn voor ingave van de informatie is verstreken."}],"actor":{"text":"Natural or legal person using GIPOD under articles 8 to 12.","evidenceIds":["e1"]},"action":{"text":"Register in GIPOD.","evidenceIds":["e1"]},"conditions":[{"text":"Use of GIPOD in accordance with articles 8 to 12.","evidenceIds":["e1"]}],"timing":[{"text":"At least five working days before the final information-entry deadline expires.","evidenceIds":["e1"]}],"limitations":["The archived Codex consolidation of the GIPOD decree (flemish-gipod-decree-2014) holds art. 7 in one version (1243454, from 1 July 2016, no end date); the versions of arts. 2 to 4, 8, 9, 9/2, 11 and 11/1 from 23 July 2026 left art. 7 and its reference to articles 8 to 12 unchanged. Which information-entry deadline applies follows from articles 8 to 12 and is not restated here. The authentic Belgian Official Gazette text was not verified. Empty exceptions does not establish that none exist.","Publisher version date is not a verified effective period for this proposition. No executable rule.","Art. 7, second sentence: the persons concerned may also designate other persons who can enter and change information in GIPOD on their behalf; this power is not restated as a separate claim.","LR5 improvement 2026-12-23: title names the instrument, article and version; the currency limitation now records that art. 7 has a single archived version from 1 July 2016 unchanged by the 23 July 2026 amendments; the designation power of the second sentence is noted. The obligation itself is unchanged."]}
```

## lk-acc31cd1-b002-48c8-a606-c44544434ae8

- inputSha256: `f1a9e474b012d7c0967f3dcc688e272877650572aafe1629aebbec40fa945037`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-c5086fa5552281050bb9fa48 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9d6bac7e968f55fcce40a0da (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-af43e2efc8e3cf33a0983372 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-e97b177bb27d1bfd3d492c44 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-beae06e0b2c8840d32a6603b (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-023c9b13a0e46aac34dd58ef (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-a075ca19f779188ef35bd7cd (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-b782b6f8c60eb00038a84ba7 (context), flemish-enforcement-framework-decree-2023-codex/p-3b5f1c28ee6c54ada61db43e (context), flemish-enforcement-framework-decree-2023-codex/p-7476566b494b75eea4d0a9f3 (cited), flemish-enforcement-framework-decree-2023-codex/p-0974e224fec88c0b4852769d (context), flemish-enforcement-framework-decree-2023-codex/p-cf6e9af1e8ed514dacfd30c8 (context), flemish-enforcement-framework-decree-2023-codex/p-1de62c97b0c9aced89b8ee8f (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-acc31cd1-b002-48c8-a606-c44544434ae8","kind":"financial","title":"Omgevingshandhavingsbesluit art. 15 and annex 4: the monetary valuation for restoration by financial equivalent of spatial-planning damage (art. 48 § 3 Kaderdecreet) uses flat amounts per m² of floor or vertical surface, per running metre or per item, with separate columns for spatially vulnerable areas, (landscape-valuable) agricultural areas and other zones, which the court or restoration authority applies unless a reduction or increase is necessary to prevent a manifest disproportion with the concrete public damage; floor area is gross, measured outside, over all storeys; the part actually restored by building or adaptation works, parts not converted or extended, parts within the permitted siting and lawfully used parts are not counted; amounts are indexed yearly to the health index and rounded up; the archived decree holds no such annex for environmental damage","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-9d6bac7e968f55fcce40a0da","versionStart":"2026-04-01","quote":"De monetaire waardering, vermeld in artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, gebeurt voor publieke schade aan belangen die door de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 worden beschermd op basis van de regels en de forfaitaire bedragen, vermeld in bijlage 4, die bij dit besluit is gevoegd."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-9d6bac7e968f55fcce40a0da","versionStart":"2026-04-01","quote":"Als de Vlaamse Regering regels en forfaitaire bedragen bepaalt voor de monetaire waardering, vermeld in artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, voor de publieke schade aan door milieuvoorschriften beschermde belangen, worden die regels en forfaitaire bedragen opgenomen in een bijlage bij dit besluit"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-beae06e0b2c8840d32a6603b","versionStart":"2026-04-01","quote":"gebeurt voor publieke schade aan belangen die door de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 worden beschermd op basis van de forfaitaire bedragen, vermeld in de volgende tabel, respectievelijk per vierkante meter vloeroppervlakte of verticaal vlak, per strekkende meter of per stuk:\n[image]"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-beae06e0b2c8840d32a6603b","versionStart":"2026-04-01","quote":"De forfaits in de kolom “reguliere waardering” gelden als uitgangspunt voor de monetaire waardering en kunnen met toepassing van artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 verminderd of vermeerderd worden."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-beae06e0b2c8840d32a6603b","versionStart":"2026-04-01","quote":"In een ruimtelijk kwetsbaar gebied zijn de reguliere forfaits van de kolom met het opschrift \"RKG\" in de tabel van toepassing."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-023c9b13a0e46aac34dd58ef","versionStart":"2026-04-01","quote":"De vloeroppervlakte, vermeld in paragraaf 1, wordt berekend over de verschillende bouwlagen van een constructie. De brutovloeroppervlakte wordt buitenmaats berekend."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-023c9b13a0e46aac34dd58ef","versionStart":"2026-04-01","quote":"1° in geval van herstel bij financieel equivalent met betrekking tot illegale verbouwings- of uitbreidingswerken, voor die onderdelen van het gebouw die niet verbouwd of uitgebreid zijn;"},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a075ca19f779188ef35bd7cd","versionStart":"2026-04-01","quote":"De forfaits, vermeld in paragraaf 1, worden vanaf 1 januari 2026, jaarlijks aangepast aan de evolutie van het cijfer van de gezondheidsindex"},{"id":"e9","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a075ca19f779188ef35bd7cd","versionStart":"2026-04-01","quote":"Bij het te betalen eindbedrag wordt ook altijd een detailopgave gedaan van de berekening en indexering."},{"id":"e10","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a075ca19f779188ef35bd7cd","versionStart":"2026-04-01","quote":"gezondheidsindex van de maand december die voorafgaat aan de maand januari waarin de aanpassing plaatsvindt/gezondheidsindex december 2026."},{"id":"e11","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-023c9b13a0e46aac34dd58ef","versionStart":"2026-04-01","quote":"2° in geval van herstel bij financieel equivalent met betrekking tot schendingen van de inplanting van constructies, voor die onderdelen die binnen de vergunde of vergund geachte inplanting liggen;"},{"id":"e12","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-023c9b13a0e46aac34dd58ef","versionStart":"2026-04-01","quote":"3° in geval van herstel bij financieel equivalent met betrekking schendingen inzake gebruik of schendingen inzake het vergunningsplichtig gewoonlijk gebruik van een grond, voor die onderdelen van het gebouw of de grond die legaal worden gebruikt."},{"id":"e13","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-7476566b494b75eea4d0a9f3","versionId":"1483337","versionStart":"2023-09-08","quote":"In dat laatste geval past de rechtbank of de herstelinstantie de vastgestelde bedragen toe, tenzij een vermindering of vermeerdering noodzakelijk is om een kennelijke wanverhouding met de concrete publieke schade te voorkomen."},{"id":"e14","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-1de62c97b0c9aced89b8ee8f","versionId":"1483337","versionStart":"2023-09-08","quote":"Het herstel van publieke schade gebeurt feitelijk, of, in zoverre dit niet mogelijk is, bij financieel equivalent."},{"id":"e15","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-023c9b13a0e46aac34dd58ef","versionStart":"2026-04-01","quote":"Het bouwfysische gedeelte van de constructie dat feitelijk hersteld wordt door bouw-of aanpassingswerken, wordt niet meegenomen in de berekeningsbasis."},{"id":"e16","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-beae06e0b2c8840d32a6603b","versionStart":"2026-04-01","quote":"In een agrarisch gebied of een landschappelijk waardevol agrarisch gebied zijn de reguliere forfaits van de kolom met het opschrift \"agrarisch\" in de tabel van toepassing."},{"id":"e17","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-beae06e0b2c8840d32a6603b","versionStart":"2026-04-01","quote":"Voor andere werken, handelingen of wijzigingen worden de kosten geraamd op basis van de bedragen voor de werken, handelingen of wijzigingen, vermeld in de tabel, waarmee ze vergelijkbaar zijn."},{"id":"e18","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a075ca19f779188ef35bd7cd","versionStart":"2026-04-01","quote":"De bedragen die volgens de formule, vermeld in het eerste lid, berekend zijn, worden naar de hogere eenheid afgerond."},{"id":"e19","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-023c9b13a0e46aac34dd58ef","versionStart":"2026-04-01","quote":"Met behoud van de toepassing van artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, zijn de forfaits, vermeld in de eerste paragraaf, in de volgende gevallen niet van toepassing:"}],"actor":{"text":"The restoration authority or court valuing public damage to spatial-planning interests when restoration takes the form of a financial equivalent; the offender who pays it.","evidenceIds":["e1","e3"]},"action":{"text":"Values the damage with the flat amounts of the annex 4 table (per m² floor or vertical surface, per running metre or per item) as the starting point; under art. 48 § 3 Kaderdecreet the court or restoration authority applies the set amounts unless a reduction or increase is necessary to prevent a manifest disproportion with the concrete public damage. Other works, acts or changes are valued by comparison with the table items they resemble. The final amount always comes with a detailed statement of the calculation and indexation.","evidenceIds":["e3","e4","e13","e17","e9"]},"conditions":[{"text":"Restoration by financial equivalent applies only in so far as factual restoration is not possible (art. 48 § 1 Kaderdecreet).","evidenceIds":["e14"]},{"text":"The column depends on the zone: spatially vulnerable area (RKG), agricultural area or landscape-valuable agricultural area ('agrarisch'), or other; floor area is gross, measured outside, across all storeys.","evidenceIds":["e5","e16","e6"]}],"exceptions":[{"text":"The annex 4 amounts cover only spatial-planning damage; rules and flat amounts for damage to interests protected by environmental rules would be added in a separate annex if the Government sets them.","evidenceIds":["e2"]},{"text":"The structural part of the construction that is actually restored by building or adaptation works is not counted in the calculation base.","evidenceIds":["e15"]},{"text":"Without prejudice to art. 48 § 3 Kaderdecreet, the flat amounts do not apply to parts of a building not converted or extended (conversion or extension works), parts within the permitted or deemed-permitted siting (siting breaches), and parts of the building or land lawfully used (use breaches).","evidenceIds":["e19","e7","e11","e12"]}],"timing":[{"text":"Amounts indexed every year from 1 January 2026 to the health index; indexed amounts are rounded up to the next unit.","evidenceIds":["e8","e10","e18"]}],"limitations":["The table with the flat amounts is an image in the archived Codex text ('[image]') and was not extracted: no amount can be given. The indexation formula divides by the 'gezondheidsindex december 2026' although indexation runs 'vanaf 1 januari 2026', which looks inconsistent (the art. 16 § 5 fee formula uses 'gezondheidsindex 2026'); check the authentic text.","The archived table of contents of the decree lists annexes 1 to 5 only, and none of them sets rules or flat amounts for environmental (as opposed to spatial-planning) damage under art. 15, second paragraph. Whether the Government has adopted such rules after the archive date is not established and stays unknown; without them art. 48 § 3 of the Kaderdecreet governs the valuation.","Relevant to a construction company that built or altered without or against a permit and is offered restoration by financial equivalent; Flie should not compute such amounts.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites annex 4 in the version headed '(vanaf 2026-04-01)'. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Kaderdecreet art. 48 read in the archived Codex consolidation (flemish-enforcement-framework-decree-2023-codex, version 1483337 from 8 September 2023, the only archived version).","LR5 improvement 2026-12-23: added the art. 48 § 3 Kaderdecreet condition for deviating from the flat amounts and the art. 48 § 1 priority of factual restoration, the exclusion of the part actually restored by works (annex 4, art. 1 § 2, second paragraph), the 'met behoud van' art. 48 § 3 wording of the three exclusions, the landscape-valuable agricultural area, the comparison rule for unlisted works and upward rounding; the environmental-damage limitation is bounded to the archive. The table amounts remain unknown.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-b35272e3-2f28-42e6-9992-e1d41796d4b3

- inputSha256: `19767e4ac62d0f281c2cce629a540f6c681edcc078cb647e6e3001bcea94b1d4`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-61aac7361927a334ecbfbb49 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (cited), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-fbd49334d5f470d2e608348d (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ebe74952adfbc4561d38629c (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-c1992596fd3afdf4ef136c4a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context), flemish-dabm-decree-1995/p-6130cb0bf16b3b3756a8c3b8 (context), flemish-dabm-decree-1995/p-e741039a1f63c29dcdcc0749 (cited), flemish-dabm-decree-1995/p-e3e5e6dcfd1712c26cac941f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","kind":"financial","title":"Omgevingshandhavingsbesluit art. 5 with art. 16.6.6 DABM: the list of environmental infringements (inbreuken) is annex 1 to the decree; a breach of a listed obligation is an infringement fined administratively with EUR 50 to 400,000, and the list may not contain emissions, abandoning or handling of waste, conduct causing health damage or death, operating without a permit or recognition, or failing to make a safety or environmental impact report","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-e928c9f19b3a897496966bce","versionStart":"2026-04-01","quote":"De inbreuken, vermeld in het eerste lid, kunnen alleen gedragingen zijn die in strijd zijn met een milieuvoorschrift en die aan al de volgende voorwaarden voldoen:"},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-e928c9f19b3a897496966bce","versionStart":"2026-04-01","quote":"1° de gedraging betreft geen emissies als vermeld in artikel 16.6.2;\n2° de gedraging betreft niet het achterlaten, beheren of overbrengen van afvalstoffen als vermeld in artikel 16.6.3;\n3° de gedraging veroorzaakt geen gezondheidsschade of de dood;\n4° de gedraging houdt geen schending in van de verplichting om te beschikken over een milieuvergunning, een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, of een erkenning;\n5° de gedraging houdt geen schending in van de verplichting om een veiligheids-rapport of een milieueffectrapport op te maken."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ebe74952adfbc4561d38629c","versionStart":"2026-11-03","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, wordt beschouwd als een inbreuk:"},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"},{"id":"e8","sourceId":"flemish-dabm-decree-1995","passageId":"p-e741039a1f63c29dcdcc0749","versionStart":"2026-04-01","quote":"In afwijking van artikel 16.6.6, §1, wordt het niet voldoen aan de milieuvoor-schriften, vermeld in artikel 16.1.1, §1, eerste lid, 5°/2 en 20°, gelijkgesteld met een inbreuk."}],"actor":{"text":"The Flemish Government, which lists the infringements in annex 1; the fining authority imposes the fine on whoever breaches a listed obligation.","evidenceIds":["e1","e4"]},"action":{"text":"Annex 1 lists, per regulation (for example VLAREM II, VLAREMA, the Soil Decree and VLAREBO), the provisions whose breach is an infringement; such an infringement is sanctioned with an administrative fine.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"Limit on the content of the list, addressed to the Government: only conduct contrary to an environmental rule that meets all of the following can be listed: it does not concern emissions as referred to in art. 16.6.2 DABM; it does not concern abandoning, managing or shipping waste as referred to in art. 16.6.3 DABM; it causes no health damage or death; it does not breach the duty to hold an environmental permit, an environmental permit for operating a classified installation or activity, or a recognition; and it does not breach the duty to draw up a safety report or an environmental impact report.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"By derogation from art. 16.6.6 § 1 DABM, failure to comply with the environmental rules of art. 16.1.1 § 1, first paragraph, 5°/2 (Act of 24 December 1970 on safety measures for gas-distribution installations) and 20° (Energy Decree of 8 May 2009, art. 4.1.11/8) is equated with an infringement (art. 16.1.3 § 4 DABM); the Government may end this. So not every infringement comes from the annex 1 list.","evidenceIds":["e8"]}],"timing":[{"text":"The decree, including annex 1, applies from 1 April 2026 (art. 25, 3°); annex rows amended later carry their own start date.","evidenceIds":["e7","e6"]}],"quantities":[{"text":"Administrative fine of EUR 50 to EUR 400,000 per art. 16.6.6, § 2 DABM.","evidenceIds":["e4"]}],"limitations":["Annex 1 lists provisions whose breach 'wordt beschouwd als een inbreuk' (an administrative infringement under art. 16.6.6 DABM, fined EUR 50 to 400,000 according to art. 16.6.6, § 2 DABM). The annex sets no fine amount, category or tariff per breach. A provision that is not on the list is not thereby lawful or unpunished: other breaches of environmental rules can be offences (misdrijven) under title XVI DABM, which were not researched here.","The DABM text is the consolidated copy archived as flemish-dabm-decree-1995 (articles in force from 1 April 2026); arts. 16.6.2 and 16.6.3 (emission and waste offences) and the fining procedure in the Kaderdecreet Vlaamse Handhaving were not restated here.","No fine amount, category, tariff or reduction is set by the Omgevingshandhavingsbesluit; how a fining authority sets the amount within the range was not researched.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites annex 1, art. 12, in the version headed '(vanaf 2026-11-03)' (as amended by the decree of 1 October 2026 on industrial emissions), which the archived table of contents shows as current. The authentic Gazette text, corrections and amendments after the archive date were not verified.","DABM art. 16.1.3 § 4 read in the archived consolidation (version from 1 April 2026); art. 16.1.1 § 1 (version from 3 December 2026) lists 5°/2 as the Act of 24 December 1970 on gas-distribution installations and 20° as the Energy Decree of 8 May 2009 as regards art. 4.1.11/8. Whether the fine range of art. 16.6.6 § 2 applies to these equated breaches is not stated in art. 16.1.3 § 4 and was not examined.","LR5 improvement 2026-12-23: the listing limits now keep the statutory references to arts. 16.6.2 and 16.6.3 DABM and are described as limits addressed to the Government; the derogation of art. 16.1.3 § 4 DABM was added as an exception (evidence e8).","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-dfa51f10-9bd5-43f2-bc4b-2f1434426565

- inputSha256: `e03f9ce352afe1b7f0d922a5ff06168563a6a6ad82ae4d468a928bfd1af8ebb5`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-207c26ea3e3e3718f4771a4e (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7609550279961aa2042ad3d8 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-05e0f9ad7794dc95c4c05014 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dfa51f10-9bd5-43f2-bc4b-2f1434426565","kind":"deadline","title":"Omgevingshandhavingsbesluit annex 1, art. 25 (environmental permit implementing decree, version from 1 April 2026): it is an administrative infringement for the operator of a classified installation or activity not to report, by secured dispatch and on the form of annex 20, within two months, the lapse of the permit or the voluntary partial or complete definitive cessation of the operation (art. 98 of the decree of 27 November 2015)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7609550279961aa2042ad3d8","versionStart":"2026-04-01","quote":"98, eerste en derde lid | De exploitant van een ingedeelde inrichting of activiteit meldt met een beveiligde zending binnen twee maanden nadat een van de volgende gebeurtenissen zich heeft voorgedaan, aan de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014 : 1° het verval van de vergunning die de exploitatie van een ingedeelde inrichting of activiteit tot voorwerp heeft, vermeld in artikel 99 van het decreet van 25 april 2014; 2° de vrijwillige gedeeltelijke of gehele definitieve stopzetting van de exploitatie van een ingedeelde inrichting of activiteit."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7609550279961aa2042ad3d8","versionStart":"2026-04-01","quote":"De persoon die de melding verricht, gebruikt daarvoor : 1° het formulier, opgenomen in bijlage 20, die bij dit besluit is gevoegd;"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7609550279961aa2042ad3d8","versionStart":"2026-04-01","quote":"ART 25. (vanaf 2026-04-01)"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7609550279961aa2042ad3d8","versionStart":"2026-04-01","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt beschouwd als een inbreuk:"},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7609550279961aa2042ad3d8","versionStart":"2026-04-01","quote":"2° de in het formulier, vermeld in punt 1°, aangewezen addenda uit de addenda-bibliotheek die is opgenomen in bijlage 2, die bij dit besluit is gevoegd."}],"actor":{"text":"The operator of a classified installation or activity (ingedeelde inrichting of activiteit).","evidenceIds":["e1"]},"action":{"text":"Not reporting to the competent authority referred to in art. 15 of the decree of 25 April 2014, by secured dispatch on the annex 20 form with the addenda from the annex 2 addenda library that the form designates, the lapse of the permit referred to in art. 99 of the decree of 25 April 2014 or the voluntary definitive (partial or full) cessation of operation is listed as an infringement.","evidenceIds":["e1","e2","e5","e4"]},"timing":[{"text":"Within two months after the event.","evidenceIds":["e1"]},{"text":"Annex version from 1 April 2026.","evidenceIds":["e3"]}],"quantities":[{"text":"Two months.","evidenceIds":["e1"]}],"limitations":["Annex 1 lists provisions whose breach 'wordt beschouwd als een inbreuk' (an administrative infringement under art. 16.6.6 DABM, fined EUR 50 to 400,000 according to art. 16.6.6, § 2 DABM). The annex sets no fine amount, category or tariff per breach. A provision that is not on the list is not thereby lawful or unpunished: other breaches of environmental rules can be offences (misdrijven) under title XVI DABM, which were not researched here.","Art. 98 of the decree of 27 November 2015 was read in full in the archived Codex consolidation (flemish-permit-government-decree-2015, version 1283714 from 23 February 2017, the only archived version). The part omitted in the annex row ('(…)') is the second paragraph: the competent authority updates the permit decision following the report; the fourth paragraph empowers the ministers to change the form and the addenda library. Neither changes the listed duty. Whether a temporary site installation (for example a dewatering installation or a mobile crusher authorised for one site) needs such a report when the works end was not examined.","A reminder in Flie when a site's classified activity ends could help, as company-entered data, without claiming that a report was made or was due.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites annex 1 in the version headed '(vanaf 2026-04-01)', which the archived table of contents shows as the current version of that annex article. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-23: the action now includes the designated addenda from the annex 2 addenda library (evidence e5) and the art. 15 and art. 99 cross-references; the stale 'not read' limitation was replaced after reading art. 98 of the 2015 decree.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174

- inputSha256: `eec618daa84aa0a3f209db9a94532d33ec8e121736147dd3c0c7b4b5487bd53a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-a41a8213268cb83adc13ffbd (context), flemish-energy-decree-2010/p-df8cbde6c67b63fa63f0f8b9 (cited), flemish-energy-decree-2010/p-842b7e7a3df3776c9e4b351b (context), flemish-energy-decree-2010/p-4a44814030a1243a693dce52 (context), flemish-energy-decree-2010/p-f35aa7198109dd0fb6092f82 (cited), flemish-energy-decree-2010/p-98b4b963e73aafdb607f3194 (cited), flemish-energy-decree-2010/p-26a90008bcfcdb4e9469ff67 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174","kind":"financial","title":"Energiebesluit art. 7.18.2 § 2 (version from 10 September 2022): for a sector federation agreement subsidy, only personnel, operating and investment costs directly and exclusively linked to the project are eligible; personnel costs for at most 2 FTE a year are subsidised at 100% and operating and investment costs at a flat 15% of the subsidy for accepted personnel costs","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-df8cbde6c67b63fa63f0f8b9","versionId":"1454269","versionStart":"2022-09-10","quote":"§ 2. Alleen personeels-, werkings- en investeringskosten die direct en uitsluitend verbonden zijn aan het project, komen in aanmerking voor subsidiëring. Personeelskosten kunnen aanvaard worden voor maximaal 2 vte op jaarbasis. De aanvaarde personeelskosten worden gesubsidieerd voor 100%. De subsidie voor de werkings- en investeringskosten bedraagt forfaitair 15% van de subsidie voor de aanvaarde personeelskosten."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-f35aa7198109dd0fb6092f82","versionId":"1454268","versionStart":"2022-09-10","quote":"kan conform dit hoofdstuk aan niet-commerciële instellingen steun worden verleend voor sectorfederatieovereenkomsten in het Vlaamse Gewest."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-98b4b963e73aafdb607f3194","versionId":"1454270","versionStart":"2022-09-10","quote":"De niet-commerciële instellingen dienen een aanvraag voor een subsidie als vermeld in artikel 7.18.2, in na een oproep die de minister bekend maakt in het Belgisch Staatsblad."}],"actor":{"text":"Non-commercial institution (sector federation) applying, after a ministerial call published in the Belgian Official Gazette, for a sector federation agreement subsidy (arts. 7.18.1 and 7.18.3 § 1).","evidenceIds":["e2","e3"]},"action":{"text":"Claim only personnel, operating and investment costs directly and exclusively linked to project","evidenceIds":["e1"]},"quantities":[{"text":"Personnel costs up to two FTE annually, accepted personnel costs subsidised 100%, flat-rate operating/investment costs 15% of accepted personnel subsidy.","evidenceIds":["e1"]}],"limitations":["Archived Energiebesluit art. 7.18.2, publisher version 1454269 from 10 September 2022, no end date and no later version in the archive; arts. 7.18.1 (version 1454268) and 7.18.3 (version 1454270) also from 10 September 2022. The authentic Belgian Official Gazette text was not verified.","Art. 7.18.2 § 1 caps the subsidy at EUR 100,000 per sector federation agreement per year and assigns it through calls in which the minister sets the maximum support amount (lk-a41a8213-268c-483a-ac13-ffbdd4e5f6a7); § 3 limits an agreement to four years; art. 7.18.1 makes support subject to the available budget. These limits are not restated here.","Whether a call is open, its period and budget are not archived and stay unknown. A construction company that is a member of the sector federation is not itself the beneficiary.","Proposed reading only; not an executable rule or entitlement.","LR5 improvement 2026-12-23: the actor now names the non-commercial institution applying after a ministerial call (evidence e2, e3); the title names the article and version; the limitations cross-refer to the § 1 ceiling and § 3 duration and record the version facts."]}
```

## lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7

- inputSha256: `c4e94c53ea899569f7b793c6ef705e3bd5322274165d5fd89eafb6294881ed0a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-cf445c85783899851a888001 (cited), flemish-energy-decree-2010/p-f9cec5b05ad8d6811aee022b (cited), flemish-energy-decree-2010/p-0e9325c44f942e1f53ae711a (context), flemish-energy-decree-2010/p-4c26f46cce178d2e18018a34 (context), flemish-energy-decree-2010/p-bc7d68d911463f477a2418e6 (cited), flemish-energy-decree-2010/p-b1852dc55be058ac8ba005e2 (context), flemish-energy-decree-2010/p-4821ad1e4800fadc2035e778 (cited), flemish-energy-decree-2010/p-53b70519656c81c66623aab1 (cited), flemish-energy-decree-2010/p-df9cdfbef905b42f9ba3b858 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7","kind":"exception","title":"Energiebesluit art. 7.9.2/0 § 3 (version from 1 September 2022): by derogation from the interest rate of § 2, no interest is due on an energielening+ (for homes acquired by inheritance or gift from 1 January 2021 to 31 December 2022) if the borrower has met the conditions of art. 7.9.2/0/1","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-f9cec5b05ad8d6811aee022b","versionId":"1454622","versionStart":"2022-09-01","quote":"§ 3. In afwijking van § 2 is echter geen interest verschuldigd als de kredietnemer de voorwaarden heeft nageleefd die worden bepaald in artikel 7.9.2/0/1."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-bc7d68d911463f477a2418e6","versionId":"1454622","versionStart":"2022-09-01","quote":"Het energiehuis kent een energielening+ toe aan natuurlijke personen die nieuwe eigenaars worden van niet-energiezuinige woningen of appartementen, die vanaf 1 januari 2021 tot en met 31 december 2022 via een erfenis of schenking in volle eigendom worden verworven."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-cf445c85783899851a888001","versionId":"1454622","versionStart":"2022-09-01","quote":"De interestvoet van de energielening+ is gelijk aan de wettelijke rente zoals die geldt op het ogenblik dat de kredietovereenkomst wordt gesloten, met een minimum van 2%."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-4821ad1e4800fadc2035e778","versionId":"1439327","versionStart":"2022-01-02","quote":"De niet-energiezuinige woning of het niet-energiezuinig appartement ligt in het Vlaamse Gewest."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-53b70519656c81c66623aab1","versionId":"1439327","versionStart":"2022-01-02","quote":"Tegenover de energielening+ van maximaal 30.000 euro staat de resultaatsverbintenis in hoofde van de kredietnemer om binnen de vijf jaar na de datum van het openvallen van de erfenis of het aanvaarden van de schenking, waarvan het bewijs dient geleverd te worden, de niet-energiezuinige woning energetisch te renoveren tot minstens energielabel C en het niet-energiezuinige appartement tot minstens energielabel B."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-53b70519656c81c66623aab1","versionId":"1439327","versionStart":"2022-01-02","quote":"Tegenover de energielening+ van maximaal 45.000 euro staat de resultaatsverbintenis in hoofde van de kredietnemer om binnen de vijf jaar na de datum van het openvallen van de erfenis of het aanvaarden van de schenking, de niet-energiezuinige woning energetisch te renoveren tot minstens energielabel B en het niet-energiezuinige appartement tot minstens energielabel A."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-53b70519656c81c66623aab1","versionId":"1439327","versionStart":"2022-01-02","quote":"Tegenover de energielening+ van maximaal 60.000 euro staat de resultaatsverbintenis in hoofde van de kredietnemer om binnen de vijf jaar na de datum van het openvallen van de erfenis of het aanvaarden van de schenking, de niet-energiezuinige woning energetisch te renoveren tot minstens energielabel A."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-53b70519656c81c66623aab1","versionId":"1439327","versionStart":"2022-01-02","quote":"De steun wordt verleend onder de ontbindende voorwaarde dat de grondige energetische renovatie of de sloop-en-heropbouw van de niet-energiezuinige woning of het niet-energiezuinige appartement wordt gerealiseerd."}],"actor":{"text":"Borrower of an energielening+: a natural person who became the new owner of a non-energy-efficient home or apartment acquired in full ownership by inheritance or gift from 1 January 2021 to 31 December 2022 (art. 7.9.2/0 § 1, third paragraph).","evidenceIds":["e2"]},"action":{"text":"By derogation from § 2 (statutory interest rate at the time the credit agreement is concluded, at least 2%), no interest is due if the borrower has met the conditions of art. 7.9.2/0/1.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Art. 7.9.2/0/1 § 1: the home or apartment lies in the Flemish Region.","evidenceIds":["e4"]},{"text":"Art. 7.9.2/0/1 § 2: the support is granted under the resolutive condition that the thorough energy renovation or demolition and rebuilding is carried out; within five years of the opening of the inheritance or the acceptance of the gift, the borrower renovates a home to at least label C and an apartment to at least label B (loan up to EUR 30,000), a home to at least B and an apartment to at least A (loan up to EUR 45,000), or a home to at least A (loan up to EUR 60,000).","evidenceIds":["e8","e5","e6","e7"]}],"limitations":["Archived Energiebesluit art. 7.9.2/0, publisher version 1454622 from 1 September 2022, and art. 7.9.2/0/1, version 1439327 from 2 January 2022; no end date and no later version of either in the archive. The authentic Belgian Official Gazette text was not verified.","The acquisition window (1 January 2021 to 31 December 2022) is closed, but under art. 7.9.2/0 § 4 the loan runs up to twenty years, so the exemption can still matter for running loans. Art. 7.9.2/0/1 § 2/1 (same label requirement for all units created) and § 3 (ministerial rules on proof of acquisition) and the loan itself (lk-bc7d68d9-1146-4f47-aa24-18e6d4e5f6a7) are not restated here.","Proposed reading only; not current loan eligibility, not an executable rule or entitlement.","LR5 improvement 2026-12-23: the actor now names the natural-person borrower of the energielening+ and the acquisition window; the § 2 interest rate and the art. 7.9.2/0/1 conditions (Flemish Region, five-year label result obligation by loan tier, resolutive condition) were added with quotations (e2 to e8)."]}
```

## lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260

- inputSha256: `2b760f27f33b458320891f037ae59d332cd9d17752cedea6679d715e64c15444`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-3e8c750b8a27bbf7adc7bf86 (context), flemish-energy-decree-2010/p-50e8d67d7e72e0df5501297c (cited), flemish-energy-decree-2010/p-b5457853cb10d734c92a84e6 (context), flemish-energy-decree-2010/p-644e6de45eb2fe5f5dbd8c2b (context), flemish-energy-decree-2010/p-a154499f549e6c2870b58841 (cited), flemish-energy-decree-2010/p-161b068f659f8e363058334a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260","kind":"threshold","title":"Energiebesluit art. 6.7.7 (version from 5 July 2024): VEKA may request roof-area and other monitoring data from public organisations that are the sole owner, leaseholder or holder of building rights of buildings, or from the electricity offtakers of those buildings, on an offtake point with a gross electricity offtake of more than 250 MWh per calendar year from 2021 and at least 100 MWh per calendar year from 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-50e8d67d7e72e0df5501297c","versionId":"1508305","versionStart":"2024-07-05","quote":"De voormelde afgenomen brutohoeveelheid elektriciteit bedraagt minimaal 100 MWh per kalenderjaar vanaf het jaar 2026."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-50e8d67d7e72e0df5501297c","versionId":"1508305","versionStart":"2024-07-05","quote":"Het VEKA kan de horizontale dakoppervlakte en andere gegevens die nodig zijn om de verplichtingen, vermeld in dit hoofdstuk, op te volgen en te controleren, opvragen bij publieke organisaties die de enige eigenaar, erfpachter of opstalhouder zijn van gebouwen, of bij afnemers van elektriciteit van die gebouwen, aangesloten op hetzelfde afnamepunt, met een afgenomen brutohoeveelheid elektriciteit van meer dan 250 MWh per kalenderjaar vanaf het jaar 2021."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-a154499f549e6c2870b58841","versionId":"1471367","versionStart":"2023-06-24","quote":"In afwijking van artikel 6.7.2 tot en met 6.7.5 gelden de bepalingen in deze afdeling voor publieke organisaties als vermeld in artikel 7.7.3, §1, derde lid, van het Energiedecreet van 8 mei 2009, die de enige eigenaars, erfpachters of opstalhouders zijn van de gebouwen achter het afnamepunt, vermeld in artikel 6.7.7, eerste lid."}],"actor":{"text":"VEKA (may request the data); addressees: public organisations within art. 7.7.3 § 1, third paragraph, of the Energy Decree that are the sole owner, leaseholder or holder of building rights of the buildings, or the electricity offtakers of those buildings, connected to the same offtake point.","evidenceIds":["e2","e3"]},"action":{"text":"VEKA may request the horizontal roof area and other data needed to monitor and check the obligations of this chapter where the offtake point exceeds the threshold; this is a data-request threshold, not itself a PV installation obligation.","evidenceIds":["e2"]},"conditions":[{"text":"The section of arts. 6.7.6 ff. applies, by derogation from arts. 6.7.2 to 6.7.5, to public organisations that are the sole owners, leaseholders or holders of building rights of the buildings behind the offtake point referred to in art. 6.7.7, first paragraph.","evidenceIds":["e3"]}],"quantities":[{"text":"Gross electricity offtake on the offtake point of more than 250 MWh per calendar year from 2021; at least 100 MWh per calendar year from 2026.","evidenceIds":["e2","e1"]}],"limitations":["Archived Energiebesluit art. 6.7.7, publisher version 1508305 from 5 July 2024, no end date and no later version in the archive; art. 6.7.6 version 1471367 from 23 June 2023. The authentic Belgian Official Gazette text was not verified.","Art. 6.7.7 says 'minimaal 100 MWh' from 2026, while art. 6.7.8 § 1 (version from 16 April 2026) uses 'meer dan 100 MWh' for the PV obligation; the boundary at exactly 100 MWh is not resolved here. Through art. 6.7.6 the offtake point of art. 6.7.7, first paragraph also delimits the public-organisation section that contains the PV obligation of art. 6.7.8, which is a separate rule not stated here.","Art. 6.7.7, second paragraph (owners, leaseholders, holders of building rights or offtakers send the requested data within sixty days of receiving VEKA's request) is a separate duty and is not stated as a claim here.","Proposed reading only; no executable rule or entitlement.","LR5 improvement 2026-12-23: the actor now names VEKA and the public organisations or offtakers on the same offtake point (evidence e2, e3); the 250 MWh (from 2021) and 100 MWh (from 2026) thresholds, the art. 6.7.6 scope, the 'minimaal'/'meer dan' boundary question and the separate sixty-day reply duty are recorded."]}
```

## lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692

- inputSha256: `e68b11698ac3c9adb509c3229c41fc6744fba5450c46a3c59b15e119ae762e2d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-867211b9b699b7721d8e0776 (cited), flemish-energy-decree-2010/p-0594c8c73e1e78cbcd78d7f9 (cited), flemish-energy-decree-2010/p-c984186de090aaf02f135bdb (context), flemish-energy-decree-2010/p-e1195e3ec1fcc2961188364a (context), flemish-energy-decree-2010/p-399cfd02e9f07ed9acdaea90 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692","kind":"deadline","title":"Energiebesluit art. 6.4.2 § 3 (version from 1 July 2022, closed window): an applicant for the premium covering the repeated charging of distribution tariffs after the annulment of the compensation scheme (decentralised production installations of at most 10 kVA) had to register via the web application of the electricity distribution system operator before 1 January 2023, failing which the application is inadmissible","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-0594c8c73e1e78cbcd78d7f9","versionId":"1449251","versionStart":"2022-07-01","quote":"§ 3. De aanvrager komt in aanmerking voor de premie, vermeld in paragraaf 1, als hij zich, op straffe van onontvankelijkheid van de aanvraag, uiterlijk voor 1 januari 2023 aanmeldt via een webapplicatie die de elektriciteitsdistributienetbeheerder of zijn werkmaatschappij ter beschikking stelt. De aanmelding bevat minstens al de volgende gegevens en documenten:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-399cfd02e9f07ed9acdaea90","versionId":"1449251","versionStart":"2022-07-01","quote":"Aan de elektriciteitsdistributienetbeheerders wordt een financiële openbaredienstverplichting opgelegd om netgebruikers die beschikken over een decentrale productie-installaties met een nominaal vermogen van maximaal 10 kVA, een premie te geven"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-867211b9b699b7721d8e0776","versionId":"1449251","versionStart":"2022-07-01","quote":"1° de aanvrager was op 1 maart 2021 de afnemer van een toegangspunt waar ook een decentrale productie-installatie met een nominaal vermogen van maximaal 10 kVA op is aangesloten die in dienst genomen is in de periode van 1 januari 2006 tot en met 31 december 2020."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-867211b9b699b7721d8e0776","versionId":"1449251","versionStart":"2022-07-01","quote":"3° voor de decentrale productie-installatie gold op 28 februari 2021 nog de regeling over de compensatie van injectie en afname, vermeld in artikel 15.3.5/12 van het Energiedecreet van 8 mei 2009, vernietigd bij arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof;"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-867211b9b699b7721d8e0776","versionId":"1449251","versionStart":"2022-07-01","quote":"4° er is voor het toegangspunt in kwestie door de elektriciteitsdistributienetbeheerder een digitale meter geplaatst of een andere meter geplaatst die de injectie en afname afzonderlijk kan meten."}],"actor":{"text":"Applicant for the art. 6.4.2 premium paid by electricity distribution system operators to network users with a decentralised production installation of at most 10 kVA.","evidenceIds":["e1","e2"]},"action":{"text":"Register via network operator web application by the stated deadline or application is inadmissible","evidenceIds":["e1"]},"conditions":[{"text":"Eligibility under art. 6.4.2 § 2 (all conditions): on 1 March 2021 the applicant was the offtaker of an access point with a decentralised production installation of at most 10 kVA commissioned from 1 January 2006 to 31 December 2020; the installation was connected and injected during the twelve months before 1 March 2021 (or before the meter was placed, if later); the compensation scheme of art. 15.3.5/12 Energy Decree, annulled by Constitutional Court judgment 5/2021, still applied on 28 February 2021; and a digital meter or another meter measuring injection and offtake separately has been placed.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Before 1 January 2023.","evidenceIds":["e1"]}],"limitations":["Archived Energiebesluit art. 6.4.2, publisher version 1449251 from 1 July 2022, the only archived version, no end date. No amendment, extension or reopening of the deadline appears in the archive; the authentic Belgian Official Gazette text and any instrument not archived were not verified and stay unknown.","The registration must contain at least the applicant's identification and contact details, the account number for payment, the EAN number of the access point of the installation and a signed declaration on honour that the beneficiary paid the prosumer tariff (art. 6.4.2 § 3, 1° to 4°); the operator may ask for further data (§ 4). Premium amounts (§ 6) are not restated here (one premium per EAN: lk-42232b72).","Expired application window in this archived paragraph; not an open 2026 subsidy. Proposed reading only; no executable rule or entitlement.","LR5 improvement 2026-12-23: title and actor name the art. 6.4.2 premium; the § 2 eligibility conditions were added with quotations (e2 to e5); the registration content of § 3, 1° to 4° and the version facts are recorded."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-gipod-decree-2014 p-8e3fd153c2108021d1ce7701 (context by lk-17ea4bdd-3d3f-4dcf-9f14-8f021772583b)

```text
Met behoud van toepassing van de taken van het agentschap, bepaald door of krachtens andere decreten, wordt het agentschap belast met de volgende taken:
1° de ontwikkeling, de openstelling, het beheer, de dienstverlening en het vaststellen van de gebruiksvoorwaarden van het GIPOD;
2° de controle op de registratie van een natuurlijk persoon of rechtspersoon voor de toegang tot het GIPOD, alsook in voorkomend geval de wijziging, schorsing of opheffing van de registratie.
De Vlaamse Regering kan nadere regels bepalen voor de taken, vermeld in het eerste lid, 1° en 2°.
```

### flemish-gipod-decree-2014 p-4f3c8da72c4bc8b20e8464df (cited by lk-17ea4bdd-3d3f-4dcf-9f14-8f021772583b)

```text
Elke natuurlijke persoon of rechtspersoon die het GIPOD gebruikt conform artikel 8 tot en met 12, registreert zich in het GIPOD ten minste vijf werkdagen vóór de uiterlijke termijn voor ingave van de informatie is verstreken. De betrokken personen kunnen daarbij ook andere personen aanwijzen, die namens hen informatie in het GIPOD kunnen ingeven en wijzigen.
```

### flemish-gipod-decree-2014 p-f665f22f236c0893616f7b7c (context by lk-17ea4bdd-3d3f-4dcf-9f14-8f021772583b)

```text
Als de informatie, vermeld in artikel 8 tot en met 12, verandert na ingave in het GIPOD, passen de verantwoordelijke natuurlijke personen of rechtspersonen die informatie zo snel mogelijk en uiterlijk binnen drie werkdagen nadat ze kennis van die wijzigingen hebben gekregen, aan in het GIPOD.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-c5086fa5552281050bb9fa48 (context by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
§6. De beroepsindiener en de herstelinstantie die de bestuurlijke herstelbeslissing heeft genomen, worden binnen tien dagen na de datum van de beslissing, vermeld in paragraaf 5, eerste, tweede en vierde lid, met een beveiligde zending op de hoogte gebracht van die beslissing.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9d6bac7e968f55fcce40a0da (cited by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
ART 15. (vanaf 2026-04-01)
De monetaire waardering, vermeld in artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, gebeurt voor publieke schade aan belangen die door de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 worden beschermd op basis van de regels en de forfaitaire bedragen, vermeld in bijlage 4, die bij dit besluit is gevoegd.
Als de Vlaamse Regering regels en forfaitaire bedragen bepaalt voor de monetaire waardering, vermeld in artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, voor de publieke schade aan door milieuvoorschriften beschermde belangen, worden die regels en forfaitaire bedragen opgenomen in een bijlage bij dit besluit, met een omschrijving van de specifieke publieke schade waarop zij van toepassing zijn.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-af43e2efc8e3cf33a0983372 (context by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
ART 16. (vanaf 2026-04-01)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-e97b177bb27d1bfd3d492c44 (context by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
ART 1. (vanaf 2026-04-01)
Regels en forfaitaire bedragen als vermeld in artikel 15, eerste lid
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-beae06e0b2c8840d32a6603b (cited by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
Artikel 1. §1. De monetaire waardering, vermeld in artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, gebeurt voor publieke schade aan belangen die door de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 worden beschermd op basis van de forfaitaire bedragen, vermeld in de volgende tabel, respectievelijk per vierkante meter vloeroppervlakte of verticaal vlak, per strekkende meter of per stuk:
[image]
De forfaits in de kolom “reguliere waardering” gelden als uitgangspunt voor de monetaire waardering en kunnen met toepassing van artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 verminderd of vermeerderd worden.
In een ruimtelijk kwetsbaar gebied zijn de reguliere forfaits van de kolom met het opschrift "RKG" in de tabel van toepassing.
In een agrarisch gebied of een landschappelijk waardevol agrarisch gebied zijn de reguliere forfaits van de kolom met het opschrift "agrarisch" in de tabel van toepassing.
In een zone met een bestemming van een andere aard dan de bestemming, vermeld in het derde en vierde lid, zijn de reguliere forfaits van de kolom met het opschrift "andere" in de tabel van toepassing.
Voor andere werken, handelingen of wijzigingen worden de kosten geraamd op basis van de bedragen voor de werken, handelingen of wijzigingen, vermeld in de tabel, waarmee ze vergelijkbaar zijn.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-023c9b13a0e46aac34dd58ef (cited by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
§2. De vloeroppervlakte, vermeld in paragraaf 1, wordt berekend over de verschillende bouwlagen van een constructie. De brutovloeroppervlakte wordt buitenmaats berekend.
Het bouwfysische gedeelte van de constructie dat feitelijk hersteld wordt door bouw-of aanpassingswerken, wordt niet meegenomen in de berekeningsbasis.
Met behoud van de toepassing van artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, zijn de forfaits, vermeld in de eerste paragraaf, in de volgende gevallen niet van toepassing:
1° in geval van herstel bij financieel equivalent met betrekking tot illegale verbouwings- of uitbreidingswerken, voor die onderdelen van het gebouw die niet verbouwd of uitgebreid zijn;
2° in geval van herstel bij financieel equivalent met betrekking tot schendingen van de inplanting van constructies, voor die onderdelen die binnen de vergunde of vergund geachte inplanting liggen;
3° in geval van herstel bij financieel equivalent met betrekking schendingen inzake gebruik of schendingen inzake het vergunningsplichtig gewoonlijk gebruik van een grond, voor die onderdelen van het gebouw of de grond die legaal worden gebruikt.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-a075ca19f779188ef35bd7cd (cited by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
§3. De forfaits, vermeld in paragraaf 1, worden vanaf 1 januari 2026, jaarlijks aangepast aan de evolutie van het cijfer van de gezondheidsindex, zoals bepaald in artikel 2, §1, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, volgens de volgende formule: nieuw bedrag: basisbedrag x gezondheidsindex van de maand december die voorafgaat aan de maand januari waarin de aanpassing plaatsvindt/gezondheidsindex december 2026.
De bedragen die volgens de formule, vermeld in het eerste lid, berekend zijn, worden naar de hogere eenheid afgerond.
Bij het te betalen eindbedrag wordt ook altijd een detailopgave gedaan van de berekening en indexering.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-b782b6f8c60eb00038a84ba7 (context by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
ART 1. (vanaf 2026-04-01)
In dit hoofdstuk wordt verstaan onder controle: alle acties die door of namens de toezichthouders, vermeld in artikel 6, §2, van dit besluit, zijn ondernomen, met inbegrip van bezoeken ter plaatse, controle van emissies en toetsing van interne rapporten en opvolgingsdocumenten, toetsing van het eigen controlesysteem, toetsing van de gebruikte technieken en de adequaatheid van het milieubeheer van de installatie. De acties worden ondernomen om na te gaan of en te bevorderen dat installaties aan hun milieuvoorwaarden voldoen en om, als dat nodig is, hun milieueffect te monitoren.
```

### flemish-enforcement-framework-decree-2023-codex p-3b5f1c28ee6c54ada61db43e (context by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
§2. Feitelijk herstel als vermeld in paragraaf 1, gebeurt door een volledige of gedeeltelijke terugkeer naar de referentietoestand, aangepast aan de wettelijke verplichtingen die er rechtstreeks op van toepassing zijn, of minstens een toestand die daaraan kennelijk gelijkwaardig is in het licht van de beschermde belangen. De Vlaamse Regering kan hiervoor nadere regels bepalen.
De overtreder kan niet worden verplicht tot feitelijk herstel in de mate waarin:
1° het niet realiseerbaar is;
2° het kennelijk onevenredig is met de in concreto vastgestelde publieke verliezen;
3° het kennelijk onevenredige schade toebrengt aan de belangen van de overtreder of derden.
```

### flemish-enforcement-framework-decree-2023-codex p-7476566b494b75eea4d0a9f3 (cited by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
§3. Herstel bij financieel equivalent als vermeld in paragraaf 1, gebeurt door een bedrag te betalen dat gelijk is aan de monetaire waardering van de publieke schade die feitelijk onhersteld zal blijven. De Vlaamse Regering kan hiervoor nadere regels bepalen, met inbegrip van het vaststellen van forfaitaire bedragen. In dat laatste geval past de rechtbank of de herstelinstantie de vastgestelde bedragen toe, tenzij een vermindering of vermeerdering noodzakelijk is om een kennelijke wanverhouding met de concrete publieke schade te voorkomen.
```

### flemish-enforcement-framework-decree-2023-codex p-0974e224fec88c0b4852769d (context by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
§4. Naast het herstel van de publieke schade kunnen inperkende maatregelen worden opgelegd, wanneer en voor zolang dat nodig is om het bevolen herstel veilig te stellen.
```

### flemish-enforcement-framework-decree-2023-codex p-cf6e9af1e8ed514dacfd30c8 (context by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
Overtreders die hebben bijgedragen tot publieke schade door hun betrokkenheid bij het misdrijf, de inbreuk of de normschending, zijn hoofdelijk tot het herstel verplicht van deze publieke schade. Ze zijn verplicht inperkende maatregelen te nemen zodra het optreden van publieke verliezen of de toename daarvan waarschijnlijk is.
Overtreders dragen alle kosten die verbonden zijn aan het herstel of het vermijden van de publieke schade, met inbegrip van de kosten die gemaakt zijn door herstelinstanties om de vereiste herstel- of inperkende maatregelen te bepalen.
```

### flemish-enforcement-framework-decree-2023-codex p-1de62c97b0c9aced89b8ee8f (cited by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
§1. De publieke schade wordt integraal hersteld. Het herstel van publieke schade gebeurt feitelijk, of, in zoverre dit niet mogelijk is, bij financieel equivalent.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9b814a6366796b4627e7fb4f (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
ART 4. (vanaf 2026-04-01)
Het verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en binnenvaart, ondertekend in Straatsburg op 9 september 1996 behoort tot de internationale milieuregelgeving, vermeld in artikel 16.1.1, §1, tweede lid, van het decreet van 5 april 1995.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-03288790f59fac47d915894f (cited by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
ART 5. (vanaf 2026-04-01)
De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-85cf009726543395cffa4a18 (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
ART 6. (vanaf 2026-04-01)
```

### flemish-dabm-decree-1995 p-61aac7361927a334ecbfbb49 (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
ART. 16.6.6. (vanaf 2026-04-01)
```

### flemish-dabm-decree-1995 p-e928c9f19b3a897496966bce (cited by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
§1. De Vlaamse Regering bepaalt de lijst van inbreuken voor de Vlaamse regelgeving waarop deze titel van toepassing is. De voormelde lijst bevat een omschrijving van de juridische basis en van de concrete wettelijke verplichting.
De inbreuken, vermeld in het eerste lid, kunnen alleen gedragingen zijn die in strijd zijn met een milieuvoorschrift en die aan al de volgende voorwaarden voldoen:
1° de gedraging betreft geen emissies als vermeld in artikel 16.6.2;
2° de gedraging betreft niet het achterlaten, beheren of overbrengen van afvalstoffen als vermeld in artikel 16.6.3;
3° de gedraging veroorzaakt geen gezondheidsschade of de dood;
4° de gedraging houdt geen schending in van de verplichting om te beschikken over een milieuvergunning, een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, of een erkenning;
5° de gedraging houdt geen schending in van de verplichting om een veiligheids-rapport of een milieueffectrapport op te maken.
```

### flemish-dabm-decree-1995 p-77dfa1b9752c21bcd7357a64 (cited by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro.
```

### flemish-dabm-decree-1995 p-e4a4d481b0eb47d8cf9f8d15 (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
ART. 16.6.7. (vanaf 2026-04-01)
...
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-fbd49334d5f470d2e608348d (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
ART 10. (vanaf 2026-11-03)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
3.2.1, §4, tweede lid | Als dat geen afbreuk doet aan een goede en kwaliteitsvolle taakvervulling, kan voor twee of meer ingedeelde inrichtingen of activiteiten een gezamenlijke milieucoördinator worden aangesteld.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ebe74952adfbc4561d38629c (cited by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3; excerpt; retrieve the complete passage with source.passages)

```text
ART 12. (vanaf 2026-11-03)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
1.5.2.1, vierde lid, eerste zin | Bij elk volgend ingeperkt gebruik van risiconiveau 1 stuurt de gebruiker de risicoanalyse aan de technisch deskundige.
1.5.2.1, vierde lid, tweede zin | De technisch deskundige brengt de bevoegde instantie op de hoogte van de ontvangst van de risicoanalyse van het volgende gebruik van risiconiveau 1.
1.5.2.1, vierde lid, derde zin | De gebruiker kan de activiteit van risiconiveau 1 aanvangen de dag na de verzending van de risicoanalyse.
1.5.2.1, vierde lid, vierde zin | Zodra de technisch deskundige een probleem vaststelt met betrekking tot de risicoanalyse, informeert hij de bevoegde instantie daarover.
4.1.4.2 | De exploitant houdt de gegevens met betrekking tot de door dit reglement of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde meet- en registratieverplichtingen, met inbegrip van de registers en balansen, ter beschikking van de toezichthouder en bewaart ze gedurende ten minste 5 jaar.
4.1.5.2 | Alle documenten en gegevens die in toepassing van dit besluit en van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning wat betreft de exploitatie van ingedeelde inrichtingen en activiteiten moeten bezorgd worden aan de overheid moeten tevens ter beschikking worden gesteld van de werknemersvertegenwoordiging in de ondernemingsraad en van het comité voor preventie en bescherm
[... 5198 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-c1992596fd3afdf4ef136c4a (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3; excerpt; retrieve the complete passage with source.passages)

```text
4.1.9.2.3, §3, eerste en laatste lid | De milieucoördinator stelt jaarlijks een verslag op over de wijze waarop de opdracht, vermeld in paragraaf 1, is vervuld. Dat verslag is bestemd voor de bedrijfsleiding en, in voorkomend geval, voor de ondernemingsraad en het comité voor preventie en bescherming op het werk, of, bij afwezigheid van die organen, voor de vakbondsafvaardiging. Het verslag bevat onder meer een overzicht van de uitgebrachte adviezen en het gevolg dat daaraan is gegeven. (…) Het verslag wordt ten minste gedurende vijf jaar die volgen op het jaar waarop de gegevens betrekking hebben, ter inzage gehouden van de toezichthouder.
4.1.9.2.3, §3, tweede lid | De milieucoördinator bezorgt het verslag vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft aan (…) het comité voor preventie en bescherming op het werk,(…)
4.1.9.2.4, §1 | De aanstelling en de vervanging van een milieucoördinator die werknemer is van de exploitant, de verwijdering uit de functie en de aanstelling van een tijdelijke plaatsvervanger worden door de exploitant, met behoud van de toepassing van paragraaf 2, uitgevoerd na voorafgaand akkoord van het comité voor preventie en bescherming op het werk of, bij afwezigheid ervan, van de vakbondsafvaardiging.
4.1.9.2.4, §2, eerste lid | De exploitant houdt het aanstellingsdossier op de exploitatiezetel ter beschikking van de toezichthouder.
4.1.9.2.4, §2, tweede lid | Als de milieucoördinator niet voldoet aan de voorwaarden, vermeld in artikel 4.1.9.2.2, of als de milieucoördinator de taken, vermeld in dit besluit, niet naar behoren uitvoert, kan de toezichthouder eisen dat de exploitant binnen een termijn die de toezichthouder bepaalt, een andere persoon aanstelt.
4.1.9.5.1, §1, 1° en 2° | De exploitant heeft ten aanzien van het comité voor preventie en bescherming op het werk de volgende verplichtingen: 1° de volgende documenten bezorgen: a) vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft, een afschrift van het milieujaarverslag, vermeld in artikel 4.1.8.2; b) in voorkomend geval, een afschrift van de gevalideerde milieuverklaring; c) alle relevante documenten die verband houden met het milieu of de externe veiligheid en die door de milieureglementering opgelegd zijn; 2° de volgende documenten ter beschikking stellen: a) vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft, het afschrift van de bijlagen bij het milieujaarverslag, vermeld in artikel 4.1.8.2; b) alle al dan niet door de milieureglementering opgelegde relevante documenten die verband houden met het milieu en/of de externe veiligheid; inzonderheid de inlichtingen, verslagen, adviezen en documenten die de eigen onderneming met toepassing van de milieureglementering aan de overheid moet verschaffen of ter inzage moet houden;
4.2.5.2.1, § 4, laatste zin | De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat steeds ter inzage van de toezichthouder ligt.
4.2.5.3.1, § 4, laatste zin | De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat steeds ter inzage van de toezichthouder ligt.
4.2.5.4.2, § 2 | De exploitant moet de resultaten van de uitgevoerde metingen bijhouden in een meetdossier dat steeds ter inzage van de toezichthouders ligt.
4.3.2.2, § 3, derde lid, eerste zin | De afdeling, bevoegd voor milieuhandhaving dient tenminste 10 dagen vóór de aanvang van de werken in kennis gesteld van de aanleg van de in het eerste lid bedoelde meetputten.
4.3.2.2, § 3, derde lid, laatste zin | De exploitant moet een technische steekkaart, opgemaakt of geattesteerd door de aannemer die de meetputten heeft aangelegd, en die alle technische gegevens in verband met de constructie en de uitgevoerde testpomping bevat, ter beschikking houden van de toezichthouder.
4.3.2.3, § 3 | In het geval, vermeld in paragraaf 1, meldt de exploitant aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, de monsternames, metingen of analyses die hij zelf uitvoert en het laboratorium dat de goedkeuring van de methode, vermeld in paragraaf 2, verleend heeft. De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat voor de toezichthouder altijd ter inzage ligt.
4.4.2.4, eerste volzin | De exploitant houdt de schoorsteenhoogteberekening, vermeld in artikel 4.4.2.3, ter beschikking van de toezichthouder.
4.4.5.3, § 1 | De in artikel 4.4.5.2. bedoelde exploitant dient zich in staat van paraatheid te houden voor het treffen van de in artikel 4.4.5.2. bedoelde maatregelen zodra: 1° ofwel het gemeten glijdend 24-uurgemiddelde (over een periode van 24 opeenvolgende uren) van zwaveldioxyde in de omgevingslucht hoger is dan 190 μg/m3; 2° ofwel gedurende drie opeenvolgende uren het gemeten uurgemiddelde van stikstofdioxide in de omgevingslucht hoger is dan 150 μg/m3.
4.4.6.2.1, § 4 | Het programma, vermeld in paragraaf 1, bestaat uit de volgende onderdelen : 1° een opdeling van de inrichting in productie-eenheden, als dat van toepassing is; 2° een inventaris van alle apparaten die het registratiecriterium overschrijden; 3° een meet- en herstelprogramma; 4° een berekening van de emissies; 5° een rapportering.
4.4.6.2.2,§ 2 | Als de meetwaarde van een gemeten apparaat het registratiecriterium overschrijdt, of als er bij een apparaat met een IR-camera een lek gedetecteerd wordt, worden binnen een termijn van twee maanden na de meting de volgende gegevens in een inventaris opgenomen of geactualiseerd: 1° identificatie van het apparaat : type, locatie, identificatienummer; 2° naam product; 3° beschrijving van de productstroom : a) gas of vloeibaar; b) gew% organische stoffen (exclusief methaan; vol% bij gassen), met een dampdruk groter dan 0,3 kPa bij 20 °C; 4° datum en resultaten van de uitgevoerde metingen; 5° de uitgevoerde herstelling en de datum van 
[... 1688 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-719608b09d9c15d0d8e33506 (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
- De Vereniging van Vlaamse Provincies heeft een advies gegeven op 1 juli 2024.
- De Vereniging van Vlaamse Steden en Gemeenten heeft advies gegeven op 3 juli 2024.
- De Raad van State heeft advies nr. 77.080/16 gegeven op 25 november 2024.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk en de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7a3b7d9c4ceabaf187d71e15 (cited by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
ART 25. (vanaf 2026-04-01)
De volgende regelgevende teksten treden in werking op 1 april 2026:
1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° artikel 57ter van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, ingevoegd bij decreet van 26 april 2019;
3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4c9897f575ba170c8670cff4 (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
ART 20. (vanaf 2026-04-01)
De volgende regelingen worden opgeheven:
1° het besluit van de Vlaamse regering van 28 april 2000 betreffende de administratieve geldboete voor het overtreden van een stakingsbevel, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juli 2023;
2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het laatst gewijzigd bij besluit van de Vlaamse Regering van 31 januari 2025;
3° het besluit van de Vlaamse Regering van 4 september 2009 betreffende de selectiecriteria en de vergoedings-, presentie- en reiskostenregeling van de leden van de Hoge Raad voor de Handhavingsuitvoering, gewijzigd bij het besluit van de Vlaamse Regering van 9 februari 2018;
4° het Handhavingsbesluit Ruimtelijke Ordening van 9 februari 2018, gewijzigd bij het besluit van 7 juli 2023;
5° het ministerieel besluit van 23 juli 2020 over het model tot aanvraag van een minnelijke schikking inzake ruimtelijke ordening;
6° het ministerieel besluit van 11 februari 2022 over het model tot aanvraagformulier en herstelattest inzake ruimtelijke ordening.
```

### flemish-dabm-decree-1995 p-6130cb0bf16b3b3756a8c3b8 (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
§3. De personeelsleden die de Vlaamse Regering of haar gemachtigde aanwijst, zijn bevoegd voor de handhaving van de milieuvoorschriften, vermeld in artikel 16.1.1, §1, eerste lid, 5°/2 en 20°.
Het eerste lid wordt opgeheven op de datum die de Vlaamse Regering vast-stelt.
```

### flemish-dabm-decree-1995 p-e741039a1f63c29dcdcc0749 (cited by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
§4. In afwijking van artikel 16.6.6, §1, wordt het niet voldoen aan de milieuvoor-schriften, vermeld in artikel 16.1.1, §1, eerste lid, 5°/2 en 20°, gelijkgesteld met een inbreuk.
De Vlaamse Regering wordt ertoe gemachtigd om de buitenwerkingtreding van het eerste lid te regelen.
```

### flemish-dabm-decree-1995 p-e3e5e6dcfd1712c26cac941f (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
ART 16.1.4. (vanaf 2026-04-01)
Naast de doeleinden, vermeld in artikel 63, §1, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, kunnen beveiligingsmaatregelen ook worden opgelegd voor het beheersen van een aanzienlijk risico voor mens of milieu, ongeacht of er een misdrijf, inbreuk of een normschending bestaat of dreigt voor te komen.
Toezichthouders die gemachtigd zijn om wapens te dragen bij de uitvoering van hun ambtsverrichtingen, beschikken over de bevoegdheden, vermeld in artikel 28 en 37bis van de wet op het politieambt van 5 augustus 1992, als het veiligstellen van hun fysieke integriteit of de uitvoering van hun opdrachten als officier van gerechtelijke politie dat vereist.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-207c26ea3e3e3718f4771a4e (context by lk-dfa51f10-9bd5-43f2-bc4b-2f1434426565)

```text
ART 23. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 15 juli 2011 tot uitvoering van het decreet van 8 mei 2009 betreffende de diepe ondergrond en tot wijziging van diverse besluiten, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
11, § 4, eerste en tweede volzin | Tijdens de duur van de winningsvergunning voor koolwaterstoffen en de eerste vijf jaar na het beëindigen van de winning wordt het meetplan jaarlijks geactualiseerd, en daarna vijfjaarlijks. Die actualiseringen worden met een beveiligde zending aan de minister gemeld.
11, § 5, tweede lid | De resultaten van de metingen worden jaarlijks met een beveiligde zending aan de minister gerapporteerd.
14, § 1, eerste lid | De houder van een winningsvergunning voor koolwaterstoffen dient jaarlijks voor het einde van de derde maand na het aflopen van een winningsperiode per beveiligde zending een aangifte in bij de minister met daarin een opgave van de in de voorbije winningsperiode gewonnen hoeveelheid koolwaterstoffen, in voorkomend geval onverdeeld per type koolwaterstof.
14, § 1, tweede lid | De vergunninghouder noteert maandelijks de gewonnen hoeveelheid koolwaterstoffen, in voorkomend geval onderverdeeld per type koolwaterstof, in een daartoe bijgehouden register. Als hij daar om verzocht wordt, legt de vergunninghouder alle documenten en gegevens voor die nodig zijn om de juistheid van de aangegeven gewonnen hoeveelheid koolwaterstoffen te controleren.
14/38, § 4, eerste en tweede volzin | Tijdens de duur van de opsporingsvergunning voor aardwarmte wordt het meetplan tweejaarlijks geactualiseerd, en tijdens de duur van de winningsvergunning voor aardwarmte wordt het meetplan vijfjaarlijks geactualiseerd. Die actualiseringen worden met een beveiligde zending aan de minister gemeld.
14/38, § 5, tweede lid | De resultaten van de metingen worden jaarlijks aan de minister gerapporteerd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7609550279961aa2042ad3d8 (cited by lk-dfa51f10-9bd5-43f2-bc4b-2f1434426565)

```text
ART 25. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
98, eerste en derde lid | De exploitant van een ingedeelde inrichting of activiteit meldt met een beveiligde zending binnen twee maanden nadat een van de volgende gebeurtenissen zich heeft voorgedaan, aan de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014 : 1° het verval van de vergunning die de exploitatie van een ingedeelde inrichting of activiteit tot voorwerp heeft, vermeld in artikel 99 van het decreet van 25 april 2014; 2° de vrijwillige gedeeltelijke of gehele definitieve stopzetting van de exploitatie van een ingedeelde inrichting of activiteit. (…) De persoon die de melding verricht, gebruikt daarvoor : 1° het formulier, opgenomen in bijlage 20, die bij dit besluit is gevoegd; 2° de in het formulier, vermeld in punt 1°, aangewezen addenda uit de addenda-bibliotheek die is opgenomen in bijlage 2, die bij dit besluit is gevoegd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-05e0f9ad7794dc95c4c05014 (context by lk-dfa51f10-9bd5-43f2-bc4b-2f1434426565)

```text
ART 26. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in Verordening (EG) Nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie, en dit in het licht van de Vlaamse bevoegdheden ter bescherming van het leefmilieu zoals bepaald in artikel 6, § 1, II, eerste lid, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
36, lid 1 | Elke fabrikant, importeur, downstreamgebruiker of distributeur verzamelt alle informatie die hij nodig heeft om zijn verplichtingen krachtens deze verordening te vervullen en houdt die informatie beschikbaar gedurende ten minste tien jaar nadat hij de stof of het mengsel voor het laatst heeft vervaardigd, ingevoerd, geleverd of gebruikt. Deze informatie wordt, onverminderd de titels II en VI, door de bedoelde fabrikant, importeur, downstreamgebruiker of distributeur op verzoek onverwijld verstrekt of beschikbaar gesteld aan een bevoegde instantie van de lidstaat waar hij is gevestigd of aan het Agentschap.
36, lid 2 | Indien een registrant, downstreamgebruiker of distributeur zijn activiteiten beëindigt, of zijn activiteiten geheel of gedeeltelijk overdraagt aan een derde, is degene die verantwoordelijk is voor de liquidatie van de onderneming van de registrant, downstreamgebruiker of distributeur of die de verantwoordelijkheid op zich neemt om de stof of het mengsel in kwestie in de handel te brengen, gehouden aan de verplichting van lid 1 in plaats van de registrant, downstreamgebruiker of distributeur.
41, lid 4 | De registrant verstrekt de vereiste informatie binnen de vastgestelde termijn aan het Agentschap.
46, lid 2 | De registrant verstrekt de vereiste informatie binnen de vastgestelde termijn aan het Agentschap.
63, lid 3 | Alvorens te verwijzen naar een eerdere aanvraag overeenkomstig de leden 1 en 2 actualiseert de latere aanvrager zo nodig de informatie van de oorspronkelijke aanvraag.
```

### flemish-energy-decree-2010 p-a41a8213268cb83adc13ffbd (context by lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174)

```text
§ 1. De steun voor een sectorfederatieovereenkomst wordt toegekend in de vorm van een subsidie. De subsidie wordt toegewezen via een call-systeem. De minister bepaalt per call het maximale steunbedrag waarvoor projecten geselecteerd kunnen worden. De subsidie bedraagt per sectorfederatieovereenkomst maximaal 100.000 euro op jaarbasis.
Een sectorfederatieovereenkomst heeft tot doel om de niet energie-intensieve ondernemingen die lid zijn van de niet-commerciële instelling, aan te zetten om investeringen voor de verbetering van de energie-efficiëntie uit te voeren die niet verplicht zijn door de regelgeving die van toepassing is op de leden van die niet-commerciële instelling. Hierbij kan onder andere ontzorging door de niet-commerciële instelling aangeboden worden aan haar leden om te voldoen aan de wettelijke verplichtingen, zoals bijvoorbeeld het opstellen van een energieaudit onderneming, of een energiebalans onderneming, en ook het ontzorgen van de uitvoering van de verplichte maatregelen, of no-regret maatregelen. Het doel is om door die ontzorging de leden ook aan te zetten om verder te gaan dan de verplichtingen en ook om de realisatie van niet-verplichte maatregelen te bewerkstelligen.
```

### flemish-energy-decree-2010 p-df8cbde6c67b63fa63f0f8b9 (cited by lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174)

```text
§ 2. Alleen personeels-, werkings- en investeringskosten die direct en uitsluitend verbonden zijn aan het project, komen in aanmerking voor subsidiëring. Personeelskosten kunnen aanvaard worden voor maximaal 2 vte op jaarbasis. De aanvaarde personeelskosten worden gesubsidieerd voor 100%. De subsidie voor de werkings- en investeringskosten bedraagt forfaitair 15% van de subsidie voor de aanvaarde personeelskosten.
```

### flemish-energy-decree-2010 p-842b7e7a3df3776c9e4b351b (context by lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174)

```text
§ 3. Een sectorfederatieovereenkomst heeft een duur van maximaal vier jaar.
```

### flemish-energy-decree-2010 p-4a44814030a1243a693dce52 (context by lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174)

```text
De steun wordt toegekend in de vorm van een rentesubsidie die rechtstreeks uitbetaald wordt aan de nieuwe eigenaar(s).
De rentesubsidie is gelijk aan het bedrag van de op de contractuele vervaldagen van het renovatiekrediet door de kredietgever aangerekende en door de kredietnemet effectief betaalde interesten, met uitsluiting van enige nalatigheidsinteresten of andere interesten, vermenigvuldigd met de verhouding tussen een kortingspercentage, in functie van het beoogd label, en de rentevoet waaraan het renovatiekrediet initieel is tegekend. Het kortinspercentage bedraagt voor de volledige looptijd van de lening:
1° 3,5% als label A wordt beoogd;
2° 3% als label B wordt beoogd;
3° 2,5% als label C wordt beoogd;
4° 2% als label D wordt beoogd.
.
De rentesubsidie wordt jaarlijks toegekend gedurende zowel de opnameperiode als de volledige looptijd van het renovatiekrediet, voor zover en zolang voldaan is aan de voorwaarden zoals bepaald in artikel 7.15.2.
In afwijking van het eerste lid wordt vanaf het moment dat de resultaatsverbintenis, vermeld in artikel 7.15.2, § 5, moet zijn behaald het resterend bedrag van de nog uit te keren rentesubsidie beperkt tot:
1° 50% als:
a) de kredietnemer voor zijn niet-energiezuinige woning of appartement middels zijn resultaatsverbintenis label A beoogde maar label B behaalde;
b) de kredietnemer voor zijn niet-energiezuinige woning of appartement middels zijn resultaatsverbintenis label B beoogde maar label C behaalde;
2° 25% als de kredietnemer voor zijn niet-energiezuinige woning of appartement middels zijn resultaatsverbintenis label A beoogde maar label C behaalde.
Het VEKA staat in voor de toekenning en uitbetaling van deze rentesubsidie.
```

### flemish-energy-decree-2010 p-f35aa7198109dd0fb6092f82 (cited by lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174)

```text
Binnen de perken van de beschikbare begrotingsmiddelen of de middelen die de minister daarvoor, na beslissing van de Vlaamse Regering, in het Energiefonds reserveert, kan conform dit hoofdstuk aan niet-commerciële instellingen steun worden verleend voor sectorfederatieovereenkomsten in het Vlaamse Gewest.
```

### flemish-energy-decree-2010 p-98b4b963e73aafdb607f3194 (cited by lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174)

```text
§ 1. De niet-commerciële instellingen dienen een aanvraag voor een subsidie als vermeld in artikel 7.18.2, in na een oproep die de minister bekend maakt in het Belgisch Staatsblad.
De oproep wordt voor de minister opgesteld door het VEKA en bevat minstens de volgende elementen:
1° de te bereiken doelgroepen;
2° de budgettaire enveloppe;
3° de activiteiten waarvoor minimaal resultaatsverbintenissen moeten worden behaald;
4° de minimale rapporteringsvereisten;
5° de uiterste indieningsdatum;
6° de beoordelingscriteria en de weging ervan;
7° de beoordelingsprocedure en de wijze van jurering;
8° de minimumscore die behaald moet worden.
De niet-commerciële instellingen dienen de aanvraag voor een subsidie als vermeld in artikel 7.18.2 in met de documenten die het VEKA daarvoor ter beschikking stelt op haar website.
```

### flemish-energy-decree-2010 p-26a90008bcfcdb4e9469ff67 (context by lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174)

```text
§ 2. Het VEKA beoordeelt de ontvankelijkheid van de aanvragen aan de hand van volgende criteria:
1° de aanvrager is een niet-commerciële instelling;
2° de aanvraag is ingediend op de formulieren die daarvoor zijn voorzien;
3° de aanvraag is volledig en correct ingevuld;
4° de aanvraag is tijdig ingediend.
Het VEKA brengt de aanvrager van wie het aanvraagdossier ontvankelijk is, daarvan binnen een maand nadat het VEKA de aanvraag heeft gekregen, op de hoogte van zijn beslissing over de ontvankelijkheid.
Het VEKA brengt de aanvrager van wie het aanvraagdossier niet ontvankelijk is, binnen een maand nadat het VEKA de aanvraag heeft gekregen, op de hoogte van zijn beslissing over de onontvankelijkheid . Die kennisgeving bevat al de volgende elementen:
1° de motivering conform artikel 2 van de wet van 29 juli 1991 betreffende de uitdrukkelijke motivering van de bestuurshandelingen;
2° de mogelijkheid om alsnog binnen tien dagen vanaf de datum van de kennisgeving de aanvraag te vervolledigen.
```

### flemish-energy-decree-2010 p-cf445c85783899851a888001 (cited by lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7)

```text
§ 2. De interestvoet van de energielening+ is gelijk aan de wettelijke rente zoals die geldt op het ogenblik dat de kredietovereenkomst wordt gesloten, met een minimum van 2%.
```

### flemish-energy-decree-2010 p-f9cec5b05ad8d6811aee022b (cited by lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7)

```text
§ 3. In afwijking van § 2 is echter geen interest verschuldigd als de kredietnemer de voorwaarden heeft nageleefd die worden bepaald in artikel 7.9.2/0/1.
```

### flemish-energy-decree-2010 p-0e9325c44f942e1f53ae711a (context by lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7)

```text
§ 4. De volledige looptijd van de energielening+ bedraagt maximaal twintig jaar.
De looptijd, vermeld in het eerste lid, bevat niet de opnameperiode van de energielening+ die niet langer kan duren dan 24 maanden. Deze opnameperiode kan op gemotiveerd verzoek van het energiehuis en mits voorafgaand schriftelijk akkoord van het energiehuis door de administrateur-generaal van het VEKA met maximaal zes maanden worden verlengd.
```

### flemish-energy-decree-2010 p-4c26f46cce178d2e18018a34 (context by lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7)

```text
*** Als het VEKA in zijn definitieve rapport voor de berekening van de onrendabele toppen en de bandingfactoren, vermeld in artikel 6.2/1.5, vaststelt dat de prijs voor de ingaande stromen gedaald is tot minder dan 15 euro/ton, wordt voor nieuwe aanvragen tot verlenging, ingediend na de publicatie van het definitieve rapport op de website van het VEKA, de prijs voor ingaande stromen gehanteerd uit het meest recente definitieve rapport van het VEKA
3.1.1 M 3.1
Het VEKA legt de waarde vast op basis van de projectparameters. Voor biogas- en biomassainstallaties is de waarde van r gelijk aan 6%. Voor andere technologieën is de waarde van r gelijk aan 3.5%.
3.1.2 M 3.2
...
3.1.3 M 3.3
Het percentage van de verhoogde investeringsaftrek wordt overgenomen zoals gepubliceerd in het Staatsblad.
3.1.4 M 3.4
De marktwaarde van de elektriciteit bij zelfafname of verkoop wordt voor het volgende kalenderjaar vastgesteld door het VEKA op basis van de gemiddelde ENDEX (year ahead) tijdens de meest recente periode van twaalf maanden voor injectie, en op basis van referentiebronnen die vastgesteld worden door het VEKA voor elektriciteit die niet geïnjecteerd wordt. Voor de daaropvolgende jaren wordt deze marktwaarde geïndexeerd.
In afwijking van het eerste lid, wordt voor projecten waarvoor de onrendabele top niet geactualiseerd wordt, zoals bepaald in art. 7.1.4/1, § 4, derde lid van het Energiedecreet, de marktwaarde van de elektriciteit bij zelfafname of verkoop voor het volgende kalenderjaar vastgesteld door het VEKA op basis van de gemiddelde ENDEX (year ahead) tijdens de meest recente periode van 24 maanden voor injectie, en op basis van referentiebronnen die vastgesteld worden door het VEKA voor elektriciteit die niet geïnjecteerd wordt.
3.1.5 M 3.5
Het VEA legt de waarde vast volgens modelparameters zoals gebruikt door VITO of andere referentiebronnen. Parameter b wordt voor alle lopende projecten met startdatum voor 1 januari 2013 geactualiseerd.
```

### flemish-energy-decree-2010 p-bc7d68d911463f477a2418e6 (cited by lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7)

```text
§ 1. Binnen de beschikbare begrotingskredieten stelt het Vlaamse Gewest met een kredietlijn leningen ter beschikking van een energiehuis, dat optreedt als sociale kredietgever, als vermeld in artikel VII.3, § 4, 2°, van het Wetboek van economisch recht.
De leningen, vermeld in het eerste lid, zijn terugbetaalbaar op basis van het aflossingsgedeelte van de mensualiteiten, die door de ontleners, vermeld in het derde lid, aan het energiehuis verschuldigd zijn, met behoud van toepassing van afdeling IV.
Het energiehuis kent een energielening+ toe aan natuurlijke personen die nieuwe eigenaars worden van niet-energiezuinige woningen of appartementen, die vanaf 1 januari 2021 tot en met 31 december 2022 via een erfenis of schenking in volle eigendom worden verworven. Die lening dient ter ondersteuning van de grondige energetische renovatie of de sloop-en-heropbouw van niet-energiezuinige woningen of appartementen onder de voorwaarden, vermeld in artikel 7.9.2/0/1.
Indien ten gevolge de renovatie of de sloop-en-heropbouw het aantal wooneenheden lager zal zijn dan het aantal wooneenheden die voor de start van de renovatie of sloop-en-heropbouw aanwezig waren, dan kunnen slechts energieleningen+ worden verkregen ten belope van maximaal het beoogd aantal wooneenheden na de renovatie of sloop-en-heropbouw. Het aantal wooneenheden voor en na de renovatie of sloop-en-heropbouw wordt bepaald in functie van het aantal beschikbare energieprestatiecertificaten voor de desbetreffende wooneenheden.
De Energielening+ kan niet gecumuleerd worden met de rentesubsidie, vermeld in artikel 7.15.2 tot en met 7.15.5.
```

### flemish-energy-decree-2010 p-b1852dc55be058ac8ba005e2 (context by lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7)

```text
...
```

### flemish-energy-decree-2010 p-4821ad1e4800fadc2035e778 (cited by lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7)

```text
§ 1. De niet-energiezuinige woning of het niet-energiezuinig appartement ligt in het Vlaamse Gewest.
```

### flemish-energy-decree-2010 p-53b70519656c81c66623aab1 (cited by lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7)

```text
§ 2. De steun wordt verleend onder de ontbindende voorwaarde dat de grondige energetische renovatie of de sloop-en-heropbouw van de niet-energiezuinige woning of het niet-energiezuinige appartement wordt gerealiseerd.
Tegenover de energielening+ van maximaal 30.000 euro staat de resultaatsverbintenis in hoofde van de kredietnemer om binnen de vijf jaar na de datum van het openvallen van de erfenis of het aanvaarden van de schenking, waarvan het bewijs dient geleverd te worden, de niet-energiezuinige woning energetisch te renoveren tot minstens energielabel C en het niet-energiezuinige appartement tot minstens energielabel B.
Tegenover de energielening+ van maximaal 45.000 euro staat de resultaatsverbintenis in hoofde van de kredietnemer om binnen de vijf jaar na de datum van het openvallen van de erfenis of het aanvaarden van de schenking, de niet-energiezuinige woning energetisch te renoveren tot minstens energielabel B en het niet-energiezuinige appartement tot minstens energielabel A.
Tegenover de energielening+ van maximaal 60.000 euro staat de resultaatsverbintenis in hoofde van de kredietnemer om binnen de vijf jaar na de datum van het openvallen van de erfenis of het aanvaarden van de schenking, de niet-energiezuinige woning energetisch te renoveren tot minstens energielabel A.
§ 2/1. In afwijking van paragraaf 2 geldt, indien bij een renovatie of sloop-en-heropbouw meerdere wooneenheden worden gecreëerd, dezelfde energielabel-eis, zoals vermeld in paragraaf 2, voor alle wooneenheden.
```

### flemish-energy-decree-2010 p-df9cdfbef905b42f9ba3b858 (context by lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7)

```text
§ 3. De minister kan nadere regels bepalen met betrekking tot de wijze waarop die verwerving kan worden aangetoond.
```

### flemish-energy-decree-2010 p-3e8c750b8a27bbf7adc7bf86 (context by lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260)

```text
Het VEKA kan de horizontale dakoppervlakte en andere gegevens die nodig zijn om de verplichtingen, vermeld in dit hoofdstuk, op te volgen en te controleren, opvragen bij eigenaars, erfpachters of opstalhouders van gebouwen, of bij afnemers van elektriciteit van die gebouwen, aangesloten op hetzelfde afnamepunt, met een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh per kalenderjaar vanaf het jaar 2021.
De eigenaars, erfpachters of opstalhouders van de gebouwen of de afnemers bezorgen de gevraagde gegevens, vermeld in het eerste lid, binnen zestig dagen na de dag waarop ze de vraag van het VEKA, vermeld in het eerste lid, hebben ontvangen.
```

### flemish-energy-decree-2010 p-50e8d67d7e72e0df5501297c (cited by lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260)

```text
Het VEKA kan de horizontale dakoppervlakte en andere gegevens die nodig zijn om de verplichtingen, vermeld in dit hoofdstuk, op te volgen en te controleren, opvragen bij publieke organisaties die de enige eigenaar, erfpachter of opstalhouder zijn van gebouwen, of bij afnemers van elektriciteit van die gebouwen, aangesloten op hetzelfde afnamepunt, met een afgenomen brutohoeveelheid elektriciteit van meer dan 250 MWh per kalenderjaar vanaf het jaar 2021. De voormelde afgenomen brutohoeveelheid elektriciteit bedraagt minimaal 100 MWh per kalenderjaar vanaf het jaar 2026.
De eigenaars, erfpachters of opstalhouders van de gebouwen of de afnemers bezorgen de gevraagde gegevens, vermeld in het eerste lid, binnen zestig dagen na de dag waarop ze de vraag van het VEKA, vermeld in het eerste lid, hebben ontvangen.
```

### flemish-energy-decree-2010 p-b5457853cb10d734c92a84e6 (context by lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260)

```text
Het platform waarbinnen de energieverbruiks- en productiegegevens en, waar beschikbaar, de fysische kenmerken van de installaties en gebouwen, van de gebouwen waarvan openbare besturen gebruiker zijn publiek beschikbaar is als open data, is de databank “Terra Patrimonium- en energiedatabank Vlaanderen” die wordt beheerd door het Vlaams Energiebedrijf.
```

### flemish-energy-decree-2010 p-644e6de45eb2fe5f5dbd8c2b (context by lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260)

```text
([12]) Het resultaat van de deling van het moleculaire gewicht van CO2 (44,010 g/mol) door het moleculaire gewicht van koolstof (12,011 g/mol) is 3,664.
([13]) Akkerland als gedefinieerd door het IPCC.
([14]) Vaste gewassen worden gedefinieerd als meerjarige gewassen waarvan de stam gewoonlijk niet jaarlijks wordt geoogst, zoals hakhout met een korte omlooptijd en oliepalm.
([15]) Besluit 2010/335/EU van de Commissie van 10 juni 2010 betreffende richtsnoeren voor de berekening van de terrestrische koolstofvoorraden voor de doeleinden van bijlage V van Richtlijn 2009/28/EG (PB L 151 van 17.6.2010, blz. 19).
([16]) Verordening (EU) 2018/841 van het Europees Parlement en de Raad van 30 mei 2018 inzake de opname van broeikasgasemissies en -verwijderingen door landgebruik, verandering in landgebruik en bosbouw in het klimaat- en energiekader 2030 en tot wijziging van Verordening (EU) nr. 525/2013 en Besluit nr. 529/2013/EU (PB L 156 van 19.6.2018, blz. 1).
([17]) Richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad (PB L 140 van 5.6.2009, blz. 114).
([18]) Geldt alleen voor biobrandstoffen vervaardigd uit dierlijke bijproducten die als categorie 1- en categorie 2-materiaal zijn ingedeeld overeenkomstig Verordening (EG) nr. 1069/2009, waarvoor de emissies in verband met de hygiënisatie bij het uitsmelten niet in aanmerking worden genomen.
([19]) Standaardwaarden voor processen die gebruikmaken van WKK gelden alleen als alle proceswarmte van WKK afkomstig is.
([20]) Het vervoer van landbouwgrondstoffen naar de verwerkingsinstallatie is opgenomen in de waarde voor „teelt” overeenkomstig de methode in het verslag van de Commissie van 25 februari 2010 betreffende de duurzaamheidseisen voor het gebruik van vaste en gasvormige biomassa bij elektriciteitsproductie, verwarming en koeling. De waarde voor vervoer van silomais stemt overeen met 0,4 g CO2eq/MJ biogas.
([21]) Open opslag van digestaat leidt tot bijkomende emissies van methaan, die afhankelijk zijn van het weer, het substraat en de efficiëntie van de vergisting. Bij deze berekeningen worden de waarden geacht gelijk te zijn aan 0,05 MJ CH4/MJ biogas voor mest, 0,035 MJ CH4/MJ biogas voor mais en 0,01 MJ CH4/MJ biogas voor bioafval.
([22]) Gesloten opslag betekent dat het door het vergistingsproces verkregen digestaat wordt opgeslagen in een gasdichte tank, en het bijkomende biogas dat vrijkomt tijdens de opslag wordt beschouwd als gerecupereerd voor de productie van extra elektriciteit of biomethaan.
([23]) Deze categorie omvat de volgende categorieën van technologieën voor de omzetting van biogas in biomethaan: Pressure Swing Adsorption (PSA), Pressure Water Scrubbing (PWS), Membranes, Cryogenic, en Organic Physical Scrubbing (OPS). Het omvat een emissie van 0,03 MJ CH4/MJ biomethaan voor de emissie van methaan in de rookgassen.
([24]) Deze categorie omvat de volgende categorieën van technologieën voor de omzetting van biogas in biomethaan: Pressure Water Scrubbing (PWS) wanneer water wordt gerecycled, Pressure Swing Adsorption (PSA), Chemical Scrubbing, Organic Physical Scrubbing (OPS), Membranes en Cryogenic upgrading. Voor deze categorie wordt geen rekening gehouden met methaanemissies (als het rookgas methaan bevat, wordt dit verbrand).
```

### flemish-energy-decree-2010 p-a154499f549e6c2870b58841 (cited by lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260)

```text
In afwijking van artikel 6.7.2 tot en met 6.7.5 gelden de bepalingen in deze afdeling voor publieke organisaties als vermeld in artikel 7.7.3, §1, derde lid, van het Energiedecreet van 8 mei 2009, die de enige eigenaars, erfpachters of opstalhouders zijn van de gebouwen achter het afnamepunt, vermeld in artikel 6.7.7, eerste lid.
```

### flemish-energy-decree-2010 p-161b068f659f8e363058334a (context by lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260)

```text
Als een netgebruiker verzoekt om een digitale meter te plaatsen, zoals vermeld in artikel 4.1.22/2, 1° en 7° van het Energiedecreet van 8 mei 2009, bevestigt de distributienetbeheerder de ontvangst van deze aanvraag binnen tien werkdagen nadat hij de aanvraag van de netgebruiker heeft ontvangen.
Daarbij meldt de distributienetbeheerder aan de netgebruiker dat de centrale verwarmingsketel gekeurd moet zijn in overeenstemming met artikel 8 van het Besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater en dat enkel indien dit het geval is, de distributienetbeheerder instaat voor de eventuele kost voor heropstart of het opnieuw afstellen van de ketel, zoals bepaald in het zesde lid.
In geval van nieuwe decentrale productie-installaties met een AC-vermogen van meer dan 10 kVA, wordt tot 1 januari 2021 bij een metervervanging op verzoek van de netgebruiker een AMR-meter geplaatst.
In geval de plaatsing een expliciete vraag tot vervroegde plaatsing van een digitale meter voor elektriciteit of aardgas betreft, zoals vermeld in artikel 4.1.22/2, eerste lid, 7° van het Energiedecreet, wordt de digitale meter voor aardgas respectievelijk elektriciteit op hetzelfde moment geplaatst en staat de distributienetbeheerder in voor de kosten van de plaatsing en indienststelling van de meter die niet expliciet werd aangevraagd door de netgebruiker.
Behoudens ingeval de plaatsing van de digitale meter een aanpassing aan de aansluiting vergt of een wijziging of aanpassing van de meterlocatie dient te gebeuren, neemt de distributienetbeheerder de oude meetinrichting weg en plaatst hij een digitale meter binnen dertig werkdagen na de verzending aan de netgebruiker van de ontvangstbevestiging van de aanvraag.
Indien er kosten ontstaan voor de heropstart of het opnieuw afstellen van de centrale verwarmingsinstallatie als gevolg van de plaatsing van een digitale meter voor aardgas staat de distributienetbeheerder hiervoor in, indien de ketel gekeurd is in overeenstemming met artikel 8 van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater.
```

### flemish-energy-decree-2010 p-867211b9b699b7721d8e0776 (cited by lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692)

```text
§ 2. Een aanvrager komt in aanmerking voor de premie, vermeld in paragraaf 1, als al de volgende voorwaarden zijn vervuld:
1° de aanvrager was op 1 maart 2021 de afnemer van een toegangspunt waar ook een decentrale productie-installatie met een nominaal vermogen van maximaal 10 kVA op is aangesloten die in dienst genomen is in de periode van 1 januari 2006 tot en met 31 december 2020. Als op dat toegangspunt verschillende decentrale productie-installaties zijn aangesloten worden alle decentrale installaties die op hetzelfde EAN-nummer aangesloten zijn, in rekening gebracht om het nominaal vermogen te bepalen;
2° de decentrale productie-installatie, vermeld in 1°, is aangesloten op het elektriciteitsdistributienet, is in staat haar elektriciteit te injecteren op het elektriciteitsdistributienet en heeft dat gedurende de twaalf maanden vóór 1 maart 2021, of als dat later was gedurende de twaalf maanden voorafgaand aan de plaatsing van de digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten, nog gedaan;
3° voor de decentrale productie-installatie gold op 28 februari 2021 nog de regeling over de compensatie van injectie en afname, vermeld in artikel 15.3.5/12 van het Energiedecreet van 8 mei 2009, vernietigd bij arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof;
4° er is voor het toegangspunt in kwestie door de elektriciteitsdistributienetbeheerder een digitale meter geplaatst of een andere meter geplaatst die de injectie en afname afzonderlijk kan meten.
```

### flemish-energy-decree-2010 p-0594c8c73e1e78cbcd78d7f9 (cited by lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692)

```text
§ 3. De aanvrager komt in aanmerking voor de premie, vermeld in paragraaf 1, als hij zich, op straffe van onontvankelijkheid van de aanvraag, uiterlijk voor 1 januari 2023 aanmeldt via een webapplicatie die de elektriciteitsdistributienetbeheerder of zijn werkmaatschappij ter beschikking stelt. De aanmelding bevat minstens al de volgende gegevens en documenten:
1° de unieke identificatie, het rijksregisternummer, het bis-nummer of het ondernemingsnummer, en de contactgegevens van de aanvrager van de premie;
2° het rekeningnummer waarop de premie wordt uitbetaald;
3° de identificatie van de decentrale productie-installatie aan de hand van het EAN-nummer van het toegangspunt;
4° een verklaring op erewoord die is ondertekend door de aanvrager en waarin wordt vermeld dat de begunstigde het elektriciteitsdistributienettarief onder de vorm van het prosumententarief heeft betaald.
```

### flemish-energy-decree-2010 p-c984186de090aaf02f135bdb (context by lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692)

```text
§ 4. De elektriciteitsdistributienetbeheerder of zijn werkmaatschappij kunnen bij de aanvrager de nodige bijkomende gegevens opvragen die aantonen dat aan de voorwaarden, vermeld in paragraaf 2 en 3, is voldaan.
```

### flemish-energy-decree-2010 p-e1195e3ec1fcc2961188364a (context by lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692)

```text
§ 4. Elektriciteitsdistributienetbeheerders en beheerders van het plaatselijk vervoersnet van elektriciteit stellen per premiecategorie, vermeld in titel VI, hoofdstuk IV, afdeling I, alle informatie waarover ze beschikken over de interpretatie- en beslissingsregels voor het verstrekken van die premies, alsook wijzigingen ervan, ter beschikking van het VEKA, op eenvoudig verzoek van het VEKA of uit eigen beweging.
```

### flemish-energy-decree-2010 p-399cfd02e9f07ed9acdaea90 (cited by lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692)

```text
§ 1. Aan de elektriciteitsdistributienetbeheerders wordt een financiële openbaredienstverplichting opgelegd om netgebruikers die beschikken over een decentrale productie-installaties met een nominaal vermogen van maximaal 10 kVA, een premie te geven om de kosten van het meermaals aanrekenen van de elektriciteitsdistributienettarieven bij de inwerkingtreding van de vernietiging bij arrest nr. 5/2021 van 14 januari 2021 van de regeling over de compensatie van injectie en afname, vermeld in artikel 15.3.5/12 van het Energiedecreet van 8 mei 2009, te dekken.
```

