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
  "seconds": 36.1,
  "detail": "run by the remote factory executor at 26b1061cd7eb253a3e01a6c49ce0d724c5a4a880"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 26b1061cd7eb253a3e01a6c49ce0d724c5a4a880"
 }
]
```

## lk-17ea4bdd-3d3f-4dcf-9f14-8f021772583b

- inputSha256: `1bb59d589e1a9000fbd2c30165d0465251572ac5c0a2dfe3b12e9bff163e2bd6`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-8e3fd153c2108021d1ce7701 (context), flemish-gipod-decree-2014/p-4f3c8da72c4bc8b20e8464df (cited), flemish-gipod-decree-2014/p-f665f22f236c0893616f7b7c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-17ea4bdd-3d3f-4dcf-9f14-8f021772583b","kind":"obligation","title":"GIPOD user registration timing","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-4f3c8da72c4bc8b20e8464df","versionId":"1243454","versionStart":"2016-07-01","quote":"Elke natuurlijke persoon of rechtspersoon die het GIPOD gebruikt conform artikel 8 tot en met 12, registreert zich in het GIPOD ten minste vijf werkdagen vóór de uiterlijke termijn voor ingave van de informatie is verstreken."}],"actor":{"text":"Natural or legal person using GIPOD under articles 8 to 12.","evidenceIds":["e1"]},"action":{"text":"Register in GIPOD.","evidenceIds":["e1"]},"conditions":[{"text":"Use of GIPOD in accordance with articles 8 to 12.","evidenceIds":["e1"]}],"timing":[{"text":"At least five working days before the final information-entry deadline expires.","evidenceIds":["e1"]}],"limitations":["Draft interpretation of archived article 7 only; verify current consolidated and authentic texts, articles 8–12, exceptions, transitional measures and the applicable information-entry deadline. Empty exceptions does not establish that none exist.","Publisher version date is not a verified effective period for this proposition. No executable rule."]}
```

## lk-7822fcd6-6d80-4f87-a320-30860391c93d

- inputSha256: `400f28c55d765052463dab8a3e25dce38310434549f428af1ecaf12e728018f8`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-3f835b318c6f78e5c1cc394f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-50262597b9939577d1552427 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-a1cda132b27b724c7d918d11 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-76aea3365bdd8ad7183fccf9 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-12346bfad00a80e84e5d5947 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7822fcd6-6d80-4f87-a320-30860391c93d","kind":"obligation","title":"Omgevingshandhavingsbesluit art. 17: goods removed and stored during ex officio execution of a restoration or security decision (art. 71 Kaderdecreet) are recorded in a custody report, a copy of which goes to the person who controlled them and the known right holder; return may be withheld until execution and storage costs are paid; goods not claimed within ninety days may be sold, given away or destroyed, never within fourteen days of the copy unless hazardous or perishable","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-50262597b9939577d1552427","versionStart":"2026-04-01","quote":"Als zaken op grond van de bevoegdheid, vermeld in artikel 71, §1, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden meegevoerd en opgeslagen, meldt de gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in artikel 16.1.3, §1, eerste lid, van het decreet van 5 april 1995, of artikel 1.4.9, §1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, dat in een verslag van bewaring."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-50262597b9939577d1552427","versionStart":"2026-04-01","quote":"Een afschrift van het verslag van bewaring wordt verstrekt aan degene die de zaken onder beheer had en, als dat een andere persoon is en als die bekend is, aan de rechthebbende."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a1cda132b27b724c7d918d11","versionStart":"2026-04-01","quote":"zijn bevoegd om de afgifte op te schorten tot de kosten die verbonden zijn aan de ambtshalve uitvoering van de bestuurlijke herstel- of beveiligingsbeslissing, met inbegrip van de kosten voor de voorbereiding ervan, en de kosten van bewaring, zijn voldaan."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a1cda132b27b724c7d918d11","versionStart":"2026-04-01","quote":"kan de afgifte alleen afhankelijk worden gesteld van de betaling van de kosten van bewaring."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-76aea3365bdd8ad7183fccf9","versionStart":"2026-04-01","quote":"Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-76aea3365bdd8ad7183fccf9","versionStart":"2026-04-01","quote":"Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-76aea3365bdd8ad7183fccf9","versionStart":"2026-04-01","quote":"De termijn van negentig dagen, vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden."},{"id":"e9","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a1cda132b27b724c7d918d11","versionStart":"2026-04-01","quote":"zorgen voor de bewaring van de opgeslagen zaken en geven die zaken terug aan de rechthebbende."}],"actor":{"text":"The bailiff, supervisor or restoration authority that removes and stores goods, and the person who controlled them or the right holder (for example a contractor whose equipment or materials are removed from a site).","evidenceIds":["e1","e2"]},"action":{"text":"The goods are recorded in a custody report with a copy to the person who controlled them and the known right holder; they are kept and returned to the right holder.","evidenceIds":["e1","e2","e9"]},"conditions":[{"text":"Return can be suspended until the costs of the ex officio execution (including preparation) and of storage are paid; if no right holder is a liable offender or holder of rights under art. 71 § 2, only storage costs can be required.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The ninety days need not be awaited when storage and disposal costs become disproportionate to the value; sale, transfer or destruction never within fourteen days of the copy, except hazardous or perishable substances.","evidenceIds":["e8","e6"]}],"timing":[{"text":"Unclaimed after ninety days from removal: sale, free transfer or destruction; not within fourteen days of the copy.","evidenceIds":["e5","e6"]},{"text":"The decree applies from 1 April 2026.","evidenceIds":["e7"]}],"quantities":[{"text":"Ninety days; fourteen days.","evidenceIds":["e5","e6"]}],"limitations":["Implements art. 71 § 1, second paragraph of the Kaderdecreet (sealing and removal during ex officio execution; see lk-02b118c4, lk-07e4f292). Reasonable efforts must be made to identify the right holder and tell that person in time of the intended transfer or destruction (art. 17 § 3, third subparagraph); not restated as a separate claim.","A Flie equipment or vehicle record could note a custody report and its date as company-entered data so the ninety-day claim period is visible; Flie should not compute legal consequences.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites articles of the decree itself, which have one version each in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce

- inputSha256: `cb37965a1a19d99f260a31716eafe82aa7b05d79e21ee018e380f1b77e0328a4`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-9821ac0879adc3b2676e99bd (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-76aea3365bdd8ad7183fccf9 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-12346bfad00a80e84e5d5947 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-2a64b06cce5c7f02009f9a9b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce","kind":"amendment","title":"Omgevingshandhavingsbesluit arts. 20 and 25: the decree applies from 1 April 2026 (art. 18 from the day after publication in the Belgian Official Gazette) and from that date repeals the decree of 28 April 2000 on the administrative fine for breaching a stop order (stakingsbevel), the Milieuhandhavingsbesluit of 12 December 2008 implementing title XVI DABM, and the Handhavingsbesluit Ruimtelijke Ordening of 9 February 2018","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-4c9897f575ba170c8670cff4","versionStart":"2026-04-01","quote":"1° het besluit van de Vlaamse regering van 28 april 2000 betreffende de administratieve geldboete voor het overtreden van een stakingsbevel, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juli 2023;\n2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het laatst gewijzigd bij besluit van de Vlaamse Regering van 31 januari 2025;"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-4c9897f575ba170c8670cff4","versionStart":"2026-04-01","quote":"4° het Handhavingsbesluit Ruimtelijke Ordening van 9 februari 2018, gewijzigd bij het besluit van 7 juli 2023;"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;"},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-12346bfad00a80e84e5d5947","versionStart":"2025-07-29","quote":"ART 18. (vanaf 2025-07-29)"}],"actor":{"text":"The Flemish Government.","evidenceIds":["e3"]},"action":{"text":"Brings the decree (and most chapters of the decree of 26 April 2024 implementing the Kaderdecreet in sectoral decrees) into force on 1 April 2026 and repeals the earlier environmental and spatial-planning enforcement decrees, including the decree on the administrative fine for breaching a stop order.","evidenceIds":["e1","e2","e3","e4","e5"]},"timing":[{"text":"1 April 2026; art. 18 (allocation of enforcement proceeds to municipalities) from the day after publication, shown in Codex as 29 July 2025.","evidenceIds":["e3","e4","e6"]}],"limitations":["Stop orders on construction sites and fines for ignoring them now follow the Kaderdecreet (security measures, lk-d8904653; penalties, lk-ecf981d1) and the amended Spatial Planning Code, not the repealed 2000 decree; the replacement rules for spatial planning were not researched here.","Facts before 1 April 2026 may still be handled under transitional rules of the Kaderdecreet (lk-0b6f571f); not re-examined.","Points 3°, 5° and 6° of art. 20 (High Council members' fees; ministerial model forms for spatial-planning settlements and restoration certificates) were read and not restated.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites articles of the decree itself, which have one version each in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-acc31cd1-b002-48c8-a606-c44544434ae8

- inputSha256: `0f2a838855251e83dbcc4758bc9eff4a827afe8571636555dd0c6b2226c8bac2`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-c5086fa5552281050bb9fa48 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9d6bac7e968f55fcce40a0da (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-af43e2efc8e3cf33a0983372 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-e97b177bb27d1bfd3d492c44 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-beae06e0b2c8840d32a6603b (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-023c9b13a0e46aac34dd58ef (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-a075ca19f779188ef35bd7cd (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-b782b6f8c60eb00038a84ba7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-acc31cd1-b002-48c8-a606-c44544434ae8","kind":"financial","title":"Omgevingshandhavingsbesluit art. 15 and annex 4: the monetary valuation for restoration by financial equivalent of spatial-planning damage (art. 48 § 3 Kaderdecreet) uses flat amounts per m² of floor or vertical surface, per running metre or per item, with separate columns for spatially vulnerable areas, agricultural areas and other zones; floor area is gross, measured outside, over all storeys; parts lawfully built, placed or used are excluded; amounts are indexed yearly to the health index; no such valuation is yet set for environmental damage","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-9d6bac7e968f55fcce40a0da","versionStart":"2026-04-01","quote":"De monetaire waardering, vermeld in artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, gebeurt voor publieke schade aan belangen die door de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 worden beschermd op basis van de regels en de forfaitaire bedragen, vermeld in bijlage 4, die bij dit besluit is gevoegd."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-9d6bac7e968f55fcce40a0da","versionStart":"2026-04-01","quote":"Als de Vlaamse Regering regels en forfaitaire bedragen bepaalt voor de monetaire waardering, vermeld in artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, voor de publieke schade aan door milieuvoorschriften beschermde belangen, worden die regels en forfaitaire bedragen opgenomen in een bijlage bij dit besluit"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-beae06e0b2c8840d32a6603b","versionStart":"2026-04-01","quote":"gebeurt voor publieke schade aan belangen die door de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 worden beschermd op basis van de forfaitaire bedragen, vermeld in de volgende tabel, respectievelijk per vierkante meter vloeroppervlakte of verticaal vlak, per strekkende meter of per stuk:\n[image]"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-beae06e0b2c8840d32a6603b","versionStart":"2026-04-01","quote":"De forfaits in de kolom “reguliere waardering” gelden als uitgangspunt voor de monetaire waardering en kunnen met toepassing van artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 verminderd of vermeerderd worden."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-beae06e0b2c8840d32a6603b","versionStart":"2026-04-01","quote":"In een ruimtelijk kwetsbaar gebied zijn de reguliere forfaits van de kolom met het opschrift \"RKG\" in de tabel van toepassing."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-023c9b13a0e46aac34dd58ef","versionStart":"2026-04-01","quote":"De vloeroppervlakte, vermeld in paragraaf 1, wordt berekend over de verschillende bouwlagen van een constructie. De brutovloeroppervlakte wordt buitenmaats berekend."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-023c9b13a0e46aac34dd58ef","versionStart":"2026-04-01","quote":"1° in geval van herstel bij financieel equivalent met betrekking tot illegale verbouwings- of uitbreidingswerken, voor die onderdelen van het gebouw die niet verbouwd of uitgebreid zijn;"},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a075ca19f779188ef35bd7cd","versionStart":"2026-04-01","quote":"De forfaits, vermeld in paragraaf 1, worden vanaf 1 januari 2026, jaarlijks aangepast aan de evolutie van het cijfer van de gezondheidsindex"},{"id":"e9","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a075ca19f779188ef35bd7cd","versionStart":"2026-04-01","quote":"Bij het te betalen eindbedrag wordt ook altijd een detailopgave gedaan van de berekening en indexering."},{"id":"e10","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a075ca19f779188ef35bd7cd","versionStart":"2026-04-01","quote":"gezondheidsindex van de maand december die voorafgaat aan de maand januari waarin de aanpassing plaatsvindt/gezondheidsindex december 2026."},{"id":"e11","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-023c9b13a0e46aac34dd58ef","versionStart":"2026-04-01","quote":"2° in geval van herstel bij financieel equivalent met betrekking tot schendingen van de inplanting van constructies, voor die onderdelen die binnen de vergunde of vergund geachte inplanting liggen;"},{"id":"e12","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-023c9b13a0e46aac34dd58ef","versionStart":"2026-04-01","quote":"3° in geval van herstel bij financieel equivalent met betrekking schendingen inzake gebruik of schendingen inzake het vergunningsplichtig gewoonlijk gebruik van een grond, voor die onderdelen van het gebouw of de grond die legaal worden gebruikt."}],"actor":{"text":"The restoration authority or court valuing public damage to spatial-planning interests when restoration takes the form of a financial equivalent; the offender who pays it.","evidenceIds":["e1","e3"]},"action":{"text":"Values the damage with the flat amounts of the annex 4 table (per m² floor or vertical surface, per running metre or per item), as a starting point that can be lowered or raised under art. 48 § 3 Kaderdecreet, and states the calculation and indexation in detail with the final amount.","evidenceIds":["e3","e4","e9"]},"conditions":[{"text":"The column depends on the zone: spatially vulnerable area (RKG), agricultural area, or other; floor area is gross, measured outside, across all storeys.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"The annex 4 amounts cover only spatial-planning damage; rules and flat amounts for damage to interests protected by environmental rules would be added in a separate annex if the Government sets them.","evidenceIds":["e2"]},{"text":"Parts of a building not converted or extended, parts within the permitted siting, and lawfully used parts are not counted.","evidenceIds":["e7","e11","e12"]}],"timing":[{"text":"Amounts indexed every year from 1 January 2026 to the health index.","evidenceIds":["e8","e10"]}],"limitations":["The table with the flat amounts is an image in the archived Codex text ('[image]') and was not extracted: no amount can be given. The indexation formula divides by the 'gezondheidsindex december 2026' although indexation runs 'vanaf 1 januari 2026', which looks inconsistent (the art. 16 § 5 fee formula uses 'gezondheidsindex 2026'); check the authentic text.","No rules or flat amounts for environmental (as opposed to spatial-planning) damage exist yet under art. 15, second paragraph; art. 48 § 3 of the Kaderdecreet governs the valuation there.","Relevant to a construction company that built or altered without or against a permit and is offered restoration by financial equivalent; Flie should not compute such amounts.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites annex 4 in the version headed '(vanaf 2026-04-01)'. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-b35272e3-2f28-42e6-9992-e1d41796d4b3

- inputSha256: `edf9c67ea18786702ea1045f7ef44d4f7b94ecd63c62c797f9a159fab8e87679`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-61aac7361927a334ecbfbb49 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (cited), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-fbd49334d5f470d2e608348d (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ebe74952adfbc4561d38629c (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-c1992596fd3afdf4ef136c4a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","kind":"financial","title":"Omgevingshandhavingsbesluit art. 5 with art. 16.6.6 DABM: the list of environmental infringements (inbreuken) is annex 1 to the decree; a breach of a listed obligation is an infringement fined administratively with EUR 50 to 400,000, and the list may not contain emissions, abandoning or handling of waste, conduct causing health damage or death, operating without a permit or recognition, or failing to make a safety or environmental impact report","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-e928c9f19b3a897496966bce","versionStart":"2026-04-01","quote":"De inbreuken, vermeld in het eerste lid, kunnen alleen gedragingen zijn die in strijd zijn met een milieuvoorschrift en die aan al de volgende voorwaarden voldoen:"},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-e928c9f19b3a897496966bce","versionStart":"2026-04-01","quote":"1° de gedraging betreft geen emissies als vermeld in artikel 16.6.2;\n2° de gedraging betreft niet het achterlaten, beheren of overbrengen van afvalstoffen als vermeld in artikel 16.6.3;\n3° de gedraging veroorzaakt geen gezondheidsschade of de dood;\n4° de gedraging houdt geen schending in van de verplichting om te beschikken over een milieuvergunning, een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, of een erkenning;\n5° de gedraging houdt geen schending in van de verplichting om een veiligheids-rapport of een milieueffectrapport op te maken."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ebe74952adfbc4561d38629c","versionStart":"2026-11-03","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, wordt beschouwd als een inbreuk:"},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"}],"actor":{"text":"The Flemish Government, which lists the infringements in annex 1; the fining authority imposes the fine on whoever breaches a listed obligation.","evidenceIds":["e1","e4"]},"action":{"text":"Annex 1 lists, per regulation (for example VLAREM II, VLAREMA, the Soil Decree and VLAREBO), the provisions whose breach is an infringement; such an infringement is sanctioned with an administrative fine.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"Only conduct contrary to an environmental rule that is not an emission, not abandoning, handling or shipping waste, causes no health damage or death, does not breach the duty to hold an environmental permit, an environmental permit for a classified installation or activity, or a recognition, and does not breach the duty to make a safety or environmental impact report can be listed as an infringement.","evidenceIds":["e2","e3"]}],"timing":[{"text":"The decree, including annex 1, applies from 1 April 2026 (art. 25, 3°); annex rows amended later carry their own start date.","evidenceIds":["e7","e6"]}],"quantities":[{"text":"Administrative fine of EUR 50 to EUR 400,000 per art. 16.6.6, § 2 DABM.","evidenceIds":["e4"]}],"limitations":["Annex 1 lists provisions whose breach 'wordt beschouwd als een inbreuk' (an administrative infringement under art. 16.6.6 DABM, fined EUR 50 to 400,000 according to art. 16.6.6, § 2 DABM). The annex sets no fine amount, category or tariff per breach. A provision that is not on the list is not thereby lawful or unpunished: other breaches of environmental rules can be offences (misdrijven) under title XVI DABM, which were not researched here.","The DABM text is the consolidated copy archived as flemish-dabm-decree-1995 (articles in force from 1 April 2026); arts. 16.6.2 and 16.6.3 (emission and waste offences) and the fining procedure in the Kaderdecreet Vlaamse Handhaving were not restated here.","No fine amount, category, tariff or reduction is set by the Omgevingshandhavingsbesluit; how a fining authority sets the amount within the range was not researched.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites annex 1, art. 12, in the version headed '(vanaf 2026-11-03)' (as amended by the decree of 1 October 2026 on industrial emissions), which the archived table of contents shows as current. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-dfa51f10-9bd5-43f2-bc4b-2f1434426565

- inputSha256: `0ce5de07666c9926b1943a5d3718fd59602696af876a542e3fcc4c636d36a025`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-207c26ea3e3e3718f4771a4e (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7609550279961aa2042ad3d8 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-05e0f9ad7794dc95c4c05014 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dfa51f10-9bd5-43f2-bc4b-2f1434426565","kind":"deadline","title":"Omgevingshandhavingsbesluit annex 1, art. 25 (environmental permit implementing decree, version from 1 April 2026): it is an administrative infringement for the operator of a classified installation or activity not to report, by secured dispatch and on the form of annex 20, within two months, the lapse of the permit or the voluntary partial or complete definitive cessation of the operation (art. 98 of the decree of 27 November 2015)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7609550279961aa2042ad3d8","versionStart":"2026-04-01","quote":"98, eerste en derde lid | De exploitant van een ingedeelde inrichting of activiteit meldt met een beveiligde zending binnen twee maanden nadat een van de volgende gebeurtenissen zich heeft voorgedaan, aan de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014 : 1° het verval van de vergunning die de exploitatie van een ingedeelde inrichting of activiteit tot voorwerp heeft, vermeld in artikel 99 van het decreet van 25 april 2014; 2° de vrijwillige gedeeltelijke of gehele definitieve stopzetting van de exploitatie van een ingedeelde inrichting of activiteit."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7609550279961aa2042ad3d8","versionStart":"2026-04-01","quote":"De persoon die de melding verricht, gebruikt daarvoor : 1° het formulier, opgenomen in bijlage 20, die bij dit besluit is gevoegd;"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7609550279961aa2042ad3d8","versionStart":"2026-04-01","quote":"ART 25. (vanaf 2026-04-01)"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7609550279961aa2042ad3d8","versionStart":"2026-04-01","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt beschouwd als een inbreuk:"}],"actor":{"text":"The operator of a classified installation or activity (ingedeelde inrichting of activiteit).","evidenceIds":["e1"]},"action":{"text":"Not reporting to the competent authority, by secured dispatch on the annex 20 form, the lapse of the permit or the voluntary definitive (partial or full) cessation of operation is listed as an infringement.","evidenceIds":["e1","e2","e4"]},"timing":[{"text":"Within two months after the event.","evidenceIds":["e1"]},{"text":"Annex version from 1 April 2026.","evidenceIds":["e3"]}],"quantities":[{"text":"Two months.","evidenceIds":["e1"]}],"limitations":["Annex 1 lists provisions whose breach 'wordt beschouwd als een inbreuk' (an administrative infringement under art. 16.6.6 DABM, fined EUR 50 to 400,000 according to art. 16.6.6, § 2 DABM). The annex sets no fine amount, category or tariff per breach. A provision that is not on the list is not thereby lawful or unpunished: other breaches of environmental rules can be offences (misdrijven) under title XVI DABM, which were not researched here.","Whether a temporary site installation (for example a dewatering installation or a mobile crusher authorised for one site) needs such a report when the works end was not examined; the omitted parts of art. 98 ('(…)' in the annex row) were not read.","A reminder in Flie when a site's classified activity ends could help, as company-entered data, without claiming that a report was made or was due.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites annex 1 in the version headed '(vanaf 2026-04-01)', which the archived table of contents shows as the current version of that annex article. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174

- inputSha256: `7b1b3b12da859b9ec9fac6f77490cdc0031c6fa9bd713e68ec649ddad843fae5`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-a41a8213268cb83adc13ffbd (context), flemish-energy-decree-2010/p-df8cbde6c67b63fa63f0f8b9 (cited), flemish-energy-decree-2010/p-842b7e7a3df3776c9e4b351b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174","kind":"financial","title":"Sector federation agreement project subsidy cost limits","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-df8cbde6c67b63fa63f0f8b9","versionId":"1454269","versionStart":"2022-09-10","quote":"§ 2. Alleen personeels-, werkings- en investeringskosten die direct en uitsluitend verbonden zijn aan het project, komen in aanmerking voor subsidiëring. Personeelskosten kunnen aanvaard worden voor maximaal 2 vte op jaarbasis. De aanvaarde personeelskosten worden gesubsidieerd voor 100%. De subsidie voor de werkings- en investeringskosten bedraagt forfaitair 15% van de subsidie voor de aanvaarde personeelskosten."}],"actor":{"text":"Applicant under sector federation agreement support","evidenceIds":["e1"]},"action":{"text":"Claim only personnel, operating and investment costs directly and exclusively linked to project","evidenceIds":["e1"]},"quantities":[{"text":"Personnel costs up to two FTE annually, accepted personnel costs subsidised 100%, flat-rate operating/investment costs 15% of accepted personnel subsidy.","evidenceIds":["e1"]}],"limitations":["Archived article 7.18.2., publisher version 1454269; start metadata 2022-09-10T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Call eligibility, budget and eligible applicant category must be verified; not a general contractor subsidy."]}
```

## lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7

- inputSha256: `aacfd262ba6101c62dbd5170b55dbad3d26e4be19ba6d82ff4ba5344ff6cd11d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-cf445c85783899851a888001 (context), flemish-energy-decree-2010/p-f9cec5b05ad8d6811aee022b (cited), flemish-energy-decree-2010/p-0e9325c44f942e1f53ae711a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7","kind":"exception","title":"Historical energy loan plus interest exemption","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-f9cec5b05ad8d6811aee022b","versionId":"1454622","versionStart":"2022-09-01","quote":"§ 3. In afwijking van § 2 is echter geen interest verschuldigd als de kredietnemer de voorwaarden heeft nageleefd die worden bepaald in artikel 7.9.2/0/1."}],"actor":{"text":"Borrower under the archived scheme","evidenceIds":["e1"]},"action":{"text":"No interest due if the conditions in article 7.9.2/0/1 have been met","evidenceIds":["e1"]},"limitations":["Archived article 7.9.2/0., publisher version 1454622; start metadata 2022-09-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Cross-reference contains substantive conditions; not current loan eligibility."]}
```

## lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260

- inputSha256: `f97907ca59cc2a51964d107c393f06089f42c2d6a3a666f6860ab14265fbada1`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-3e8c750b8a27bbf7adc7bf86 (context), flemish-energy-decree-2010/p-50e8d67d7e72e0df5501297c (cited), flemish-energy-decree-2010/p-b5457853cb10d734c92a84e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260","kind":"threshold","title":"Flemish Energiebesluit: Public organisation roof data request threshold from 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-50e8d67d7e72e0df5501297c","versionId":"1508305","versionStart":"2024-07-05","quote":"De voormelde afgenomen brutohoeveelheid elektriciteit bedraagt minimaal 100 MWh per kalenderjaar vanaf het jaar 2026."}],"actor":{"text":"VEKA roof-area and compliance data requests under article 6.7.7","evidenceIds":["e1"]},"action":{"text":"Use the stated minimum gross electricity offtake threshold of 100 MWh per calendar year from 2026; this is a data-request threshold, not a stand-alone PV installation obligation","evidenceIds":["e1"]},"limitations":["Archived article 6.7.7., publisher version 1508305, recorded start 2024-07-05T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."]}
```

## lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692

- inputSha256: `d773cbb1b0d085f36f9e339f44c3b1a8a49566cdd85909d94d7b4ed77f0fe3cb`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-867211b9b699b7721d8e0776 (context), flemish-energy-decree-2010/p-0594c8c73e1e78cbcd78d7f9 (cited), flemish-energy-decree-2010/p-c984186de090aaf02f135bdb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692","kind":"deadline","title":"Historical distribution tariff compensation premium deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-0594c8c73e1e78cbcd78d7f9","versionId":"1449251","versionStart":"2022-07-01","quote":"§ 3. De aanvrager komt in aanmerking voor de premie, vermeld in paragraaf 1, als hij zich, op straffe van onontvankelijkheid van de aanvraag, uiterlijk voor 1 januari 2023 aanmeldt via een webapplicatie die de elektriciteitsdistributienetbeheerder of zijn werkmaatschappij ter beschikking stelt. De aanmelding bevat minstens al de volgende gegevens en documenten:"}],"actor":{"text":"Applicant for article 6.4.2 premium","evidenceIds":["e1"]},"action":{"text":"Register via network operator web application by the stated deadline or application is inadmissible","evidenceIds":["e1"]},"timing":[{"text":"Before 1 January 2023.","evidenceIds":["e1"]}],"limitations":["Archived article 6.4.2., publisher version 1449251; start metadata 2022-07-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Expired application window in this archived paragraph; not an open 2026 subsidy."]}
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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3f835b318c6f78e5c1cc394f (context by lk-7822fcd6-6d80-4f87-a320-30860391c93d)

```text
ART 17. (vanaf 2026-04-01)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-50262597b9939577d1552427 (cited by lk-7822fcd6-6d80-4f87-a320-30860391c93d)

```text
§1. Als zaken op grond van de bevoegdheid, vermeld in artikel 71, §1, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden meegevoerd en opgeslagen, meldt de gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in artikel 16.1.3, §1, eerste lid, van het decreet van 5 april 1995, of artikel 1.4.9, §1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, dat in een verslag van bewaring. Een afschrift van het verslag van bewaring wordt verstrekt aan degene die de zaken onder beheer had en, als dat een andere persoon is en als die bekend is, aan de rechthebbende.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-a1cda132b27b724c7d918d11 (cited by lk-7822fcd6-6d80-4f87-a320-30860391c93d)

```text
§2. De gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in artikel 16.1.3, §1, eerste lid, van het decreet van 5 april 1995, of artikel 1.4.9, §1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, zorgen voor de bewaring van de opgeslagen zaken en geven die zaken terug aan de rechthebbende.
De gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in het eerste lid, zijn bevoegd om de afgifte op te schorten tot de kosten die verbonden zijn aan de ambtshalve uitvoering van de bestuurlijke herstel- of beveiligingsbeslissing, met inbegrip van de kosten voor de voorbereiding ervan, en de kosten van bewaring, zijn voldaan. Als geen van de rechthebbenden als herstelplichtige overtreder of een houder van rechten als vermeld in artikel 71 §2, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, kan worden beschouwd, kan de afgifte alleen afhankelijk worden gesteld van de betaling van de kosten van bewaring.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-76aea3365bdd8ad7183fccf9 (cited by lk-7822fcd6-6d80-4f87-a320-30860391c93d, lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
§3. Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen.
De termijn van negentig dagen, vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden.
In voorkomend geval worden redelijke inspanningen geleverd om de rechthebbende te identificeren en tijdig op de hoogte te brengen van de voorgenomen eigendomsoverdracht of vernietiging.
Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-12346bfad00a80e84e5d5947 (cited by lk-7822fcd6-6d80-4f87-a320-30860391c93d, lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
ART 18. (vanaf 2025-07-29)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-719608b09d9c15d0d8e33506 (context by lk-7822fcd6-6d80-4f87-a320-30860391c93d, lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce, lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
- De Vereniging van Vlaamse Provincies heeft een advies gegeven op 1 juli 2024.
- De Vereniging van Vlaamse Steden en Gemeenten heeft advies gegeven op 3 juli 2024.
- De Raad van State heeft advies nr. 77.080/16 gegeven op 25 november 2024.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk en de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7a3b7d9c4ceabaf187d71e15 (cited by lk-7822fcd6-6d80-4f87-a320-30860391c93d, lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce, lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
ART 25. (vanaf 2026-04-01)
De volgende regelgevende teksten treden in werking op 1 april 2026:
1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° artikel 57ter van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, ingevoegd bij decreet van 26 april 2019;
3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4c9897f575ba170c8670cff4 (cited by lk-7822fcd6-6d80-4f87-a320-30860391c93d, lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce, lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9821ac0879adc3b2676e99bd (context by lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
ART 1. (vanaf 2026-04-01)
Dit besluit wordt aangehaald als: het Omgevingshandhavingsbesluit van 23 mei 2025.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-2a64b06cce5c7f02009f9a9b (context by lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
§1. Een deel van de opbrengst van de bestuurlijke vervolging van een misdrijf of een inbreuk als vermeld in titel XVI, van het decreet van 5 april 1995, titel VI van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en artikel 103 en 104 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die op jaarbasis wordt geïnd door de Vlaamse overheid, komt toe aan de gemeente waarin de vaststelling gebeurde, op voorwaarde dat gemeentelijke personeelsleden, personeelsleden van een intergemeentelijk samenwerkingsverband of personeelsleden van de lokale politie het proces-verbaal of verslag van vaststelling waarop de bestuurlijke vervolging is gebaseerd, hebben opgesteld.
Het deel, vermeld in het eerste lid, wordt vastgesteld op 60% van de opbrengst die op jaarbasis wordt geïnd.
In het tweede lid wordt verstaan onder opbrengst: de geïnde gelden na aftrek van de kosten, gemaakt voor de gedwongen invordering van deze gelden.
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

### flemish-energy-decree-2010 p-cf445c85783899851a888001 (context by lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7)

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

### flemish-energy-decree-2010 p-867211b9b699b7721d8e0776 (context by lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692)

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

