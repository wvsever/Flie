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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at e68985e4cb1fdda2c1705742b4c87ac311dfda14"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at e68985e4cb1fdda2c1705742b4c87ac311dfda14"
 }
]
```

## lk-2a600532-88b4-42c4-bcb0-160650067ecc

- inputSha256: `117d22c1468f96b40e7c306a9be1614840e9b422108fab18d51f6d6149aeb908`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c6ae632584b3dad89292cb6d (context), flemish-vlarem-ii-1995/p-57d5ade63fb89a6a55777762 (cited), flemish-vlarem-ii-1995/p-6f7271307964007dca9a3bd2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2a600532-88b4-42c4-bcb0-160650067ecc","kind":"deadline","title":"Advance notice of constructing or filling a groundwater extraction (VLAREM II art. 5.53.5.2, wording from 26 November 2022): the supervising authority is informed at least two days in advance of the construction or filling of a groundwater extraction subject to a permit or notification and of its piezometers, so that its inspectors can attend","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57d5ade63fb89a6a55777762","versionStart":"2022-11-26","quote":"De toezichthoudende overheid wordt minimaal twee dagen vooraf op de hoogte gebracht van het aanleggen of opvullen van een vergunnings- en meldingsplichtige grondwaterwinning en de bijbehorende peilputten, zodat haar toezichthouders mogelijk aanwezig kunnen zijn."}],"actor":{"text":"The operator of a groundwater extraction subject to a permit or notification (the text does not name the actor; the chapter's duties fall on the operator).","evidenceIds":["e1"]},"action":{"text":"Inform the supervising authority of the construction or filling of the groundwater extraction and the associated piezometers.","evidenceIds":["e1"]},"conditions":[{"text":"The groundwater extraction is subject to a permit or a notification.","evidenceIds":["e1"]}],"timing":[{"text":"At least two days before the construction or filling.","evidenceIds":["e1"]}],"limitations":["Related duties outside this batch were read but not proposed here: art. 5.55.1.3 § 3 (same two-day notice for borings, p-3c70bc5d0260b18722a80c34) and art. 6.9.1.1 second paragraph (two days' notice of borings for groundwater extractions; drilling only by a VLAREL-recognised drilling company, p-a4f719620cb1b8ebb3676a11).","'Two days' is not specified as working or calendar days; the channel of notification is not stated in this article.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."]}
```

## lk-2be12d60-bb2b-4165-bc4d-9dc1122b63ec

- inputSha256: `2d052c0b7c294b55bc9dfee03a4957303f707824e79c38762ba5d1ad63cce071`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-fb9d2ac2e18bdd79802a42e4 (context), flemish-vlarem-ii-1995/p-32a956e5f9a96d92793b5555 (cited), flemish-vlarem-ii-1995/p-313e72fbca6825a3a6c88a65 (context), flemish-vlarem-ii-1995/p-798f11a8784aabc0e5ac34fc (context), flemish-vlarem-ii-1995/p-c4bee0f9e7e53cc4cea14e48 (cited), flemish-vlarem-ii-1995/p-37b7a3974f7eb33e52dd0c1d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2be12d60-bb2b-4165-bc4d-9dc1122b63ec","kind":"definition","title":"VLAREM II annex 1, classification list, definition of 'area' (version from 3 November 2026): in the rubrics whose thresholds depend on the area (among others 4.3, 12.1, 15, 16.3, 17 and 19), the areas are those set by the urban-planning rules of an approved land-use plan (plan van aanleg), a spatial implementation plan or a validly permitted, unexpired subdivision or parcelling permit; in a spatial implementation plan 'industrial area' means the category 'bedrijvigheid', except specific regional business parks for offices, for retail and buffers for business parks","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"Definitie van het begrip gebied in de hieronder vermelde indelingsrubrieken"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"De gebieden, vermeld in indelingsrubriek 4.3, rubriek 6.1, rubriek 6.2, rubriek 8, rubriek 9, rubriek 10, rubriek 11, rubriek 12.1, rubriek 12.4, rubriek 13.2, rubriek 14, rubriek 15, rubriek 16.3, rubriek 17, rubriek 19, rubriek 20.3.1, rubriek 20.3.3, rubriek 20.3.5, rubriek 21, rubriek 22, rubriek 23.2, rubriek 23.3, rubriek 25, rubriek 26, rubriek 28.2, rubriek 28.4, rubriek 29, rubriek 30, rubriek 31.1, rubriek 33, rubriek 34, rubriek 36, rubriek 40, rubriek 41, rubriek 42, 43.1, rubriek 44, rubriek 45 en rubriek 46 en rubriek 53.2 zijn de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning of omgevingsvergunning voor het verkavelen van gronden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder \"industriegebied\" de categorie van gebiedsaanduiding \"bedrijvigheid\" verstaan, met uitzondering van de volgende gebiedsaanduidingen die onder deze categorie vallen :\n- specifiek regionaal bedrijventerrein voor kantoren;\n- specifiek regionaal bedrijventerrein voor kleinhandel;\n- buffer voor bedrijventerreinen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4bee0f9e7e53cc4cea14e48","versionStart":"2026-11-03","quote":"Art. Toelichting (vanaf 2026-11-03)"}],"actor":{"text":"A company checking whether its yard or installation lies 'wholly in an industrial area' for a classification-list threshold.","evidenceIds":["e2","e3"]},"action":{"text":"Determines the area from the urban-planning rules of an approved plan of land use, a spatial implementation plan or a valid, unexpired subdivision or parcelling permit, and in a spatial implementation plan reads 'industrial area' as the category 'bedrijvigheid' minus the listed sub-designations.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Not industrial area within 'bedrijvigheid': specific regional business parks for offices, specific regional business parks for retail, and buffers for business parks.","evidenceIds":["e3"]}],"timing":[{"text":"The definition is part of the explanatory part of annex 1 ('Art. Toelichting'), shown in its version from 3 November 2026.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the definition closes the explanatory part of annex 1, headed 'Art. Toelichting (vanaf 2026-11-03)' two passages earlier; the heading 'Art. Rubriek 1 tot 2.3.4.1.' that follows it in the same passage opens the next block. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","The quoted list of rubrics using this area notion is long and was quoted in full; which zone applies to a given parcel must be checked in the plans themselves (Geopunt or the municipality), not inferred by Flie.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-318f3654-b53f-4e72-a4b7-08db1be633d3

- inputSha256: `11b2d3b04d6949e2777f5caf4ea3e358c1fde07adb601c05503ffff0d9c39027`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9e61a5bce0b1ccc30e76113a (cited), flemish-vlarem-ii-1995/p-3f709bf2fed2513da2c35910 (cited), flemish-vlarem-ii-1995/p-fda706a37f6bce5908d8dbc2 (cited), flemish-vlarem-ii-1995/p-bc30cc60d5c9a4cc6a569292 (cited), flemish-vlarem-ii-1995/p-2fac2781995b20d44ec1be77 (context), flemish-vlarem-ii-1995/p-b4b858bd3d792b75befebdbd (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-3fa0e166a226a0e54c523dab (context), flemish-water-catchment-delineation-decree-1985/p-06a4d3f37d70d8fe496ab93f (context), flemish-water-catchment-delineation-decree-1985/p-e47f66dc6ed1b579c3bc5169 (cited), flemish-water-catchment-delineation-decree-1985/p-49095dc5291bd9b2a616870d (cited), flemish-water-catchment-delineation-decree-1985/p-e36b14b9bb98104d413e0a91 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-318f3654-b53f-4e72-a4b7-08db1be633d3","kind":"threshold","title":"Flemish VLAREM II art. 5.6.1.3.7 (flammable liquids in above-ground storage, rubric 6.4): inside a water-catchment area or protection zone the bund holds the total capacity of all tanks or containers in it; outside such zones a bund for fixed tanks holds the capacity of the largest tank (double-walled tanks with permanent leak detection are not counted, and a raised edge suffices for sufficiently viscous products shown by the operator's risk analysis), and a bund for mobile containers may be limited to 10% of their total capacity but never less than the largest container; with rubric 17 dangerous liquids in the same bund the strictest rules apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f709bf2fed2513da2c35910","versionStart":"2015-06-01","quote":"§1. Voor opslagplaatsen in vaste houders of verplaatsbare recipiënten gelegen binnen een waterwingebied of beschermingszone, is de minimale capaciteit van de inkuiping gelijk aan het totale waterinhoudsvermogen van alle erin geplaatste houders of recipiënten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fda706a37f6bce5908d8dbc2","versionStart":"2015-06-01","quote":"§2. Voor opslagplaatsen in vaste houders, gelegen buiten een waterwingebied of beschermingszone dient de minimale capaciteit van de inkuiping het waterinhoudsvermogen van de grootste houder te kunnen bevatten. Dubbelwandige houders uitgerust met een permanent lekdetectiesysteem hoeven niet in rekening te worden gebracht."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fda706a37f6bce5908d8dbc2","versionStart":"2015-06-01","quote":"Als uit een risicoanalyse van de exploitant blijkt dat producten in opgeslagen toestand over een voldoende hoge dynamische viscositeit (zoals bijvoorbeeld extra zware stookolie) beschikken, volstaat echter een opstaande rand."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fda706a37f6bce5908d8dbc2","versionStart":"2015-06-01","quote":"Bij opslag van brandbare vloeistoffen samen met gevaarlijke vloeistoffen ingedeeld in rubriek 17 in één inkuiping worden de strengste voorschriften nageleefd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bc30cc60d5c9a4cc6a569292","versionStart":"2015-06-01","quote":"§3. Voor de opslagplaatsen gelegen buiten een waterwingebied of beschermingszone van brandbare vloeistoffen in verplaatsbare recipiënten mag de capaciteit van de inkuiping worden beperkt tot 10% van het totale waterinhoudsvermogen van de erin opgeslagen recipiënten. In ieder geval is de capaciteit van de inkuiping minstens gelijk aan het inhoudsvermogen van het grootste recipiënt geplaatst in de inkuiping."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9e61a5bce0b1ccc30e76113a","versionStart":"2015-06-01","quote":"ART. 5.6.1.3.7. (vanaf 2015-06-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e9","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:\n17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-979e99f35465cf5f126c90a1","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3\n17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*\n17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*"},{"id":"e13","sourceId":"flemish-water-catchment-delineation-decree-1985","passageId":"p-e47f66dc6ed1b579c3bc5169","versionId":"1013093","quote":"Een waterwingebied wordt begrensd door de lijn die op maximaal 20 m afstand ligt van de buitengrenzen van de kunstwerken en inrichtingen, bestemd voor het winnen en verzamelen van grondwater."},{"id":"e14","sourceId":"flemish-water-catchment-delineation-decree-1985","passageId":"p-49095dc5291bd9b2a616870d","versionId":"1013094","quote":"1° de beschermingszones type I: door het geheel der punten, vanwaar het water de putten, opvangplaatsen, enz. van het waterwingebied kan bereiken na een tijd die kleiner is dan 24 uur en met als minimale buitengrens voor deze zone, de grens van het waterwingebied;\n2° de beschermingszone type II, \"bacteriologische zone\": door het geheel der punten vanwaar het water de putten, opvangplaatsen, enz. van het waterwingebied kan bereiken na een tijd van minder dan zestig dagen, met als buitenste maximale grens een lijn, gelegen op 150 m voor artesische grondwaterwinningen en 300 m voor alle andere;"},{"id":"e15","sourceId":"flemish-water-catchment-delineation-decree-1985","passageId":"p-49095dc5291bd9b2a616870d","versionId":"1013094","quote":"3° de beschermingszone type III, \"chemische zone\": door het geheel der punten van het voedingsgebied van de grondwaterwinning, met voor freatische waterlagen als een buitenste grens, een lijn gelegen op maximum 2 000 m van de grens van het waterwingebied."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."}],"actor":{"text":"The operator of a classified storage of flammable liquids in fixed tanks or mobile containers.","evidenceIds":["e6","e16"]},"action":{"text":"Provides a bund with at least the minimum capacity for its location and type of storage.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Inside a water-catchment area or protection zone: total capacity of all tanks or containers.","evidenceIds":["e1"]},{"text":"Outside those zones: largest fixed tank, or for mobile containers 10% of the total but at least the largest container.","evidenceIds":["e2","e5"]},{"text":"Flammable liquids stored together with rubric 17 dangerous liquids in one bund follow the strictest rules.","evidenceIds":["e4"]},{"text":"Rubric 6.4 covers stores of 'brandbare vloeistoffen': liquids not labelled with a CLP hazard pictogram, and liquid fuels not labelled with GHS02, with a flash point above 60 °C up to 250 °C. Liquid fuels labelled GHS02 are classified under rubric 17.3 instead (diesel, gas oil, light heating oil and similar liquids with a flash point of 55 °C or more under rubric 17.3.2.1.1).","evidenceIds":["e9","e10","e11"]},{"text":"Water-catchment areas and protection zones are those delineated under the Flemish decree of 27 March 1985: a catchment area reaches at most 20 m beyond the catchment works; zone I covers points from which water reaches the catchment in under 24 hours; zone II ('bacteriological zone') under sixty days, at most 150 m (artesian) or 300 m (other catchments); zone III ('chemical zone') the recharge area, for phreatic aquifers at most 2,000 m from the catchment area.","evidenceIds":["e13","e14","e15"]}],"exceptions":[{"text":"Double-walled tanks with a permanent leak-detection system are not counted (outside protection zones).","evidenceIds":["e2"]},{"text":"A raised edge suffices if the operator's risk analysis shows a sufficiently high dynamic viscosity, such as extra heavy fuel oil.","evidenceIds":["e3"]}],"quantities":[{"text":"100% of all tanks (protection zones); 100% of the largest tank (fixed tanks elsewhere); 10% of the total but at least the largest container (mobile containers elsewhere).","evidenceIds":["e1","e2","e5"]},{"text":"Rubric 6.4 classes by total storage capacity: 200 l up to 50,000 l class 3 (except joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels serving a building used mainly as a dwelling); more than 50,000 l up to 5,000,000 l class 2; more than 5,000,000 l class 1. For comparison, rubric 17.3.2.1.1: 100 kg up to 20 tonnes class 3 (5 to 20 tonnes when serving a dwelling), more than 20 up to 500 tonnes class 2, more than 500 tonnes class 1.","evidenceIds":["e7","e8","e11","e12"]}],"limitations":["Research package rq-ebb1530eb4bac7ff75dc223fea48f096 (flemish-vlarem-ii-1995). Assigned passages p-9e61a5bce0b1ccc30e76113a, p-fda706a37f6bce5908d8dbc2; context passages p-3f709bf2fed2513da2c35910, p-bc30cc60d5c9a4cc6a569292.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.3.7 (version from 1 June 2015) as the current version, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Afdeling 5.6.1 applies to storage of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1, context passage p-3635f90ffdd36990cb507b64). Classification (phase-2 follow-up): annex 1 (classification list, version from 3 November 2026, Codex article versions 1553163 for rubrics 4-7.14 and 1553166 for rubrics 16-18.7, archived as readable per-rubric copies) is now quoted for rubrics 6.4 and 17.3.2.1.1; Codex shows no later or announced version of these parts on 9 December 2026. Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point as stated on its label or safety data sheet, which Flie does not know; whether a particular depot, yard or site tank is classified, and in which class, is not concluded here. The definition of 'brandbare vloeistoffen' sits under an art. 1.1.2 heading that names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3 but not section 5.6.1; reading it as the definition used by rubric 6.4 and section 5.6.1 rests on the rubric 17 note that sends liquid fuels without GHS02 to rubric 6.4. The art. 1.1.2 versions of 11 and 12 December 2026 leave these definitions unchanged (compared word for word with the saved copies on 10 December 2026); the version from 12 December 2026 is quoted. A GHS02-labelled diesel, gas oil or heating oil stored in the same depot falls under rubric 17.3.2.1.1, for which chapter 5.17 has its own rules (for example lk-a8c8df04 on bund capacity).","Phase-2 follow-up: the delineation decree of 27 March 1985 (flemish-water-catchment-delineation-decree-1985, arts. 19-20, Codex versions without a start date, no future version on 9 December 2026) gives the criteria only. Each zone is fixed for a named catchment by a separate government decision (art. 14) with its own maps, none of which is archived; Flie cannot tell whether a depot lies in a zone. The activities decree of the same date bans storing list I or II substances (including mineral oils and hydrocarbons) on or in the soil in zones II and III unless the hydrocarbon tank meets VLAREM II title II (see lk-95a32afc-74fa-4947-bb5d-29ad08132e4c). Art. 3.2.3.3 (lk-3743e9a6) applies art. 5.6.1.3.7 to existing storage only from 1 June 2018.","For Flie: relevant to a company's own depot and to installers of tanks, but only for fuels that are not GHS02-labelled (rubric 6.4). Corrected in the phase-2 follow-up: the earlier example 'diesel tanks' was too broad, because a GHS02-labelled diesel falls under rubric 17.3.2.1.1 and the matching bund rule of art. 5.17.4.3.7 (lk-a8c8df04). A depot checklist kept by the office could record bund capacity per storage; no computed compliance.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."]}
```

## lk-323308df-b344-4dbf-b49a-d8e89417c98a

- inputSha256: `b6b62a9faa577331cc455e8416d98bee0f440c4ba1632e99b8c39b17ed86e81a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-cd7a472c724eaf25867d4089 (context), flemish-vlarem-ii-1995/p-ce326a3f14c1d5a266fc4916 (cited), flemish-vlarem-ii-1995/p-c8a7cad1cb5727602dbde0f6 (cited), flemish-vlarem-ii-1995/p-5d664b78767ab5c1c0962a9c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-323308df-b344-4dbf-b49a-d8e89417c98a","kind":"definition","title":"VLAREM II art. 5.2.4.1.8 § 1, 6° (landfills for non-hazardous waste, category 2, version from 8 April 2024): rubble and demolition materials, except asbestos-containing waste, are among the wastes that may be landfilled on a category 2 landfill, without prejudice to arts. 5.2.4.1.2 § 1, 5.2.4.1.9 and 5.2.4.1.10","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ce326a3f14c1d5a266fc4916","versionStart":"2024-04-08","quote":"ART. 5.2.4.1.8. (vanaf 2024-04-08)\nCriteria voor stortplaatsen voor niet gevaarlijke afvalstoffen"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c8a7cad1cb5727602dbde0f6","versionStart":"2024-04-08","quote":"§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1, 5.2.4.1.9 en 5.2.4.1.10 kunnen op een stortplaats van categorie 2, bedoeld in subrubriek 2.3.6, b) van de indelingslijst, de volgende afvalstoffen van huishoudelijke of andere herkomst, worden gestort :"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c8a7cad1cb5727602dbde0f6","versionStart":"2024-04-08","quote":"6° puin, afbraakmaterialen met uitzondering van asbesthoudende afvalstoffen;"}],"actor":{"text":"Operator of a category 2 (non-hazardous waste) landfill.","evidenceIds":["e1","e2"]},"action":{"text":"May landfill rubble and demolition materials.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Subject to arts. 5.2.4.1.2 § 1, 5.2.4.1.9 and 5.2.4.1.10, which were not read for this proposition.","evidenceIds":["e2"]}],"exceptions":[{"text":"Asbestos-containing waste is excluded from this entry.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.2.4.1.8 is shown in its version 'vanaf 2024-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The acceptance criteria of §§ 3-7 (p-9d055d431b8d8f2c3f0bb942, p-4d9ff1a2717c69e3c47c508f, p-c40ae439b7fd1e9ca17adb41) and the permit of the landfill also apply; they were read but not restated.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-52a2bd62-f1d5-4e81-936a-6d323361d5db

- inputSha256: `a85b76e6ba8ea195e33e7e8ae61b0bcfdeaee0dc9da285904d886bd75b3543b0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-05b7d89811a3d764e95024c0 (context), flemish-vlarem-ii-1995/p-3e2fb30f90c3006e2632bb96 (cited), flemish-vlarem-ii-1995/p-0a70006077381400491dd36a (cited), flemish-vlarem-ii-1995/p-b2073d57f1d0056cee6f823c (context), flemish-vlarem-ii-1995/p-35bf070b6c2e1ac38e76325c (context), flemish-vlarem-ii-1995/p-654eebffec521060ae1db62e (cited), flemish-vlarem-ii-1995/p-8337f0e2d46dbcbea100eb05 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52a2bd62-f1d5-4e81-936a-6d323361d5db","kind":"obligation","title":"VLAREM II annex 4.2.5.1 (version from 1 October 2019), applied by art. 4.2.5.1.1, § 1: flow meter, calibration and logbook for a control installation on a closed discharge","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3e2fb30f90c3006e2632bb96","versionStart":"2019-10-01","quote":"Behalve waar aangetoond wordt dat het technisch niet mogelijk is, wordt in een inductieve magnetische debietmeter voorzien:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3e2fb30f90c3006e2632bb96","versionStart":"2019-10-01","quote":"Dat houdt een fabriekskalibratie en minimaal een tweejaarlijkse controle in."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3e2fb30f90c3006e2632bb96","versionStart":"2019-10-01","quote":"De exploitant houdt een technisch dossier en een logboek per debietsmeter, conform de voormelde code van goede praktijk, ter inzage voor de toezichthouder en de Vlaamse Milieumaatschappij. Dat technisch dossier en logboek moeten uiterlijk op 1 juli 2020 beschikbaar zijn;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3e2fb30f90c3006e2632bb96","versionStart":"2019-10-01","quote":"c) waarvan de meetfout van de gecontroleerde debietmeter niet meer dan 5% mag bedragen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0a70006077381400491dd36a","versionStart":"2019-10-01","quote":"1) die toelaat gedurende ten minste vier dagen autonoom mengmonsters van ten minste 6 liter per dag samen te stellen en dit proportioneel met het debiet van het geloosde afvalwater;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"- voor debieten > 2 m3/uur of > 20 m3/dag: de plaatsing van een meetgoot (bij voorkeur) volgens de in bijlage 4.2.5.1. bij dit besluit gevoegde omschrijving en gestelde eisen of een andere evenwaardige meetmogelijkheid;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"- voor debieten > 50 m3/uur (lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat) of > 100 m3/uur (lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat): de plaatsing van debietsmeet- en bemonsteringsapparatuur"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit dient deze controle-inrichting vanaf de hierna vermelde debieten bovendien te beantwoorden aan de volgende eisen:"}],"actor":{"text":"Operator with a wastewater control installation on a closed discharge.","evidenceIds":["e1","e3"]},"action":{"text":"Provide an inductive magnetic flow meter, have it factory-calibrated and checked at least every two years, and keep a technical file and logbook per flow meter available for inspection.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Unless the environmental permit says otherwise, art. 4.2.5.1.1, § 1 (version from 23 February 2017) applies the annex: a measuring flume (preferably) per annex 4.2.5.1, or another equivalent measuring arrangement, above 2 m3 an hour or 20 m3 a day of industrial wastewater, and flow-measuring and sampling equipment per the annex above 50 m3 an hour (with hazardous substances) or 100 m3 an hour (without).","evidenceIds":["e8","e6","e7"]},{"text":"Applies to control installations on a closed discharge.","evidenceIds":["e1"]}],"exceptions":[{"text":"No inductive magnetic flow meter where it is shown to be technically impossible.","evidenceIds":["e1"]}],"timing":[{"text":"Technical file and logbook available by 1 July 2020 at the latest.","evidenceIds":["e3"]},{"text":"Minimum check every two years.","evidenceIds":["e2"]}],"quantities":[{"text":"Maximum measuring error 5%.","evidenceIds":["e4"]},{"text":"Sampling equipment able to compose flow-proportional composite samples of at least 6 litres a day autonomously for at least four days.","evidenceIds":["e5"]}],"limitations":["The annual check and sealing during a sampling campaign for the wastewater levy, and the corrective actions after a measuring error above 5%, are in the same passage but not separately analysed here.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists art. 4.2.5.1.1 and annex 4.2.5.1 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","Art. 4.2.5.1.1 is read here only for how it applies the annex; its thresholds are in lk-413fa5a9. Whether a construction site's discharge (for example of dewatering water) needs such an installation depends on that article and the environmental permit, and is not established here. The register entries are the environmental permit conditions (REG-21d350fa) and, for discharges of pumped water, water management (REG-d6256ca1).","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-5379f79a-2bd4-41c3-974c-2ca275a7f689

- inputSha256: `4debb6d5bd7fd5aa4d673c1c2b08ad924c23a2ca6a0ccd1b364e004d10dbe57d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d825012be23839c412b939f0 (cited), flemish-vlarem-ii-1995/p-8790b82c208fcbcf94ab877b (cited), flemish-vlarem-ii-1995/p-79f175108f9c193f6e2fa49d (cited), flemish-vlarem-ii-1995/p-da569a922f88b1773fe8e3f6 (cited), flemish-vlarem-ii-1995/p-5aa6d5319b61d86b85815926 (context), flemish-vlarem-ii-1995/p-4aeaca627ce4744b4b4277bc (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-3fa0e166a226a0e54c523dab (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5379f79a-2bd4-41c3-974c-2ca275a7f689","kind":"threshold","title":"Flemish VLAREM II art. 5.6.1.2.1 (flammable liquids in underground tanks, rubric 6.4): tanks are protected as far as possible against mechanical damage and corrosion; a tank is at least 3 m from the boundaries of third-party parcels (1 m for a tank that is not part of a dispensing installation), 2 m from basements and 0.75 m from walls of the operator's own buildings, and 0.5 m from other tanks; empty tanks are secured against uplift where flooding or high water is a risk","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8790b82c208fcbcf94ab877b","versionStart":"2015-06-01","quote":"§2. De afstand tussen de houder en de grenzen van de percelen van derden bedraagt ten minste drie meter."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8790b82c208fcbcf94ab877b","versionStart":"2015-06-01","quote":"De afstand tussen de houder en de kelderruimte van eigen bedrijfsgebouwen, bedraagt ten minste twee meter. De afstand tussen de houder en de muur van eigen bedrijfsgebouwen bedraagt ten minste 0,75 meter. De onderlinge afstand tussen de houders bedraagt ten minste 0,5 meter."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8790b82c208fcbcf94ab877b","versionStart":"2015-06-01","quote":"De afstand tussen de houder voor brandbare vloeistoffen die geen deel uitmaken van een verdeelinstallatie, en de grenzen van de percelen van derden bedraagt ten minste 1 meter."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d825012be23839c412b939f0","versionStart":"2015-06-01","quote":"§1. De vereiste maatregelen worden getroffen om de houders maximaal tegen mechanische beschadiging en corrosie te beschermen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-79f175108f9c193f6e2fa49d","versionStart":"2015-06-01","quote":"§3. Bij gevaar voor overstroming of hoge waterstand worden de nodige voorzieningen aangebracht om te beletten dat de ledige houders zouden worden opgelicht."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da569a922f88b1773fe8e3f6","versionStart":"2015-06-01","quote":"ART. 5.6.1.2.1. (vanaf 2015-06-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e9","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:\n17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-979e99f35465cf5f126c90a1","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3\n17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*\n17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*"}],"actor":{"text":"The operator of a classified storage of flammable liquids in underground tanks. The article is worded in the passive and names no addressee; a contractor placing such a tank carries it out in practice.","evidenceIds":["e6"]},"action":{"text":"Places underground tanks at the minimum distances and protects them against damage, corrosion and uplift.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"The 1 m distance to third-party boundaries applies to a tank for flammable liquids that is not part of a dispensing installation; otherwise 3 m.","evidenceIds":["e1","e3"]},{"text":"Anti-uplift provisions are needed where there is a risk of flooding or high water.","evidenceIds":["e5"]},{"text":"Rubric 6.4 covers stores of 'brandbare vloeistoffen': liquids not labelled with a CLP hazard pictogram, and liquid fuels not labelled with GHS02, with a flash point above 60 °C up to 250 °C. Liquid fuels labelled GHS02 are classified under rubric 17.3 instead (diesel, gas oil, light heating oil and similar liquids with a flash point of 55 °C or more under rubric 17.3.2.1.1).","evidenceIds":["e9","e10","e11"]}],"quantities":[{"text":"Minimum distances: 3 m (or 1 m) to third-party parcel boundaries, 2 m to basements of own buildings, 0.75 m to walls of own buildings, 0.5 m between tanks.","evidenceIds":["e1","e2","e3"]},{"text":"Rubric 6.4 classes by total storage capacity: 200 l up to 50,000 l class 3 (except joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels serving a building used mainly as a dwelling); more than 50,000 l up to 5,000,000 l class 2; more than 5,000,000 l class 1. For comparison, rubric 17.3.2.1.1: 100 kg up to 20 tonnes class 3 (5 to 20 tonnes when serving a dwelling), more than 20 up to 500 tonnes class 2, more than 500 tonnes class 1.","evidenceIds":["e7","e8","e11","e12"]}],"limitations":["Research package rq-3bbb36bcb5d1053d4266ad364c46e1cb (flemish-vlarem-ii-1995). Assigned passages p-da569a922f88b1773fe8e3f6, p-8790b82c208fcbcf94ab877b; context passages p-d825012be23839c412b939f0, p-79f175108f9c193f6e2fa49d.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.2.1 (version from 1 June 2015) as the current version, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Subsection 5.6.1.2 is headed 'Opslag van brandbare vloeistoffen in ondergrondse houders' in the archived table of contents; the distances are for underground tanks, not above-ground ones. Afdeling 5.6.1 applies to storage of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1, context passage p-3635f90ffdd36990cb507b64). Classification (phase-2 follow-up): annex 1 (classification list, version from 3 November 2026, Codex article versions 1553163 for rubrics 4-7.14 and 1553166 for rubrics 16-18.7, archived as readable per-rubric copies) is now quoted for rubrics 6.4 and 17.3.2.1.1; Codex shows no later or announced version of these parts on 9 December 2026. Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point as stated on its label or safety data sheet, which Flie does not know; whether a particular depot, yard or site tank is classified, and in which class, is not concluded here. The definition of 'brandbare vloeistoffen' sits under an art. 1.1.2 heading that names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3 but not section 5.6.1; reading it as the definition used by rubric 6.4 and section 5.6.1 rests on the rubric 17 note that sends liquid fuels without GHS02 to rubric 6.4. The art. 1.1.2 versions of 11 and 12 December 2026 leave these definitions unchanged (compared word for word with the saved copies on 10 December 2026); the version from 12 December 2026 is quoted. A GHS02-labelled diesel, gas oil or heating oil stored in the same depot falls under rubric 17.3.2.1.1, for which chapter 5.17 has its own rules (for example lk-a8c8df04 on bund capacity).","Phase-2 follow-up: arts. 5.6.1.2.2, 5.6.1.2.4, 5.6.1.2.5, 5.6.1.2.8 and 5.6.1.2.11-13 (versions from 1 January 2025, current in Codex on 9 December 2026) are present in the archive but only their headings were looked at; arts. 5.6.1.2.6-5.6.1.2.7 (construction check, checks before placement and first use) and 5.6.1.2.9-5.6.1.2.10 (certificate and filling label, lk-6fdadc6a-677f-4814-8051-e6d010cd6126) were read. Leak detection and periodic inspection intervals were not claimed.","For Flie: a ground-works or installation contractor placing an underground tank could keep a placement checklist with these distances as the office's own template; Flie must not compute compliance from site plans.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."]}
```

## lk-5630dae9-fb04-44e4-a604-4a86e2547154

- inputSha256: `5eeb04290351b141e80d84f7b3de9d270654ee23e40d10fb5257c8008afdab7f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5ef0f9cb87f2c7ba81c400bb (context), flemish-vlarem-ii-1995/p-5ef7d08ee68abe7d7e244711 (cited), flemish-vlarem-ii-1995/p-f6b6cfb847d5c7632289f520 (context), flemish-vlarem-ii-1995/p-932f3fe31ae03908c22a466d (context), flemish-vlarem-ii-1995/p-f29cdfa6390b49635705acd0 (cited), flemish-vlarem-ii-1995/p-6148294db56429603348ce44 (context), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (cited), flemish-vlarem-ii-1995/p-2f3a8665f4e0fdefa9d18311 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5630dae9-fb04-44e4-a604-4a86e2547154","kind":"obligation","title":"VLAREM II annex 5.2.1.7 (version from 1 October 2019), applied by art. 5.2.1.7, § 6: waste types a classified waste installation stores under cover, unless the permit says otherwise or the wastewater is treated in its own plant","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef7d08ee68abe7d7e244711","versionStart":"2019-10-01","quote":"Bijlage 5.2.1.7. Lijst van afvalstoffen die ter voorkoming van hemelwaterverontreiniging overdekt worden opgeslagen"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef7d08ee68abe7d7e244711","versionStart":"2019-10-01","quote":"1° niet-uitgelekte ongereinigde verpakkingen of vaten, met uitzondering van gebaald PMD/P+MD of gesloten PMD/P+MD-zakken in een container"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef7d08ee68abe7d7e244711","versionStart":"2019-10-01","quote":"4° afgedankte elektrische en elektronische apparatuur"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef7d08ee68abe7d7e244711","versionStart":"2019-10-01","quote":"9° afgedankte batterijen en accu’s"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef7d08ee68abe7d7e244711","versionStart":"2019-10-01","quote":"11° afgedankte oliefilters, oliehoudende poetsdoeken, gebruikt absorptiemateriaal"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f29cdfa6390b49635705acd0","versionStart":"2022-11-26","quote":"Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of tenzij het afvalwater gezuiverd wordt via een eigen waterzuiveringsinstallatie worden de afvalstoffen in de lijst, vermeld in bijlage 5.2.1.7, die bij dit besluit is gevoegd, overdekt opgeslagen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f29cdfa6390b49635705acd0","versionStart":"2022-11-26","quote":"Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden de verplichtingen, vermeld in het eerste lid, vanaf 1 oktober 2022."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-516a3862efc1c268a557b9e6","versionStart":"2014-10-04","quote":"De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet"}],"actor":{"text":"Operator of a classified waste installation subject to article 5.2.1.7.","evidenceIds":["e1","e6"]},"action":{"text":"Store the listed waste types under cover to prevent contamination of rainwater, including undrained uncleaned packaging or drums, waste electrical and electronic equipment, batteries, oil filters, oily rags and used absorbents.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Art. 5.2.1.7, § 6 (version from 26 November 2022) requires the listed waste to be stored under cover.","evidenceIds":["e6"]},{"text":"Applies to the waste types on the list of annex 5.2.1.7.","evidenceIds":["e1"]}],"exceptions":[{"text":"Baled PMD/P+MD or closed PMD/P+MD bags in a container are excluded from item 1°.","evidenceIds":["e2"]},{"text":"Not where the environmental permit says otherwise, or where the wastewater is treated in the installation's own treatment plant.","evidenceIds":["e6"]},{"text":"Art. 5.2.1.1, § 3 exempts the storage of waste at the installation where it is produced from the conditions on acceptance, work plan and installation and infrastructure; art. 5.2.1.7 sits under the heading 'De uitbating' (operation), so whether that exemption reaches it is not settled by the text.","evidenceIds":["e8"]}],"timing":[{"text":"For installations permitted before 1 October 2019 the obligation applies from 1 October 2022.","evidenceIds":["e7"]}],"limitations":["Chapter 5.2 applies to installations in rubric 2 of the classification list (waste). Whether a contractor's own yard or container park is such a classified waste installation is not established here; the register entry is the environmental permit and waste conditions (REG-21d350fa).","The full list has twelve items (also metal turnings, transformers and capacitors, motors, oil-pressure and lead-sheathed cables, toner and shock absorbers); only some are quoted.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists art. 5.2.1.7 and annex 5.2.1.7 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d

- inputSha256: `aeb1c93611b20154e28ab5e88d15f4833151d817dee54a2928613b0581b61646`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (context), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (cited), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (cited), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (context), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (cited), flemish-vlarem-ii-1995/p-3fafaac3c3276ca2d8722b8b (cited), flemish-vlarem-ii-1995/p-de0cff12491d34fb83946353 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context), flemish-integral-water-policy-decree-2018-codified/p-3b84570554dbd2835884b4b0 (context), flemish-integral-water-policy-decree-2018-codified/p-638b4e6340bf9254e701d353 (cited), flemish-integral-water-policy-decree-2018-codified/p-e00d013f49a9c02a4fff279b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d","kind":"obligation","title":"Dewatering cascade for building-site dewatering (VLAREM II art. 5.53.6.1.3 §§ 1, 4 and 5, version from 8 April 2025, subrubric 53.2): the operator applies a cascade in order of priority (1 limit the pumped volume or return it to the ground, 2 useful use, 3 discharge into surface water, an artificial rainwater drain or the rainwater part of a separate sewer, 4 discharge into the public sewer); water not returned to the ground or used goes to surface water or a rainwater drain unless these cannot be reached with best available techniques; the public sewer is allowed only if no other way is possible with best available techniques, not where a rainwater drain or surface water can be reached via public land with a pipe of at most 200 m from the pump (unless the permit says otherwise), above 10 m³ an hour only into a sewer connected to a sewage treatment plant with the plant operator's express consent, and the discharge must not cause flooding for third parties","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"Het netto onttrokken volume bemalingswater wordt maximaal beperkt of maximaal weer in de ondergrond gebracht, telkens door gebruik te maken van de beste beschikbare technieken."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d44f5903010f804aab1e814","versionStart":"2025-04-08","quote":"Het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt of nuttig hergebruikt kan worden, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fafaac3c3276ca2d8722b8b","versionStart":"2025-04-08","quote":"Lozing op een openbare riolering is alleen toegestaan als het conform de beste beschikbare technieken niet mogelijk is om zich op een andere manier van dat water te ontdoen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fafaac3c3276ca2d8722b8b","versionStart":"2025-04-08","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag bemalingswater niet geloosd worden in de openbare riolering als via openbaar domein een kunstmatige afvoer voor hemelwater of oppervlaktewater bereikt kan worden door een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fafaac3c3276ca2d8722b8b","versionStart":"2025-04-08","quote":"Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fafaac3c3276ca2d8722b8b","versionStart":"2025-04-08","quote":"De lozing van het bemalingswater veroorzaakt geen wateroverlast voor derden."},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en"},{"id":"e16","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3"},{"id":"e17","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2"},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2"},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1"},{"id":"e20","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen"},{"id":"e21","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling."},{"id":"e22","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en"},{"id":"e23","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-638b4e6340bf9254e701d353","versionStart":"2023-01-23","quote":"Het saneringscontract heeft betrekking op de sanering van het geloosde afvalwater dat afkomstig is uit de normale bedrijfsactiviteiten, vermeld in de omgevings- of lozingsvergunning of dat afkomstig is uit een bronbemaling waarvoor een schriftelijke toelating van de Vennootschap verkregen werd overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem."}],"actor":{"text":"The operator of a dewatering classified under subrubric 53.2 (dewatering technically necessary for works or for laying utilities); who that is on a site (the contractor, a dewatering company or the client) depends on the permit or notification.","evidenceIds":["e1","e13"]},"action":{"text":"Applies the dewatering cascade in order of priority and discharges dewatering water that is not returned to the ground or usefully used into surface water, an artificial rainwater drain or the rainwater part of a separate sewer, using the public sewer only as the last step under the conditions of § 5.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"Step 1 is limiting the net pumped volume as far as possible or returning it to the ground, using best available techniques.","evidenceIds":["e3","e7"]},{"text":"Discharge into surface water, an artificial rainwater drain or the rainwater part of a separate sewer applies to water not returned to the ground or usefully used, unless these cannot be reached with best available techniques.","evidenceIds":["e5","e8"]},{"text":"Discharge into the public sewer is allowed only if, with best available techniques, there is no other way to dispose of the water.","evidenceIds":["e6","e9"]},{"text":"Subrubric 53.2 classes (net pumped volume per classified installation or activity): up to 30,000 m³ class 3; more than 30,000 m³ up to 180,000 m³ class 3 if the lowering stays within 4 m below ground level and at most 1,000 m³ a day is pumped, class 2 above 1,000 m³ a day or where the lowering exceeds 4 m for at least part of the dewatering; more than 180,000 m³ class 1.","evidenceIds":["e13","e14","e15","e22","e16","e17","e18","e19"]},{"text":"Context from the integral water policy decree (art. 2.6.2.1 § 1): the Vennootschap concludes a sanitation contract that covers waste water from a bronbemaling for which its written permission was obtained under VLAREM II art. 5.53.6.1.1 § 2; the permission precedes the contract and is not the contract itself.","evidenceIds":["e23"]}],"exceptions":[{"text":"Unless the environmental permit says otherwise, dewatering water may not go into the public sewer where an artificial rainwater drain or surface water can be reached via public land with a pipe of at most 200 m from the dewatering pump.","evidenceIds":["e10"]},{"text":"Rubric 53 does not classify, outside protection zone type III, a dewatering technically necessary for works or utilities pumping less than 1,000 m³ a day and less than 10,000 m³ a year with a lowering of at most four metres for at most fourteen days after start-up; this subsection then does not apply through subrubric 53.2.","evidenceIds":["e20","e21"]}],"quantities":[{"text":"Public sewer: at most a 200 m pipe via public land to a rainwater drain or surface water excludes the sewer (unless the permit says otherwise).","evidenceIds":["e10"]},{"text":"More than 10 m³ an hour into the public sewer only where it is connected to a sewage treatment plant and with the plant operator's express consent.","evidenceIds":["e11"]},{"text":"No flooding for third parties from the discharge.","evidenceIds":["e12"]}],"limitations":["P1-079 phase 2 follow-up (9 December 2026), not an assigned passage: art. 6.2.2.1.2 § 5 (lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac) makes the discharge of dewatering water depend on this cascade. Passages p-284b0a5087c1acc8ee9a0d63 (art. 5.53.6.1.1), p-2cafc00278df0126aa3c5101, p-fb9904cf6cac8210dfd71c00, p-2d44f5903010f804aab1e814, p-3fafaac3c3276ca2d8722b8b (art. 5.53.6.1.3) and p-616080d736b9a0de54f47319 (rubric 53, per-rubric source since round 3). Round 3 (10 December 2026) added art. 2.6.2.1 of the integral water policy decree (p-638b4e6340bf9254e701d353).","Force (P1-079 phase 2, 9 December 2026): the archive shows this version of art. 5.53.6.1.3 (from 8 April 2025) as current; phase 1 found that every current-version heading of the copy matches the Codex Vlaanderen consolidation on 9 December 2026 and Codex lists no future version of this article. Official Gazette amending decrees not read, and the authentic Gazette text was not checked. Art. 5.53.6.1.1 (scope) is also a version from 8 April 2025. Round 3 (10 December 2026): the decree that produced the version from 8 April 2025 is not named in the archived copy and is not saved; none of the three amending decrees saved on main (industrial emissions and air quality, both 1 October 2026; chemical waste gas, 12 September 2025) amends this article.","Rubric 53 is cited from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 (Codex article version 1553171, annex 1 'Rubriek 46 tot 56.2', from 3 November 2026 to 25 September 2027, passage p-616080d736b9a0de54f47319); until round 3 (10 December 2026) it was read from the old plain-text copy of VLAREM II (p-e81a5ebb6b77c37ef6410193), whose quoted wording is the same. The following version, from 26 September 2027 (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26, Codex article version 1517813, FUTURE_EFFECTIVE, passages p-2401220003f4a1da2fe91e35 and p-f912e455fc910fd6a3557208), the only future version Codex listed on 10 December 2026, was compared line by line with the current one: it changes only subrubric 53.3 (drainage: 3° split into a) near a habitat directive area, class 2, and b) other, class 3; 4° covers all other drainage near the protected areas it names instead of only new drainage), and every rubric 53 quote here occurs unchanged in it, so the rubric 53 exceptions and the subrubric 53.2 thresholds read the same from 26 September 2027 unless a later amendment changes them. The version from 3 November 2026 follows the Flemish government decree of 1 October 2026 on industrial emissions (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, art. 41, from 3 November 2026): in rubric 53 it only removes ', 53.9' from 53.3, repeals 53.9 and removes the letter P from column 6 of 53.11 (198° to 200°, passage p-02e49d3263ad2bafba30f754), and for the whole list it renames column 6 and repeals column 7 (art. 41, 1° and 2°, p-817670bd7e2c3b9626974007, with art. 40 for the legend); rubric 53's exceptions and subrubric 53.2 are not named in it.","Not claimed: the quality conditions for returning water to the ground, and the duties to return part of the water for building pits active longer than thirty days where an infiltration facility can be reached within 200 m (500 m for class 1 pits active longer than six months) and to return at least 75% where the lowering exceeds six metres (§ 2, with a transitional exemption for activities permitted before 1 July 2025 and started by 31 December 2026); the conditions for useful use, signage and tapping hours (§ 3); and the flow-meter, observation-well and pump-control duties of art. 5.53.6.1.2. These deserve their own propositions.","The subsection on dewatering of constructions and grounds (subrubric 53.5, art. 5.53.6.1/1.3) has a similar cascade without the 200 m sewer rule; it is not claimed here.","Plant operator's consent and the sanitation contract (round 3, 10 December 2026): art. 2.6.2.1 of the integral water policy decree as coordinated on 15 June 2018 (flemish-integral-water-policy-decree-2018-codified, version from 23 January 2023, passages p-638b4e6340bf9254e701d353 and p-e00d013f49a9c02a4fff279b) has the Vennootschap of art. 2.6.1.1.1 (which the 2014 decree names as nv Aquafin) conclude a sanitation contract with the operator at the operator's request or where the permit imposes one; the contract covers the treatment of waste water from a 'bronbemaling' for which a written permission (schriftelijke toelating) of the Vennootschap was obtained under VLAREM II art. 5.53.6.1.1 § 2, and § 2, 3° requires the water to be covered by a permit or by such a permission. What the text shows: the permission and the contract are two different things, the permission coming first and the contract covering the treatment of the water discharged under it, so the consent is not itself the sanitation contract. What it does not show: the current art. 5.53.6.1.1 (version from 8 April 2025, quoted as e1 in lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d) has a single paragraph on scope and no § 2; the consent is now in art. 5.53.6.1.3 § 5 and art. 6.2.2.1.2 § 5 as the 'uitdrukkelijke toelating van de exploitant van die installatie'. The water-decree version predates that change, so whether its reference now means that express consent, and whether the plant operator is always the Vennootschap, is not stated in the texts read. The 2014 decree on discharging industrial wastewater onto a public sewage treatment plant (flemish-sewage-plant-discharge-decree-2014) defines 'bronbemaling' as subrubric 53.2 dewatering (art. 1, 18°, p-c19928d3461a2b074766f8d5) and lists what an application to nv Aquafin for a sanitation contract for a bronbemaling contains: the operator's identification, location, estimated flow, make and serial number of the flow meters, start and end date and the acknowledgement of the notification (art. 22, p-e37d94f053dd73f3715687cc).","The older hierarchy of art. 6.2.1.2 § 3 quoted in lk-7016b71a-2f4a-42a2-af92-000000000036 (another batch) differs from this cascade and is repealed: art. 197 of the Flemish government decree of 23 December 2011 (flemish-environment-technical-update-decree-2011-12-23, passage p-44b50ab7535ae4b0a658377d) repeals section 6.2.1, from 31 March 2012 according to Codex; see lk-a0aeede0-3e44-43cd-99b8-f90a41631124.","The text uses the passive voice; 'operator' is taken from the classified-activity regime (the permit or notification holder) and was not checked against the permit.","For Flie: a site with dewatering could carry company-entered data on the cascade step used, the discharge point, the pipe distance to the nearest rainwater drain or surface water as the company measured it, and the reference of the plant operator's consent. Flie must not decide that water is non-polluted, that a step of the cascade was impossible, that a discharge meets the limits or that consent was obtained; it may keep what the company enters and show the text as unvalidated research.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506

- inputSha256: `c3ae808e27f16240029fca90eefbd8514aed4f8fab0b10d277fecb100b78a9ac`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-675569884d4b840d086c4d44 (context), flemish-vlarem-ii-1995/p-dd3808e7ed91887bf250ed8b (cited), flemish-vlarem-ii-1995/p-c2e5a875ecacf82f577f2af0 (context), flemish-vlarem-ii-1995/p-9e6f5f0d0737485fcb5bdd6c (context), flemish-vlarem-ii-1995/p-ab5c9999bcfb83604d2c17bd (cited), flemish-vlarem-ii-1995/p-475c7bf15ca2c448428309a1 (context), flemish-vlarem-ii-1995/p-8e28970887ce9e132c77c25c (context), flemish-vlarem-ii-1995/p-975a0b4392c452bc6cb30d90 (cited), flemish-vlarem-ii-1995/p-46ffed6ad9bb343092fc0168 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506","kind":"threshold","title":"VLAREM II annex 1, classification list, rubric 3.8 (version from 3 November 2026): discharging dewatering water from a dewatering classified in rubric 53.1, 1°, 53.2 or 53.5 is not classified when the water contains no annex 2C hazardous substances above the assessment values, when it contains none above ten times those values and at most 1000 m³ a day for a dewatering of at most six months, when it is not potentially polluted water at most 1000 m³ a day for at most six months, or when it is not potentially polluted water at most 1000 m³ a day for public line infrastructure for the duration of the works; otherwise discharge up to 2500 m³ a day is class 3 for a dewatering of at most twelve months within the concentration limits and class 2 for other dewaterings, and above 2500 m³ a day class 1","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd3808e7ed91887bf250ed8b","versionStart":"2026-11-03","quote":"Art. Rubriek 2.3.4.2. tot 3.7. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"3.8 | | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit, met een maximaal debiet van 1000 m³ per dag bij een bemaling met een duur van maximaal zes maanden;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling van maximaal zes maanden;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"| 1° | met een geloosd debiet van maximaal 2500 m³ per dag"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"| | a) afkomstig van een bemaling met een duur van maximaal twaalf maanden, en de concentraties aan gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, zijn lager of gelijk aan 1) voor de prioritair gevaarlijke stoffen: de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit , en 2) voor de overige gevaarlijke stoffen tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit | 3"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"| | b) afkomstig van een andere bemaling dan de bemaling, vermeld in 1°, a) | 2 | M, T"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"| 2° | met een geloosd debiet van meer dan 2500 m³ per dag | 1 | M, T"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-975a0b4392c452bc6cb30d90","versionStart":"2026-11-03","quote":"| h) | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-975a0b4392c452bc6cb30d90","versionStart":"2026-11-03","quote":"2. | De hierna vermelde inrichtingen zijn niet ingedeeld:"}],"actor":{"text":"A contractor or dewatering company that discharges dewatering water (bemalingswater) from a construction-site or other dewatering classified in rubric 53.1, 1°, 53.2 or 53.5, with or without a wastewater treatment installation.","evidenceIds":["e2"]},"action":{"text":"Classifies the discharge of the dewatering water, including any treatment installation, under rubric 3.8 according to its hazardous-substance content, daily flow and the duration of the dewatering.","evidenceIds":["e2","e7","e8","e9","e10"]},"conditions":[{"text":"Up to 2500 m³ a day: class 3 when the dewatering lasts at most twelve months and hazardous substances of annex 2C stay at or below the assessment values of art. 4.2.9.1 § 3, 4° (priority hazardous substances) or ten times those values (other hazardous substances); class 2 (M, T) for any other dewatering.","evidenceIds":["e7","e8","e9"]},{"text":"More than 2500 m³ a day: class 1 (M, T).","evidenceIds":["e10"]}],"exceptions":[{"text":"Not classified: water without annex 2C hazardous substances above the assessment values.","evidenceIds":["e3"]},{"text":"Not classified: water without hazardous substances above ten times the assessment values, at most 1000 m³ a day, dewatering of at most six months.","evidenceIds":["e4"]},{"text":"Not classified: dewatering water other than potentially polluted dewatering water, at most 1000 m³ a day, dewatering of at most six months.","evidenceIds":["e5"]},{"text":"Not classified: dewatering water other than potentially polluted dewatering water, at most 1000 m³ a day, for building public line infrastructure, for the duration of the works.","evidenceIds":["e6"]},{"text":"Under remark 2, h), to rubric 3 as a whole, the discharge of dewatering water that is excepted in rubric 53 is not classified.","evidenceIds":["e12","e11"]}],"timing":[{"text":"Duration thresholds of six and twelve months of dewatering; for public line infrastructure, the duration of the works.","evidenceIds":["e4","e5","e6","e8"]},{"text":"Rubric block shown with a version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Flow thresholds of 1000 m³ a day (exclusions) and 2500 m³ a day (class 3 or 2 versus class 1).","evidenceIds":["e4","e5","e6","e7","e10"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the rubric block is headed 'Art. Rubriek 2.3.4.2. tot 3.7. (vanaf 2026-11-03)'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","Rubric 3.8 follows the block heading 'Art. Rubriek 2.3.4.2. tot 3.7.', although its number lies outside that range. This is the publisher's block name, not an extraction fault: the separate copy of the same article version (flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03) also holds rubric 3.8 after 3.7, with the same wording and classes. Which dewaterings rubric 53 excepts was not read here. The definition of potentially polluted dewatering water and the assessment values are in art. 1.1.2 and art. 4.2.9.1 § 3 (see the definition proposition of this batch and lk-ec4a8a8a-9b68-46b4-964a-097304c5c578); the dewatering itself is classified separately under rubric 53. 'lijninfrastructuur met openbaar karakter' is not defined in this passage.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be

- inputSha256: `5e53a6bce82af96907e7acd519345202a6e8003644c82d38a2261cbb4ba8e55f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5de6622e78f87d177e2373dd (context), flemish-vlarem-ii-1995/p-20c18d93c7eb9423bb9dad51 (cited), flemish-vlarem-ii-1995/p-d0b761213e52dbe9459354ca (cited), flemish-vlarem-ii-1995/p-a212a2242eb578072d9cc995 (cited), flemish-vlarem-ii-1995/p-b6ab68ec5b9a37883d709caf (context), flemish-vlarem-ii-1995/p-a13f0d5d316d3e7889767ba3 (context), flemish-vlarem-ii-1995/p-be34f758add79b8a9acbefd7 (cited), flemish-vlarem-ii-1995/p-f944a07956ca007ccff8f119 (cited), flemish-vlarem-ii-1995/p-fcef8027ca7ba6b9d12538aa (cited), flemish-vlarem-ii-1995/p-04520f92d1dcb01a7a7d1822 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be","kind":"deadline","title":"VLAREM II arts. 5.6.1.2.8 §§ 1-2 and 5.17.4.2.8 §§ 1-2 (underground tanks for flammable and dangerous liquids, versions from 1 January 2025): the installation undergoes a limited inspection at least every year inside water-catchment areas and protection zones and every two years elsewhere, and, except for reinforced thermosetting plastic tanks, a general inspection at least every ten years inside those zones and every fifteen years elsewhere; for tanks built from 1 January 2025 also at least every 50% of the calculated or expected service life under annex 5.17.2, whichever is shortest","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-20c18d93c7eb9423bb9dad51","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.8. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0b761213e52dbe9459354ca","versionStart":"2025-01-01","quote":"§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden, wordt de installatie onderworpen aan een beperkt onderzoek. Dat beperkte onderzoek omvat de volgende elementen als die relevant zijn:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0b761213e52dbe9459354ca","versionStart":"2025-01-01","quote":"1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit of het verslag van de controle op de bouw, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;\n2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling;\n3° de controle op de aanwezigheid van water en slib in de enkelwandige houder voor vloeibare brandstoffen (bijlage 5.17.4),voor zover mogelijk en zonder dat de houder daarvoor dient blootgelegd. Bij materiële onmogelijkheid deze controle uit te voeren, wordt een dichtheidsbeproeving, conform artikel 5.6.1.2.8, §2, 5°, uitgevoerd;\n4° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder (bijlage 5.17.4);\n5° een onderzoek van de staat van de uitwendige zichtbare delen van de houder, de afsluiters, leidingen, pompen, en andere;\n6° de controle op de doeltreffendheid van de eventuele aanwezige kathodische bescherming of corrosiemonitoring;\n7° de controle op de doeltreffendheid en de goede werking van het lekdetectiesysteem;\n8° een dichtheidsbeproeving conform punt 5° van paragraaf 2 van dit artikel op de houders, vermeld in artikel 5.6.1.2.11, §5.\n9° een onderzoek naar de doeltreffendheid en de goede werking van de koolwaterstofafscheider."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a212a2242eb578072d9cc995","versionStart":"2025-01-01","quote":"§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:\n1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;\n2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a212a2242eb578072d9cc995","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid wordt de installatie onderworpen aan een algemeen onderzoek tijdens de kortste van de volgende de periodes voor alle houders die gebouwd zijn vanaf 1 januari 2025:\n1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;\n2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen;\n3° ten minste om een periode van 50% van de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a212a2242eb578072d9cc995","versionStart":"2025-01-01","quote":"Het algemene onderzoek, vermeld in het eerste en tweede lid, omvat al de volgende elementen:\n1° het beperkte onderzoek, vermeld in paragraaf 1;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a212a2242eb578072d9cc995","versionStart":"2025-01-01","quote":"5° een dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders en niet toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar niet-dichte tanks of waarbij de kwaliteitstoestand en de resterende minimale levensduur bepaald worden, uitgevoerd conform een code van goede praktijk en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be34f758add79b8a9acbefd7","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.8. (vanaf 2025-01-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f944a07956ca007ccff8f119","versionStart":"2025-01-01","quote":"§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden wordt de installatie onderworpen aan een beperkt onderzoek, omvattende indien relevant:"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f944a07956ca007ccff8f119","versionStart":"2025-01-01","quote":"8° de controle op de doeltreffendheid van de voorzieningen ten behoeve van damprecuperatie;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fcef8027ca7ba6b9d12538aa","versionStart":"2025-01-01","quote":"§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:\n1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;\n2° ten minste om de vijftien jaar voor houders die in andere gebieden liggen."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fcef8027ca7ba6b9d12538aa","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid wordt de installatie binnen de volgende periodes onderworpen aan een algemeen onderzoek voor alle houders die gebouwd zijn vanaf 1 januari 2025:\n1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;\n2° ten minste om de vijftien jaar voor houders die in andere gebieden liggen;\n3° ten minste om de periode die 50% van de berekende of verwachte levensduur van de houder betreft, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."}],"actor":{"text":"Operator of a classified underground tank installation for flammable or dangerous liquids.","evidenceIds":["e2","e9"]},"action":{"text":"Has the installation undergo periodic limited and general inspections.","evidenceIds":["e2","e4","e9","e11"]},"conditions":[{"text":"The limited inspection covers, where relevant, the permit and construction and placement certificates and the previous inspection report (the operator gives access), the overfill system, water and sludge in single-walled liquid-fuel tanks (otherwise a tightness test), visible or organoleptic contamination outside the tank, the visible parts, cathodic protection or corrosion monitoring, the leak-detection system, a tightness test for existing tanks without leak detection, and the hydrocarbon separator; for dangerous liquids also vapour recovery.","evidenceIds":["e3","e10"]},{"text":"The general inspection includes the limited inspection and, among other things, a tightness test on directly buried single-walled tanks and non-accessible single-walled pipes carried out under a code of good practice accepted by the environmental-permit division.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Reinforced thermosetting plastic tanks are excluded from the general inspection of the first subparagraph of § 2 (the ten- and fifteen-year rule).","evidenceIds":["e4","e11"]}],"timing":[{"text":"Limited inspection: at least every year inside water-catchment areas and protection zones, every two years elsewhere.","evidenceIds":["e2","e9"]},{"text":"General inspection: at least every ten years inside those zones, every fifteen years elsewhere.","evidenceIds":["e4","e11"]},{"text":"Tanks built from 1 January 2025: the general inspection takes place at least every ten or fifteen years (depending on location) and at least every 50% of the calculated or expected service life stated under annex 5.17.2; art. 5.6.1.2.8 says the shortest of these periods applies, art. 5.17.4.2.8 lists the same periods without the word 'shortest'.","evidenceIds":["e5","e12"]},{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.8 and 5.17.4.2.8 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Whether a site lies in a water-catchment area (waterwingebied) or protection zone is decided under the decree of 27 March 1985 and its delimitations, which were not consulted; Flie must not infer it.","Not settled by the text: the second subparagraph of § 2 applies 'in derogation from the first subparagraph' to 'all tanks' built from 1 January 2025 and does not repeat the exclusion of reinforced thermosetting plastic tanks, so whether plastic tanks built from that date need a general inspection is open and needs a human reading. In art. 5.17.4.2.8 the 'shortest period' wording of art. 5.6.1.2.8 is missing; reading the three periods there as cumulative minimum frequencies gives the same result, but that is an interpretation.","Paragraph 4 of both articles (inspections by an environmental expert, a competent expert or, for heating storage, a recognised fuel-oil technician; corrosion checks with a soil-corrosion expert; p-3b4c56c273ebedf1806dface, p-d015b3353cb10402ca09004f) was read as context and not quoted. Paragraph 3 (deviation and end of service life) is a separate proposition.","For Flie: an asset record could hold the last inspection date and the zone status entered by the office and show when the next inspection falls; it must not determine the zone or certify the tank.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-c6ae632584b3dad89292cb6d (context by lk-2a600532-88b4-42c4-bcb0-160650067ecc)

```text
ART. 5.53.3.1. (vanaf 2022-11-26)
De grondwaterwinning, tenzij deze enkel wordt geëxploiteerd via een hand-, voet- of neuspomp, wordt uitgerust met een meetinrichting, die geplaatst wordt voor het eerste aftappunt van het gewonnen grondwater. De meetinrichtingen worden zodanig voorzien dat het opgepompte volume grondwater per watervoerende laag getotaliseerd kan worden.
Indien zich tussen de debietmeter en de kop van de put enig verwijderbaar stuk bevindt kan dit door de met toezicht belaste ambtenaren verzegeld worden. Na elke debietmeter wordt een kraan geplaatst met een inwendige schroefdraad geschikt voor de aansluiting van een buis met uitwendige diameter van één duim.
```

### flemish-vlarem-ii-1995 p-57d5ade63fb89a6a55777762 (cited by lk-2a600532-88b4-42c4-bcb0-160650067ecc)

```text
ART. 5.53.5.2. (vanaf 2022-11-26)
De toezichthoudende overheid wordt minimaal twee dagen vooraf op de hoogte gebracht van het aanleggen of opvullen van een vergunnings- en meldingsplichtige grondwaterwinning en de bijbehorende peilputten, zodat haar toezichthouders mogelijk aanwezig kunnen zijn.
```

### flemish-vlarem-ii-1995 p-6f7271307964007dca9a3bd2 (context by lk-2a600532-88b4-42c4-bcb0-160650067ecc)

```text
ART. 5.54.1. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-fb9d2ac2e18bdd79802a42e4 (context by lk-2be12d60-bb2b-4165-bc4d-9dc1122b63ec)

```text
De onderstaande symbolen zijn gekozen ter uitvoering van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming (Bodemdecreet) en het besluit van de Vlaamse Regering van 14 december 2007 betreffende de bodemsanering en de bodembescherming (VLAREBO).
O = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement
A = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar
B = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar
S = inrichting of activiteit waarvoor conform artikel 33bis van het Bodemdecreet en artikel 17 van het decreet van 25 mei 2012 tot wijziging van het decreet van 28 juni 1985 betreffende de milieuvergunning, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming met het oog op de omzetting van de Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging), de exploitant onder leiding van een bodemsaneringsdeskundige een oriënterend bodemonderzoek uitvoert en het verslag ervan aan de OVAM bezorgt op het volgende tijdstip:
1° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend;
2° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid is ingediend en de inrichting in gebruik genomen is vóór 20 september 2013, of als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid na 6 januari 2013 en vóór 20 september 2013 is ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór 7 januari 2014. In afwijking daarvan is het oriënterend bodemonderzoek verplicht vóór 7 juli 2015 als het gaat om een inrichting die ingedeeld is onder een van de volgende rubrieken:
a) 2.4.1 en 2.4.2 voor activiteiten die niet vallen onder rubriek 2.2.4.g), 2.2.7, 2.3.4.4, 2.3.8, 2.3.9.b) en c) en 2.3.10, zoals geldig vóór 20 september 2013;
b) 2.4.3.a), iii) tot en met v);
c) 2.4.3.b);
d) 2.4.5;
e) 2.4.6;
f) 3.6.7;
g)19.4.4°;
h) 20.1.3.b);
i) 5.5 voor activiteiten betreffende productie door biologische omzetting;
j) 7.11 voor activiteiten betreffende productie door biologische omzetting;
k) 43.3.2°. voor activiteiten met een nominaal thermisch ingangsvermogen van 50 MW of meer;
3° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag vóór 7 januari 2013 bij de vergunningverlenende overheid is ingediend en de inrichting nog niet in gebruik genomen is op 20 september 2013: vóór de inrichting in gebruik genomen wordt.
A*= inrichting of activiteit waarvoor:
```

### flemish-vlarem-ii-1995 p-32a956e5f9a96d92793b5555 (cited by lk-2be12d60-bb2b-4165-bc4d-9dc1122b63ec)

```text
a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en failissement;
b) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar.
B*= inrichting of activiteit waarvoor:
a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar;
b) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de tien jaar.
Definitie van het begrip gebied in de hieronder vermelde indelingsrubrieken
De gebieden, vermeld in indelingsrubriek 4.3, rubriek 6.1, rubriek 6.2, rubriek 8, rubriek 9, rubriek 10, rubriek 11, rubriek 12.1, rubriek 12.4, rubriek 13.2, rubriek 14, rubriek 15, rubriek 16.3, rubriek 17, rubriek 19, rubriek 20.3.1, rubriek 20.3.3, rubriek 20.3.5, rubriek 21, rubriek 22, rubriek 23.2, rubriek 23.3, rubriek 25, rubriek 26, rubriek 28.2, rubriek 28.4, rubriek 29, rubriek 30, rubriek 31.1, rubriek 33, rubriek 34, rubriek 36, rubriek 40, rubriek 41, rubriek 42, 43.1, rubriek 44, rubriek 45 en rubriek 46 en rubriek 53.2 zijn de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning of omgevingsvergunning voor het verkavelen van gronden.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder "industriegebied" de categorie van gebiedsaanduiding "bedrijvigheid" verstaan, met uitzondering van de volgende gebiedsaanduidingen die onder deze categorie vallen :
- specifiek regionaal bedrijventerrein voor kantoren;
- specifiek regionaal bedrijventerrein voor kleinhandel;
- buffer voor bedrijventerreinen.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder "woongebied met landelijk karakter" de subcategorie van gebiedsaanduiding "gebied voor wonen en landbouw" verstaan
Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | MBS | VLAREBO
1. | Aardolie of aardolieproducten
1.1. | Niet in rubriek 20.1.2 begrepen inrichtingen voor de verwerking van aardolie of aardolieproducten (voor het raffineren van aardolie: zie rubriek 20.1.2) | 1 | M | A | M2 | B
1.2. | opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5000 kg uitzondering: de tijdelijke opslag op een bouwplaats is niet ingedeeld. | 2 | | | | A
1.3. | commerciële winning van aardolie als de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt | 1 | E,N | A | M2 | B
1.4. | ...
1.5. | winning van andere vloeibare koolwaterstoffen dan de vloeibare koolwaterstoffen, vermeld in 1.3, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | E,N | A | M2 | B
```

### flemish-vlarem-ii-1995 p-313e72fbca6825a3a6c88a65 (context by lk-2be12d60-bb2b-4165-bc4d-9dc1122b63ec; excerpt; retrieve the complete passage with source.passages)

```text
2. | Afvalstoffen inrichtingen of activiteiten voor de verwerking van afvalstoffen overeenkomstig het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (Materialendecreet) en de uitvoeringsbesluiten ervan opmerkingen: De hieronder vermelde drempelwaarden hebben in het algemeen betrekking op de productiecapaciteit, op het vermogen, of op de opslagcapaciteit. Als de exploitant in dezelfde milieutechnische eenheid verscheidene activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de activiteiten bij elkaar opgeteld. Opslagcapaciteit: waar opslagcapaciteit wordt gebruikt, wordt de som bedoeld van alle capaciteiten voor opslag van de verschillende soorten afvalstoffen (bijvoorbeeld de gerecupereerde afvalstoffen, de restfracties). Gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen als gevaarlijke afvalstoffen zijn gedefinieerd. Niet-gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen niet als gevaarlijke afvalstoffen zijn gedefinieerd. Voor de begrippen verwijdering en nuttige toepassing gelden de definities van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. uitzonderingen: De volgende inrichtingen of activiteiten maken onder de vermelde voorwaarden deel uit van de inzameling- en transportketen van afvalstoffen. Ze zijn, tenzij anders bepaald in deze bijlage, geen inrichtingen of activiteiten voor de verwerking van afvalstoffen of handelingen die aan de verwerking van afvalstoffen voorafgaan: 1. het demonteren, klieven, knippen, persen of zagen van afvalstoffen op de plaats van de productie, voorafgaand aan elke inzameling, als de mechanische behandelingen gebeuren in functie van een georganiseerde regelmatige afvoer van afvalstoffen; 2. de voorlopige opslag en het sorteren van afvalstoffen op hun plaats van productie, als de opslag en het sorteren gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Als de producent van de afvalstoffen zijn normale bedrijfsactiviteit op externe locaties uitoefent, wordt voor toepassing van deze bepaling de exploitatiezetel of bedrijfszetel van de producent beschouwd als de plaats waar de afvalstoffen zijn geproduceerd; 3. de voorlopige opslag en het sorteren, op een exploitatiezetel, van bedrijfsafvalstoffen die afkomstig zijn van verschillende exploitatiezetels van dezelfde natuurlijke persoon of rechtspersoon, als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Deze uitzondering geldt evenwel niet voor afvalstoffen die beheerd of geproduceerd worden door verwerkers van afvalstoffen of door inzamelaars, afvalstoffenhandelaars of -makelaars. Deze uitzondering geldt ook niet voor dierlijke bijproducten die beheerd of geproduceerd worden door verwerkers van dierlijke bijproducten, maar is wel van toepassing voor dierlijke bijproducten die beheerd of geproduceerd worden door inzamelaars, handelaars of makelaars van dierlijke bijproducten; 4. de voorlopige opslag en het sorteren van afvalstoffen in het kader van de aanvaardingsplicht, de terugnameplicht of de vrijwillige terugname van lege verpakkingen of afgedankte goederen, bij de eindverkoper, tussenhandelaar, producent of invoerder van de goederen als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen; dit geldt eveneens voor wie in opdracht van de eindverkoper, tussenhandelaar, producent of invoerder instaat voor de levering van de goederen; 5. de op- en overslag van afval in gesloten containers, inclusief tankcontainers en cubitainers, in functie van multimodaal vervoer; 6. de opslag van afgedankte draagbare batterijen, zoals gedefinieerd in het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), op een inzamelpunt waar alleen eindgebruikers ze kunnen inleveren als dat gekoppeld is aan educatieve acties inzake preventies; 7. hergebruikcentra voor EEA waar uitsluitend afgedankte EEA die een visuele voorselectie op herbruikbaarheid hebben ondergaan, worden opgeslagen, gesorteerd, getest en, als dat nodig is, worden gereinigd of hersteld; 8. de opslag van heel kleine huishoudelijke afgedankte elektrische en elektronische apparaten als vermeld in artikel 1.2.1, § 3/1, 7°, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, met uitzondering van lampen en rookmelders als er cumulatief aan de volgende voorwaarden wordt voldaan: 1° de opslag vindt plaats in een geschikt recipiënt op een plaats waar maximaal tweemaal per jaar gedurende maximaal zeven aansluitende kalenderdagen heel kleine huishoudelijke afgedankte elektrische en elektronische apparaten worden opgeslagen; 2° uiterlijk drie werkdagen na de afsluiting van de periode, vermeld in punt 1°, wordt alles opgehaald door een geregistreerde inzamelaar, afvalstoffenhandelaar of -makelaar, die daarover een overeenkomst heeft gesloten met een beheersorgaan ter uitvoering van een milieubeleidsovereenkomst of met een producent die beschikt over een goedgekeurd individueel afvalpreventie- en afvalbeheerplan; 3° de inzamelactie is goedgekeurd door de OVAM of georganiseerd door het beheersorgaan ter uitvoering van een milieubeleidsovereenkomst of van een producent die beschikt over een goedgekeurd individueel afvalpreventie- en afvalbeheerplan als vermeld in artikel 5.2.5.5 van het besluit van de Vlaamse 
[... 3988 more characters]
```

### flemish-vlarem-ii-1995 p-798f11a8784aabc0e5ac34fc (context by lk-2be12d60-bb2b-4165-bc4d-9dc1122b63ec)

```text
§2. ...
```

### flemish-vlarem-ii-1995 p-c4bee0f9e7e53cc4cea14e48 (cited by lk-2be12d60-bb2b-4165-bc4d-9dc1122b63ec)

```text
§3. Als een installatie een belangrijke wijziging ondergaat, of als een installatie na een belangrijke wijziging voor het eerst onder de bepalingen van dit hoofdstuk valt, of als voor een wijziging een nieuwe vergunning moet worden verleend overeenkomstig de bepalingen van het decreet van 25 april 2014, gelden voor het deel van de installatie dat de belangrijke wijziging ondergaat, de voorwaarden voor nieuwe installaties.
Art. Toelichting (vanaf 2026-11-03)
BIJLAGE 1.
INDELINGSLIJST
Lijst, vastgesteld overeenkomstig artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die bestaat uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten waarvan de exploitatie ernstige risico’s of hinder voor de mens en het milieu kunnen inhouden.
De inrichtingen en activiteiten die opgenomen zijn in deze lijst, worden als hinderlijk ingedeeld in drie klassen, aangegeven in de derde kolom van de onderstaande tabel. De inrichtingen of activiteiten van de eerste klasse brengen de grootste risico’s of hinder mee. De inrichtingen of activiteiten van de derde klasse brengen de minste risico’s of hinder mee.
De drempelwaarden, vermeld in de indelingslijst, hebben in het algemeen betrekking op de productiecapaciteit of op het vermogen. Als een exploitant in dezelfde ingedeelde inrichting of activiteit op een bepaalde locatie verscheidene inrichtingen of activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de inrichtingen of activiteiten bij elkaar opgeteld.
Onderzoeksactiviteiten, ontwikkelingsactiviteiten of het testen van nieuwe producten en processen worden geacht niet ingedeeld te zijn:
1° onder een rubriek met de vermelding X of Y;
2° onder de rubriek 59.
Verklaring van de symbolen die gebruikt worden in kolom 4 tot en met 7:
Kolom 4 "opmerkingen"
E =inrichtingof activiteit waarvoor het Vlaams Energie- en Klimaatagentschap advies verstrekt
G = inrichting of activiteit waarvoor het Departement Zorg, advies verstrekt
M = inrichting of activiteit waarvoor de entiteit van de Vlaamse Milieumaatschappij, bevoegd voor advisering over het afvalwater of voor advisering over lucht, advies verstrekt
O = inrichting of activiteit waarvoor de Openbare Vlaamse Afvalstoffenmaatschappij advies verstrekt
T = inrichting of activiteit waarvoor een tijdelijke vergunning kan worden verkregen
W = inrichting of activiteit waarvoor de entiteit van de Vlaamse Milieumaatschappij, bevoegd voor advisering grondwater, advies verstrekt
N = inrichting of activiteit waarvoor de afdeling, bevoegd voor natuurlijke rijkdommen, advies verstrekt
X = GPBV-installatie als vermeld in artikel 5.1.1, 6°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
```

### flemish-vlarem-ii-1995 p-37b7a3974f7eb33e52dd0c1d (context by lk-2be12d60-bb2b-4165-bc4d-9dc1122b63ec)

```text
Y = een BKG-installatie als vermeld in artikel 49, tweede lid, van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Als blijkt dat een Y-rubriek van toepassing is, behoren alle eenheden waarin brandstoffen worden verbrand, met uitzondering van eenheden voor de verbranding van gevaarlijke afvalstoffen of stedelijk afval, tot de BKG-installatie. Onder verbranden wordt het oxideren van brandstoffen, ongeacht de wijze waarop de warmte, de elektrische of de mechanische energie die tijdens dat proces vrijkomt wordt gebruikt, en andere rechtstreeks daarmee verband houdende activiteiten, met inbegrip van rookgasreiniging, verstaan.
De subindexen hebben betrekking op het soort broeikasgas waarvoor de verplichtingen, vermeld in titel II van het VLAREM, gelden:
a) Yk heeft betrekking op de emissies van koolstofdioxide (CO2);
b) Ym heeft betrekking op de emissies van methaan (CH4);
c) Yd heeft betrekking op de emissies van distikstofoxide (N2O);
d) Yf heeft betrekking op de emissies van fluorkoolwaterstoffen (HFK’s);
e) Yp heeft betrekking op de emissies van perfluorkoolstoffen (PFK’s);
f) Yz heeft betrekking op de emissies van zwavelhexafluoride (SF6).
Installaties waarbij in de voorbije vijfjarige periode, als vermeld in artikel 11, lid 1, tweede alinea van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, gemiddeld meer dan 95% van de totale gemiddelde broeikasgasemissies bestaat uit emissies als gevolg van de verbranding van biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad , worden geacht niet ingedeeld te zijn met de vermelding Y. Het voldoen aan deze criteria wordt aangetoond door een bewijs van duurzaamheid als vermeld in artikel 4.10.1.5, §2bis, eerste lid, of voor biomassa die wordt gebruikt van 1 januari 2026 tot en met 31 december 2026 als vermeld in artikel 4.10.1.5, §2bis, tweede lid.
Rubrieken, aangeduid met de letter Y, kunnen overlappen met andere rubrieken.
Als het totale nominaal thermisch ingangsvermogen van een installatie wordt berekend met betrekking tot een rubriek die aangeduid is met de vermelding Y, wordt het nominaal thermisch ingangsvermogen van alle technische eenheden die deel uitmaken van de installatie en waarin brandstoffen worden verbrand, bij elkaar opgeteld. Die eenheden kunnen onder andere alle soorten stook- of verwarmingsketels, branders, turbines, verwarmingstoestellen, (smelt)ovens, verbrandingsovens, gloeiovens, draai- of keramiekovens, droog- en bakovens, drogers, motoren, brandstofcellen, chemische looping-verbrandingseenheden, fakkels en thermische of katalytische naverbranders omvatten. Eenheden met een nominaal thermisch ingangsvermogen van minder dan 3 MW en eenheden waarbij in de voorbije vijfjarige periode, als vermeld in artikel 11, lid 1, tweede alinea van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, gemiddeld meer dan 95% van de totale gemiddelde broeikasgasemissies bestaat uit emissies als gevolg van de verbranding van biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, worden bij de berekening buiten beschouwing gelaten.
Biomassa wordt onder deze hoofding steeds geïnterpreteerd als biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad.
Kolom 5 "coördinator"
A = inrichting of activiteit waarvoor overeenkomstig dit besluit een milieucoördinator van het eerste niveau moet worden aangesteld
B = inrichting of activiteit waarvoor overeenkomstig dit besluit een milieucoördinator van het tweede niveau moet worden aangesteld
N = inrichting of activiteit waarvoor overeenkomstig dit besluit vrijstelling is verleend van de verplichting tot aanstelling van een milieucoördinator
Kolom 6 "milieubeheersystemen"
M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor
M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen
Kolom 7 “VLAREBO”
```

### flemish-vlarem-ii-1995 p-9e61a5bce0b1ccc30e76113a (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
ART. 5.6.1.3.7. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3f709bf2fed2513da2c35910 (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
§1. Voor opslagplaatsen in vaste houders of verplaatsbare recipiënten gelegen binnen een waterwingebied of beschermingszone, is de minimale capaciteit van de inkuiping gelijk aan het totale waterinhoudsvermogen van alle erin geplaatste houders of recipiënten.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-fda706a37f6bce5908d8dbc2 (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
§2. Voor opslagplaatsen in vaste houders, gelegen buiten een waterwingebied of beschermingszone dient de minimale capaciteit van de inkuiping het waterinhoudsvermogen van de grootste houder te kunnen bevatten. Dubbelwandige houders uitgerust met een permanent lekdetectiesysteem hoeven niet in rekening te worden gebracht.
Als uit een risicoanalyse van de exploitant blijkt dat producten in opgeslagen toestand over een voldoende hoge dynamische viscositeit (zoals bijvoorbeeld extra zware stookolie) beschikken, volstaat echter een opstaande rand.
Bij opslag van brandbare vloeistoffen samen met gevaarlijke vloeistoffen ingedeeld in rubriek 17 in één inkuiping worden de strengste voorschriften nageleefd.
```

### flemish-vlarem-ii-1995 p-bc30cc60d5c9a4cc6a569292 (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
§3. Voor de opslagplaatsen gelegen buiten een waterwingebied of beschermingszone van brandbare vloeistoffen in verplaatsbare recipiënten mag de capaciteit van de inkuiping worden beperkt tot 10% van het totale waterinhoudsvermogen van de erin opgeslagen recipiënten. In ieder geval is de capaciteit van de inkuiping minstens gelijk aan het inhoudsvermogen van het grootste recipiënt geplaatst in de inkuiping.
```

### flemish-vlarem-ii-1995 p-2fac2781995b20d44ec1be77 (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
ART. 5.6.1.3.9. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b4b858bd3d792b75befebdbd (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
§6. Als de inkuiping breder is dan 30 meter worden de reddingsladders of -trappen zo geplaatst dat een persoon die vlucht geen grotere afstand moet afleggen dan de halve breedte van de inkuiping plus 15 meter om een reddingsladder of -trap te bereiken.
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3, lk-5379f79a-2bd4-41c3-974c-2ca275a7f689)

```text
4.3. | c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
4.3. | c) | 1° | | | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A
4.3. | c) | 1° | | | ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 3 | | | | A
4.3. | c) | 2° | | | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | | | A
4.3. | c) | 2° | | | ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 2 | T | | | A
4.3. | c) | 3° | | | | meer dan 200 kW | | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | | | | | | | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | | | | | | | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
4.6. | a) meer dan 150 kg organisch oplosmiddel per uur | | | | | | | 1 | G,M,T,X | A | M1 | B,S
4.6. | b) meer dan 200 ton per jaar | | | | | | | 1 | G,M,T,X | A | M1 | B,S
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | | | | | | | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | | | | | | | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
5.3. | 1° | a) | | meer dan 0,5 ton tot en met 1 ton | | | | 3
5.3. | | b) | | meer dan 1 ton tot en met 2 ton | | | | 3 | | | | A
5.3. | 2° | meer dan 2 ton | | | | | | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3, lk-5379f79a-2bd4-41c3-974c-2ca275a7f689)

```text
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | | | | | | | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
6.1. | 1° | a) | | | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | | | 3 | | | | O
6.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3 | | | | O
6.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 2 | T | | | A
6.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | T | | | A
6.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 1 | T | B | M2 | A
6.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
6.2. | 1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
6.2. | 1° | a) | | | maximaal 2,5 ha | | | 2 | | | | O
6.2. | 1° | b) | | | meer dan 2,5 ha | | | 1 | | B | M2 | A
6.2. | 2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
6.2. | 2° | a) | | | maximaal 10 ha | | | 2 | | | | O
6.2. | 2° | b) | | | meer dan 10 ha | | | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3
| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3, lk-5379f79a-2bd4-41c3-974c-2ca275a7f689)

```text
| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3
6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
7.1. | 1° | tot en met 1000 ton | | | | | | 3 | | | | B
7.1. | 2° | van meer dan 1000 ton tot en met 10.000 ton | | | | | | 2 | G | | | B
7.1. | 3° | van meer dan 10.000 ton | | | | | | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
7.11. | 1° | organisch-chemische producten, zoals:
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3, lk-5379f79a-2bd4-41c3-974c-2ca275a7f689)

```text
7.11. | | a) | | | eenvoudige koolwaterstoffen (lineaire of cyclische, verzadigde of onverzadigde, alifatische of aromatische) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | zuurstofhoudende koolwaterstoffen, zoals alcoholen, aldehyden, ketonen, carbonzuren, esters en mengsels van esters, acetaten, ethers, peroxiden, epoxyharsen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | zwavelhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | stikstofhoudende koolwaterstoffen, zoals aminen, amiden, nitroso-, nitro- en nitraatverbindingen, nitrillen, cyanaten, isocyanaten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | fosforhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | f) | | | halogeenhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | g) | | | Organometaalverbindingen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | h) | | | kunststofmaterialen (polymeren, kunstvezels, cellulosevezels) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | i) | | | synthetische rubber | | | 1 | G,M,X | A | M1 | B,S
7.11. | | j) | | | kleurstoffen en pigmenten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | k) | | | tensioactieve stoffen en tensiden | | | 1 | G,M,X | A | M1 | B,S
7.11. | 2° | anorganisch-chemische producten, zoals:
7.11. | | a) | | | van gassen, zoals ammoniak, chloor of chloorwaterstof, fluor of fluorwaterstof, kooloxiden, zwavelverbindingen, stikstofoxiden, waterstof, zwaveldioxide, carbonylchloride | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | van zuren, zoals chroomzuur, fluorwaterstofzuur, fosforzuur, salpeterzuur, zoutzuur, zwavelzuur, oleum, zwaveligzuur | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | van basen, zoals ammoniumhydroxide, kaliumhydroxide, natriumhydroxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | van zouten, zoals ammoniumchloride, kaliumchloraat, kaliumcarbonaat, natriumcarbonaat, perboraat, zilvernitraat | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | van niet-metalen, metaaloxiden of andere anorganische verbindingen, zoals calciumcarbide, silicium, siliciumcarbide, titaandioxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | 3° | fosfaat-, stikstof- of kaliumhoudende meststoffen (enkelvoudige of samengestelde meststoffen) | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 4° | farmaceutische producten met inbegrip van tussenproducten | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 5° | explosieven | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3, lk-5379f79a-2bd4-41c3-974c-2ca275a7f689)

```text
-« muziek » : alle vormen van muziekemissie, elektronisch versterkt en voortkomend uit blijvende of tijdelijke geluidsbronnen;
- « muziekactiviteit » : elke activiteit, al dan niet ingedeeld, waarbij muziek wordt geproduceerd;
- « bijzondere gelegenheid » : zoals kermis, carnaval, muziekfestival, fuif, schoolfeest, jaarfeest van een vereniging, huwelijksfeest, jubileumviering en andere bijzondere feesten en festiviteiten;
-"drempelwaarde": waarde van Lden of Lnight, en waar passend Lday en Levening, als bepaald door de Vlaamse Regering, bij overschrijding waarvan de bevoegde instanties beperkingsmaatregelen in overweging nemen of opleggen; de drempelwaarden kunnen verschillend zijn voor verschillende typen lawaai (lawaai door weg-, spoorweg- of luchtverkeer, industrielawaai enz.), verschillende omgevingen en verschillende gevoeligheden van bevolkingsgroepen voor lawaai; zij kunnen ook verschillend zijn voor bestaande en nieuwe situaties (bij verandering van de situatie wat de geluidsbron of het omgevingsgebruik betreft);
Voorwaarden voor laad- en losverrichtingen voor bepaalde inrichtingen, ingedeeld volgens rubriek 16.3.1 (afdeling 4.5.7)
1° laad- en losverrichtingen : de verrichtingen die bestaan uit het laden en lossen van goederen én het manoeuvreren van de vrachtwagen om de inrichtingen, vermeld in artikel 4.5.7.0.1, te bevoorraden;
2° het laden en lossen van goederen : het laden en lossen van goederen uit een geparkeerde vrachtwagen aan de bedrijfseigen laad- en losplaats, inclusief de handelingen die dit mogelijk moeten maken, zoals het openen en sluiten van deuren en poorten. Pauzes en andere onderbrekingen worden hierbij niet omvat;
3° manoeuvreren van de vrachtwagen : de bewegingen en manoeuvres van de vrachtwagen op het perceel of de percelen, gebruikt door de inrichting, met als doel de bedrijfseigen laad- en losplaats te bereiken om goederen te laden en te lossen of het terrein na het laden en lossen van goederen aan de laad- en losplaats te verlaten, inclusief het stilleggen en het opstarten van de motor en het stationair draaien van de motor in afwachting van de uitvoering van bewegingen en manoeuvres;
4° dagrand :
a) ochtenddagrand : de periode van 6 tot 7 uur;
b) avonddagrand : de periode van 19 tot 23 uur;
5° een inpandige laad- en losplaats : een laad- en losplaats in een afgesloten gebouw, waarbij de volledige vrachtwagen in dat gebouw geparkeerd wordt en waarbij goederen alleen geladen en gelost worden als de toegangspoorten van het gebouw gesloten zijn;
6° een overdekte laad- en losplaats : een laad- en losplaats met een overkapping die altijd minstens de volledige laadruimte van de vrachtwagen overdekt;
7° een laad- en losplaats in open lucht : een laad- en losplaats die geen overdekte of inpandige laad- en losplaats is;
8° laad- en losverrichtingen met geluidsarm materieel : de laad- en losverrichtingen waarbij materiaal gebruikt wordt overeenkomstig de criteria, vermeld in bijlage 4.5.7.4;
9° één belevering : de uitvoering van laad- en losverrichtingen waarbij één vrachtwagen de inrichting bevoorraadt met één lading van goederen;
10° de dichtstbijzijnde woningen : de woningen waar ter hoogte van de ramen het hoogste geluidsniveau wordt verwacht ten gevolge van de laad- en losverrichtingen;
DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN
- "pathogeen micro-organisme of organisme": het geheel van menselijke, fytopathogene en zoöpathogene agentia van risiconiveau 2, 3 en 4, bedoeld in artikel 5.51.3.1, § 2, van dit besluit;
- "organismen die zich actief kunnen verspreiden": de eukaryoten die behoren tot de insecten, de ongewervelde dieren, de vissen, de vogels, de knaagdieren, de lagomorfen en de planten die kunnen bestuiven;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3, lk-5379f79a-2bd4-41c3-974c-2ca275a7f689)

```text
- "ongeval": elk incident tijdens het ingeperkt gebruik waarbij onbedoeld een significante hoeveelheid pathogene en/ of genetisch gemodificeerde micro-organismen of organismen vrijkomt waardoor de menselijke gezondheid of het milieu onmiddellijk of op termijn in gevaar kan worden gebracht.
- "gebruiker" : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- "genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO)" : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
- "technisch deskundige" : de sectie Bioveiligheid en Biotechnologie van het Wetenschappelijk Instituut voor Volksgezondheid (SBB), vermeld in artikel 4 van het samenwerkingsakkoord van 25 april 1997 tussen de Federale Staat en de Gewesten betreffende de administratieve en wetenschappelijke coördinatie inzake bioveiligheid, die conform artikel 12, § 2, van het voormelde samenwerkingsakkoord, op basis van een bevoegdheidsdelegatie de evaluatie van de bioveiligheid uitvoert;
- "bevoegde instantie" : de afdeling milieu, bevoegd voor de omgevingsvergunning.
DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)
- ALGEMENE DEFINITIES
1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;
2° CLP-verordening : verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006;
3° gevaarlijke gassen : de samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
4° gevaarlijke producten : de stoffen en mengsels, vermeld in artikel 3 van de CLP-verordening;
5° gevarencategorie : een onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse op basis van de criteria volgens de CLP-verordening;
6° gevarenklasse : de aard van het fysische, gezondheids- of milieugevaar, volgens de CLP-verordening;
7° gevarenpictogram : de grafische voorstelling die bestaat uit een symbool en andere grafische elementen, zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het gevaar in kwestie te verstrekken, volgens de CLP-verordening;
8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :
a) vaste houders : de houders die worden gevuld of bijgevuld op de plaats van gebruik;
b) verplaatsbare recipiënten : de houders die worden gevuld of bijgevuld op een andere plaats dan de plaats van gebruik;
De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3, lk-5379f79a-2bd4-41c3-974c-2ca275a7f689)

```text
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;
d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;
e) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;
Gevaarlijke gassen
- "open opslagplaats": een opslagplaats in open lucht of in een ruimte die maximum voor drie vierde van de omtrek van de opslagplaats gesloten is;
- "gesloten opslagplaats": een opslagplaats in een gesloten lokaal of in een ruimte die voor meer dan drie vierde van de omtrek van de opslagplaats gesloten is;
- "opslagcapaciteit": het totaal waterinhoudsvermogen van de recipiënten, zowel de volle als de ledige, die maximaal opgeslagen worden zoals opgegeven in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in de melding;
- "stockeringszone": in de inrichting voorziene zone voor het stockeren van verplaatsbare recipiënten;
- "veiligheidsscherm (opslag van gassen in verplaatsbare recipiënten)": scherm dat tot doel heeft de opslagplaats voor een brand van buitenaf te beschermen; het gaat ofwel om een tussenmuur ofwel om één of meerdere muren van de opslagplaats of de stockeringszone.
- "inhoudsvermogen van de houders": hun waterinhoudsvermogen;
- "veiligheidsscherm (opslag van gassen in vaste houders)":
a) voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen van meer dan 3000 l: wand of muur ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficient heeft; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden;
b) Voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen tot en met 3000 l: dicht en onbrandbaar scherm; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden. “;
- “lpg-reservoir”: vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie.
Gevaarlijke vloeistoffen en vaste stoffen en brandbare vloeistoffen
- "vlampunt": temperatuur, bepaald volgens de voorschriften van de normen NBN T 52-900, NBN t 52-110 en NBN T 52.075;
- "niet-brandbare materialen": een materiaal wordt niet-brandbaar genoemd (NBN S21-201) wanneer het geen enkel uitwendig verschijnsel van merkbare warmte-ontwikkeling vertoont tijdens een genormaliseerde proef waarbij het aan een voorgeschreven verhitting blootgesteld wordt;
- "vloeistofdicht/ondoordringbaar": met een zodanig kleine doorlatendheid ten opzichte van de te weerhouden producten dat verontreiniging van bodem, grond- en oppervlaktewater uitgesloten is;
- "inkuiping": een kuipvormige uitgevoerde vloeistofdichte constructie uit niet-brandbare materialen, die in staat is om de lekvloeistof te weerhouden; onder deze definitie valt tevens de "opvanglade" bedoeld in het besluit van de Vlaamse regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones;
- "groeve": een ondergrondse constructie in metselwerk of beton die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat, waarin houders zijn geplaatst en die in staat is om de lekvloeistof te weerhouden, derwijze opgevat dat:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3, lk-5379f79a-2bd4-41c3-974c-2ca275a7f689)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3, lk-5379f79a-2bd4-41c3-974c-2ca275a7f689)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3, lk-5379f79a-2bd4-41c3-974c-2ca275a7f689)

```text
17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt.
17.1.2.1. | 1° | 300 liter tot en met 1000 liter | | | | | 3
17.1.2.1. | 2° | meer dan 1000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.1. | 3° | meer dan 10.000 liter | | | | | 1 | T | B | M2
17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
17.1.2.2. | 1° | tot en met 3000 liter | | | | | 3
17.1.2.2. | 2° | van meer dan 3000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.2. | 3° | van meer dan 10.000 liter | | | | | 1 | T | B | M2
17.2. | inrichtingen met risico’s voor zware ongevallen, waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken)
17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48 opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Die titel geeft een eerste indicatie van de draagwijdte van de subrubriek, maar moet altijd nader gespecificeerd worden aan de hand van gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | ontploffingsgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS01 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.1. | 1° | meer dan1 kg tot en met 100 kg | | | | | 3
17.3.1. | 2° | meer dan 100 kg tot en met 1 ton | | | | | 2 | | | | A
17.3.1. | 3° | meer dan 1 ton | | | | | 1 | G | B | M2 | B
17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )
17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3
17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-979e99f35465cf5f126c90a1 (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3, lk-5379f79a-2bd4-41c3-974c-2ca275a7f689)

```text
17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3
17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*
17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*
17.3.2.1.2. | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van:
17.3.2.1.2. | 1° | 100 kg tot en met 10 ton | | | | | 3
17.3.2.1.2. | 2° | meer dan 10 ton tot en met 200 ton | | | | | 2 | | | | A
17.3.2.1.2. | 3° | meer dan 200 ton | | | | | 1 | | B | M2 | B
17.3.2.2. | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van:
17.3.2.2. | 1° | | | | 50 kg tot en met 2 ton | | 3
17.3.2.2. | 2° | a) | | | meer dan 2 ton tot en met 90 ton voor opslag in uitsluitend ondergrondse houders | | 2 | | | | A
17.3.2.2. | | b) | | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | | c) | | | meer dan 2 ton tot en met 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | 3° | a) | | | meer dan 90 ton voor opslag in uitsluitend ondergrondse houders | | 1 | | B | M2 | B
17.3.2.2. | | b) | | | meer dan 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.2. | | c) | | | meer dan 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.3. | overige brandgevaarlijke vloeistoffen en vaste stoffen, niet vermeld in rubriek 17.3.2.1 en 17.3.2.2, met een gezamenlijke opslagcapaciteit van:
17.3.2.3. | 1° | a) | | | 50 kg tot en met 1 ton, als de inrichting volledig is gelegen in industriegebied | | 3
17.3.2.3. | | b) | | | 50 kg tot en met 500 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
17.3.2.3. | 2° | a) | | | meer dan 1 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | 2 | | | | A*
17.3.2.3. | | b) | | | meer dan 500 kg tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-3fa0e166a226a0e54c523dab (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3, lk-5379f79a-2bd4-41c3-974c-2ca275a7f689)

```text
17.3.2.3. | 3° | meer dan 50 ton | | | | | 1 | | B | M2 | B*
17.3.3. | oxiderende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS03 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.3. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.3. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.3. | 2° | a) | | meer dan 20 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.3. | 2° | b) | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.3. | 3° | meer dan 50 ton | | | | | 1 | | B | P, M2 | B
17.3.4. | bijtende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS05 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.4. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.4. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.4. | 2° | a) | | meer dan 20 ton tot en met 100 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.4. | 2° | b) | | meer dan 2 ton tot en met 100 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.4. | 3° | meer dan 100 ton | | | | | 1 | | B | M2 | B
17.3.5. | giftige vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS06 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.5. | 1° | a) | 10 kg tot en met 2 ton, als de inrichting volledig is gelegen in industriegebied | | | | 3
17.3.5. | | b) | 10 kg tot en met 200 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 3
17.3.5. | 2° | a) | meer dan 2 ton tot en met 5 ton, als de inrichting volledig is gelegen in industriegebied | | | | 2 | | | | A
17.3.5. | | b) | meer dan 200 kg tot en met 5 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 2 | | | | A
| 3° | meer dan 5 ton | | | | | 1 | G | B | M2 | B
17.3.6. | schadelijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS07 ( ) met een gezamenlijke opslagcapaciteit van:
```

### flemish-water-catchment-delineation-decree-1985 p-06a4d3f37d70d8fe496ab93f (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
[... (opgeh. B.V.R. 12 januari 1999, art. 80, I: 1 juni 1999) ]
```

### flemish-water-catchment-delineation-decree-1985 p-e47f66dc6ed1b579c3bc5169 (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
Een waterwingebied wordt begrensd door de lijn die op maximaal 20 m afstand ligt van de buitengrenzen van de kunstwerken en inrichtingen, bestemd voor het winnen en verzamelen van grondwater.
```

### flemish-water-catchment-delineation-decree-1985 p-49095dc5291bd9b2a616870d (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
De beschermingszones worden afgebakend als volgt:
1° de beschermingszones type I: door het geheel der punten, vanwaar het water de putten, opvangplaatsen, enz. van het waterwingebied kan bereiken na een tijd die kleiner is dan 24 uur en met als minimale buitengrens voor deze zone, de grens van het waterwingebied;
2° de beschermingszone type II, "bacteriologische zone": door het geheel der punten vanwaar het water de putten, opvangplaatsen, enz. van het waterwingebied kan bereiken na een tijd van minder dan zestig dagen, met als buitenste maximale grens een lijn, gelegen op 150 m voor artesische grondwaterwinningen en 300 m voor alle andere;
3° de beschermingszone type III, "chemische zone": door het geheel der punten van het voedingsgebied van de grondwaterwinning, met voor freatische waterlagen als een buitenste grens, een lijn gelegen op maximum 2 000 m van de grens van het waterwingebied.
```

### flemish-water-catchment-delineation-decree-1985 p-e36b14b9bb98104d413e0a91 (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
Voor de bepaling van de tijd, die het grondwater nodig heeft om de winplaats te bereiken, wordt geen rekening gehouden met de tijd, die het water nodig heeft om in een oppervlaktelaag van 0,60 m dikte door de dringen in groengebieden, agrarische gebieden en bosgebieden en van 3 m in woon- en industriezones en ambachtelijke zones.
De begrenzing en afbakening van de beschermingszones mag natuurlijke of kunstmatige topografische richtpunten zoals wegen, waterlopen, afsluitingen, of administratieve grenzen zoals kadastrale secties omvatten, die dienstig kunnen zijn bij het zich oriënteren ter plaatse, zelfs wanneer hun ligging niet strikt beantwoordt aan de bepalingen van artikel 20.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-cd7a472c724eaf25867d4089 (context by lk-323308df-b344-4dbf-b49a-d8e89417c98a)

```text
Fenolindex | 1
DOC (**) | 500
TDS (***) | 4000
(*) als de afvalstoffen niet aan deze waarden voor sulfaat voldoen, kunnen ze toch als in overeenstemming zijnde met de aanvaardingscriteria worden beschouwd als de uitloging een van de volgende waarden niet overschrijden 1 500 mg/l uitgedrukt als C0 bij L/S 0,1 l/kg en 6 000 mg/kg bij L/S = 10 l/kg. Er zal een kolomproef nodig zijn om de grenswaarde te bepalen bij L/S = 0,1 l/kg onder omstandigheden van initieel evenwicht, terwijl de waarde bij L/S = 10 l/kg kan worden bepaald door ofwel een schudproef ofwel een kolomproef onder omstandigheden die lokaal evenwicht benaderen.
(**) als de afvalstoffen hij hun eigen pH-waarde niet aan deze waarden voor DOC voldoen, kunnen ze eventueel worden getest bij L/S = 10 l/kg en een pH tussen 7,5 en 8,0. De afvalstoffen kunnen worden beschouwd als zijnde in overeenstemming met de aanvaardingscriteria voor DOC, als het resultaat van deze bepaling niet hoger is dan 500 mg/kg. (Er is een ontwerpmethode beschikbaar op basis van de voorlopige EN 14429.)
(***) de waarde voor totaal opgeloste vaste stoffen (« Totaal Opgeloste Vaste Stoffen » (TDS)) kan als alternatief voor de waarden voor sulfaat en chloride worden gebruikt.
2° Grenswaarden voor het totaalgehalte van organische parameters
Behalve aan de grenswaarden voor uitloging, vermeld in punt 1°, moeten inerte afvalstoffen aan de volgende aanvullende grenswaarden voldoen:
Parameter | Waarde mg/kg droge stof
TOC (totaal organische koolstof) | 30000 (*)
BTEX Benzeen Ethylbenzeen Styreen Tolueen Xyleen BTEX som | 0,5 5 1,5 6 6 Som < 6
PCB's (polychloorbifenylen, 7 congeneren) | 1
Minerale olie (C10 t/m C40) | 500
PAK's (polycyclische aromatische koolwaterstoffen): Benzo(a)antraceen Benzo(a)pyreen Benzo(ghi)peryleen Benzo(b)fluoranteen Benzo(k)fluoranteen Chryseen Fenantreen Fluoranteen Indeno(1,2,3cd)pyreen Naftaleen Acenafteen Acenaftyleen Antraceen Dibenzo(a,h)antraceen Fluoreen Pyreen | 30 7.2 10 4.4 10 20 30 30 15 6 6.2 1.2 10 3.2 20 46
(*) In geval van grond kan in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit een hogere grenswaarde worden toegestaan als voor DOC een waarde van 500 mg/kg niet overschreden wordt bij L/S 10 l/kg en de pH-waarde van de grond zelf dan wel een pH tussen 7,5 en 8 heeft.
```

### flemish-vlarem-ii-1995 p-ce326a3f14c1d5a266fc4916 (cited by lk-323308df-b344-4dbf-b49a-d8e89417c98a)

```text
ART. 5.2.4.1.8. (vanaf 2024-04-08)
Criteria voor stortplaatsen voor niet gevaarlijke afvalstoffen
```

### flemish-vlarem-ii-1995 p-c8a7cad1cb5727602dbde0f6 (cited by lk-323308df-b344-4dbf-b49a-d8e89417c98a)

```text
§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1, 5.2.4.1.9 en 5.2.4.1.10 kunnen op een stortplaats van categorie 2, bedoeld in subrubriek 2.3.6, b) van de indelingslijst, de volgende afvalstoffen van huishoudelijke of andere herkomst, worden gestort :
1° huishoudelijke afvalstoffen die langs de normale ophaalbeurten door de gemeente of in haar opdracht worden opgehaald, met uitzondering van de afvalstoffen die gezien de recuperatieverplichtingen selectief werden ingezameld of opgehaald;
2° met huishoudelijke afvalstoffen gelijkgestelde afvalstoffen;
3° bedrijfsafvalstoffen die omwille van aard of samenstelling vergelijkbaar zijn met huishoudelijke afvalstoffen;
4° volgende afvalstoffen :
a) steekvaste afvalstoffen afkomstig van vetvangers van huishoudelijke aard;
b) steekvaste afvalstoffen afkomstig van het normaal onderhoud van openbare rioleringsnetten;
c) zand en roostergoed van rioolwaterzuiveringsinstallaties;
d) zuiveringsslib van het behandelen of bereiden van drinkwater;
e) zuiveringsslib van het biologisch behandelen van afvalwater en rioolwater;
f) bodemas van de verbranding van huishoudelijke afvalstoffen met uitzondering van de vliegas en andere afvalstoffen afkomstig van de afgasbehandelingsinstallatie;
5° andere biologisch afbreekbare afvalstoffen van de levensmiddelensector; plantsoenafval, tuinafval, boom- en wortelstronken;
6° puin, afbraakmaterialen met uitzondering van asbesthoudende afvalstoffen;
7° niet-risicohoudend medisch afval, afkomstig van de geneeskundige praktijk;
8° niet gevaarlijke afvalstoffen van ieder andere oorsprong die voldoen aan de aanvaardingscriteria voor de aanvaarding van afvalstoffen op stortplaatsen voor niet gevaarlijk afval;
9° stabiele, niet-reactieve gevaarlijke afvalstoffen (bijV. - verharde of verglaasde afvalstoffen) met een uitlooggedrag dat gelijkwaardig is aan dat van de niet gevaarlijke afvalstoffen en die voldoen aan de vastgestelde criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor niet gevaarlijk afval; deze gevaarlijke afvalstoffen worden niet gestort in cellen die zijn bestemd voor biologisch afbreekbare niet gevaarlijke afvalstoffen.
```

### flemish-vlarem-ii-1995 p-5d664b78767ab5c1c0962a9c (context by lk-323308df-b344-4dbf-b49a-d8e89417c98a)

```text
§ 2. Als beperking op § 1 mogen op een stortplaats van categorie 2 slechts die afvalstoffen worden aanvaard die uitdrukkelijk in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn toegelaten.
```

### flemish-vlarem-ii-1995 p-05b7d89811a3d764e95024c0 (context by lk-52a2bd62-f1d5-4e81-936a-6d323361d5db)

```text
2° Meetkamer:
In de nabijheid van de in sub 1° bedoelde meetgoot dient een goed geventileerde, gesloten en gemakkelijk betreedbare meetkamer voorzien die:
a) derwijze is geconstrueerd dat de nodige meet- en monstername-apparatuur erin kan worden opgesteld;
b) afgrendlbaar is;
c) is uitgerust met:
i) stromend water;
ii) tenminste drie tweepolige stopcontacten met aarding voor afname van een elektrische voeding van 220 volt wisselstroom (50 Hz), 15 Ampère;
iii) een kunstmatige verlichting die een lichtsterkte in de meetkamer verzekert van tenminste 200 lux.
3° Meet- en monstername-apparatuur:
a) een debietmeter:
i) die continu een signaal afgeeft dat kan gebruikt worden voor de sturing van de monstername-apparatuur;
ii) waaraan een registratiesysteem is gekoppeld dat naast het ogenblikkelijk debiet eveneens het totaal per uur registreert en 24-uur periodes totaliseert;
iii) waarvan de hoogte-meetelektrode vast is opgesteld in de in sub 1° bedoelde meetput of meetgoot;
iv) die een continu signaal 4-20mA analoog met het geloosde debiet afgeeft, voor aansluiting externe controle-apparatuur;
b) monstername-apparatuur:
i) dat toelaat gedurende tenminste vier dagen autonoom mengmonsters van tenminste 6 liter per dag samen te stellen en dit proportioneel met het debiet van het geloosde afvalwater;
ii) dat de voormelde mengmonsters automatisch plaatst en bewaart in een gekoelde ruimte (maximumtemperatuur 4° C) die afgrendelbaar is;
iii) dat na het beëindigen van de ingestelde monsternamecyclus zichzelf automatisch uitschakelt met uitzondering van het koelsysteem voor de voormelde gekoelde ruimte;
iv) waarbij de aanvoerleiding voor het verzamelen van de monsters in de in sub 1° bedoelde meetput of meetgoot vast is opgesteld, op een zodanige wijze dat zelfs bij zeer laag debiet nog voldoende afvalwater kan overgebracht worden naar de monsternemer; de aanvoerleiding mag voorzien worden van een filter, op voorwaarde dat deze filter derwijze is geconstrueerd dat deeltjes met een diameter kleiner of gelijk aan 2 mm niet tegengehouden worden;
v) dat beveiligd is overeenkomstig het Algemeen Reglement op de Elektrische Installaties (AREI);
```

### flemish-vlarem-ii-1995 p-3e2fb30f90c3006e2632bb96 (cited by lk-52a2bd62-f1d5-4e81-936a-6d323361d5db)

```text
vi) dat bestand is tegen langdurige nullozingen.
C) Controle-inrichting bij gesloten afvoer:
De controle-inrichting omvat in dit geval de volgende onderdelen: een debietmeetsysteem en, als de meting van andere parameters verplicht is, ook meet- en monstername-apparatuur.
Die onderdelen beantwoorden aan de volgende vereisten:
1° debietmeetsysteem:
Behalve waar aangetoond wordt dat het technisch niet mogelijk is, wordt in een inductieve magnetische debietmeter voorzien:
a) waarvan het meetbereik afgestemd is op het geloosde debiet en de watersnelheid voldoet aan de minimale eisen van de fabrikant;
b) die gekalibreerd en gecontroleerd wordt volgens de code van goede praktijk voor installatie, onderhoud en controle van elektromagnetische debietsmeting van afvalwater. Dat houdt een fabriekskalibratie en minimaal een tweejaarlijkse controle in. Bij een monsternamecampagne in het kader van een afvalwaterheffingzijn een jaarlijkse controle en verzegeling vereist. De exploitant houdt een technisch dossier en een logboek per debietsmeter, conform de voormelde code van goede praktijk, ter inzage voor de toezichthouder en de Vlaamse Milieumaatschappij. Dat technisch dossier en logboek moeten uiterlijk op 1 juli 2020 beschikbaar zijn;
c) waarvan de meetfout van de gecontroleerde debietmeter niet meer dan 5% mag bedragen. Als dat wel het geval is, worden er onmiddellijk corrigerende acties ondernomen. Als de meetfout daarna meer dan 5% bedraagt, wordt er overgegaan tot herkalibratie of vervanging;
d) die voorzien is van een kentekenplaatje met de aanduiding van het debiet dat overeenstemt met 20 mA.
Stroomafwaarts van de inductieve magnetische debietmeter moet een monster van het afvalwater genomen kunnen worden.
In de onmiddellijke omgeving van de inductieve meter, binnen een straal van 5 meter, zijn de volgende voorzieningen voorhanden:
a) stromend water
b) tweepolige stopcontacten met aarding voor de afname van een elektrische voeding van 220 volt wisselstroom (50Hz), 15 ampère
c) een kunstmatige verlichting;
2° meet- en monstername-apparatuur:
a) een debietlogger:
1) die continu een signaal afgeeft dat gebruikt kan worden voor de sturing van de monstername-apparatuur;
2) waaraan een registratiesysteem is gekoppeld dat naast het ogenblikkelijke debiet ook het totaal per uur registreert en 24-uur periodes totaliseert;
b) monstername-apparatuur:
```

### flemish-vlarem-ii-1995 p-0a70006077381400491dd36a (cited by lk-52a2bd62-f1d5-4e81-936a-6d323361d5db)

```text
1) die toelaat gedurende ten minste vier dagen autonoom mengmonsters van ten minste 6 liter per dag samen te stellen en dit proportioneel met het debiet van het geloosde afvalwater;
2) die de voormelde mengmonsters automatisch plaatst en bewaart in een gekoelde ruimte (maximumtemperatuur 4 ° C) die afgrendelbaar is;
3) die, nadat de ingestelde monsternamecyclus beëindigd is, zichzelf automatisch uitschakelt, met uitzondering van het koelsysteem voor de voormelde gekoelde ruimte;
4) die beveiligd is overeenkomstig het Algemeen Reglement op de Elektrische Installaties (AREI);
5) die bestand is tegen langdurige nullozingen..
D) FIGUREN EN TABEL:
De figuren en de tabel waarnaar in deze bijlage wordt verwezen, zijn als aanhangsel toegevoegd aan deze bijlage. (niet opgenomen)
BIJLAGE 4.2.5.2.(deel 4) (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-b2073d57f1d0056cee6f823c (context by lk-52a2bd62-f1d5-4e81-936a-6d323361d5db)

```text
§2. Voor de parameters die niet in paragraaf 1 zijn vermeld, worden de volgende methoden toegepast waarbij de meetonzekerheid maximaal 50% bedraagt:
1° de methoden, vermeld in de toepasselijke bepalingen in de wetten, decreten en besluiten die van toepassing zijn in het Vlaamse Gewest;
2° de methoden, vermeld in Belgische normen die uitgegeven zijn door het NBN;
3° de methoden, vermeld in normen die uitgegeven zijn door het Comité Européen de Normalisation (CEN);
4° de methoden, vermeld in normen die uitgegeven zijn door de International Organisation for Standardization (ISO);
5° de methoden van een in die materie onderlegde instelling of erkend laboratorium, die door het referentielaboratorium van het Vlaamse Gewest, vermeld in artikel 4, §1, 36°, van het VLAREL en de afdeling Milieu, bevoegd voor de omgevingsvergunning, geschikt bevonden zijn.
De volgorde, vermeld in het eerste lid, is bepalend. De minister, bevoegd voor het leefmilieu en het waterbeleid, kan het methoden-type als vermeld in het eerste lid, 3° en 4°, bepalen.
```

### flemish-vlarem-ii-1995 p-35bf070b6c2e1ac38e76325c (context by lk-52a2bd62-f1d5-4e81-936a-6d323361d5db)

```text
ART. 4.2.5.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-654eebffec521060ae1db62e (cited by lk-52a2bd62-f1d5-4e81-936a-6d323361d5db)

```text
§ 1. Bedrijfsafvalwater van inrichtingen die een maximum hoeveelheid bedrijfsafvalwater van meer dan 2 m3 per dag of 50 m3 per maand of 500 m3 per jaar lozen, moet worden geloosd via een controle-inrichting die alle waarborgen biedt om de kwaliteit van het werkelijk geloosde afvalwater te controleren en die inzonderheid toelaat gemakkelijk monsters van het geloosde water te nemen.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit dient deze controle-inrichting vanaf de hierna vermelde debieten bovendien te beantwoorden aan de volgende eisen:
- voor debieten > 2 m3/uur of > 20 m3/dag: de plaatsing van een meetgoot (bij voorkeur) volgens de in bijlage 4.2.5.1. bij dit besluit gevoegde omschrijving en gestelde eisen of een andere evenwaardige meetmogelijkheid;
- voor debieten > 50 m3/uur (lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat) of > 100 m3/uur (lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat): de plaatsing van debietsmeet- en bemonsteringsapparatuur volgens de in bijlage 4.2.5.1. bij dit besluit gevoegde omschrijving en gestelde eisen.
```

### flemish-vlarem-ii-1995 p-8337f0e2d46dbcbea100eb05 (context by lk-52a2bd62-f1d5-4e81-936a-6d323361d5db)

```text
§ 2. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit dient de in § 1 voorgeschreven bemonsteringsapparatuur steeds in werking te zijn volgens de voorschriften van de constructeur, en in die zin dat er te allen tijde een 24-uur debietsproportioneel mengmonster kan worden genomen, om toe te laten de in art. 4.2.6.1. beschreven controlebemonstering uit te voeren.
```

### flemish-vlarem-ii-1995 p-d825012be23839c412b939f0 (cited by lk-5379f79a-2bd4-41c3-974c-2ca275a7f689)

```text
§1. De vereiste maatregelen worden getroffen om de houders maximaal tegen mechanische beschadiging en corrosie te beschermen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-8790b82c208fcbcf94ab877b (cited by lk-5379f79a-2bd4-41c3-974c-2ca275a7f689)

```text
§2. De afstand tussen de houder en de grenzen van de percelen van derden bedraagt ten minste drie meter. De afstand tussen de houder en de kelderruimte van eigen bedrijfsgebouwen, bedraagt ten minste twee meter. De afstand tussen de houder en de muur van eigen bedrijfsgebouwen bedraagt ten minste 0,75 meter. De onderlinge afstand tussen de houders bedraagt ten minste 0,5 meter.
De afstand tussen de houder voor brandbare vloeistoffen die geen deel uitmaken van een verdeelinstallatie, en de grenzen van de percelen van derden bedraagt ten minste 1 meter.
```

### flemish-vlarem-ii-1995 p-79f175108f9c193f6e2fa49d (cited by lk-5379f79a-2bd4-41c3-974c-2ca275a7f689)

```text
§3. Bij gevaar voor overstroming of hoge waterstand worden de nodige voorzieningen aangebracht om te beletten dat de ledige houders zouden worden opgelicht.
```

### flemish-vlarem-ii-1995 p-da569a922f88b1773fe8e3f6 (cited by lk-5379f79a-2bd4-41c3-974c-2ca275a7f689)

```text
ART. 5.6.1.2.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-5aa6d5319b61d86b85815926 (context by lk-5379f79a-2bd4-41c3-974c-2ca275a7f689)

```text
ART. 5.6.1.2.3. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-4aeaca627ce4744b4b4277bc (context by lk-5379f79a-2bd4-41c3-974c-2ca275a7f689)

```text
ART. 5.6.1.1.13. (vanaf 2015-06-01)
Met behoud van de toepassing van dit hoofdstuk, gebeurt het transport, de plaatsing en de aansluiting van houders volgens de geldende Belgische of Europese normen.
```

### flemish-vlarem-ii-1995 p-5ef0f9cb87f2c7ba81c400bb (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
18. Kaliumnitraat (1 250/5 000)
Dit is van toepassing op samengestelde meststoffen op basis van kaliumnitraat (in kristalvorm) die dezelfde gevaarlijke eigenschappen als zuiver kaliumnitraat hebben.
19. Opgewaardeerd biogas
Voor de toepassing van deze bijlage kan opgewaardeerd biogas worden ingedeeld onder rubriek 18 van deel 2 van bijlage 6 als het verwerkt is in overeenstemming met de toepasselijke normen voor gezuiverd en opgewaardeerd biogas, waardoor een kwaliteit gewaarborgd is die overeenkomt met die van aardgas, met inbegrip van de hoeveelheid methaan, en het ten hoogste 1% zuurstof bevat.
20. Polychloordibenzofuranen en polychloordibenzodioxinen
De hoeveelheden polychloordibenzofuranen en polychloordibenzodioxinen worden berekend aan de hand van de volgende wegingsfactoren:
WHO 2005 Toxic Equivalency Factors
2,3,7,8-TCDD | 1 | 2,3,7,8-TCDF | 0,1
1,2,3,7,8-PeCDD | 1 | 2,3,4,7,8-PeCDF | 0,3
| | 1,2,3, 7,8-PeCDF | 0,03
1,2,3,4,7,8-HxCDD | 0,1
1,2,3,6,7,8-HxCDD | 0,1 | 1,2,3,4,7,8-HxCDF | 0,1
1,2,3,7,8,9-HxCDD | 0,1 | 1,2,3,7,8,9-HxCDF | 0,1
| | 1,2,3,6,7,8-HxCDF | 0,1
1,2,3,4,6,7,8-HpCDD | 0,01 | 2,3,4,6,7,8-HxCDF | 0,1
OCDD | 0,0003 | 1,2,3,4,6,7,8-HpCDF | 0,01
| | 1,2,3,4, 7,8,9-HpCDF | 0,01
| | OCDF | 0,0003
(T=tetra, P=penta, Hx=hexa, Hp=hepta, O=octa)
21. Als deze gevaarlijke stof ook onder categorie P5a ontvlambare vloeistoffen of P5b ontvlambare vloeistoffen valt, geldt voor de toepassing van deze bijlage de laagste drempelwaarde.
```

### flemish-vlarem-ii-1995 p-5ef7d08ee68abe7d7e244711 (cited by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
BIJLAGE 5.2.1.7. (vanaf 2019-10-01)
Bijlage 5.2.1.7. Lijst van afvalstoffen die ter voorkoming van hemelwaterverontreiniging overdekt worden opgeslagen
1° niet-uitgelekte ongereinigde verpakkingen of vaten, met uitzondering van gebaald PMD/P+MD of gesloten PMD/P+MD-zakken in een container
2° metaaldraaisels
3° afgedankte transformatoren en condensatoren
4° afgedankte elektrische en elektronische apparatuur
5° afgedankte elektromotoren zonder gesloten behuizing
6° afgedankte oliedrukkabels
7° afgedankte gepantserde papier-loodkabels
8° afgedankte papiergeïsoleerde grondkabels
9° afgedankte batterijen en accu’s
10° afgedankte inktpatronen en tonerpoeder
11° afgedankte oliefilters, oliehoudende poetsdoeken, gebruikt absorptiemateriaal
12° afgedankte schokdempers
BIJLAGE 5.3.2. 1 (vanaf 2019-10-01)
1. Aardappelverwerking (inrichtingen, vermeld in rubriek 45.13.a en 45.13.b van de indelingslijst):
a) lozing in oppervlaktewater:
parameters in mg/l, tenzij het anders vermeld is | van toepassing tot en met 30 juni 2021 | van toepassing vanaf 1 juli 2021(*)
ondergrens pH pH-eenheid | 6,5 | 6,5
bovengrens pH pH-eenheid | 9,0 | 9,0
```

### flemish-vlarem-ii-1995 p-f6b6cfb847d5c7632289f520 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
temperatuur ° C | 30,0 | 30,0
afmeting zwevende deeltjes mm | 2,0 | 1,5
zwevende stoffen | 60,0 | 60,0
bezinkbare stoffen ml/l | 1,50 | 1,50
perchloorethyleenextraheerbare apolaire stoffen | 5,0 | 5,0
som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen | 3,0 | 3,0
olie en vet | n.v.w.b. | n.v.w.b.
BZV mg O2/l | 25,0 | 25,0
som (chloorprofam, profam, thiabenzadol) | 0,50 | 0,50
CZV mg O2/l | 200,0 | 100,0 tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 125,0 (**)
Kjeldahlstikstof mg N/l | 20,0
ammonium mg N/l | 5,0
totaal stikstof | | 15,0 tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 20,0 (***)
sulfiet | 1,0 | 1,0
totaal fosfor | | 1) Diepvries- en chipsbedrijven: 5,0 met een jaargemiddelde van 2,5 (****) 2) Verwerkers van verse aardappelbedrijven: 5,0
chloride | | v.g.t.g.
(*) Op de datum van de inwerkingtreding van deze voorwaarden hebben ze voorrang op de bijzondere milieuvoorwaarden die dezelfde problematiek regelen. In afwijking daarvan blijven de strengere bijzondere milieuvoorwaarden uit de vergunning die op die datum loopt, verder gelden.
(**) Conform BBT is de maximale lozingsnorm 100,0 mg/l voor diepvries- en chipsbedrijven, maar die norm kan hoger liggen voor verwerkers van verse aardappelproducten, met een maximum van 125,0 mg/l.
(***) Conform BBT is de maximale lozingsnorm 15,0 mg/l voor verwerkers van verse aardappelproducten, maar die norm kan hoger liggen voor diepvries- en chipsbedrijven, met een maximum van 20,0 mg/l.
(****) jaargemiddelde = het voortschrijdende rekenkundig gemiddelde van de beschikbare analyseresultaten van de voorafgaande twaalf maanden. De analyseresultaten zijn de resultaten van de 24 monsters van het verplichte zelfcontroleprogramma.
```

### flemish-vlarem-ii-1995 p-932f3fe31ae03908c22a466d (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
§ 5. Verontreinigd hemelwater moet worden opgevangen en behandeld zoals het overige afvalwater van de inrichting.
Behalve in geval van andersluidende bepalingen als vermeld in dit hoofdstuk, voorzien inrichtingen voor de opslag van afvalstoffen, vermeld in rubriek 2.1.1, 2.1.2, 2.2.1 en 2.2.2 van de indelingslijst, met uitzondering van inrichtingen voor de opslag van inerte afvalstoffen en niet-teerhoudend asfalt, de niet-overdekte buitenopslag van afvalstoffen minimaal van een slibvang en een KWS-afscheider voor de behandeling van het verontreinigd hemelwater, afkomstig van deze opslagplaats tenzij het afvalwater al gezuiverd wordt via een eigen waterzuiveringsinstallatie. De koolwaterstofafscheider werkt en wordt onderhouden conform afdeling 4.2.3bis.
Voor de lozing van verontreinigd hemelwater dat afkomstig is van de inrichtingen, vermeld in het tweede lid, waarvan de niet-overdekte buitenopslag van de afvalstoffen, met uitzondering van de opslag van de inerte afvalstoffen en niet-teerhoudend asfalt, een opslagcapaciteit van meer dan 4000 ton betreft, zijn, behalve als dat anders is bepaald in de vergunning, de sectorale normen, vermeld in bijlage 5.3.2, 48°, van toepassing. De opslagcapaciteit van de inrichting wordt bepaald overeenkomstig de vergunning en bij ontstentenis overeenkomstig het goedgekeurde werkplan.
Voor de lozing van verontreinigd hemelwater dat afkomstig is van de inrichtingen, vermeld in het tweede lid, waarvan de niet-overdekte buitenopslag van de afvalstoffen, met uitzondering van de opslag van de inerte afvalstoffen en niet-teerhoudend asfalt, een opslagcapaciteit van 4000 ton of minder betreft, moet er voldaan worden aan de nodige preventieve maatregelen.
Voor ingedeelde inrichtingen of activiteiten die voor 26 september 2022 vergund zijn, gelden de verplichtingen, vermeld in het tweede lid, vanaf 26 september 2023.
```

### flemish-vlarem-ii-1995 p-f29cdfa6390b49635705acd0 (cited by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
§6. Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of tenzij het afvalwater gezuiverd wordt via een eigen waterzuiveringsinstallatie worden de afvalstoffen in de lijst, vermeld in bijlage 5.2.1.7, die bij dit besluit is gevoegd, overdekt opgeslagen. De minister kan bijlage 5.2.1.7 aanvullen of wijzigen.
Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden de verplichtingen, vermeld in het eerste lid, vanaf 1 oktober 2022.
```

### flemish-vlarem-ii-1995 p-6148294db56429603348ce44 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
ART. 5.2.2.1.1. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-d57f2bcad2753e59ab08f457 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten.
```

### flemish-vlarem-ii-1995 p-516a3862efc1c268a557b9e6 (cited by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd.
```

### flemish-vlarem-ii-1995 p-2f3a8665f4e0fdefa9d18311 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
§ 4. De hierna volgende algemene uitbatingsvoorwaarden worden, naargelang het type inrichting, aangevuld door de voorwaarden, opgenomen onder de afdelingen 5.2.2. (inrichtingen voor het opslaan en behandelen van afvalstoffen), 5.2.3. (verbrandingsinrichtingen voor afvalstoffen), 5.2.4. (stortplaatsen voor afvalstoffen in of op de bodem) en 5.2.5. (mono-stortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net).
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-1c2759759b4315dd5594c710 (context by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
ART 5.53.6.1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-2cafc00278df0126aa3c5101 (cited by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
§1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:
1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;
2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;
3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;
4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5.
```

### flemish-vlarem-ii-1995 p-fb9904cf6cac8210dfd71c00 (cited by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
§2. Het netto onttrokken volume bemalingswater wordt maximaal beperkt of maximaal weer in de ondergrond gebracht, telkens door gebruik te maken van de beste beschikbare technieken. Bemalingswater weer in de ondergrond brengen is mogelijk door te retourneren via retourputten in de watervoerende laag waaruit het is onttrokken, of door het bemalingswater te infiltreren via een infiltratievoorziening zoals een infiltratieput, een infiltratiebekken of een infiltratiegracht. Het weer in de ondergrond brengen veroorzaakt geen wateroverlast voor derden.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoet het bemalingswater dat weer in de ondergrond wordt ingebracht, aan:
1° de milieukwaliteitsnormen voor grondwater voor ongewenste stoffen, voor toxische stoffen en voor de pH, vermeld in artikel 2.4.1.1, §2, eerste lid, van dit besluit;
2° de richtwaarde voor grondwater, vermeld in bijlage II van het VLAREBO-besluit van 14 december 2007, als er voor de stof geen milieukwaliteitsnorm gedefinieerd is conform artikel 2.4.1.1, §2, eerste lid, van dit besluit;
3° voor gevaarlijke stoffen, als een waarde voor de stof ontbreekt als vermeld in punt 1° en 2°: de rapportagegrens voor grondwater volgens de referentiemeetmethode.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag:
1° bemalingswater met een geleidbaarheid bij 20 °C hoger dan 1600 μS/cm alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere geleidbaarheid heeft;
2° bemalingswater met een chlorideconcentratie hoger dan 250 mg/l alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere chlorideconcentratie heeft.
Voor bestaande ingedeelde inrichtingen of activiteiten geldt een nieuwe, strengere waarde als vermeld in het tweede lid, na achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van de nieuwe waarden. Onder bestaande ingedeelde inrichtingen of activiteiten worden de ingedeelde inrichtingen of activiteiten verstaan die vergund zijn, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is ingediend voor de publicatie van de nieuwe waarde.
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, minstens een gedeelte van het bemalingswater, afkomstig van bemalingen die gekoppeld zijn aan een bouwput die langer actief zijn dan dertig dagen, weer in de ondergrond gebracht als er een infiltratievoorziening aangebracht kan worden, op openbaar domein of op terreinen van de werf, die bereikt kan worden via openbaar domein of via terrein van de werf met een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt de afstand, vermeld in het vijfde lid, verhoogd tot 500 meter voor bemalingen die gekoppeld zijn aan een bouwput die in klasse 1 ingedeeld zijn en die langer dan zes maanden actief zijn.
Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, bij de delen van de bemalingsinstallatie voor een bouwput die langer actief is dan dertig dagen waarbij de maximale verlaging van het grondwaterpeil meer dan zes meter onder het maaiveld bedraagt, het bemalingswater voor minimaal 75% van het onttrokken debiet weer in de ondergrond gebracht.
Het vijfde, zesde en zevende lid zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en die uiterlijk zijn opgestart op 31 december 2026.
```

### flemish-vlarem-ii-1995 p-086976b085a6314103af797c (context by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
§3. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het gedeelte van het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie, worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie.
De exploitant neemt bij het beschikbaar stellen van bemalingswater alle mogelijke maatregelen om bijkomende hinder te voorkomen. Er wordt in aftappunten voorzien op veilig bereikbare plaatsen. Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. De uren waarop bemalingswater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt.
```

### flemish-vlarem-ii-1995 p-2d44f5903010f804aab1e814 (cited by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
§4. Het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt of nuttig hergebruikt kan worden, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn.
```

### flemish-vlarem-ii-1995 p-3fafaac3c3276ca2d8722b8b (cited by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
§5. Lozing op een openbare riolering is alleen toegestaan als het conform de beste beschikbare technieken niet mogelijk is om zich op een andere manier van dat water te ontdoen. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag bemalingswater niet geloosd worden in de openbare riolering als via openbaar domein een kunstmatige afvoer voor hemelwater of oppervlaktewater bereikt kan worden door een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
De lozing van het bemalingswater veroorzaakt geen wateroverlast voor derden.
```

### flemish-vlarem-ii-1995 p-de0cff12491d34fb83946353 (context by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
ART 5.53.6.1.4. (vanaf 2025-04-08)
Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting een meetinrichting als vermeld in artikel 5.53.3.2.
In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | | | | | | | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | | | | | | | 2 | G
49.3. | […] | | | | | | | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | | | | | | | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
51.1. | 1° | | | inrichtingen voor activiteiten van risiconiveau 1 | | | | 3
51.1. | 2° | | | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | 1 | G | N
51.1. | 3° | | | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | 1 | G | A | M2
51.1. | 4° | | | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | 1 | G | A | M2
51.2. | Pathogene organismen
51.2. | andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
51.2. | 1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | | | 1 | G | N
51.2. | 2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | | | 1 | G | A | M2
51.2. | 3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | | | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
52.1.1. | 1° | | | indirecte lozing van huishoudelijk afvalwater in grondwater | | | | 2 | W
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
52.1.1. | 2° | | | indirecte lozing van bedrijfsafvalwater in grondwater | | | | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | | | | | | | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | | | | | | | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | | | | | | | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | | | | | | | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3
53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
53.3. | 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | | | | | | | 1
53.3. | 2° andere bestaande drainering dan de drainering, vermeld in punt 1° | | | | | | | 3
53.3. | 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | | | | | | | 3 | | N
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (context by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
53.3. | 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | | | | | | | 2
53.3. | 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | | | | | | | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
53.5. | In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
53.5. | 1° | | | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.5. | | | | a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | | | | 3
53.5. | | | | b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | | | | 2 | W
53.5. | 2° | | | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | | | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | | | | 3
| | | | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | | | | 1 | W | N
| 3° | | | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | | | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | | | | 3
| | | | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | | | | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
53.6. | 1° | | | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
53.6. | | | | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | | | | 3
53.6. | | | | b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
```

### flemish-integral-water-policy-decree-2018-codified p-3b84570554dbd2835884b4b0 (context by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
ART 2.6.2.1. (vanaf 2023-01-23)
```

### flemish-integral-water-policy-decree-2018-codified p-638b4e6340bf9254e701d353 (cited by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
§1. De Vennootschap sluit in het kader van de aan haar toevertrouwde taken, vermeld in artikel 2.6.1.1.1., §2, en onder toezicht van de Vlaamse Milieumaatschappij, een saneringscontract met de exploitant op vraag van de exploitant zelf of wanneer dit als bijzondere voorwaarde in haar lozings- of omgevingsvergunning werd opgenomen en de exploitant aldus verplicht is een saneringscontract te sluiten.
Het saneringscontract heeft betrekking op de sanering van het geloosde afvalwater dat afkomstig is uit de normale bedrijfsactiviteiten, vermeld in de omgevings- of lozingsvergunning of dat afkomstig is uit een bronbemaling waarvoor een schriftelijke toelating van de Vennootschap verkregen werd overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem.
De lozing kan permanent of tijdelijk van aard zijn, maar vindt steeds plaats gedurende een op voorhand vastgelegde periode en is niet het gevolg van een calamiteit als vermeld in artikel 2.6.2.2., §1, tweede lid.
Het afvalwater kan afkomstig zijn van het water geleverd door een openbare watervoorzieningsmaatschappij of van een eigen waterwinning.
```

### flemish-integral-water-policy-decree-2018-codified p-e00d013f49a9c02a4fff279b (context by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
§2. Het afvalwater dat het voorwerp uitmaakt van dit saneringscontract:
1° is niet afkomstig uit huishoudelijke activiteiten. Het omvat dus alle afvalwater afkomstig van activiteiten als vermeld in de bijlage 5, met uitzondering van de activiteit 56 « lozingen uit huishoudelijke activiteiten »;
2° en wordt geloosd in:
a) een openbare riolering aangesloten op een operationele openbare rioolwaterzuiveringsinstallatie;
b) een operationele openbare rioolwaterzuiveringsinstallatie via een bestaande privaatrechtelijke of ten laste van de vergunde exploitant aan de Vennootschap voor uitvoering opgedragen toevoerleiding;
c) een openbare riolering waarvan de aansluiting op een operationele of overeenkomstig artikel 2.6.1.1.1., §2 ter uitvoering aan de Vennootschap opgedragen openbare waterzuiveringsinstallatie is voorzien op basis van het zoneringsplan, vermeld in artikel 10.2.3, §1, 20°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, geldig op 1 januari van het jaar in kwestie;
3° en maakt het voorwerp uit van een omgevings- of lozingsvergunning of een schriftelijke toelating van de Vennootschap voor het lozen van water afkomstig van een bronbemaling overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem.
```

### flemish-vlarem-ii-1995 p-675569884d4b840d086c4d44 (context by lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506)

```text
f) | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen, met uitzondering van hand- en rugspuitapparatuur, met uitzondering van hand- en rugspuitapparatuur | 2 | O,T
g) | andere gevaarlijke afvalstoffen | 1 | M,O,T | A | M2 | B
2.3.3. | andere opslag en biologische behandeling dan de opslag en biologische behandeling, vermeld in rubriek 2.3.7, van : Uitzondering: De opslag en behandeling van restvloeistoffen, afkomstig van het vullen en het schoonmaken van hand- en rugspuitapparatuur, is niet ingedeeld.
a) | niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
| 1° | maximaal 25 m³ | 2 | O,T | A
| 2° | meer dan 25 m³ | 1 | O,T | A | M2
b) | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen | 2 | O,T
c) | andere gevaarlijke afvalstoffen | 1 | O,T | A | M2 | B
2.3.4. | opslag en verbranding of meeverbranding, al dan niet als experiment, met of zonder energiewinning en met of zonder terugwinning van stoffen van:
uitzondering: De volgende activiteiten zijn niet ingedeeld:
1. | het verbranden van de hierna vermelde stoffen in toestellen, voor de verwarming van woonverblijven en werkplaatsen, in sfeerverwarmers en gelijksoortige toestellen met een nominaal thermisch vermogen van maximaal 300 kW: onbehandeld houtafval met een watergehalte van maximaal 20%, uitgezonderd zaagsel, krullen, schaafsel, stof en spanen
2. | het maken van vuur in openlucht indien nodig bij het beheer van bossen, als beheersmaatregel, als fytosanitaire maatregel of als onderdeel van een wetenschappelijk experiment, in overeenstemming met de bepalingen van het Bosdecreet van 13 juni 1990
3. | het maken van vuur in openlucht in natuurgebieden, als beheermaatregel, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als fytosanitaire maatregel
4. | de verbranding in openlucht van plantaardige afvalstoffen, afkomstig van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als dat vanuit fytosanitair oogpunt noodzakelijk is
5. | het verbranden van droog onbehandeld hout bij het maken van een open vuur
6. | het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer
7. | het verbranden van dierlijke bijproducten die worden beschouwd als afvalstoffen zoals vermeld in het Materialendecreet, in overeenstemming met de bepalingen, vermeld in artikel 7 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten
8. | het verbranden van droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen
2.3.4.1. | opslag en verbranding van:
a) | Biomassa-afval :
```

### flemish-vlarem-ii-1995 p-dd3808e7ed91887bf250ed8b (cited by lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506)

```text
1° | - plantaardig afval van land- en bosbouw - plantaardig afval van de levensmiddelenindustrie - vezelachtig plantaardig afval, afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, dat op de plaats van productie wordt meeverbrand en waarvan de vrijgekomen energie wordt teruggewonnen - kurkafval - onbehandeld houtafval,met een nominaal thermisch vermogen van:
1° tot en met 5 MW | 2 | ,O,T
2° meer dan 5 MW | 1 | M,O,T | B | M2
2° | niet-verontreinigd behandeld houtafval, met een nominaal thermisch vermogen van:
1° tot en met 5 MW | 2 | M,O,T
2° meer dan 5 MW | 1 | M,O,T | B | M2
b) | verontreinigd behandeld houtafval | 1 | M,O,T | B | M2 | A
c) | afgewerkte olie | 1 | M,O,T | B | M2 | A
d) | […]
e) | niet-gevaarlijke huishoudelijke afvalstoffen | 1 | M,O,T | B | M2 | A
f) | niet-gevaarlijke bedrijfsafvalstoffen die vergelijkbaar zijn met huishoudelijke afvalstoffen | 1 | M,O,T | B | M2 | A
g) | vast niet-risicohoudend medisch afval | 1 | G,M,O,T | B | M2
h) | risicohoudend medisch afval en vloeibaar en pasteus niet-risicohoudend medisch afval | 1 | G,M,O,T | A | M2 | A
i) | krengen in dierencrematoria | 1 | G,M,O,T
j) | andere niet-gevaarlijke afvalstoffen | 1 | M,O,T | B | M2 | A
k) | andere gevaarlijke afvalstoffen | 1 | M,O,T | A | M2 | A
l) | dierlijk afval, met uitzondering van krengen in dierencrematoria | 1 | G,M,O,T | B | M2 | A
m) | waterzuiveringsslib | 1 | M,O,T | B | M2 | A
Art. Rubriek 2.3.4.2. tot 3.7. (vanaf 2026-11-03)
2.3.4.2. | opslag en meeverbranding van:
```

### flemish-vlarem-ii-1995 p-c2e5a875ecacf82f577f2af0 (context by lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506)

```text
a) | biomassa-afval :
1° | - plantaardig afval van land- en bosbouw - plantaardig afval van de levensmiddelenindustrie - vezelachtig plantaardig afval, afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, dat op de plaats van productie wordt meeverbrand en waarvan de vrijgekomen energie wordt teruggewonnen - kurkafval onbehandeld houtafval, met een nominaal thermisch vermogen van:
1° tot en met 5 MW | 2 | O,T
2° meer dan 5 MW | 1 | M,O,T | B | M2
2° | niet-verontreinigd behandeld houtafval, met een nominaal thermisch vermogen van:
1° tot en met 5 MW | 2 | M,O,T
2° meer dan 5 MW | 1 | M,O,T | B | M2
b) | verontreinigd behandeld houtafval | 1 | M,O,T | B | M2 | A
c) | afgewerkte olie | 1 | M,O,T | B | M2 | A
d) | andere niet-gevaarlijke afvalstoffen | 1 | M,O,T | B | M2 | A
e) | andere gevaarlijke afvalstoffen | 1 | M,O,T | A | M2 | A
f) | dierlijk afval, met uitzondering van krengen in dierencrematoria | 1 | G,M,O,T | | | A
g) | Waterzuiveringsslib | 1 | M,O,T | B | M2 | A
2.3.4.3. | experimentele verbranding of meeverbranding waar minder dan 50 ton afval per jaar wordt verbrand of meeverbrand. Als minder dan 50 ton afval per jaar wordt verbrand of meeverbrand, zijn de rubrieken 2.3.4.1 of 2.3.4.2 niet van toepassing. Als meer dan 50 ton afval per jaar wordt verbrand of meeverbrand, wordt de inrichting ingedeeld onder 2.3.4.1 of 2.3.4.2. | 1 | M,O,T | B | M2
2.3.4.4. | installaties voor het verbranden van stedelijk afval, met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW | 1 | Yk | | M1
2.3.5. | opslag en reiniging van metalen recipiënten door uitbranden | 1 | M,O,T | B | M2 | B
2.3.6. | andere stortplaatsen dan de stortplaatsen, vermeld in rubriek 2.3.7, van: Het rechtstreeks terugstorten op de plaats van ontginning, van materialen of stoffen in hun natuurlijke staat, voor zover ze afkomstig zijn van geologische afzettingen die tot het tertiare of het kwartaire tijdperk behoren (zand-, klei-, leem-, mergel- en grindafzettingen) is geen stortactiviteit.
a) | categorie 3: stortplaats voor inerte afvalstoffen
1° | stortplaats voor inerte afvalstoffen | 1 | O,W | B | M2 | A
2° | monostortplaats voor inerte afvalstoffen | 1 | O,W | B | M2 | A
```

### flemish-vlarem-ii-1995 p-9e6f5f0d0737485fcb5bdd6c (context by lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506)

```text
2° | van meer dan 2 m3/h tot en met 100 m3/h | 2 | M,T
3° | van meer dan 100 m3/h | 1 | M,T | B | M2
3.6. | afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijbehorende slibproductie:
1. | voor de behandeling van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar | 3
2. | […]
3. | voor de behandeling van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in hogere concentraties dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met uitzondering van de inrichtingen die in rubriek 3.6.5 ingedeeld zijn, met een effluent: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 bij dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
1° | tot en met 5 m3/h:
a) | als het effluentwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | 3
b) | als het effluentwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | 2 | M,T
2° | van meer dan 5 m3/h tot en met 50 m3/h | 2 | M,T | | | A
3° | van meer dan 50 m3/h | 1 | M | A | M2 | B
4. | voor de behandeling van afvalwater, aangevoerd via openbare riolen of collectoren met een zuiveringscapaciteit:
1° | […]
2° | van meer dan 20 tot 500 inwonerequivalenten | 2 | M,T
3° | met een capaciteit van 500 tot 100.000 inwonerequivalenten | 1 | M | A | M2 | O
4° | met een capaciteit van 100.000 inwonerequivalenten of meer | 1 | M | A | M1 | A
5. | voor de behandeling van kwikhoudend afvalwater, afkomstig van tandartspraktijken (amalgaamafscheiders) | 3
6. | [...]
| 7. | een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van deze lijst | 1 | M,X | A | M1 | A,S
3.7. | Het lozen van bedrijfsafvalwater afkomstig van het gebruik van oppervlaktewater uitsluitend voor thermische energieopslag en teruglozing in hetzelfde oppervlaktewater met een debiet:
```

### flemish-vlarem-ii-1995 p-ab5c9999bcfb83604d2c17bd (cited by lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506)

```text
1° | tot en met 2 m3/h | 3
2° | van meer dan 2 m3/h tot 100 m3/h | 2 | M
3° | van meer dan 100 m3/h | 1 | M
3.8 | | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek. De volgende inrichtingen zijn niet ingedeeld in deze rubriek: a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit; b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit, met een maximaal debiet van 1000 m³ per dag bij een bemaling met een duur van maximaal zes maanden; c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling van maximaal zes maanden; d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken.
| 1° | met een geloosd debiet van maximaal 2500 m³ per dag
| | a) afkomstig van een bemaling met een duur van maximaal twaalf maanden, en de concentraties aan gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, zijn lager of gelijk aan 1) voor de prioritair gevaarlijke stoffen: de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit , en 2) voor de overige gevaarlijke stoffen tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit | 3
| | b) afkomstig van een andere bemaling dan de bemaling, vermeld in 1°, a) | 2 | M, T
| 2° | met een geloosd debiet van meer dan 2500 m³ per dag | 1 | M, T
Art. Rubriek 4 tot 7.14. (vanaf 2026-11-03)
4. | Bedekkingsmiddelen (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)
| Opmerking: onder afbijtmiddelen vallen hier niet de beitsmiddelen, die vallen onder rubriek 29.5.7, die gebruikt worden voor het verwijderen van anorganische verontreinigingen van een metallisch substraat.
4.1. | inrichtingen voor de productie van lak, verf, drukinkten of pigmenten, alsook voor het bereiden van bedekkingsmiddelen, met een geïnstalleerde totale drijfkracht van:
1° | 5 kW tot en met 10 kW | 3
2° | meer dan 10 kW tot en met 200 kW | 2 | T | | | B
3° | meer dan 200 kW | 1 | M,T | A | M2 | B
4.2. | inrichtingen voor het aanbrengen van bedekkingsmiddelen door indompeling | 2 | | | | B
4.3. | inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen Uitzondering (uitgezonderd het aanbrengen van bedekkingsmiddelen met behulp van rol, spuitbus, kwast of borstel, het aanbrengen van bedekkingsmiddelen aan een gebouw of een andere vaste constructie, en het aanbrengen van wegmarkeringen en de activiteiten, vermeld in rubriek 11 (drukken)) Opmerking
a) | inrichtingen, voorzien van een filterinstallatie met gebruik van actieve kool voor de adsorptie van de afvalgassen of een gelijkwaardige installatie, alsook inrichtingen waar uitsluitend bedekkingsmiddelen met minder dan 150 g VOS/l worden aangebracht, met een geïnstalleerde totale drijfkracht van:
1° | i) | 5 kW tot en met 60 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
ii) | 5 kW tot en met 25 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied ander dan het industriegebied, vermeld in i) | 3 | | | | A
```

### flemish-vlarem-ii-1995 p-475c7bf15ca2c448428309a1 (context by lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506)

```text
2° | i) | meer dan 60 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T,G | | | A
ii) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 2 | T,G | | | A
3° | meer dan 200 kW | 2 | T,G | B | | A
b) | inrichtingen waarin bedekkingsmiddelen worden aangebracht met een maximaal gehalte aan vluchtige organische stoffen, zoals conform de EG-richtlijn 2004/42/EG, bepaald in bijlage 2A en 2B van het koninklijk besluit van 7 oktober 2005 inzake de reductie van het gehalte aan vluchtige organische stoffen in bepaalde verven en vernissen en in producten voor het overspuiten van voertuigen (voetnoot zie achteraan bijlage 1), met een geïnstalleerde totale drijfkracht van:
1° | i) | 5 kW tot en met 60 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
ii) | 5 kW tot en met 25 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 3 | | | | A
2° | i) | meer dan 60 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T,G | | | A
ii) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 2 | T,G | | | A
3° | | meer dan 200 kW | 2 | T,G | B | | A
c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
1° | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 3 | | | | A
2° | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 2 | T | | | A
3° | | meer dan 200 kW | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
a) meer dan 150 kg organisch oplosmiddel per uur | 1 | G,M,T,X | A | M1 | B,S
b) meer dan 200 ton per jaar | 1 | G,M,T,X | A | M1 | B,S
```

### flemish-vlarem-ii-1995 p-8e28970887ce9e132c77c25c (context by lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506)

```text
| c) | mengen of vermengen voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2
| d) | herverpakking, voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2 | 1 | G,M,O,T,X | A | M1 | B,S
| e) | terugwinning/regeneratie van oplosmiddelen | 1 | G,M,O,T,X | A | M1 | B,S
| f) | recycling/terugwinning van andere anorganische materialen dan metalen of metaalverbindingen | 1 | G,M,O,T,X | A | M1 | B,S
| g) | regeneratie van zuren of basen | 1 | G,M,O,T,X | A | M1 | B,S
| h) | terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan | 1 | G,M,O,T,X | A | M1 | B,S
| i) | terugwinning van bestanddelen uit katalysatoren | 1 | G,M,O,T,X | A | M1 | B,S
| j) | herraffinage van olie en ander hergebruik van olie | 1 | G,M,O,T,X | A | M1 | B,S
| k) | opslag in waterbekkens | 1 | G,M,O,T,X | A | M1 | B,S
2.4.2. | de verwijdering of nuttige toepassing van afvalstoffen in afvalverbrandings- of afvalmeeverbrandingsinstallaties voor:
| a) | niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 3 ton per uur | 1 | E,G,O,M,T,X | A | M1 | A,S
| b) | gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag | 1 | E,G,O,M,T,X | A | M1 | B,S
2.4.3. | a) | de verwijdering van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 50 ton per dag door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
| | 1° | biologische behandeling, , zoals anaerobe vergisting of covergisting | 1 | G,M,O,T,X | A | M1 | A,S
| | 2° | fysisch-chemische behandeling | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | voorbehandeling van afval voor verbranding of meeverbranding | 1 | G,M,O,T,X | A | M1 | A,S
| | 4° | behandeling van slakken en as | 1 | G,M,O,T,X | A | M1 | A,S
| | 5° | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | 1 | G,M,O,T,X | A | M1 | A,S
| b) | nuttige toepassing, of een combinatie van nuttige toepassing en verwijdering, van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 75 ton per dag, door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4: (Als de behandeling van het afval beperkt blijft tot anaerobe vergisting, bedraagt de capaciteitsdrempelwaarde voor die activiteit 100 ton per dag.)
| | 1° | biologische behandeling, , zoals anaerobe vergisting of covergisting | 1 | G,M,O,T,X | A | M1 | A,S
```

### flemish-vlarem-ii-1995 p-975a0b4392c452bc6cb30d90 (cited by lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506)

```text
| | 2° | voorbehandeling van afval voor verbranding of meeverbranding | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | behandeling van slakken en as | 1 | G,M,O,T,X | A | M1 | B,S
| | 4° | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | 1 | G,M,O,T,X | A | M1 | B,S
2.4.4. | a) stortplaatsen die meer dan 10 ton per dag ontvangen met uitzondering van stortplaatsen voor inerte afvalstoffen | 1 | G,O,T,X | A | M1 | B,S
b) stortplaatsen die een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen | 1 | G,O,T,X | A | M1 | B,S
2.4.5. | tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4 vallen, in afwachting van de behandelingen, vermeld in rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6, met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van de productie die aan de inzameling voorafgaat | 1 | G,O,T,X | A | M1 | B,S
2.4.6. | ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton | 1 | N,O,W,T,X | A | M1 | B,S
2.4.7. | de destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag | 1 | G,O,W,T,X | A | M1 | A,S
3. | Lozen van afvalwater en koelwater, op een andere wijze dan de wijze, vermeld in rubriek 52 en 54
Opmerkingen:
1. | Als de lozing niet kan worden ingedeeld volgens de debietsafhankelijke criteria, kunnen de volgende omrekeningseenheden worden toegepast om de klasse te bepalen : - indelingscriterium x 10 = m3/dag - indelingscriterium x 200 = m3/maand - indelingscriterium x 2000 = m3/jaar
2. | De hierna vermelde inrichtingen zijn niet ingedeeld:
a) | het lozen van huishoudelijk afvalwater, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover dat afvalwater afkomstig is van woongelegenheden
b) | het lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover die niet meer bedraagt dan 600 m³/jaar
c) | het beheren van inrichtingsmaatregelen in een onbevaarbare waterloop of een kunstmatige afvoerweg voor hemelwater die tot doel hebben het zelfzuiverende vermogen van de waterloop te verbeteren
d) | het afscheiden van grove bestanddelen uit het waterige medium door middel van een zeef of een rooster
e) | het scheiden van bestanddelen die aanwezig zijn in het waterige medium, op basis van het verschil in dichtheid tussen de aanwezige vervuilde bestanddelen en het waterige medium (bijvoorbeeld KWS-afscheider, vetvanger), uitgezonderd centrifuges
f) | een septische put die hoort bij de lozing van huishoudelijk afvalwater
g) | het lozen van poriënwater in de waterloop vanwaaruit de te ontwateren specie afkomstig is, bij de tijdelijke oeverdeponie van bagger- of ruimingsspecie die wordt uitgevoerd conform de bepalingen van titel III, hoofdstuk XIII, van het VLAREBO-besluit van 14 december 2007, op voorwaarde dat dat poriënwater niet aangerijkt is met polluenten.
| h) | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;
```

### flemish-vlarem-ii-1995 p-46ffed6ad9bb343092fc0168 (context by lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506)

```text
| i) | het lozen van de spui van het mechanisch regenereren van de grondwaterwinningen voor thermische energieopslag;
| j) | het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn conform verordening 648/2004 van het Europees Parlement en de Raad van 31 maart 2004 betreffende de detergentia.
3. | Voor de toepassing van deze rubriek wordt:
a) | onder “het gemeentelijk zoneringsplan” verstaan, het zoneringsplan, vermeld in artikel 1, 6°, van het besluit van de Vlaamse Regering van 10 maart 2006 houdende de vaststelling van de regels voor de scheiding tussen de gemeentelijke en bovengemeentelijke saneringsverplichting en de vaststelling van de zoneringsplannen
b) | voor de definitie van het begrip “inwonersequivalent” verwezen naar artikel 1.1.2 van dit besluit onder de subtitel “Stedelijk afvalwater”.
3.1. | […]
3.2. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar:
1° | […]
2° | als het lozingspunt is gelegen in een gemeente waarvoor het gemeentelijke zoneringsplan definitief is vastgesteld:
a) | het lozingspunt ligt in een centraal gebied of een collectief geoptimaliseerd en individueel te optimaliseren buitengebied of buiten het zoneringsplan | 3
b) | het lozingspunt ligt in een collectief te optimaliseren buitengebied | 2 | T
3.3. | […]
3.4. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in concentraties die hoger zijn dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
1° | tot en met 2 m3/h:
| a) | als het bedrijfsafvalwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | 3
| b) | als het bedrijfsafvalwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | 2 | M,T
2° | van meer dan 2 m³/h tot en met 100 m3/h | 2 | M,T
3° | van meer dan 100 m3/h | 1 | M | A | M2
3.5. | het lozen van koelwater, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
1° | tot en met 2 m3/h | 3
```

### flemish-vlarem-ii-1995 p-5de6622e78f87d177e2373dd (context by lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be)

```text
ART. 5.6.1.2.7. (vanaf 2025-01-01)
Vóór het plaatsen van de houder, hetzij rechtstreeks in de grond, hetzij in een groeve, wordt gecontroleerd of de houder en in voorkomend geval ook de groeve, beantwoorden aan de voorschriften van dit besluit.
Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° het lekdetectiesysteem;
5° in voorkomend geval, de kathodische bescherming;
6° in voorkomend geval, de vloeistofdichte piste;
7° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
8° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.
Het geplaatste leidingwerk wordt onderworpen aan een dichtheidsbeproeving als vermeld in artikel 5.6.1.2.8, §2, derde lid, 5°.
De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.
Voormelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag brandbare vloeistoffen, bestemd voor de verwarming van gebouwen van een erkend technicus. De controle van de eventuele kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-20c18d93c7eb9423bb9dad51 (cited by lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be)

```text
ART. 5.6.1.2.8. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-d0b761213e52dbe9459354ca (cited by lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be)

```text
§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden, wordt de installatie onderworpen aan een beperkt onderzoek. Dat beperkte onderzoek omvat de volgende elementen als die relevant zijn:
1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit of het verslag van de controle op de bouw, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;
2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling;
3° de controle op de aanwezigheid van water en slib in de enkelwandige houder voor vloeibare brandstoffen (bijlage 5.17.4),voor zover mogelijk en zonder dat de houder daarvoor dient blootgelegd. Bij materiële onmogelijkheid deze controle uit te voeren, wordt een dichtheidsbeproeving, conform artikel 5.6.1.2.8, §2, 5°, uitgevoerd;
4° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder (bijlage 5.17.4);
5° een onderzoek van de staat van de uitwendige zichtbare delen van de houder, de afsluiters, leidingen, pompen, en andere;
6° de controle op de doeltreffendheid van de eventuele aanwezige kathodische bescherming of corrosiemonitoring;
7° de controle op de doeltreffendheid en de goede werking van het lekdetectiesysteem;
8° een dichtheidsbeproeving conform punt 5° van paragraaf 2 van dit artikel op de houders, vermeld in artikel 5.6.1.2.11, §5.
9° een onderzoek naar de doeltreffendheid en de goede werking van de koolwaterstofafscheider.
```

### flemish-vlarem-ii-1995 p-a212a2242eb578072d9cc995 (cited by lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be)

```text
§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen.
In afwijking van het eerste lid wordt de installatie onderworpen aan een algemeen onderzoek tijdens de kortste van de volgende de periodes voor alle houders die gebouwd zijn vanaf 1 januari 2025:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen;
3° ten minste om een periode van 50% van de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Het algemene onderzoek, vermeld in het eerste en tweede lid, omvat al de volgende elementen:
1° het beperkte onderzoek, vermeld in paragraaf 1;
2° de staat van de binnenwand bij een vastgestelde belangrijke aanwezigheid van water of slib. Als een inwendige inspectie vereist is, wordt de houder inwendig gereinigd. Als dat technisch mogelijk is, worden de binnenwand en de inwendige delen van de houder onderzocht en wordt, waar dat nodig is, een niet-destructief onderzoek uitgevoerd om de wanddikte van de houder te bepalen;
3° de staat van de buitenbekleding, als dat technisch mogelijk is en zonder dat de houder daarvoor moet worden blootgelegd;
4° in geval van de situatie, vermeld in artikel 5.6.1.2.4, §3, de detectie van eventueel optredende corrosie aan de hand van een potentiaalmeting en een meting van de corrosiviteit van de aanpalende bodem;
5° een dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders en niet toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar niet-dichte tanks of waarbij de kwaliteitstoestand en de resterende minimale levensduur bepaald worden, uitgevoerd conform een code van goede praktijk en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning;
6° als de dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders niet toelaat de kwaliteitstoestand en de resterende minimale levensduur van de houder in te schatten, de toepassing van een bijkomende controlemethode die wel de kwaliteitstoestand en de resterende minimale levensduur van de houder bepaalt. Voor ondergrondse, dubbelwandige houders wordt ook een controlemethode toegepast die de kwaliteit en de resterende minimale levensduur van de houder bepaalt. De voormelde controlemethode dient te zijn aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-b6ab68ec5b9a37883d709caf (context by lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be)

```text
§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
Houders worden definitief uit dienst genomen conform artikel 5.6.1.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder is verstreken. De voormelde levensduur wordt bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.6.1.2.13.
```

### flemish-vlarem-ii-1995 p-a13f0d5d316d3e7889767ba3 (context by lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be)

```text
ART. 5.17.4.2.7. (vanaf 2025-01-01)
Vóór het plaatsen van de houder, hetzij rechtstreeks in de grond, hetzij in een groeve, wordt gecontroleerd of de houder en in voorkomend geval ook de groeve, beantwoorden aan de voorschriften van dit besluit.
Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° het lekdetectiesysteem;
5° in voorkomend geval, de kathodische bescherming;
6° in voorkomend geval, de vloeistofdichte piste;
7° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
8° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.
Vermelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2, bestemd voor de verwarming van gebouwen van een erkende stookolietechnicus. De controle van de eventuele kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
Het geplaatste leidingwerk wordt onderworpen aan een dichtheidsbeproeving als vermeld in artikel 5.17.4.2.8, §2, derde lid, 5°.
De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.
```

### flemish-vlarem-ii-1995 p-be34f758add79b8a9acbefd7 (cited by lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be)

```text
ART. 5.17.4.2.8. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f944a07956ca007ccff8f119 (cited by lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be)

```text
§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden wordt de installatie onderworpen aan een beperkt onderzoek, omvattende indien relevant:
1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit of het verslag van de controle op de bouw, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;
2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling;
3° de controle op de aanwezigheid van water en slib in de enkelwandige houder voor vloeibare brandstoffen (bijlage 5.17.4.),voor zover mogelijk en zonder dat de houder daarvoor dient blootgelegd. Bij materiële onmogelijkheid deze controle uit te voeren, wordt een dichtheidsbeproeving, overeenkomstig artikel 5.17.4.2.8, §2, 5°, uitgevoerd;
4° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder (bijlage 5.17.4.);
5° een onderzoek van de staat van de uitwendige zichtbare delen van de houder, de afsluiters, leidingen, pompen, en andere;
6° de controle op de doeltreffendheid van de eventuele aanwezige kathodische bescherming of corrosiemonitoring;
7° de controle op de doeltreffendheid en de goede werking van het lekdetectiesysteem;
8° de controle op de doeltreffendheid van de voorzieningen ten behoeve van damprecuperatie;
9° een dichtheidsbeproeving overeenkomstig paragraaf 2, 5°, van dit artikel op de houders, vermeld in artikel 5.17.4.2.11, §6.
10° een onderzoek naar de doeltreffendheid en de goede werking van de koolwaterstofafscheider.
```

### flemish-vlarem-ii-1995 p-fcef8027ca7ba6b9d12538aa (cited by lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be)

```text
§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden liggen.
In afwijking van het eerste lid wordt de installatie binnen de volgende periodes onderworpen aan een algemeen onderzoek voor alle houders die gebouwd zijn vanaf 1 januari 2025:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden liggen;
3° ten minste om de periode die 50% van de berekende of verwachte levensduur van de houder betreft, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Het algemene onderzoek, vermeld in het eerste en tweede lid, omvat al de volgende elementen:
1° het beperkte onderzoek, vermeld in paragraaf 1;
2° de staat van de binnenwand bij een vastgestelde belangrijke aanwezigheid van water of slib. Als een inwendige inspectie vereist is, wordt de houder inwendig gereinigd. Als het technisch mogelijk is, worden de binnenwand en de inwendige delen van de houder onderzocht en wordt, waar dat nodig is, een niet-destructief onderzoek uitgevoerd om de wanddikte van de houder te bepalen;
3° de staat van de buitenbekleding, als dat technisch mogelijk is en zonder dat de houder daarvoor blootgelegd moet worden;
4° in geval van de situatie, vermeld in artikel 5.17.4.2.4, §3, de detectie van eventueel optredende corrosie aan de hand van een potentiaalmeting en een meting van de corrosiviteit van de aanpalende bodem;
5° een dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders en niet-toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar niet-dichte tanks of waarbij de kwaliteitstoestand en de resterende minimale levensduur bepaald worden, uitgevoerd conform een code van goede praktijk, die aanvaard is door de afdeling Milieu, bevoegd voor de omgevingsvergunning;
6° als de dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders niet toelaat om de kwaliteitstoestand en de resterende minimale levensduur van de houder in te schatten, de toepassing van een bijkomende controlemethode die wel de kwaliteitstoestand en de resterende minimale levensduur van de houder bepaalt. Voor ondergrondse, dubbelwandige houders wordt ook een controlemethode toegepast die de kwaliteit en de resterende minimale levensduur van de houder bepaalt. De voormelde controlemethode dient te zijn aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-04520f92d1dcb01a7a7d1822 (context by lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be)

```text
§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van de termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
Houders worden definitief uit dienst genomen conform artikel 5.17.4.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder die is bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°, verstreken is.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.17.4.2.13.
```

