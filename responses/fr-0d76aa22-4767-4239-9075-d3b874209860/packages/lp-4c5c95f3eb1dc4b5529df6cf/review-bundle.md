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
  "seconds": 10.9,
  "detail": "run by the remote factory executor at 9e0a81b0464bc5fb21753cca8204f0809e42ad8d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at 9e0a81b0464bc5fb21753cca8204f0809e42ad8d"
 }
]
```

## lk-1251c5e7-ef55-4aeb-89f5-172135bb81e2

- inputSha256: `44e7f91ecf936577653dd6c60a47963f7b8b2f284806eebeb373f7098d5874c4`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-7dc66cab50f4c9156a9211ff (context), flemish-vlarema-2012/p-e5301cb5f2c2254e6fa2631d (cited), flemish-vlarema-2012/p-ea1a567fefe39aecf0c020dc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1251c5e7-ef55-4aeb-89f5-172135bb81e2","kind":"obligation","title":"VLAREMA art. 7.1.3 (version from 1 June 2012): unless chapter 7 provides otherwise, collectors, waste dealers and brokers, waste processing installations, producers of business waste, municipalities and their associations charged with waste management, raw-material producers and raw-material users must provide waste and material data on simple request of OVAM; reporting may follow the integrated annual environmental report (decree of 2 April 2004)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-e5301cb5f2c2254e6fa2631d","versionId":"1191493","versionStart":"2012-06-01","quote":"Tenzij het anders bepaald is in dit hoofdstuk, zijn de volgende actoren ertoe gehouden afvalstoffen- en materiaalgegevens te verschaffen op eenvoudig verzoek van de OVAM :"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-e5301cb5f2c2254e6fa2631d","versionId":"1191493","versionStart":"2012-06-01","quote":"3° de afvalstoffenproducenten van bedrijfsafvalstoffen;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-e5301cb5f2c2254e6fa2631d","versionId":"1191493","versionStart":"2012-06-01","quote":"1° de inzamelaar, afvalstoffenhandelaar of -makelaar;\n2° de inrichtingen voor het verwerken van afvalstoffen;"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-e5301cb5f2c2254e6fa2631d","versionId":"1191493","versionStart":"2012-06-01","quote":"4° de gemeenten en de verenigingen van gemeenten, belast met het afvalstoffenbeheer;\n5° de grondstoffenproducent;\n6° de grondstoffengebruiker."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-e5301cb5f2c2254e6fa2631d","versionId":"1191493","versionStart":"2012-06-01","quote":"De verslaggeving kan verlopen overeenkomstig artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald."}],"actor":{"text":"Among others, producers of business waste (a construction company is one for its site and office waste) and raw-material users (for example users of recycled granulates).","evidenceIds":["e2","e4"]},"action":{"text":"Provide waste and material data when OVAM simply asks for them.","evidenceIds":["e1"]},"conditions":[{"text":"The full list of actors also covers collectors, dealers and brokers, waste processing installations, municipalities and their associations, and raw-material producers.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Unless chapter 7 provides otherwise.","evidenceIds":["e1"]}],"timing":[{"text":"On simple request of OVAM; reporting through the integrated annual environmental report follows the date set in that decree.","evidenceIds":["e1","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 7.1.3 is shown in a single version (Codex version 1191493, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The underlying data come from the waste register of art. 7.2.1.1 and the annual reporting rules of section 7.3, not in this batch; the IMJV decree of 2 April 2004 may have been replaced and was not checked.","A Flie export of the company's own waste records could help answer such a request; it is not an official register and Flie should not submit it to OVAM.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-2079112d-23e1-48c7-b360-78926c79860f

- inputSha256: `f83fb141b2924f6adbb491615c1840c601e9e103467e14f38f7fcf7bfc1ec67e`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-73413d8898837e054602045c (context), flemish-vlarema-2012/p-b3e93b9f9c477fbc54db8730 (cited), flemish-vlarema-2012/p-528e52c232ea0807b93a792e (context), flemish-vlarema-2012/p-486e795730aa885584962b75 (context), flemish-vlarema-2012/p-1779a164b4b47395d7c3a512 (cited), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2079112d-23e1-48c7-b360-78926c79860f","kind":"threshold","title":"VLAREMA art. 2.3.2.1 § 2 (version from 29 June 2024) with art. 1.2.1 § 2, 3°: asphalt granulate (from breaking up or milling asphalt pavements), recycled bituminous granulates and asphalt screening sand need not meet the mineral-oil total concentration, but must meet the PAH limits of annex 2.3.2.A, checked with the PAK spray test; a yellow colouring means the limits are not met, an unclear colouring may be confirmed by infrared spectroscopy and, in case of doubt, by GC-MS chemical analysis","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-b3e93b9f9c477fbc54db8730","versionId":"1499125","versionStart":"2024-06-29","quote":"§ 2. In afwijking van paragraaf 1 hoeven de materialen, vermeld in bijlage 2.2, afdeling 2, meer bepaald asfaltgranulaat, gerecycleerde bitumineuze granulaten en zeefzand van asfalt, niet te voldoen aan de totaalconcentratie voor de parameter minerale olie en gelden voor de polycyclische aromatische koolwaterstoffen de totaalconcentraties, vermeld in bijlage 2.3.2.A."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-b3e93b9f9c477fbc54db8730","versionId":"1499125","versionStart":"2024-06-29","quote":"Om vast te stellen of voldaan wordt aan voormelde totaalconcentraties, wordt de pak-spraytest gebruikt. Als de pak-spraytest een gele verkleuring vertoont, wordt geacht dat er niet voldaan is aan de voormelde normen."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-b3e93b9f9c477fbc54db8730","versionId":"1499125","versionStart":"2024-06-29","quote":"Bij een onduidelijke verkleuring kan een bevestigingsproef met infraroodspectroscopie worden uitgevoerd. Als de infraroodspectroscopie duidelijke pieken vertoont, wordt geacht dat er niet voldaan is aan voormelde normen. Er mag kwalitatief getest worden met infraroodspectroscopie zonder voorafgaande pak-spraytest. Bij twijfel bepaalt een tegenproef met een chemische analyse op pak via GC-MS of de normen in bijlage 2.3.2.A niet zijn overschreden."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-1779a164b4b47395d7c3a512","versionId":"1546414","versionStart":"2026-07-23","quote":"3° asfaltgranulaat : granulaat dat afkomstig is van de opbraak of het frezen van asfaltverhardingen;"}],"actor":{"text":"The producer of asphalt granulate or other recycled bituminous granulate for use as building material, and indirectly a road-works contractor whose milled asphalt is processed.","evidenceIds":["e1","e4"]},"action":{"text":"Shows that the asphalt-derived material meets the PAH total concentrations of annex 2.3.2.A, using the PAK spray test.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Asphalt granulate means granulate from breaking up or milling asphalt pavements.","evidenceIds":["e4"]},{"text":"A yellow colouring in the PAK spray test means the limits are deemed not met.","evidenceIds":["e2"]},{"text":"An unclear colouring may be confirmed by infrared spectroscopy (clear peaks mean not met); infrared may also be used without a prior spray test; in case of doubt a GC-MS chemical analysis decides.","evidenceIds":["e3"]}],"exceptions":[{"text":"These materials need not meet the total concentration for mineral oil.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 2.3.2.1 is shown in its version 'vanaf 2024-06-29' and art. 1.2.1 in its version from 23 July 2026. Annex 2.3.2.A and the unit regulation for recycled aggregates (test method) were not read.","Tar-containing asphalt is managed as hazardous waste under other provisions not read here; non-tar asphalt rubble is a separate stream under art. 4.3.2 § 1, 25°.","For Flie: a road-works site could keep the spray-test result supplied by the office or the crusher as a document; Flie does not interpret test results.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-394430ff-54aa-450b-a0c7-e4f68cf480d6

- inputSha256: `a833f4cea8e81a052138bc56747e6fd65883a454aba537fcd30f7841ff3c0076`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-51e8e7a33a2704ef807559d7 (context), flemish-vlarema-2012/p-260e8a93758cdd9994ba9218 (cited), flemish-vlarema-2012/p-f441822c886667e5c51e502e (cited), flemish-vlarema-2012/p-6e4ad417eefd9577e6f55fb0 (cited), flemish-vlarema-2012/p-7dc66cab50f4c9156a9211ff (cited), flemish-vlarema-2012/p-e5301cb5f2c2254e6fa2631d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-394430ff-54aa-450b-a0c7-e4f68cf480d6","kind":"obligation","title":"VLAREMA arts. 5.3.6.1-5.3.6.4 (versions from 1 June 2012): rubber granulate from recycled waste tyres may be used as infill in artificial turf fields only under these conditions: the field is laid on a sublayer clearly separated from the natural soil and designed to prevent leaching of harmful substances as far as possible; the field is kept free of rotting plant waste and scattered granulate is regularly swept up; when the turf mat is replaced the sublayer is checked for compactness and cracks repaired, and replaced when its load of harmful substances is too high; on decommissioning all components, including granulate, mats and sublayer, go to installations permitted to process them","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-260e8a93758cdd9994ba9218","versionId":"1191465","versionStart":"2012-06-01","quote":"Rubbergranulaat dat afkomstig is van de recyclage van afvalbanden mag als instrooimateriaal worden gebruikt in kunstgrasvelden onder de voorwaarden, vermeld in deze onderafdeling."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-f441822c886667e5c51e502e","versionId":"1191466","versionStart":"2012-06-01","quote":"De kunstgrasvelden moeten worden aangelegd op een onderlaag die duidelijk herkenbaar gescheiden wordt van de onderliggende bodem die van nature aanwezig is. Het kunstgrasveld en de onderlaag worden zo ontworpen dat de uitloging van schadelijke stoffen in de bodem maximaal wordt voorkomen."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-6e4ad417eefd9577e6f55fb0","versionId":"1191467","versionStart":"2012-06-01","quote":"De kunstgrasvelden, ingestrooid met rubbergranulaat van gerecycleerde afvalbanden, moeten altijd vrij van rottend plantenafval worden gehouden.\nHet rubbergranulaat dat verspreid raakt in de omgeving rond het kunstgrasveld, moet regelmatig worden opgeveegd en opgeruimd."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-7dc66cab50f4c9156a9211ff","versionId":"1191468","versionStart":"2012-06-01","quote":"Bij vervanging van de kunstgrasmat moet worden gecontroleerd of de onderlaag nog een compacte structuur heeft. Scheurvormingen of onregelmatigheden moeten hersteld worden.\nDe onderlaag moet worden vervangen wanneer de belasting met schadelijke stoffen te hoog is."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-7dc66cab50f4c9156a9211ff","versionId":"1191468","versionStart":"2012-06-01","quote":"Bij afdanking van de kunstgrasvelden moeten alle componenten waaronder het rubbergranulaat, de kunstgrasmatten en de onderlaag afgevoerd worden naar inrichtingen die vergund zijn voor de verwerking van dergelijke afvalstoffen."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-f441822c886667e5c51e502e","versionId":"1191466","versionStart":"2012-06-01","quote":"De minister kan normen vastleggen voor de uitloging van schadelijke stoffen uit het kunstgrasveld en de onderlaag. De minister kan ook termijnen vastleggen waarbinnen bestaande kunstgrasvelden moeten voldoen aan de uitlogingsnormen."},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-7dc66cab50f4c9156a9211ff","versionId":"1191468","versionStart":"2012-06-01","quote":"De minister kan hiervoor normen vastleggen"}],"actor":{"text":"Not named; read as whoever lays, maintains, renews or removes an artificial turf field infilled with recycled tyre granulate (owner, and in practice the landscaping or sports-field contractor).","evidenceIds":["e1","e2"]},"action":{"text":"Lay the field on a separated sublayer designed against leaching, maintain it, check and repair the sublayer at mat replacement, and send all components to permitted installations on decommissioning.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The conditions apply to the use of rubber granulate from recycled waste tyres as infill.","evidenceIds":["e1"]},{"text":"The sublayer is replaced when its load of harmful substances is too high, for which the minister may set standards; the minister may also set leaching standards for the field and sublayer and deadlines for existing fields.","evidenceIds":["e4","e6","e7"]}],"timing":[{"text":"At replacement of the turf mat (check of the sublayer) and at decommissioning of the field (removal of all components).","evidenceIds":["e4","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.3.6.1-5.3.6.4 is shown in a single version (Codex version 1191465, 1191466, 1191467 and 1191468, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Whether the minister has set leaching standards or deadlines was not checked. EU restrictions on intentionally added microplastics (REACH annex XVII) may affect granular infill independently and were not examined.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-5cc97ebc-1d0f-4615-a917-b32d4aba77d9

- inputSha256: `2ac52e319f4f6116ca223ac937c3d93ab59c638a8fb08ffbcd22a92a87335039`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-d2b4063b6d78b088cb2d3335 (context), flemish-vlarema-2012/p-5f5fb814d78e752213de96a3 (cited), flemish-vlarema-2012/p-cc1655a4545b7c3058d75e9e (context), flemish-vlarema-2012/p-486e795730aa885584962b75 (context), flemish-vlarema-2012/p-1779a164b4b47395d7c3a512 (cited), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5cc97ebc-1d0f-4615-a917-b32d4aba77d9","kind":"prohibition","title":"VLAREMA art. 5.2.13.1 (version from 27 August 2021) with the definition in art. 1.2.1 § 2, 1°/1: waste oils with different characteristics must not be mixed with each other or with other waste or substances where mixing hinders their regeneration or another recycling operation with equivalent or better overall environmental results; waste oil includes used engine and gearbox oil and hydraulic oils","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-5f5fb814d78e752213de96a3","versionId":"1431652","versionStart":"2021-08-27","quote":"Afvaloliën met uiteenlopende eigenschappen mogen niet worden gemengd met elkaar en met andere soorten afval of stoffen, als dat mengen een belemmering vormt voor de regeneratie ervan of voor andere recyclinghandelingen die gelijkwaardige of betere algehele milieuresultaten opleveren dan regeneratie."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-1779a164b4b47395d7c3a512","versionId":"1546414","versionStart":"2026-07-23","quote":"1°/1 afvalolie : alle soorten minerale, synthetische, plantaardige of dierlijke smeerolie of industriële olie die ongeschikt is geworden voor het gebruik waarvoor ze oorspronkelijk bestemd was, zoals gebruikte olie van verbrandingsmotoren en versnellingsbakken, alsook smeerolie, olie voor turbines en hydraulische oliën;"}],"actor":{"text":"Any holder of waste oil, including a contractor that services its own machines and vehicles on site or in its yard.","evidenceIds":["e1"]},"action":{"text":"Does not mix waste oils with different characteristics with each other or with other waste or substances where that mixing hinders regeneration or an equivalent or better recycling operation.","evidenceIds":["e1"]},"conditions":[{"text":"Waste oil covers mineral, synthetic, vegetable or animal lubricating or industrial oil unfit for its original use, such as used oil from combustion engines and gearboxes, lubricating oil, turbine oil and hydraulic oil.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 5.2.13.1 is shown in its version 'vanaf 2021-08-27' and art. 1.2.1 in its version 'vanaf 2026-07-23'. Whether these versions are still in force on 9 December 2026, and any later amendment, was not verified.","Waste oil is also a stream to be offered separately under art. 4.3.2 § 1, 10° (passage cited, for other streams, by lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0); the duty to hand waste oil to a registered collector is not in this passage.","For Flie: a vehicle or machine maintenance record (E3) could note where used oil went, as the company's own record; Flie does not classify waste.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-644eca9e-32fe-49be-be9d-c3509adfcbab

- inputSha256: `f742e4b261bcf946a69d05cb251a1a8ab20787ed6c4e980d6049d21a6f438d7a`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011/p-5b2e09cbbd418d8e242be6c2 (context), flemish-materials-decree-2011/p-6e0b408765cfe8e106438e83 (cited), flemish-materials-decree-2011/p-f7c23b2c06f732b2ad85c1bb (context), flemish-vlarema-2012/p-77b86ac4a5256143eb42db1e (context), flemish-vlarema-2012/p-1e5fa9937a4ce347a11bc178 (cited), flemish-vlarema-2012/p-9b9d4d2c74ca966eba96fb16 (context), flemish-vlarema-2012/p-9d235f647e279acbd9d61269 (context), flemish-vlarema-2012/p-7ba4fac81b153dd72a1dfaca (cited), flemish-vlarema-2012/p-be01e6a2ede72a0d4baa74ad (context), flemish-vlarema-2012/p-8c4d49dc9b4d69836b47340a (context), flemish-vlarema-2012/p-42d024095c1cc18de079bb61 (cited), flemish-vlarema-2012/p-e8620254906a638b9f84dd34 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-644eca9e-32fe-49be-be9d-c3509adfcbab","kind":"obligation","title":"Materials Decree art. 13 § 1 (version from 1 June 2012): undertakings that collect or transport waste on a professional basis, waste brokers and dealers, and processors subject to notification under art. 11 must be entered in a register; the Flemish Government may set further rules for the registration duty and the register","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011","passageId":"p-6e0b408765cfe8e106438e83","versionId":"1185452","versionStart":"2012-06-01","quote":"§ 1. Ondernemingen en inrichtingen die op beroepsmatige basis afvalstoffen inzamelen of vervoeren, afvalstoffenmakelaars en -handelaars, alsook ondernemingen en inrichtingen die afvalstoffen verwerken en meldingsplichtig zijn overeenkomstig artikel 11, moeten zich laten opnemen in een register."},{"id":"e2","sourceId":"flemish-materials-decree-2011","passageId":"p-6e0b408765cfe8e106438e83","versionId":"1185452","versionStart":"2012-06-01","quote":"De Vlaamse Regering kan nadere regels vaststellen voor de registratieplicht en de opmaak van het register, vermeld in het eerste lid."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-1e5fa9937a4ce347a11bc178","versionId":"1546414","versionStart":"2026-07-23","quote":"85° vervoerder van afvalstoffen : de natuurlijke persoon of rechtspersoon die in opdracht van derden beroepsmatig afvalstoffen vervoert."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-7ba4fac81b153dd72a1dfaca","versionId":"1499491","versionStart":"2024-04-08","quote":"§ 1. De vervoerder van afvalstoffen moet beschikken over een registratie voor het vervoer van afvalstoffen, tenzij het een doorvoertransport van afvalstoffen door het Vlaamse Gewest betreft."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-42d024095c1cc18de079bb61","versionId":"1546451","versionStart":"2026-07-23","quote":"De afvalstoffenproducent die zelf regelingen treft voor de afvalstoffen waarvan hij de afvalstoffenproducent is, en de actoren, vermeld in artikel 6.1.1.2, § 1, eerste lid, 5°, 6° en 7°, zijn uitgesloten van de registratieplicht als inzamelaar, afvalstoffenhandelaar of -makelaar."}],"actor":{"text":"Undertakings and establishments that collect or transport waste professionally; waste brokers and dealers; processors subject to notification under art. 11.","evidenceIds":["e1"]},"action":{"text":"Have themselves entered in a register.","evidenceIds":["e1"]},"conditions":[{"text":"The Flemish Government may lay down further rules on the registration duty and the register.","evidenceIds":["e2"]},{"text":"VLAREMA, as further rule: the registration as waste carrier (art. 6.1.2.1, § 1) applies to a \"vervoerder van afvalstoffen\", defined as the natural or legal person who transports waste professionally on behalf of third parties (art. 1.2.1, § 2, 85°); a waste producer that makes its own arrangements for the waste it produces is excluded from registration as collector, dealer or broker (art. 6.1.3.1).","evidenceIds":["e3","e4","e5"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the Materials Decree of 23 December 2011 (SHA-256 5775fd24…); art. 13 § 1 is shown in its version from 1 June 2012. Each quoted article appears in one version with no end date in the archive; whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Read on 10 December 2026 in VLAREMA (flemish-vlarema-2012, Codex Vlaanderen; art. 1.2.1, § 2, 85° and art. 6.1.3.1 in versions from 23 July 2026, art. 6.1.2.1 from 8 April 2024): the carrier registration is tied to transport on behalf of third parties, so, read literally, a company carrying waste of which it is itself the producer in its own vehicles is not a carrier in that sense. The same definition counts carriage as professional when it is part of a broader professional activity, occasional or not, so whether a contractor that removes waste from a client's site as part of its job carries it \"in opdracht van derden\" is not settled by the saved texts; see the companion propositions lk-98967093-2fbd-482e-8a41-02c99d9e0050 (carrier registration) and lk-8e38aa24-6c90-4263-b3a7-ee04442d472b (identification form). Whether the construction company or its client is the producer of the site waste is a question of fact and of the definition of producer, which was not settled here.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-6a423174-6f15-4e72-90dc-389daaaace73

- inputSha256: `630a1ec9afc92c4a8d50c86c57df94ae625e02ec394ff033770d21b9a2347956`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-ed37d19e267b1626ca4bb686 (context), flemish-vlarema-2012/p-b3bb8c5985fe17a69492d81b (cited), flemish-vlarema-2012/p-c6443f935997dcc69946221b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a423174-6f15-4e72-90dc-389daaaace73","kind":"financial","title":"VLAREMA art. 3.4.4.4, 2° (version from 22 September 2014): for professional WEEE, each producer finances collection and environmentally sound processing of products placed on the market from 13 August 2005; for historical products placed on the market before that date and replaced by new equivalent products with the same function, the producers of the new products bear the costs on delivery, while other historical stock is paid for by users other than private households; producers and such users may, without prejudice to this article, agree other financing arrangements, stated clearly in the sales contract or the offer for the new product","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-b3bb8c5985fe17a69492d81b","versionId":"1249474","versionStart":"2014-09-22","quote":"2° voor professionele afgedankte EEA:\na) voor producten die vanaf 13 augustus 2005 op de markt gebracht worden, is elke producent verantwoordelijk voor de financiering van de inzameling en de milieuhygiënisch verantwoorde verwerking van de afgedankte EEA die afkomstig zijn van andere dan particuliere huishoudens;"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-b3bb8c5985fe17a69492d81b","versionId":"1249474","versionStart":"2014-09-22","quote":"b) voor de historische voorraad van producten die voor 13 augustus 2005 op de markt werden gebracht en die worden vervangen door nieuwe, gelijkwaardige producten met dezelfde functie, worden de kosten gedragen door de producenten van die nieuwe producten op het moment dat ze worden geleverd. Voor de andere historische voorraad worden de kosten gedragen door de andere gebruikers dan particuliere huishoudens;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-b3bb8c5985fe17a69492d81b","versionId":"1249474","versionStart":"2014-09-22","quote":"c) producenten en andere gebruikers dan particuliere huishoudens kunnen met behoud van de toepassing van de bepalingen van dit artikel andere financieringsregelingen overeenkomen. Die voorwaarden worden duidelijk opgenomen in de verkoopsovereenkomst of de offerte van het nieuwe product."}],"actor":{"text":"Producers of electrical and electronic equipment and professional users other than private households (such as a construction company replacing its own equipment).","evidenceIds":["e1","e2"]},"action":{"text":"Allocates who pays for collecting and processing professional WEEE, and allows other arrangements in the sales contract or offer.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Products placed on the market from 13 August 2005: the producer pays. Historical products replaced by new equivalent products with the same function: the producer of the new products pays on delivery. Other historical stock: the professional user pays.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Producers and professional users may agree other financing arrangements, without prejudice to the provisions of this article; those conditions are stated clearly in the sales contract or the offer for the new product.","evidenceIds":["e3"]}],"timing":[{"text":"Cut-off date 13 August 2005 for 'historical' products.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 3.4.4.4 is shown in a single version (Codex version 1249474, from 22 September 2014, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Only point 2° (professional WEEE) is summarised; point 1° on household WEEE and the producer's financial guarantee is not.","For Flie this matters only where quotes or invoices for installed equipment deal with take-back costs; the allocation is a commercial and legal matter for the company and its advisor.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1

- inputSha256: `02398234c32889c9b97a0c37db3638a71dd477d080ab3d4520d17db3a11b4449`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-22bd2265465864ebf8c63819 (context), flemish-vlarema-2012/p-3111f2c840b02baaa6de3ca8 (cited), flemish-vlarema-2012/p-9542163719486bb27636377c (cited), flemish-vlarema-2012/p-95f3e2616b1a54dab182fd4f (context), flemish-vlarema-2012/p-7ea746ca4eaceab8636be53d (context), flemish-vlarema-2012/p-f53b9a1e3c385021bcc45eb5 (cited), flemish-vlarema-2012/p-e55e1b1b09a8420a0375fb03 (context), flemish-vlarema-2012/p-6787c9fcd6ace813eaa70971 (context), flemish-vlarema-2012/p-56d4f60618900aa840de1e5d (cited), flemish-vlarema-2012/p-75176f4ffdc500ea78d222c6 (cited), flemish-vlarema-2012/p-a9f41fd17cc5d2d1da611408 (context), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (context), flemish-vlarema-2012/p-aa31101884c11e8409b33408 (cited), flemish-vlarema-2012/p-36a3d93033e508f43fe5eac7 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-34fc72a794ef32b0eb20e226 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7f3ee4ef34cf42ca67fcc971 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4cb2de3a3e14936a67e2471e (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-a2544eca13cd09b72fab724f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-3f4ff264ea5735b07ab2361b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1","kind":"obligation","title":"VLAREMA art. 5.2.8.4 (version from 1 June 2012): the holder of PCB-containing devices (whoever has PCBs or a PCB device in its possession) must, unless already done under the 1986 royal decree or the 2000 Flemish removal plan, notify OVAM as soon as possible of its name and address, the location, description and PCB quantities of the devices, the PCBs and used PCBs it holds and the planned or performed treatment or replacement; report every change (in writing within three months); label every device with more than 1 litre of PCBs and the doors of the rooms where it stands; and have used PCBs removed and PCB devices cleaned or removed as soon as possible; annex 1, art. 24, to the Omgevingshandhavingsbesluit of 23 May 2025 (text from 23 July 2026) lists § 1, 1° to 3° and § 2 as infringements, as did annex VIII to the 2008 enforcement decree reproduced in VLAREMA","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"§ 1. De houder van pcb-houdende apparaten moet :"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"a) zijn naam en adres;\nb) plaats en omschrijving van de apparaten die pcb's bevatten en die hij in zijn bezit heeft, alsook de hoeveelheden pcb's in die apparaten;\nc) de hoeveelheden pcb's die hij in zijn bezit heeft;\nd) de hoeveelheden gebruikte pcb's die hij in zijn bezit heeft;\ne) data en soorten behandeling of vervanging die worden uitgevoerd of overwogen."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"2° de OVAM op de hoogte brengen van elke wijziging in de situatie, vermeld in1° ;\n3° ervoor zorgen dat elk apparaat dat meer dan 1 liter pcb's bevat, wordt voorzien van een etiket. Een soortgelijk etiket moet ook worden aangebracht op de deuren van lokalen waar dat apparaat zich bevindt."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"Apparaten waarvan redelijkerwijze mag worden aangenomen dat de vloeistoffen daarin tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, mogen worden voorzien van een etiket met de vermelding \"verontreinigd met pcb's < 0,05 %\";\n4° ervoor zorgen dat gebruikte pcb's zo spoedig mogelijk worden verwijderd;\n5° ervoor zorgen dat pcb-houdende apparaten zo spoedig mogelijk worden gereinigd of verwijderd."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-9542163719486bb27636377c","versionId":"1191420","versionStart":"2012-06-01","quote":"§ 2. Elke wijziging van de informatie, verstrekt overeenkomstig paragraaf 1, 1° en 2°, moet binnen drie maanden schriftelijk aan de OVAM worden meegedeeld."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-f53b9a1e3c385021bcc45eb5","versionId":"1285966","versionStart":"2017-02-23","quote":"Enig artikel. Het niet voldoen aan of het geen gevolg geven aan de onderstaande wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een milieu-inbreuk :"},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-56d4f60618900aa840de1e5d","versionId":"1285966","versionStart":"2017-02-23","quote":"5.2.8.4, § 1, 1° tot en met 3°"},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-75176f4ffdc500ea78d222c6","versionId":"1285966","versionStart":"2017-02-23","quote":"5.2.8.4. § 2"},{"id":"e9","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"1° als dat nog niet eerder gebeurd is met toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, of van het besluit van de Vlaamse Regering van 17 maart 2000 houdende vaststelling van het verwijderingsplan voor pcb-houdende apparaten en de daarin aanwezige pcb's, zo snel mogelijk ten minste de volgende gegevens bezorgen aan de OVAM :"},{"id":"e10","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"Als die kennisgeving eerder is gedaan met toepassing van het besluit van 9 juli 1986 of van 17 maart 2000, worden daarbij de eventuele wijzigingen vermeld ten aanzien van de vroegere kennisgeving;"},{"id":"e11","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"Voor sterkstroomcondensatoren geldt de drempel van 1 liter voor het totaal van de afzonderlijke onderdelen van een gecombineerd toestel."},{"id":"e12","sourceId":"flemish-vlarema-2012","passageId":"p-aa31101884c11e8409b33408","versionId":"1546414","versionStart":"2026-07-23","quote":"40° houder van pcb-houdende apparaten : de natuurlijke persoon of rechtspersoon die pcb's of een pcb-houdend apparaat in zijn bezit heeft;"},{"id":"e13","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7f3ee4ef34cf42ca67fcc971","versionStart":"2026-07-23","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:"},{"id":"e14","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a2544eca13cd09b72fab724f","versionStart":"2026-07-23","quote":"5.2.8.4. § 2 | Elke wijziging van de informatie, verstrekt overeenkomstig paragraaf 1, 1° en 2°, moet binnen drie maanden schriftelijk aan de OVAM worden meegedeeld."},{"id":"e15","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a2544eca13cd09b72fab724f","versionStart":"2026-07-23","quote":"5.2.8.4, § 1, 1° tot en met 3° | De houder van apparaten die pcb's bevatten, moet:"}],"actor":{"text":"The holder of PCB-containing devices (houder van pcb-houdende apparaten): the natural or legal person that has PCBs or a PCB-containing device in its possession.","evidenceIds":["e1","e12"]},"action":{"text":"Notify OVAM of the listed data, report changes, label devices and rooms, and have used PCBs removed and PCB devices cleaned or removed as soon as possible.","evidenceIds":["e9","e2","e3","e4"]},"conditions":[{"text":"The notification is due only if not made earlier under the royal decree of 9 July 1986 or the Flemish decree of 17 March 2000; it covers name and address, location and description of the devices and their PCB quantities, the quantities of PCBs and used PCBs held, and the dates and kinds of treatment or replacement performed or planned. Where an earlier notification exists, the changes since then are stated.","evidenceIds":["e9","e2","e10"]},{"text":"Labelling applies to every device containing more than 1 litre of PCBs and to the doors of rooms where such a device is located; for power capacitors the 1-litre threshold applies to the total of the separate parts of a combined unit; devices reasonably assumed to contain 0.05 to 0.005 % PCBs may carry a label 'verontreinigd met pcb's < 0,05 %'.","evidenceIds":["e3","e4","e11"]},{"text":"Failing to meet § 1, 1° to 3°, and § 2 is listed as an infringement (inbreuk) in annex 1, art. 24, to the Omgevingshandhavingsbesluit of 23 May 2025 (text from 23 July 2026); the same entries stood, as environmental infringements, in annex VIII to the 2008 enforcement decree as reproduced in the VLAREMA Codex item. § 1, 4° and 5° (removal and cleaning as soon as possible) are not in either list.","evidenceIds":["e13","e14","e15","e6","e7","e8"]}],"timing":[{"text":"Notification as soon as possible; any change in the information under § 1, 1° and 2° in writing within three months.","evidenceIds":["e9","e5"]}],"quantities":[{"text":"Labelling threshold: more than 1 litre of PCBs.","evidenceIds":["e3","e11"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.2.8.4 is shown in a single version (Codex version 1191420, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The older infringement list is the text of annex VIII to the enforcement decree of 12 December 2008 as reproduced in the VLAREMA Codex item (annex 10.7, version from 23 February 2017); the decree date in its heading is blank in the source. The current list is annex 1 to the Omgevingshandhavingsbesluit of 23 May 2025 (see lk-b35272e3-2f28-42e6-9992-e1d41796d4b3 and lk-32b7c52c-c59e-4f59-8800-471756cac39b); its art. 24 in the archived text from 23 July 2026 still names art. 5.2.8.4, § 1, 1° to 3°, and § 2 (second reading by Fable, 10 December 2026). The amount of a fine and who imposes it were not examined.","A construction company is a holder only where it owns or keeps such devices (for example in its own premises); a contractor working near another holder's device does not take over the holder's duties under this article. Flie should not record PCB notifications as filed.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-8ad904c6-a2db-4486-bce6-1b96cabdb844

- inputSha256: `896f888e158010d8ede2229be02ade0adaeef297206c1215493d679e9aad9973`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-0641c17db5982d14f57acc9b (cited), gazette-1999-05-21-works-signalling-annexes/p-70e757faf10642c9b880ccfb (cited), gazette-1999-05-21-works-signalling-annexes/p-74e9eca71d87a283a22c3ade (context), gazette-1999-05-21-works-signalling-annexes/p-8f01a8b093aaf17488b7d8b8 (context), gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (cited), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), gazette-1999-05-21-works-signalling-annexes/p-54296e676f09d4a8ced7b778 (context), road-code-1975/p-b3f415516615927788474732 (context), road-code-1975/p-2b1dedac0bcd49515cca219d (cited), road-code-1975/p-51edaa91f897d024451bb8b5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8ad904c6-a2db-4486-bce6-1b96cabdb844","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works on the public road, art. 1.1-1.2 (Gazette 21 May 1999): signalling is placed with the greatest care and kept identifiable for the whole works; the Road Code art. 78.1.1 authorisation may add signs, must be on the site and is shown on every request of the competent authority; works may start only once the signalling is placed","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"1.1. La signalisation des chantiers doit être assurée avec le plus grand"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"soin et maintenue, pendant toute la durée des travaux dans un état de"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"1.2.1. En vue de garantir la sécurité de la circulation, l’autorisation"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"prévue à l’article 78.1.1. du règlement général sur la police de la"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"L’autorisation doit se trouver sur le chantier, et doit être présentée à"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"De toelating moet zich op het werk bevinden en vertoond worden op"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"1.2.2. Les travaux ne peuvent commencer que si la signalisation a été"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"Art. 13. Le présent arrêté entre en vigueur le premier jour du"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"deuxième mois qui suit sa publication au Moniteur belge, à l’exception"},{"id":"e10","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0641c17db5982d14f57acc9b","quote":"CHAPITRE Ier. — Signalisation des chantiers HOOFDSTUK I. — Signaleren van werken"},{"id":"e12","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"78.1.1. Het signaleren van de op de openbare weg aangebrachte werken valt ten laste van diegene die de werken uitvoert."}],"actor":{"text":"Whoever carries out works on the public road: art. 78.1.1 of the Road Code puts the signalling of works on the person who carries them out (chapter I, signalling of works; the decree itself speaks of the signalling of the works and of the authorisation under art. 78.1.1).","evidenceIds":["e1","e3","e4","e11","e12"]},"action":{"text":"Place the signalling of the works with the greatest care and keep it, for the whole duration of the works, clean enough to stay identifiable for road users; keep the authorisation on the site and show it on every request of the competent authority.","evidenceIds":["e1","e2","e5","e6"]},"conditions":[{"text":"The art. 78.1.1 authorisation may, to ensure traffic safety, prescribe road signs in addition to those the decree imposes.","evidenceIds":["e3","e4"]}],"timing":[{"text":"The works may begin only when the signalling has been placed.","evidenceIds":["e7"]},{"text":"The decree enters into force on the first day of the second month after its publication (21 May 1999), except arts. 3 to 7 (see the entry-into-force proposition of this batch).","evidenceIds":["e8","e9"]},{"text":"The Justel consolidation notes its repeal for the Walloon Region from 1 March 2021.","evidenceIds":["e10"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Second reading, 10 December 2026, against the saved texts: the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020, arts. 72 and 73) repeals this decree for the Walloon Region from 1 March 2021. The Flemish traffic regulation of 19 July 2024 (arts. 61 and 62) and the Brussels decree of 29 August 2024 on the Brussels code of the public road (arts. 25 and 26) repeal only the royal decree of 1 December 1975, from 1 June 2027, and do not name this decree; the saved Road Code (road-code-1975) still holds art. 78 for Flanders and Brussels. No saved text repeals this decree for Flanders or Brussels, but the Justel copy stops at 11 February 2021, so a later repeal cannot be excluded from the saved texts, and what becomes of the decree on 1 June 2027 is not stated in them.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Chapter I (signalling of works) starts in passage p-0641c17db5982d14f57acc9b; the consolidated title passage p-63e386793d173c824a48ba9a belongs to another source and is cited as context.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b

- inputSha256: `b79bf9ead81ca2d3d14d6f4143e0b409a5404be6bc18e0c435a797e9d1b8bf49`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-b5f38303d781b1e33c4870de (context), gazette-1999-05-21-works-signalling-annexes/p-799b0716c296a5594799a738 (cited), gazette-1999-05-21-works-signalling-annexes/p-6de9f5236a44d627fa66a190 (cited), gazette-1999-05-21-works-signalling-annexes/p-83a9a8b91f280c6dce20e0ca (cited), gazette-1999-05-21-works-signalling-annexes/p-0c39dca13f7374ce97830588 (cited), gazette-1999-05-21-works-signalling-annexes/p-2fb153a2790d0335b2c51943 (cited), gazette-1999-05-21-works-signalling-annexes/p-fe7f43632671ad69e38165a7 (cited), gazette-1999-05-21-works-signalling-annexes/p-7cbed7efae4cd2649f609b53 (cited), gazette-1999-05-21-works-signalling-annexes/p-5fb78e4aabd41adbba7c7986 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 3 (category 2: roads above 50 up to 90 km/h; Gazette 21 May 1999): A31 at 400 m (strongly hindering) or 300 m (hardly hindering) and at 150 m with a 50 km/h C43 (optional for hardly hindering works) announced at 200 m; an annex 4 barrier with a D1 sign with its lower edge at least 1.50 m above the ground and at least three amber flashing lights at most 1 m apart; cones by day where the barrier does not close access; lateral beacons at most 30 m apart; a pedestrian and cyclist corridor of 1.50 m or 2 m, exceptionally 1 m","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"b) Le signal A31 est placé à 400 m et complété par un panneau"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"d) Un signal C43 limitant la vitesse à 50 km/h est placé au-dessous du"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6de9f5236a44d627fa66a190","quote":"f) Lorsque le nombre de bandes de circulation diminue ou lorsque les"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6de9f5236a44d627fa66a190","quote":"Les balises sont espacées de 10 m au maximum."},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"Un signal D1 dont la flèche est inclinée à environ 45° vers le sol est"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"sont fixés à une distance maximale d’un mètre l’un de l’autre. Le"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"nombre de feux ne peut être inférieur à trois."},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"soustraite à la circulation, des cônes de trafic sont placés pendant le jour"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0c39dca13f7374ce97830588","quote":"Ces dispositifs de balisage sont espacés au maximum de 30 m; ils"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0c39dca13f7374ce97830588","quote":"a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe7f43632671ad69e38165a7","quote":"Ce signal C43 limitant la vitesse à 50 km/h est annoncé à 200 m par"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"- d’au moins 2 m lorsque tant les piétons que les cyclistes et les"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"possible, la largeur du couloir peut être réduite à 1 m."},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"b) Le signal A31 est placé à 300 m et complété par un panneau"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"Art. 3. Chantiers de 2ème catégorie."},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0c39dca13f7374ce97830588","quote":"d) Si l’emplacement du chantier est tel que la circulation est interdite"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"150 m. Un signal C43 limitant la vitesse à 50 km/h peut être placé"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"au-dessus de la barrière; son bord inférieur se trouve au moins"},{"id":"e20","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"1,50 m du sol."}],"actor":{"text":"Whoever signals category 2 works (roads above 50 km/h and at most 90 km/h).","evidenceIds":["e16"]},"action":{"text":"Place the advance, start, lateral and end signalling art. 3 prescribes.","evidenceIds":["e1","e5","e9","e10"]},"conditions":[{"text":"Where lanes are reduced or shifted, an F79-F85 sign stands 500 m before the A31 and guidance beacons start 50 m before the works, unless a single lane serves both directions under B19/B21 signs or traffic lights.","evidenceIds":["e3","e4"]},{"text":"Where the barrier does not wholly close access to the closed part, traffic cones are placed by day in line with it; where traffic is forbidden in both directions, each end barrier carries a C3 sign.","evidenceIds":["e8","e17"]},{"text":"Where pedestrians, cyclists and moped riders must leave the pavement or cycle path for the carriageway (hardly hindering works), a corridor is laid out along the works.","evidenceIds":["e12","e13","e14"]}],"exceptions":[{"text":"In exceptional circumstances of the place the corridor may be reduced to 1 m.","evidenceIds":["e14"]}],"quantities":[{"text":"A31 at 400 m (strongly hindering) or 300 m (hardly hindering) with an additional panel, and an A31 or a more suitable danger sign at 150 m; a C43 50 km/h below the danger sign, announced at 200 m: for strongly hindering works it is placed unless the layout already required a lower speed, for hardly hindering works it may be placed; guidance beacons at most 10 m apart.","evidenceIds":["e1","e2","e4","e11","e15","e18"]},{"text":"Start barrier: D1 sign with its lower edge at least 1.50 m above ground, at least three amber flashing lights at most 1 m apart; lateral beacons at most 30 m apart; F47 about 25 m beyond the end.","evidenceIds":["e5","e6","e7","e9","e10","e19","e20"]},{"text":"Corridor at least 1.50 m for one category of users, at least 2 m where pedestrians, cyclists and moped riders share it.","evidenceIds":["e12","e13"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Passages p-799b0716c296a5594799a738 and p-2fb153a2790d0335b2c51943 lie outside the assigned packages and are cited as context. Distances are approximate and may be adapted to the layout of the place (art. 3.1.1 a).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c

- inputSha256: `f726dd2c3e98f7d6e65a0210acb38cdbde20d6b07ea54c248abd3031005d58bc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-4a7c69718220251226d76e69 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7665d4d56fcf12d0e982ece4 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-fdf796a1b93a529abe4101f0 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-715f6ec62930308a40fbe6e4 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-32a36c8c864e229a3cbf978c (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-de873ac9a6863cdfaed9b2b3 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-5236ee39aa5ceed87a2df75f (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-1e6806025bfe1e9c1da96a6a (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-c5248df489af2d1375c21406 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-05130386804cfc4eac28da1d (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-80a4412a3e8a5f147a7c178e (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-975b3200927ca5b8a27bb143 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-11e6d3ad90ad7e477984f0f7 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-817670bd7e2c3b9626974007 (context), flemish-vlarem-ii-1995/p-865393b7d344774e52d9f749 (context), flemish-vlarem-ii-1995/p-e1fe4bcb45eb84aa382d5bc3 (cited), flemish-vlarem-ii-1995/p-522f84e840016a5a2a340408 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c","kind":"deadline","title":"VLAREM II arts. 4.1.9.3.1, 4.1.9.3.4 and 4.1.9.3.5 (inserted by art. 15 of the decree of 1 October 2026, from 3 November 2026) with art. 41, 173°: an installation with an M1 code, which from 3 November 2026 includes combustion installations of rubric 43.4 (total rated thermal input above 20 MW), must have an environmental management system by 1 July 2027, have it audited externally at least every three years and for the first time by 1 July 2027 by an accredited certification body or an EMAS verifier, and report progress on its objectives in the annual environmental report","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-7665d4d56fcf12d0e982ece4","versionStart":"2026-11-03","quote":"Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, beschikt uiterlijk op 1 juli 2027 over een milieubeheersysteem."},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-32a36c8c864e229a3cbf978c","versionStart":"2026-11-03","quote":"Art. 4.1.9.3.4. §1. Het milieubeheersysteem van een inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, wordt ten minste driejaarlijks en voor het eerst uiterlijk op 1 juli 2027 onderworpen aan een externe audit."},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-de873ac9a6863cdfaed9b2b3","versionStart":"2026-11-03","quote":"1° een conformiteitsbeoordelingsinstantie die overeenkomstig Verordening (EG) nr. 765/2008"},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-de873ac9a6863cdfaed9b2b3","versionStart":"2026-11-03","quote":"is geaccrediteerd als certificatie-instelling voor managementsystemen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-de873ac9a6863cdfaed9b2b3","versionStart":"2026-11-03","quote":"een vergunning als milieuverificateur heeft verkregen."},{"id":"e6","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-5236ee39aa5ceed87a2df75f","versionStart":"2026-11-03","quote":"Art. 4.1.9.3.5. De exploitant van een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, rapporteert jaarlijks in het milieujaarverslag, vermeld in afdeling 4.1.8 over de vorderingen bij de verwezenlijking van de milieubeleidsdoelstellingen, vermeld in artikel 4.1.9.3.2."},{"id":"e7","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-05130386804cfc4eac28da1d","versionStart":"2026-11-03","quote":"173° in rubriek 43.4 wordt aan kolom 6 de code “M1” toegevoegd;"},{"id":"e8","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-11e6d3ad90ad7e477984f0f7","versionStart":"2026-11-03","quote":"M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1fe4bcb45eb84aa382d5bc3","versionStart":"2026-11-03","quote":"43.4. | installaties voor het verbranden van brandstof met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW, met uitzondering van installaties voor het verbranden van gevaarlijke afvalstoffen of stedelijk afval opmerking: Er kan overlapping zijn met rubriek 2.3.4, 31.1, 43.1, 43.2 en 43.3. | 1 | M, Yk | | M1 | A"},{"id":"e10","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"}],"actor":{"text":"Operator of a classified installation with an activity coded M1 in column 6 of the classification list; from 3 November 2026 this includes rubric 43.4, installations burning fuel with a total rated thermal input above 20 MW.","evidenceIds":["e1","e7","e8","e9"]},"action":{"text":"Has an environmental management system by 1 July 2027, has it externally audited at least every three years and for the first time by 1 July 2027, and reports annually in the annual environmental report on progress towards the environmental policy objectives.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"The external auditor is a conformity assessment body accredited under Regulation (EC) No 765/2008 as a certification body for management systems, or a person licensed as environmental verifier under the EMAS Regulation (EC) No 1221/2009.","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"Rubric 43.4 excludes installations burning hazardous waste or municipal waste.","evidenceIds":["e9"]}],"timing":[{"text":"System and first external audit by 1 July 2027; then audits at least every three years. The M1 code for rubric 43.4 applies from 3 November 2026.","evidenceIds":["e1","e2","e10"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","The explanatory report (not law) states that the M1 group covers, besides installations under the Industrial Emissions Directive, installations with combustion plants of 20 to 50 MW, at present the large asphalt plants and six other companies. Whether a given asphalt plant of a road-construction company is classified under rubric 43.4 was not verified.","Most M1 activities are large industrial (IED) installations outside a construction company's normal operations; they were not listed here. The rubric 43.4 row was read in the consolidated VLAREM II copy only to identify its subject.","Whether a particular yard, depot or site installation is classified under a given rubric, in which class and with which codes, depends on the full VLAREM II classification list and the environmental permit; this was not verified for any company.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarema-2012 p-7dc66cab50f4c9156a9211ff (cited by lk-1251c5e7-ef55-4aeb-89f5-172135bb81e2, lk-394430ff-54aa-450b-a0c7-e4f68cf480d6)

```text
Bij vervanging van de kunstgrasmat moet worden gecontroleerd of de onderlaag nog een compacte structuur heeft. Scheurvormingen of onregelmatigheden moeten hersteld worden.
De onderlaag moet worden vervangen wanneer de belasting met schadelijke stoffen te hoog is. De minister kan hiervoor normen vastleggen
Bij afdanking van de kunstgrasvelden moeten alle componenten waaronder het rubbergranulaat, de kunstgrasmatten en de onderlaag afgevoerd worden naar inrichtingen die vergund zijn voor de verwerking van dergelijke afvalstoffen.
```

### flemish-vlarema-2012 p-e5301cb5f2c2254e6fa2631d (cited by lk-1251c5e7-ef55-4aeb-89f5-172135bb81e2, lk-394430ff-54aa-450b-a0c7-e4f68cf480d6)

```text
Tenzij het anders bepaald is in dit hoofdstuk, zijn de volgende actoren ertoe gehouden afvalstoffen- en materiaalgegevens te verschaffen op eenvoudig verzoek van de OVAM :
1° de inzamelaar, afvalstoffenhandelaar of -makelaar;
2° de inrichtingen voor het verwerken van afvalstoffen;
3° de afvalstoffenproducenten van bedrijfsafvalstoffen;
4° de gemeenten en de verenigingen van gemeenten, belast met het afvalstoffenbeheer;
5° de grondstoffenproducent;
6° de grondstoffengebruiker.
De verslaggeving kan verlopen overeenkomstig artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald.
```

### flemish-vlarema-2012 p-ea1a567fefe39aecf0c020dc (context by lk-1251c5e7-ef55-4aeb-89f5-172135bb81e2)

```text
De minister bepaalt de vorm en de inhoud van de materiaalcodelijst voor de codering van materialen in de materialenregisters van grondstoffenproducenten en -gebruikers.
```

### flemish-vlarema-2012 p-73413d8898837e054602045c (context by lk-2079112d-23e1-48c7-b360-78926c79860f)

```text
§ 1. Rekening houdend met de geldende voorwaarden voor het gebruik van bouwstoffen moeten de volgende criteria voor de samenstelling minimaal zijn vervuld om de beoogde grondstoffen te beschouwen als grondstoffen die bestemd zijn voor gebruik als bouwstof :
1° de maximale totaalconcentraties aan organische verbindingen, vermeld in bijlage VI van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming, worden niet overschreden;
2° de maximale totaalconcentraties aan metalen, vermeld in bijlage VI van het VLAREBO-besluit van 14 december 2007, zijn dwingende waarden voor het onvermengd gebruik als niet-vormgegeven bouwstof en voor het vermengd gebruik in niet-vormgegeven bouwstof met druksterkte van minder dan 6,0 N/mm2;
3° de maximale uitloogbaarheidswaarden van de metalen arseen, cadmium, chroom, koper, kwik, lood, nikkel en zink, vermeld in bijlage 2.3.2.B, worden niet overschreden bij het beoogde gebruik in of als bouwstof. De uitloogbaarheidswaarden van barium, bromide, chloride, fluoride en sulfaat, vermeld in bijlage 2.3.2.B, zijn richtwaarden.
In de as van afvalverbranding en de slakken van metallurgie worden bij het beoogde gebruik in of als bouwstof de maximale uitloogbaarheidswaarden van de metalen antimoon, molybdeen, vanadium, kobalt, seleen en tin, vermeld in bijlage 2.3.2.B, niet overschreden;
4° ...;
5° het berekende totaalgehalte aan asbestvezels bedraagt maximaal 100 mg/kg droge stof;
6° de maximale gehalten aan fysische verontreinigingen zijn voor vlottende verontreinigingen 5,0 cm®/kg droge stof, voor niet-vlottende verontreinigingen 1,0% (massa/massa) en voor glas 2,0% (massa/massa);
7° de gerecycleerde granulaten en fysico-chemisch behandelde gerecycleerde granulaten zijn vrijgesteld van de dwingende waarde voor de totaalconcentratie aan metalen. Als voor elk zwaar metaal de totaalconcentratie lager is dan de waarde voor vrij gebruik van uitgegraven bodem, vermeld in bijlage V van het VLAREBO, zijn gerecycleerde granulaten en fysico-chemisch behandelde granulaten vrijgesteld van de bepaling van de uitloging van zware metalen.
§1/1. De producent van de beoogde grondstof die de dwingende waarde voor totaalconcentratie aan zware metalen of de dwingende waarde voor uitloogbaarheid aan zware metalen overschrijdt, laat onderzoek uitvoeren naar de reinigbaarheid inclusief een tweede mening door een onafhankelijke kennisinstelling. Reinigbaar betekent dat voldaan wordt aan de dwingende waarden voor totaalconcentratie en voor uitloogbaarheid van zware metalen, vermeld in paragraaf 1, en de massa van het gereinigde materiaal minstens 60% bedraagt van de massa van het inputmateriaal. De tweede mening van de onafhankelijke kennisinstelling omvat de beoordeling van het onderzoek en het eigen advies. Het onderzoek naar reinigbaarheid en de tweede mening van de onafhankelijke kennisinstelling worden toegevoegd in de aanvraag voor grondstofverklaring.
Als de beoogde grondstof reinigbaar is, moet ze eerst gereinigd worden om het statuut grondstof te verkrijgen. De niet-gereinigde beoogde grondstof komt niet in aanmerking voor de verwerking tot een vormgegeven bouwstof. Het contract tussen de producent en de reinigingsfirma wordt toegevoegd in de aanvraag voor de grondstofverklaring.
Als de beoogde grondstof niet reinigbaar is, kan ze verwerkt worden volgens een specifieke receptuur tot een niet-vormgegeven bouwstof met druksterkte van minstens 6,0 N/mm2 of tot een vormgegeven bouwstof. De receptuur wordt bij de aanvraag van de grondstofverklaring gevoegd. Bij het beoogde gebruik wordt voldaan aan de uitloogbaarheidswaarden, vermeld in paragraaf 1, 3°.
Het uitvoeren van een onderzoek naar reinigbaarheid is niet nodig voor slakken van de metallurgie, gerecycleerde granulaten en fysico-chemisch behandelde gerecycleerde granulaten.
De minister kan de minimale onderdelen van het onderzoek naar reinigbaarheid bepalen.
```

### flemish-vlarema-2012 p-b3e93b9f9c477fbc54db8730 (cited by lk-2079112d-23e1-48c7-b360-78926c79860f)

```text
§ 2. In afwijking van paragraaf 1 hoeven de materialen, vermeld in bijlage 2.2, afdeling 2, meer bepaald asfaltgranulaat, gerecycleerde bitumineuze granulaten en zeefzand van asfalt, niet te voldoen aan de totaalconcentratie voor de parameter minerale olie en gelden voor de polycyclische aromatische koolwaterstoffen de totaalconcentraties, vermeld in bijlage 2.3.2.A.
Om vast te stellen of voldaan wordt aan voormelde totaalconcentraties, wordt de pak-spraytest gebruikt. Als de pak-spraytest een gele verkleuring vertoont, wordt geacht dat er niet voldaan is aan de voormelde normen. Bij een onduidelijke verkleuring kan een bevestigingsproef met infraroodspectroscopie worden uitgevoerd. Als de infraroodspectroscopie duidelijke pieken vertoont, wordt geacht dat er niet voldaan is aan voormelde normen. Er mag kwalitatief getest worden met infraroodspectroscopie zonder voorafgaande pak-spraytest. Bij twijfel bepaalt een tegenproef met een chemische analyse op pak via GC-MS of de normen in bijlage 2.3.2.A niet zijn overschreden. Het eenheidsreglement voor gerecycleerde granulaten vermeldt de proefmethode en de conformiteitscontrole van de pak-spraytest..
```

### flemish-vlarema-2012 p-528e52c232ea0807b93a792e (context by lk-2079112d-23e1-48c7-b360-78926c79860f)

```text
§ 3. ...
```

### flemish-vlarema-2012 p-486e795730aa885584962b75 (context by lk-2079112d-23e1-48c7-b360-78926c79860f, lk-5cc97ebc-1d0f-4615-a917-b32d4aba77d9)

```text
§1. De begrippen en definities, vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, zijn van toepassing op dit besluit.
```

### flemish-vlarema-2012 p-1779a164b4b47395d7c3a512 (cited by lk-2079112d-23e1-48c7-b360-78926c79860f, lk-5cc97ebc-1d0f-4615-a917-b32d4aba77d9)

```text
§2. In dit besluit wordt verstaan onder :
1° afgedankte EEA : EEA die afvalstoffen vormen in de zin van artikel 3, 1°, van het Materialendecreet, daaronder begrepen alle onderdelen, subeenheden en verbruiksmaterialen die deel uitmaken van het product op het moment dat het wordt afgedankt;
1°/1 afvalolie : alle soorten minerale, synthetische, plantaardige of dierlijke smeerolie of industriële olie die ongeschikt is geworden voor het gebruik waarvoor ze oorspronkelijk bestemd was, zoals gebruikte olie van verbrandingsmotoren en versnellingsbakken, alsook smeerolie, olie voor turbines en hydraulische oliën;
2° ...;
3° asfaltgranulaat : granulaat dat afkomstig is van de opbraak of het frezen van asfaltverhardingen;
4° baggerspecie : baggerspecie als vermeld in artikel 2, 35°, van het Bodemdecreet;
5° band : elke volle of luchtrubberband, met inbegrip van bandages, met uitzondering van fietsbanden;
6° batterij: elk toestel dat door rechtstreekse omzetting van chemische energie verkregen elektrische energie levert, met interne of externe opslag, en dat bestaat uit een of meer niet-oplaadbare of oplaadbare batterijcellen, -modules of -pakken. Het omvat ook een batterij die is voorbereid voor hergebruik, voorbereid voor herbestemming, herbestemd of geherfabriceerd als vermeld in artikel 3, lid 1, 1), van verordening (EU) 2023/1542. Een batterij als vermeld in artikel 1, lid 5, a) en b), van de voormelde verordening, valt niet onder deze definitie;
6° /1 bedrijfsrestafval: de fractie van bedrijfsafvalstoffen die niet selectief wordt aangeboden of ingezameld;
7° behandeld zuiveringsslib : zuiveringsslib dat overeenkomstig bijlage 2.3.1.D biologisch, chemisch of thermisch behandeld is door langdurige opslag of volgens een ander geschikt procedé, om de vergistbaarheid ervan en de hygiënische bezwaren tegen het gebruik ervan aanzienlijk te verminderen;
7° /1 beheerder van een onlinemarktplaats: iedere natuurlijke persoon of rechtspersoon die, al dan niet ten bezwarende titel, een onlinemarktplaats organiseert of beheert;
8° beoefenaar van een geneeskundig beroep : iedereen, bijvoorbeeld een arts, tandarts, dierenarts of verpleegkundige, die als werknemer of zelfstandige geneeskundige of diergeneeskundige behandelingen verstrekt;
9° betongranulaat : granulaat dat afkomstig is van het breken van beton;
9° /1 beveiligde zending: een van de hiernavolgende betekeningswijzen:
a) een aangetekend schrijven;
b) een afgifte tegen ontvangstbewijs;
c) elke andere door de Vlaamse Regering toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
10° bodem : de bodem, zoals gedefinieerd in artikel 2, 1°, van het Bodemdecreet;
11° Bodemdecreet : het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
11° /1 bouw- en sloopafval: afvalstoffen die geproduceerd worden door bouwwerkzaamheden en afkomstig zijn van de aangewende bouwmaterialen, exclusief hun verpakkingen, of afvalstoffen die geproduceerd worden door sloop-, renovatie- en ontmantelingswerkzaamheden nadat alle losse elementen verwijderd zijn die geen deel uitmaken van de constructie;
```

### flemish-vlarema-2012 p-873fb0821dd13c858368ac09 (context by lk-2079112d-23e1-48c7-b360-78926c79860f, lk-5cc97ebc-1d0f-4615-a917-b32d4aba77d9, lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
12° bouwstof: materiaal dat, naargelang de toepassing en voor zover beschikbaar, voldoet aan bouwtechnische geharmoniseerde Europese normen of standaarden, standaardbestekken, voorschriften van de Vlaamse overheid, gestandaardiseerde bouwtechnische specificaties of andere bouwtechnische voorschriften;
13° brandstofresten: afval van reguliere brandstoffen die zijn bestemd voor het aandrijven van motoren, al dan niet vermengd met afvalolie;
14° brekerzeefzand : zand dat afkomstig is van het zeven, voorafgaand aan het breken van puin met uitzondering van asfaltpuin en freesasfalt;
15° calorische waarde : stookwaarde bij constante druk of onderste verbrandingswaarde nat;
15/1° categorie 3-materiaal: categorie 3-materiaal als vermeld in artikel 10 van de verordening (EG) 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van verordening (EG) nr. 1774/2002;
15°/2 CMA: compendium voor de monsterneming en analyse in het kader van het Materialendecreet en het Bodemdecreet als vermeld in het VLAREL
16° compost : het stabiele, gehygiëniseerde en humusrijke eindproduct van de compostering van selectief ingezameld organisch-biologisch afval en ander biologisch materiaal;
17° compostering : gecontroleerd proces waarbij in aanwezigheid van zuurstof, door natuurlijke opwarming als gevolg van microbiële afbraakprocessen, organisch-biologisch afval en organisch-biologisch materiaal onder gecontroleerde omstandigheden worden omgezet in een gehygiëniseerd, gestabiliseerd en gehomogeniseerd product dat als bodemverbeterend middel kan worden gebruikt. Het composteerproces kan voorafgegaan worden door een anaerobe vergistingsstap;
18° recyclagepark : een met toepassing van titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid vergunde inrichting waar particulieren en eventueel ook bedrijven onder toezicht op vastgestelde dagen en uren bepaalde gesorteerde huishoudelijke afvalstoffen en eventueel met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen kunnen deponeren;
19° dierlijke en plantaardige vetten en oliën : alle eetbare dierlijke of plantaardige oliën en vetten, en een mengsel ervan, die geschikt zijn om aangewend te worden bij het frituren van voedingsmiddelen, als vermeld in het koninklijk besluit van 22 januari 1988 betreffende het gebruik van eetbare oliën en voedingsvetten bij het frituren van voedingsmiddelen, door huishoudens of professionele gebruikers;
20° digestaat : het eindproduct van de anaerobe vergisting van selectief ingezameld organisch-biologisch afval, eventueel samen met mest of energiegewassen, met inbegrip van de nabehandeling;
21° drukwerk : dagbladen, weekbladen, maandbladen, tijdschriften, periodieken, gratis regionale pers, gratis publicaties, telefoongidsen en reclamedrukwerk die verdeeld worden in het Vlaamse Gewest;
22° eindverkoper : iedere natuurlijke persoon of rechtspersoon die in het Vlaamse Gewest producten te koop aanbiedt aan de consument;
23° elektrische en elektronische apparatuur, afgekort EEA: apparaten die om naar behoren te werken, afhankelijk zijn van elektrische stromen of elektromagnetische velden en apparaten voor het opwekken, overbrengen en meten van die stromen en velden, die bedoeld zijn voor gebruik met een spanning van maximaal 1000 volt bij wisselstroom en 1500 volt bij gelijkstroom en die onderworpen zijn aan de aanvaardingsplicht, vermeld in artikel 3.4.4.1;
23° /1 elektronische melding: elke melding die voldoet aan de voorwaarden, vermeld in artikel 2281 van het Burgerlijk Wetboek, via de elektronische webloketten op de website van de OVAM;
24° EURAL-code : een code uit de lijst van afvalstoffen, vermeld in bijlage 2.1;
25° financieringsovereenkomst: een lenings-, lease-, huur- of afbetalingsovereenkomst of een regeling met betrekking tot enig product, ongeacht of volgens die overeenkomst of regeling, dan wel volgens een aanvullende overeenkomst of regeling, eigendomsoverdracht van het product zal of kan plaatsvinden;
25° /1 folies: folies die worden gebruikt als secundaire verpakking of tertiaire verpakking;
25°/2 gehalte gerecycleerde kunststoffen, uitgedrukt in procent: het gehalte aan gerecycleerde kunststoffen in een materiaal of product wordt bepaald als de verhouding van de massa gerecycleerde kunststoffen tot de totale massa kunststoffen in het materiaal of product, vermenigvuldigd met 100;
25°/3 gemengd bouw- en sloopafval: de fractie van het bouw- en sloopafval die niet gescheiden wordt aangeboden of ingezameld;
```

### flemish-vlarema-2012 p-51e8e7a33a2704ef807559d7 (context by lk-394430ff-54aa-450b-a0c7-e4f68cf480d6)

```text
Puin, verkregen bij selectieve bouw- en sloopactiviteiten door particulieren zonder tussenkomst van een bedrijf of aannemer, kan alleen als grondstof in toepassingen van minder dan 100 ton worden gebruikt. Artikel 2.2.3. is in dat geval niet van toepassing.
```

### flemish-vlarema-2012 p-260e8a93758cdd9994ba9218 (cited by lk-394430ff-54aa-450b-a0c7-e4f68cf480d6)

```text
Rubbergranulaat dat afkomstig is van de recyclage van afvalbanden mag als instrooimateriaal worden gebruikt in kunstgrasvelden onder de voorwaarden, vermeld in deze onderafdeling.
```

### flemish-vlarema-2012 p-f441822c886667e5c51e502e (cited by lk-394430ff-54aa-450b-a0c7-e4f68cf480d6)

```text
De kunstgrasvelden moeten worden aangelegd op een onderlaag die duidelijk herkenbaar gescheiden wordt van de onderliggende bodem die van nature aanwezig is. Het kunstgrasveld en de onderlaag worden zo ontworpen dat de uitloging van schadelijke stoffen in de bodem maximaal wordt voorkomen. De minister kan normen vastleggen voor de uitloging van schadelijke stoffen uit het kunstgrasveld en de onderlaag. De minister kan ook termijnen vastleggen waarbinnen bestaande kunstgrasvelden moeten voldoen aan de uitlogingsnormen.
```

### flemish-vlarema-2012 p-6e4ad417eefd9577e6f55fb0 (cited by lk-394430ff-54aa-450b-a0c7-e4f68cf480d6)

```text
De kunstgrasvelden, ingestrooid met rubbergranulaat van gerecycleerde afvalbanden, moeten altijd vrij van rottend plantenafval worden gehouden.
Het rubbergranulaat dat verspreid raakt in de omgeving rond het kunstgrasveld, moet regelmatig worden opgeveegd en opgeruimd.
```

### flemish-vlarema-2012 p-d2b4063b6d78b088cb2d3335 (context by lk-5cc97ebc-1d0f-4615-a917-b32d4aba77d9)

```text
De exploitant van de havenontvangstvoorziening zorgt ervoor dat alle personeelsleden de nodige opleiding krijgen om de kennis te vergaren die onontbeerlijk is voor het verrichten van hun werkzaamheden op het gebied van afvalbeheer, met bijzondere aandacht voor de gezondheids- en veiligheidsaspecten van het werken met gevaarlijke stoffen. De exploitant van de havenontvangstvoorziening zorgt er ook voor dat de opleidingseisen regelmatig worden geactualiseerd om aan de uitdagingen van technologische innovatie tegemoet te komen.
```

### flemish-vlarema-2012 p-5f5fb814d78e752213de96a3 (cited by lk-5cc97ebc-1d0f-4615-a917-b32d4aba77d9)

```text
Afvaloliën met uiteenlopende eigenschappen mogen niet worden gemengd met elkaar en met andere soorten afval of stoffen, als dat mengen een belemmering vormt voor de regeneratie ervan of voor andere recyclinghandelingen die gelijkwaardige of betere algehele milieuresultaten opleveren dan regeneratie.
```

### flemish-vlarema-2012 p-cc1655a4545b7c3058d75e9e (context by lk-5cc97ebc-1d0f-4615-a917-b32d4aba77d9)

```text
Afgedankte matrassen worden droog ingezameld, opgeslagen en getransporteerd.
```

### flemish-materials-decree-2011 p-5b2e09cbbd418d8e242be6c2 (context by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
§ 3. Als een afwijking overeenkomstig paragraaf 1 werd toegestaan, kan de Vlaamse Regering die afwijking na advies van de OVAM en overeenkomstig paragraaf 2 herzien in functie van gewijzigde technische, economische of sociale omstandigheden of in functie van gewijzigde inzichten in effecten op milieu en gezondheid.
```

### flemish-materials-decree-2011 p-6e0b408765cfe8e106438e83 (cited by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
§ 1. Ondernemingen en inrichtingen die op beroepsmatige basis afvalstoffen inzamelen of vervoeren, afvalstoffenmakelaars en -handelaars, alsook ondernemingen en inrichtingen die afvalstoffen verwerken en meldingsplichtig zijn overeenkomstig artikel 11, moeten zich laten opnemen in een register.
De Vlaamse Regering kan nadere regels vaststellen voor de registratieplicht en de opmaak van het register, vermeld in het eerste lid.
```

### flemish-materials-decree-2011 p-f7c23b2c06f732b2ad85c1bb (context by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
§ 2. De Vlaamse Regering kan met het oog op het bereiken van de doelstellingen, vermeld in artikel 4, voorwaarden opleggen aan :
1° de onderneming of inrichting die afvalstoffen inzamelt, vervoert of regelingen treft voor hun nuttige toepassing of verwijdering;
2° de afvalstoffenhandelaars of -makelaars.
De voorwaarden, vermeld in het eerste lid, kunnen ook betrekking hebben op de wijze van inzameling en vervoer.
```

### flemish-vlarema-2012 p-77b86ac4a5256143eb42db1e (context by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
73° regeneratie van afvalolie : iedere recyclingshandeling waardoor basisoliën kunnen worden geproduceerd door raffinage van afvalolie, in het bijzonder door uit die olie de verontreinigende stoffen, oxidatieproducten en additieven te verwijderen;
74° reiniging van pcb-houdende apparaten : het geheel van werkzaamheden waardoor een pcb-houdend apparaat opnieuw gebruikt, gerecycleerd of onder veilige omstandigheden verwijderd kan worden. De vervanging, namelijk de werkzaamheden waarbij pcb's worden vervangen door een passende vloeistof die geen pcb's bevat, wordt ook als reiniging beschouwd;
74° /1 risicohoudende medische afvalstoffen die in aanmerking komen voor decontaminatie : alle risicohoudende medische afvalstoffen, behalve als ze zijn opgenomen in de lijst, vermeld in bijlage 5.2.3.C;
75° ruimingsspecie : ruimingsspecie als vermeld in artikel 2, 36°, van het Bodemdecreet;
76° ...;
77° ...;
77° /1 sorteerinrichting voor bouw- en sloopafval: een vergunde inrichting voor het uitsorteren van bouw- en sloopafval via een aparte installatie. De sortering is een aparte activiteit en vindt plaats voor het eventuele breekproces;
77° /2 sluikstorten: het bewust ontwijken van de huishoudelijke afvalophaling of bedrijfsafvalophaling door afvalstoffen achter te laten of te storten op niet-reglementaire plaatsen, tijdstippen of in de foute recipiënten;
78° sorteerzeefgranulaat: gerecycleerd granulaat met d ≥ 4mm en Dmax ≤ 80 mm dat verkregen is na het uitsorteren, afzeven en kalibreren van puin met fysische verontreiniging of met asbestverdachte materialen. Het sorteerzeefgranulaat is afkomstig van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
78°/1 sorteerzeefpuin: afgezeefde grove inerte puinfractie met een korrelmaat groter dan 20 mm die verkregen is na het uitsorteren van puin met fysische verontreinigingen of asbestverdachte materialen, en die afkomstig is van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
78/1/1° stalmest: mest als vermeld in artikel 3, §5, 19°, van het Mestdecreet;
79° sorteerzeefzand: gerecycleerd granulaat met Dmax = 20 mm dat verkregen is bij het uitsorteren van puin met fysische verontreinigingen en asbestverdachte materialen, en dat afkomstig is van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
79° /1 thuisverzorging: de geneeskundige of diergeneeskundige behandelingen in het huis van de belanghebbende, verstrekt door de beoefenaar van een geneeskundig beroep, al dan niet in georganiseerd verband;
80° ...;
81° titel II van het VLAREM : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
82° tussenhandelaar : iedere natuurlijke persoon of rechtspersoon die producten verdeelt aan één of meer eindverkopers of andere tussenhandelaars in het Vlaamse Gewest;
83° vergisting : gecontroleerd afbraakproces door micro-organismen van organisch-biologisch afval en ander organisch-biologisch materiaal in afwezigheid van zuurstof waardoor biogas en een gehomogeniseerd product (het digestaat) worden gevormd;
83°/0 verordening (EU) 2023/1542: verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG;
83°/0/1 verordening (EU) 2024/1157: verordening (EU) 2024/1157 van het Europees Parlement en de Raad van 11 april 2024 betreffende de overbrenging van afvalstoffen, tot wijziging van de Verordeningen (EU) nr. 1257/2013 en (EU) 2020/1056 en tot intrekking van Verordening (EG) nr. 1013/2006;
83°/0/2 verordening (EU) 2019/1020: verordening (EU) 2019/1020 van het Europees Parlement en de Raad van 20 juni 2019 betreffende markttoezicht en conformiteit van producten en tot wijziging van Richtlijn 2004/42/EG en de Verordeningen (EG) nr. 765/2008 en (EU) nr. 305/2011.
```

### flemish-vlarema-2012 p-1e5fa9937a4ce347a11bc178 (cited by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
83° /1 verstoking: een procedé als vermeld in bijlage 1, 41, van de verordening (EU) 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn;
84° vervoer van afvalstoffen : afvalstoffen van de ene plaats naar de andere brengen over de openbare weg, spoorweg, waterweg, via luchtvaart of via pijpleiding;
85° vervoerder van afvalstoffen : de natuurlijke persoon of rechtspersoon die in opdracht van derden beroepsmatig afvalstoffen vervoert. Beroepsmatig houdt in dat afvalstoffen worden vervoerd in het kader van een professionele activiteit, ongeacht of deze professionele activiteit exclusief bestaat uit het vervoer en de inzameling van afvalstoffen of bestaat uit het, al dan niet occasioneel, inzamelen en vervoeren van afvalstoffen als onderdeel van een bredere professionele activiteit;
86° ...;
87° VLAREBO : het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
87° /1 ...;
88° vormgegeven bouwstof: een bouwstof die:
a) een proefstuk kan omvatten waarvan de afmeting van twee van de drie dimensies groter dan 40 millimeter is;
b) een druksterkte heeft van minstens 9,0 N/mm2, bepaald volgens de proefmethode uit de NBN-reeksen, aangepast aan het eindproduct;
89° wegwerpluier: luier die bestemd is voor eenmalig gebruik, of delen ervan;
89° /1 zeefzand van asfalt : brekerzeefzand en brekerzand van asfalt bekomen voor en na het breken of zeven van het asfaltpuin en freesasfalt;
90° zuiveringsslib :
a) slib dat afkomstig is van zuiveringsinstallaties voor huishoudelijk of stedelijk afvalwater;
b) slib dat afkomstig is van zuiveringsinstallaties voor bedrijfsafvalwater;
91° zwerfvuil : klein vast afval dat terug te vinden is op een niet daarvoor bestemde plaats.
92°...;
93° ...;
94° ...;
95° ...
```

### flemish-vlarema-2012 p-9b9d4d2c74ca966eba96fb16 (context by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
§3. Voor de toepassing van onderafdeling 3.4.2 van hoofdstuk 3 en onderafdeling 5.2.4 van hoofdstuk 5 wordt verstaan onder :
1° demontage-informatie : alle informatie die voor een doelmatige en milieuvriendelijke verwerking van een afgedankt voertuig noodzakelijk is. De informatie is opgenomen in handboeken of is beschikbaar in elektronische vorm;
2° hergebruik : elke handeling waarbij onderdelen of vloeistoffen van een afgedankt voertuig voor hetzelfde doel worden gebruikt als waarvoor ze initieel geconcipieerd werden;
3° hergebruiken : het uitvoeren van elke handeling waarbij onderdelen of vloeistoffen van een afgedankt voertuig voor hetzelfde doel worden gebruikt als waarvoor ze initieel geconcipieerd werden;
4° recycleren : terugwinnen van materialen en grondstoffen, afkomstig van de verwerking van afgedankte voertuigen, in het oorspronkelijke productieproces dat aan de basis lag van de afvalstoffen, of in een ander productieproces, niet inbegrepen de terugwinning van energie. In dit kader betekent terugwinning van energie het gebruik van brandbare afvalstoffen om energie op te wekken door directe verbranding met of zonder andere afvalstoffen, maar met terugwinning van warmte;
5° recycling : de handeling van het recycleren;
6° shredder : toestel dat voor het stuktrekken of versnijden van afgedankte voertuigen wordt gebruikt, ook om direct recycleerbaar schroot te verkrijgen;
7° voertuig : voertuigen die onder categorie M1 of N1 vallen, vermeld in Verordening (EU) 2018/858 van het Europees Parlement en de Raad van 30 mei 2018 betreffende de goedkeuring van en het markttoezicht op motorvoertuigen en aanhangwagens daarvan en systemen, onderdelen en technische eenheden die voor dergelijke voertuigen zijn bestemd, tot wijziging van Verordeningen (EG) nr. 715/2007 en (EG) nr. 595/2009 en tot intrekking van Richtlijn 2007/46/EG, alsmede driewielige motorvoertuigen als vermeld in Verordening (EU) 168/2013 van het Europees Parlement en de Raad van 15 januari 2013 betreffende de goedkeuring van en het markttoezicht op twee- of driewielige voertuigen en vierwielers, met uitzondering van driewielers, ongeacht hoe het voertuig tijdens het gebruik werd onderhouden of gerepareerd en ongeacht of het werd uitgerust met door de producent geleverde onderdelen dan wel met andere onderdelen die als vervangings- of inbouwonderdeel in overeenstemming met de relevante gemeenschapsbepalingen of interne bepalingen werden aangebracht;
8° voertuigproducent : de voertuigfabrikant of de beroepsimporteur van een voertuig in een lidstaat van de Europese Unie.
§3/1. Voor de toepassing van onderafdeling 3.4.4 van hoofdstuk 3 en onderafdeling 5.2.5 van hoofdstuk 5 wordt verstaan onder:
1° actief implanteerbaar medisch hulpmiddel: een actief implanteerbaar medisch hulpmiddel als vermeld in het koninklijk besluit van 15 juli 1997 betreffende de actieve implanteerbare medische hulpmiddelen, dat EEA is;
2° afzondering: de manuele, mechanische, chemische of metallurgische behandeling die ervoor zorgt dat gevaarlijke stoffen, mengsels en onderdelen tijdens het verwerkingsproces in een identificeerbare stroom of als identificeerbaar deel van een stroom zijn afgescheiden. Stoffen, mengsels of onderdelen zijn identificeerbaar als zij kunnen worden gemonitord om te verifiëren dat zij worden verwerkt op een wijze die veilig is voor het milieu;
3° distributeur van EEA: elke natuurlijke persoon of rechtspersoon die deel uitmaakt van de toeleveringsketen en EEA op de markt brengt. Een distributeur van EEA kan tezelfdertijd een producent van EEA als vermeld in 16° zijn;
4° gebruikte EEA: EEA dat al is gebruikt, maar dat niet noodzakelijk een afvalstof is;
5° grote, niet-verplaatsbare industriële werktuigen: een groot geheel van machines, apparatuur en/of onderdelen die samenwerken voor een bepaalde toepassing, op een vaste plaats door vakmensen worden geïnstalleerd of afgebroken, en door vakmensen worden gebruikt en onderhouden in een industriële productieomgeving of een centrum voor onderzoek en ontwikkeling;
6° grote, vaste installatie: een grootschalig samenstel van diverse typen apparaten en eventueel andere hulpmiddelen die cumulatief voldoen aan de volgende voorwaarden:
a) ze wordt door vakmensen gemonteerd, geïnstalleerd en afgebroken;
b) ze is bestemd voor permanent gebruik als onderdeel van een gebouw of een structuur op een vooraf bepaalde en speciaal daarvoor bestemde plaats;
c) ze kan uitsluitend door dezelfde speciaal ontworpen apparatuur vervangen worden;
7° heel kleine afgedankte EEA: afgedankte EEA met buitenafmetingen van ten hoogste 25 cm;
```

### flemish-vlarema-2012 p-9d235f647e279acbd9d61269 (context by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
Het kwaliteitsborgingssysteem bevat naast maatregelen die de naleving van de algemene en specifieke voorwaarden uit deze onderafdeling garanderen, maatregelen die de naleving van andere voorwaarden voor specifieke afvalstoffen als vermeld in dit besluit, waarborgen.
Het kwaliteitsborgingssysteem is gebaseerd op het principe van risicoanalyse, integraal ketenbeheer, traceerbaarheid en zelfcontrole. De inzamelaar, afvalstoffenhandelaar of -makelaar moet zijn kwaliteitsborgingssysteem in al zijn vestigingen beschikbaar houden voor keuring en administratieve controle. Een kopie van het kwaliteitsborgingssysteem kan altijd opgevraagd worden voor administratieve controle. Het kwaliteitsborgingssysteem is van toepassing op alle exploitatiezetels van de inzamelaar, afvalstoffenhandelaar of -makelaar.
Het kwaliteitsborgingssysteem bevat minstens de volgende onderdelen :
1° een werkmethode die aangeeft op welke wijze getoetst wordt of de geaccepteerde afvalstoffen stroken met de eigen registratie als afvalstoffenhandelaar of -makelaar;
2° richtlijnen die aangeven hoe de aard, samenstelling en verpakking van de geaccepteerde afvalstoffen worden beoordeeld en bijgestuurd indien nodig;
3° een werkmethode die aangeeft op welke wijze verzekerd wordt dat de afvalstoffenproducenten de nodige inlichtingen krijgen over de afvalstoffen die zij verplicht gescheiden moeten aanbieden;
4° een werkmethode die weergeeft hoe een geschikte vervoerder gecontacteerd wordt naargelang de aard van de afvalstoffen en de wijze van aanbieding van de afvalstoffen;
5° een werkmethode die aangeeft op welke wijze de traceerbaarheid van de afvalstoffen van bij de afvalstoffenproducent over het vervoer tot bij de vergunde verwerker wordt verzekerd, met daarin onder meer richtlijnen voor het invullen van een identificatieformulier, de vermelding van het systeem dat de digitale identificatieformulieren aflevert en verspreidt een beschrijving van de manier waarop de administratieve medewerkers worden opgeleid en waarop ingeschakelde vervoerders worden geïnstrueerd om de digitale formulieren correct in te vullen;
6° een werkmethode die aangeeft op welke manier het afvalstoffenregister wordt bijgehouden, welke data dat register bevat en waar dat register ter inzage ligt;
7° een werkmethode die aangeeft op welke wijze wordt nagegaan dat de gekozen bestemmeling vergund of erkend is voor de aanvaarding van de aangeboden afvalstoffen;
8° een werkmethode die wettelijke bepalingen over de bestemmingsmogelijkheden en de verwerkingshiërarchie van de afvalstoffen omzet in richtlijnen voor de verantwoordelijke werknemers;
9° voor elk onderdeel van het kwaliteitsborgingssysteem een oplijsting van de verantwoordelijken.
```

### flemish-vlarema-2012 p-7ba4fac81b153dd72a1dfaca (cited by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
§ 1. De vervoerder van afvalstoffen moet beschikken over een registratie voor het vervoer van afvalstoffen, tenzij het een doorvoertransport van afvalstoffen door het Vlaamse Gewest betreft.
De vervoerder van afvalstoffen die wordt beschouwd als geregistreerd vervoerder overeenkomstig artikel 6.1.4.1. moet dit op vraag van de bevoegde autoriteit aantonen.
De OVAM stelt een register van de in het Vlaamse Gewest geregistreerde vervoerders van afvalstoffen ter beschikking via haar website.
```

### flemish-vlarema-2012 p-be01e6a2ede72a0d4baa74ad (context by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
§ 2. Gemeenten en verenigingen van gemeenten die huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen inzamelen, zijn van rechtswege geregistreerd als vervoerder van afvalstoffen.
De actoren, vermeld in artikel 6.1.1.2, §1, eerste lid, 5°, 6° en 7°, zijn uitgesloten van de registratieplicht als vervoerder van afvalstoffen.
```

### flemish-vlarema-2012 p-8c4d49dc9b4d69836b47340a (context by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
Naast de algemene voorwaarden, vermeld in deze afdeling, moeten inzamelaars, afvalstoffenhandelaars of -makelaars bijkomend :
1° informatie verstrekken aan de afvalstoffenproducenten over de afvalstoffen die verplicht gescheiden moeten worden aangeboden, als vermeld in artikel 4.3.2 en 4.3.4, en die afzonderlijk moeten worden gehouden bij de inzameling. Zij moeten daarbij informatie geven op maat van de individuele klant of minstens op maat van de sector;
1° /1 bij het inzamelen, het handelen of het makelen van bedrijfsrestval met de afvalstoffenproducent een contract afsluiten, met daarin duidelijke vermelding van de fracties, vermeld artikel 4.3.2, §1, en hun vooropgestelde inzamelwijze. Bij een aanpassing van de fracties vermeld artikel 4.3.2, §1 moet elke inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval deze contracten met zijn klanten stapsgewijs aanpassen vanaf de inwerkingtreding van deze nieuwe bepalingen: minstens 50% van de contracten moeten aangepast zijn na één jaar, minstens 75% na twee jaar en 100% na drie jaar. Verder moet de inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval handelen conform de bepalingen, vermeld in afdeling 5.5.;
1°/2 bij het inzamelen van papier- en kartonafval, houtafval, metaalafval, harde kunststoffen en folies in dezelfde recipiënt op de wijze, vermeld in artikel 4.3.2, met de afvalstoffenproducent een contract sluiten waarin de samengevoegde fracties worden gespecificeerd en waarin vermeld wordt dat de recipiënt geen andere afvalstoffen en geen bedrijfsrestafval mag bevatten, alsook de inhoud van de recipiënt overbrengen naar een vergunde sorteerinrichting waar de fracties volledig worden uitgesorteerd. Als de recipiënt andere fracties blijkt te bevatten dan vermeld in voorgaande zin, dan moet de inhoud van de recipiënt behandeld worden als bedrijfsrestafval;
2° beschikken over en werken volgens een geactualiseerd intern kwaliteitsborgingssysteem, indien zij gevaarlijk afval inzamelen of erin handelen of makelen;
3° het gemeentelijk politiereglement over de inzameling van het huishoudelijk textielafval naleven;
4° voldoen aan de kwartaalmeldingen in het materialeninformatiesysteem zoals bepaald in onderafdelingen 7.3.2 en 7.3.3.
Het eerste lid, 1° /1, is niet van toepassing als voldaan is aan de volgende cumulatieve voorwaarden:
1° het bedrijfsrestafval van de afvalstoffenproducent is vergelijkbaar naar aard, samenstelling en hoeveelheid met huishoudelijke afvalstoffen;
2° het bedrijfsrestafval van de afvalstoffenproducent wordt ingezameld in één ronde samen met huishoudelijk afval;
3° voor de inzameling van het bedrijfsrestafval worden de kosten aangerekend overeenkomstig artikel 10 van het Materialendecreet.
In afwijking van het eerste lid, 2°, geldt dat de OVAM niet hoeft te beschikken over een geactualiseerd intern kwaliteitsborgingssysteem en geen keuring hoeft te laten uitvoeren als vermeld in artikel 6.1.1.6, § 2, voor het inzamelen, handelen en makelen van afvalstoffen die afkomstig zijn van ambtshalve verwijderingen en ambtshalve saneringen die in opdracht van de OVAM worden uitgevoerd binnen het kader van haar decretale opdracht.
In afwijking van het eerste lid, 2°, geldt dat de kennisgever, vermeld in verordening (EU) 2024/1157, niet hoeft te beschikken over een geactualiseerd intern kwaliteitsborgingssysteem en geen keuring hoeft te laten uitvoeren als vermeld in artikel 6.1.1.6, § 2, voor de transporten waarvoor een goedgekeurde kennisgeving is gedaan.
De minister kan voor bepaalde niet-gevaarlijke afvalstoffen of voor bepaalde bedrijfssectoren specifieke voorwaarden vaststellen, waaronder de verplichting te beschikken over en te werken volgens een geactualiseerd intern kwaliteitsborgingssysteem.
```

### flemish-vlarema-2012 p-42d024095c1cc18de079bb61 (cited by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar die afvalstoffen inzamelt of handelt of makelt in afvalstoffen die vanuit of binnen het Vlaamse Gewest worden getransporteerd, moet beschikken over een registratie als inzamelaar, afvalstoffenhandelaar of -makelaar. Als de inzamelaar, afvalstoffenhandelaar of -makelaar zelf afvalstoffen vervoert, moet hij ook beschikken over een registratie als vervoerder van afvalstoffen.
De OVAM stelt een register van geregistreerde inzamelaars, afvalstoffenhandelaars of -makelaars en een register van geschorste registraties van inzamelaars, afvalstoffenhandelaars of -makelaars ter beschikking via haar website.
De afvalstoffenproducent die zelf regelingen treft voor de afvalstoffen waarvan hij de afvalstoffenproducent is, en de actoren, vermeld in artikel 6.1.1.2, § 1, eerste lid, 5°, 6° en 7°, zijn uitgesloten van de registratieplicht als inzamelaar, afvalstoffenhandelaar of -makelaar.
Gemeenten en verenigingen van gemeenten die huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen inzamelen, zijn van rechtswege geregistreerd als inzamelaar, afvalstoffenhandelaar of -makelaar.
De kennisgever, vermeld in verordening (EU) 2024/1157, wordt beschouwd als geregistreerd inzamelaar, afvalstoffenhandelaar of -makelaar voor de transporten die gevat zijn door een goedgekeurde kennisgeving. De kennisgever wordt niet opgenomen in het register, vermeld in het tweede lid, tenzij hij een registratie als inzamelaar, afvalstoffenhandelaar of -makelaar heeft bekomen volgens de procedure, vermeld in artikel 6.1.3.2 en 6.1.3.3.
De OVAM is van rechtswege geregistreerd als inzamelaar, afvalstoffenhandelaar of -makelaar voor het inzamelen, handelen en makelen van afvalstoffen die afkomstig zijn van ambtshalve verwijderingen en ambtshalve saneringen die in opdracht van de OVAM worden uitgevoerd binnen het kader van haar decretale opdracht. De OVAM wordt niet opgenomen in het register, vermeld in het tweede lid.
```

### flemish-vlarema-2012 p-e8620254906a638b9f84dd34 (context by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
Deze afdeling is van toepassing op de grensoverschrijdende overbrengingen van afvalstoffen als die afvalstoffen onderworpen zijn aan de bepalingen, vermeld in verordening (EU) 2024/1157.
```

### flemish-vlarema-2012 p-ed37d19e267b1626ca4bb686 (context by lk-6a423174-6f15-4e72-90dc-389daaaace73)

```text
Aanvullend op de voorwaarden, vermeld in artikel 3.2.1.3, § 1, tweede lid, 1°, 2° en 3°, geldt dat de onafhankelijke keuringsinstelling geaccrediteerd moet zijn overeenkomstig ISO 17020.
De kosten van de validatie van de cijfergegevens van producenten van EEA, inzamelaars, afvalstoffenhandelaars of -makelaars, hergebruikcentra en verwerkers die in het kader van de aanvaardingsplicht een contract hebben met een beheersorganisme of de producent van EEA, worden gedragen door het beheersorganisme of de producent van EEA. Als echter een zware fout of nalatigheid wordt vastgesteld, zijn de kosten ten laste van de contractant.
```

### flemish-vlarema-2012 p-b3bb8c5985fe17a69492d81b (cited by lk-6a423174-6f15-4e72-90dc-389daaaace73)

```text
Voor de financiering van de aanvaardingplicht geldt:
1° voor huishoudelijke afgedankte EEA:
a) wat producten betreft die na de startdatum van de aanvaardingsplicht op de markt gebracht werden, is elke producent verantwoordelijk voor de financiering van de aanvaardingsplicht. De producent kan kiezen tussen een collectieve regeling en een individuele regeling;
b) de verantwoordelijkheid voor de financiering van de kosten van het beheer van afgedankte EEA die voor de startdatum van de aanvaardingsplicht op de markt zijn gebracht, berust bij een of meer systemen waaraan alle producenten die op de markt aanwezig zijn op het tijdstip waarop die kosten ontstaan, naar evenredigheid bijdragen, bijvoorbeeld naar evenredigheid van hun marktaandeel voor de apparatuur in kwestie;
c) de producenten stellen een financiële zekerheid waaruit blijkt dat het beheer van de afgedankte EEA zal worden gefinancierd als ze een product op de markt brengen. De financiële zekerheid heeft betrekking op de financiering van de inzameling en de milieuhygiënisch verantwoorde verwerking van dat product. Ze kan de vorm hebben van een recyclageverzekering, een geblokkeerde bankrekening of een deelneming van de producent aan passende financiële regelingen voor de financiering van het beheer van afgedankte EEA;
d) de producenten zorgen voor een passende regeling of vergoedingsprocedure voor de terugbetaling van de bijdragen aan de distributeur van EEA als er EEA worden uitgevoerd;
2° voor professionele afgedankte EEA:
a) voor producten die vanaf 13 augustus 2005 op de markt gebracht worden, is elke producent verantwoordelijk voor de financiering van de inzameling en de milieuhygiënisch verantwoorde verwerking van de afgedankte EEA die afkomstig zijn van andere dan particuliere huishoudens;
b) voor de historische voorraad van producten die voor 13 augustus 2005 op de markt werden gebracht en die worden vervangen door nieuwe, gelijkwaardige producten met dezelfde functie, worden de kosten gedragen door de producenten van die nieuwe producten op het moment dat ze worden geleverd. Voor de andere historische voorraad worden de kosten gedragen door de andere gebruikers dan particuliere huishoudens;
c) producenten en andere gebruikers dan particuliere huishoudens kunnen met behoud van de toepassing van de bepalingen van dit artikel andere financieringsregelingen overeenkomen. Die voorwaarden worden duidelijk opgenomen in de verkoopsovereenkomst of de offerte van het nieuwe product.
```

### flemish-vlarema-2012 p-c6443f935997dcc69946221b (context by lk-6a423174-6f15-4e72-90dc-389daaaace73)

```text
De afgedankte EEA die met toepassing van de aanvaardingsplicht, vermeld in artikel 3.2.1.1, in ontvangst worden genomen, alsook de afgedankte EEA die door of in opdracht van de gemeenten worden ingezameld, worden met het oog op het hergebruik in de eerste plaats gescheiden in potentieel herbruikbare afgedankte EEA enerzijds, en niet-herbruikbare afgedankte EEA anderzijds, op basis van een visuele voorselectie op herbruikbaarheid ervan voor hetzelfde doel.
De eindverkopers, tussenhandelaars, producenten van EEA, alsook de gemeenten, kunnen voor de scheiding, vermeld in het eerste lid, een beroep doen op kringloopcentra en hergebruikcentra voor EEA.
De visuele voorselectie op herbruikbaarheid, alsook de verdere voorbereiding op hergebruik, gebeurt overeenkomstig artikel 5.2.5.8 en 5.2.5.10.
```

### flemish-vlarema-2012 p-22bd2265465864ebf8c63819 (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
Bedrijven die pcb's verwerken, delen de hoeveelheid, de oorsprong en de aard van de aan hen geleverde pcb's mee aan de OVAM. Ze houden die gegevens ook ter inzage van de lokale overheid en de bevolking.
```

### flemish-vlarema-2012 p-3111f2c840b02baaa6de3ca8 (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
§ 1. De houder van pcb-houdende apparaten moet :
1° als dat nog niet eerder gebeurd is met toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, of van het besluit van de Vlaamse Regering van 17 maart 2000 houdende vaststelling van het verwijderingsplan voor pcb-houdende apparaten en de daarin aanwezige pcb's, zo snel mogelijk ten minste de volgende gegevens bezorgen aan de OVAM :
a) zijn naam en adres;
b) plaats en omschrijving van de apparaten die pcb's bevatten en die hij in zijn bezit heeft, alsook de hoeveelheden pcb's in die apparaten;
c) de hoeveelheden pcb's die hij in zijn bezit heeft;
d) de hoeveelheden gebruikte pcb's die hij in zijn bezit heeft;
e) data en soorten behandeling of vervanging die worden uitgevoerd of overwogen.
Als die kennisgeving eerder is gedaan met toepassing van het besluit van 9 juli 1986 of van 17 maart 2000, worden daarbij de eventuele wijzigingen vermeld ten aanzien van de vroegere kennisgeving;
2° de OVAM op de hoogte brengen van elke wijziging in de situatie, vermeld in1° ;
3° ervoor zorgen dat elk apparaat dat meer dan 1 liter pcb's bevat, wordt voorzien van een etiket. Een soortgelijk etiket moet ook worden aangebracht op de deuren van lokalen waar dat apparaat zich bevindt. Voor sterkstroomcondensatoren geldt de drempel van 1 liter voor het totaal van de afzonderlijke onderdelen van een gecombineerd toestel. Apparaten waarvan redelijkerwijze mag worden aangenomen dat de vloeistoffen daarin tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, mogen worden voorzien van een etiket met de vermelding "verontreinigd met pcb's < 0,05 %";
4° ervoor zorgen dat gebruikte pcb's zo spoedig mogelijk worden verwijderd;
5° ervoor zorgen dat pcb-houdende apparaten zo spoedig mogelijk worden gereinigd of verwijderd.
```

### flemish-vlarema-2012 p-9542163719486bb27636377c (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
§ 2. Elke wijziging van de informatie, verstrekt overeenkomstig paragraaf 1, 1° en 2°, moet binnen drie maanden schriftelijk aan de OVAM worden meegedeeld.
```

### flemish-vlarema-2012 p-95f3e2616b1a54dab182fd4f (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
Bij toestellen met minerale olie waarvan redelijkerwijs mag worden aangenomen dat er tijdens de productie of het gebruik van de toestellen een verontreiniging van de minerale olie met pcb's is opgetreden, moet in de volgende situaties het pcb-gehalte in de minerale olie worden gemeten :
1° bij het openen van de toestellen voor onderhouds- of herstellingswerkzaamheden;
2° bij het veranderen van exploitatieadres van de toestellen;
3° bij het veranderen van houder;
4° bij het buiten gebruik stellen van de toestellen.
Als de meting, vermeld in lid 1, aantoont dat de minerale olie van een toestel meer dan 0,005 gewichtsprocenten pcb's bevat, moet het toestel worden beschouwd als een pcb-houdend apparaat.
```

### flemish-vlarema-2012 p-7ea746ca4eaceab8636be53d (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
Vervoerders van afvalstoffen die, in uitvoering van artikel 26 van de richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot intrekking van een aantal richtlijnen, zijn opgenomen in een register in het Brusselse Hoofdstedelijke Gewest of in het Waalse Gewest of in een van de staten van de Europese Economische Ruimte zijn geregistreerd of erkend, worden beschouwd als geregistreerde vervoerders van afvalstoffen op voorwaarde dat ze beschikken over een ondernemingsnummer als het Belgische bedrijven betreft, of over een btw-nummer als het buitenlandse bedrijven zijn.
```

### flemish-vlarema-2012 p-f53b9a1e3c385021bcc45eb5 (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
Bijlage VIII bij het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en tot wijziging van diverse andere besluiten
Bijlage VIII. Lijst van milieu-inbreuken, in uitvoering van de artikelen 16.1.2, 1°, f) en 16.4.27, derde lid, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
Enig artikel. Het niet voldoen aan of het geen gevolg geven aan de onderstaande wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een milieu-inbreuk :
Artikel
Wettelijke verplichting
3.2.1.1, § 6
Het gedeelte van de kostprijs van een product dat wordt doorgerekend om de kosten te dekken die verbonden zijn aan de uitvoering van de aanvaardingsplicht, moet zichtbaar worden vermeld op de factuur, tenzij het anders is bepaald in dit besluit, in de milieubeleidsovereenkomst of in het individuele afvalpreventie- en afvalbeheerplan.
3.2.1.1, § 7
De eindverkoper van producten waarvoor de aanvaardingsplicht geldt, moet op een duidelijk zichtbare plaats in elk van zijn verkooppunten een bericht aanbrengen waarop onder de titel "AANVAARDINGSPLICHT" is aangegeven op welke wijze hij voldoet aan de bepalingen van dit besluit en op welke wijze de koper zich kan ontdoen van zijn afgedankte product. Ook bij verkoop buiten een verkoopsruimte moet de consument daarover geïnformeerd worden.
3.2.1.2, § 1
De wijze waarop aan de aanvaardingsplicht wordt voldaan, wordt vastgelegd in een van de volgende documenten : 1° een individueel afvalpreventie- en afvalbeheerplan dat door de producenten ter goedkeuring aan de OVAM wordt voorgelegd volgens de voorwaarden, vermeld in paragraaf 2 en onderafdeling 3.2.3; 2° een milieubeleidsovereenkomst als vermeld in het decreet van 15 juni 1994 betreffende de milieubeleidsovereenkomsten volgens de voorwaarden, vermeld in paragraaf 2 en onderafdeling 3.2.2.
3.2.1.2, § 2, eerste lid
Het individuele afvalpreventie- en afvalbeheerplan of de milieubeleidsovereenkomst bevat in elk geval : 1° maatregelen voor de kwalitatieve en kwantitatieve preventie en het hergebruik; 2° maatregelen voor de selectieve inzameling van de afvalstoffen; 3° maatregelen voor de optimale verwerking van de afvalstoffen; 4° maatregelen voor een goede registratie van de afvalstoffenstromen en onderbouwing van het behalen van de doelstellingen; 5° maatregelen voor de vergoeding van de rechtspersonen van publiek recht, van de kringloopcentra of van andere inzamelplaatsen; 6° maatregelen voor de sensibilisering van de diverse doelgroepen; 7° maatregelen voor eigen controlesystemen op de maatregelen, vermeld in 1° tot en met 6° ; 8° bepalingen over de rapportering aan de OVAM met betrekking tot alle maatregelen, vermeld in 1° tot en met 7° ; 9° maatregelen voor de financiering van de inzameling en de verwerking.
3.2.1.2, § 2, derde lid
Voor huishoudelijke afvalstoffen bevat het individuele afvalpreventie- en afvalbeheerplan of de milieubeleidsovereenkomst bovendien een financiële zekerheid die overeenstemt met de geschatte kosten voor het overnemen door het Vlaamse Gewest van de aanvaardingsplicht gedurende zes maanden. In een milieubeleidsovereenkomst kunnen andere zekerheden overeengekomen worden om de voortgang van de verbintenissen uit de overeenkomst te garanderen.
3.2.1.3, § 1
De producent waarvoor de aanvaardingsplicht geldt, moet jaarlijks rapporteren aan de OVAM over de wijze waarop hij uitvoering geeft aan de aanvaardingsplicht. De producent kan een organisatie aanduiden om de rapportage uit te voeren. Voor de rapportering geldt dat : 1° de cijfergegevens die in het kader van de aanvaardingsplicht aan de OVAM worden verstrekt, worden gevalideerd door een onafhankelijke keuringsinstelling;
2° de cijfergegevens van inzamelaars, afvalstoffenhandelaars of -makelaars en verwerkers die in het kader van de aanvaardingsplicht aan het beheersorganisme of de producent worden geleverd, worden gevalideerd door een onafhankelijke keuringsinstelling;
3° de cijfergegevens die in het kader van de aanvaardingsplicht door de producenten aan het beheersorganisme worden verstrekt, worden gevalideerd door een onafhankelijke keuringsinstelling. Het beheersorganisme of een door dat organisme aangestelde derde kan die taak overnemen, op voorwaarde dat alle leden minstens eenmaal om de drie jaar gecontroleerd worden en het beheersorganisme over die actie en de resultaten jaarlijks aan de OVAM rapporteert;
4° van verplichtingen, vermeld in punt 1°, 2° en 3°, kan worden afgeweken in een milieubeleidsovereenkomst of in een individueel afvalpreventie- en afvalbeheerplan als de kwaliteit van de cijfergegevens op een andere manier gegarandeerd kan worden.
```

### flemish-vlarema-2012 p-e55e1b1b09a8420a0375fb03 (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
3.2.1.3, § 2
De producenten, eindverkopers, tussenhandelaars en beheersorganismen verstrekken aan de OVAM alle informatie die de OVAM nuttig acht voor de evaluatie van de doelstellingen en voor de controle van de uitgebreide producentenverantwoordelijkheid, vermeld in hoofdstuk 3 en 5 en in artikel 21 van het Materialendecreet. Als de partijen dat nodig achten, wordt een systeem uitgewerkt dat confidentialiteit garandeert.
3.2.2.1
Een milieubeleidsovereenkomst kan onder de volgende voorwaarden gesloten worden :
1° de milieubeleidsovereenkomst, vermeld in het decreet van 15 juni 1994 betreffende de milieubeleidsovereenkomsten, wordt gesloten door de overkoepelende representatieve organisaties van ondernemingen waarvan de producent, de eindverkoper en de tussenhandelaar lid zijn. Elke betrokken overkoepelende representatieve organisatie van ondernemingen tekent daarbij voor de engagementen die voortvloeien uit de wettelijke verplichtingen van haar leden;
2° er wordt een beheersorganisme opgericht dat de taken uitoefent in naam van de representatieve organisaties. Van de verplichting tot de oprichting van een beheersorganisme kan alleen afgeweken worden als de overkoepelende representatieve organisaties van alle actoren,vermeld in punt 1°, aantonen dat ze via een ander gezamenlijk orgaan dezelfde resultaten kunnen behalen. Dat orgaan moet voldoen aan dezelfde verplichtingen als een beheersorganisme;
3° het beheersorganisme legt uiterlijk zes maanden na de publicatie van de milieubeleidsovereenkomst een beheerplan voor de looptijd van de milieubeleidsovereenkomst ter goedkeuring voor aan de OVAM, waarin het aangeeft hoe het de bepalingen van de overeenkomst zal uitvoeren. Het beheerplan bevat minimaal de uitvoeringsvoorwaarden van de bepalingen in de milieubeleidsovereenkomst overeenkomstig artikel 3.2.1.2, § 2. Het beheersorganisme legt jaarlijks voor 1 oktober een actualisatie voor het volgende kalenderjaar ter goedkeuring voor;
4° het beheersorganisme legt uiterlijk zes maanden na de publicatie van de milieubeleidsovereenkomst een financieel plan, inclusief de berekening van eventuele bijdragen voor de looptijd van de milieubeleidsovereenkomst, voor advies voor aan de OVAM. Het beheersorganisme legt jaarlijks voor 1 oktober een actualisatie voor het volgende kalenderjaar ter advies voor;
5° als het beheersorganisme de inzameling en verwerking organiseert moet het de lastenboeken voor inzameling en verwerking door de OVAM laten goedkeuren. Elke wijziging in de lastenboeken moet vooraf goedgekeurd worden;
6° de OVAM zal namens het gewest de rol van waarnemer vervullen in de raad van bestuur en de algemene vergadering van het beheersorganisme. De OVAM ontvangt de uitnodigingen daarvoor en verslagen daarvan op tijd; 7° het beheersorganisme mag de toetreding van geen enkele onderneming weigeren waarop de aanvaardingsplicht, vermeld in de milieubeleidsovereenkomst, van toepassing zou kunnen zijn. Het beheersorganisme kan van die verplichting afwijken als er ernstige redenen zijn en na de goedkeuring van de OVAM; 8° op verzoek van de OVAM organiseert het beheersorganisme overleg met de representatieve organisaties van alle actoren die bij de uitvoering van de aanvaardingsplicht betrokken zijn. In het eerste lid, 3°, 4° en 5°, wordt een onderscheid gemaakt tussen huishoudelijke, met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen en bedrijfsafvalstoffen. Daarvan kan worden afgeweken met toestemming van de OVAM.
3.2.2.2, § 1
Alle documenten die in het kader van de uitvoering van een milieubeleidsovereenkomst moeten worden opgesteld en die van strategisch belang zijn, worden ter goedkeuring voorgelegd aan de OVAM. Dat zijn ten minste het beheersplan, de lastenboeken en het communicatieplan. De OVAM heeft één maand de tijd om die documenten al dan niet goed te keuren. Als de OVAM geen beslissing neemt binnen die periode, worden de documenten geacht goedgekeurd te zijn. Als de OVAM om aanvullende informatie verzoekt, kan de termijn maximaal met één maand worden verlengd. Die termijn gaat in vanaf de datum van de ontvangst van alle opgevraagde informatie. Als de OVAM de documenten afkeurt, moet een aangepast voorstel opnieuw voorgelegd worden voor goedkeuring. Een voorstel kan niet worden uitgevoerd zonder de goedkeuring van de OVAM.
3.2.2.2, § 2, eerste zin
In afwijking van paragraaf 1 worden het financieel plan en de toetredingsovereenkomst voor advies voorgelegd.
3.2.3.4.
De houder van de goedkeuring, vermeld in artikel 3.2.3.2, 3°, is verplicht om, wijzigingen van de volgende gegevens in zijn dossier onmiddellijk mee te delen aan de OVAM met een aangetekende brief :
1° naam, rechtsvorm, zetel en nummer van het handelsregister of een overeenstemmend registratie- en btw-nummer;
2° zijn woonplaats, adres of fax- en telefoonnummer en, in voorkomend geval, adres, fax- en telefoonnummer van de maatschappelijke zetels, de administratieve zetels en de exploitatiezetels of van de standplaats binnen het Vlaamse Gewest;
3° het voorwerp van het goedgekeurde individuele afvalpreventie- en afvalbeheerplan;
4° de verbintenissen in het goedgekeurde individuele afvalpreventie- en afvalbeheerplan.
```

### flemish-vlarema-2012 p-6787c9fcd6ace813eaa70971 (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
3.4.10.1.
Voor landbouwfolies wordt de uitgebreide producentenverantwoordelijkheid ingevuld door middel van een collectief plan als vermeld in afdeling 3.3, dat de betrokken producenten en gebruikers moeten opstellen tegen 1 januari 2013.
3.4.10.3.
Het collectieve plan moet minstens de volgende elementen bevatten :
1° de vermelding van de vertegenwoordigers van de producenten en van de gebruikers;
2° een analyse van de productketen :
a) een beschrijving van de soorten en hoeveelheden landbouwfolies die op de markt worden gebracht en die vrijkomen als afvalstof;
b) een beschrijving van de producenten en gebruikers van landbouwfolies;
c) een beschrijving van de huidige situatie op het vlak van inzameling en verwerking;
d) een opsomming van de ontbrekende informatie in de analyse;
3° de concrete engagementen, enerzijds van de producenten en invoerders, anderzijds van de vertegenwoordigers van de land- en tuinbouwers, op het vlak van :
a) de vervollediging van de analyse;
b) hun bijdragen aan de doelstellingen.
3.4.11.1, eerste lid
Voor verpakte verbruiksgoederen die door de minister worden aangeduid als goederen die vaak terug te vinden zijn in het zwerfvuil, wordt de uitgebreide producentenverantwoordelijkheid ingevuld door de verplichting voor de betrokken producenten om te beschikken over een collectief plan als vermeld in afdeling 3.3, dat de betrokken producenten moeten opstellen tegen 1 januari 2013.
3.4.12.1, eerste lid
Voor de gebruikte injectienaalden, vermeld in artikel 5.2.2.1, 11°, wordt de uitgebreide producentenverantwoordelijkheid ingevuld door middel van een collectief plan als vermeld in afdeling 3.3, dat de betrokken producenten moeten opstellen tegen 1 januari 2013.
3.4.13.1, eerste lid
Voor gebruikte wegwerpluiers wordt de uitgebreide producentenverantwoordelijkheid ingevuld door middel van een collectief plan als vermeld in afdeling 3.3, dat de betrokken producenten moeten opstellen tegen 1 januari 2013.
5.2.3.1, § 6
```

### flemish-vlarema-2012 p-56d4f60618900aa840de1e5d (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
De lijst van medische afvalstoffen, vermeld in paragraaf 3, aangevuld met alle aanvullende risicohoudende en niet-risicohoudende medische afvalstoffen, vermeld in paragraaf 4 en 5, moet binnen elke instelling voor geneeskunde en elke geneeskundige praktijk ter beschikking worden gesteld van de toezichthouder en van elke persoon die betrokken is bij de productie en de behandeling van medische afvalstoffen.
5.2.4.3, § 6, eerste zin
Het erkende centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen verleent alle informatie die in het kader van de aanvaardingsplicht, vermeld in onderafdeling 3.4.2, moet worden bijgehouden of verstrekt, aan de voertuigproducenten of aan degenen die door hen zijn aangesteld.
5.2.4.3, § 6, laatste zin
Het chassisnummer van een afgedankt voertuig dat het erkende centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen verlaat, wordt voorafgaandelijk meegedeeld aan het beheersorganisme.
5.2.4.3, § 7
Op elk moment moet op verzoek van de toezichthouder een geactualiseerde lijst kunnen worden voorgelegd van de afgedankte voertuigen, alsook van de afvalstoffen en materialen die aanvaard werden of van de hand gedaan werden, en die aanwezig zijn op de inrichting.
5.2.4.3, § 8
Het erkende centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen verleent op uitdrukkelijk verzoek van de OVAM de volgende gegevens in verband met de materialenstroom, waarbij het gewicht wordt uitgedrukt in kilogram :
1° een overzicht van de aangevoerde afgedankte voertuigen met vermelding van het aantal, het totaalgewicht per categorie M1 of N1, en lijsten van de chassisnummers;
2° een overzicht van de afgevoerde afgedankte voertuigen, met vermelding van het aantal, het totaalgewicht per categorie M1 of N1, en de lijsten van de chassisnummers;
3° een overzicht van de afgevoerde materialen volgens hun gewicht en totaal per bestemming.
5.2.4.7, § 2, eerste lid, 1°
Onverwijld wijzigingen van de gegevens, vermeld in artikel 5.2.4.5, aan de OVAM te melden;
5.2.8.3.
Bedrijven die pcb's verwerken, delen de hoeveelheid, de oorsprong en de aard van de aan hen geleverde pcb's, mee aan de OVAM. Ze houden die gegevens ook ter inzage van de lokale overheid en de bevolking.
5.2.8.4, § 1, 1° tot en met 3°
De houder van apparaten die pcb's bevatten, moet :
1° als dat nog niet eerder gebeurd is met toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, of van het besluit van de Vlaamse Regering van 17 maart 2000 houdende vaststelling van het verwijderingsplan voor pcb-houdende apparaten en de daarin aanwezige pcb's, zo snel mogelijk ten minste de volgende gegevens bezorgen aan de OVAM :
a) zijn naam en adres;
```

### flemish-vlarema-2012 p-75176f4ffdc500ea78d222c6 (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
b) plaats en omschrijving van de apparaten die pcb's bevatten en die hij in zijn bezit heeft, alsook de hoeveelheden pcb's in die apparaten;
c) de hoeveelheden pcb's die hij in zijn bezit heeft;
d) de hoeveelheden gebruikte pcb's die hij in zijn bezit heeft;
e) data en soorten behandeling of vervanging die worden uitgevoerd of overwogen.
Als die kennisgeving eerder is gedaan met toepassing van het besluit van 9 juli 1986 of van 17 maart 2000, worden daarbij de eventuele wijzigingen vermeld ten aanzien van de vroegere kennisgeving;
2° de OVAM op de hoogte brengen van elke wijziging in de situatie, vermeld in 1° ; 3° ervoor zorgen dat elk apparaat dat meer dan 1 liter pcb's bevat, wordt voorzien van een etiket. Een soortgelijk etiket moet ook worden aangebracht op de deuren van lokalen waar dat apparaat zich bevindt. Voor sterkstroomcondensatoren geldt de drempel van 1 liter voor het totaal van de afzonderlijke onderdelen van een gecombineerd toestel. Apparaten waarvan redelijkerwijze mag worden aangenomen dat de vloeistoffen daarin tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, mogen worden voorzien van een etiket met de vermelding "verontreinigd met pcb's < 0,05 %".
5.2.8.4. § 2
Elke wijziging van de informatie, verstrekt overeenkomstig paragraaf 1, 1° en 2°, moet binnen drie maanden schriftelijk aan de OVAM worden meegedeeld.
5.2.10.3, § 1, eerste zin
De beheerder van een haven stelt een passend plan op voor de ontvangst en verwerking van scheepsafval.
5.2.10.3, § 5
De beheerders van de zeehavens, van de waterwegen en van de vissershavens moeten door een onafhankelijke bedrijfsrevisor een audit laten uitvoeren, waarbij wordt toegezien op de correcte uitvoering van het kostendekkingssysteem, zoals uitgewerkt in het plan voor de ontvangst en verwerking van scheepsafval. De resultaten van de audit moeten bezorgd worden aan de OVAM :
1° voor de beheerders van de zeehavens jaarlijks, uiterlijk op 1 maart van het volgende jaar;
2° voor de beheerders van de waterwegen en van de vissershavens, voor de periode van de drie voorafgaande boekjaren, samen met het nieuwe ontwerp van plan voor de ontvangst en verwerking van scheepsafval. De beheerders van de jachthavens die zeegaande vaartuigen ontvangen, moeten een overzicht geven van de inkomsten en uitgaven die betrekking hebben op het kostendekkingssysteem, zoals uitgewerkt in het plan voor ontvangst en verwerking van scheepsafval. Het overzicht moet bezorgd worden aan de OVAM samen met het nieuwe ontwerp van plan voor de ontvangst en verwerking van scheepsafval en loopt over de drie voorafgaande boekjaren.
5.2.10.4, § 3, eerste zin
In geval van significante veranderingen in de werking van de haven, moet de beheerder van de haven dat onmiddellijk melden aan de OVAM met een aangetekende brief.
5.2.10.5.
De beheerder van de haven zorgt ervoor dat aan elke havengebruiker de volgende informatie wordt verstrekt :
1° een korte verwijzing naar het fundamentele belang van een behoorlijke afgifte van scheepsafval en ladingresiduen;
2° de locatie van de vaste havenontvangstvoorzieningen, met tekening/kaart;
```

### flemish-vlarema-2012 p-a9f41fd17cc5d2d1da611408 (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
3° een lijst van gewoonlijk verwerkte soorten scheepsafval en ladingresiduen;
4° een lijst van contactadressen, exploitanten en geboden diensten;
5° een beschrijving van de aanmeldingsprocedure;
6° een beschrijving van de afgifteprocedures;
7° een beschrijving van het tariefsysteem;
8° een beschrijving van de procedures voor het melden van vermeende tekortkomingen van havenontvangstvoorzieningen;
9° een beschrijving van de procedure voor het aanvragen van een vrijstelling van de afgifteplicht, de aanmelding en de financiële bijdrage.
5.2.10.6, § 4
De aanmeldingsformulieren die de aangewezen instanties in het kader van deze procedure ontvangen, moeten gedurende een termijn van drie jaar bijgehouden worden.
5.2.11.4, § 1, eerste zin
De havenbeheerders die binnenschepen ontvangen en de waterwegbeheerders stellen een passend plan op voor de ontvangst en verwerking van scheepsafval, restlading, overslagresten, ladingsrestanten en waswater.
5.2.11.5, derde lid, eerste zin
Bij significante veranderingen in de werking van het netwerk van ontvangstinrichtingen moeten de havenbeheerders die binnenschepen ontvangen, en de waterwegbeheerders dat onmiddellijk meedelen aan de OVAM met een aangetekende brief.
5.2.11.6.
De havenbeheerders die binnenschepen ontvangen, en de waterwegbeheerders zorgen ervoor dat voor de binnenschepen de volgende informatie beschikbaar is :
1° een korte verwijzing naar het fundamentele belang van een behoorlijke afgifte van scheepsafval;
2° de locatie van de vaste ontvangstvoorzieningen, met een tekening of kaart;
3° een lijst van de afvalstromen die worden aanvaard;
4° een lijst van contactadressen, exploitanten en geboden diensten;
5° een beschrijving van de afgifteprocedures en van het tariefsysteem;
```

### flemish-vlarema-2012 p-aa31101884c11e8409b33408 (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
26° geneeskundige of diergeneeskundige behandeling : elke behandeling, met of zonder instrumenten, die erop gericht is de lichamelijke en de geestelijke gezondheid van de mens of van het dier te bevorderen of te controleren. Medisch onderzoek in laboratoria en alle behandelingen in mortuaria, in onderzoeksinrichtingen, in bloedtransfusiecentra en in instellingen voor forensische geneeskunde worden ook als een geneeskundige of diergeneeskundige behandeling beschouwd;
27° geneeskundige praktijk : elke praktijk of groepspraktijk van een arts, tandarts, dierenarts of van een andere zelfstandige beoefenaar van een geneeskundig beroep, waar geneeskundige of diergeneeskundige behandelingen worden verstrekt of die de basis vormt voor de niet-georganiseerde thuisverzorging, alsook alle organisaties voor thuisverzorging, alle dierenklinieken en alle instellingen voor verzorging, vermeld in 43°, en alle andere psychiatrische ziekenhuizen dan de psychiatrische ziekenhuizen, vermeld in 42° ;
28° gerecycleerde brokken : brokken die afkomstig zijn van afgebroken, al dan niet gewapende betonmassieven, of van herwonnen steen of herwonnen bewerkte breuksteen, of van afgebroken baksteenmassieven;
29° gerecycleerde granulaten : granulaten die ontstaan door mechanische behandeling van anorganisch materiaal dat afkomstig is van bouwkundige constructies, zoals betongranulaat, asfaltgranulaat, menggranulaat,
metselwerkgranulaat, gerecycleerde brokken, brekerzand van asfalt, brekerzeefzand, sorteerzeefgranulaat en sorteerzeefzand en die gecertificeerd zijn volgens het eenheidsreglement gerecycleerde granulaten;
30° gft-afval: het keuken- en tuinafval dat afkomstig is van het gescheiden ingezamelde organische deel van het huishoudelijk afval. Het omvat composteerbaar keukenafval en etensresten en het gedeelte van het tuinafval dat bestaat uit niet-houtig, fijn materiaal;
31° gratis publicaties : elk drukwerk dat gratis verspreid wordt en dat geen reclamedrukwerk of gratis regionale pers is;
32° gratis regionale pers : alle drukwerk met vast verschijningsritme dat gratis verspreid wordt, met uitsluiting van het drukwerk dat uitgaat van een adverteerder of een daartoe opgerichte groep van adverteerders, waarin op jaarbasis minimaal 30 % van de gedrukte oppervlakte besteed wordt aan artikelen met algemene informatie;
33° groenafval : het composteerbaar organisch afval dat onder meer vrijkomt in tuinen, plantsoenen, parken, oevers van waterlopen en wegbermen en natuurgebieden;
34° grofvuil : afvalstoffen die ontstaan door de normale werking van een particuliere huishouding, en de vergelijkbare afvalstoffen die door hun omvang, hun aard of hun gewicht niet in de recipiënt voor huisvuilophaling kunnen worden geborgen en die huis aan huis worden ingezameld, alsook de restfractie die overblijft voor verbranden of storten na aanbieding in het recyclagepark;
35° grondstoffen : bijproducten of materialen die het einde van de afvalfase hebben bereikt, overeenkomstig artikel 36, 37 of 39 van het Materialendecreet;
36° grondstoffenproducent : elke natuurlijke persoon of rechtspersoon waarvan de activiteit bijproducten of materialen die het einde van de afvalfase hebben bereikt, voortbrengt, overeenkomstig artikel 36, 37 of 39 van het Materialendecreet;
37° grondstoffengebruiker : elke natuurlijke of rechtspersoon die bijproducten of materialen die het einde van de afvalfase hebben bereikt, overeenkomstig artikel 36, 37 of 39 van het materialendecreet, inzet in zijn procesvoering;
38° ...;
39° ...;
40° houder van pcb-houdende apparaten : de natuurlijke persoon of rechtspersoon die pcb's of een pcb-houdend apparaat in zijn bezit heeft;
40° /1 huishoudelijk restafval: de fractie van huishoudelijke afvalstoffen die niet selectief wordt aangeboden of ingezameld, inclusief niet-selectief ingezameld afval van straatvuilnisbakjes in beheer van de gemeenten of intergemeentelijke samenwerkingsverbanden, alsook het straat- en veegvuil en het afval van het opruimen van sluikstorten;
40° /2 in hoofdzaak residentiële gebouwen: gebouw of gebouwen waarvan de woonfunctie ten minste zesenzestig procent omvat van het totale betrokken bouwvolume; het betrokken bouwvolume is de som van de bouwvolumes van alle gebouwen opgenomen in dezelfde omgevingsvergunning;
41° ingedeelde inrichting : een inrichting waar een activiteit wordt uitgeoefend die is opgenomen in de indelingslijst, vermeld in 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
42° instelling voor geneeskunde : alle openbare en private ziekenhuizen, met uitzondering van de psychiatrische ziekenhuizen, alle poliklinieken, alle vaste of mobiele instellingen en eenheden of inrichtingen die geneeskundige behandelingen verstrekken aan ambulante of bedlegerige patiënten, alle psychiatrische ziekenhuizen op de campus van een ziekenhuis die behoren tot dezelfde inrichtende macht, alle rust- en verzorgingstehuizen op de campus van een ziekenhuis en die behoren tot dezelfde inrichtende macht en niet onder de erkenning van een rusthuis vallen, alle psychiatrische verzorgingstehuizen die gelegen zijn op de campus van een ziekenhuis en behoren tot dezelfde inrichtende macht, alle laboratoria en onderzoeksinrichtingen die, intern of extern aan een instelling verbonden, voor die instellingen en voor geneeskundige praktijken onderzoeken verrichten, alle laboratoria van de farmaceutische nijverheid, alle mobiele of vaste bloedtransfusiecentra, alle mortuaria waar lijkverzorging wordt uitgevoerd, en alle instellingen voor forensische geneeskunde;
```

### flemish-vlarema-2012 p-36a3d93033e508f43fe5eac7 (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
43° instelling voor verzorging : alle andere rust- en verzorgingstehuizen dan de rust- en verzorgingstehuizen, vermeld in 42°, alle rusthuizen, al dan niet met rvt-woongelegenheid, alle dagverzorgingscentra en alle andere psychiatrische verzorgingstehuizen dan de psychiatrische verzorgingstehuizen, vermeld in 42° ;
44° inzamelaar : de natuurlijke persoon of rechtspersoon die overgaat tot de inzameling van afvalstoffen;
44° /1 keukenafval en etensresten: alle voedselresten, met inbegrip van afgewerkte bak- en braadolie afkomstig van restaurants, cateringfaciliteiten en keukens, met inbegrip van centrale keukens en keukens van huishoudens;
45° kga : klein gevaarlijk afval van huishoudelijke oorsprong en van vergelijkbare bedrijfsmatige oorsprong als vermeld in punt 54°;
46° kringloopcentrum : een door de OVAM erkende rechtspersoon die over een inzamelingsdienst, sortering en verkoopsruimte beschikt en die in een binnen zijn erkenning afgebakend verzorgingsgebied potentieel herbruikbare goederen inzamelt, opslaat, sorteert, herstelt en verkoopt met producthergebruik als doel;
47° kunststof: een polymeer in de zin van artikel 3, lid 5, van Verordening (EG) nr. 1907/2006 van 18 december 2006 van het Europees Parlement en de Raad inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie, waaraan additieven of andere stoffen kunnen zijn toegevoegd en dat als een structureel hoofdbestanddeel van eindproducten kan worden gebruikt;
48° landbouwfolie : kunststoffolie die wordt gebruikt in het kader van een landbouw, tuinbouw- of veeteeltactiviteit, met uitzondering van verpakkingen als vermeld in het samenwerkingsakkoord van 4 november 2008 betreffende de preventie en het beheer van verpakkingsafval;
49° ...;
50° Materialendecreet : het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
50° /1 matrassen: producten die bestemd zijn om op te slapen en te rusten, die geschikt zijn voor het gebruik door de mens voor een lange periode, die bestaan uit een sterke hoes, gevuld met kernmaterialen, en die kunnen worden geplaatst op een bestaande ondersteunende bedstructuur, inclusief toppers. Een topper is een dunne matras die bovenop de normale matras wordt gelegd;
51° medisch afval : een bijzondere afvalstof die bestaat uit alle afvalstoffen, ongeacht de aard, het voorkomen of de samenstelling, die afkomstig zijn van geneeskundige of diergeneeskundige behandelingen;
52° menggranulaat : granulaat dat afkomstig is van het breken van metselwerk en beton, zodat het mengsel een minimaal gehalte aan beton bevat;
53° meststof of bodemverbeterend middel : elke stof waaraan een specifieke werking ter bevordering van de plantaardige productie wordt toegeschreven als vermeld in de federale wetgeving betreffende de handel in meststoffen en bodemverbeterende middelen en teeltsubstraten;
54° met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen : bedrijfsafvalstoffen van vergelijkbare aard, samenstelling en hoeveelheid als huishoudelijke afvalstoffen, die ontstaan ten gevolge van activiteiten die van dezelfde aard zijn als activiteiten van de normale werking van een particuliere huishouding;
55° metselwerkgranulaat : granulaat dat afkomstig is van het breken van metselwerk;
56° milieutechnische eenheid : de milieutechnische eenheid, vermeld in artikel 1.1.2 van titel II van het VLAREM;
57° decreet betreffende de omgevingsvergunning : het decreet van 25 april 2014 betreffende de omgevingsvergunning;
58° minister : de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid;
59° niet-vormgegeven bouwstof : bouwstof die niet aan alle criteria van een vormgegeven bouwstof voldoet;
60° olie : alle soorten smeerolie of industriële olie, op minerale, synthetische, plantaardige of dierlijke basis, in het bijzonder olie voor verbrandingsmotoren, transmissiesystemen, alsook olie voor machines, turbines, warmteoverdracht en hydraulische systemen met uitzondering van pcb-oliën;
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-34fc72a794ef32b0eb20e226 (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
19° verordening (EU) nr. 1179/2012 van de Commissie van 10 december 2012 tot vaststelling van criteria die bepalen wanneer kringloopglas overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad niet langer als afval wordt aangemerkt;
20° verordening (EU) nr. 715/2013 van de Commissie van 25 juli 2013 tot vaststelling van criteria die bepalen wanneer koperschroot overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad niet langer als afval wordt aangemerkt;
21° verordening (EU) nr. 1257/2013 van het Europees Parlement en de Raad van 20 november 2013 inzake scheepsrecycling, en tot wijziging van Verordening (EG) nr. 1013/2006 en van Richtlijn 2009/16/EG;
22° verordening (EU) nr. 511/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende voor gebruikers bestemde nalevingsmaatregelen uit het Protocol van Nagoya inzake toegang tot genetische rijkdommen en de eerlijke en billijke verdeling van voordelen voortvloeiende uit hun gebruik in de Unie;
23° verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006;
24° verordening (EU) nr. 1143/2014 van het Europees Parlement en de Raad van 22 oktober 2014 betreffende de preventie en beheersing van de introductie en verspreiding van invasieve uitheemse soorten;
25° verordening (EU) nr. 1357/2014 van de Commissie van 18 december 2014 ter vervanging van bijlage III bij Richtlijn 2008/98/EG van het Europees Parlement en de Raad betreffende afvalstoffen en tot intrekking van een aantal richtlijnen;
26° verordening (EU) 2017/852 van het Europees Parlement en de Raad van 17 mei 2017 betreffende kwik, en tot intrekking van Verordening (EG) nr. 1102/2008;
27° uitvoeringsverordening (EU) 2018/2066 van de Commissie van 19 december 2018 inzake de monitoring en rapportage van de emissies van broeikasgassen overeenkomstig Richtlijn 2003/87/EG van het Europees Parlement en de Raad en tot wijziging van Verordening (EU) nr. 601/2012 van de Commissie;
28° verordening (EU) 2019/1021 van het Europees Parlement en de Raad van 20 juni 2019 betreffende persistente organische verontreinigende stoffen;
29° gedelegeerde verordening (EU) 2019/1666 van de Commissie van 24 juni 2019 tot aanvulling van Verordening (EU) 2017/625 van het Europees Parlement en de Raad wat betreft de voorwaarden voor de monitoring van het vervoer en de aankomst van zendingen van bepaalde goederen van de grenscontrolepost van aankomst tot de inrichting op de plaats van bestemming in de Unie;
30° verordening (EU) 2024/573 van het Europees Parlement en de Raad van 7 februari 2024 betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014;
31° verordening (EU) 2024/590 van het Europees Parlement en de Raad van 7 februari 2024 betreffende stoffen die de ozonlaag afbreken, en tot intrekking van Verordening (EG) nr. 1005/2009;
32° verordening (EU) 2024/1157 van het Europees Parlement en de Raad van 11 april 2024 betreffende de overbrenging van afvalstoffen, tot wijziging van de Verordeningen (EU) nr. 1257/2013 en (EU) 2020/1056 en tot intrekking van Verordening (EG) nr. 1013/2006;
33° verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG;
34° verordening (EU) 2024/1781 van het Europees Parlement en de Raad van 13 juni 2024 betreffende de totstandbrenging van een kader voor het vaststellen van vereisten inzake ecologisch ontwerp voor duurzame producten, tot wijziging van Richtlijn (EU) 2020/1828 en Verordening (EU) 2023/1542, en tot intrekking van Richtlijn 2009/125/EG.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7f3ee4ef34cf42ca67fcc971 (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1; excerpt; retrieve the complete passage with source.passages)

```text
ART 24. (vanaf 2026-07-23)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
3.2.1.1, § 6 | Het gedeelte van de kostprijs van een product dat wordt doorgerekend om de kosten te dekken die verbonden zijn aan de uitvoering van de aanvaardingsplicht, moet zichtbaar worden vermeld op de factuur, tenzij het anders is bepaald in dit besluit, in de aanvaardingsplichtconvenant of in het individuele aanvaardingsplichtplan.
3.2.1.1, § 7 | De eindverkoper van producten waarvoor de aanvaardingsplicht geldt, moet op een duidelijk zichtbare plaats in elk van zijn verkooppunten een bericht aanbrengen waarop is aangegeven op welke wijze hij voldoet aan de bepalingen van dit besluit en op welke wijze de koper het product kan laten herstellen of zich kan ontdoen van zijn afgedankte product. Ook bij verkoop buiten een verkoopsruimte moet de consument daarover geïnformeerd worden.
3.2.1.2, § 1 | De wijze waarop aan de aanvaardingsplicht wordt voldaan, wordt vastgelegd in een van de volgende documenten: 1° een individueel aanvaardingsplichtplan als vermeld in paragraaf 2 en onderafdeling 3.2.3; 2° een aanvaardingsplichtconvenant als vermeld in paragraaf 2 en artikel 3.2.2.1/1.
3.2.1.2, § 1/1 | De producent waarvoor de aanvaardingsplicht geldt, kan aan de aanvaardingsplicht voldoen door: 1° te beschikken over een door de OVAM goedgekeurd individueel aanvaardingsplichtplan; 2° rechtstreeks of onrechtstreeks, via hun organisatie, door een toetredingsovereenkomst, aangesloten te zijn bij een beheersorganisme als vermeld in artikel 3.2.2.1, o
[... 8766 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4cb2de3a3e14936a67e2471e (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1; excerpt; retrieve the complete passage with source.passages)

```text
3.2.2.1/1, § 3 | Een aanvaardingsplichtconvenant is verbindend voor de partijen. Naargelang van wat bepaald is in de aanvaardingsplichtconvenant, is ze ook verbindend voor al de leden van de organisaties van ondernemingen die conform paragraaf 1, tweede lid, een mandaat hebben gegeven, tenzij een producent via een individueel aanvaardingsplichtplan of een andere aanvaardingsplichtconvenant aan zijn aanvaardingsplicht voldoet.
3.2.2.2, § 1, eerste lid | Alle documenten die in het kader van de uitvoering van een aanvaardingsplichtconvenant moeten worden opgesteld en die van strategisch belang zijn, worden ter goedkeuring voorgelegd aan de OVAM. Dat zijn ten minste het beheersplan, de lastenboeken en het communicatieplan.
3.2.2.2, § 2, eerste lid | In afwijking van paragraaf 1 worden het financieel plan en de toetredingsovereenkomst voor advies voorgelegd.
3.2.3.4 | De houder van de goedkeuring, vermeld in artikel 3.2.3.2, 3°, is verplicht om, wijzigingen van de volgende gegevens in zijn dossier onmiddellijk mee te delen aan de OVAM met een beveiligde zending: 1° naam, rechtsvorm, zetel en nummer van het handelsregister of een overeenstemmend registratie- en ondernemingsnummer; 2° zijn woonplaats, adres of fax- en telefoonnummer en, in voorkomend geval, adres, fax- en telefoonnummer van de maatschappelijke zetels, de administratieve zetels en de exploitatiezetels of van de standplaats binnen het Vlaamse Gewest; 3° het voorwerp van het goedgekeurde individuele aanvaardingsplichtplan; 4° de verbintenissen in het goedgekeurde individuele aanvaardingsplichtplan.
3.3.1, eerste lid, tweede zin | Elke individuele producent die gevat wordt door deze uitgebreide producentenverantwoordelijkheid moet toetreden tot een collectief plan.
3.3.2, eerste en tweede zin | Ter uitvoering van het collectieve plan stellen de producenten jaarlijks een actieplan op. Het actieplan wordt jaarlijks ingediend voor 1 oktober van het jaar voorafgaand aan het jaar waarop het actieplan betrekking heeft.
3.3.3, eerste lid | Het collectieve plan en het jaarlijks actieplan moeten ter goedkeuring worden voorgelegd aan de OVAM.
3.3.5 | Jaarlijks wordt voor 1 april gerapporteerd over de uitvoering van het collectieve plan gedurende het voorgaande kalenderjaar.
3.4.1.2, eerste lid | De sector van de uitgevers van gratis regionale pers: 1° stelt gratis stickers ter beschikking van de mensen die dat willen ter beperking van de verspreiding van ongewenst reclamedrukwerk en gratis regionale pers; 2° rapporteert aan de OVAM over het aantal verdeelde stickers en het gebruik van de stickers.
3.4.2.5, eerste lid | De voertuigproducenten verschaffen aan de erkende centra voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen binnen zes maanden nadat een nieuw voertuigtype in de handel is gebracht, alle demontage-informatie. In die informatie worden de verschillende voertuigonderdelen en -materialen en de plaats van alle gevaarlijke stoffen in de voertuigen aangegeven.
3.4.2.5, tweede lid | De producenten van voertuigonderdelen verschaffen op verzoek van de erkende centra voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen, rekening houdend met de vertrouwelijkheid van commerciële en industriële gegevens, ook demontage-informatie, informatie over de opslag en informatie over het testen van onderdelen die opnieuw kunnen worden gebruikt.
3.4.3.4, eerste lid | De eindverkoper van banden of de organisatie die hiervoor is aangeduid, bezorgt de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalbanden uitgedrukt in kilogram en soorten, die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.3.4, tweede lid | De tussenhandelaar in banden of de organisatie die hiervoor is aangeduid, bezorgt de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalbanden, inclusief die welke in aanmerking komen voor hergebruik, uitgedrukt in kilogram en soorten die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.3.4, derde lid | De producent van banden of de organisatie die hiervoor is aangeduid, stelt voor 1 juli van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM : 1° de totale hoeveelheid banden, uitgedrukt in kilogram, soorten en aantallen, die in het Vlaamse Gewest in omloop werd gebracht; 2° de totale hoeveelheid afvalbanden, inclusief die welke in aanmerking komen voor hergebruik, uitgedrukt in kilogram en soorten, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld; 3° de inrichtingen waar en de wijze waarop de ingezamelde afvalbanden werden verwerkt; 4° de totale hoeveelheid afvalbanden, uitgedrukt in kilogram, die: a) werd uitgesorteerd voor hergebruik; b) een nieuw loopvlak kreeg; c) werd gebruikt voor materiaalrecyclage; d) energetisch werd gevaloriseerd; 5° de totale hoeveelheden rubber, staal en textiel afkomstig van de recyclage van afvalbanden die gebruikt zijn, opgedeeld per toepassing.
3.4.4.7, derde lid | De doelstellingen, vermeld in het eerste en het tweede lid, gelden voor elk van de categorieën, vermeld in artikel 3.4.4.2, en worden jaarlijks gerapporteerd aan de OVAM voor 1 juli overeenkomstig artikel 3.4.4.12 en 5.2.5.4.
3.4.4.9 | De producenten van EEA zorgen ervoor, in het bijzonder met voorlichtingscampagnes, dat de eindgebruikers volledig worden geïnformeerd over: 1° de verplichting om EEA selectief aan te bieden; 2° de voor hen beschikbare inzamelings- en recyclagesystemen; 3° hun rol bij de bevordering van hergebruik, recyclage en andere nuttige toepassing van afgedankte EEA; 4° de mogelijke gevolgen voor het milieu en de volksgezondheid van de aanwezigheid van gevaarlijke bestanddelen in EEA; 5° de betekenis van het symbool van de doorgestreepte vuilnisbak op wieltjes.
3.4.4.10 | De producenten van EEA, of de organisatie die ze
[... 4420 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-a2544eca13cd09b72fab724f (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1; excerpt; retrieve the complete passage with source.passages)

```text
[... 12293 characters before]
de producent van EEA, en het aandeel daarvan dat: 1) werd aangeboden aan een inzamelaar, afvalstoffenhandelaar of -makelaar; 2) werd aangeboden aan een hergebruikcentrum voor EEA met het oog op de voorbereiding voor hergebruik; 3) werd aangeboden aan een vergunde verwerker; b) buiten de aanvaardingsplicht om werd ingezameld, en het aandeel daarvan dat: 1) werd aangeboden aan een inzamelaar, afvalstoffenhandelaar of -makelaar; 2) werd aangeboden aan een hergebruikcentrum voor EEA met het oog op de voorbereiding voor hergebruik; 3) werd aangeboden aan een vergunde verwerker; 5° de hoeveelheden afvalstoffen die voortkomen uit de verwerking van afgedankte EEA, uitgedrukt in kilogram en opgesplitst per materiaal als vermeld in artikel 3.4.4.7, en per categorie als vermeld in artikel 3.4.4.2, die: a) voor het hergebruikcentrum: werden voorbereid voor hergebruik; b) voor de verwerker en de kennisgever of opdrachtgever, vermeld in verordening (EG) 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen: 1) werden voorbereid voor hergebruik; 2) werden gerecycleerd; 3) op een andere wijze nuttig werden toegepast; 4) werden verwijderd in installaties voor de verbranding van afvalstoffen; 5) werden verwijderd door storten.
5.2.8.3. | Bedrijven die pcb's verwerken, delen de hoeveelheid, de oorsprong en de aard van de aan hen geleverde pcb's, mee aan de OVAM. Ze houden die gegevens ook ter inzage van de lokale overheid en de bevolking.
5.2.8.4, § 1, 1° tot en met 3° | De houder van apparaten die pcb's bevatten, moet: 1° als dat nog niet eerder gebeurd is met toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, of van het besluit van de Vlaamse Regering van 17 maart 2000 houdende vaststelling van het verwijderingsplan voor pcb-houdende apparaten en de daarin aanwezige pcb's, zo snel mogelijk ten minste de volgende gegevens bezorgen aan de OVAM: a) zijn naam en adres; b) plaats en omschrijving van de apparaten die pcb's bevatten en die hij in zijn bezit heeft, alsook de hoeveelheden pcb's in die apparaten; c) de hoeveelheden pcb's die hij in zijn bezit heeft; d) de hoeveelheden gebruikte pcb's die hij in zijn bezit heeft; e) data en soorten behandeling of vervanging die worden uitgevoerd of overwogen. Als die kennisgeving eerder is gedaan met toepassing van het besluit van 9 juli 1986 of van 17 maart 2000, worden daarbij de eventuele wijzigingen vermeld ten aanzien van de vroegere kennisgeving; 2° de OVAM op de hoogte brengen van elke wijziging in de situatie, vermeld in 1° ; 3° ervoor zorgen dat elk apparaat dat meer dan 1 liter pcb's bevat, wordt voorzien van een etiket. Een soortgelijk etiket moet ook worden aangebracht op de deuren van lokalen waar dat apparaat zich bevindt. Voor sterkstroomcondensatoren geldt de drempel van 1 liter voor het totaal van de afzonderlijke onderdelen van een gecombineerd toestel. Apparaten waarvan redelijkerwijze mag worden aangenomen dat de vloeistoffen daarin tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, mogen worden voorzien van een etiket met de vermelding "verontreinigd met pcb's < 0,05 %".
5.2.8.4. § 2 | Elke wijziging van de informatie, verstrekt overeenkomstig paragraaf 1, 1° en 2°, moet binnen drie maanden schriftelijk aan de OVAM worden meegedeeld.
5.2.10.3, § 1, eerste zin | De beheerder van een haven stelt een passend plan op voor de ontvangst en verwerking van scheepsafval.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3f4ff264ea5735b07ab2361b (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1; excerpt; retrieve the complete passage with source.passages)

```text
5.2.10.3, § 2 | Het plan wordt uitgewerkt in overleg met de betrokken partijen, in het bijzonder met de havengebruikers of hun vertegenwoordigers enin voorkomend geval, bevoegde lokale instanties, exploitanten van havenontvangstvoorzieningen, organisaties die uitvoering geven aan de verplichtingen inzake uitgebreide producentenverantwoordelijkheid en vertegenwoordigers van het maatschappelijk middenveld. Dat overleg vindt zowel tijdens de opstelling van het afvalontvangst- en afvalverwerkingsplan als na de goedkeuring ervan plaats, met name als aanzienlijke wijzigingen van de eisen, vermeld in de artikelen 5.2.10.2, 5.2.10.6 en 5.2.10.7, hebben plaatsgevonden.
5.2.10.4, § 3, eerste lid, eerste zin | Als er mogelijk aanzienlijke veranderingen zijn in de werking van de haven meldt de beheerder van de haven dat onmiddellijk aan de OVAM.
5.2.10.5, eerste lid | De beheerder van de haven zorgt ervoor dat aan elke havengebruiker de volgende informatie uit het afvalontvangst- en afvalverwerkingsplan wordt verstrekt: 1° de locatie van de havenontvangstvoorzieningen voor iedere aanlegplaats, en, indien relevant, hun openingstijden; 2° een lijst van afval van schepen dat gewoonlijk door de haven wordt beheerd; 3° een lijst van de contactpunten, de exploitanten van de havenontvangstvoorzieningen en de aangeboden diensten; 4° een beschrijving van de afgifteprocedures; 5° een beschrijving van het kostendekkingssysteem, waaronder, in voorkomend geval, de afvalbeheerregelingen en -fondsen.
5.2.10.8, §1, eerste zin | De kosten van de exploitatie van havenontvangstvoorzieningen voor de ontvangst en verwerking van afval van schepen, met uitzondering van ladingresiduen, worden gedekt door inning van een bijdrage van schepen.
5.2.11.4, § 1, eerste zin | De havenbeheerders die binnenschepen ontvangen en de waterwegbeheerders stellen een passend plan op voor de ontvangst en verwerking van scheepsafval, restlading, overslagresten, ladingsrestanten en waswater.
5.2.11.4, § 2 | Het plan wordt uitgewerkt in overleg met de betrokken partijen, in het bijzonder met de havengebruikers of hun vertegenwoordigers.
5.2.11.5, derde lid, eerste zin | Bij significante veranderingen in de werking van het netwerk van ontvangstinrichtingen moeten de havenbeheerders die binnenschepen ontvangen, en de waterwegbeheerders dat onmiddellijk meedelen aan de OVAM met een beveiligde zending.
5.2.11.6 | De havenbeheerders die binnenschepen ontvangen, en de waterwegbeheerders zorgen ervoor dat voor de binnenschepen de volgende informatie beschikbaar is: 1° een korte verwijzing naar het fundamentele belang van een behoorlijke afgifte van scheepsafval; 2° de locatie van de vaste ontvangstvoorzieningen, met een tekening of kaart; 3° een lijst van de afvalstromen die worden aanvaard; 4° een lijst van contactadressen, exploitanten en geboden diensten; 5° een beschrijving van de afgifteprocedures en van het tariefsysteem; 6° een beschrijving van de procedures voor het melden van vermeende tekortkomingen van havenontvangstvoorzieningen.
5.2.12.3., § 1, eerste lid | De natuurlijke persoon of rechtspersoon, vermeld in artikel 5.2.12.1, stelt voor 1 april van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de hoeveelheid ingezamelde gebruikte dierlijke en plantaardige vetten en oliën van huishoudelijke oorsprong; 2° de inrichtingen waar en de wijze waarop de ingezamelde gebruikte dierlijke en plantaardige vetten en oliën van huishoudelijke oorsprong zijn verwerkt.
5.3.8.2, derde lid, eerste zin | De kabel- en leidingbeheerder informeert de beheerder van het openbaar domein over de initiatieven en maatregelen, die overeenkomstig het eerste lid worden genomen en over de termijn waarbinnen die worden uitgevoerd.
5.4.2, eerste zin | De eigenaar van een toegankelijke constructie met risicobouwjaar hoeft niet te beschikken over een geldig asbestinventarisattest als de grondoppervlakte van die constructie kleiner is dan 20 m2.
5.4.15, tweede lid, tweede zin | Bij gewijzigde toestand vraagt de eigenaar een nieuw asbestinventarisattest aan binnen een termijn van één jaar na de vaststelling van de wijziging.
6.1.1.6, §2, vierde lid, tweede zin | De keuringsinstelling stelt het verslag van elke keuring binnen twee maanden na de keuring elektronisch ter beschikking van de OVAM.
6.1.2.4, eerste lid, eerste zin | Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld.
6.1.3.4, eerste lid, eerste zin | Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld.
6.2.2 | De indiening van een kennisgevingsdossier en de uitwisseling van informatie voor overbrengingen die vallen onder de voorafgaande schriftelijke kennisgeving en toestemming, vermeld in artikel 4 van verordening (EU) 2024/1157, verlopen via het webloket dat de OVAM via haar website aanbiedt. Voor het invullen van de vervoersdocumenten, vermeld in artikel 16 van verordening (EU) 2024/1157, kan het webloket dat de OVAM via haar website aanbiedt worden gebruikt, of de software, vermeld in artikel 2 van uitvoeringsverordening (EU) 2025/1290 van de Commissie van 2 juli 2025 tot vaststelling van uitvoeringsbepalingen voor Verordening (EU) 2024/1157 van het Europees Parlement en de Raad wat betreft de vereisten die nodig zijn voor de interoperabiliteit tussen het centrale systeem voor de elektronische indiening en uitwisseling van informatie en documenten met betrekking tot de overbrenging van afvalstoffen en andere systemen of software, evenals andere technische en organisatorische vereisten die nodig zijn voor de praktische uitvoering van dergelijke elektronische indiening en uitwisseling van informatie en documenten. Vervoerders die in het kader van artikel 16 van verordening (EU) 2024/1157 uitsluitend optreden als vervoerder vallen binnen het toepassingsgebied van artikel 5, lid 2 van uitvoeringsverordening (EU) 2025/1290 van de Commissie van 2 juli 2025 tot vaststelling van uitvoeringsbepalingen vo
[... 2941 more characters]
```

### gazette-1999-05-21-works-signalling-annexes p-0641c17db5982d14f57acc9b (cited by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844)

```text
artikel 60.2.;
Vu l’association des gouvernements de région à l’élaboration du Gelet op de omstandigheid dat de gewestregeringen bij het ontwer-
présent arrêté; pen van dit besluit betrokken zijn;
Vu les lois sur le Conseil d’Etat, coordonnées le 12 janvier 1973, Gelet op de wetten op de Raad van State, gecoördineerd op
notamment l’article 3, § 1er, remplacé par la loi du 4 juillet 1989 et 12 januari 1973, inzonderheid op artikel 3, §1, vervangen bij de wet van
modifié par la loi du 4 août 1996; 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Vu l’urgence; Gelet op de dringende noodzakelijkheid;
Considérant que le présent arrêté est une des mesures essentielles Overwegende dat dit besluit één van de essentiële maatregelen is
arrêtées par le Ministre des Transports et le Secrétaire d’Etat à la waartoe de Minister van Vervoer en de Staatssecretaris voor Veiligheid
Sécurité dans le cadre du programme d’urgence visant à accroı̂tre la hebben besloten in het kader van het urgentieprogramma om de
sécurité du transport par route; que de nombreux accidents, dont veiligheid van het wegvervoer te verhogen; dat heel wat ongevallen,
certains graves et mortels, sont survenus à hauteur de chantiers sur la waarvan sommige ernstig en met dodelijke afloop, gebeurd zijn ter
voie publique et qu’il convient de renforcer la signalisation minimale hoogte van werken op de openbare weg en dat het bijgevolg
desdits chantiers; qu’il convient en outre de mieux prendre en compte noodzakelijk is de minimale signalisatie van deze werken te verbeteren;
la sécurité des usagers faibles; que ces mesures doivent être prises sans dat bovendien beter rekening moet gehouden worden met de veilig-
délai, heid van de zwakke weggebruikers; dat deze maatregelen zonder
verwijl moeten uitgevaardigd worden,
Arrêtent : Besluiten :
CHAPITRE Ier. — Signalisation des chantiers HOOFDSTUK I. — Signaleren van werken
```

### gazette-1999-05-21-works-signalling-annexes p-70e757faf10642c9b880ccfb (cited by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844)

```text
Article 1er. Dispositions générales. Artikel 1. Algemene bepalingen.
1.1. La signalisation des chantiers doit être assurée avec le plus grand 1.1. De signalisatie van de werken moet aangebracht worden met de
soin et maintenue, pendant toute la durée des travaux dans un état de meeste zorg en moet tijdens de volledige duur van de werken zuiver en
propreté tel qu’elle reste identifiable par les usagers. instandgehouden worden zodanig dat zij voor de weggebruikers
identificeerbaar blijft.
1.2.1. En vue de garantir la sécurité de la circulation, l’autorisation 1.2.1. Ter verzekering van de veiligheid van het verkeer mag de
prévue à l’article 78.1.1. du règlement général sur la police de la toelating, voorzien in artikel 78.1.1. van het algemeen reglement op de
circulation routière peut, outre les mesures imposées par le présent politie van het wegverkeer, naast de door dit besluit opgelegde
arrêté, prévoir une signalisation routière complémentaire. maatregelen, aanvullende verkeerstekens voorzien.
L’autorisation doit se trouver sur le chantier, et doit être présentée à De toelating moet zich op het werk bevinden en vertoond worden op
toute réquisition de l’autorité compétente. elk verzoek van de bevoegde overheid.
1.2.2. Les travaux ne peuvent commencer que si la signalisation a été 1.2.2. Het werk mag slechts beginnen wanneer de signalisatie
placée. aangebracht is.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17809
1.3.1. Tous les signaux routiers doivent être soit du type rétro- 1.3.1. Al de verkeersborden moeten van het retroflecterend type of
réfléchissant soit du type à éclairage propre. van het type met eigen verlichting zijn.
Les bandes alternées de couleur rouge et blanche, prévues aux De afwisselende witte en rode strepen bedoeld in de artikelen 7.1.1°
articles 7.1.1° et 8.1. et aux annexes au présent arrêté, sont munies de en 8.1. en in de bijlagen bij dit besluit, moeten retroflecterend zijn.
produits rétro-réfléchissants.
1.3.2. Les dispositions relatives aux dimensions et au placement des 1.3.2. De bepalingen betreffende de afmetingen en de plaatsing van
```

### gazette-1999-05-21-works-signalling-annexes p-74e9eca71d87a283a22c3ade (context by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844)

```text
signaux routiers et des panneaux additionnels, prévues par l’arrêté de verkeerstekens en van de onderborden, voorzien in het ministerieel
ministériel du 11 octobre 1976 fixant les dimensions minimales et les besluit van 11 oktober 1976, waarbij de minimumafmetingen en de
conditions particulières de placement de la signalisation routière, sont bijzondere plaatsingsvoorwaarden van de verkeerstekens worden
applicables. bepaald, zijn van toepassing.
1.4. Lorsqu’un dispositif d’éclairage est prévu, il fonctionne entre la 1.4. Wanneer een verlichtingstoestel voorzien is, werkt het tussen het
tombée et le lever du jour ainsi qu’en toute circonstance où il n’est plus vallen van de avond en het aanbreken van de dag en in alle
possible de voir distinctement jusqu’à une distance d’environ 200 m. omstandigheden wanneer het niet meer mogelijk is duidelijk te zien tot
op een afstand van ongeveer 200 m.
Par atmosphère limpide, l’éclairage doit rendre la signalisation Bij helder weer moet de verlichting de signalisatie zichtbaar maken
visible à 150 m au moins. op ten minste 150 m.
Lorsqu’un éclairage est prévu pour signaler le chantier ou délimiter Wanneer een verlichting is voorzien om het werk of om een hindernis
un obstacle, les lampes de couleur blanche ou jaunâtre peuvent être te signaleren of af te bakenen, mogen de witte of geelachtige lampen
remplacées par des feux jaune-orange clignotants. Les feux peuvent vervangen worden door oranjegele knipperlichten. De lichten mogen
clignoter indépendamment, simultanément ou en cadence. onafhankelijk, gelijktijdig of opeenvolgend knipperen.
1.5.1. La signalisation routière est, conformément aux dispositions de 1.5.1. De verkeerstekens worden overeenkomstig de bepalingen van
l’article 78.1.2. du règlement général sur la police de la circulation artikel 78.1.2. van het algemeen reglement op de politie van het
routière, enlevée dès que les travaux sont terminés. Il en est de même wegverkeer, weggenomen zodra het werk beëindigd is. Dit geldt
du matériel de signalisation et des panneaux indiquant en jaune sur eveneens voor het signalisatiemateriaal en voor de borden waarop in
fond noir, le nom du responsable de la signalisation et son numéro de het geel, op een zwarte achtergrond, de naam staat van de verantwoor-
téléphone. delijke voor de signalisatie en diens telefoonnummer.
```

### gazette-1999-05-21-works-signalling-annexes p-8f01a8b093aaf17488b7d8b8 (context by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844)

```text
Art. 12. S’agissant des autorisations délivrées conformément à l’arti- Art. 12. Voor de toelatingen, overeenkomstig artikel 78.1.1. van het
cle 78.1.1. de l’arrêté royal du 1er décembre 1975 portant règlement koninklijk besluit van 1 december 1975 houdende algemeen reglement
général sur la police de la circulation routière, avant la mise en vigueur op de politie van het wegverkeer, afgegeven v——r de datum van de
du présent arrêté, la signalisation des chantiers à l’exception des inwerkingtreding van dit besluit, mag de signalisatie voor de werken
chantiers de 1ère catégorie, peut être placée comme prévu dans l’arrêté geplaatst worden zoals bepaald in het ministerieel besluit van 25 maart
ministériel du 25 mars 1977 relatif à la signalisation des chantiers et des 1977 betreffende het signaleren van werken en verkeersbelemmeringen
obstacles sur la voie publique. op de openbare weg, met uitzondering voor de werken van de 1ste
categorie.
CHAPITRE V. — Mise en vigueur HOOFDSTUK V. — Inwerkingtreding
```

### gazette-1999-05-21-works-signalling-annexes p-95eacb4181f3c5b0b762b9b6 (cited by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844)

```text
Art. 13. Le présent arrêté entre en vigueur le premier jour du Art. 13. Dit besluit treedt in werking de eerste dag van de tweede
deuxième mois qui suit sa publication au Moniteur belge, à l’exception maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad,
des articles 3 à 7 compris, qui entrent en vigueur le premier jour du met uitzondering van de artikelen 3 tot en met 7, die in werking treden
cinquième mois qui suit sa publication au Moniteur belge. de eerste dag van de vijfde maand na die waarin zij zijn bekendge-
maakt in het Belgisch Staatsblad.
Bruxelles, le 7 mai 1999. Brussel, 7 mei 1999.
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17823
ANNEXE 1 BIJLAGE 1
à l’arrêté ministériel relatif à la signalisation des chantiers et des bij het ministerieel besluit betreffende het signaleren van werken en
obstacles sur la voie publique. verkeersbelemmeringen op de openbare weg.
Vu pour être annexé à l’arrêté ministériel du 7 mai 1999 relatif à la Gezien om te worden gevoegd bij het ministerieel besluit van
signalisation des chantiers et des obstacles sur la voie publique. 7 mei 1999 betreffende het signaleren van werken en verkeersbelem-
meringen op de openbare weg.
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
```

### gazette-1999-05-21-works-signalling-annexes p-1ce1bf5a282d87e020e7b698 (context by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844)

```text
J. PEETERS J. PEETERS
17824 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
ANNEXE 2 BIJLAGE 2
à l’arrêté ministériel relatif à la signalisation des chantiers et des bij het ministerieel besluit betreffende het signaleren van werken en
obstacles sur la voie publique. verkeersbelemmeringen op de openbare weg.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17825
Pour la signalisation d’un même chantier, le balisage qui est placé à Voor de signalisatie van eenzelfde werk moeten de bakens die rechts
droite ou à gauche du conducteur, doit être du même type. of links van de bestuurder worden geplaatst van hetzelfde type zijn.
17826 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17827
Vu pour être annexé à l’arrêté ministériel du 7 mai 1999 relatif à la Gezien om te worden gevoegd bij het ministerieel besluit van
signalisation des chantiers et des obstacles sur la voie publique. 7 mei 1999 betreffende het signaleren van werken en verkeersbelem-
meringen op de openbare weg.
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
17828 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
ANNEXE 3 BIJLAGE 3
à l’arrêté ministériel relatif à la signalisation des chantiers et des bij het ministerieel besluit betreffende het signaleren van werken en
```

### road-works-signalling-ministerial-decree-1999 p-014272819fa285710ce01f69 (context by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844)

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
Dossiernummer : 1999050748
Naar boven
Naar boven
```

### road-works-signalling-ministerial-decree-1999 p-63e386793d173c824a48ba9a (cited by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844)

```text
Titel
1999014134
7 MEI 1999. - Ministerieel besluit betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg (NOTA : opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021) (NOTA : Raadpleging van vroegere versies vanaf 21-05-1999 en tekstbijwerking tot 11-02-2021)
Bron: Verkeerswezen
Publicatie: 21 mei 1999
Nummer: 1999014134
bladzijde: 17808
Dossiernummer: 1999-05-07/48
Inwerkingtreding : 1 juli 1999
Deze tekst wijzigt de volgende tekst:
1977032512
1 gearchiveerde versie
1 uitvoeringbesluit
```

### road-works-signalling-ministerial-decree-1999 p-892c0176aadac9ec6fd7e0b9 (context by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844)

```text
Inhoudstafel
HOOFDSTUK I. - Signaleren van werken.
```

### gazette-1999-05-21-works-signalling-annexes p-54296e676f09d4a8ced7b778 (context by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844)

```text
Art. 2. Le présent arrêté entre en vigueur le jour de sa publication au Art. 2. Dit besluit treedt in werking de dag waarop het in het
Moniteur belge. Belgisch Staatsblad wordt bekendgemaakt.
Donné à Bruxelles, le 7 mai 1999. Gegeven te Brussel, 7 mei 1999.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
c
F. 99 — 1430 [C − 99/14134] N. 99 — 1430 [C − 99/14134]
7 MAI 1999. — Arrêté ministériel relatif à la signalisation 7 MEI 1999. — Ministerieel besluit betreffende het signaleren
des chantiers et des obstacles sur la voie publique van werken en verkeersbelemmeringen op de openbare weg
Le Ministre de l’Intérieur et le Secrétaire d’Etat à la Sécurité, De Minister van Binnenlandse Zaken en de Staatssecretaris
voor Veiligheid,
Vu la loi relative à la police de la circulation routière, coordonnée le Gelet op de wet betreffende de politie over het wegverkeer,
16 mars 1968, notamment l’article 1er, modifié par les lois des gecoördineerd op 16 maart 1968, inzonderheid op artikel 1, gewijzigd
21 juin 1985 et 20 juillet 1991; bij de wetten van 21 juni 1985 en 20 juli 1991;
Vu l’arrêté royal du 1er décembre 1975 portant règlement général sur Gelet op het koninklijk besluit van 1 december 1975 houdende
la police de la circulation routière, notamment l’article 60.2.; algemeen reglement op de politie van het wegverkeer, inzonderheid op
```

### road-code-1975 p-b3f415516615927788474732 (context by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844)

```text
77.8. <Ingevoegd bij KB 1997-07-16/32, art. 14, 2°; Inwerkingtreding : 01-10-1997> Een dambordmarkering die bestaat uit witte vierkanten, mag op de grond worden aangebracht.
[3 Zij bakent af:
- de bijzonder overrijdbare bedding voorbehouden aan voertuigen van geregelde diensten voor gemeenschappelijk vervoer,
- de plaats die deze beddingen met elkaar verbindt of het begin of einde aankondigt van die bedding,
- een overweg.]3
Stilstaan en parkeren op deze markering is verboden.
----------
(1)<W 2022-05-15/07, art. 12, 099; Inwerkingtreding : 01-07-2022>
(2)<KB 2022-07-30/21, art. 26, 100; Inwerkingtreding : 01-10-2022>
(3)<KB 2022-07-30/21, art. 27, 100; Inwerkingtreding : 01-10-2022>
HOOFDSTUK IV. - ALLERHANDE BEPALINGEN.
```

### road-code-1975 p-2b1dedac0bcd49515cca219d (cited by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844)

```text
Art. 78. SIGNALEREN VAN WERKEN EN VERKEERSBELEMMERINGEN.
78.1.1. Het signaleren van de op de openbare weg aangebrachte werken valt ten laste van diegene die de werken uitvoert.
Wanneer verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden moeten worden aangewend, mag deze signalisatie slechts worden aangebracht op voorwaarde dat daartoe toelating is gegeven :
- door de Minister tot wiens bevoegdheid het beheer van de autosnelwegen behoort of door zijn gemachtigde, zo het een autosnelweg betreft;
- door de burgemeester of zijn gemachtigde zo het een andere openbare weg betreft.
De toelating bepaalt in elk geval de verkeerstekens die zullen gebruikt worden.
78.1.2. De verkeerstekens moeten weggenomen worden door diegene die de werken uitvoert zodra deze beëindigd zijn.
78.2. De verkeersbelemmeringen moeten worden gesignaleerd :
- hetzij door de overheid die het beheer van de openbare weg heeft, wanneer het een belemmering betreft die niet te wijten is aan de daad van een derde;
- hetzij door hem die de belemmering in het leven geroepen heeft.
Ingeval deze laatste in gebreke blijft, neemt de overheid die het beheer van de openbare weg heeft, deze verplichting op zich; de kosten die hieruit voortvloeien kunnen door die overheid teruggevorderd worden van de in gebreke gebleven persoon.
Art. 78_WAALS_GEWEST.
<Opgeheven bij DWG 2018-07-17/04, art. 89, 079; Inwerkingtreding : 01-01-2019>
```

### road-code-1975 p-51edaa91f897d024451bb8b5 (context by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844)

```text
Art. 79. AFBAKENING VAN DE OPENBARE WEG.
De randen van de openbare weg of van de rijbaan mogen gesignaleerd worden door reflectoren.
Deze reflectoren moeten zodanig aangebracht zijn dat de weggebruikers aan hun rechterzijde slechts de rode of oranje en aan hun linkerzijde slechts de witte reflectoren zien.
```

### gazette-1999-05-21-works-signalling-annexes p-b5f38303d781b1e33c4870de (context by lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

```text
a) La signalisation prévue à l’article 2.2.1.3° pour les autoroutes est a) De signalisatie voorzien voor de autosnelwegen bij artikel 2.2.1. 3°
applicable. is van toepassing.
b) Si l’emplacement du chantier oblige les piétons, les cyclistes et les b) Indien de inplanting van het werk de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues de quitter le trottoir ou la bestuurders van tweewielige bromfietsen noodzaakt het trottoir of het
piste cyclable et de circuler sur la chaussée, un couloir d’au moins fietspad te verlaten en de rijbaan te volgen, wordt langsheen het werk
1,00 m de largeur est aménagé le long du chantier. Dans ce cas, la zone een gang aangebracht van ten minste 1,00 m breed. In dit geval is de
de sécurité prévue à l’article 2.1.1.3° n’est pas obligatoire. veiligheidszone voorzien in artikel 2.1.1.3° niet verplicht.
Dans ce cas : In dit geval wordt :
— le balisage qui sépare la circulation des piétons, des cyclistes et des — de afbakening die het verkeer van de voetgangers, de fietsers en
conducteurs de cyclomoteurs à deux roues de celle des autres usagers, de bestuurders van tweewielige bromfietsen scheidt van dat van de
est réalisé et éclairé conformément aux dispositions de l’article 2.2.1.3°; andere weggebruikers, aangebracht en verlicht overeenkomstig de
bepalingen van artikel 2.2.1. 3°;
— le balisage qui sépare la circulation des piétons, des cyclistes et des — de afbakening die het verkeer van de voetgangers, de fietsers en
conducteurs de cyclomoteurs à deux roues du chantier est réalisé, sur de bestuurders van tweewielige bromfietsen scheidt van het werk
toute la longueur, soit par un dispositif rigide, soit par un filet de aangebracht, over de volledige lengte hetzij door een stevige inrichting
protection, et éclairé de manière adéquate. hetzij door een beschermnet, en op een gepaste manier verlicht.
2.2.2.4° Signalisation de fin de chantier : 2.2.2.4° Signalisatie van het einde van het werk :
La signalisation prévue à l’article 2.2.1.4° pour les autoroutes est De signalisatie voorzien voor de autosnelwegen bij artikel 2.2.1. 4° is
applicable. van toepassing.
```

### gazette-1999-05-21-works-signalling-annexes p-799b0716c296a5594799a738 (cited by lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

```text
Art. 3. Chantiers de 2ème catégorie. Art. 3. Werken van 2e categorie.
3.1. Chantiers gênant fortement la circulation. 3.1. Werken die het verkeer sterk hinderen.
Il s’agit de chantiers qui, à un endroit quelconque, ont une largeur Het betreft de werken die op welke plaats ook, zo breed zijn dat ten
telle qu’au moins une bande ou la largeur d’une bande de circulation minste een rijstrook of de breedte van een rijstrook onttrokken wordt
est soustraite au trafic sur la chaussée. aan het verkeer op de rijbaan.
3.1.1° Signalisation à distance : 3.1.1° Signalisatie op afstand :
a) Les distances mentionnées ci-après sont approximatives et mesu- a) De hierna vermelde afstanden zijn benaderend en worden gemeten
rées à partir du dispositif placé à l’endroit où commence le chantier; vanaf de inrichting geplaatst op de plaats waar het werk begint; zij
elles peuvent être adaptées à la disposition des lieux. mogen aangepast worden aan de plaatsgesteldheid.
b) Le signal A31 est placé à 400 m et complété par un panneau b) Het verkeersbord A31 wordt geplaatst op 400 m en aangevuld met
additionnel du type I de l’annexe 1 au présent arrêté. een onderbord van het type I van bijlage 1 bij dit besluit.
c) Le signal A31 ou un signal de danger plus approprié est placé à c) Het verkeersbord A31 of een beter aangepast gevaarsbord wordt
150 m. geplaatst op 150 m.
d) Un signal C43 limitant la vitesse à 50 km/h est placé au-dessous du d) Een verkeersbord C43 dat de snelheid tot 50 km/h beperkt, wordt
signal de danger à moins que la disposition des lieux n’impose déjà onder het gevaarsbord aangebracht, indien ten minste de plaatsgesteld-
avant une vitesse inférieure. heid niet voordien reeds een lagere snelheid vereiste.
Ce signal C43 limitant la vitesse à 50 km/h est annoncé à 200 m par Dit verkeersbord C43 dat de snelheid tot 50 km/h beperkt, wordt op
un signal identique complété par un panneau additionnel du type I de 200 m aangekondigd door een identiek verkeersbord, aangevuld met
l’annexe 1 au présent arrêté. een onderbord van het type I van bijlage 1 bij dit besluit.
e) Le dispositif du type I de l’annexe 3 au présent arrêté peut être e) De inrichting van type I van bijlage 3 bij dit besluit mag worden
```

### gazette-1999-05-21-works-signalling-annexes p-6de9f5236a44d627fa66a190 (cited by lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

```text
placé. Dans ce cas, les signaux A31 ou des signaux de danger plus geplaatst. In dit geval, worden de verkeersborden A31 of beter
appropriés et C43 sont incorporés dans ce dispositif. aangepaste gevaarsborden en C43 opgenomen in de inrichting.
f) Lorsque le nombre de bandes de circulation diminue ou lorsque les f) Wanneer het aantal rijstroken vermindert of wanneer de rijstroken
bandes de circulation se déportent, un signal du type F79 à F85 est uitwijken, wordt een verkeersbord van het model F79 tot F85 geplaatst,
placé, sauf si une seule bande de circulation reste disponible pour la behalve indien slechts één rijstrook beschikbaar blijft voor het verkeer
circulation dans les deux directions et que la circulation est réglée par in beide richtingen en dit verkeer geregeld wordt door de verkeersbor-
les signaux B19 et B21 ou par des signaux lumineux de circulation. den B19 en B21 of door verkeerslichten.
Ce signal est placé à 500 m avant le signal A31 prévu au b). Dit verkeersbord wordt geplaatst op 500 m voor het verkeersbord
A31 voorzien onder b).
Dans ce cas, un guidage est réalisé à 50 m à partir de l’endroit où In dit geval wordt een geleiding aangebracht vanop een afstand van
commence le chantier. 50 m vanaf het begin van het werk.
Le balisage est réalisé par un des dispositifs du type I de l’annexe 2 De geleiding wordt aangebracht door een van de middelen van type I
au présent arrêté. van bijlage 2 bij dit besluit.
Les balises sont espacées de 10 m au maximum. De bakens zijn ten hoogste 10 m van elkaar verwijderd.
Alternativement, au moins une balise sur deux est pourvue d’un Afwisselend wordt minstens één baken op twee voorzien van witte
éclairage réalisé au moyen de lampes de couleur blanche ou jaunâtre. of geelachtige lampen.
3.1.2° Signalisation sur place au début du chantier : 3.1.2° Signalisatie ter plaatse aan het begin van het werk :
a) Un dispositif de l’annexe 4 au présent arrêté est placé au début du a) Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het
chantier. begin van het werk.
17814 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
```

### gazette-1999-05-21-works-signalling-annexes p-83a9a8b91f280c6dce20e0ca (cited by lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

```text
Un signal D1 dont la flèche est inclinée à environ 45° vers le sol est Een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer
placé au-dessus de la barrière; son bord inférieur se trouve au moins à 45° naar beneden gericht is, wordt geplaatst boven het hek; de
1,50 m du sol. Un feu jaune-orange clignotant est placé au-dessus de ce onderrand van het verkeersbord bevindt zich op ten minste 1,50 m
signal. boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeers-
bord geplaatst.
Sur toute la largeur de la barrière, des feux jaune-orange clignotants Over de ganse breedte van het hek worden oranjegele knipperlichten
sont fixés à une distance maximale d’un mètre l’un de l’autre. Le vastgemaakt met een tussenafstand van ten hoogste 1 m. Het aantal
nombre de feux ne peut être inférieur à trois. lichten mag niet kleiner zijn dan drie.
b) Si pour une raison quelconque, la barrière n’empêche pas b) Indien om een of andere reden het hek niet helemaal de toegang
entièrement d’avoir accès à la chaussée ou à la partie de la chaussée verhindert tot de rijbaan of tot het gedeelte van de rijbaan dat aan het
soustraite à la circulation, des cônes de trafic sont placés pendant le jour verkeer onttrokken is, worden tijdens de dag verkeerskegels geplaatst
dans le prolongement de la barrière afin d’indiquer efficacement toute in het verlengde van het hek, ten einde gans het gedeelte van de
la partie de la voie publique rendue inaccessible aux usagers. openbare weg dat voor de weggebruikers ontoegankelijk gemaakt is,
afdoende aan te duiden.
c) Si la circulation n’est autorisée que dans un seul sens sur la partie c) Indien op het gedeelte van de rijbaan dat nog toegankelijk is voor
de la chaussée encore accessible à la circulation, la barrière placée à het verkeer, dat verkeer slechts toegelaten wordt in één richting, wordt
l’extrémité opposée du chantier et qui interdit la circulation sur cette boven het hek, geplaatst aan het tegenovergestelde uiteinde van het
même partie de la chaussée, est surmontée en son milieu par un signal werk en dat het verkeer op dit gedeelte van de rijbaan verhindert, in het
C1 dont le bord inférieur se trouve au moins à 1,50 m du sol. Un feu midden een verkeersbord C1 aangebracht, waarvan de onderrand zich
jaune-orange clignotant est placé au-dessus de ce signal. op ten minste 1,50 m boven de grond bevindt. Een oranjegeel
```

### gazette-1999-05-21-works-signalling-annexes p-0c39dca13f7374ce97830588 (cited by lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

```text
knipperlicht wordt boven dit verkeersbord geplaatst.
d) Si l’emplacement du chantier est tel que la circulation est interdite d) Indien de inplanting van het werk zo is dat het verkeer op de
dans les deux sens sur la chaussée, la barrière placée à chacune des rijbaan in de twee richtingen verboden is, wordt boven het hek,
extrémités du chantier sera surmontée en son milieu par un signal C3 geplaatst aan elk van de uiteinden van het werk, in het midden een
complété, éventuellement, par le panneau additionnel ″EXCEPTE verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord
CIRCULATION LOCALE″ du type II de l’annexe 1 au présent arrêté; le ″UITGEZONDERD PLAATSELIJK VERKEER″, van het type II van
bord inférieur de ce signal se trouve au moins à 1,50 m du sol. Un feu bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich
jaune-orange clignotant est placé au-dessus du signal. op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht
wordt boven het verkeersbord geplaatst.
e) Le dispositif visé au a) peut être remplacé ou complété par le e) De inrichting bedoeld onder a) mag worden vervangen door of
dispositif du type II de l’annexe 3 au présent arrêté. aangevuld met de inrichting van type II van bijlage 3 bij dit besluit.
3.1.3° Signalisation latérale : 3.1.3° Zijdelingse signalisatie :
Le balisage latéral est réalisé par un des dispositifs du type II de De zijdelingse afbakening wordt aangebracht door een van de
l’annexe 2 au présent arrêté. middelen van type II van bijlage 2 bij dit besluit.
Ces dispositifs de balisage sont espacés au maximum de 30 m; ils Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar
sont pourvus d’un éclairage réalisé au moyen de lampes de couleur verwijderd; zij zijn voorzien van een verlichting met witte of geelach-
blanche ou jaunâtre. tige lampen.
3.1.4° Signalisation de fin de chantier : 3.1.4° Signalisatie van het einde van het werk :
a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m a) Het verkeersbord F47 en de verkeersborden die het einde van een
environ au-delà de la fin du chantier ou après le dernier dispositif de verbod aanduiden worden geplaatst op ongeveer 25 m voorbij het
```

### gazette-1999-05-21-works-signalling-annexes p-2fb153a2790d0335b2c51943 (cited by lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

```text
balisage. einde van het werk of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place entre 50 m et 100 m au-delà de la fin du b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een
chantier, un panneau indiquant en jaune sur fond noir le nom du bord waarop in het geel, op een zwarte achtergrond, de naam staat van
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,12 m. 0,12 m.
3.2. Chantiers gênant peu la circulation. 3.2. Werken die het verkeer weinig hinderen.
Il s’agit de chantiers qui, à un endroit quelconque, ont une largeur Het betreft de werken die op welke plaats ook, zo breed zijn dat
telle que moins d’une bande ou moins de la largeur d’une bande de minder dan een rijstrook of minder dan de breedte van een rijstrook
circulation est soustraite au trafic sur la chaussée, ainsi que ceux qui onttrokken wordt aan het verkeer op de rijbaan, alsook deze die
sont établis en dehors de la chaussée mais qui influencent la circulation ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan
sur celle-ci. beı̈nvloeden.
3.2.1° Signalisation à distance : 3.2.1° Signalisatie op afstand :
a) Les distances mentionnées ci-après sont approximatives et mesu- a) De hierna vermelde afstanden zijn benaderend en worden gemeten
rées à partir du dispositif placé à l’endroit où commence le chantier. vanaf de inrichting geplaatst op de plaats waar het werk begint; zij
Elles peuvent être adaptées à la disposition des lieux. mogen aangepast worden aan de plaatsgesteldheid.
b) Le signal A31 est placé à 300 m et complété par un panneau b) Het verkeersbord A31 wordt geplaatst op 300 m en aangevuld met
additionnel du type I de l’annexe 1 au présent arrêté. een onderbord van het type I van bijlage 1 bij dit besluit.
c) Le signal A31 ou un signal de danger plus approprié est placé à c) Het verkeersbord A31 of een beter aangepast gevaarsbord wordt
150 m. Un signal C43 limitant la vitesse à 50 km/h peut être placé geplaatst op 150 m. Een verkeersbord C43 dat de snelheid tot 50 km/h
```

### gazette-1999-05-21-works-signalling-annexes p-fe7f43632671ad69e38165a7 (cited by lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

```text
au-dessous du signal de danger, à moins que la disposition des lieux beperkt, mag onder het gevaarsbord aangebracht worden indien
n’impose déjà avant une vitesse inférieure. tenminste de plaatsgesteldheid niet voordien reeds een lagere snelheid
vereiste.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17815
Ce signal C43 limitant la vitesse à 50 km/h est annoncé à 200 m par Dit verkeersbord C43 dat de snelheid tot 50 km/h beperkt, wordt op
un signal identique complété par un panneau additionnel du type I de 200 m aangekondigd door een identiek verkeersbord, aangevuld met
l’annexe 1 au présent arrêté. een onderbord van het type I van bijlage 1 bij dit besluit.
d) Le dispositif du type I de l’annexe 3 au présent arrêté peut être d) De inrichting van type I van bijlage 3 bij dit besluit mag worden
placé. Dans ce cas, les signaux A31 ou un signal de danger plus geplaatst. In dit geval worden de verkeersborden A31, of een beter
approprié et C43 sont incorporés dans le dispositif. aangepast gevaarsbord, en C43 opgenomen in de inrichting.
3.2.2° Signalisation sur place au début du chantier : 3.2.2° Signalisatie ter plaatse aan het begin van het werk :
Un dispositif de l’annexe 4 au présent arrêté est placé au début du Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het
chantier. begin van het werk.
Si une partie du chantier au moins est aménagée sur la chaussée, un Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt
signal D1 dont la flèche est inclinée à environ 45° vers le sol est placé een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45°
au-dessus du dispositif; son bord inférieur se trouve au moins à 1,50 m naar beneden gericht is, geplaatst boven de inrichting; de onderrand
du sol. Un feu jaune-orange clignotant est placé au-dessus de ce signal. van het verkeersbord bevindt zich op ten minste 1,50 m boven de
grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord
geplaatst.
Sur toute la largeur de la barrière, des feux jaune-orange clignotants Over de ganse breedte van het hek worden oranjegele knipperlichten
```

### gazette-1999-05-21-works-signalling-annexes p-7cbed7efae4cd2649f609b53 (cited by lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

```text
sont fixés à une distance maximale de 1,00 m l’un de l’autre. Le nombre vastgemaakt met een tussenafstand van ten hoogste 1,00 m. Het aantal
de feux ne peut être inférieur à trois. lichten mag niet kleiner zijn dan drie.
Ce dispositif peut être remplacé ou complété par le dispositif du Deze inrichting mag worden vervangen door of aangevuld met de
type II de l’annexe 3 au présent arrêté. inrichting van type II van bijlage 3 bij dit besluit.
3.2.3° Signalisation latérale : 3.2.3° Zijdelingse signalisatie :
a) Le balisage latéral est réalisé par un des dispositifs du type II de a) De zijdelingse afbakening wordt aangebracht door een van de
l’annexe 2 au présent arrêté. middelen van type II van bijlage 2 bij dit besluit.
Ces dispositifs de balisage sont espacés au maximum de 30 m; ils Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar
sont pourvus d’un éclairage réalisé au moyen de lampes de couleur verwijderd; zij zijn voorzien van een verlichting met witte of geelach-
blanche ou jaunâtre. tige lampen.
b) Si l’emplacement du chantier oblige les piétons, les cyclistes et les b) Indien de inplanting van het werk de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues de quitter le trottoir ou la bestuurders van tweewielige bromfietsen noodzaakt het trottoir of het
piste cyclable et de circuler sur la chaussée, un couloir est aménagé le fietspad te verlaten en de rijbaan te volgen, wordt langsheen het werk
long du chantier : een gang aangebracht van :
- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit - ten minste 1,50 m wanneer slechts één van de categorieën van
l’emprunter; weggebruikers er moet gebruik van maken;
- d’au moins 2 m lorsque tant les piétons que les cyclistes et les - ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders
conducteurs de cyclomoteurs à deux roues doivent l’emprunter. van tweewielige bromfietsen er samen moeten gebruik van maken.
Lorsque dans des circonstances exceptionnelles des lieux, cela n’est pas Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit
possible, la largeur du couloir peut être réduite à 1 m. niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
```

### gazette-1999-05-21-works-signalling-annexes p-5fb78e4aabd41adbba7c7986 (context by lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

```text
Dans ce cas : In dit geval wordt :
- le balisage qui sépare la circulation des piétons, des cyclistes et des - de afbakening die het verkeer van de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues de celle des autres usagers, bestuurders van tweewielige bromfietsen scheidt van dat van de andere
est réalisé et éclairé conformément aux dispositions du a) ci-dessus; weggebruikers, aangebracht en verlicht overeenkomstig de bepalingen
van a) hierboven;
- le balisage qui sépare la circulation des piétons, des cyclistes et des - de afbakening die het verkeer van de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues du chantier lui-même est bestuurders van tweewielige bromfietsen scheidt van het werk zelf,
réalisé, sur toute sa longueur, soit par un dispositif suffisamment rigide, aangebracht over de volledige lengte, hetzij door een voldoende stevige
soit par un filet de protection, et éclairé de manière adéquate. inrichting, hetzij door een beschermnet, en op gepaste manier verlicht.
3.2.4° Signalisation de fin de chantier : 3.2.4° Signalisatie van het einde van het werk :
a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m a) Het verkeersbord F47 en de verkeersborden die het einde van een
environ au-delà de la fin du chantier, ou après le dernier dispositif de verbod aanduiden worden geplaatst op ongeveer 25 m voorbij het
balisage. einde van het werk of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place entre 50 m et 100 m au-delà de la fin du b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een
chantier, un panneau indiquant en jaune sur fond noir le nom du bord waarop in het geel, op een zwarte achtergrond, de naam staat van
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,12 m. 0,12 m.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-4a7c69718220251226d76e69 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
§3. Het aanstellingsdossier bevat de gedagtekende overeenkomst tussen de exploitant en de milieucoördinator over de uitoefening door die laatste van de functie van milieucoördinator, en alle documenten waaruit blijkt dat de milieucoördinator aangesteld is conform deze afdeling.
Onderafdeling 4.1.9.3. Milieubeheersystemen
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-7665d4d56fcf12d0e982ece4 (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.1. Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, beschikt uiterlijk op 1 juli 2027 over een milieubeheersysteem.
Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M2 is aangeduid, beschikt uiterlijk op 1 juli 2028 over een milieubeheersysteem.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-fdf796a1b93a529abe4101f0 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.2. §1. Het milieubeheersysteem bevat ten minste:
1° milieubeleidsdoelstellingen voor de continue verbetering van de milieuprestaties en de veiligheid van de ingedeelde inrichting of activiteit, die maatregelen omvatten voor:
a) de preventie en het beheer van afvalstoffen;
b) het beheer van grondstoffen en circulaire economie;
c) het optimaliseren van het waterbeheer, waaronder het waterhergebruik;
d) het optimaliseren van het energiebeheer, waaronder het gebruik van hulpbronnen;
e) het optimaliseren van het bodembeheer;
f) het optimaliseren van de externe veiligheid;
g) de vermindering van de impact op het klimaat;
2° de mate van opvolging van de voorstellen en adviezen van de milieucoördinator, vermeld in artikel 4.1.9.2.3;
3° de doelstellingen en milieuprestatie-indicatoren met betrekking tot belangrijke milieuaspecten, waarbij, als dat van toepassing is, rekening wordt gehouden met benchmarks van de relevante BBT-conclusies;
4° voor installaties waarvoor de verplichting geldt om een energieaudit uit te voeren of een energiezorgsysteem toe te passen op grond van artikel 6.5.1, 6.5.9 of 6.5.16 van het Energiebesluit van 19 november 2010, de resultaten van die audit of van de toepassing van het energiezorgsysteem en van de maatregelen om de aanbevelingen van die audit of dat energiezorgsysteem uit te voeren;
5° de maatregelen die zijn genomen om de milieudoelstellingen te verwezenlijken en risico’s voor de menselijke gezondheid of het milieu te voorkomen, met inbegrip van corrigerende en preventieve maatregelen waar nodig.
Als blijkt dat bepaalde aspecten uit het eerste lid niet van toepassing zijn, wordt daarvoor in een motivatie voorzien.
Als bepaalde aspecten uit het eerste lid al overeenkomstig andere relevante regelgeving zijn ontwikkeld en aan dit artikel voldoen, volstaat een verwijzing in het milieubeheersysteem naar de desbetreffende documenten.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-715f6ec62930308a40fbe6e4 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.3. De exploitant voert jaarlijks een deskundige, onafhankelijke en objectieve beoordeling uit van het milieubeheersysteem. Deze beoordeling gebeurt aan de hand van het jaarlijkse verslag van de milieucoördinator, vermeld in artikel 4.1.9.2.3, §3.
Voor een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, vindt de beoordeling, vermeld in het eerst lid, voor het eerst uiterlijk plaats in 2028.
Voor een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M2 is aangeduid, vindt de beoordeling, vermeld in het eerste lid, voor het eerst uiterlijk plaats in 2029.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-32a36c8c864e229a3cbf978c (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.4. §1. Het milieubeheersysteem van een inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, wordt ten minste driejaarlijks en voor het eerst uiterlijk op 1 juli 2027 onderworpen aan een externe audit.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-de873ac9a6863cdfaed9b2b3 (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
§2. De externe audit, vermeld in paragraaf 1, gaat na of het milieubeheersysteem en de uitvoering ervan conform artikel 4.1.9.3.2 is en, in voorkomend geval, conform artikel 2.4.1 van titel III van het VLAREM van 16 mei 2014.
De externe auditor is een van de volgende instanties of personen:
1° een conformiteitsbeoordelingsinstantie die overeenkomstig Verordening (EG) nr. 765/2008 van het Europees Parlement en de Raad van 9 juli 2008 tot vaststelling van de eisen inzake accreditatie en markttoezicht betreffende het verhandelen van producten en tot intrekking van Verordening (EEG) nr. 339/93, is geaccrediteerd als certificatie-instelling voor managementsystemen;
2° een natuurlijke of rechtspersoon die overeenkomstig artikel 2, lid 20, van Verordening (EG) nr. 1221/2009 van het Europees Parlement en de Raad van 25 november 2009 inzake de vrijwillige deelneming van organisaties aan een communautair milieubeheer- en milieuauditsysteem (EMAS), tot intrekking van Verordening (EG) nr. 761/2001 en van de Beschikkingen 2001/681/EG en 2006/193/EG van de Commissie een vergunning als milieuverificateur heeft verkregen.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-5236ee39aa5ceed87a2df75f (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.5. De exploitant van een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, rapporteert jaarlijks in het milieujaarverslag, vermeld in afdeling 4.1.8 over de vorderingen bij de verwezenlijking van de milieubeleidsdoelstellingen, vermeld in artikel 4.1.9.3.2.
Onderafdeling 4.1.9.4. EMAS-registratie
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-1e6806025bfe1e9c1da96a6a (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.4.1. Voor de toepassing in het Vlaamse Gewest van de EMAS-verordening van 25 november 2009, en rekening houdend met het samenwerkingsakkoord van 12 mei 2017 tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijke Gewest betreffende de uitvoering van deze verordening wordt voor het Vlaamse Gewest het Departement Omgeving aangewezen als bevoegde instantie die belast is met de registratie van de organisaties, de weigering en de vernieuwing van de registraties, de inschrijving, schorsing of schrapping van de organisaties uit het register, alsook met de toepassing van de voorschriften voor het registratieproces, vermeld in artikel 12 van de vermelde verordening, en de uitvoering van alle overige opdrachten die ingevolge de vermelde verordening van de bevoegde instantie worden verwacht.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-c5248df489af2d1375c21406 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
| | 3° | a) | meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt | 1 | M | A | M2 | A
| | | b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 1 | M | A | M2 | A
| c) | vervaardigen van papier op basis van oud papier (meer dan 60%) met een geïnstalleerde totale drijfkracht van:
| | 1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig in een industriegebied ligt | 3 | | | | O
| | | b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 3 | | | | O
| | 2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig in een industriegebied ligt | 2 | | | | A
| | | b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 2 | | | | A
| | 3° | a) | meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt | 1 | M | A | M2 | A
| | | b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 1 | M | A | M2 | A
| d) | vervaardigen van speciaal papier en karton, met een geïnstalleerde totale drijfkracht van:
| | 1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig in een industriegebied ligt | 3 | | | | O
| | | b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 3 | | | | O
| | 2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig in een industriegebied ligt | 2 | | | | A
| | | b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 2 | | | | A
| | 3° | a) | meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt | 1 | M | A | M2 | A
| | - | b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 1 | M | A | M2 | A
| e) | de fabricage, in industriële installaties, van papier of karton met een productiecapaciteit van meer dan 20 ton per dag (Er kan overlapping zijn met rubriek a) tot en met d).) | 1 | E,M,X,Yk | A | M1 | O,S
”;
154° in rubriek 34.1, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
155° in rubriek 34.2, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-05130386804cfc4eac28da1d (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
156° in rubriek 36.1 en 36.2 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
157° rubriek 36.3, 2°, wordt opgeheven;
158° in rubriek 38.1 wordt aan kolom 6 de code “M2” toegevoegd;
159° in rubriek 39.5, 2°, wordt aan kolom 6 de code “M2” toegevoegd;
160° in rubriek 41.3, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
161° in rubriek 41.4, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
162° in rubriek 41.7 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
163° in rubriek 41.9, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
164° in rubriek 41.10 wordt in kolom 2 tussen de woorden “of het verven” en de woorden “van textielvezels” de woorden “of afwerken” ingevoegd en wordt in kolom 6 de letter “P” vervangen door de code “M1”;
165° rubriek 41.11 wordt opgeheven;
166° in rubriek 42.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
167° in rubriek 42.2.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
168° in rubriek 42.2.2 wordt in kolom 6 de letter “P” vervangen door de code “M1”;
169° in rubriek 42.5 wordt aan kolom 6 de code “M2” toegevoegd;
170° in rubriek 43.1, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
171° in rubriek 43.3, 1°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
172° in rubriek 43.3, 2°, wordt in kolom 6 de letter “P” vervangen door de code “M1”;
173° in rubriek 43.4 wordt aan kolom 6 de code “M1” toegevoegd;
174° in rubriek 44.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
175° in rubriek 44.2, 3° a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-80a4412a3e8a5f147a7c178e (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
176° rubriek 45.1 wordt vervangen door wat volgt:
“
45.1. | De exploitatie van slachthuizen:
| a) | voor andere slachtdieren dan de slachtdieren, vermeld in b)
| | 1) | met een productiecapaciteit van maximaal 5 ton per dag geslachte dieren | 2 | G
| | 2) | met een productiecapaciteit van meer dan 5 ton tot en met 50 ton per dag geslachte dieren | 1 | G | B | M2 | O
| b) | voor pluimvee en konijnen:
| | 1° vanaf 100 tot en met 1000 dieren per dag | 2 | G
| | 2° meer dan 1000 dieren per dag | 1 | G | B | M2 | O
| c) | rituele slachtingen in het kader van godsdienstbeleving | 3
| d) | met een productiecapaciteit van meer dan 50 ton per dag geslachte dieren. Er kan overlapping zijn met b) en c). | 1 | G,M,X | A | M1 | O,S
”;
177° in rubriek 45.2, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
178° in rubriek 45.3, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
179° in rubriek 45.4 wordt in kolom 6 de letter “P” telkens vervangen door de code “M2”;
180° in rubriek 45.5, wordt in kolom 6 de letter “P” telkens vervangen door de code “M2”;
181° rubriek 45.6, a), 3°, wordt vervangen door wat volgt:
“
| | 3° | a) | meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt | 1 | | B | M2
| | | b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 1 | | B | M2
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-975b3200927ca5b8a27bb143 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Artikel 5.59.1.2, §3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 april 2001 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt vervangen door wat volgt:
“§3. Als een installatie een belangrijke wijziging ondergaat, of als een installatie na een belangrijke wijziging voor het eerst onder de bepalingen van dit hoofdstuk valt, of als voor een wijziging een nieuwe vergunning moet worden verleend overeenkomstig de bepalingen van het decreet van 25 april 2014, gelden voor het deel van de installatie dat de belangrijke wijziging on-dergaat, de voorwaarden voor nieuwe installaties.”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-11e6d3ad90ad7e477984f0f7 (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
ART 40. (vanaf 2026-11-03)
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2024, worden in de inleidende tekst in “Verklaring van de symbolen die gebruikt worden in kolom 4 tot en met 8” de volgende wijzigingen aangebracht:
1° in de hoofding wordt de zinsnede “in kolom 4 tot en met 8” vervangen door de zinsnede “in kolom 4 tot en met 7”;
2° de zinsnede “Kolom 6 “audit”” wordt vervangen door de zinsnede “Kolom 6 “milieubeheersystemen””;
3° de zinsnede “E = inrichting of activiteit waarvoor overeenkomstig dit besluit door de vergunningverlenende overheid een eenmalige milieuaudit kan worden opgelegd” wordt vervangen door de zinsnede “M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor”;
4° de zinsnede “P = inrichting of activiteit waarvoor overeenkomstig dit besluit door de vergunningverlenende overheid een periodieke milieuaudit kan worden opgelegd” wordt vervangen door de zinsnede “M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen”;
5° de zinsnedes “Kolom 7 “jaarverslag” en “R = inrichting of activiteit waarvoor de exploitant op grond van de verordening nr. 166/2006 van het Europees Parlement en de Raad van 18 januari 2006 jaarlijks moet rapporteren op basis van metingen, berekeningen of ramingen voor de stoffen, vermeld in de verordening, overeenkomstig de drempelwaarden, vermeld in de verordening” worden opgeheven;
6° de zinsnede “Kolom 8 “VLAREBO”” wordt vervangen door de zinsnede “Kolom 7 “VLAREBO””.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-817670bd7e2c3b9626974007 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
ART 41. (vanaf 2026-11-03)
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 11 september 2026, worden in de indelingslijst de volgende wijzigingen aangebracht:
1° in kolom 6 wordt het woord “audit” vervangen door de letters “MBS”;
2° kolom 7 wordt opgeheven;
3° in rubriek 1.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
4° in rubriek 1.3 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
5° rubriek 1.4 wordt opgeheven;
6° in rubriek 1.5 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
7° in rubriek 2.1.1, a), 2°, en b), wordt aan kolom 6 de code “M2” toegevoegd;
8° in rubriek 2.1.2, d) 2°, e) en f), wordt aan kolom 6 de code “M2” toegevoegd;
9° in rubriek 2.2.1, c), 2°, en d), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
10° in rubriek 2.2.1, e), 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
11° in rubriek 2.2.2, a), 2°, b), 2°, c), 4°, d), 3°, e), f), 2°, en g), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
12° in rubriek 2.2.3, a), 3°, b), 3°, c), 3°, e), 2°, en f), 2°, wordt de letter “E” vervangen door de code “M2”;
13° in rubriek 2.2.3, e), 1° en f), 1°, wordt in kolom 6 de letter “E” opgeheven;
14° in rubriek 2.2.3, g) en 2.2.4, 2°, b) en c), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
15° in rubriek 2.2.5, a), 3°, en e), 3°, wordt aan kolom 6 de code “M2” toegevoegd;
16° in rubriek 2.2.5, b), 2°, c), 2°, d), 2° en f), 2°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
17° in rubriek 2.2.6, c) en d), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
18° in rubriek 2.2.9 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
```

### flemish-vlarem-ii-1995 p-865393b7d344774e52d9f749 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
42.1. | automobielfabrieken en assemblagebedrijven en fabrieken van automobielmotoren (transportmiddelen, zoals personenwagens, autobussen, tractoren, opleggers) | 1 | M | B | M2 | A
42.2. | Scheepswerven
42.2.1. | Scheepswerven | 1 | M | B | M2 | A
42.2.2. | inrichtingen voor het bouwen van, en het verven of de verwijdering van verf van schepen met een capaciteit voor schepen van 100 m lang of langer opmerking: Er kan een overlapping zijn met subrubriek 42.2.1. | 1 | M | A | M1 | A
42.3. | inrichtingen voor de bouw en reparatie van luchtvaartuigen | 1 | | B | | A
42.4. | inrichtingen voor het vervaardigen en assembleren van rijwielen en motorrijwielen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
42.5. | Spoorwegmaterieelfabrieken | 1 | | B | M2 | A
43. | Stookinstallaties opmerking: Stookinstallaties waarin afvalstoffen worden verwerkt of worden verbrand, zijn zowel ingedeeld in rubriek 2.3.4 als in 43.
43.1. | het stoken in installaties, met uitzondering van stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van: opmerkingen:
1° | a) | 300 kW tot en met 2000 kW, als de inrichting volledig gelegen is in een industriegebied en gestookt wordt met vloeibare brandstoffen, aardgas of vloeibaar gemaakt gas | 3
b) | 300 kW tot en met 2000 kW, als de inrichting volledig of gedeeltelijk gelegen is in een ander gebied dan industriegebied en gestookt wordt met aardgas | 3
c) | 300 kW tot en met 500 kW in de andere gevallen dan de gevallen, vermeld in a) en b) | 3
2° | a) | meer dan 2000 kW tot en met 5000 kW, als het een inrichting betreft als vermeld in 1°, a) of b) | 2
b) | meer dan 500 kW tot en met 5000 kW, als het een inrichting betreft als vermeld in 1°, c) | 2
3° | meer dan 5000 kW | 1 | M | B | M2 | A
43.2. | […]
```

### flemish-vlarem-ii-1995 p-e1fe4bcb45eb84aa382d5bc3 (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
43.3. | het stoken in installaties, inclusief stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van: opmerking: Er kan overlapping zijn met rubriek 2.3.4, 31.1, 43.1 en 43.4.
1° | meer dan 20 MW tot 50 MW | 1 | M,E | B | M2 | A
2° | 50 MW of meer | 1 | M,E,X | B | M1 | A,S
43.4. | installaties voor het verbranden van brandstof met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW, met uitzondering van installaties voor het verbranden van gevaarlijke afvalstoffen of stedelijk afval opmerking: Er kan overlapping zijn met rubriek 2.3.4, 31.1, 43.1, 43.2 en 43.3. | 1 | M, Yk | | M1 | A
44. | Vetten, wassen, oliën, paraffine, glycerine, stearine, harsen en andere niet voor voeding bestemde soortgelijke producten (zie ook rubriek 2.1.1)
44.1. | vetsmelterijen met een geïnstalleerde totale drijfkracht van:
1° | 5 kW tot en met 200 kW | 2
2° | meer dan 200 kW | 1 | M | B | M2 | A
44.2. | andere inrichtingen voor het vervaardigen of behandelen van plantaardige of dierlijke oliën en vetten, wassen, of andere niet-eetbare vetstoffen dan de inrichtingen, vermeld in rubriek 44.1, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | M | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | M | B | M2 | A
44.3. | opslagplaatsen voor vetten, wassen, oliën of andere niet-eetbare vetstoffen met een capaciteit van meer dan 10 ton, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | 2 | T
45. | Voedings- en genotmiddelenindustrie (opslag, bewerking of verwerking van dierlijke en plantaardige producten)
45.1. | De exploitatie van slachthuizen:
a) | voor andere slachtdieren dan de slachtdieren, vermeld in b)
1) | met een productiecapaciteit van maximaal 5 ton per dag geslachte dieren | 2 | G
```

### flemish-vlarem-ii-1995 p-522f84e840016a5a2a340408 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
2) | met een productiecapaciteit van meer dan 5 ton tot en met 50 ton per dag geslachte dieren | 1 | G | B | M2 | O
b) | voor pluimvee en konijnen:
1° vanaf 100 tot en met 1000 dieren per dag | 2 | G
2° meer dan 1000 dieren per dag | 1 | G | B | M2 | O
c) | rituele slachtingen in het kader van godsdienstbeleving | 3
d) | met een productiecapaciteit van meer dan 50 ton per dag geslachte dieren. Er kan overlapping zijn met b) en c). | 1 | G,M,X | A | M1 | O,S
45.2. | smelterijen van voedingsvetten met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | M | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | M | B | M2 | A
45.3. | inrichtingen voor het bereiden van voedingsvetten van plantaardige of dierlijke oorsprong: oliën, vetten, margarines, gelatine enzovoort, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | M | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | M | B | M2 | A
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-237647af439dc8d14a0e1e3d (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-2ff4013acf9f2da7caaf1394 (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
ART 76. (vanaf 2026-11-03)
De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-7e3265b63f4315364c58ce53 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
ART 77. (vanaf 2026-11-03)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

