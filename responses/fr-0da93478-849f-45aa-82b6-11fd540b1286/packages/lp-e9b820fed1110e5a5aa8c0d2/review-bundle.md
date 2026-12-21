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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 15ebeaf0f404ecfa44ec98e378bd26bc59c36f16"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 15ebeaf0f404ecfa44ec98e378bd26bc59c36f16"
 }
]
```

## lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c

- inputSha256: `5c39e7d20eba202764b258a115bb1489a9c611e76a5853f1c70a512f942dde20`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-78afe8f1b35fb5ef045aa0f3 (cited), flemish-vlarem-ii-1995/p-40efb4f0aa966d6e8f616849 (cited), flemish-vlarem-ii-1995/p-b40717bc7250153cd987255d (cited), flemish-vlarem-ii-1995/p-4aac447d9d3afb55857db8ca (context), flemish-vlarem-ii-1995/p-02db2e97d81049b9126f7286 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7fe55cd0474f3b2d6fe48c65 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4eedb8a127291e7d94c33c59 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c","kind":"obligation","title":"Flemish VLAREM II art. 5.6.2.1.5 (fuel dispensing installations for motor vehicles, rubric 6.5): the refuelling stand for group 1 dangerous liquids is always in the open air on the installation's own ground, with a liquid-tight load-bearing floor sloped (with raised edges where needed) so that spilled fuel drains to a collector and is removed as prescribed, and no trenches, crawl spaces or rooms beneath; this does not apply to in-line assembly systems of car plants, where refuelling takes place above a bund","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-40efb4f0aa966d6e8f616849","versionStart":"2015-06-01","quote":"§1. De bevoorradingsstandplaats van de motorvoertuigen voor gevaarlijke vloeistoffen van groep 1 bevindt zich steeds in de open lucht en op het terrein van de inrichting. De vloer van de voormelde standplaats is vloeistofdicht en voldoende draagkrachtig."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-40efb4f0aa966d6e8f616849","versionStart":"2015-06-01","quote":"Deze vloer is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gemorste vloeibare brandstoffen afvloeien naar een collector en overeenkomstig de reglementaire bepalingen worden verwijderd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-40efb4f0aa966d6e8f616849","versionStart":"2015-06-01","quote":"Onder de voormelde standplaats mogen geen groeven, kruipkelders of lokalen worden ingericht."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b40717bc7250153cd987255d","versionStart":"2015-06-01","quote":"§2. Paragraaf 1 is niet van toepassing op het “in lijn'” of “lopende band”-systeem van autoassemblagebedrijven waar de nieuwe geassembleerde auto's voor de eerste maal getankt worden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b40717bc7250153cd987255d","versionStart":"2015-06-01","quote":"De brandstofbevoorrading van de motorvoertuigen gebeurt boven een inkuiping teneinde brandverspreiding, bodem- of grondwaterverontreiniging te voorkomen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78afe8f1b35fb5ef045aa0f3","versionStart":"2015-06-01","quote":"ART. 5.6.2.1.5. (vanaf 2015-06-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):\n6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3\n6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B"},{"id":"e8","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;"},{"id":"e9","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"- “gevaarlijke vloeistoffen van groep 2”:\na) ontvlambare vloeistoffen van gevarencategorie 3, uitsluitend gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening, met een vlampunt gelijk aan of hoger dan 55 °C, en\nb) vloeibare brandstoffen en petroleumproducten gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt gelijk aan of hoger dan 55 °C;"}],"actor":{"text":"The operator of a classified fuel dispensing installation for motor vehicles. § 1 is worded in the passive and names no addressee; a contractor building the refuelling stand carries it out in practice.","evidenceIds":["e6"]},"action":{"text":"Places the refuelling stand in the open air on the installation's ground with a liquid-tight, sloped floor draining to a collector and nothing built beneath.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies to the refuelling stand for group 1 dangerous liquids.","evidenceIds":["e1"]},{"text":"Group 1 dangerous liquids are CLP flammable liquids of hazard category 1, 2 or 3 with a flash point below 55 °C; GHS02-labelled liquid fuels and petroleum products with a flash point of 55 °C or more are group 2. A fuel with a flash point of 55 °C or more is therefore not group 1 under this definition.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Not applicable to in-line or assembly-line first refuelling of new cars in car assembly plants; refuelling there takes place above a bund.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Rubric 6.5 (installations filling the fuel tanks of motor vehicles with liquid hydrocarbons for their own engines): at most 2 dispensing hoses class 3; other installations class 2.","evidenceIds":["e7"]}],"limitations":["Research package rq-ebb1530eb4bac7ff75dc223fea48f096 (flemish-vlarem-ii-1995). Assigned passages p-78afe8f1b35fb5ef045aa0f3, p-b40717bc7250153cd987255d; context passage p-40efb4f0aa966d6e8f616849.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.2.1.5 (version from 1 June 2015) as the current version, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Afdeling 5.6.2 applies to installations under rubric 6.5 of the classification list (art. 5.6.2.1.1 § 1, version from 23 February 2017, context passage p-b7bb40509e778f8fc5bc94f2). Phase-2 follow-up: rubric 6.5 (annex 1, version from 3 November 2026, no later or announced version in Codex on 9 December 2026) and the art. 1.1.2 definitions of groups 1 and 2 are now quoted, from the version from 12 December 2026 (unchanged from the version of 3 November 2026 and the one for 11 December 2026). Rubric 6.5 speaks of motor vehicles ('motorvoertuigen'); whether a pump that fills only non-road construction machinery is covered was not established, and whether a particular depot pump is classified is not concluded here.","For Flie: a contractor building a refuelling stand or forecourt could hold these features as the office's own checklist for that work order; no computed check.","Phase-2 follow-up: the group definitions resolve the earlier open point on diesel only in part. Petrol is the typical group 1 fuel; a diesel with a flash point of 55 °C or more is group 2 if GHS02-labelled, group 3 if it carries only other CLP pictograms, and otherwise outside the three groups. The flash point of a particular fuel (its label, safety data sheet or product standard) was not checked, so these group 1 rules are not shown to apply to a diesel-only pump.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."]}
```

## lk-b15f4c20-45c9-40d9-b549-ba80e82ae409

- inputSha256: `6568ac324ca98c93a18a0335a842bb5cfba48859456383120b65fb8755b3473b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b40717bc7250153cd987255d (context), flemish-vlarem-ii-1995/p-4aac447d9d3afb55857db8ca (cited), flemish-vlarem-ii-1995/p-5a4a04e8aeeb96b4082e0b5e (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7fe55cd0474f3b2d6fe48c65 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4eedb8a127291e7d94c33c59 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b15f4c20-45c9-40d9-b549-ba80e82ae409","kind":"threshold","title":"Flemish VLAREM II art. 5.6.2.1.6 (fuel dispensing installations for motor vehicles, rubric 6.5): every fixed tank of a dispensing installation has its own fill pipe; the fill point for group 1 dangerous liquids is, in horizontal projection, at least 2 m from the edge of the group 1 tank, not in a closed or open building, and at least 3 m from any basement and from third-party parcel boundaries","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aac447d9d3afb55857db8ca","versionStart":"2015-06-01","quote":"Elke vaste houder die deel uitmaakt van een verdeelinstallatie voor de bevoorrading van motorvoertuigen wordt voorzien van een eigen vulleiding."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aac447d9d3afb55857db8ca","versionStart":"2015-06-01","quote":"Het vulpunt voor gevaarlijke vloeistoffen van groep 1:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aac447d9d3afb55857db8ca","versionStart":"2015-06-01","quote":"1° bevindt zich in horizontale projectie op ten minste 2 m afstand van de rand van de houder voor gevaarlijke vloeistoffen van groep 1;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aac447d9d3afb55857db8ca","versionStart":"2015-06-01","quote":"2° bevindt zich niet in een gesloten of open gebouw;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aac447d9d3afb55857db8ca","versionStart":"2015-06-01","quote":"3° is gelegen op ten minste 3 m van elke kelderruimte en van de grenzen van de percelen van derden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aac447d9d3afb55857db8ca","versionStart":"2015-06-01","quote":"ART. 5.6.2.1.6. (vanaf 2015-06-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):\n6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3\n6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B"},{"id":"e8","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;"},{"id":"e9","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"- “gevaarlijke vloeistoffen van groep 2”:\na) ontvlambare vloeistoffen van gevarencategorie 3, uitsluitend gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening, met een vlampunt gelijk aan of hoger dan 55 °C, en\nb) vloeibare brandstoffen en petroleumproducten gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt gelijk aan of hoger dan 55 °C;"}],"actor":{"text":"The operator of a classified fuel dispensing installation for motor vehicles. The article is worded in the passive and names no addressee; the installer carries it out in practice.","evidenceIds":["e6"]},"action":{"text":"Gives each fixed tank its own fill pipe and places the group 1 fill point at the prescribed distances, outside buildings.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"The fill-point distances apply to group 1 dangerous liquids.","evidenceIds":["e2"]},{"text":"Group 1 dangerous liquids are CLP flammable liquids of hazard category 1, 2 or 3 with a flash point below 55 °C; GHS02-labelled liquid fuels and petroleum products with a flash point of 55 °C or more are group 2. A fuel with a flash point of 55 °C or more is therefore not group 1 under this definition.","evidenceIds":["e8","e9"]}],"quantities":[{"text":"Fill point at least 2 m (horizontal projection) from the group 1 tank edge and at least 3 m from any basement and third-party parcel boundaries.","evidenceIds":["e3","e5"]},{"text":"Rubric 6.5 (installations filling the fuel tanks of motor vehicles with liquid hydrocarbons for their own engines): at most 2 dispensing hoses class 3; other installations class 2.","evidenceIds":["e7"]}],"limitations":["Research package rq-ebb1530eb4bac7ff75dc223fea48f096 (flemish-vlarem-ii-1995). Assigned passage p-4aac447d9d3afb55857db8ca.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.2.1.6 (version from 1 June 2015) as the current version, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Afdeling 5.6.2 applies to installations under rubric 6.5 of the classification list (art. 5.6.2.1.1 § 1, version from 23 February 2017, context passage p-b7bb40509e778f8fc5bc94f2). Phase-2 follow-up: rubric 6.5 (annex 1, version from 3 November 2026, no later or announced version in Codex on 9 December 2026) and the art. 1.1.2 definitions of groups 1 and 2 are now quoted, from the version from 12 December 2026 (unchanged from the version of 3 November 2026 and the one for 11 December 2026). Rubric 6.5 speaks of motor vehicles ('motorvoertuigen'); whether a pump that fills only non-road construction machinery is covered was not established, and whether a particular depot pump is classified is not concluded here.","For Flie: installer checklist item only; no computed check.","Phase-2 follow-up: the group definitions resolve the earlier open point on diesel only in part. Petrol is the typical group 1 fuel; a diesel with a flash point of 55 °C or more is group 2 if GHS02-labelled, group 3 if it carries only other CLP pictograms, and otherwise outside the three groups. The flash point of a particular fuel (its label, safety data sheet or product standard) was not checked, so these group 1 rules are not shown to apply to a diesel-only pump.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."]}
```

## lk-b2cc912c-8cf7-4afd-bdc9-3a1344094f0c

- inputSha256: `e8180dfc3c9cb0c0be307c097c6d403228c2f3afdbab8271561d32b109b6ac92`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-dee5b1d0e8aca36fd2252012 (context), flemish-vlarem-ii-1995/p-0a8e787ee861544417c3f013 (cited), flemish-vlarem-ii-1995/p-6062f4fe35b8a4bbcd18f141 (cited), flemish-vlarem-ii-1995/p-8fd9bf1f5938e6455e0a5c59 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b2cc912c-8cf7-4afd-bdc9-3a1344094f0c","kind":"obligation","title":"VLAREM II art. 4.1.6.2 §§ 1-2 (version from 23 February 2017): waste is prevented and materials are used efficiently; waste that is produced is processed in this order of priority: preparation for re-use, recycling and closed material cycles, other recovery such as energy recovery, and disposal with landfill as the last option; to meet this hierarchy, waste streams that must or can undergo different processing are collected separately or separated mechanically after collection","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0a8e787ee861544417c3f013","versionStart":"2017-02-23","quote":"wordt het ontstaan van afvalstoffen voorkomen en wordt aandacht besteed aan een efficiënter en minder milieubelastend gebruik en verbruik van materialen via aangepaste productie- en consumptiepatronen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0a8e787ee861544417c3f013","versionStart":"2017-02-23","quote":"1° de voorbereiding van afvalstoffen voor hergebruik;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0a8e787ee861544417c3f013","versionStart":"2017-02-23","quote":"2° recyclage van afvalstoffen en de inzet van materialen in gesloten materiaalkringlopen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0a8e787ee861544417c3f013","versionStart":"2017-02-23","quote":"3° andere vormen van nuttige toepassing van afvalstoffen, zoals energieterugwinning en de inzet van materialen als energiebron;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0a8e787ee861544417c3f013","versionStart":"2017-02-23","quote":"4° de verwijdering van afvalstoffen, met storten als laatste optie."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6062f4fe35b8a4bbcd18f141","versionStart":"2017-02-23","quote":"§ 2. Om te kunnen voldoen aan de verwerkingshirarchie zoals beschreven in § 1 moeten afvalstromen die een verschillende verwerking dienen te ondergaan of kunnen ondergaan, gescheiden worden opgevangen of na ophaling mechanisch worden gescheiden."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°"}],"actor":{"text":"The operator of a classified installation or activity that produces waste.","evidenceIds":["e1","e7"]},"action":{"text":"Collects separately, or has mechanically separated after collection, waste streams that must or can be processed differently, so that the processing hierarchy is met.","evidenceIds":["e6"]},"conditions":[{"text":"Processing priority, in decreasing order: preparation for re-use; recycling and closed material cycles; other recovery such as energy recovery; disposal, with landfill last.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Research package rq-8f4beda718ca93cf4f8ba0a754dc463a (flemish-vlarem-ii-1995). Assigned passages p-6062f4fe35b8a4bbcd18f141; context passages p-0a8e787ee861544417c3f013, p-daba1ad11a1c421daa62aa5a.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.1.6.2 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.1.6.2 and art. 3.1.1 (both from 23 February 2017) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.1.6.2 or art. 3.1.1. The version from 23 February 2017 of art. 4.1.6.2 comes from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 200 (p-1d8017a07c45b1f928431059) only replaces 'milieuvergunningsvoorwaarden' in § 1 by 'voorwaarden met betrekking tot de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit', and states that § 1 was replaced by the decree of 16 May 2014, which is not archived; its art. 188 (p-3f9d82c13f468e2ab004e4d9) rewrites the references in art. 3.1.1 § 1. The decrees that wrote the rest of the wording were not traced in the archive, so that wording still rests on Codex.","§ 1 is a context passage outside the batch (p-0a8e787ee861544417c3f013, no candidate signals); it is cited for the hierarchy that § 2 refers to. Phase 2 (9 December 2026): the detailed sorting duties for business waste, construction and demolition waste included, are in VLAREMA art. 4.3.2 and apply to every waste producer, not only to classified installations; they are proposed in lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0.","For Flie: a yard's waste record could list streams separately; Flie must not decide which streams the law requires to be separated.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-b2fcdcdb-7eb5-42bf-93bb-2d5a3279d78b

- inputSha256: `561d1243984b5fe72f73bdc83c6140867e79f57ee93ebd068253851c3a6b0f5d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (context), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (cited), flemish-vlarem-ii-1995/p-4be669dc62386a80440ae33e (cited), flemish-vlarem-ii-1995/p-e4620d838f664fc18710ea44 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b2fcdcdb-7eb5-42bf-93bb-2d5a3279d78b","kind":"obligation","title":"VLAREM II annex 5.17.7, points 3.1 and 3.3 (collection systems at loading areas, version from 1 January 2025): the annex names a liquid-tight standing place (plastic membrane, clay layer, sealed joints, liquid-tight concrete, asphalt or coating) as the most suitable means for all loading operations, and it must have slopes or gutters to a collection system; collected liquids are removed under the waste rules; rainwater on liquid-tight floors passes a hydrocarbon separator or other suitable system; during loading direct connections to the public rainwater sewer or surface water are closed, automatically or manually with instructions, and after filling the valve is reopened only manually after checking for pollution; separators are not used for water polluted with other substances, water-soluble hydrocarbons or hydrocarbons with a density near water","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Omdat zelfs met al die voorzorgsmaatregelen lekincidenten niet uit te sluiten zijn, voorziet de reglementering in specifieke maatregelen om eventuele lekken zo goed mogelijk op te vangen en te verzamelen. Het meest geschikte middel daarvoor is al de verlaadoperaties (vullen van de houders, vullen van de tankwagens en bevoorrading bij de verdeelpompen) alleen te laten plaatsvinden op een vloeistofdichte standplaats. De vloeistofdichtheid kan verkregen worden door een kunststoffolie, een kleilaag of een evenwaardige afdichting onder de rijvloer aan te brengen. Een evenwaardige afdichting kan ook verwezenlijkt worden door de voegen tussen de tegels van de rijvloer vloeistofdicht te maken of door gebruik te maken van vloeistofdichte beton, vloeistofdichte asfalt of vloeistofdichte resistente coating. In beide gevallen moet in de nodige hellingen of greppels worden voorzien, zodat alle gemorste vloeistoffen afvloeien naar een opvangsysteem."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"De opgevangen vloeistoffen worden verwijderd overeenkomstig de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Hemelwater dat op de vloeistofdichte vloeren terechtkomt, wordt via een koolwaterstofafscheider of een ander geschikt opvangsysteem geleid en gecontroleerd afgevoerd. Tijdens de verlading worden rechtstreekse verbindingen met de openbare riolering voor afvoer van hemelwater of met oppervlaktewater afgesloten."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"KWS-afscheiders kunnen niet gebruikt worden voor hemelwater dat met andere stoffen dan koolwaterstoffen verontreinigd is, noch voor goed in water oplosbare koolwaterstoffen of voor koolwaterstoffen waarvan de dichtheid die van water benadert. In die gevallen wordt in alternatieven voor opvang voorzien."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Tijdens de verlaadoperatie is er geen rechtstreekse verbinding met de openbare riolering voor de afvoer van hemelwater of met oppervlaktewateren. De vloeistofdichte piste is voorzien van greppels, hellingen of opstaande randen voor opvang of afvoer van lekvloeistoffen. Alternatieven voor opvang op de piste zelf kunnen zijn: een piste die verbonden is met een calamiteitenopvang of de interne waterzuivering. Als de piste rechtstreeks in verbinding staat met de openbare riolering voor afvoer van hemelwater of met oppervlaktewateren, wordt die verbinding afgesloten vooraleer wordt gestart met de vuloperatie, zodat lekvloeistoffen niet in de riolering kunnen terechtkomen. Via een sluitkraan wordt de afvoer naar de riolering afgesloten ofwel automatisch, ofwel manueel met de nodige instructies om te verzekeren dat de lekvloeistoffen opgevangen worden."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Na het voltooien van de vuloperatie mag de afsluitkraan niet automatisch opnieuw geopend worden, maar alleen manueel, na controle op de aanwezigheid van vervuiling."}],"actor":{"text":"Operator of a tank installation with loading operations (filling tanks or tank vehicles, refuelling at dispensers).","evidenceIds":["e2","e6"]},"action":{"text":"Collects spills from loading operations, for which the annex names a liquid-tight standing place draining to a collection system as the most suitable means, and closes direct connections to the public rainwater sewer or surface water during loading.","evidenceIds":["e2","e4","e6"]},"conditions":[{"text":"Liquid tightness may be obtained with a plastic membrane, a clay layer or an equivalent seal under the floor, or with liquid-tight joints, liquid-tight concrete, asphalt or resistant coating, with slopes or gutters so all spilled liquids flow to a collection system.","evidenceIds":["e2"]},{"text":"Collected liquids are removed under the regulations, especially those on waste.","evidenceIds":["e3"]},{"text":"Rainwater falling on liquid-tight floors is led through a hydrocarbon separator or other suitable collection system and discharged in a controlled way.","evidenceIds":["e4"]},{"text":"The connection to the sewer or surface water is closed with a shut-off valve, automatically or manually with instructions, and after filling the valve is reopened only manually after checking for pollution.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Hydrocarbon separators cannot be used for rainwater polluted with substances other than hydrocarbons, for readily water-soluble hydrocarbons or hydrocarbons with a density close to water; alternatives are provided then.","evidenceIds":["e5"]}],"timing":[{"text":"Annex version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.7 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","Point 3.1 is worded as explanation ('Het meest geschikte middel daarvoor is ...'), not as a self-standing duty to use a liquid-tight standing place; where that duty applies follows from the articles of chapter 5.6 and section 5.17.4 that refer to the annex, which were not traced for this proposition.","Point 3.1 also discusses calamity collection for the full tanker content in high-risk cases; it was read and not quoted. Relevant to contractors who design or build depot refuelling pads and to companies operating them; the discharge itself is also governed by the water-discharge rules not checked here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-b33a6ce8-8203-4bbe-9e4e-d2cb26208b6b

- inputSha256: `0b5713290e52c436a04a9d2c9e389d3ce9a64f8149fdd9282c7a551adc95cd3f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2eb6e8be7c288e9ca191e1a6 (context), flemish-vlarem-ii-1995/p-5f9bfe9eec306534bdf863cb (cited), flemish-vlarem-ii-1995/p-76cd56a3df5036d4cf483ffb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b33a6ce8-8203-4bbe-9e4e-d2cb26208b6b","kind":"definition","title":"VLAREM II art. 4.5.6.1 § 1 (version from 23 February 2017): the permitting authority may impose stricter limit values and measurement conditions for the specific noise of class 1 or 2 installations near noise-sensitive institutions (buildings such as homes for the elderly, hospitals and schools) or noise-sensitive zones (in particular residential areas and natural areas of scientific value under the regional or spatial implementation plan, and recognised nature and forest reserves)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5f9bfe9eec306534bdf863cb","versionStart":"2017-02-23","quote":"§ 1. De vergunningverlenende overheid kan strengere grenswaarden en meetomstandigheden opleggen voor het specifieke geluid voortgebracht door inrichtingen van klasse 1 of 2 gelegen in de nabijheid van stiltebehoevende instellingen of zones."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5f9bfe9eec306534bdf863cb","versionStart":"2017-02-23","quote":"1° \"stiltebehoevende instellingen\": gebouwen waar omwille van de functie en het gebruik ervan het geluid in de omgeving steeds moet beperkt worden; dit zijn inzonderheid bejaardentehuizen, ziekenhuizen, scholen en gelijkaardige;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5f9bfe9eec306534bdf863cb","versionStart":"2017-02-23","quote":"2° \"stiltebehoevende zones\": zones waar omwille van de functie ervan het geluid in de omgeving al of niet tijdelijk moet beperkt worden; deze zones omvatten inzonderheid de woongebieden en de natuurgebieden met een wetenschappelijke waarde, volgens het gewestplan of een ruimtelijk uitvoeringsplan, alsook de erkende natuur- en bosreservaten."}],"actor":{"text":"The authority granting the environmental permit for a class 1 or 2 installation.","evidenceIds":["e1"]},"action":{"text":"May impose stricter limit values and measurement conditions for the specific noise of class 1 or 2 installations near noise-sensitive institutions or zones.","evidenceIds":["e1"]},"conditions":[{"text":"Noise-sensitive institutions: buildings where, because of their function and use, ambient noise must always be limited, in particular homes for the elderly, hospitals, schools and similar.","evidenceIds":["e2"]},{"text":"Noise-sensitive zones: zones where noise must be limited, permanently or temporarily, in particular residential areas, natural areas of scientific value under the regional plan or a spatial implementation plan, and recognised nature and forest reserves.","evidenceIds":["e3"]}],"limitations":["Research package rq-84bcdc261bccc1f1243c63e0977202b7 (flemish-vlarem-ii-1995). Assigned passages p-5f9bfe9eec306534bdf863cb.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.5.6.1 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the version of art. 4.5.6.1 quoted here (from 23 February 2017) as current, with no later or future version; the Official Gazette amending decrees were not read, so force rests on Codex alone.","The definitions are given 'for the application of these provisions' (section 4.5.6); they are not a general definition for construction-site noise. The heading passage p-2eb6e8be7c288e9ca191e1a6 holds only the article number.","For Flie: a site or yard near a school, hospital or home for the elderly may carry stricter permit conditions; Flie can show the permit conditions the office records, not derive them.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d

- inputSha256: `4ddbc491bfd136ebba62e54a8ce0a0966cb2f5e3990c11d8b63881d13a6eb68d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-375bf48a47d8423da93e5437 (context), flemish-vlarem-ii-1995/p-1ca963a84c7bc9fb9dbc9d02 (cited), flemish-vlarem-ii-1995/p-3bb42b0e213471dd661c5486 (context), flemish-vlarem-ii-1995/p-7c7852cc8c59ebee2e49227c (cited), flemish-vlarem-ii-1995/p-a0ab3a78ce993e442259a040 (cited), flemish-vlarem-ii-1995/p-7abf0e23b10167dd5dc7bc9d (context), flemish-vlarem-ii-1995/p-b1247c6feb969ab80e2f4e4b (context), flemish-vlarem-ii-1995/p-324cd789d45b6f698ef64d1a (cited), flemish-vlarem-ii-1995/p-a524a4fb5ada49b4727ecf03 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d","kind":"obligation","title":"VLAREM II art. 5.32.8.2.1.2 (version from 1 October 2019): swimming pool and therapy bath basin, grab rail, depth marking and drainage, for classified baths (rubric 32.8)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ca963a84c7bc9fb9dbc9d02","versionStart":"2019-10-01","quote":"§ 1. De wanden zijn vanaf 1,35 meter diep voorzien van een grijprand of touw."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7c7852cc8c59ebee2e49227c","versionStart":"2019-10-01","quote":"1° de diepte van het water wordt op regelmatige afstanden aangeduid. Elke plotse verandering van diepte wordt op een opvallende wijze zichtbaar gemaakt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7c7852cc8c59ebee2e49227c","versionStart":"2019-10-01","quote":"2° de diepte in het therapiebad is maximaal 1,5 meter."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a0ab3a78ce993e442259a040","versionStart":"2019-10-01","quote":"Het badwater wordt voor ten minste 30% gerecycleerd via de bovenafvoer."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a0ab3a78ce993e442259a040","versionStart":"2019-10-01","quote":"Het diepste punt van de badbodem is voorzien van een afvoer om het bad volledig te ledigen. In baden van inrichtingen die voor 1 juli 2014 vergund of geakteerd zijn, mag het restwater ook verwijderd worden met een pomp of een alternatief systeem."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a0ab3a78ce993e442259a040","versionStart":"2019-10-01","quote":"§ 4. De aan- en afvoer van het water zijn zodanig uitgevoerd dat in het bad geen dode hoeken met stagnerend water aanwezig zijn."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"De voormelde inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld, moeten wel voldoen aan de bepalingen van deze afdeling die betrekking hebben op het waterbehandelingssysteem alsook op de kwaliteitsvereisten van het water en de opslag van chemicaliën."}],"actor":{"text":"Operator of a classified swimming pool or therapy bath (rubric 32.8).","evidenceIds":["e1","e7"]},"action":{"text":"Provide a grab rail or rope on walls from 1.35 m depth, mark water depth and sudden depth changes, design inflow and outflow without dead corners, recycle at least 30% via the top outlet, and provide a drain at the deepest point.","evidenceIds":["e1","e2","e4","e5","e6"]},"conditions":[{"text":"Section 5.32.8 applies to installations in rubric 32.8, except baths of hotels or apartment buildings not open to the public (art. 5.32.8.1.1, version from 9 March 2024); those baths must still meet the section's provisions on the water treatment system, the water quality requirements and the storage of chemicals.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"Baths in facilities permitted or acknowledged before 1 July 2014 may remove residual water by pump or alternative system.","evidenceIds":["e5"]}],"quantities":[{"text":"Grab rail from 1.35 m depth.","evidenceIds":["e1"]},{"text":"Therapy bath maximum 1.5 m deep.","evidenceIds":["e3"]},{"text":"At least 30% via the top outlet.","evidenceIds":["e4"]}],"limitations":["Section 5.32.8 applies to classified fixed baths and swimming facilities; the obligations fall on the operator. A builder or renovator of a pool is named here only as the party likely to execute the design, which the text does not state.","Transitional dates for indoor pools and therapy baths first permitted before 1 October 2019 (from 1 October 2022) appear in the same passages and were not separately analysed.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists section 5.32.8 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","Register entry: the environmental permit conditions of a classified installation (REG-21d350fa). The rules bind the operator; a contractor who builds or renovates such a pool is bound only through the operator's order.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-bb590064-21a2-48c1-a13f-4500e422c68e

- inputSha256: `c0f6c303c92170aee3ed47a85b707910377181d6e7f8361bfa5adc7a0d9e640f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (context), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (cited), flemish-vlarem-ii-1995/p-4be669dc62386a80440ae33e (cited), flemish-vlarem-ii-1995/p-e4620d838f664fc18710ea44 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bb590064-21a2-48c1-a13f-4500e422c68e","kind":"obligation","title":"VLAREM II annex 5.17.7, points 3.2 and 3.4 (hydrocarbon separators at tank installations, version from 1 January 2025): without prejudice to art. 4.2.3bis, a hydrocarbon (KWS) separator prevents discharge of hydrocarbon-polluted rainwater, has a coalescence filter or equivalent when discharging to surface water, meets European standards and carries CE marking; its nominal size and class are calculated before installation; it is installed to the producer's instructions with a sampling point and an alarm; single-walled separators get an internal inspection by an expert at least every six years (double-walled ones with leak detection, automatic valve and alarm are exempt); the operator keeps a logbook of maintenance, cleaning dates and effluent measurements and holds the sizing calculation and CE declaration; separators comply by 1 January 2028","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Een KWS-afscheider is vereist om te beletten dat met koolwaterstoffen verontreinigd hemelwater afgevoerd wordt. Bij lozing op oppervlaktewater is de koolwaterstofafscheider bovendien uitgerust met een coalescentiefilter of een gelijkwaardig systeem."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"De KWS-afscheider voldoet aan de geldende Europese normen, onder andere qua nominale afmeting en inspecties. Alleen KWS-afscheiders die voorzien zijn van CE- markering, zijn toegelaten."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Een correcte berekening van de nominale afmeting en de klasse van de KWS- afscheider is vóór de installatie ervan beschikbaar."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Naast een correcte nominale afmeting is ook een correcte installatie van het grootste belang. De installatievoorschriften van de producent worden gerespecteerd.\nBij de installatie wordt ook rekening gehouden met het volgende:\n1° het ondergrondse leidingwerk waardoor water loopt dat potentieel vervuild is met gevaarlijke vloeistoffen, voldoet aan de eisen van dit besluit;\n2° aangezien KWS-afscheiders veelal enkelwandig zijn, worden ze conform de geldende normering binnen de daarin vastgelegde termijnen inwendig onderzocht op lekdichtheid en goede werking van de onderdelen. De installatie is zo geconstrueerd dat die onderzoeken uitgevoerd kunnen worden;\n3° er wordt in een afname-/controlepunt voorzien waar op elk moment een monster van het effluent genomen kan worden;\n4° KWS-afscheiders zijn uitgerust met een alarmsysteem."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"De inspectie van de KWS-afscheider gebeurt overeenkomstig artikel 4.2.3.bis.4. en volgens de termijnen voor periodieke controles van dit besluit."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"De enkelwandige KWS-afscheiders ondergaan minstens om de zes jaar tijdens het beperkte onderzoek een inwendig onderzoek door een deskundige om hun algemene toestand en lekdichtheid te controleren conform een code van goede praktijk. Dubbelwandige KWS-afscheiders die voorzien zijn van een sonore lekdetectie, een automatische afsluiter en een alarmsysteem, zijn vrijgesteld van dat inwendige onderzoek."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"De exploitant registreert alle onderhoud en tussentijdse controles op de goede werking van de onderdelen (coalescentiefilter, afsluiter en dergelijke). Er wordt een logboek aangelegd waarin de reinigingsdata van de KWS-afscheider worden opgenomen, alsook de resultaten van de effluentmetingen ter hoogte van het afnamepunt."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"De exploitant houdt de berekening van de nominale afmeting en de CE- prestatieverklaring ter beschikking van de deskundige die de indienststellingskeuring van de installatie uitvoert."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"De resultaten van die controles worden opgenomen in de verslagen van periodieke keuring."}],"actor":{"text":"Operator of a tank installation whose liquid-tight areas drain through a hydrocarbon separator.","evidenceIds":["e3","e9"]},"action":{"text":"Uses a correctly sized, CE-marked hydrocarbon separator meeting European standards, installed with a sampling point and alarm, has it inspected, and keeps a maintenance and cleaning logbook.","evidenceIds":["e3","e4","e5","e6","e8","e9"]},"conditions":[{"text":"When discharging to surface water the separator also has a coalescence filter or equivalent system.","evidenceIds":["e3"]},{"text":"The correct calculation of nominal size and class is available before installation; underground pipes carrying potentially polluted water meet the decree; the installation allows the internal inspections required by the standards.","evidenceIds":["e5","e6"]},{"text":"Inspection follows art. 4.2.3bis.4 and the periodic-control terms; single-walled separators get an internal inspection of general condition and tightness by an expert during the limited inspection at least every six years.","evidenceIds":["e7","e8"]},{"text":"The logbook records all maintenance and interim functional checks, cleaning dates and effluent measurements at the sampling point; results go into the periodic-inspection reports; the sizing calculation and CE declaration of performance are kept for the expert doing the commissioning inspection.","evidenceIds":["e9","e10","e12"]}],"exceptions":[{"text":"Double-walled separators with an audible leak detection, an automatic valve and an alarm system are exempt from the internal inspection.","evidenceIds":["e8"]},{"text":"Without prejudice to art. 4.2.3bis on operation and maintenance of separators and to points 52 or 53 of annex 5.3.2.","evidenceIds":["e2"]}],"timing":[{"text":"Internal inspection at least every six years for single-walled separators; compliance with the annex by 1 January 2028; annex version from 1 January 2025.","evidenceIds":["e8","e11","e1"]}],"quantities":[{"text":"Six years.","evidenceIds":["e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.7 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","Art. 4.2.3bis (general separator rules) and annex 5.3.2 points 52-53 were not re-read. The six-yearly inspection sits in 'the limited inspection', whose own interval depends on the tank regime.","Practical for construction depots with refuelling or wash areas: a recurring maintenance and logbook task Flie could hold as the company's own record; it must not certify the separator.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-bd46f66e-0b59-477d-a37f-9db270fe2f26

- inputSha256: `36d64e387fa5ef153a2f5e60790ddcca632dbfaca40882e4280b67f4b447344f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8c947bf759a4d40ece351b1a (context), flemish-vlarem-ii-1995/p-57f9242f2f2c88889da5e59f (cited), flemish-vlarem-ii-1995/p-6afd0505d69ba0ef67324c24 (cited), flemish-vlarem-ii-1995/p-a415c60624b0f3d74a573ed0 (context), flemish-vlarem-ii-1995/p-a430c144d87dbdee2cd50dd1 (context), flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (cited), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bd46f66e-0b59-477d-a37f-9db270fe2f26","kind":"obligation","title":"VLAREM II arts. 6.5.4.1/1, 6.5.4.2 and 6.5.6.1 (private heating-oil storage, versions from 1 January 2025): the tank is made under a code of good practice of annex 5.17.2 with construction control under that annex (report for an individually built tank, declaration of conformity per series-built tank after one prototype inspection per model); only products and parts whose conformity with the applicable code is certified by a recognised certification body, or that passed a test under that code, may be used, and for a prefabricated concrete cylinder with a single-walled metal tank at least a manufacturer's declaration after prototype approval is needed; certified parts are those with a certificate of conformity under the law of 20 July 1990 on accreditation or another procedure approved by the Flemish Government","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57f9242f2f2c88889da5e59f","versionStart":"2025-01-01","quote":"ART 6.5.4.1/1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57f9242f2f2c88889da5e59f","versionStart":"2025-01-01","quote":"De houder wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57f9242f2f2c88889da5e59f","versionStart":"2025-01-01","quote":"De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57f9242f2f2c88889da5e59f","versionStart":"2025-01-01","quote":"De controle op de bouw van in serie gebouwde houders kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit, rekening houdend met de bepalingen, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6afd0505d69ba0ef67324c24","versionStart":"2025-01-01","quote":"ART. 6.5.4.2. (vanaf 2025-01-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6afd0505d69ba0ef67324c24","versionStart":"2025-01-01","quote":"Voor de bouw van een opslaginstallatie mag enkel gebruik gemaakt zijn van producten en onderdelen waarvan ofwel de overeenkomst met de toepasselijke code van goede praktijk gecertificeerd is door een erkende certificeringsinstelling ofwel na een beproeving overeenkomstig de toepasselijke code van goede praktijk."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6afd0505d69ba0ef67324c24","versionStart":"2025-01-01","quote":"Voor wat betreft de prefabconstructie bestaande uit een prefab betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, bestaat het attest op zijn minst uit een verklaring van de fabrikant welke hij gemachtigd is af te leveren na keuring van een prototype."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bf6830a23512227aff866b4e","versionStart":"2025-01-01","quote":"ART. 6.5.6.1. (vanaf 2025-01-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bf6830a23512227aff866b4e","versionStart":"2025-01-01","quote":"Onder gecertificeerde onderdelen van een installatie wordt verstaan de onderdelen waarvoor in uitvoering van ofwel de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling, ofwel een andere door de Vlaamse Regering goedgekeurde certificeringprocedure een attest van overeenkomst met de code van goede praktijk of technische specificatie werd afgeleverd."}],"actor":{"text":"Installer and owner of a private heating-oil storage installation (operator holding the documents).","evidenceIds":["e3","e6"]},"action":{"text":"Uses a tank made and construction-controlled under annex 5.17.2, and only parts with certified conformity or a passed test under the applicable code of good practice.","evidenceIds":["e2","e3","e4","e6"]},"conditions":[{"text":"The operator holds the construction-control report (individually built tank) or a declaration of conformity per series-built tank.","evidenceIds":["e3","e4"]},{"text":"For a prefabricated concrete cylinder with a single-walled metal tank, the certificate is at least a manufacturer's declaration issued after a prototype inspection.","evidenceIds":["e7"]},{"text":"Certified parts are parts with a certificate of conformity with the code of good practice or technical specification under the law of 20 July 1990 on accreditation of conformity-assessment bodies or another procedure approved by the Flemish Government.","evidenceIds":["e9"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e5","e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 6.5.4.1/1, 6.5.4.2 and 6.5.6.1 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling (art. 6.5.1.1); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","Annex 5.17.2 applies to tanks built from 1 January 2025 (annex point 6, separate proposition).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-bd62db85-b202-47f2-be85-d3ba2b67c161

- inputSha256: `9ea236ab19f97b0d3ae845fde3042d400ac0b5bbfbcf4661bc30139834c19ad4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2d5ecdb1b1193f4e9643fb90 (context), flemish-vlarem-ii-1995/p-1a4c4b4a236960aa177e98a8 (cited), flemish-vlarem-ii-1995/p-bac9655d73b7a06f5f25f927 (cited), flemish-vlarem-ii-1995/p-9f7cbb6acb8603031a222b6b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bd62db85-b202-47f2-be85-d3ba2b67c161","kind":"obligation","title":"VLAREM II art. 4.2.1.3 §§ 4-5: for classified installations, wastewater and rainwater from roofs and ground surfaces must be fully separated when a separated sewer is laid or relaid (for buildings existing before 1 February 2005 only if no pipes must be laid under or through the building), and rainwater is to be disposed of in decreasing priority by collection for reuse, infiltration on own land, buffering with delayed discharge into surface water or a rainwater drain, and discharge into the street's rainwater pipe; only if best available techniques allow none of these may rainwater go to the public sewer","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1a4c4b4a236960aa177e98a8","versionStart":"2019-10-01","quote":"§ 4. Een volledige scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, is verplicht op het ogenblik dat een gescheiden riolering wordt aangelegd of heraangelegd, tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in het uitvoeringsplan."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1a4c4b4a236960aa177e98a8","versionStart":"2019-10-01","quote":"Voor bestaande gebouwen is de scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, enkel verplicht indien daarvoor geen leidingen onder of door het gebouw moeten worden aangelegd.\nOnder bestaande gebouwen wordt verstaan: de gebouwen die gebouwd zijn voor de inwerkingtreding van de gewestelijke verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozen van afvalwater en hemelwater van 1 oktober 2004, zijnde 1 februari 2005, of de gebouwen die niet het voorwerp van die verordening uitmaken."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bac9655d73b7a06f5f25f927","versionStart":"2019-10-01","quote":"§ 5. Onverminderd andere wettelijke bepalingen, bijzondere milieuvoorwaarden in de omgevingsvergunning uit dit reglement of milieuvergunningsvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :\n1° opvang voor hergebruik;\n2° infiltratie op eigen terrein;\n3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;\n4° lozing in de regenwaterafvoerleiding (RWA) in de straat.\nSlechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering."}],"actor":{"text":"Operator of a classified installation or activity (relevant to contractors who build or adapt drainage for such installations or operate a classified yard).","evidenceIds":["e1","e3"]},"action":{"text":"Separate wastewater and rainwater fully when a separated sewer is (re)laid, and give rainwater disposal priority in the order reuse, infiltration, buffering with delayed discharge, street rainwater pipe; public sewer only as last resort.","evidenceIds":["e1","e3"]},"exceptions":[{"text":"The environmental permit or the implementation plan provides otherwise.","evidenceIds":["e1"]},{"text":"Existing buildings: separation only required if no pipes must be laid under or through the building; existing means built before 1 February 2005 (entry into force of the 1 October 2004 regional rainwater regulation) or not subject to that regulation.","evidenceIds":["e2"]},{"text":"The hierarchy applies without prejudice to other legal provisions and special permit conditions.","evidenceIds":["e3"]}],"timing":[{"text":"Separation becomes required at the moment a separated sewer is laid or relaid.","evidenceIds":["e1"]}],"limitations":["The regional rainwater regulation (now the 2023 rainwater decree sources in the archive) and municipal rules may impose further requirements; this proposition does not reconcile them.","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. The quoted article versions are marked as applying from the date in their heading with no recorded end in the archived table of contents, but force on 9 December 2026, later amendments (several VLAREM II provisions change from 11 December 2026) and the authentic Belgian Official Gazette text were not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish absence of conditions. No executable rule and no legal advice."]}
```

## lk-bf16207c-ecb7-474a-a97b-111ca3df459a

- inputSha256: `89d68505f3eaed3c9a962349c474797606fc592c1b43630e0d16f3f2dbd493ce`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2adbd23d3881a754c05b052d (context), flemish-vlarem-ii-1995/p-0c16efa622a21cc35d4efaa5 (cited), flemish-vlarem-ii-1995/p-e81a5ebb6b77c37ef6410193 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf16207c-ecb7-474a-a97b-111ca3df459a","kind":"threshold","title":"VLAREM II annex 1, rubric 50 (version from 3 November 2026 to 25 September 2027): a store of de-icing salt (strooizout) of more than 20 tonnes, other than stores of rubric 48 (sea-port transit stores), is a class 2 installation needing an environmental permit","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0c16efa622a21cc35d4efaa5","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | 2 | | | | A"}],"actor":{"text":"The operator of a de-icing salt store, for example a road contractor or depot holding salt for winter maintenance.","evidenceIds":["e1"]},"action":{"text":"Needs an environmental permit for a class 2 installation when the store holds more than 20 tonnes of de-icing salt.","evidenceIds":["e1"]},"exceptions":[{"text":"Stores of rubric 48 (sea-port and harbour transit stores) are excluded from rubric 50.","evidenceIds":["e1"]}],"quantities":[{"text":"More than 20 tonnes of de-icing salt: class 2.","evidenceIds":["e1"]}],"limitations":["Source: plain-text Codex Vlaanderen consolidation of VLAREM II archived with SHA-256 1acee144…dedbe744c. The classification list (annex 1, formerly VLAREM I) is embedded in this text and its rows are mechanically labelled 'Art. 5.59.1.2 §3' by the extraction; the label is wrong and the passage is annex 1 text, not art. 5.59.1.2.","Rubrics 46 to 56.2 are shown in the annex 1 version headed 'Rubriek 46 tot 56.2. (vanaf 2026-11-03 tot 2027-09-25)'. Codex lists a later version from 26 September 2027 whose text is not archived, so the thresholds may change from that date. Whether the archived version is in force on 9 December 2026 was not verified against the Belgian Official Gazette.","Only the description and the class (1, 2 or 3; class 3 is a notification, classes 1 and 2 need an environmental permit) are read from each row; the further columns (codes such as W, T, N, M, A, B, O) were not interpreted.","No lower class is listed for 20 tonnes or less; whether such stores fall under another rubric was not checked.","Sectoral conditions for de-icing salt stores (if any in part 5) were not read.","Whether a given site activity is classified, in which class, and who is the operator (contractor, specialised subcontractor or client) depends on the facts and on the permit or notification; Flie must not decide classification.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-78afe8f1b35fb5ef045aa0f3 (cited by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c)

```text
ART. 5.6.2.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-40efb4f0aa966d6e8f616849 (cited by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c)

```text
§1. De bevoorradingsstandplaats van de motorvoertuigen voor gevaarlijke vloeistoffen van groep 1 bevindt zich steeds in de open lucht en op het terrein van de inrichting. De vloer van de voormelde standplaats is vloeistofdicht en voldoende draagkrachtig. Deze vloer is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gemorste vloeibare brandstoffen afvloeien naar een collector en overeenkomstig de reglementaire bepalingen worden verwijderd.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Onder de voormelde standplaats mogen geen groeven, kruipkelders of lokalen worden ingericht.
```

### flemish-vlarem-ii-1995 p-b40717bc7250153cd987255d (cited by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

```text
§2. Paragraaf 1 is niet van toepassing op het “in lijn'” of “lopende band”-systeem van autoassemblagebedrijven waar de nieuwe geassembleerde auto's voor de eerste maal getankt worden. Met behoud van de toepassing van de andere wettelijke of reglementaire bepalingen ter zake treft de exploitant de vereiste beschermingsmaatregelen tegen de risico's van brand, ontploffing en verontreiniging. De brandstofbevoorrading van de motorvoertuigen gebeurt boven een inkuiping teneinde brandverspreiding, bodem- of grondwaterverontreiniging te voorkomen.
```

### flemish-vlarem-ii-1995 p-4aac447d9d3afb55857db8ca (cited by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

```text
ART. 5.6.2.1.6. (vanaf 2015-06-01)
Elke vaste houder die deel uitmaakt van een verdeelinstallatie voor de bevoorrading van motorvoertuigen wordt voorzien van een eigen vulleiding.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Het vulpunt voor gevaarlijke vloeistoffen van groep 1:
1° bevindt zich in horizontale projectie op ten minste 2 m afstand van de rand van de houder voor gevaarlijke vloeistoffen van groep 1;
2° bevindt zich niet in een gesloten of open gebouw;
3° is gelegen op ten minste 3 m van elke kelderruimte en van de grenzen van de percelen van derden.
```

### flemish-vlarem-ii-1995 p-02db2e97d81049b9126f7286 (context by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c)

```text
ART. 5.6.2.1.4. (vanaf 2015-06-01)
Het bevoorraden van eender welk voertuig gebeurt slechts na het stilleggen van de motoren van dit voertuig.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (context by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7fe55cd0474f3b2d6fe48c65 (cited by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

```text
a) de erin geplaatste houder(s) zich beneden het peil van de belendende grond bevindt(en) zodanig dat het bovenste gedeelte van de houder(s) op ten minste 50 cm onder vermeld peil is gelegen;
b) geen grondwater in de groeve kan terechtkomen;
c) geen hemelwater in de groeve kan terechtkomen of indien de groeve niet is afgedekt, deze is uitgerust met een systeem dat toelaat het water te verwijderen, nadat is vastgesteld dat hierin geen van de opgeslagen producten aanwezig is;
- "permanent lekdetectiesysteem": een bestendig aanwezig systeem dat toelaat op een gemakkelijke manier lekken vast te stellen;
- "tankenpark": een verzameling van één of meer bovengrondse houders binnen één inkuiping en met een totale capaci-teit van meer dan 250 m3;
- "erkend technicus": milieudeskundige, erkend in de discipline verwarmingsinstallaties die gevoed zijn met vloeibare brandstof, in het bezit van een geldig en erkend attest inzake de controle en het onderhoud van stookolietanks als bedoeld in artikel 6.5.6.3;
- "bevoegd deskundige": een aan een inrichting verbonden deskundige waarvan de bevoegdheid voor de bouw, beveili-ging, onderhoud en controle van houders, leidingen en toebehoren overeenkomstig bijlage 5.17.8. bij dit besluit door de afdeling, bevoegd voor erkenningen is aanvaard;
- "benzine": een aardoliederivaat, met of zonder additieven, met een volgens de Reidmethode bepaalde dampdruk van 27,6 kilopascal of meer, dat voor gebruik als brandstof voor motorvoertuigen is bestemd, met uitzondering van vloeibaar petroleumgas (LPG);
- "mobiele tank": een over de weg, per spoor of over het water vervoerde houder met uitzondering van zeeschepen die wordt gebruikt voor de overbrenging van gevaarlijke vloeistoffen;
- « schip » : een binnenschip als gedefinieerd in artikel 1.01 van bijlage II van het koninklijk besluit van 19 maart 2009 betreffende de technische voorschriften voor binnenschepen;
- "verdeelinstallatie": een installatie waar gevaarlijke vloeistoffen overgeladen worden van een vaste houder naar een mobiele tank of naar verplaatsbare recipinten;
- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;
- “gevaarlijke vloeistoffen van groep 2”:
a) ontvlambare vloeistoffen van gevarencategorie 3, uitsluitend gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening, met een vlampunt gelijk aan of hoger dan 55 °C, en
b) vloeibare brandstoffen en petroleumproducten gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt gelijk aan of hoger dan 55 °C;
- “gevaarlijke vloeistoffen van groep 3”: vloeistoffen gekenmerkt door minstens één gevarenpictogram volgens de CLP-verordening, andere dan gevaarlijke vloeistoffen van groep 1 en groep 2;
- “erkende stookolietechnicus”: erkende stookolietechnicus, zoals vermeld in artikel 6, 2°, d) van het VLAREL
Beheersing van de uitstoot van vluchtige organische stoffen (VOS) (afdeling 5.17.4)
-"damp, benzinedamp" : een gasvormige, uit benzine vervluchtigende verbinding;
- "opslaginstallatie": één of meerdere vaste houders die op een terminal voor de opslag van benzine wordt gebruikt;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4eedb8a127291e7d94c33c59 (context by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

```text
-"overslaginstallatie": het geheel van leidingen, pompen, laadarmen, tellers en injectiesystemen op een terminal of in een verdeelinstallatie - met uitzondering van de ermee verbonden opslaginstallatie(s) - waardoor benzine in mobiele tanks kan worden geladen en overgeslagen; overslaginstallaties voor tankwagens omvatten één of meer laadportalen;
- "laadportaal": een constructie op een terminal waarmee te allen tijde benzine in een tankwagen kan worden geladen;
- "terminal": een geheel van voorzieningen omvattende opslaginstallaties, overslaginstallaties en alle toebehoren, die voor de opslag en het laden of overslaan van benzine in tankwagens, tankwagons of schepen wordt gebruikt;
- "bestaande opslaginstallatie, overslaginstallatie, verdeelinstallatie voor benzine": installatie waarvan de exploitatie op 1 augustus 1995 is vergund of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op deze datum in behandeling was;
- "nieuwe opslaginstallatie, overslaginstallatie, verdeelinstallatie voor benzine": installatie die niet beantwoordt aan de criteria van een "bestaande opslaginstallatie, overslaginstallatie, verdeelinstallatie";
- "doorzet": de in de vermelde referentiejaren gemeten grootste totale jaarlijkse hoeveelheid benzine die vanuit of via de opslag- of overslaginstallatie van een terminal of van een verdeelinstallatie wordt overgeslagen in mobiele tanks;
- "dampterugwinningseenheid": een installatie voor de terugwinning van benzine uit damp, met inbegrip van eventuele buffertanksystemen van een terminal;
- "streefreferentiewaarde": het richtsnoer dat is vastgesteld voor de algemene beoordeling van de overeenstemming met de technische voorschriften in de bijlagen en dat niet bedoeld is als een grenswaarde waaraan de prestaties van afzonderlijke installaties, terminals en verdeelinstallaties voor benzine zullen worden afgemeten;
- "voorlopige dampopslag": de voorlopige dampopslag in een houder met vast dak op een terminal voor latere overbrenging naar en terugwinning op een andere terminal; de overbrenging van damp van de ene naar de andere opslaginstallatie op een terminal wordt niet beschouwd als voorlopige dampopslag zoals in dit besluit gedefinieerd;
-"fase II-benzinedampterugwinningssysteem" : apparatuur die bestemd is om benzinedamp die uit de brandstoftank van een motorvoertuig ontsnapt tijdens het tanken in een benzinestation, terug te winnen, en waarmee die benzinedamp naar een opslagtank bij het benzinestation wordt gevoerd of weer naar de benzinepomp om te worden verkocht;
- onafhankelijk opslagdepot : inrichting waar enkel opslagtanks gebruikt worden voor de tijdelijke opslag van gevaarlijke producten in opdracht van derden, die noch het product, noch de grondstof zijn van of voor een procesinstallatie van dezelfde exploitant;
- "benzinestation" : een installatie waar brandstoftanks van motorvoertuigen met benzine uit vaste opslagtanks worden gevuld;
- "bestaand benzinestation" : een benzinestation waarvoor de eerste omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend vóór 1 januari 2012;
- "nieuw benzinestation" : een benzinestation waarvoor de eerst omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend op of na 1 januari 2012;
- "uitgebreid gerenoveerd benzinestation" : een benzinestation waarvan de infrastructuur, namelijk de tanks en de leidingen, sterk wordt gewijzigd of vernieuwd;
- "benzinedampafvangrendement" : de hoeveelheid benzinedamp die door het fase II-benzinedampterugwinningssysteem is afgevangen, vergeleken met de hoeveelheid benzinedamp die in de atmosfeer zou zijn uitgestoten zonder een dergelijk systeem, uitgedrukt als percentage;
- "damp-benzineverhouding" : de verhouding tussen het volume bij atmosferische druk van benzinedamp die door een fase II-benzinedampterugwinningssysteem loopt en het volume van de geleverde benzine;
- "automatisch bewakingssysteem" : een bewakingssysteem dat storingen in het juiste functioneren van het fase II-benzinedampterugwinningssysteem en in het automatische bewakingssysteem zelf automatisch opspoort, dat storingen aan de benzinestationhouder meldt en dat de benzinetoevoer naar de defecte pomp automatisch stopt als de storing niet binnen de zeven kalenderdagen is verholpen;
- "debiet" : de totale jaarlijkse hoeveelheid benzine die uit mobiele tanks aan een benzinestation wordt geleverd;
DEFINITIES LICHTHINDER (Hoofdstukken 4.6. en 6.3.)
```

### flemish-vlarem-ii-1995 p-5a4a04e8aeeb96b4082e0b5e (context by lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

```text
ART. 5.6.2.2.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-dee5b1d0e8aca36fd2252012 (context by lk-b2cc912c-8cf7-4afd-bdc9-3a1344094f0c)

```text
ART. 4.1.6.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-0a8e787ee861544417c3f013 (cited by lk-b2cc912c-8cf7-4afd-bdc9-3a1344094f0c)

```text
§1. Met behoud van de toepassing van andere wettelijke bepalingen, milieuvoorwaarden uit dit besluit of voorwaarden met betrekking tot de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt het ontstaan van afvalstoffen voorkomen en wordt aandacht besteed aan een efficiënter en minder milieubelastend gebruik en verbruik van materialen via aangepaste productie- en consumptiepatronen. Waar toch afvalstoffen worden voortgebracht, wordt voor de verwerking van die afvalstoffen buiten het ophalen, sorteren en vervoeren, de voorkeur gegeven aan de verwerkingswijzen, hierna in afnemende graad van prioriteit vermeld:
1° de voorbereiding van afvalstoffen voor hergebruik;
2° recyclage van afvalstoffen en de inzet van materialen in gesloten materiaalkringlopen;
3° andere vormen van nuttige toepassing van afvalstoffen, zoals energieterugwinning en de inzet van materialen als energiebron;
4° de verwijdering van afvalstoffen, met storten als laatste optie.
```

### flemish-vlarem-ii-1995 p-6062f4fe35b8a4bbcd18f141 (cited by lk-b2cc912c-8cf7-4afd-bdc9-3a1344094f0c)

```text
§ 2. Om te kunnen voldoen aan de verwerkingshirarchie zoals beschreven in § 1 moeten afvalstromen die een verschillende verwerking dienen te ondergaan of kunnen ondergaan, gescheiden worden opgevangen of na ophaling mechanisch worden gescheiden.
```

### flemish-vlarem-ii-1995 p-8fd9bf1f5938e6455e0a5c59 (context by lk-b2cc912c-8cf7-4afd-bdc9-3a1344094f0c)

```text
ART. 4.1.6.3. (vanaf 2017-02-23)
Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden, moeten de definitief door de exploitant buiten bedrijf gestelde installaties of onderdelen ervan, binnen de 36 maanden na de buitengebruikstelling zo zijn aangepast dat schade aan het milieu of hinder uitgesloten zijn.
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (context by lk-b2cc912c-8cf7-4afd-bdc9-3a1344094f0c)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-b2cc912c-8cf7-4afd-bdc9-3a1344094f0c)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-b2cc912c-8cf7-4afd-bdc9-3a1344094f0c)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-e3c10cc98e4a645217a341a4 (context by lk-b2fcdcdb-7eb5-42bf-93bb-2d5a3279d78b, lk-bb590064-21a2-48c1-a13f-4500e422c68e)

```text
De plaats van de peilputten alsook de kenmerken ervan (diepte, aard van de bodem enzovoort) worden vermeld op een plan dat ter beschikking blijft in de inrichting. Het lekdetectietoestel met kwantitatieve registratie moet in principe het verschil tussen het toevallige morsen van het opgeslagen product (afnemende concentratie na een piek) en een lek in de houder (stijgende concentratie) kunnen aanduiden. Om de herkomst van een lek zo goed mogelijk te kunnen lokaliseren, moeten de peilputten oordeelkundig rond elke houder worden aangebracht.
5.2. Lekdetectie in het grondwater
Als de grondwaterstand ongeveer gelijk is aan of hoger is dan de bodem van de uitgraving, zullen eventuele lekken van het opgeslagen product opgespoord kunnen worden aan de oppervlakte van de grondwatertafel.
Het grondwaterlekdetectiesysteem bestaat uit een peilbuis en een lekdetectiesysteem. De diameter van de peilbuis varieert van 50 tot 100 millimeter en de diepte in de laagste grondwatertafel bedraagt enkele tientallen centimeters.
Het zeefgedeelte van de peilbuis reikt van de bodem tot enkele tientallen centimeters boven de grondwatertafel.
Eventuele lekken van het product dat in de houder aanwezig is, zullen zich op de grondwatertafel verzamelen en afdrijven naar de peilbuis. Een lek dat in de peilbuis aanwezig is, kan automatisch of manueel worden gedetecteerd. Alleen een automatische detectie voldoet.
Het ontwerp, de constructie en het plaatsen van een grondwaterlekdetectiesysteem kan herleid worden tot de volgende zes stappen:
1° het bodemonderzoek van de opslagplaats;
2° de keuze van het monitorsysteem;
3° het ontwerp van het monitornetwerk;
4° de bouw en het plaatsen van de peilbuis;
5° de werking en het onderhoud van het monitorsysteem;
6° de interpretatie van de monitorgegevens.
Bij het verloop van die stappen moet rekening worden gehouden met de volgende opmerkingen:
1° het grondwaterlekdetectiesysteem is aangewezen als de grondwatertafel minstens de uitgraving evenaart. De peilbuis wordt geplaatst in de aanvulzone van de uitgraving. Het systeem is minder geschikt bij een te diepe grondwatertafel wegens het risico op een te grote lekverspreiding en een te lange detectietijd. Een te hoge stand van de grondwatertafel kan anderzijds het indringen in de peilbuis verhinderen. Het indringen van verontreinigingen in de peilbuis kan verhinderd worden door het afsluiten met een schroefdeksel. De hydraulische geleidbaarheid van het opvulmateriaal tussen de houder en de peilbuis moet groter zijn dan 0,01 centimeter/seconde (EPA) zodat een eventueel lek zo snel mogelijk de peilbuis bereikt. Peilbuizen worden bij voorkeur aangebracht in de richting van de grondwaterstroming. Als de stromingsrichting niet bekend is, worden peilbuizen aangebracht aan de vier zijden van de opslaghouder;
2° keuze van de sensor: de sensor wordt aangepast aan het opgeslagen product. De volgende principes (EPA) kunnen toegepast worden in het meetsysteem:
a) meetsystemen die steunen op het verschil in dichtheid tussen het grondwater en de lekvloeistof;
b) meetsystemen met een element waarvan de eigenschappen (bijvoorbeeld weerstand) veranderen door het lek;
c) systemen die het verschil meten in thermische geleidbaarheid;
3° omvang van het netwerk: het aantal peilputten wordt bepaald op basis van de hydrogeologische gegevens van de opslagplaats en van het aantal houders. Er moet rekening worden gehouden met vreemde bronnen en met bestaande ingegraven leidingen die een gemakkelijke weg kunnen vormen voor lekken;
```

### flemish-vlarem-ii-1995 p-54ff44ac08f26944db24fb6e (cited by lk-b2fcdcdb-7eb5-42bf-93bb-2d5a3279d78b, lk-bb590064-21a2-48c1-a13f-4500e422c68e)

```text
4° constructie en plaatsing: de meest geschikte materialen voor een peilbuis zijn roestvast staal of PVC (EPA). De binnendiameter varieert tussen 50 en 100 millimeter.
De afmetingen van de filteropeningen moeten gekozen worden op basis van het opvulmateriaal (0,2 - 3,0 millimeter). De lengte van de filter wordt bepaald op basis van de hoogste en de laagste stand van de grondwatertafel. De filterbuis wordt omringd door aangepast proper poreus materiaal;
5° boven de filter wordt een dichte ringvormige stop aangebracht tussen de wand van de boorholte en de peilbuis. Voor die stop komen bentoniet of cement in aanmerking. De ruimte boven de ringvormige stop wordt verder tot aan de grondoppervlakte aangevuld met bentoniet. Bovenaan kan nog een beschermd deksel uit staal of pvc aangebracht worden om mechanische beschadiging te voorkomen;
6° werking en onderhoud: een regelmatig onderhoud van het monitorsysteem is noodzakelijk om vals alarm of gebrekkige werking te voorkomen. De ijking moet verricht worden door de constructeur in aanwezigheid van de erkende milieudeskundige;
7° interpretatie van de meetresultaten: vals alarm kan veroorzaakt worden door defecten in het netwerk, door verontreiniging die afkomstig is van het morsen bij overslag, door vroegere lekken of door lekken die afkomstig zijn van andere opslagplaatsen.
6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op lekdetectiesystemen die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen lekdetectiesystemen die vóór 1 januari 2025 gebouwd zijn, met uitzondering van de bepalingen rond het akoestische of visuele signaal, aan de bepalingen van bijlage 5.17.3, zoals van toepassing vóór 1 januari 2025.
Lekdetectiesystemen die gebouwd zijn vóór 1 januari 2025, die alleen een akoestisch of alleen een visueel signaal geven, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch en een visueel signaal, conform deze bijlage.
In afwijking van het vorige lid mogen lekdetectiesystemen bij particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die alleen een akoestisch of alleen een visueel signaal geven verder ingezet worden tot en met 31 december 2035. Uiterlijk 1 januari 2036 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch én een visueel signaal, conform deze bijlage.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
BIJLAGE 5.17.7. (vanaf 2025-01-01)
Bijlage 5.17.7. Bouw en controle van een systeem om overvulling te voorkomen; KWS-afscheiders en andere opvangsystemen
1. Algemeen
Veel verontreinigingen door gevaarlijke vloeistoffen of brandbare vloeistoffen worden veroorzaakt door morsen bij het vullen van houders. Om dat te voorkomen, bevat de reglementering algemene voorzorgsmaatregelen, zoals de verplichting dat de vuloperatie moet gebeuren onder het toezicht van de exploitant of zijn aangestelde.
Bij het vullen van houders kan verontreiniging ontstaan ten gevolge van onder andere:
1° een foutieve of onzorgvuldige aansluiting van de bevoorradende leiding, met morsen van gevaarlijke vloeistoffen of brandbare vloeistoffen als gevolg;
2° de overvulling van de houder;
3° het lekken van pompen of aansluitingen;
4° het falen van pompen of leidingen.
```

### flemish-vlarem-ii-1995 p-4f8b3198ac9d0c083b26ed41 (context by lk-b2fcdcdb-7eb5-42bf-93bb-2d5a3279d78b, lk-bb590064-21a2-48c1-a13f-4500e422c68e)

```text
Door een geschikt systeem tegen overvulling aan te brengen op een houder, zal de vuloperatie tijdig gestopt kunnen worden, zodat het overvullen uitgesloten wordt. Er wordt benadrukt dat het systeem tegen overvulling een noodsysteem is dat menselijke fouten beperkt. Het systeem tegen overvulling mag geen systeem zijn om maximale vulling van de houder te verkrijgen. Bijgevolg zal bij een correcte vuloperatie het systeem tegen overvulling niet geactiveerd worden.
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen, erkend in de toepasselijke (deel)domeinen.
De bouw en de controle op de bouw van alle systemen tegen overvulling voor de opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
Voor de codes van goede praktijk die van toepassing zijn, moet voor deze bijlage gebruikgemaakt worden van bijlage 5.17.2 en de volgorde die daarin vermeld wordt.
Het verkrijgen van een prototypekeuring ontslaat niet van andere wettelijke verplichtingen.
De bovenvermelde systemen moeten zodanig ontworpen en afgestemd worden dat een controle van de goede werking van de installatie mogelijk is vóór het starten van de vuloperatie.
Gezien het brand- en ontploffingsgevaar moet het systeem tegen overvulling voldoen aan de bepalingen van het Algemeen Reglement op de Elektrische Installaties (AREI).
De maximale vullingsgraad (dat is de nuttige inhoud) van de houder wordt bepaald door de constructiecode die van toepassing is of die opgegeven is in de verklaring van conformiteit van de in serie gebouwde houder of in het verslag van de deskundige van het onderzoek van de afzonderlijk gebouwde houder.
Om overvulling te voorkomen, voorziet de reglementering in de plaatsing van een systeem tegen overvulling dat ingesteld moet worden op maximaal 95% van het nominale waterinhoudsvermogen als het gaat om een waarschuwingssysteem dat een akoestisch signaal geeft, of op maximaal 98% van het nominale waterinhoudsvermogen als het gaat om een beveiligingssysteem dat automatisch de vloeistoftoevoer zal afsluiten, als de houder de maximale vullingsgraad bereikt heeft.
Het nominale waterinhoudsvermogen van een houder is de berekende theoretische totale inhoud. Als het gaat om een houder met een conisch of bol dak, mag de inhoud van het dak niet meegerekend worden voor de bepaling van het nominale waterinhoudsvermogen tegenover dewelke de nuttige inhoud berekend moet worden.
Daarnaast moet rekening gehouden worden met het feit dat de nuttige inhoud of het nominale waterinhoudsvermogen om constructieredenen of normvereisten gelimiteerd kan zijn, onder andere om de volgende redenen:
1° de hoogte van de lekdetectieruimte bij dubbelwandige houders: in sommige gevallen is de hoogte van de buitenwand lager dan de hoogte van de binnenwand en is de houder dus niet volledig dubbelwandig;
2° de houder is voorzien van een overloop;
3° de norm laat maar een maximale vullingsgraad van 95% toe;
4° de sterkteberekening laat maar een lagere vulling toe.
Er moet ook rekening gehouden worden met de maximaal vergunde hoeveelheden en het nominale waterinhoudsvermogen, zoals opgenomen en toegestaan in de omgevingsvergunning.
Voor het vullen mag beginnen, moet de maximaal toegelaten toe te voegen hoeveelheid vloeistof van een houder voorafgaandelijk bepaald worden aan de hand van een geschikt niveaumetingssysteem en de eventueel bijbehorende peiltabel. Bijgevolg moet het vloeistofniveau in de houder beschikbaar zijn ter hoogte van de vulzone.
Een systeem tegen overvulling en een peilmeting zijn twee aparte, van elkaar onafhankelijke systemen.
De goede werking van het systeem tegen overvulling wordt jaarlijks getest door de exploitant of zijn aangestelde.
De controle van de goede werking van het systeem tegen overvulling maakt deel uit van het periodieke onderzoek door de erkende milieudeskundige, de bevoegde deskundige of de erkende technicus.
```

### flemish-vlarem-ii-1995 p-9f032c885f5f4c0eaf3a4c3f (context by lk-b2fcdcdb-7eb5-42bf-93bb-2d5a3279d78b, lk-bb590064-21a2-48c1-a13f-4500e422c68e)

```text
originele einddatum prototypekeuring:
5. Wijzigingen/verlengingen/uitbreidingen van het geldigheidsgebied:
datum verlenging: van … tot …
geldigheidsgebied verlenging:
datum uitbreiding: van … tot …
geldigheidsgebied uitbreiding:
datum wijziging: van … tot …
geldigheidsgebied wijziging:
6. Met deze verklaring van conformiteit wordt bevestigd dat het systeem tegen overvulling, gebouwd en onderzocht in de werkplaats in … (adres), conform is met de volgende bepalingen van titel II van het VLAREM*:
- hoofdstuk 5.6;
- hoofdstuk 5.17;
- hoofdstuk 6.5;
- bijlage 5.17.7.
( *Schrap wat niet van toepassing is.)
De constructeur (met titel ondergetekende) De deskundige (handtekening)
Bijlagen: gebruikshandleiding met inbouw-, gebruiks- en onderhoudsaanwijzingen.
2.6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op systemen om overvulling te voorkomen, die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen systemen om overvulling te voorkomen die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.7, zoals van toepassing vóór 1 januari 2025.
Houders die gebouwd zijn vóór 1 januari 2025, met alleen een alarmfluit als systeem tegen overvulling, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 is de alarmfluit vervangen door een systeem tegen overvulling conform deze bijlage.
```

### flemish-vlarem-ii-1995 p-9ed01e47fe7b27bb9dc23111 (cited by lk-b2fcdcdb-7eb5-42bf-93bb-2d5a3279d78b, lk-bb590064-21a2-48c1-a13f-4500e422c68e)

```text
In afwijking van het vorige lid mogen particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die gebouwd zijn vóór 1 januari 2025 verder gebruikmaken van louter een alarmfluit tot en met 31 december 2035.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
3. KWS-afscheiders en andere opvangsystemen
3.1. Algemeen
Omdat zelfs met al die voorzorgsmaatregelen lekincidenten niet uit te sluiten zijn, voorziet de reglementering in specifieke maatregelen om eventuele lekken zo goed mogelijk op te vangen en te verzamelen. Het meest geschikte middel daarvoor is al de verlaadoperaties (vullen van de houders, vullen van de tankwagens en bevoorrading bij de verdeelpompen) alleen te laten plaatsvinden op een vloeistofdichte standplaats. De vloeistofdichtheid kan verkregen worden door een kunststoffolie, een kleilaag of een evenwaardige afdichting onder de rijvloer aan te brengen. Een evenwaardige afdichting kan ook verwezenlijkt worden door de voegen tussen de tegels van de rijvloer vloeistofdicht te maken of door gebruik te maken van vloeistofdichte beton, vloeistofdichte asfalt of vloeistofdichte resistente coating. In beide gevallen moet in de nodige hellingen of greppels worden voorzien, zodat alle gemorste vloeistoffen afvloeien naar een opvangsysteem.
De opgevangen vloeistoffen worden verwijderd overeenkomstig de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen.
Hemelwater dat op de vloeistofdichte vloeren terechtkomt, wordt via een koolwaterstofafscheider of een ander geschikt opvangsysteem geleid en gecontroleerd afgevoerd. Tijdens de verlading worden rechtstreekse verbindingen met de openbare riolering voor afvoer van hemelwater of met oppervlaktewater afgesloten. Een koolwaterstofafscheider kan daarbij ook beschouwd worden als een ‘opvangsysteem’, met doorgaans voldoende capaciteit bij zones met beperkt risico. Bij grotere risico’s (bijvoorbeeld vullen van de tankwagen) is een uitgebreider opvangsysteem aangewezen, zoals een calamiteitenopvang. Een koolwaterstofafscheider is ook niet geschikt in combinatie met schuimblussing. Daarvoor is een calamiteitenopvang aangewezen.
Een calamiteitenopvang kan de volledige tankinhoud van de tankwagen of -wagon (tijdelijk) opvangen, hetzij in een afgelegen opvangvoorziening die zich niet in de vul- en loszone bevindt, hetzij door de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening.
De afgelegen opvangvoorziening is zo gedimensioneerd dat er geen overloop van vloeistof mogelijk is bij eventuele aankomst in de voorziening. De aanleg en de helling van de grond rondom de tankwagen of -wagon is zo dat lekkages van gevaarlijke of brandbare vloeistoffen alleen in de richting van de afgelegen opvangvoorziening geleid worden. Het traject van de accidentele stroom tussen de tankwagen of -wagon en de afgelegen opvangvoorziening kruist niet met een zone met open vuur en onderbreekt de toegangswegen tot de tanks niet.
Een andere manier om vloeistoffen op te vangen bij calamiteiten zoals een fatale tankbreuk is de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening. Dat kan door rond de los- of laadplaats in de nodige hellingen te voorzien of door een put aan te brengen onder de verlaadplaats van de tankwagen. Dat systeem bespaart plaats en kan om die reden interessanter zijn dan de afgelegen opvangvoorziening. Daarbij moet er wel bijzondere aandacht zijn voor het brandrisico en het risico op ongewenste chemische reacties.
In beide gevallen van calamiteitenopvang moeten het ruimtebeslag en de kostprijs afgewogen worden tegen het risico dat de volledige inhoud van de tankwagen vrijkomt. Het risico kan worden beperkt door onder andere preventieve maatregelen. In bepaalde gevallen waarbij zeer frequent grote hoeveelheden verladen worden (bijvoorbeeld installaties voor het vullen van tankwagens of - wagons bij op- en overslagbedrijven), en afhankelijk van de gevaareigenschappen van het product, kan het nodig zijn in een calamiteitenopvang voor de volledige inhoud van de tankwagen of -wagon te voorzien.
Bij overdekte vul- en loszones, waar geen hemelwater op de vloeistofdichte pistes kan komen, kan de capaciteit van het opvangsysteem beperkt worden.
3.2. KWS-afscheiders
Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders.
Een KWS-afscheider is vereist om te beletten dat met koolwaterstoffen verontreinigd hemelwater afgevoerd wordt. Bij lozing op oppervlaktewater is de koolwaterstofafscheider bovendien uitgerust met een coalescentiefilter of een gelijkwaardig systeem.
De KWS-afscheider voldoet aan de geldende Europese normen, onder andere qua nominale afmeting en inspecties. Alleen KWS-afscheiders die voorzien zijn van CE- markering, zijn toegelaten.
3.2.1 Nominale afmeting van een KWS-afscheider
Om de goede werking van de KWS-afscheider te kunnen garanderen, wordt die aangepast aan de situatie waarin de KWS-afscheider gebruikt wordt. Als die te klein wordt gebouwd, zal er een risico op vervuiling van oppervlaktewateren of de riolering bestaan. Om die reden wordt rekening gehouden met een aantal parameters bij de berekening van de noodzakelijke nominale afmeting, zoals de hoeveelheid regen, het debiet van het effluent, de densiteit van de koolwaterstoffen en de aanwezigheid van substanties die de afscheiding kunnen vertragen (bijvoorbeeld detergent van een carwash).
Een correcte berekening van de nominale afmeting en de klasse van de KWS- afscheider is vóór de installatie ervan beschikbaar.
3.2.2. Installatie van een KWS-afscheider
```

### flemish-vlarem-ii-1995 p-4be669dc62386a80440ae33e (cited by lk-b2fcdcdb-7eb5-42bf-93bb-2d5a3279d78b, lk-bb590064-21a2-48c1-a13f-4500e422c68e)

```text
Naast een correcte nominale afmeting is ook een correcte installatie van het grootste belang. De installatievoorschriften van de producent worden gerespecteerd.
Bij de installatie wordt ook rekening gehouden met het volgende:
1° het ondergrondse leidingwerk waardoor water loopt dat potentieel vervuild is met gevaarlijke vloeistoffen, voldoet aan de eisen van dit besluit;
2° aangezien KWS-afscheiders veelal enkelwandig zijn, worden ze conform de geldende normering binnen de daarin vastgelegde termijnen inwendig onderzocht op lekdichtheid en goede werking van de onderdelen. De installatie is zo geconstrueerd dat die onderzoeken uitgevoerd kunnen worden;
3° er wordt in een afname-/controlepunt voorzien waar op elk moment een monster van het effluent genomen kan worden;
4° KWS-afscheiders zijn uitgerust met een alarmsysteem.
3.2.3. Inspectie van een KWS-afscheider
De inspectie van de KWS-afscheider gebeurt overeenkomstig artikel 4.2.3.bis.4. en volgens de termijnen voor periodieke controles van dit besluit.
De enkelwandige KWS-afscheiders ondergaan minstens om de zes jaar tijdens het beperkte onderzoek een inwendig onderzoek door een deskundige om hun algemene toestand en lekdichtheid te controleren conform een code van goede praktijk. Dubbelwandige KWS-afscheiders die voorzien zijn van een sonore lekdetectie, een automatische afsluiter en een alarmsysteem, zijn vrijgesteld van dat inwendige onderzoek.
De exploitant registreert alle onderhoud en tussentijdse controles op de goede werking van de onderdelen (coalescentiefilter, afsluiter en dergelijke). Er wordt een logboek aangelegd waarin de reinigingsdata van de KWS-afscheider worden opgenomen, alsook de resultaten van de effluentmetingen ter hoogte van het afnamepunt.
De resultaten van die controles worden opgenomen in de verslagen van periodieke keuring.
De exploitant houdt de berekening van de nominale afmeting en de CE- prestatieverklaring ter beschikking van de deskundige die de indienststellingskeuring van de installatie uitvoert.
3.3. Andere opvangsystemen
KWS-afscheiders kunnen niet gebruikt worden voor hemelwater dat met andere stoffen dan koolwaterstoffen verontreinigd is, noch voor goed in water oplosbare koolwaterstoffen of voor koolwaterstoffen waarvan de dichtheid die van water benadert. In die gevallen wordt in alternatieven voor opvang voorzien.
Tijdens de verlaadoperatie is er geen rechtstreekse verbinding met de openbare riolering voor de afvoer van hemelwater of met oppervlaktewateren. De vloeistofdichte piste is voorzien van greppels, hellingen of opstaande randen voor opvang of afvoer van lekvloeistoffen. Alternatieven voor opvang op de piste zelf kunnen zijn: een piste die verbonden is met een calamiteitenopvang of de interne waterzuivering. Als de piste rechtstreeks in verbinding staat met de openbare riolering voor afvoer van hemelwater of met oppervlaktewateren, wordt die verbinding afgesloten vooraleer wordt gestart met de vuloperatie, zodat lekvloeistoffen niet in de riolering kunnen terechtkomen. Via een sluitkraan wordt de afvoer naar de riolering afgesloten ofwel automatisch, ofwel manueel met de nodige instructies om te verzekeren dat de lekvloeistoffen opgevangen worden.
Na het voltooien van de vuloperatie mag de afsluitkraan niet automatisch opnieuw geopend worden, maar alleen manueel, na controle op de aanwezigheid van vervuiling.
3.4 Overgangsbepaling
Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage.
```

### flemish-vlarem-ii-1995 p-e4620d838f664fc18710ea44 (context by lk-b2fcdcdb-7eb5-42bf-93bb-2d5a3279d78b, lk-bb590064-21a2-48c1-a13f-4500e422c68e)

```text
ART 5.2.2.5bis.4. (vanaf 2025-06-02)
Afgedankte batterijen worden opgeslagen en verwerkt conform artikel 70, lid 1 tot en met lid 3, artikel 71, lid 1 tot en met lid 3, en bijlage XII van verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG.
Voor de opslag en verwerking van afgedankte lithiumbatterijen neemt de exploitant gepaste voorzorgs- en veiligheidsmaatregelen om de afgedankte batterijen te beschermen tegen blootstelling aan overmatige hitte, water, breken of andere fysieke schade, en om de risico’s op verhitting en brand te beheersen. De voorzorgs- en veiligheidsmaatregelen voldoen aan al de volgende voorwaarden:
1° ze zijn afgestemd op de activiteit;
2° ze zijn opgesteld in overleg met de hulpverleningszone of een onafhankelijke expert;
3° ze zijn minstens in overeenstemming met de voorschriften voor opslag en verwerking, vermeld in bijlage XII, deel A, van de voormelde verordening.
De voorzorgs- en veiligheidsmaatregelen, vermeld in het tweede lid, en de contactgegevens van de hulpverleningszone of de onafhankelijke expert, vermeld in het tweede lid, 2°, worden als document gevoegd bij het werkplan, vermeld in artikel 5.2.1.3 van dit besluit. Het document ligt ter inzage van de toezichthouder, en wordt geactualiseerd in geval van wijzigingen.
```

### flemish-vlarem-ii-1995 p-2eb6e8be7c288e9ca191e1a6 (context by lk-b33a6ce8-8203-4bbe-9e4e-d2cb26208b6b)

```text
ART. 4.5.6.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-5f9bfe9eec306534bdf863cb (cited by lk-b33a6ce8-8203-4bbe-9e4e-d2cb26208b6b)

```text
§ 1. De vergunningverlenende overheid kan strengere grenswaarden en meetomstandigheden opleggen voor het specifieke geluid voortgebracht door inrichtingen van klasse 1 of 2 gelegen in de nabijheid van stiltebehoevende instellingen of zones.
Voor de toepassing van deze bepalingen wordt verstaan onder:
1° "stiltebehoevende instellingen": gebouwen waar omwille van de functie en het gebruik ervan het geluid in de omgeving steeds moet beperkt worden; dit zijn inzonderheid bejaardentehuizen, ziekenhuizen, scholen en gelijkaardige;
2° "stiltebehoevende zones": zones waar omwille van de functie ervan het geluid in de omgeving al of niet tijdelijk moet beperkt worden; deze zones omvatten inzonderheid de woongebieden en de natuurgebieden met een wetenschappelijke waarde, volgens het gewestplan of een ruimtelijk uitvoeringsplan, alsook de erkende natuur- en bosreservaten.
```

### flemish-vlarem-ii-1995 p-76cd56a3df5036d4cf483ffb (context by lk-b33a6ce8-8203-4bbe-9e4e-d2cb26208b6b)

```text
§ 2. De grenswaarden, bedoeld in § 1, kunnen ofwel buitenshuis ofwel, in geval van inrichtingen die een gemene muur en/of vloer hebben met bewoonde vertrekken binnenshuis worden opgelegd en dit zowel voor overdag, 's avonds als 's nachts.
```

### flemish-vlarem-ii-1995 p-375bf48a47d8423da93e5437 (context by lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d)

```text
ART 5.32.8.2.1.2. (vanaf 2019-10-01)
Het bad
```

### flemish-vlarem-ii-1995 p-1ca963a84c7bc9fb9dbc9d02 (cited by lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d)

```text
§ 1. De wanden zijn vanaf 1,35 meter diep voorzien van een grijprand of touw. Bij overdekte zwembaden en therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt dit artikel vanaf 1 oktober 2022.
```

### flemish-vlarem-ii-1995 p-3bb42b0e213471dd661c5486 (context by lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d)

```text
§ 2. De bodem van het bad is in zijn ondiepe gedeelte ten minste tot op een diepte van 1,35 meter slipwerend.
```

### flemish-vlarem-ii-1995 p-7c7852cc8c59ebee2e49227c (cited by lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d)

```text
§ 3. De diepte van het bad voldoet aan de volgende voorwaarden:
1° de diepte van het water wordt op regelmatige afstanden aangeduid. Elke plotse verandering van diepte wordt op een opvallende wijze zichtbaar gemaakt. Bij therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt deze bepaling vanaf 1 oktober 2022;
2° de diepte in het therapiebad is maximaal 1,5 meter.
```

### flemish-vlarem-ii-1995 p-a0ab3a78ce993e442259a040 (cited by lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d)

```text
§ 4. De aan- en afvoer van het water zijn zodanig uitgevoerd dat in het bad geen dode hoeken met stagnerend water aanwezig zijn.
Het badwater wordt voor ten minste 30% gerecycleerd via de bovenafvoer.
Het diepste punt van de badbodem is voorzien van een afvoer om het bad volledig te ledigen. In baden van inrichtingen die voor 1 juli 2014 vergund of geakteerd zijn, mag het restwater ook verwijderd worden met een pomp of een alternatief systeem.
```

### flemish-vlarem-ii-1995 p-7abf0e23b10167dd5dc7bc9d (context by lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d)

```text
ART 5.32.8.2.1.3. (vanaf 2019-10-01)
Kaden en vloeren
```

### flemish-vlarem-ii-1995 p-b1247c6feb969ab80e2f4e4b (context by lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d)

```text
§3. Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, van toepassing op de inrichtingen, vermeld in paragraaf 1.
De exploitant treft de nodige maatregelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken en vermeldt die in een register of, in voorkomend geval, in een project-MER. Ook de controle en de wijze van de controle op de maatregelen worden in het register, in voorkomend geval in het project-MER, vermeld. Naargelang van de omstandigheden en de technologisch verantwoorde mogelijkheden volgens de huidige stand van de techniek wordt daarbij gebruikgemaakt van de oordeelkundige schikking van de geluidsbronnen, geluidsarme installaties, geluidsisolatie of -absorptie of -afscherming.
In afwijking van het eerste lid, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, niet van toepassing op de inrichtingen bedoeld in punt 1° van subrubriek 32.9 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-324cd789d45b6f698ef64d1a (cited by lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d)

```text
ART. 5.32.8.1.1. (vanaf 2024-03-09)
Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld. De voormelde inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld, moeten wel voldoen aan de bepalingen van deze afdeling die betrekking hebben op het waterbehandelingssysteem alsook op de kwaliteitsvereisten van het water en de opslag van chemicaliën.
Specifiek voor open zwemgelegenheden en zones voor waterrecreatie zijn, wat deze subafdeling betreft, alleen artikel 5.32.8.1.1 en artikel 5.32.8.1.10, §1 en §4, van toepassing.
Specifiek voor vrije zwemzones is, wat deze subafdeling betreft, alleen dit artikel van toepassing.
```

### flemish-vlarem-ii-1995 p-a524a4fb5ada49b4727ecf03 (context by lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d)

```text
ART 5.32.8.4.1.5. (vanaf 2024-03-09)
Als er stortbaden aanwezig zijn, zijn die voorzien van water met aangepaste temperatuur, dat afkomstig is van een warmwaterinstallatie met water van ten minste 60°C. Het mengventiel is in de onmiddellijke nabijheid van het stortbad geplaatst.
```

### flemish-vlarem-ii-1995 p-8c947bf759a4d40ece351b1a (context by lk-bd46f66e-0b59-477d-a37f-9db270fe2f26)

```text
ART. 6.5.4.1. (vanaf 2025-01-01)
Opslaginstallaties worden geplaatst onder toezicht van een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Na de plaatsing maar vóór de ingebruikname stelt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een attest op waaruit ondubbelzinnig moet blijken dat de opslaginstallatie voldoet aan de bepalingen van dit hoofdstuk. Dit attest vermeldt de naam en het erkenningsnummer van de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-57f9242f2f2c88889da5e59f (cited by lk-bd46f66e-0b59-477d-a37f-9db270fe2f26)

```text
ART 6.5.4.1/1. (vanaf 2025-01-01)
De houder wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde houders kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit, rekening houdend met de bepalingen, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-6afd0505d69ba0ef67324c24 (cited by lk-bd46f66e-0b59-477d-a37f-9db270fe2f26)

```text
ART. 6.5.4.2. (vanaf 2025-01-01)
Voor de bouw van een opslaginstallatie mag enkel gebruik gemaakt zijn van producten en onderdelen waarvan ofwel de overeenkomst met de toepasselijke code van goede praktijk gecertificeerd is door een erkende certificeringsinstelling ofwel na een beproeving overeenkomstig de toepasselijke code van goede praktijk. Voor wat betreft de prefabconstructie bestaande uit een prefab betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, bestaat het attest op zijn minst uit een verklaring van de fabrikant welke hij gemachtigd is af te leveren na keuring van een prototype.
```

### flemish-vlarem-ii-1995 p-a415c60624b0f3d74a573ed0 (context by lk-bd46f66e-0b59-477d-a37f-9db270fe2f26)

```text
ART. 6.5.4.4. (vanaf 2025-01-01)
Bij de oplevering van de opslaginstallatie bezorgt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen aan de eigenaar het attest van de installatie samen met de attesten of de beproevingsverslagen van de onderdelen ervan. De eigenaar van de opslaginstallatie draagt er zorg voor dat de exploitant(en) in het bezit is (zijn) van een kopie van het attest van de installatie.
```

### flemish-vlarem-ii-1995 p-a430c144d87dbdee2cd50dd1 (context by lk-bd46f66e-0b59-477d-a37f-9db270fe2f26)

```text
ART. 6.5.5.5. (vanaf 2025-01-01)
Met behoud van de toepassing van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen worden de houders van een opslaginstallatie die de eigenaar definitief buiten gebruik stelt, binnen 36 maanden na de buitengebruikstelling, geledigd en gereinigd.
Als de bovengrondse houder ook wordt verwijderd, stelt de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vanaf 1 oktober 2019 een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling is uitgevoerd volgens de regels van het vak. Dat attest vermeldt bovendien de naam en het erkenningsnummer van de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
Rechtstreeks in de grond ingegraven houders worden verwijderd. Als het onmogelijk is om de houder te verwijderen, wordt in overleg met een erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de houder gevuld met zand, schuim of een ander inert materiaal. Alle nodige maatregelen worden genomen om milieuverontreiniging te voorkomen.
Naar aanleiding van de buitengebruikstelling van de rechtstreeks in de grond ingegraven houder stelt de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vanaf 1 maart 2009 een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling is uitgevoerd volgens de regels van het vak. Als de houder wordt opgevuld, motiveert de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen op het attest waarom de houder niet kan worden verwijderd. Het attest vermeldt bovendien de naam en het erkenningsnummer van de erkende technicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-bf6830a23512227aff866b4e (cited by lk-bd46f66e-0b59-477d-a37f-9db270fe2f26)

```text
ART. 6.5.6.1. (vanaf 2025-01-01)
Onder gecertificeerde onderdelen van een installatie wordt verstaan de onderdelen waarvoor in uitvoering van ofwel de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling, ofwel een andere door de Vlaamse Regering goedgekeurde certificeringprocedure een attest van overeenkomst met de code van goede praktijk of technische specificatie werd afgeleverd.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (context by lk-bd46f66e-0b59-477d-a37f-9db270fe2f26)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-2d5ecdb1b1193f4e9643fb90 (context by lk-bd62db85-b202-47f2-be85-d3ba2b67c161)

```text
§ 3. De lozing van huishoudelijk afvalwater in de gewone oppervlaktewateren of in een kunstmatige afvoerweg voor hemelwater is verboden, wanneer de openbare weg van openbare riolering is voorzien, tenzij dat uitdrukkelijk anders is vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit en op voorwaarde dat de lozingsvoorwaarden voor lozingen in het individueel te optimaliseren buitengebied, vermeld in subafdeling 4.2.8.1, worden nageleefd.
```

### flemish-vlarem-ii-1995 p-1a4c4b4a236960aa177e98a8 (cited by lk-bd62db85-b202-47f2-be85-d3ba2b67c161)

```text
§ 4. Een volledige scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, is verplicht op het ogenblik dat een gescheiden riolering wordt aangelegd of heraangelegd, tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in het uitvoeringsplan.
Voor bestaande gebouwen is de scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, enkel verplicht indien daarvoor geen leidingen onder of door het gebouw moeten worden aangelegd.
Onder bestaande gebouwen wordt verstaan: de gebouwen die gebouwd zijn voor de inwerkingtreding van de gewestelijke verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozen van afvalwater en hemelwater van 1 oktober 2004, zijnde 1 februari 2005, of de gebouwen die niet het voorwerp van die verordening uitmaken.
```

### flemish-vlarem-ii-1995 p-bac9655d73b7a06f5f25f927 (cited by lk-bd62db85-b202-47f2-be85-d3ba2b67c161)

```text
§ 5. Onverminderd andere wettelijke bepalingen, bijzondere milieuvoorwaarden in de omgevingsvergunning uit dit reglement of milieuvergunningsvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :
1° opvang voor hergebruik;
2° infiltratie op eigen terrein;
3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;
4° lozing in de regenwaterafvoerleiding (RWA) in de straat.
Slechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering.
```

### flemish-vlarem-ii-1995 p-9f7cbb6acb8603031a222b6b (context by lk-bd62db85-b202-47f2-be85-d3ba2b67c161)

```text
§ 6. Voor de lozingen van afvalwater die niet zijn opgenomen in een van de op de zoneringsplannen aangeduide zuiveringszones, gelden - tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit - de lozingsvoorwaarden die in deel 4 en 5 van dit besluit zijn vastgesteld voor lozingen gelegen in het individueel te optimaliseren buitengebied.
```

### flemish-vlarem-ii-1995 p-2adbd23d3881a754c05b052d (context by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
1° meer dan 10 ton in een lokaal | 2 | T
2° meer dan 100 ton in openlucht | 2 | T
Art. Rubriek 46 tot 56.2. (vanaf 2026-11-03 tot 2027-09-25)
46. | Wasserijen Met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | O
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | O
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
47. | ...
...
48. | Zeehavengebieden en havens
48.1. | Doorvoeropslagplaatsen in zeehavengebieden, met uitsluiting van de doorvoeropslagplaatsen op de voorkaaien die uitsluitend worden benut voor kortstondige opslag in afwachting van de verscheping of van de uiteindelijke bestemming na lossing:
48.1.1. | IMDG (International Maritime Dangerous Goods Code)-goederen
1° | opslagplaatsen voor IMDG-goederen, waarbij gevaarlijke producten:
a) | in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | 2 | | | | A
b) | in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | 1 | | A | M2 | A
2° | overige opslagplaatsen voor IMDG-goederen | 2 | | | | A
48.1.2. | opslagplaatsen voor andere goederen dan IMDG-goederen | 3
```

### flemish-vlarem-ii-1995 p-0c16efa622a21cc35d4efaa5 (cited by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
48.2. | ...
48.3. | ...
49. | Verzorgingsinstellingen
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | 2 | G
49.3. | […] | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
1° | inrichtingen voor activiteiten van risiconiveau 1 | 3
2° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
3° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
4° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
51.2. | Pathogene organismen
andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
```

### flemish-vlarem-ii-1995 p-e81a5ebb6b77c37ef6410193 (context by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
1° | indirecte lozing van huishoudelijk afvalwater in grondwater | 2 | W
2° | indirecte lozing van bedrijfsafvalwater in grondwater | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
1° | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | 3
2° | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
a) | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
| 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
| 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
b) | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
```

