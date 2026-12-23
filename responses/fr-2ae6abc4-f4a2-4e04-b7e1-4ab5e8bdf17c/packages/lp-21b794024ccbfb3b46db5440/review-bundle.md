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
  "seconds": 10.0,
  "detail": "run by the remote factory executor at 3a6d87cce5b1e75de37cf7f04702ef0f1a07565b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 3a6d87cce5b1e75de37cf7f04702ef0f1a07565b"
 }
]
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

## lk-33691ffe-4944-446a-9ff3-45331b83ccfe

- inputSha256: `1bd22ec3abc438603e6ea70bb8e81372e19a9218786c53314437b6d2d5193647`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarem-ii-1995/p-c6ae632584b3dad89292cb6d (cited), flemish-vlarem-ii-1995/p-57d5ade63fb89a6a55777762 (context), flemish-vlarem-ii-1995/p-428476a844aaeede9f702335 (context), flemish-vlarem-ii-1995/p-c72543cbe603ddb9a990141e (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-33691ffe-4944-446a-9ff3-45331b83ccfe","kind":"obligation","title":"Flow meter on a groundwater extraction (VLAREM II art. 5.53.3.1, wording from 26 November 2022): a groundwater extraction, unless exploited only with a hand, foot or nose pump, is fitted before the first tapping point with a measuring device that totalises the pumped volume per aquifer; a removable part between meter and wellhead may be sealed by inspectors, and a tap with a one-inch internal thread follows each flow meter","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6ae632584b3dad89292cb6d","versionStart":"2022-11-26","quote":"De grondwaterwinning, tenzij deze enkel wordt geëxploiteerd via een hand-, voet- of neuspomp, wordt uitgerust met een meetinrichting, die geplaatst wordt voor het eerste aftappunt van het gewonnen grondwater. De meetinrichtingen worden zodanig voorzien dat het opgepompte volume grondwater per watervoerende laag getotaliseerd kan worden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6ae632584b3dad89292cb6d","versionStart":"2022-11-26","quote":"Indien zich tussen de debietmeter en de kop van de put enig verwijderbaar stuk bevindt kan dit door de met toezicht belaste ambtenaren verzegeld worden. Na elke debietmeter wordt een kraan geplaatst met een inwendige schroefdraad geschikt voor de aansluiting van een buis met uitwendige diameter van één duim."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c72543cbe603ddb9a990141e","versionStart":"2022-11-26","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst."}],"actor":{"text":"The operator of a groundwater extraction within chapter 5.53 (rubric 53).","evidenceIds":["e1","e3"]},"action":{"text":"Fit a measuring device before the first tapping point so that the pumped volume of groundwater can be totalised per aquifer, and place a tap with internal thread for a one-inch pipe after each flow meter.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Any removable part between the flow meter and the wellhead may be sealed by the officials charged with supervision.","evidenceIds":["e2"]}],"exceptions":[{"text":"Not required where the extraction is exploited only through a hand, foot or nose pump.","evidenceIds":["e1"]}],"limitations":["Whether this meter requirement applies to temporary construction dewatering, or is replaced there by other rubric 53 conditions or permit conditions, was not checked; a Flie record of meter readings would be the company's own data, not proof of compliance.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."]}
```

## lk-355d657b-c1e0-49d0-b445-7667de0580e8

- inputSha256: `1e1f88d651de07a61a86eb0e89885dd9584652c59cf32066292f392963a3f2c1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4afabf6a720482c9c46581ce (context), flemish-vlarem-ii-1995/p-9976044fa3d49ebaa757daec (cited), flemish-vlarem-ii-1995/p-5593a0901aff28677fd7f8c0 (context), flemish-vlarem-ii-1995/p-2442e479bc99704bd107da92 (cited), flemish-vlarem-ii-1995/p-9d97920c333f3fd60384b079 (cited), flemish-vlarem-ii-1995/p-870c71c51f6f557200b8b76f (cited), flemish-vlarem-ii-1995/p-df3169f40aa954844459463c (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (context), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (cited), flemish-vlarem-ii-1995/p-b749efec27c5d65606202d98 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-355d657b-c1e0-49d0-b445-7667de0580e8","kind":"obligation","title":"VLAREM II art. 6.2.2.4.1: domestic wastewater discharged in the individually optimised outlying area (individueel te optimaliseren buitengebied) of a municipality with a final zoning plan must meet general conditions (pH 6.5-9, BOD5 at most 25 mg/l, suspended solids at most 60 mg/l, leak-free and durable installation), deemed met by an individual treatment installation (IBA) sized to the connected population equivalents with at least 90% BOD and 70% suspended-solids removal; a building or rebuilding permitted after the final zoning plan must comply at once","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2442e479bc99704bd107da92","versionStart":"2017-02-23","quote":"De algemene voorwaarden voor de lozing van huishoudelijk afvalwater gelegen in het individueel te optimaliseren buitengebied luiden als volgt :"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2442e479bc99704bd107da92","versionStart":"2017-02-23","quote":"2° de pH van het geloosde water mag niet meer dan 9 of niet minder dan 6,5 bedragen;\n3° het biochemisch zuurstofverbruik in vijf dagen bij 20°C van het geloosde water mag volgende waarden niet overschrijden :\n25 milligram zuurstofverbruik per liter\n4° in het geloosde afvalwater mag het volgende gehalte niet overschreden worden :\n60 milligram per liter voor de zwevende stoffen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2442e479bc99704bd107da92","versionStart":"2017-02-23","quote":"7° de installatie moet lekvrij zijn, structureel stabiel, duurzaam en corrosiebestendig."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d97920c333f3fd60384b079","versionStart":"2017-02-23","quote":"Voor lozingen gelegen in een individueel te optimaliseren buitengebied wordt geacht aan de voorwaarden vermeld in paragraaf 1 te zijn voldaan indien het water minstens wordt gezuiverd door middel van een individuele behandelingsinstallatie voor afvalwater, waarvan de capaciteit is afgestemd op het aangesloten IE. Het verwijderingspercentage van deze individuele behandelingsinstallatie bedraagt minimaal 90 % voor biochemisch zuurstofverbruik en minimaal 70 % voor zwevende stoffen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-870c71c51f6f557200b8b76f","versionStart":"2017-02-23","quote":"De inrichtingen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend voor het bouwen of herbouwen van een gebouw na de vaststelling van het definitief zoneringsplan, moeten onmiddellijk aan de bepalingen van deze subafdeling voldoen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-870c71c51f6f557200b8b76f","versionStart":"2017-02-23","quote":"Evenwel wordt geacht dat in dit geval met een bestaande individuele behandelingsinstallatie wordt voldaan aan de voorwaarden, vermeld in paragraaf 1."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4a738f4a0c32c6646e41b2e","quote":"Afdeling 6.2.2. Niet-ingedeelde lozingen van hemelwater, van bemalingswater, van huishoudelijk afvalwater afkomstig van woongelegenheden en van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, [met een debiet van maximaal 600 m3/jaar (verv. BVR 23 december 2011, art. 198, I: 31 maart 2012)] in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-870c71c51f6f557200b8b76f","versionStart":"2017-02-23","quote":"Voor de inrichtingen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor het bouwen of herbouwen van een gebouw werd verleend vóór de vaststelling van het definitief zoneringsplan, gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege op de datum vastgesteld in het uitvoeringsplan."}],"actor":{"text":"Person discharging non-classified domestic wastewater (dwellings, or other domestic wastewater up to 600 m3 per year) in the individually optimised outlying area; in practice the building owner, with the contractor or installer who builds the treatment installation.","evidenceIds":["e1","e2","e8"]},"action":{"text":"Meet the general discharge conditions, including a leak-free, structurally stable, durable and corrosion-resistant installation; they are deemed met when the water is treated at least by an individual treatment installation sized to the connected population equivalents.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"The discharge is located in the individually optimised outlying area of a municipality whose zoning plan is final.","evidenceIds":["e2","e8"]}],"exceptions":[{"text":"For a building or rebuilding permitted before the final zoning plan, the conditions that are stricter than the earlier situation apply from the date set in the implementation plan, and an existing individual treatment installation is deemed to meet the conditions of § 1.","evidenceIds":["e9","e7"]}],"timing":[{"text":"A building or rebuilding with an urban-planning permit granted after the final zoning plan must comply immediately.","evidenceIds":["e6"]}],"quantities":[{"text":"pH between 6.5 and 9; BOD5 at 20 °C at most 25 mg O2/l; suspended solids at most 60 mg/l.","evidenceIds":["e3"]},{"text":"An individual treatment installation removes at least 90% of BOD and 70% of suspended solids.","evidenceIds":["e5"]}],"limitations":["Archived VLAREM II text from Codex Vlaanderen open data, read on 9 December 2026. The Codex table of contents gives the cited article version as valid from 23 February 2017 with no end date; whether a later amendment, an annulment or a transitional rule changes it on 9 December 2026 was not verified against the Belgian Official Gazette.","The section heading is quoted from the Codex table of contents in the archive. Conditions 1°, 5° and 6° of § 1 (disinfection, hazardous substances, floating layers) are not restated here. Subsection 6.2.2.5 (operation and maintenance), the classified counterpart in chapter 4.2.8 and the zoning plans themselves were not read; whether a given address lies in the individually optimised outlying area must come from the official zoning plan, not from Flie.","Research proposition only, not a legal conclusion and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines. The environmental permit of a specific installation can deviate where the article allows it."]}
```

## lk-3743e9a6-f647-4ec1-a247-d8727da5766f

- inputSha256: `84e953f6dd6e670f148fcf7840afd8104d00f6c069436d73bb6479487fb41e7d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-508ee31959387dcf8bf1b521 (context), flemish-vlarem-ii-1995/p-9c53f5c95fcfaf584dbafa82 (cited), flemish-vlarem-ii-1995/p-f306875d92221782b826f12f (cited), flemish-vlarem-ii-1995/p-161658459248d49218d28d1e (cited), flemish-vlarem-ii-1995/p-16812f29051c0beab89aacdb (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3743e9a6-f647-4ec1-a247-d8727da5766f","kind":"definition","title":"Flemish VLAREM II arts. 3.2.3.1, 3.2.3.2 and 3.2.3.4 (transitional rules for existing storage of dangerous products and flammable liquids after the CLP adaptation): 'existing storage' is storage permitted on 1 June 2015 or applied for (permit or minor change) before that date, class 3 storage put into service and notified before 1 June 2015, or storage present on 1 June 2015 that becomes subject to permit or notification under rubric 6.4 or 17 as from that date; stricter running conditions linked to the CLP adaptation stay in force for their duration, and derogations granted before 1 June 2015 apply until the end of the permit term, the decisions being kept available to the supervisor by the operator","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c53f5c95fcfaf584dbafa82","versionStart":"2014-10-04","quote":"Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c53f5c95fcfaf584dbafa82","versionStart":"2014-10-04","quote":"1° die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen was vergund, of waarvoor voor 1 juni 2015 een milieuvergunningsaanvraag of mededeling kleine verandering voor de betrokken gevaarlijke producten of brandbare vloeistoffen is ingediend; of"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c53f5c95fcfaf584dbafa82","versionStart":"2014-10-04","quote":"2° opslag die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen in bedrijf is gesteld en waarvoor de melding is gebeurd voor 1 juni 2015, wanneer het in de derde klasse ingedeelde inrichtingen voor de betrokken opslag gevaarlijke producten of brandbare vloeistoffen betreft; of"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c53f5c95fcfaf584dbafa82","versionStart":"2014-10-04","quote":"3° opslag van gevaarlijke producten of brandbare vloeistoffen die op 1 juni 2015 aanwezig was en die vergunnings- of meldingsplichtig wordt overeenkomstig rubriek 6.4 of rubriek 17 zoals van toepassing vanaf 1 juni 2015."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-161658459248d49218d28d1e","versionStart":"2014-10-04","quote":"De afwijkingen die voor 1 juni 2015 zijn toegestaan en die betrekking hebben op de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, blijven tot het einde van de vergunningstermijn van toepassing overeenkomstig de voorwaarden in de afwijkingsbesluiten."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-161658459248d49218d28d1e","versionStart":"2014-10-04","quote":"Deze besluiten worden door de exploitant ter inzage gehouden van de toezichthouder."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"ART. 3.2.3.3. (vanaf 2016-09-05)"}],"actor":{"text":"The operator of storage of dangerous products or flammable liquids that existed around 1 June 2015.","evidenceIds":["e1","e7"]},"action":{"text":"Defines 'existing storage' for the transitional section and keeps stricter running conditions and earlier derogations in force, with the derogation decisions available to the supervisor.","evidenceIds":["e1","e5","e6","e7"]},"conditions":[{"text":"Storage counts as existing under one of three cases tied to 1 June 2015: permitted or applied for, class 3 put into service and notified, or present and newly subject to permit or notification under rubric 6.4 or 17.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Stricter running conditions stay in force for their duration; derogations granted before 1 June 2015 apply until the end of the permit term.","evidenceIds":["e5","e6"]},{"text":"Art. 3.2.3.3 (version from 5 September 2016): unless the provisions concerned say otherwise, where running conditions are less strict than the CLP-adapted rules of the decree, existing storage meets those stricter and any additional rules from 1 June 2016, except a listed set of provisions that apply from 1 June 2018, among them art. 5.6.1.3.6 §§ 3-6 (bund construction), 5.6.1.3.7 (bund capacity) and 5.6.1.3.8.","evidenceIds":["e8","e9","e10"]}],"limitations":["Research package rq-8826e021a271aa861ead8cd6de6369e7 (flemish-vlarem-ii-1995). Assigned passages p-9c53f5c95fcfaf584dbafa82, p-f306875d92221782b826f12f, p-161658459248d49218d28d1e.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 3.2.3.1 (version from 4 October 2014), art. 3.2.3.2 (version from 4 October 2014), art. 3.2.3.3 (version from 5 September 2016) and art. 3.2.3.4 (version from 4 October 2014) as the current versions, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Phase-2 follow-up: art. 3.2.3.3 was read and is claimed above; its list also names articles of chapters 4.1, 5.5, 5.7 and 5.17 that are not repeated here. The '§§§§' in the quoted list is the source's own text. Rubrics 6.4 and 17 of the classification list (version from 3 November 2026) are now readable (see lk-1c56c10c and lk-a8c8df04 for the thresholds); whether a particular store is 'existing' is not concluded. Since the environmental permit decree (from 23 February 2017) permits are mostly of indefinite duration; how 'end of the permit term' applies to them was not examined.","For Flie: a company that has kept an older depot fuel or chemical store could record the permit date and any derogation decision as its own permit data; Flie must not decide whether storage is 'existing'.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1

- inputSha256: `c08cd1d0005666a8b157e17812ad46447b5e8136685ee2b8fe77e6a75ff3f5d7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-50ff4804ab6b4750bdcecfb1 (context), flemish-vlarem-ii-1995/p-8dc654b5a70d1805a3779db4 (cited), flemish-vlarem-ii-1995/p-ffc6fab444f0ddab28846390 (cited), flemish-vlarem-ii-1995/p-b9242c87a8c046d2b1ec924e (context), flemish-vlarem-ii-1995/p-7e1ca4313060913858131773 (context), flemish-vlarem-ii-1995/p-7fee16b7c346aa40fb9700a1 (cited), flemish-vlarem-ii-1995/p-02f5f820a381c674a945dcb5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1","kind":"exception","title":"VLAREM II art. 5.30.0.1 § 2: the sectoral conditions for building materials and mineral products (chapter 5.30) do not apply to mechanical treatment of mineral products or working of marble, natural or artificial stone tied to carrying out actual construction, demolition or road works, nor to concrete and mortar mixers; mechanically treating inert waste from road or demolition works falls under waste rubric 2.2.2 instead","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8dc654b5a70d1805a3779db4","versionStart":"2017-02-23","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"De bepalingen van dit hoofdstuk zijn niet van toepassing op:\n1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n3° beton- en mortelmolens."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7fee16b7c346aa40fb9700a1","versionStart":"2026-11-03","quote":"(De volgende activiteiten en inrichtingen vallen niet onder deze rubriek: beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vermeld in rubriek 60, 61 of 63; inrichtingen voor het mechanisch behandelen van inerte afvalstoffen die bij de uitvoering van wegen- of sloopwerken ontstaan (zie daarvoor rubrieken 2.2.2, a), b) of h))"}],"actor":{"text":"Contractor sawing, cutting, crushing or otherwise mechanically treating mineral products, or working stone, as part of construction, demolition or road works; user of concrete or mortar mixers.","evidenceIds":["e2"]},"action":{"text":"Chapter 5.30 (installations of rubric 30) does not apply to these activities; the article describes them as acts not classified in the classification list.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The mechanical treatment or stone working is tied to carrying out the actual construction, demolition or road works.","evidenceIds":["e2"]}],"exceptions":[{"text":"Installations that mechanically treat inert waste arising from road or demolition works are not in rubric 30.1 but in waste rubrics 2.2.2 a), b) or h); limited sorting or screening of soil materials belongs to rubrics 60, 61 or 63.","evidenceIds":["e3"]}],"limitations":["Archived VLAREM II text from Codex Vlaanderen open data, read on 9 December 2026. The Codex table of contents gives the cited article version as valid from 23 February 2017 with no end date; whether a later amendment, an annulment or a transitional rule changes it on 9 December 2026 was not verified against the Belgian Official Gazette.","The exclusion only removes chapter 5.30 and, per its wording, classification of the listed acts; it does not exempt crushing or screening of construction and demolition waste (waste rubric 2 and subsection 5.2.2.4bis, not read in this batch), general noise, dust and waste rules, VLAREMA, soil rules or municipal regulations. What 'gekoppeld aan de uitvoering van eigenlijke' works covers (for example a mobile crusher serving several sites) was not researched.","The rubric 30.1 note is quoted from the classification list as extracted (passage labelled mechanically 'Art. 5.59.1.2'; the archive marks rubrics 30 to 36.4 as a version from 3 November 2026).","The Flemish government decree of 1 October 2026 on industrial emissions (numac 2026008277, Gazette 20 November 2026, in force 3 November 2026) does not amend the rubric 30.1 note quoted in e3: in rubric 30 it replaces 30.2 and changes column 6 codes of 30.4 to 30.10 (art. 41, 144° to 149°). The annex version from 3 November 2026 in the archive matches that decree's changes; the decree also removed column 7 'jaarverslag'. Re-check of 9 December 2026: docs/legal-knowledge/research-results/p1-081-085-amending-acts.md.","Research proposition only, not a legal conclusion and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines. The environmental permit of a specific installation can deviate where the article allows it."]}
```

## lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10

- inputSha256: `8160c188696bebd6d05690c0728ebfeac8b23cd25e691921a45a3154b79a2774`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4104a89df2d3248d5a143b8f (context), flemish-vlarem-ii-1995/p-841cbaf349996066f6f0d3a1 (cited), flemish-vlarem-ii-1995/p-d6ab3ac438921bd6c2a9942f (context), flemish-vlarem-ii-1995/p-e945e4d3081aa222e4ec1c06 (cited), flemish-vlarem-ii-1995/p-3d65297ed886fe814c21c2b9 (cited), flemish-vlarem-ii-1995/p-1e7231f6be7d459387cb735e (context), flemish-vlarem-ii-1995/p-90ed657e14799e3bee4d4026 (context), flemish-vlarem-ii-1995/p-b44353b65dbb1b6a364c55e3 (cited), flemish-vlarem-ii-1995/p-66a7852019cb9842bb5a814a (context), flemish-vlarem-ii-1995/p-dd4d491f365dbc468e47c5f7 (cited), flemish-vlarem-ii-1995/p-31b3bc72f222f22882ba606f (cited), flemish-vlarem-ii-1995/p-f8d0bf10539dc2ec82eda533 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10","kind":"deadline","title":"VLAREM II arts. 5.6.1.2.13 §§ 2-3 and 5.17.4.2.13 §§ 2-3 (underground tanks for flammable and dangerous liquids, versions from 1 January 2025): after a professional repair a tank may be used again only after a successful tightness test and a certificate from an environmental expert, a competent expert or, for heating storage, a recognised fuel-oil technician; on permanent decommissioning, for leaks or otherwise, the tank is emptied, cleaned and removed within 36 months, without prejudice to the VLAREMA, or if removal is materially impossible emptied, cleaned and filled with sand, foam or equivalent inert material in consultation with such an expert, and since 1 June 2015 the expert or technician issues a certificate that decommissioning followed the rules of the trade","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-841cbaf349996066f6f0d3a1","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.13. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e945e4d3081aa222e4ec1c06","versionStart":"2025-01-01","quote":"§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat deze een geslaagde dichtheidsbeproeving, als vermeld in artikel 5.6.1.2.8, heeft ondergaan en een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e945e4d3081aa222e4ec1c06","versionStart":"2025-01-01","quote":"Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d65297ed886fe814c21c2b9","versionStart":"2025-01-01","quote":"§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d65297ed886fe814c21c2b9","versionStart":"2025-01-01","quote":"Bij materiële onmogelijkheid om de houder te verwijderen, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, met een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en gevuld met zand, schuim of een gelijkwaardig inert materiaal. Hierbij worden de nodige maatregelen inzake explosiebeveiliging en voorkoming van grondwaterverontreiniging getroffen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d65297ed886fe814c21c2b9","versionStart":"2025-01-01","quote":"Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b44353b65dbb1b6a364c55e3","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.13. (vanaf 2025-01-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd4d491f365dbc468e47c5f7","versionStart":"2025-01-01","quote":"§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat deze een geslaagde dichtheidsbeproeving zoals vermeld in artikel 5.17.4.2.8 heeft ondergaan en een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31b3bc72f222f22882ba606f","versionStart":"2025-01-01","quote":"§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31b3bc72f222f22882ba606f","versionStart":"2025-01-01","quote":"Bij materiële onmogelijkheid tot verwijderen van de houder, wordt, binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en gevuld met zand, schuim of een gelijkwaardig inert materiaal. De nodige maatregelen worden getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31b3bc72f222f22882ba606f","versionStart":"2025-01-01","quote":"Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus."}],"actor":{"text":"Operator of a classified underground tank for flammable or dangerous liquids; the environmental expert (tanks for gases or dangerous substances), competent expert or, for heating storage, recognised fuel-oil technician.","evidenceIds":["e2","e5","e8"]},"action":{"text":"Re-uses a repaired tank only after a successful tightness test and an expert certificate, and on permanent decommissioning empties, cleans and removes the tank (or, if removal is materially impossible, empties, cleans and fills it with sand, foam or equivalent inert material), with an expert certificate of decommissioning.","evidenceIds":["e2","e4","e5","e6","e8","e9","e10","e11"]},"conditions":[{"text":"The repair certificate must show unambiguously that tank and installation comply with the decree.","evidenceIds":["e3"]},{"text":"Filling in place is done in consultation with the expert or technician, with the necessary measures for explosion protection and prevention of groundwater pollution (art. 5.6.1.2.13) or of soil and groundwater pollution (art. 5.17.4.2.13).","evidenceIds":["e5","e10"]},{"text":"Decommissioning applies whether or not because of leaks; the removal is without prejudice to the VLAREMA (decision of 17 February 2012 on materials and waste).","evidenceIds":["e4","e9"]},{"text":"The decommissioning certificate states the name and recognition number of the expert or technician.","evidenceIds":["e6","e11"]}],"timing":[{"text":"Within 36 months of permanent decommissioning; decommissioning certificates from 1 June 2015.","evidenceIds":["e4","e9","e6","e11"]},{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e7"]}],"quantities":[{"text":"36 months.","evidenceIds":["e4","e9"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.13 and 5.17.4.2.13 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Paragraph 1 of both articles (on finding leaks the operator prevents explosion risk and limits further soil and groundwater pollution, p-d6ab3ac438921bd6c2a9942f, p-66a7852019cb9842bb5a814a) was read as context and not quoted. The Flemish minister may set the certificate's minimum content and form; such a ministerial decree was not read.","Highly relevant to demolition and renovation jobs that remove old tanks: the tank, residues and cleaning waste are waste under the VLAREMA, and a contractor removing a tank does not itself issue the certificate unless recognised. Soil-investigation duties under the Soil Decree may apply separately and were not checked.","For Flie: a job could carry the 36-month deadline and the expected certificate as an office checklist item; Flie must not mark the tank as legally decommissioned.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf

- inputSha256: `0718af6b4b8813bf775b915081290d0b6edfaf3f1aa887e6b37f74c920cfe2d5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9458720d0cad6ab57a354a06 (context), flemish-vlarem-ii-1995/p-2e0c265e7a6e6d00055b3dd8 (cited), flemish-vlarem-ii-1995/p-1926c7e0198216170ba35b08 (context), flemish-vlarem-ii-1995/p-50ff4804ab6b4750bdcecfb1 (context), flemish-vlarem-ii-1995/p-8dc654b5a70d1805a3779db4 (cited), flemish-vlarem-ii-1995/p-ffc6fab444f0ddab28846390 (cited), flemish-vlarem-ii-1995/p-b9242c87a8c046d2b1ec924e (context), flemish-vlarem-ii-1995/p-4db4b968761c3ecc9a2c7450 (context), flemish-vlarem-ii-1995/p-22c71710b1590a91edb1af78 (cited), flemish-vlarem-ii-1995/p-f778aea22d1344ca81badd64 (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-fd06f9bf5107679ef9915583 (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-a50a5af3cf235ae95b9a869f (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-ebce4aa5304a1412d91801fa (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-64f65492eda843ba1e93ba7c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf","kind":"obligation","title":"Flemish VLAREM II art. 5.30.0.4 § 5 (chapter 5.30, building materials and mineral products, rubric 30): cement silos are fitted with underpressure protection, overfill protection and self-cleaning dust filters; chapter 5.30 does not apply to mechanical treatment of mineral products or working of marble, natural or artificial stone linked to actual construction, demolition or road works (not classified), nor to concrete and mortar mixers","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2e0c265e7a6e6d00055b3dd8","versionStart":"2014-10-02","quote":"§ 5. Cementsilo's worden uitgerust met een onderdrukbeveiliging, een overvulbeveiliging en zelfreinigende stoffilters."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8dc654b5a70d1805a3779db4","versionStart":"2017-02-23","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n3° beton- en mortelmolens."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-22c71710b1590a91edb1af78","versionStart":"2014-10-02","quote":"ART. 5.30.0.4. (vanaf 2014-10-02)"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-fd06f9bf5107679ef9915583","versionId":"1553169","versionStart":"2026-11-03","quote":"30.1. | Inrichtingen voor het mechanisch behandelen van minerale producten: (De volgende activiteiten en inrichtingen vallen niet onder deze rubriek: beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vermeld in rubriek 60, 61 of 63; inrichtingen voor het mechanisch behandelen van inerte afvalstoffen die bij de uitvoering van wegen- of sloopwerken ontstaan (zie daarvoor rubrieken 2.2.2, a), b) of h))"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-fd06f9bf5107679ef9915583","versionId":"1553169","versionStart":"2026-11-03","quote":"30.3. | mortel en betonmortelcentrales met een geïnstalleerde totale drijfkracht van:\n30.3. | a) | | 5 kW tot en met 10 kW | | | | | | | | | 3\n30.3. | b) | | meer dan 10 kW tot en met 200 kW | | | | | | | | | 2 | T | N"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-a50a5af3cf235ae95b9a869f","versionId":"1553169","versionStart":"2026-11-03","quote":"30.3. | c) | | meer dan 200 kW | | | | | | | | | 1 | T | N"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-ebce4aa5304a1412d91801fa","versionId":"1553169","versionStart":"2026-11-03","quote":"30.10. | inrichtingen voor de opslag of overslag van ertsen of andere minerale producten, met uitzondering van de producten, vermeld in rubriek 48, met een oppervlakte van:\n30.10. | 1° | | 1 tot en met 10 ha | | | | | | | | | 2 | T\n30.10. | 2° | | meer dan 10 ha | | | | | | | | | 1 | | B | M2"}],"actor":{"text":"The operator of a rubric 30 installation (building materials and mineral products) with cement silos.","evidenceIds":["e2","e5"]},"action":{"text":"Fits cement silos with underpressure protection, overfill protection and self-cleaning dust filters.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.30 applies to installations under rubric 30 of the classification list.","evidenceIds":["e2"]}],"exceptions":[{"text":"Chapter 5.30 does not apply to mechanical treatment of mineral products or working of stone linked to actual construction, demolition or road works, which are not classified, nor to concrete and mortar mixers.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Rubric 30 (annex 1, version from 3 November 2026): mortar and concrete plants 5-10 kW installed power class 3, more than 10 up to 200 kW class 2, more than 200 kW class 1; storage or transhipment of ores and other mineral products 1-10 ha class 2, more than 10 ha class 1; mechanical treatment of mineral products is rubric 30.1, which excludes mechanical treatment of inert waste arising from road or demolition works (rubrics 2.2.2 a), b) or h)).","evidenceIds":["e6","e7","e8","e9"]}],"limitations":["Research package rq-8826e021a271aa861ead8cd6de6369e7 (§ 5) and rq-294c1b34fbdcf3b344f145678c4f00bc (article heading) (flemish-vlarem-ii-1995). Assigned passages p-22c71710b1590a91edb1af78, p-2e0c265e7a6e6d00055b3dd8; context passages p-8dc654b5a70d1805a3779db4, p-ffc6fab444f0ddab28846390 (art. 5.30.0.1, version from 23 February 2017).","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.30.0.1 (version from 23 February 2017) and art. 5.30.0.4 (version from 2 October 2014) as the current versions, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","§§ 1-3 of art. 5.30.0.4 are elided ('...') in Codex Vlaanderen itself (checked on 9 December 2026), so their wording cannot be read from the consolidation; only the Official Gazette originals of the amending decrees would show it. § 4 (assigned passage p-9458720d0cad6ab57a354a06, dust removal for closed storage in IPPC installations) applied only until 1 July 2017 and is not claimed. Rubric 30 (Codex article version 1553169, no later or announced version) is now quoted; whether a particular silo or yard is classified is not concluded.","For Flie: the exclusion matters most. Crushing or stone working tied to actual construction, demolition or road works, and concrete or mortar mixers, are outside chapter 5.30; a contractor's on-site mixing is therefore not governed by this article, though other rules (general dust duties of section 4.4.7, municipal rules) may apply. Flie should show nothing for this unless the company records a rubric 30 permit.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-413fa5a9-1c88-419b-98a7-c18a45d41197

- inputSha256: `29e2977f318b01e23a1cb30554fe76c5239e13136bd0220770c713e2146f66d9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-35bf070b6c2e1ac38e76325c (context), flemish-vlarem-ii-1995/p-654eebffec521060ae1db62e (cited), flemish-vlarem-ii-1995/p-8337f0e2d46dbcbea100eb05 (cited), flemish-vlarem-ii-1995/p-ecd21f57e0dd3937a4ce88d3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-413fa5a9-1c88-419b-98a7-c18a45d41197","kind":"threshold","title":"VLAREM II art. 4.2.5.1.1 (version from 23 February 2017): installations discharging more than 2 m3 of industrial wastewater a day, 50 m3 a month or 500 m3 a year must discharge it through a control device that allows easy sampling; unless the permit says otherwise, above 2 m3 an hour or 20 m3 a day a measuring flume (or equivalent) is required, and above 50 m3 an hour (with hazardous substances) or 100 m3 an hour (without) flow-measuring and sampling equipment that can always take a 24-hour flow-proportional mixed sample","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"§ 1. Bedrijfsafvalwater van inrichtingen die een maximum hoeveelheid bedrijfsafvalwater van meer dan 2 m3 per dag of 50 m3 per maand of 500 m3 per jaar lozen, moet worden geloosd via een controle-inrichting die alle waarborgen biedt om de kwaliteit van het werkelijk geloosde afvalwater te controleren en die inzonderheid toelaat gemakkelijk monsters van het geloosde water te nemen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"- voor debieten > 2 m3/uur of > 20 m3/dag: de plaatsing van een meetgoot (bij voorkeur) volgens de in bijlage 4.2.5.1. bij dit besluit gevoegde omschrijving en gestelde eisen of een andere evenwaardige meetmogelijkheid;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"- voor debieten > 50 m3/uur (lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat) of > 100 m3/uur (lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat): de plaatsing van debietsmeet- en bemonsteringsapparatuur"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit dient deze controle-inrichting vanaf de hierna vermelde debieten bovendien te beantwoorden aan de volgende eisen:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8337f0e2d46dbcbea100eb05","versionStart":"2017-02-23","quote":"dient de in § 1 voorgeschreven bemonsteringsapparatuur steeds in werking te zijn volgens de voorschriften van de constructeur, en in die zin dat er te allen tijde een 24-uur debietsproportioneel mengmonster kan worden genomen"}],"actor":{"text":"The operator of an installation that discharges industrial wastewater (bedrijfsafvalwater) above the volume thresholds.","evidenceIds":["e1"]},"action":{"text":"Discharges the industrial wastewater through a control device that allows its quality to be checked and samples to be taken easily.","evidenceIds":["e1"]},"conditions":[{"text":"Unless the permit provides otherwise, the control device must meet the additional flow-dependent requirements, and the sampling equipment must always work so that a 24-hour flow-proportional mixed sample can be taken.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Control device required above 2 m3 a day, 50 m3 a month or 500 m3 a year of industrial wastewater.","evidenceIds":["e1"]},{"text":"Measuring flume (preferably) or equivalent above 2 m3 an hour or 20 m3 a day.","evidenceIds":["e2"]},{"text":"Flow-measuring and sampling equipment above 50 m3 an hour (wastewater with hazardous substances) or 100 m3 an hour (without).","evidenceIds":["e3"]}],"limitations":["Research package rq-bf45260833a70bf6d2ea90f31b6c6a84 (flemish-vlarem-ii-1995). Assigned passages p-654eebffec521060ae1db62e, p-8337f0e2d46dbcbea100eb05.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.2.5.1.1 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the version of art. 4.2.5.1.1 quoted here (from 23 February 2017) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.2.5.1.1; the chemical waste-gas decree changes the sulphide wording of art. 4.2.5.3.1 § 1 and annex 4.2.5.2 (arts. 3 and 20), which are not quoted here. The version from 23 February 2017 of art. 4.2.5.1.1 comes from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 218 (p-a5d20707e1506eb5412a0424) only replaces 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit' in § 1, second paragraph, § 2 and § 3. The decrees that wrote the rest of the wording were not traced in the archive, so that wording still rests on Codex.","The article speaks of industrial wastewater (bedrijfsafvalwater); whether it also covers discharged dewatering water (bemalingswater), which the heading of the section mentions, was not checked. Annex 4.2.5.1 (flume and equipment specifications) was not read.","For Flie: a company with a vehicle wash area or similar discharge at its yard could record its discharge permit and volumes; Flie must not classify the discharge or decide whether a control device is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-979e99f35465cf5f126c90a1 (cited by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-3fa0e166a226a0e54c523dab (context by lk-318f3654-b53f-4e72-a4b7-08db1be633d3)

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

### flemish-vlarem-ii-1995 p-68bbf34722ac16e9d3759fd5 (context by lk-33691ffe-4944-446a-9ff3-45331b83ccfe)

```text
§ 2....
```

### flemish-vlarem-ii-1995 p-c6ae632584b3dad89292cb6d (cited by lk-33691ffe-4944-446a-9ff3-45331b83ccfe)

```text
ART. 5.53.3.1. (vanaf 2022-11-26)
De grondwaterwinning, tenzij deze enkel wordt geëxploiteerd via een hand-, voet- of neuspomp, wordt uitgerust met een meetinrichting, die geplaatst wordt voor het eerste aftappunt van het gewonnen grondwater. De meetinrichtingen worden zodanig voorzien dat het opgepompte volume grondwater per watervoerende laag getotaliseerd kan worden.
Indien zich tussen de debietmeter en de kop van de put enig verwijderbaar stuk bevindt kan dit door de met toezicht belaste ambtenaren verzegeld worden. Na elke debietmeter wordt een kraan geplaatst met een inwendige schroefdraad geschikt voor de aansluiting van een buis met uitwendige diameter van één duim.
```

### flemish-vlarem-ii-1995 p-57d5ade63fb89a6a55777762 (context by lk-33691ffe-4944-446a-9ff3-45331b83ccfe)

```text
ART. 5.53.5.2. (vanaf 2022-11-26)
De toezichthoudende overheid wordt minimaal twee dagen vooraf op de hoogte gebracht van het aanleggen of opvullen van een vergunnings- en meldingsplichtige grondwaterwinning en de bijbehorende peilputten, zodat haar toezichthouders mogelijk aanwezig kunnen zijn.
```

### flemish-vlarem-ii-1995 p-428476a844aaeede9f702335 (context by lk-33691ffe-4944-446a-9ff3-45331b83ccfe)

```text
ART. 5.53.1.1. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-c72543cbe603ddb9a990141e (cited by lk-33691ffe-4944-446a-9ff3-45331b83ccfe)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-4afabf6a720482c9c46581ce (context by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
ART. 5.62.3.2. (vanaf 2017-02-23)
Uitheemse soorten worden na hun introductie in open aquacultuurvoorzieningen opgevolgd gedurende een periode van minstens twee jaar of de duur van een volledige generatiecyclus als die langer dan twee jaar is, om te beoordelen of de gevolgen juist zijn voorspeld en of er zich aanvullende of afwijkende gevolgen hebben voorgedaan. In het bijzonder wordt de graad van verspreiding of verspreidingsbeperking bestudeerd.
De exploitant bezorgt de resultaten van het opvolgingsprogramma na afloop van de toezichtperiode aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de toezichthouder.
```

### flemish-vlarem-ii-1995 p-9976044fa3d49ebaa757daec (cited by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
ART. 6.1.0.1. (vanaf 2017-02-23)
Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing.
```

### flemish-vlarem-ii-1995 p-5593a0901aff28677fd7f8c0 (context by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
ART. 6.2.2.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-2442e479bc99704bd107da92 (cited by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
§ 1. De algemene voorwaarden voor de lozing van huishoudelijk afvalwater gelegen in het individueel te optimaliseren buitengebied luiden als volgt :
1° het te lozen afvalwater dat in zodanige hoeveelheden pathogene kiemen bevat dat het ontvangende water er gevaarlijk door kan worden besmet, moet ontsmet worden;
2° de pH van het geloosde water mag niet meer dan 9 of niet minder dan 6,5 bedragen;
3° het biochemisch zuurstofverbruik in vijf dagen bij 20°C van het geloosde water mag volgende waarden niet overschrijden :
25 milligram zuurstofverbruik per liter
4° in het geloosde afvalwater mag het volgende gehalte niet overschreden worden :
60 milligram per liter voor de zwevende stoffen;
5° bovendien mag het geloosde afvalwater geen stoffen bevatten van bijlage 2C, in concentraties die hoger zijn dan tien keer de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1 van dit besluit, noch alle andere stoffen, met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, voor de flora of fauna;
6° een representatief monster van het geloosde afvalwater mag geen oliën, vetten of andere drijvende stoffen bevatten in zulke hoeveelheden dat een drijvende laag op ondubbelzinnige wijze kan vastgesteld worden; in geval van twijfel, kan dit vastgesteld worden door het monster over te gieten in een scheitrechter en door vervolgens na te gaan of twee fasen gescheiden kunnen worden
7° de installatie moet lekvrij zijn, structureel stabiel, duurzaam en corrosiebestendig.
```

### flemish-vlarem-ii-1995 p-9d97920c333f3fd60384b079 (cited by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
§ 2. Voor lozingen gelegen in een individueel te optimaliseren buitengebied wordt geacht aan de voorwaarden vermeld in paragraaf 1 te zijn voldaan indien het water minstens wordt gezuiverd door middel van een individuele behandelingsinstallatie voor afvalwater, waarvan de capaciteit is afgestemd op het aangesloten IE. Het verwijderingspercentage van deze individuele behandelingsinstallatie bedraagt minimaal 90 % voor biochemisch zuurstofverbruik en minimaal 70 % voor zwevende stoffen.
```

### flemish-vlarem-ii-1995 p-870c71c51f6f557200b8b76f (cited by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
§ 3. De inrichtingen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend voor het bouwen of herbouwen van een gebouw na de vaststelling van het definitief zoneringsplan, moeten onmiddellijk aan de bepalingen van deze subafdeling voldoen.
Voor de inrichtingen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor het bouwen of herbouwen van een gebouw werd verleend vóór de vaststelling van het definitief zoneringsplan, gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege op de datum vastgesteld in het uitvoeringsplan. Evenwel wordt geacht dat in dit geval met een bestaande individuele behandelingsinstallatie wordt voldaan aan de voorwaarden, vermeld in paragraaf 1.
BIJLAGE 4.5.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-df3169f40aa954844459463c (context by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
Artikel 1. Inhoud
Een volledig akoestisch onderzoek omvat ten minste :
1° een beschrijving van de bestaande akoestische situatie op basis van immissieniveaus op enkele representatieve meetplaatsen, gemeten onder representatieve meetomstandigheden die voldoen aan de bepalingen van bijlage 4.5.1. bij dit besluit;
2° een weergave en bespreking van de meetresultaten en van de meetomstandigheden met vermelding van de heersende windrichting en windsnelheid op het ogenblik van de metingen;
3° een grondplan met aanduiding van de schaal, waarop de meetpunten zijn aangeduid;
4° een verantwoording van de meetperiode en meetduur van de metingen en van de keuze van de meetpunten en van de meetgrootheden;
5° een beoordeling van de meetresultaten volgens de bepalingen van artikel 4 van bijlage 4.5.1 bij dit besluit en van de artikelen 4.5.1.1 tot en met 4.5.6.1 van dit besluit;
6° een weergave van de door de inrichting veroorzaakte overschrijding van de richtwaarden en/of van de volgens artikel 4.5.6.1 van dit besluit opgelegde bijzondere grenswaarden;
7° een beoordeling of aan de bepalingen van art. 4.5.1.1, § 1, van dit besluit is voldaan indien het specifieke geluid voortgebracht door de inrichting(en) de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden met minder dan 10 dB(A) overschrijdt.
```

### flemish-vlarem-ii-1995 p-b91530af477835aa355d543a (context by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
Dieselmotoren
5bis.19.8.4.14.3.
5bis.19.8.4.14.3. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.15. Elektrische installatie behorende bij elektrische noodgroep
5bis.19.8.4.15.1.
5bis.19.8.4.15.1. (01/10/2019 - ...)
5bis.19.8.4.15.2.
5bis.19.8.4.15.2. (01/10/2019 - ...)
5bis.19.8.4.15.3.
5bis.19.8.4.15.3. (01/10/2019 - ...)
DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
HOOFDSTUK 6.1. TOEPASSINGSGEBIED VAN DE MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
6.1.0.1.
6.1.0.1. (23/02/2017 - ...)
6.1.0.2.
6.1.0.2. (01/01/2019 - ...)
6.1.0.3.
6.1.0.3. (25/06/2009 - ...)
HOOFDSTUK 6.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 6.2.1. [... (opgeh. BVR 23 december 2011, art. 197, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995 p-f4a738f4a0c32c6646e41b2e (cited by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
6.2.1.1.
6.2.1.1. (31/03/2012 - ...)
6.2.1.2.
6.2.1.2. (... - ...)
6.2.1.2. (... - ...)
6.2.1.3.
6.2.1.3. (31/03/2012 - ...)
6.2.1.4.
6.2.1.4. (31/03/2012 - ...)
Afdeling 6.2.2. Niet-ingedeelde lozingen van hemelwater, van bemalingswater, van huishoudelijk afvalwater afkomstig van woongelegenheden en van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, [met een debiet van maximaal 600 m3/jaar (verv. BVR 23 december 2011, art. 198, I: 31 maart 2012)] in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld
Subafdeling 6.2.2.1. Algemeen
6.2.2.1.1.
6.2.2.1.1. (04/10/2014 - ...)
6.2.2.1.2.
6.2.2.1.2. (08/04/2025 - ...)
Subafdeling 6.2.2.2. De lozing van huishoudelijk afvalwater in het centrale gebied of het collectief geoptimaliseerde buitengebied
6.2.2.2.1.
6.2.2.2.1. (05/09/2016 - ...)
Subafdeling 6.2.2.3. De lozing van huishoudelijk afvalwater in het collectief te optimaliseren buitengebied
6.2.2.3.1.
```

### flemish-vlarem-ii-1995 p-b749efec27c5d65606202d98 (context by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
6.2.2.3.1. (05/09/2016 - ...)
Subafdeling 6.2.2.4. De lozing van huishoudelijk afvalwater in het individueel te optimaliseren buitengebied
6.2.2.4.1.
6.2.2.4.1. (23/02/2017 - ...)
Subafdeling 6.2.2.5. Werking en onderhoud van individuele voorbehandelingsinstallaties
6.2.2.5.1.
6.2.2.5.1. (04/10/2014 - ...)
[Afdeling 6.2.3. Lozing van bedrijfsafvalwater afkomstig van zwembaden (ing. BVR 7 juni 2013, art. 198, I: 20 september 2013)]
6.2.3.1.
6.2.3.1. (20/09/2013 - ...)
HOOFDSTUK 6.3. BEHEERSING VAN HINDER DOOR LICHT
6.3.0.1.
6.3.0.1. (... - ...)
6.3.0.2.
6.3.0.2. (... - ...)
6.3.0.3.
6.3.0.3. (... - ...)
6.3.0.4.
6.3.0.4. (... - ...)
6.3.0.5.
```

### flemish-vlarem-ii-1995 p-508ee31959387dcf8bf1b521 (context by lk-3743e9a6-f647-4ec1-a247-d8727da5766f)

```text
ART. 2.14.3.3. (vanaf 2014-10-04)
...
```

### flemish-vlarem-ii-1995 p-9c53f5c95fcfaf584dbafa82 (cited by lk-3743e9a6-f647-4ec1-a247-d8727da5766f)

```text
ART. 3.2.3.1. (vanaf 2014-10-04)
Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:
1° die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen was vergund, of waarvoor voor 1 juni 2015 een milieuvergunningsaanvraag of mededeling kleine verandering voor de betrokken gevaarlijke producten of brandbare vloeistoffen is ingediend; of
2° opslag die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen in bedrijf is gesteld en waarvoor de melding is gebeurd voor 1 juni 2015, wanneer het in de derde klasse ingedeelde inrichtingen voor de betrokken opslag gevaarlijke producten of brandbare vloeistoffen betreft; of
3° opslag van gevaarlijke producten of brandbare vloeistoffen die op 1 juni 2015 aanwezig was en die vergunnings- of meldingsplichtig wordt overeenkomstig rubriek 6.4 of rubriek 17 zoals van toepassing vanaf 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-f306875d92221782b826f12f (cited by lk-3743e9a6-f647-4ec1-a247-d8727da5766f)

```text
ART. 3.2.3.2. (vanaf 2014-10-04)
De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden.
```

### flemish-vlarem-ii-1995 p-161658459248d49218d28d1e (cited by lk-3743e9a6-f647-4ec1-a247-d8727da5766f)

```text
ART. 3.2.3.4. (vanaf 2014-10-04)
De afwijkingen die voor 1 juni 2015 zijn toegestaan en die betrekking hebben op de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, blijven tot het einde van de vergunningstermijn van toepassing overeenkomstig de voorwaarden in de afwijkingsbesluiten.
Deze besluiten worden door de exploitant ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-16812f29051c0beab89aacdb (context by lk-3743e9a6-f647-4ec1-a247-d8727da5766f)

```text
ART. 4.1.9.2.7. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-3743e9a6-f647-4ec1-a247-d8727da5766f)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-3743e9a6-f647-4ec1-a247-d8727da5766f)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-3743e9a6-f647-4ec1-a247-d8727da5766f)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

### flemish-vlarem-ii-1995 p-50ff4804ab6b4750bdcecfb1 (context by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1, lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
ART. 5.30.0.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-8dc654b5a70d1805a3779db4 (cited by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1, lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-ffc6fab444f0ddab28846390 (cited by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1, lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
§ 2. De bepalingen van dit hoofdstuk zijn niet van toepassing op:
1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;
2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;
3° beton- en mortelmolens.
```

### flemish-vlarem-ii-1995 p-b9242c87a8c046d2b1ec924e (context by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1, lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
ART. 5.30.2.6. (vanaf 2017-02-23)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is het verwerken van nieuw natuurasfalt Trinidad verboden.
```

### flemish-vlarem-ii-1995 p-7e1ca4313060913858131773 (context by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1)

```text
3° | meer dan 5000 l | 1 | | | | B
Er kan overlapping zijn tussen a) en b).
29.5.7. | ontvetten van metalen of voorwerpen van metaal door middel van: opmerkingen:
1° | gehalogeneerde oplosmiddelen of oplosmiddelen met een vlampunt tot en met 55 °C met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a) | 1) | 10 l tot en met 1000 l, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
2) | 10 l tot en met 300 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
b) | 1) | meer dan 1000 l tot en met 5000 l, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | B
2) | meer dan 300 l tot en met 5000 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | B
c) | meer dan 5000 l | 1 | M | B | M2 | B
2° | andere organische oplosmiddelen met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a) | 1) | 10 l tot en met 1000 l, als de inrichting volledig is gelegen in een industriegebied | 3
2) | 10 l tot en met 300 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
b) | 1) | meer dan 1000 l tot en met 5000 l, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N | | B
2) | meer dan 300 l tot en met 5000 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N | | B
c) | meer dan 5000 l | 1 | T | B | M2 | B
29.5.8. | inrichting voor het uitstampen van metalen door middel van springstoffen | 1 | M | B | M2 | O
29.5.9. | [...]
29.5.10. | thermisch reinigen van metalen voorwerpen met het oog op onderhoud of reiniging voor gebruik in de oorspronkelijke functie door middel van pyrolyseovens, wervelbed of gelijkaardige installaties voor het verwijderen van bedekkingsmiddelen en voedingsresten, met een totaal thermisch vermogen van:
1° | tot en met 0,2 MW (vermogen zonder naverbrander of ontstoffing), waarbij: - geen verwijdering van halogeenhoudende stoffen, zoals vinyl, chloropreen, pvc, PVDC, gechloreerde polymeren, teflon, PVDF gebeurt - geen rubbers of viscosehoudende producten verwijderd worden - geen asbestcontaminanten verwijderd worden | 3
2° | Overige
```

### flemish-vlarem-ii-1995 p-7fee16b7c346aa40fb9700a1 (cited by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1)

```text
| a) | tot en met 0,2 MW, waarbij wel een of meer van de hierboven vermelde verwijderingsactiviteiten plaatsvinden | 2 | | | | O
| b) | meer dan 0,2 MW | 1 | M | B | M2 | A
29.6 | De opslag van meer dan 10.000 ton schroot dat voldoet aan de criteria van de Europese Verordening 333/2011 en niet ingedeeld is in rubriek 2 | 1
01/04/2019 Rubriek 30 tot 36.4. (vanaf 2026-11-03)
30. | Minerale industrie (niet-metaalachtige producten, bouwmaterialen en soortgelijke materialen) zie ook rubriek 20.3
30.1. | Inrichtingen voor het mechanisch behandelen van minerale producten: (De volgende activiteiten en inrichtingen vallen niet onder deze rubriek: beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vermeld in rubriek 60, 61 of 63; inrichtingen voor het mechanisch behandelen van inerte afvalstoffen die bij de uitvoering van wegen- of sloopwerken ontstaan (zie daarvoor rubrieken 2.2.2, a), b) of h))
1° | met een geïnstalleerde totale drijfkracht van:
a) 5 kW tot en met 10 kW | 3
b) meer dan 10 kW tot en met 200 kW | 2 | T | N
c) meer dan 200 kW | 1 | T | N
2° | met een breek- of zeefinstallatie, andere dan vermeld in punt 1° | 2 | T | N
30.2. | de productie van
1° | voorwerpen uit klei, gips, as enzovoort of keramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van de materialen, vermeld in rubriek 20.3.5, 30.2, 2°, en 30.9, met een geïnstalleerde totale drijfkracht van:
a) | 5 kW tot en met 10 kW | 3
b) | meer dan 10 kW tot en met 200 kW | 2 | | | | O
c) | meer dan 200 kW | 1 | | B | M2 | O
2° | cementklinkers
a) in draaiovens met een productiecapaciteit van meer dan 500 ton per dag | 1 | E,M,X, Yk | A | M1 | O,S
b) in andere ovens met een productiecapaciteit van meer dan 50 ton per dag | 1 | E,M, X, Yk | A | M1 | O,S
3° | kalk of het calcineren van dolomiet of magnesiet, in ovens met een productiecapaciteit van meer dan 50 ton per dag | 1 | E,M,X, Yk | A | M1 | O,S
```

### flemish-vlarem-ii-1995 p-02f5f820a381c674a945dcb5 (context by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1)

```text
4° | magnesiumoxide in ovens met een productiecapaciteit van meer dan 50 ton per dag | 1 | E,M,X | A | M1 | O,S
30.3. | mortel en betonmortelcentrales met een geïnstalleerde totale drijfkracht van:
a) | 5 kW tot en met 10 kW | 3
b) | meer dan 10 kW tot en met 200 kW | 2 | T | N
c) | meer dan 200 kW | 1 | T | N
30.4. | asfaltbetoncentrales opmerking: Koud-asfaltproductie valt onder rubriek 30.1. | 1 | M,T | B | M2 | A
30.5. | inrichtingen voor het verwerken van vrij asbest | 1 | G,M | A | M2 | B
30.6. | inrichtingen voor het mechanisch bewerken van voorwerpen die asbest bevatten met een totale drijfkracht van:
1. | 5 kW tot en met 10 kW | 3
2. | meer dan 10 kW tot en met 200 kW | 2 | G | | | A
3. | meer dan 200 kW | 1 | G,M | B | M2 | B
30.7. | inrichtingen voor het bewerken van marmer, natuur- of kunststeen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | N
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | N
30.8. | inrichtingen voor het vervaardigen en behandelen van voorwerpen uit glas met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1.000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
```

### flemish-vlarem-ii-1995 p-4104a89df2d3248d5a143b8f (context by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
§6. Voor ondergrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of 17.3 van de indelingslijst zoals deze van toepassing was vóór 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4, en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden, dezelfde overgangsbepalingen als voor de houders, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-841cbaf349996066f6f0d3a1 (cited by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
ART. 5.6.1.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-d6ab3ac438921bd6c2a9942f (context by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
§1. Als lekken worden vastgesteld, treft de exploitant alle nodige maatregelen om explosiegevaar te voorkomen en verdere bodem- en grondwaterverontreiniging zoveel mogelijk te beperken.
```

### flemish-vlarem-ii-1995 p-e945e4d3081aa222e4ec1c06 (cited by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat deze een geslaagde dichtheidsbeproeving, als vermeld in artikel 5.6.1.2.8, heeft ondergaan en een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-3d65297ed886fe814c21c2b9 (cited by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid om de houder te verwijderen, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, met een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en gevuld met zand, schuim of een gelijkwaardig inert materiaal. Hierbij worden de nodige maatregelen inzake explosiebeveiliging en voorkoming van grondwaterverontreiniging getroffen.
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-1e7231f6be7d459387cb735e (context by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
ART. 5.6.1.3.1. (vanaf 2025-01-01)
De houders worden in of boven een inkuiping geplaatst teneinde brandverspreiding, bodem- of grondwaterverontreiniging te voorkomen. Gelijkwaardige opvangsystemen kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit worden toegelaten.
Voor dubbelwandige houders, uitgerust met een permanent lekdetectiesysteem geldt deze verplichting niet. Het voormelde lekdetectiesysteem beantwoordt aan de bepalingen, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-90ed657e14799e3bee4d4026 (context by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
§6. Voor ondergrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-b44353b65dbb1b6a364c55e3 (cited by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
ART. 5.17.4.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-66a7852019cb9842bb5a814a (context by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
§1. Als lekken worden vastgesteld, treft de exploitant alle nodige maatregelen om explosiegevaar te voorkomen en verdere bodem- en grondwaterverontreiniging zoveel mogelijk te beperken.
```

### flemish-vlarem-ii-1995 p-dd4d491f365dbc468e47c5f7 (cited by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat deze een geslaagde dichtheidsbeproeving zoals vermeld in artikel 5.17.4.2.8 heeft ondergaan en een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-31b3bc72f222f22882ba606f (cited by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt, binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en gevuld met zand, schuim of een gelijkwaardig inert materiaal. De nodige maatregelen worden getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-f8d0bf10539dc2ec82eda533 (context by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
ART. 5.17.4.3.1. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-9458720d0cad6ab57a354a06 (context by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
§ 4. Indien het de opslag betreft van stuivende stoffen in gesloten systemen behorende bij een GPBV-installatie, zijnde een inrichting die in de 4de kolom van de indelingslijst met het symbool X is gekenmerkt, moet ter beperking van de stofemissies :
1° een stofverwijderingsinstallatie worden gebruikt;
2° de emissie van stof van deze stofverwijderingsinstallatie lager zijn dan 10 mg/Nm3.
Deze bepalingen gelden tot 1 juli 2017.
```

### flemish-vlarem-ii-1995 p-2e0c265e7a6e6d00055b3dd8 (cited by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
§ 5. Cementsilo's worden uitgerust met een onderdrukbeveiliging, een overvulbeveiliging en zelfreinigende stoffilters.
BIJLAGE 1.2.2bis. (vanaf 2014-10-02)
...
```

### flemish-vlarem-ii-1995 p-1926c7e0198216170ba35b08 (context by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
ART. 2.5.1.1. (vanaf 2014-10-04 tot 2026-12-10)
```

### flemish-vlarem-ii-1995 p-4db4b968761c3ecc9a2c7450 (context by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
ART. 5.20.3.10. (vanaf 2014-10-02)
...
```

### flemish-vlarem-ii-1995 p-22c71710b1590a91edb1af78 (cited by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
ART. 5.30.0.4. (vanaf 2014-10-02)
```

### flemish-vlarem-ii-1995 p-f778aea22d1344ca81badd64 (context by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
§ 1. ...
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-fd06f9bf5107679ef9915583 (cited by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
30. | Minerale industrie (niet-metaalachtige producten, bouwmaterialen en soortgelijke materialen) zie ook rubriek 20.3
30.1. | Inrichtingen voor het mechanisch behandelen van minerale producten: (De volgende activiteiten en inrichtingen vallen niet onder deze rubriek: beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vermeld in rubriek 60, 61 of 63; inrichtingen voor het mechanisch behandelen van inerte afvalstoffen die bij de uitvoering van wegen- of sloopwerken ontstaan (zie daarvoor rubrieken 2.2.2, a), b) of h))
30.1. | 1° | | met een geïnstalleerde totale drijfkracht van:
30.1. | 1° | | a) 5 kW tot en met 10 kW | | | | | | | | | 3
30.1. | 1° | | b) meer dan 10 kW tot en met 200 kW | | | | | | | | | 2 | T | N
30.1. | 1° | | c) meer dan 200 kW | | | | | | | | | 1 | T | N
30.1. | 2° | | met een breek- of zeefinstallatie, andere dan vermeld in punt 1° | | | | | | | | | 2 | T | N
30.2. | de productie van
30.2. | 1° | | voorwerpen uit klei, gips, as enzovoort of keramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van de materialen, vermeld in rubriek 20.3.5, 30.2, 2°, en 30.9, met een geïnstalleerde totale drijfkracht van:
30.2. | 1° | | a) | | | 5 kW tot en met 10 kW | | | | | | 3
30.2. | 1° | | b) | | | meer dan 10 kW tot en met 200 kW | | | | | | 2 | | | | O
30.2. | 1° | | c) | | | meer dan 200 kW | | | | | | 1 | | B | M2 | O
30.2. | 2° | | cementklinkers
30.2. | 2° | | a) in draaiovens met een productiecapaciteit van meer dan 500 ton per dag | | | | | | | | | 1 | E,M,X, Yk | A | M1 | O,S
30.2. | 2° | | b) in andere ovens met een productiecapaciteit van meer dan 50 ton per dag | | | | | | | | | 1 | E,M, X, Yk | A | M1 | O,S
30.2. | 3° | | kalk of het calcineren van dolomiet of magnesiet, in ovens met een productiecapaciteit van meer dan 50 ton per dag | | | | | | | | | 1 | E,M,X, Yk | A | M1 | O,S
30.2. | 4° | | magnesiumoxide in ovens met een productiecapaciteit van meer dan 50 ton per dag | | | | | | | | | 1 | E,M,X | A | M1 | O,S
30.3. | mortel en betonmortelcentrales met een geïnstalleerde totale drijfkracht van:
30.3. | a) | | 5 kW tot en met 10 kW | | | | | | | | | 3
30.3. | b) | | meer dan 10 kW tot en met 200 kW | | | | | | | | | 2 | T | N
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-a50a5af3cf235ae95b9a869f (cited by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
30.3. | c) | | meer dan 200 kW | | | | | | | | | 1 | T | N
30.4. | asfaltbetoncentrales opmerking: Koud-asfaltproductie valt onder rubriek 30.1. | | | | | | | | | | | 1 | M,T | B | M2 | A
30.5. | inrichtingen voor het verwerken van vrij asbest | | | | | | | | | | | 1 | G,M | A | M2 | B
30.6. | inrichtingen voor het mechanisch bewerken van voorwerpen die asbest bevatten met een totale drijfkracht van:
30.6. | 1. | | 5 kW tot en met 10 kW | | | | | | | | | 3
30.6. | 2. | | meer dan 10 kW tot en met 200 kW | | | | | | | | | 2 | G | | | A
30.6. | 3. | | meer dan 200 kW | | | | | | | | | 1 | G,M | B | M2 | B
30.7. | inrichtingen voor het bewerken van marmer, natuur- of kunststeen met een geïnstalleerde totale drijfkracht van:
30.7. | 1° | | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3
30.7. | 1° | | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3
30.7. | 2° | | a) | | | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 2 | | N
30.7. | 2° | | b) | | | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | | N
30.8. | inrichtingen voor het vervaardigen en behandelen van voorwerpen uit glas met een geïnstalleerde totale drijfkracht van:
30.8. | 1° | | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3
30.8. | 1° | | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3
30.8. | 2° | | a) | | | meer dan 200 kW tot en met 1.000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 2 | T | N
30.8. | 2° | | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | T | N
30.8. | 3° | | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 1 | | N
30.8. | 3° | | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 1 | | N
30.9. | steenbakkerijen opmerking: Zie ook rubriek 20.3.5. | | | | | | | | | | | 1 | N,M | B | M2 | O
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-ebce4aa5304a1412d91801fa (cited by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
30.10. | inrichtingen voor de opslag of overslag van ertsen of andere minerale producten, met uitzondering van de producten, vermeld in rubriek 48, met een oppervlakte van:
30.10. | 1° | | 1 tot en met 10 ha | | | | | | | | | 2 | T
30.10. | 2° | | meer dan 10 ha | | | | | | | | | 1 | | B | M2
31. | Motoren met inwendige verbranding (stationaire motoren en gasturbines) (Voor machines met elektriciteitsproductie, voor het gedeelte elektriciteitsproductie: zie rubriek 12.1.)
31.1. | stationaire motoren en gasturbines met een totaal nominaal thermisch ingangsvermogen van: uitzondering: Motoren met inwendige verbranding die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijn niet (in deze rubriek) ingedeeld. Vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven, zijn niet ingedeeld in deze rubriek. De exploitant van die installaties registreert de uren waarin ze in bedrijf zijn. opmerkingen: Voor de vast opgestelde motoren met minder dan 500 bedrijfsuren per kalenderjaar die noodgeneratoren of bluswaterpompen aandrijven, moet het nominaal thermisch ingangsvermogen maar voor 50% in rekening worden gebracht voor het bepalen van het totaal nominaal thermisch ingangsvermogen. Er kan overlapping zijn met rubriek 43.3.
31.1. | 1° | | a) | | | 300 kW tot en met 2.000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3
31.1. | 1° | | b) | | | 300 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3
31.1. | 2° | | a) | | | meer dan 2000 kW tot en met 5000 kW, als de inirchting volledig is gelegen in een industriegebied | | | | | | 2 | T | N
31.1. | 2° | | b) | | | meer dan 500 kW tot en met 5000 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | T | N
31.1. | 3° | | meer dan 5000 kW | | | | | | | | | 1 | T | N
31.2. | testbanken voor motoren, turbines of reactoren met een totaal nominaal thermisch ingangsvermogen van:
31.2. | a) | | meer dan 50 kW tot en met 20 MW | | | | | | | | | 2
31.2. | b) | | meer dan 20 MW | | | | | | | | | 1 | | B | M2
31.3. | testbanken voor motoren, turbines of reactoren als motoren met een stuwkracht van 500 kN of meer, of met een vermogen van 10 MW of meer opmerking: Er kan overlapping zijn met subrubriek 31.2. | | | | | | | | | | | 1 | | B | M2
32. | Ontspanningsinrichtingen en schietstanden
32.1. | inrichtingen met muziekactiviteiten:
32.1. | 1° | | | feestzalen en andere voor publiek toegankelijke lokalen waar muziek geproduceerd wordt en het maximale geluidsniveau in de inrichting > 85 dB(A) LAeq,15min en ≤ 95 dB(A) LAeq,15min is | | | | | | | | 3
32.1. | uitzondering: inrichtingen met muziekactiviteiten die beschikken over een toelating als vermeld in artikel 6.7.3, §3, van dit besluit, vallen hier niet onder.
32.1. | 2° | | | feestzalen, schouwspelzalen en andere voor publiek toegankelijke lokalen waar muziek geproduceerd wordt en het maximale geluidsniveau in de inrichting > 95 dB(A) LAeq,15min is | | | | | | | | 2 | T
32.1. | uitzondering: inrichtingen met muziekactiviteiten die beschikken over een toelating als vermeld in artikel 5.32.2.2.bis, §1, 4°, artikel 5.32.3.10, §4, en artikel 6.7.3, §3, van dit besluit, vallen hier niet onder.
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-64f65492eda843ba1e93ba7c (context by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
32.2. | andere schouwspelzalen dan de zalen, vermeld in rubriek 32.1, 2°:
32.2. | 1° | bioscopen | | | | | | | | | | 3
32.2. | 2° | schouwburgen, variététheaters, andere zalen voor sportmanifestaties dan de zalen, vermeld in punt 3°, polyvalente zalen en feestzalen met een speelruimte | | | | | | | | | | 3
32.2. | 3° | zalen voor gemotoriseerde sportmanifestaties met gebruik van verbrandingsmotoren, bijvoorbeeld indoorkarting en dergelijke | | | | | | | | | | 2 | T
32.3. | geautomatiseerde kegelbanen | | | | | | | | | | | 3
32.4. | rijscholen, inrichtingen voor ruiter-, draf-, ren- en mensport, inrichtingen voor verhuur en africhting van paarden en andere zadeldieren uitzondering: vallen niet onder deze indelingsrubriek: • particulier gebruik • activiteiten met een maximale duur van drie opeenvolgende dagen die tweemaal per jaar op hetzelfde perceel of dezelfde percelen georganiseerd worden • activiteiten die georganiseerd worden ter gelegenheid van bijzondere gelegenheden, zoals kermissen, carnavals • hippotherapie met maximaal twee paarden. | | | | | | | | | | | 2 | T
32.5. | lunaparken waar meer dan dertig speelautomaten zijn opgesteld uitzondering: vallen niet onder deze indelingsrubriek: lunaparken die gekoppeld zijn aan bijzondere gelegenheden, zoals carnavals en kermissen. | | | | | | | | | | | 2 | T
32.6. | modelvliegtuigen: terreinen die gebruikt worden als opstijg- en landingsplaats, waarbij wordt gevlogen met ten minste:
32.6. | 1° | | drie modelzweefvliegtuigen of modelvliegtuigen, aangedreven door een elektrische motor | | | | | | | | | 3
32.6. | 2° | | één modelvliegtuig, aangedreven door een motor met inwendige verbranding | | | | | | | | | 2 | T
32.7. | Schietstanden (De volgende activiteiten en inrichtingen vallen niet onder deze rubriek: - het schieten met de handboog, andere dan kruisbogen; - maximaal tweemaal per jaar op hetzelfde perceel of dezelfde percelen georganiseerde schietwedstrijd, elk met een maximale duur van vier opeenvolgende dagen; - schietoefeningen binnen gesloten oefengebouwen van de politiediensten waarbij de Ek1 kleiner of gelijk is aan 220 joule en geen stalen munitie wordt gebruikt.)
32.7. | 1° | | Niet vuurwapens
32.7. | 1° | | a) De Ek1 is kleiner of gelijk aan 50 joule | | | | | | | | | 3 | T | N
32.7. | 1° | | b) De Ek1 is groter dan 50 joule | | | | | | | | | 2 | T | N
32.7. | 1° | | c) Gebruik van kruisbogen | | | | | | | | | 2 | T | N
32.7. | 2° | | Vuurwapens
32.7. | 2° | | a) Uitsluitend gebruik van hagelpatronen | | | | | | | | | 2 | T | N | | O
32.7. | 2° | | b) De Ek1 is kleiner of gelijk aan 250 joule | | | | | | | | | 2 | T | N | | O
32.7. | 2° | | c) De Ek1 is groter dan 250 joule | | | | | | | | | 1 | T | N | | O
32.8. | vaste baden, open zwemgelegenheden, zones voor waterrecreatie en vrije zwemzones:
```

### flemish-vlarem-ii-1995 p-35bf070b6c2e1ac38e76325c (context by lk-413fa5a9-1c88-419b-98a7-c18a45d41197)

```text
ART. 4.2.5.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-654eebffec521060ae1db62e (cited by lk-413fa5a9-1c88-419b-98a7-c18a45d41197)

```text
§ 1. Bedrijfsafvalwater van inrichtingen die een maximum hoeveelheid bedrijfsafvalwater van meer dan 2 m3 per dag of 50 m3 per maand of 500 m3 per jaar lozen, moet worden geloosd via een controle-inrichting die alle waarborgen biedt om de kwaliteit van het werkelijk geloosde afvalwater te controleren en die inzonderheid toelaat gemakkelijk monsters van het geloosde water te nemen.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit dient deze controle-inrichting vanaf de hierna vermelde debieten bovendien te beantwoorden aan de volgende eisen:
- voor debieten > 2 m3/uur of > 20 m3/dag: de plaatsing van een meetgoot (bij voorkeur) volgens de in bijlage 4.2.5.1. bij dit besluit gevoegde omschrijving en gestelde eisen of een andere evenwaardige meetmogelijkheid;
- voor debieten > 50 m3/uur (lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat) of > 100 m3/uur (lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat): de plaatsing van debietsmeet- en bemonsteringsapparatuur volgens de in bijlage 4.2.5.1. bij dit besluit gevoegde omschrijving en gestelde eisen.
```

### flemish-vlarem-ii-1995 p-8337f0e2d46dbcbea100eb05 (cited by lk-413fa5a9-1c88-419b-98a7-c18a45d41197)

```text
§ 2. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit dient de in § 1 voorgeschreven bemonsteringsapparatuur steeds in werking te zijn volgens de voorschriften van de constructeur, en in die zin dat er te allen tijde een 24-uur debietsproportioneel mengmonster kan worden genomen, om toe te laten de in art. 4.2.6.1. beschreven controlebemonstering uit te voeren.
```

### flemish-vlarem-ii-1995 p-ecd21f57e0dd3937a4ce88d3 (context by lk-413fa5a9-1c88-419b-98a7-c18a45d41197)

```text
§ 3. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden opgelegd dat via de in § 1 bedoelde controle-inrichting geen huishoudelijk afvalwater, koelwater, of hemelwater mag worden afgevoerd.
```

