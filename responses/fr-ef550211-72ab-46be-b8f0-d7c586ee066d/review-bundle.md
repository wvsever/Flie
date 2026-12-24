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
  "seconds": 11.3,
  "detail": "run by the remote factory executor at 937631fb930fad1edfe3cc6628e459856a8b67a7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.9,
  "detail": "run by the remote factory executor at 937631fb930fad1edfe3cc6628e459856a8b67a7"
 }
]
```

## lk-29780153-35e6-43d7-878a-aa8164d64394

- inputSha256: `21bf59d4193e8827a35c000182e602114f7e4e3add0224746ae5bf47a001eba9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-91bc893f83584fa577bba9d1 (cited), flemish-vlarem-ii-1995/p-64ef32f62e7ec7914f0fd324 (cited), flemish-vlarem-ii-1995/p-f50a3374425bce14aea75a4d (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-70b52d584cba3c1f34e5f66e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-29780153-35e6-43d7-878a-aa8164d64394","kind":"prohibition","title":"VLAREM II art. 5.16.4.4.7 § 1 (LPG refuelling stations, version from 1 October 2019): it is prohibited to fill the LPG tank of a motor vehicle registered in Belgium whose LPG installation is not fitted in accordance with the royal decree of 9 May 2001 on the use of LPG for propelling motor vehicles; the operator or the operator's appointee may ask for the vehicle's certificate under art. 10 of that decree; at self-service stations the prohibition is displayed clearly visible at the dispenser","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-64ef32f62e7ec7914f0fd324","versionStart":"2019-10-01","quote":"Het is verboden de LPG-tank te vullen van een motorvoertuig ingeschreven in België, zo de montage van de LPG-installatie van dit motorvoertuig niet voldoet aan de voorschriften van het koninklijk besluit van 9 mei 2001 betreffende het gebruik van vloeibaar gemaakte petroleumgassen (LPG) voor de aandrijving van motorvoertuigen. Voor de naleving van deze bepalingen, kan de exploitant of zijn aangestelde vragen hem het bij het motorvoertuig horende getuigschrift, bedoeld in artikel 10 van voormeld koninklijk besluit, voor te leggen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-64ef32f62e7ec7914f0fd324","versionStart":"2019-10-01","quote":"In het geval van bevoorradingsstations met selfservice moet dit verbod, duidelijk zichtbaar uitgehangen worden op het niveau van de verdeelzuil."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-91bc893f83584fa577bba9d1","versionStart":"2019-10-01","quote":"ART. 5.16.4.4.7. (vanaf 2019-10-01)"}],"actor":{"text":"Operator of an LPG refuelling station of subrubric 16.4, or the operator's appointee.","evidenceIds":["e1","e7"]},"action":{"text":"Does not fill the LPG tank of a Belgian-registered motor vehicle whose LPG installation is not fitted in accordance with the royal decree of 9 May 2001; may ask to be shown the vehicle's certificate under art. 10 of that decree.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to installations of subrubric 16.4 of the classification list.","evidenceIds":["e7"]},{"text":"At self-service stations, the prohibition is displayed clearly visible at the level of the dispenser.","evidenceIds":["e2"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e8"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.16.4.4.7 in its table of contents twice, with the versions '... - ...' and '01/10/2019 - ...', and no later version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The archive holds this article twice with identical wording (a version headed '(vanaf 2019-10-01)' and one headed '(vanaf )'); this proposition cites the dated version and the undated copy was read but not cited.","Section 5.16.4 applies to installations of subrubric 16.4 of the classification list (art. 5.16.4.1.1, undated version, e7) and not to loading and unloading of tank lorries, tank wagons and tank containers. Whether a company's own LPG fuelling point is a subrubric 16.4 installation was not checked.","The royal decree of 9 May 2001 is not archived; what it requires of a vehicle's LPG installation and its certificate stays unknown.","LR5 improvement 2026-12-24 (split from lk-dd0cf62c-f9e3-4f5b-b4b4-9615e7493dbe): this record states § 1 only; § 2 is stated in lk-c222253d-cf7f-44b2-bc62-b358df08778e and § 9 in lk-89cb50ab-75fa-4001-ae1b-076790a38d5b.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-dd0cf62c-f9e3-4f5b-b4b4-9615e7493dbe","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 5.16.4.4.7 § 1 (no filling of non-compliant Belgian-registered vehicles; self-service display)."}]}
```

## lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf

- inputSha256: `ecd98b5e85d96c9410d908b318fc658bff4076aaa8ea046822c6bd6b22e29ede`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a66fb3d4a3f3b8bf0590a346 (cited), flemish-vlarem-ii-1995/p-678f9210e70d55ef7ac663b7 (cited), flemish-vlarem-ii-1995/p-e158c327a47934320e091336 (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context), flemish-vlarem-ii-1995/p-d3232a84e527591c4ab1d78b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf","kind":"obligation","title":"VLAREM II art. 4.2.8.1.1 § 6 (version from 1 October 2019): when the outlying area to be optimised collectively passes wholly or partly into the collectively optimised outlying area, the existing individual treatment plants for wastewater in the changed part must be disconnected; for existing individual pre-treatment installations § 5 makes the need for disconnection depend on the drainage situation and/or the treatment technology","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-678f9210e70d55ef7ac663b7","versionStart":"2019-10-01","quote":"§ 6. Indien het collectief te optimaliseren buitengebied geheel of gedeeltelijk overgaat in het collectief geoptimaliseerde buitengebied moeten de bestaande individuele behandelingsinstallaties voor afvalwater in het veranderde gedeelte afgekoppeld worden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:\n- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;\n- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,\n- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"Zijn opgenomen in deel 6 :\n- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;\n- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a66fb3d4a3f3b8bf0590a346","versionStart":"2019-10-01","quote":"§ 5. Indien het collectief te optimaliseren buitengebied geheel of gedeeltelijk overgaat in het collectief geoptimaliseerde buitengebied, is de noodzaak tot afkoppeling van de bestaande individuele voorbehandelingsinstallatie in het veranderde gedeelte afhankelijk van de afwateringssituatie en/of de aard van de toegepaste zuiveringstechnologie."}],"actor":{"text":"Operator of a classified installation discharging domestic wastewater with an existing individual treatment plant in the part of the outlying area to be optimised collectively that passes into the collectively optimised outlying area.","evidenceIds":["e5","e6"]},"action":{"text":"Disconnects the existing individual treatment plant for wastewater in the changed part.","evidenceIds":["e5"]},"conditions":[{"text":"Part 4 does not hold the conditions for discharging domestic wastewater from dwellings, nor for other domestic wastewater of at most 600 m3 per year; those, with any associated treatment installation, are in part 6 (art. 4.2.1.1).","evidenceIds":["e6","e9"]},{"text":"The duty concerns existing individual treatment plants (individuele behandelingsinstallaties); for existing individual pre-treatment installations (voorbehandelingsinstallaties) § 5 makes the need for disconnection depend on the drainage situation and/or the nature of the treatment technology.","evidenceIds":["e5","e10"]}],"timing":[{"text":"When the area to be optimised collectively passes wholly or partly into the collectively optimised outlying area.","evidenceIds":["e5"]}],"limitations":["The municipal zoning plans, the area-wide implementation plans and the boundaries of the outlying areas were not read; whether a site lies in an area to be optimised individually or collectively is not concluded here.","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 4.2.8.1.1 in its table of contents only with the version '01/10/2019 - ...' and art. 4.2.1.1 with the version '08/04/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The text sets no period within which the disconnection must be carried out.","LR5 improvement 2026-12-24 (split from lk-d5ea6a0e-99ca-43e0-99b4-65b026e43c7e): this record states § 6, with § 5 quoted (e10) to distinguish pre-treatment installations.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d5ea6a0e-99ca-43e0-99b4-65b026e43c7e","evidenceIds":["e5"],"note":"Atomic successor: art. 4.2.8.1.1 § 6 (disconnection of existing individual treatment plants)."}]}
```

## lk-67a6bba5-8b11-4c6d-bddc-728419699a71

- inputSha256: `637f6a8542ee45114e4537666e0b2734d1b6573523020153235b217bc775129b`
- dependencyDigests: `{"lk-2b55a28b-46af-4faf-8613-1a159f6c636c": "2915690424741a0317955c592c21c4298121020caa3ddbd7c94e7ed314149c97"}`
- passages: flemish-vlarem-ii-1995/p-145abaaa1715c10dc82d591a (context), flemish-vlarem-ii-1995/p-02db2e97d81049b9126f7286 (cited), flemish-vlarem-ii-1995/p-78afe8f1b35fb5ef045aa0f3 (context), flemish-vlarem-ii-1995/p-20f73b464d0338049121fa9c (context), flemish-vlarem-ii-1995/p-b7bb40509e778f8fc5bc94f2 (cited), flemish-vlarem-ii-1995/p-ff3db7d249a093044840a689 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-67a6bba5-8b11-4c6d-bddc-728419699a71","kind":"obligation","title":"VLAREM II art. 5.6.2.1.4 (fuel dispensing installations for motor vehicles, rubric 6.5; version from 1 June 2015): any vehicle is refuelled only after its engines have been switched off","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-02db2e97d81049b9126f7286","versionStart":"2015-06-01","quote":"Het bevoorraden van eender welk voertuig gebeurt slechts na het stilleggen van de motoren van dit voertuig."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b7bb40509e778f8fc5bc94f2","versionStart":"2017-02-23","quote":"§1. Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 6.5 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):\n6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3\n6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B"}],"actor":{"text":"Whoever refuels a vehicle at a fuel dispensing installation for motor vehicles of rubric 6.5, and the operator of that installation (the article is worded in the passive and names no addressee).","evidenceIds":["e3","e4"]},"action":{"text":"Refuels any vehicle only after its engines have been switched off.","evidenceIds":["e3"]},"conditions":[{"text":"Applies to installations under rubric 6.5 of the classification list.","evidenceIds":["e4"]}],"timing":[{"text":"Before refuelling starts, the vehicle's engines are switched off.","evidenceIds":["e3"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.6.2.1.1 (version '23/02/2017 - ...') and art. 5.6.2.1.4 in its table of contents only with the version '01/06/2015 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","Afdeling 5.6.2 applies to installations under rubric 6.5 of the classification list (art. 5.6.2.1.1 § 1, version from 23 February 2017). Whether an installation is a rubric 6.5 installation and its class follow the rubric 6.5 classification (annex 1, version from 3 November 2026), stated in lk-2b55a28b-46af-4faf-8613-1a159f6c636c. Rubric 6.5 speaks of motor vehicles ('motorvoertuigen'); whether a pump that fills only non-road construction machinery or the company's own machines is covered was not established, and whether a particular depot pump is classified is not concluded here.","LR5 improvement 2026-12-24 (split from lk-d566a881-2072-451c-8f82-b58097c1d9ff): this record states art. 5.6.2.1.4 only; the spill and incident rule of art. 5.6.2.1.2 is stated in lk-af4c6746-9449-4849-9838-03522eb0149f.","For Flie: the engine-off rule is a plain instruction the company may show workers at its own pump; Flie does not monitor refuelling.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d566a881-2072-451c-8f82-b58097c1d9ff","evidenceIds":["e3"],"note":"Atomic successor: art. 5.6.2.1.4 (refuelling only with the engines switched off)."},{"type":"DEPENDS_ON","target":"lk-2b55a28b-46af-4faf-8613-1a159f6c636c","evidenceIds":["e4","e6"],"note":"Scope is rubric 6.5 (art. 5.6.2.1.1 § 1); whether and in which class an installation is classified is stated in the rubric 6.5 record."}]}
```

## lk-74675622-f358-4efd-92bc-bdebc885f8f4

- inputSha256: `7755b80e30c8a3e5da4b1a4bf3181e218fdaf7e9f9f649bb3bebd9c91bbc6805`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (context), flemish-vlarem-ii-1995/p-f23226341a3f3e74ef99d384 (context), flemish-vlarem-ii-1995/p-f5bef836f6ddc9fc88b4faa5 (cited), flemish-vlarem-ii-1995/p-e8581e719ec0d3b64d2748f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-74675622-f358-4efd-92bc-bdebc885f8f4","kind":"deadline","title":"VLAREM II annex 5.17.2, point 6, fifth paragraph (version from 1 January 2025): the annex applies to new prototype inspections carried out from 1 January 2025; running prototype inspections are adapted to the requirements of the annex by 1 January 2026 at the latest","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.2. (vanaf 2025-01-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f5bef836f6ddc9fc88b4faa5","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk 1 januari 2026."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model."}],"actor":{"text":"Builders of series-built tanks and the experts who carry out prototype inspections under annex 5.17.2 (the text is worded in the passive and names no addressee).","evidenceIds":["e7","e9"]},"action":{"text":"Apply the annex to new prototype inspections carried out from 1 January 2025 and adapt running prototype inspections to its requirements by 1 January 2026.","evidenceIds":["e7"]},"conditions":[{"text":"Construction control of series-built tanks may be limited to one prototype per model (point 1).","evidenceIds":["e9"]}],"timing":[{"text":"New prototype inspections from 1 January 2025; running ones adapted by 1 January 2026 at the latest.","evidenceIds":["e7","e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.2 is shown in the version 'vanaf 2025-01-01'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists annex 5.17.2 in its table of contents only with the version '01/01/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","The annex's general part and supplementary manhole requirements are covered by lk-deb5acad-1ee4-4256-906a-17370f0b9c32, lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42 and lk-910f502f-5d67-4930-a03c-85dcdc6a481b. Points 2-5 (construction files, prototype inspection, technical file, identification plate and the declaration-of-conformity model) were read and not turned into propositions because they address builders and experts.","LR5 improvement 2026-12-24 (split from lk-d5855840-ce1c-4a09-8096-9120c0e0c765): this record states the prototype-inspection transition only.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d5855840-ce1c-4a09-8096-9120c0e0c765","evidenceIds":["e7"],"note":"Atomic successor: prototype-inspection transition of annex 5.17.2."}]}
```

## lk-9c6ff593-9532-43fa-ae55-42384157b4a2

- inputSha256: `ca5d3e570a6b87b10315eb898b38cfe9ec9e3e00ffd46237677e7585fced0ccf`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-1bcdcfa8f9540ed1c51d8c0a (context), flemish-vlarem-ii-1995/p-ffb9c4dff1b9b58a38210178 (cited), flemish-vlarem-ii-1995/p-19f2b75eebb667781f6db77d (cited), flemish-vlarem-ii-1995/p-4df192fcf982a0c8c4cd7631 (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context), flemish-vlarem-ii-1995/p-d3232a84e527591c4ab1d78b (cited), flemish-vlarem-ii-1995/p-a66fb3d4a3f3b8bf0590a346 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9c6ff593-9532-43fa-ae55-42384157b4a2","kind":"obligation","title":"VLAREM II art. 4.2.8.1.1 §§ 1, 2 and 4 (version from 1 October 2019): in a municipality with a definitively adopted zoning plan, domestic wastewater discharged by a classified installation in an outlying area to be optimised individually or collectively (individueel or collectief te optimaliseren buitengebied) meets the general discharge conditions: disinfection where pathogens could dangerously contaminate the receiving water; pH 6.5-9; BOD5 at 20 °C at most 25 mg O2/l; suspended solids at most 60 mg/l; no annex 2C substances above ten times the GS classification criterion, nor any other substance at a level that could directly or indirectly harm human health, flora or fauna; no unambiguous floating layer; a leak-tight, structurally stable, durable and corrosion-resistant installation. In the area to be optimised individually an individual treatment plant (IBA) sized to the connected population equivalents with at least 90% BOD and 70% suspended-solids removal is deemed compliant; in the area to be optimised collectively an individual pre-treatment installation built and run under the code of good practice is deemed compliant, but wastewater from more than ten temporary sanitary installations placed in the open air at a publicly accessible facility is treated at least by an IBA sized to the load to be connected","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffb9c4dff1b9b58a38210178","versionStart":"2019-10-01","quote":"§ 1. In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, luiden de algemene voorwaarden voor de lozing van huishoudelijk afvalwater gelegen in het individueel te optimaliseren buitengebied of het collectief te optimaliseren buitengebied als volgt :\n1° het te lozen afvalwater dat in zodanige hoeveelheden pathogene kiemen bevat dat het ontvangende water er gevaarlijk door kan worden besmet, moet ontsmet worden;\n2° de pH van het geloosde water mag niet meer dan 9 of niet minder dan 6,5 bedragen;\n3° het biochemisch zuurstofverbruik in vijf dagen bij 20 °C van het geloosde water mag volgende waarde niet overschrijden :\n25 milligram zuurstofverbruik per liter\n4° in het geloosde afvalwater mag het volgende gehalte niet overschreden worden :\n60 milligram per liter voor de zwevende stoffen;\n5° bovendien mag het geloosde afvalwater geen stoffen bevatten van bijlage 2C in concentraties die hoger zijn dan tien keer de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1 van dit besluit, noch alle andere stoffen, met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, voor de flora of fauna;\n6° een representatief monster van het geloosde afvalwater mag geen oliën, vetten of andere drijvende stoffen bevatten in zulke hoeveelheden dat een drijvende laag op ondubbelzinnige wijze kan vastgesteld worden; in geval van twijfel, kan dit vastgesteld worden door het monster over te gieten in een schei-trechter en door vervolgens na te gaan of twee fasen gescheiden kunnen worden"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffb9c4dff1b9b58a38210178","versionStart":"2019-10-01","quote":"7° de installatie moet lekvrij zijn, structureel stabiel, duurzaam en corrosiebestendig."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-19f2b75eebb667781f6db77d","versionStart":"2019-10-01","quote":"§ 2. Voor lozingen gelegen in een individueel te optimaliseren buitengebied wordt geacht aan de voorwaarden vermeld in paragraaf 1 te zijn voldaan indien het water minstens wordt gezuiverd door middel van een individuele behandelingsinstallatie voor afvalwater, waarvan de capaciteit is afgestemd op het aangesloten IE. Het verwijderingspercentage van deze individuele behandelingsinstallatie bedraagt minimaal 90 % voor biochemisch zuurstofverbruik en minimaal 70 % voor zwevende stoffen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:\n- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;\n- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,\n- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3232a84e527591c4ab1d78b","versionStart":"2019-10-01","quote":"§ 4. Voor lozingen in het collectief te optimaliseren buitengebied wordt geacht aan de voorwaarden, vermeld in paragraaf 1, te zijn voldaan, als het afvalwater minstens gezuiverd wordt met een individuele voorbehandelingsinstallatie, die conform de code van goede praktijk gebouwd en uitgebaat is."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3232a84e527591c4ab1d78b","versionStart":"2019-10-01","quote":"Voor het lozen van huishoudelijk afvalwater afkomstig van meer dan tien tijdelijke sanitaire installaties die geplaatst worden in openlucht bij een publiek toegankelijke inrichting, wordt het afvalwater minstens gezuiverd met een individuele behandelingsinstallatie waarvan de capaciteit is afgestemd op de aan te sluiten vuilvracht."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"Zijn opgenomen in deel 6 :\n- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;\n- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie."}],"actor":{"text":"Operator of a classified installation or activity that discharges domestic wastewater (rubric 3.2) in an outlying area to be optimised individually or collectively; relevant to contractors who install individual treatment plants (IBA) or pre-treatment installations.","evidenceIds":["e1","e6"]},"action":{"text":"Meet the general conditions for the discharge of domestic wastewater, or treat the wastewater in a way that is deemed to meet them.","evidenceIds":["e1","e2","e3","e7"]},"conditions":[{"text":"The municipal zoning plan (zoneringsplan) is definitively adopted.","evidenceIds":["e1"]},{"text":"Part 4 does not hold the conditions for discharging domestic wastewater from dwellings, nor for other domestic wastewater of at most 600 m3 per year; those, with any associated treatment installation, are in part 6 (art. 4.2.1.1).","evidenceIds":["e6","e9"]},{"text":"Wastewater holding so many pathogens that it can dangerously contaminate the receiving water is disinfected.","evidenceIds":["e1"]},{"text":"The discharged wastewater contains no annex 2C substances in concentrations above ten times the classification criteria of the column 'indelingscriterium GS (gevaarlijke stoffen)' of art. 3 of annex 2.3.1, nor any other substance at a level that could directly or indirectly be harmful to human health, flora or fauna.","evidenceIds":["e1"]},{"text":"A representative sample contains no oils, fats or other floating substances in such quantities that a floating layer can be established unambiguously.","evidenceIds":["e1"]},{"text":"The installation is leak-tight, structurally stable, durable and corrosion-resistant.","evidenceIds":["e2"]}],"exceptions":[{"text":"In the area to be optimised individually the § 1 conditions are deemed met if the water is at least treated by an IBA whose capacity matches the connected population equivalents, with a removal rate of at least 90% for BOD and 70% for suspended solids (§ 2).","evidenceIds":["e3"]},{"text":"In the area to be optimised collectively the § 1 conditions are deemed met when the wastewater is at least treated in an individual pre-treatment installation built and operated under the code of good practice (§ 4, first paragraph).","evidenceIds":["e7"]},{"text":"Domestic wastewater from more than ten temporary sanitary installations placed in the open air at a publicly accessible facility is treated at least by an IBA whose capacity matches the load to be connected (§ 4, second paragraph); the text places this paragraph in § 4 (area to be optimised collectively) without saying whether it also applies elsewhere.","evidenceIds":["e8"]}],"quantities":[{"text":"pH between 6.5 and 9; BOD5 at 20 °C at most 25 mg O2/l; suspended solids at most 60 mg/l; annex 2C substances not above ten times the GS classification criterion of annex 2.3.1 art. 3; IBA removal at least 90% BOD and 70% suspended solids; more than ten temporary sanitary installations.","evidenceIds":["e1","e3","e8"]}],"limitations":["The hazardous-substance criterion refers to annex 2.3.1, art. 3 (surface-water quality standards), not proposed here. Product certification rules for IBAs and the municipal zoning plans themselves were not read.","The municipal zoning plans, the area-wide implementation plans and the boundaries of the outlying areas were not read; whether a site lies in an area to be optimised individually or collectively is not concluded here.","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 4.2.8.1.1 in its table of contents only with the version '01/10/2019 - ...' and art. 4.2.1.1 with the version '08/04/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The timing of § 3 (installations permitted before the definitive zoning plan) is stated in lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22 and the § 6 disconnection duty in lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf.","LR5 improvement 2026-12-24 (split from lk-d5ea6a0e-99ca-43e0-99b4-65b026e43c7e): this record states §§ 1, 2 and 4; it now states the § 1, 5° prohibition of any other harmful substance, the § 4 second-paragraph rule for more than ten temporary outdoor sanitary installations (e8) and the part 6 carve-out of art. 4.2.1.1 as a condition (e9).","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d5ea6a0e-99ca-43e0-99b4-65b026e43c7e","evidenceIds":["e1","e3","e7"],"note":"Atomic successor: art. 4.2.8.1.1 § 1 general discharge conditions with the § 2 and § 4 deemed-compliance rules."}]}
```

## lk-af4c6746-9449-4849-9838-03522eb0149f

- inputSha256: `568b74ede9734e39f636f4fa12c7fc439c18cae82113f3436ad69ee401101b6f`
- dependencyDigests: `{"lk-2b55a28b-46af-4faf-8613-1a159f6c636c": "2915690424741a0317955c592c21c4298121020caa3ddbd7c94e7ed314149c97"}`
- passages: flemish-vlarem-ii-1995/p-c444b89cb826f3da222a769a (context), flemish-vlarem-ii-1995/p-874aba393bb5bf67bb21fab4 (cited), flemish-vlarem-ii-1995/p-d8bdc4b891ce8b874cbec670 (context), flemish-vlarem-ii-1995/p-20f73b464d0338049121fa9c (context), flemish-vlarem-ii-1995/p-b7bb40509e778f8fc5bc94f2 (cited), flemish-vlarem-ii-1995/p-ff3db7d249a093044840a689 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-af4c6746-9449-4849-9838-03522eb0149f","kind":"obligation","title":"VLAREM II art. 5.6.2.1.2 (fuel dispensing installations for motor vehicles, rubric 6.5; version from 1 June 2015): without prejudice to the other rules of the decree, the necessary measures are taken to prevent spilling of liquid fuels and pollution of the soil, groundwater and surface water; in an incident, effective measures are taken at once to prevent the liquid fuels from spreading","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-874aba393bb5bf67bb21fab4","versionStart":"2015-06-01","quote":"Met behoud van de toepassing van de voorschriften van dit besluit, worden de nodige maatregelen getroffen om het morsen van vloeibare brandstoffen, verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-874aba393bb5bf67bb21fab4","versionStart":"2015-06-01","quote":"In geval van een incident worden onmiddellijk doeltreffende maatregelen getroffen om de verspreiding van vloeibare brandstoffen te voorkomen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b7bb40509e778f8fc5bc94f2","versionStart":"2017-02-23","quote":"§1. Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 6.5 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-874aba393bb5bf67bb21fab4","versionStart":"2015-06-01","quote":"ART. 5.6.2.1.2. (vanaf 2015-06-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):\n6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3\n6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B"}],"actor":{"text":"The operator of a fuel dispensing installation for motor vehicles classified under rubric 6.5 (the article is worded in the passive and names no addressee).","evidenceIds":["e4","e5"]},"action":{"text":"Takes the necessary measures to prevent spilling of liquid fuels and pollution of soil, groundwater and surface water, and in an incident takes effective measures at once to prevent the fuel from spreading.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies to installations under rubric 6.5 of the classification list.","evidenceIds":["e4"]},{"text":"Without prejudice to the other rules of the decree.","evidenceIds":["e1"]}],"timing":[{"text":"In an incident, the measures against the spreading of liquid fuels are taken immediately.","evidenceIds":["e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.6.2.1.1 (version '23/02/2017 - ...') and art. 5.6.2.1.2 in its table of contents only with the version '01/06/2015 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","Afdeling 5.6.2 applies to installations under rubric 6.5 of the classification list (art. 5.6.2.1.1 § 1, version from 23 February 2017). Whether an installation is a rubric 6.5 installation and its class follow the rubric 6.5 classification (annex 1, version from 3 November 2026), stated in lk-2b55a28b-46af-4faf-8613-1a159f6c636c. Rubric 6.5 speaks of motor vehicles ('motorvoertuigen'); whether a pump that fills only non-road construction machinery or the company's own machines is covered was not established, and whether a particular depot pump is classified is not concluded here.","LR5 improvement 2026-12-24 (split from lk-d566a881-2072-451c-8f82-b58097c1d9ff): this record states art. 5.6.2.1.2 only; the engine-off refuelling rule of art. 5.6.2.1.4 is stated in lk-67a6bba5-8b11-4c6d-bddc-728419699a71. The rubric 6.5 class thresholds are no longer restated (see lk-2b55a28b-46af-4faf-8613-1a159f6c636c); e6 is kept as the classification row that the scope refers to.","The text does not specify which measures are 'necessary' or 'effective'; the environmental permit may set more. Flie does not monitor fuel handling.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d566a881-2072-451c-8f82-b58097c1d9ff","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 5.6.2.1.2 (prevention of spills and pollution, measures on an incident)."},{"type":"DEPENDS_ON","target":"lk-2b55a28b-46af-4faf-8613-1a159f6c636c","evidenceIds":["e4","e6"],"note":"Scope is rubric 6.5 (art. 5.6.2.1.1 § 1); whether and in which class an installation is classified is stated in the rubric 6.5 record."}]}
```

## lk-be0d4e74-5566-4289-8279-f42201c4ea8a

- inputSha256: `254ab1051b184d602afd92c7ef198e7168dd06e346fc9f0e1845c3f9dd85e263`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (context), flemish-vlarem-ii-1995/p-521422fd200c1c2bbc84c1ed (context), flemish-vlarem-ii-1995/p-f23226341a3f3e74ef99d384 (cited), flemish-vlarem-ii-1995/p-f5bef836f6ddc9fc88b4faa5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-be0d4e74-5566-4289-8279-f42201c4ea8a","kind":"obligation","title":"VLAREM II annex 5.17.2, point 6, first and second paragraphs (construction and control of fixed tanks, version from 1 January 2025): the annex applies to tanks built from 1 January 2025; unless otherwise provided, tanks built before 1 January 2025 meet annex 5.17.2 as it applied before that date","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.2. (vanaf 2025-01-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op houders die gebouwd zijn vanaf 1 januari 2025."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Behoudens andersluidende bepalingen voldoen houders die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.2, zoals van toepassing vóór 1 januari 2025."}],"actor":{"text":"Operators of fixed tanks to which annex 5.17.2 applies through the articles that refer to it, and the builders and experts who build and control those tanks.","evidenceIds":["e3","e4"]},"action":{"text":"Apply annex 5.17.2 in the version from 1 January 2025 to tanks built from that date, and annex 5.17.2 as it applied before 1 January 2025 to tanks built before that date, unless otherwise provided.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The decisive date is the date on which the tank was built.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The former-annex rule for tanks built before 1 January 2025 applies unless otherwise provided ('Behoudens andersluidende bepalingen'); point 6, third paragraph, is such a provision for double-walled tanks (stated in lk-da062a5b-217d-495e-bd77-e7b61fcb953d).","evidenceIds":["e4"]}],"timing":[{"text":"Tanks built from 1 January 2025 follow the annex version from 1 January 2025.","evidenceIds":["e1","e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.2 is shown in the version 'vanaf 2025-01-01'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists annex 5.17.2 in its table of contents only with the version '01/01/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","The text of annex 5.17.2 as it applied before 1 January 2025 is not archived, so what a tank built before that date must meet stays unknown.","LR5 improvement 2026-12-24 (split from lk-d5855840-ce1c-4a09-8096-9120c0e0c765): this record states the temporal scope of point 6 only; the catch-up for double-walled tanks with the private heating-oil exemption is stated in lk-da062a5b-217d-495e-bd77-e7b61fcb953d and the prototype-inspection transition in lk-74675622-f358-4efd-92bc-bdebc885f8f4.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d5855840-ce1c-4a09-8096-9120c0e0c765","evidenceIds":["e3","e4"],"note":"Atomic successor: temporal scope of annex 5.17.2 (tanks built from or before 1 January 2025)."}]}
```

## lk-c222253d-cf7f-44b2-bc62-b358df08778e

- inputSha256: `fa759e7110eed66f0a08944e9a36ae38406c0575026605b348dd21f9771523f6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-64ef32f62e7ec7914f0fd324 (context), flemish-vlarem-ii-1995/p-f50a3374425bce14aea75a4d (cited), flemish-vlarem-ii-1995/p-21a789b4f2f0ea78fa7f8745 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (cited), flemish-vlarem-ii-1995/p-70b52d584cba3c1f34e5f66e (context), flemish-vlarem-ii-1995/p-91bc893f83584fa577bba9d1 (cited), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c222253d-cf7f-44b2-bc62-b358df08778e","kind":"prohibition","title":"VLAREM II art. 5.16.4.4.7 § 2 (LPG refuelling stations, version from 1 October 2019): only LPG containers on board motor vehicles that serve as fuel tank may be filled; LPG containers of at most 120 litres may nevertheless be filled if they have foot supports, a filling connection with double non-return valve, a gas-phase take-off, a level gauge, a safety valve and a test tap for maximum filling, and are filled not by self-service but only by the operator or an informed appointee after checking the fittings, the test date and stamp 'prescribed in art. 5.16.4.2.1', that the retest term has not expired and that the tank shows no evident leak or other abnormality indicating increased risk","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f50a3374425bce14aea75a4d","versionStart":"2019-10-01","quote":"Uitsluitend LPG-recipiënten welke zich aan boord van motorvoertuigen bevinden en dienstig zijn als brandstoftank mogen worden gevuld."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f50a3374425bce14aea75a4d","versionStart":"2019-10-01","quote":"LPG-recipiënten met een inhoudsvermogen kleiner dan of gelijk aan 120 liter mogen evenwel worden gevuld mits naleving van de volgende voorwaarden:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f50a3374425bce14aea75a4d","versionStart":"2019-10-01","quote":"2° de tanks mogen niet worden gevuld door zelfbediening; ze mogen slechts worden gevuld door de exploitant of door een behoorlijk op de hoogte gebrachte aangestelde nadat deze er zich heeft van vergewist dat bedoelde tanks zijn voorzien van hogervermelde uitrustingen, dat de tanks de beproevingsdatum en ijkstempel voorgeschreven in artikel 5.16.4.2.1. dragen , dat de termijn van herbeproeving niet overschreden is en dat het niet gaat om tanks, die duidelijk een dichtheidsdefect of een andere abnormaliteit die een aanduiding vormt voor een risicoverhoging vertonen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-91bc893f83584fa577bba9d1","versionStart":"2019-10-01","quote":"ART. 5.16.4.4.7. (vanaf 2019-10-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f50a3374425bce14aea75a4d","versionStart":"2019-10-01","quote":"1° de tanks zijn voorzien van voetsteunen, een vulaansluiting met dubbele terugslagklep, een gasfase-afname, een vloeistofstandaanwijzer, een veiligheidsklep en een proefkraan ter controle van de maximale vulling;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a376648d0ab0d76ba372635d","quote":"Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:\n1° boven de toegelaten lading te vullen;\n2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften."}],"actor":{"text":"Operator of an LPG refuelling station of subrubric 16.4, or the operator's informed appointee.","evidenceIds":["e3","e5","e7"]},"action":{"text":"Fills only LPG containers on board motor vehicles that serve as their fuel tank, except containers of at most 120 litres that meet the conditions.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Applies to installations of subrubric 16.4 of the classification list.","evidenceIds":["e7"]},{"text":"The check of the test date and stamp refers to art. 5.16.4.2.1, whose archived text states no test date or stamp.","evidenceIds":["e5","e10"]}],"exceptions":[{"text":"LPG containers of 120 litres or less may be filled if they have foot supports, a filling connection with double non-return valve, a gas-phase take-off, a level gauge, a safety valve and a test tap for checking maximum filling; they are not filled by self-service, only by the operator or a duly informed appointee, after checking the fittings, that the tanks bear the test date and stamp 'prescribed in art. 5.16.4.2.1', that the retest term has not expired and that the tanks show no evident leak or other abnormality indicating increased risk.","evidenceIds":["e4","e5","e9"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e8"]}],"quantities":[{"text":"120 litres maximum capacity for the container exception.","evidenceIds":["e4"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.16.4.4.7 in its table of contents twice, with the versions '... - ...' and '01/10/2019 - ...', and no later version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The archive holds this article twice with identical wording (a version headed '(vanaf 2019-10-01)' and one headed '(vanaf )'); this proposition cites the dated version and the undated copy was read but not cited.","Section 5.16.4 applies to installations of subrubric 16.4 of the classification list (art. 5.16.4.1.1, undated version, e7) and not to loading and unloading of tank lorries, tank wagons and tank containers. Whether a company's own LPG fuelling point is a subrubric 16.4 installation was not checked.","Cross-reference not resolved: § 2, 2° refers to the test date and stamp 'prescribed in art. 5.16.4.2.1', but the archived art. 5.16.4.2.1 (undated version, the only one in both archived consolidations, e10) prohibits filling portable receptacles for gases above the permitted load or when they do not meet their product rules and states no test date, stamp or retest term. Which marks and which retest term are meant is not established here; the reference is quoted as written.","LR5 improvement 2026-12-24 (split from lk-dd0cf62c-f9e3-4f5b-b4b4-9615e7493dbe): this record states § 2 only, with the 1° fittings quoted (e9) and the unresolved cross-reference to art. 5.16.4.2.1 (e10) disclosed.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-dd0cf62c-f9e3-4f5b-b4b4-9615e7493dbe","evidenceIds":["e3","e4","e5"],"note":"Atomic successor: art. 5.16.4.4.7 § 2 (only on-board fuel tanks, with the 120-litre container exception)."}]}
```

## lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa

- inputSha256: `c7f5c3c9f38944548190a440e270cb760d845c82aee758c032335b869bbd1ee6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-cd95106dffec1588818dde70 (context), flemish-vlarem-ii-1995/p-5e6c12d37dc06a8a44cb0ee7 (cited), flemish-vlarem-ii-1995/p-5aaf83faa9b0096411424869 (cited), flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (context), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (cited), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (cited), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (context), flemish-vlarem-ii-1995/p-a1634b1c944b114de6e20a7b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa","kind":"obligation","title":"VLAREM II art. 5.17.3.3.16: a store of dangerous gases in fixed tanks in the scope of subsection 5.17.3.3 (not a store existing on 1 May 1999) may not be put into service before the operator holds a report of an environmental expert in the discipline of containers for gases or dangerous substances showing that it meets the decree and the permit conditions; the operator keeps the tank's approval certificate and the examination report available to the mayor and the supervising authority","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e6c12d37dc06a8a44cb0ee7","versionStart":"2017-02-23","quote":"De opslagplaatsen mogen niet in bedrijf gesteld worden alvorens de exploitant in het bezit is van een verslag, opgesteld door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat de opslagplaats voldoet aan de voorschriften van dit besluit alsmede aan de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e6c12d37dc06a8a44cb0ee7","versionStart":"2017-02-23","quote":"De exploitant houdt het attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb132bcccdcf5aa0f9698a4a","versionStart":"2014-10-04","quote":"§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"4° de exploitant houdt het eventuele attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten"}],"actor":{"text":"Operator of a store of dangerous gases in fixed tanks (rubric 17.1.2.2) in the scope of subsection 5.17.3.3, that is, not a store existing on 1 May 1999.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Hold the expert's compliance report before putting the store into service, and keep the tank approval certificate and the examination report available to the mayor and the supervising authority.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Subsection 5.17.3.3 applies without prejudice to the royal decree of 21 October 1968 on stores of liquefied commercial propane, commercial butane or their mixtures in fixed unrefrigerated tanks, as amended by later royal decrees.","evidenceIds":["e7"]}],"exceptions":[{"text":"Stores existing on 1 May 1999 are outside subsection 5.17.3.3 except as provided in art. 5.17.3.3.17, whose list of applicable provisions does not include art. 5.17.3.3.16; for those stores art. 5.17.3.3.17, 4° separately requires the operator to keep any approval certificate of the tank and the examination report available to the mayor and the supervising authority.","evidenceIds":["e4","e5","e6"]}],"timing":[{"text":"Before the store is put into service.","evidenceIds":["e1"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), whose table of contents lists art. 5.17.3.3.16 with the version '23/02/2017 - ...'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.17.3.3.16 and art. 5.17.3.3.17 in its table of contents only with the version '23/02/2017 - ...' and art. 5.17.3.3.1 with the version '04/10/2014 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","Applies to the stores in scope of subsection 5.17.3.3 (art. 5.17.3.3.1, listed with the version '04/10/2014 - ...'); stores existing on 1 May 1999 follow only the provisions listed in art. 5.17.3.3.17 and its own requirements 1° to 4°, which are not claimed here beyond the exception stated. How long the report and certificate must be kept is not stated in this article.","The federal royal decree of 21 October 1968 on stores of liquefied commercial propane, commercial butane or their mixtures in fixed unrefrigerated tanks, which art. 5.17.3.3.1 § 1 preserves, is archived as a Justel copy (propane-butane-stores-royal-decree-1968, text updated to 28 July 2005). Its publisher note says that it was repealed for the Flemish Community by a Flemish executive decree of 7 January 1992 (art. 813, 5°, from 1 January 1993) and that this decree was annulled by Council of State judgment no. 52.260 of 16 March 1995, not published in the Official Gazette. Its art. 14.2 also requires the operator to keep the approval certificates and examination reports available to the mayor and the competent technical official. Its current force in the Flemish Region and how it relates to art. 5.17.3.3.16 are not settled here.","LR5 improvement 2026-12-24: the exclusion of stores existing on 1 May 1999 (art. 5.17.3.3.1 § 2, e4) is now stated in the actor and as an exception with the art. 5.17.3.3.17 list and its 4° (e5, e6), and the § 1 reservation of the royal decree of 21 October 1968 as a condition (e7); the force statement now cites the 13 December 2026 consolidation.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22

- inputSha256: `3e39d73d690fecfcc90a23ed891499443b7c8fe78ea1ab17d43c36a70c2edc0a`
- dependencyDigests: `{"lk-9c6ff593-9532-43fa-ae55-42384157b4a2": "ca5d3e570a6b87b10315eb898b38cfe9ec9e3e00ffd46237677e7585fced0ccf"}`
- passages: flemish-vlarem-ii-1995/p-19f2b75eebb667781f6db77d (context), flemish-vlarem-ii-1995/p-4df192fcf982a0c8c4cd7631 (cited), flemish-vlarem-ii-1995/p-d3232a84e527591c4ab1d78b (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22","kind":"deadline","title":"VLAREM II art. 4.2.8.1.1 § 3 (version from 1 October 2019): installations in the outlying area to be optimised individually for which an environmental permit for urban-planning acts was granted before the definitive zoning plan was adopted must meet the conditions of §§ 1 and 2 immediately, unless the area-wide implementation plan provides otherwise; where an existing individual treatment plant was provided before the definitive zoning plan was adopted, the § 1 conditions are deemed met","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4df192fcf982a0c8c4cd7631","versionStart":"2019-10-01","quote":"§ 3. De inrichtingen in het individueel te optimaliseren buitengebied waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen is verleend voor de vaststelling van het definitieve zoneringsplan, moeten onmiddellijk aan de voorwaarden, vermeld in paragraaf 1 en 2, voldoen, tenzij het anders vermeld is in het gebiedsdekkend uitvoeringsplan. Als er voorzien is in een bestaande individuele behandelingsinstallatie vóór het definitieve zoneringsplan is vastgesteld, wordt er geacht voldaan te zijn aan de voorwaarden, vermeld in paragraaf 1."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:\n- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;\n- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,\n- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"Zijn opgenomen in deel 6 :\n- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;\n- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie."}],"actor":{"text":"Operator of a classified installation discharging domestic wastewater in the outlying area to be optimised individually, for which an environmental permit for urban-planning acts was granted before the definitive zoning plan was adopted.","evidenceIds":["e4","e6"]},"action":{"text":"Meets the conditions of §§ 1 and 2 immediately.","evidenceIds":["e4"]},"conditions":[{"text":"The installation lies in the outlying area to be optimised individually and its environmental permit for urban-planning acts was granted before the definitive zoning plan was adopted.","evidenceIds":["e4"]},{"text":"Part 4 does not hold the conditions for discharging domestic wastewater from dwellings, nor for other domestic wastewater of at most 600 m3 per year; those, with any associated treatment installation, are in part 6 (art. 4.2.1.1).","evidenceIds":["e6","e9"]}],"exceptions":[{"text":"The area-wide implementation plan (gebiedsdekkend uitvoeringsplan) may provide otherwise.","evidenceIds":["e4"]},{"text":"Where an existing individual treatment plant was provided before the definitive zoning plan was adopted, the § 1 conditions are deemed met.","evidenceIds":["e4"]}],"timing":[{"text":"Immediately.","evidenceIds":["e4"]}],"limitations":["The municipal zoning plans, the area-wide implementation plans and the boundaries of the outlying areas were not read; whether a site lies in an area to be optimised individually or collectively is not concluded here.","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 4.2.8.1.1 in its table of contents only with the version '01/10/2019 - ...' and art. 4.2.1.1 with the version '08/04/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The conditions of §§ 1 and 2 are stated in lk-9c6ff593-9532-43fa-ae55-42384157b4a2.","LR5 improvement 2026-12-24 (split from lk-d5ea6a0e-99ca-43e0-99b4-65b026e43c7e): this record states § 3 only.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d5ea6a0e-99ca-43e0-99b4-65b026e43c7e","evidenceIds":["e4"],"note":"Atomic successor: art. 4.2.8.1.1 § 3 (installations permitted before the definitive zoning plan)."},{"type":"DEPENDS_ON","target":"lk-9c6ff593-9532-43fa-ae55-42384157b4a2","evidenceIds":["e4"],"note":"§ 3 requires compliance with the conditions of §§ 1 and 2, stated in that record."}]}
```

## lk-da062a5b-217d-495e-bd77-e7b61fcb953d

- inputSha256: `e5710d293acaf5179674e416894857b79ad332927aaaff2ab530c1ba893bebef`
- dependencyDigests: `{"lk-be0d4e74-5566-4289-8279-f42201c4ea8a": "254ab1051b184d602afd92c7ef198e7168dd06e346fc9f0e1845c3f9dd85e263"}`
- passages: flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (cited), flemish-vlarem-ii-1995/p-898beabcb97888fa6bf65810 (context), flemish-vlarem-ii-1995/p-521422fd200c1c2bbc84c1ed (context), flemish-vlarem-ii-1995/p-f23226341a3f3e74ef99d384 (cited), flemish-vlarem-ii-1995/p-f5bef836f6ddc9fc88b4faa5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da062a5b-217d-495e-bd77-e7b61fcb953d","kind":"obligation","title":"VLAREM II annex 5.17.2, point 6, third and fourth paragraphs, with point 1 (version from 1 January 2025): in derogation from the former-annex rule, double-walled tanks built before 1 January 2025 meet the rules on monitored penetrations below liquid level from the first general inspection after 1 January 2026, or a bund is provided instead; private heating-oil tanks under 5,000 kg need not meet the monitored-penetration rules, and point 1 requires all their openings and connections to be placed above the maximum fuel level, except for above-ground tanks serving heating installations without suction, such as stoves","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da22ed0b9544e428d3702f4d","versionStart":"2025-01-01","quote":"Bij dubbelwandige houders worden alle aansluitingen via het dak of de bovenste beschrijvende van de houder uitgevoerd. Het is immers weinig zinvol om een houder te voorzien van een dubbele wand als die niet bewaakt doorboord wordt onder het vloeistofniveau. Als dat niet mogelijk is (onder meer omdat de houder te hoog of de vloeistof te zwaar is of door een historische opstelling), kan een aansluiting onder het vloeistofniveau gebruikt worden. Die aansluitingen onder het vloeistofniveau moeten bewaakte doorboringen zijn. Bewaakte doorboringen zijn dubbelwandig uitgevoerd waarbij de tussenruimte wordt aangesloten op een lekdetectiesysteem van de houder of een apart lekdetectiesystem. In beide gevallen wordt in een alarmsignaal voorzien en wordt de klep in de aanzuigleiding automatisch gesloten als een lek wordt gedetecteerd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"In afwijking van het vorige lid voldoen dubbelwandige houders die vóór 1 januari 2025 gebouwd zijn, vanaf het eerstvolgende algemene onderzoek na 1 januari 2026 aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau. Als alternatief voor het bewaakt uitvoeren van doorboringen onder het vloeistofniveau kan in een inkuiping voorzien worden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Particuliere stookolietanks met een inhoud van minder dan 5000 kilogram hoeven niet te voldoen aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da22ed0b9544e428d3702f4d","versionStart":"2025-01-01","quote":"Voor particuliere stookolietanks met een inhoud van minder dan 5000 kilogram worden alle openingen en aansluitingen aan de houder geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders die dienen voor verwarmingsinstallaties zonder aanzuiging, zoals kachels."}],"actor":{"text":"Operator of a double-walled fixed tank built before 1 January 2025 to which annex 5.17.2 applies, and the expert who carries out its general inspection.","evidenceIds":["e5"]},"action":{"text":"From the first general inspection after 1 January 2026, the tank meets the annex 5.17.2 rules on monitored penetrations below liquid level, or a bund is provided instead.","evidenceIds":["e5"]},"conditions":[{"text":"Point 1 (general part) of annex 5.17.2, quoted as context: in double-walled tanks all connections go through the roof or top; where a connection below liquid level is unavoidable it must be a monitored penetration, built double-walled with the interspace connected to the tank's or a separate leak-detection system, with an alarm signal and automatic closing of the valve in the suction line when a leak is detected.","evidenceIds":["e2"]},{"text":"Applies only to double-walled tanks built before 1 January 2025, in derogation from the rule that such tanks meet the annex as it applied before that date.","evidenceIds":["e5"]}],"exceptions":[{"text":"Instead of making penetrations below liquid level monitored, a bund (inkuiping) may be provided.","evidenceIds":["e5"]},{"text":"Private heating-oil tanks with a content of less than 5,000 kg need not meet the rules on monitored penetrations below liquid level; point 1 of the annex separately requires all openings and connections of such tanks to be placed above the maximum level of the stored fuel, except for above-ground tanks serving heating installations without suction, such as stoves.","evidenceIds":["e6","e8"]}],"timing":[{"text":"From the first general inspection after 1 January 2026; annex version from 1 January 2025.","evidenceIds":["e5","e1"]}],"quantities":[{"text":"Private heating-oil tanks: content of less than 5,000 kg.","evidenceIds":["e6","e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.2 is shown in the version 'vanaf 2025-01-01'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists annex 5.17.2 in its table of contents only with the version '01/01/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","e2 and e8 are quoted from point 1 (general part) of annex 5.17.2, not from point 6; they give the substantive rules to which the point 6 catch-up and exemption refer. What a 'general inspection' (algemeen onderzoek) is, and when it falls due, follow from the articles of the chapter that applies to the tank, not read for this record. The fourth paragraph of point 6 does not say whether the private-tank exemption is limited to tanks built before 1 January 2025.","LR5 improvement 2026-12-24 (split from lk-d5855840-ce1c-4a09-8096-9120c0e0c765): this record states the double-walled catch-up and the private heating-oil exemption only, now with the point 1 rule that openings of such private tanks are above the maximum fuel level (e8).","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d5855840-ce1c-4a09-8096-9120c0e0c765","evidenceIds":["e5","e6"],"note":"Atomic successor: catch-up of monitored penetrations for double-walled tanks built before 2025, with the bund alternative and the private heating-oil exemption."},{"type":"EXCEPTION_TO","target":"lk-be0d4e74-5566-4289-8279-f42201c4ea8a","evidenceIds":["e5"],"note":"'In afwijking van het vorige lid': derogates from the rule that tanks built before 1 January 2025 meet the former annex."}]}
```

## lk-da869569-47a9-4349-a4ba-d0e85838fd20

- inputSha256: `6c4965f96f0d51cefbd46394e6379a98056733c25d6d1edfd8882e588c0e7b36`
- dependencyDigests: `{"lk-b380981e-24ca-42cd-a683-95e77faaf170": "9fc9117c7229ee2c07eef530c2a886dec22efb13d4ae544a44ce39e48839adc3", "lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5": "272ddab096122686430517e4cccf096e6774bd89aeb83664cfd64e760376a3e2"}`
- passages: flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (context), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (cited), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (context), flemish-vlarem-ii-1995/p-38d0ed5c817b306df9cbf997 (context), flemish-vlarem-ii-1995/p-21b3ce47e643b0f82c0add35 (cited), flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (cited), flemish-vlarem-ii-1995/p-1c7e271f764e626da1757b8b (context), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (cited), flemish-vlarem-ii-1995/p-1c168efe819523938ba2b3a0 (context), flemish-vlarem-ii-1995/p-f49ea190a66ab053235f03ab (context), flemish-vlarem-ii-1995/p-435c3cb5be66d57deba089f5 (cited), flemish-vlarem-ii-1995/p-99891934c77ec615385ddb73 (cited), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (context), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da869569-47a9-4349-a4ba-d0e85838fd20","kind":"exception","title":"VLAREM II art. 5.6.1.2.11 § 5 and art. 5.17.4.2.11 § 6 (existing underground tanks, versions from 1 January 2025): a leak-detection system is not compulsory for an existing tank inside a water-catchment area or protection zone with an individual water capacity below 5,000 l (for dangerous liquids: group 2 only), nor outside such zones below 10,000 l for flammable liquids and group 2 dangerous liquids or below 5,000 l for group 1 dangerous liquids","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76b9ca247a2b39a0f7d2e1a3","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.11. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21b3ce47e643b0f82c0add35","versionStart":"2025-01-01","quote":"§5. Voor bestaande houders voor opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21b3ce47e643b0f82c0add35","versionStart":"2025-01-01","quote":"Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4f21627c46eacc47da6b28","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.11. (vanaf 2025-01-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-435c3cb5be66d57deba089f5","versionStart":"2025-01-01","quote":"§6. Voor bestaande houders voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-435c3cb5be66d57deba089f5","versionStart":"2025-01-01","quote":"Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:\n1° minder dan 5000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;\n2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42198dc15b86f54f16453870","versionStart":"2025-01-01","quote":"§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-99891934c77ec615385ddb73","versionStart":"2025-01-01","quote":"§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."}],"actor":{"text":"Operator of an existing underground tank for flammable liquids (art. 5.6.1.2.11) or for dangerous liquids of group 1 or 2 (art. 5.17.4.2.11), existing in the sense of § 1 of those articles.","evidenceIds":["e2","e8"]},"action":{"text":"Need not equip the existing tank with a leak-detection system when it falls below the capacity thresholds.","evidenceIds":["e2","e3","e8","e9"]},"conditions":[{"text":"Inside a water-catchment area or protection zone: individual water capacity below 5,000 l (for dangerous liquids, only group 2 liquids).","evidenceIds":["e2","e8"]},{"text":"Outside such zones: below 10,000 l for flammable liquids and group 2 dangerous liquids; below 5,000 l for group 1 dangerous liquids.","evidenceIds":["e3","e9"]}],"exceptions":[{"text":"When an existing tank is replaced, the new tank meets all rules of the decree except the separation distances (art. 5.6.1.2.11 § 6, art. 5.17.4.2.11 § 7); the exemption is written for existing tanks.","evidenceIds":["e13","e14"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e7"]}],"quantities":[{"text":"Thresholds of 5,000 l and 10,000 l individual water capacity.","evidenceIds":["e2","e3","e8","e9"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.11 and 5.17.4.2.11 are shown in the version 'vanaf 2025-01-01'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 5.6.1.2.11 and 5.17.4.2.11 in its table of contents only with the version '01/01/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Whether a site lies in a water-catchment area (waterwingebied) or protection zone is decided under the decree of 27 March 1985 and its delimitations, which were not consulted; Flie must not infer it.","The leak-detection exemptions for underground tanks first classified on 1 June 2015 (art. 5.6.1.2.12 § 3 and art. 5.17.4.2.12 § 3) are stated in lk-a1bd828c-bbe9-43f8-b51d-57a1ef99b3ca and lk-d940895f-b24d-49ae-ba12-21b6525e7737, not here. Art. 5.17.4.2.11 § 6 has no exemption for group 3 dangerous liquids, and no exemption for group 1 inside the zones. Whether a tank is an existing tank depends on permit history Flie cannot verify.","LR5 improvement 2026-12-24: narrowed to the existing-tank exemptions of art. 5.6.1.2.11 § 5 and art. 5.17.4.2.11 § 6, because the art. 5.6.1.2.12 § 3 and 5.17.4.2.12 § 3 exemptions (former evidence e4-e6 and e10-e12) are held by the active records named above; the replacement rule (e13, e14) and typed edges to the retrofit duty (lk-b380981e-24ca-42cd-a683-95e77faaf170) and the existing-tank definition (lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5) were added.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"EXCEPTION_TO","target":"lk-b380981e-24ca-42cd-a683-95e77faaf170","evidenceIds":["e2","e8"],"note":"Exempts small existing tanks from the leak-detection part of the existing-tank retrofit duty of art. 5.6.1.2.11 § 4 and art. 5.17.4.2.11 § 5."},{"type":"DEPENDS_ON","target":"lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5","evidenceIds":["e2","e8"],"note":"Which tanks are existing tanks is defined in § 1 (and for group 3 § 2) of the same articles."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-91bc893f83584fa577bba9d1 (cited by lk-29780153-35e6-43d7-878a-aa8164d64394, lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.4.7. (vanaf 2019-10-01)
Vuloperaties
```

### flemish-vlarem-ii-1995 p-64ef32f62e7ec7914f0fd324 (cited by lk-29780153-35e6-43d7-878a-aa8164d64394, lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
§ 1. Het is verboden de LPG-tank te vullen van een motorvoertuig ingeschreven in België, zo de montage van de LPG-installatie van dit motorvoertuig niet voldoet aan de voorschriften van het koninklijk besluit van 9 mei 2001 betreffende het gebruik van vloeibaar gemaakte petroleumgassen (LPG) voor de aandrijving van motorvoertuigen. Voor de naleving van deze bepalingen, kan de exploitant of zijn aangestelde vragen hem het bij het motorvoertuig horende getuigschrift, bedoeld in artikel 10 van voormeld koninklijk besluit, voor te leggen.
In het geval van bevoorradingsstations met selfservice moet dit verbod, duidelijk zichtbaar uitgehangen worden op het niveau van de verdeelzuil.
```

### flemish-vlarem-ii-1995 p-f50a3374425bce14aea75a4d (cited by lk-29780153-35e6-43d7-878a-aa8164d64394, lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
§ 2. Uitsluitend LPG-recipiënten welke zich aan boord van motorvoertuigen bevinden en dienstig zijn als brandstoftank mogen worden gevuld.
LPG-recipiënten met een inhoudsvermogen kleiner dan of gelijk aan 120 liter mogen evenwel worden gevuld mits naleving van de volgende voorwaarden:
1° de tanks zijn voorzien van voetsteunen, een vulaansluiting met dubbele terugslagklep, een gasfase-afname, een vloeistofstandaanwijzer, een veiligheidsklep en een proefkraan ter controle van de maximale vulling;
2° de tanks mogen niet worden gevuld door zelfbediening; ze mogen slechts worden gevuld door de exploitant of door een behoorlijk op de hoogte gebrachte aangestelde nadat deze er zich heeft van vergewist dat bedoelde tanks zijn voorzien van hogervermelde uitrustingen, dat de tanks de beproevingsdatum en ijkstempel voorgeschreven in artikel 5.16.4.2.1. dragen , dat de termijn van herbeproeving niet overschreden is en dat het niet gaat om tanks, die duidelijk een dichtheidsdefect of een andere abnormaliteit die een aanduiding vormt voor een risicoverhoging vertonen.
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context by lk-29780153-35e6-43d7-878a-aa8164d64394, lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (cited by lk-29780153-35e6-43d7-878a-aa8164d64394, lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-a376648d0ab0d76ba372635d (cited by lk-29780153-35e6-43d7-878a-aa8164d64394, lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.2.1. (vanaf )
Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:
1° boven de toegelaten lading te vullen;
2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften.
```

### flemish-vlarem-ii-1995 p-70b52d584cba3c1f34e5f66e (context by lk-29780153-35e6-43d7-878a-aa8164d64394, lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.4.5. (vanaf 2019-10-01)
Elektrische installatie
Onverminderd de bepalingen van artikel 5.16.1.2. zijn de volgende bepalingen van toepassing op de elektrische installatie in de inrichting:
1° het aantal elektrische apparaten in de zone van open vuurverbod moet beperkt zijn tot het strikte minimum; de beschermingsgraad van het elektrisch materieel is ten minste I.P. 44 volgens het A.R.E.I.; dit voorschrift is echter niet van toepassing op het materieel voor ontploffingsgevaarlijke ruimten;
2° de elektrische installatie moet met laagspanning gevoed worden;
3° een algemene alpolige schakelaar, steeds bereikbaar en buiten de open vuurverbodzone geplaatst, moet toelaten de elektrische installatie volledig van de verdeelzuil af te zonderen met uitzondering van een intrinsiek veilig circuit 12 of 24 volt, gebruikt voor sturingen;
4° stroomaansluitingen en looplampen mogen noch geplaatst, noch gebruikt worden op de vulplaats;
5° de elektrische uitrusting van de verdeelzuil is uitgevoerd volgens een van de beschermingswijzen vermeld in artikel artikels 106 en 107 van het Algemeen Reglement op de elektrische installaties (A.R.E.I.); het gedeelte van de verdeelzuil dat het telwerk bevat mag nochtans uitgevoerd zijn met gewoon materieel met een beschermingsgraad van tenminste I.P. 44 wanneer bedoeld gedeelte hermetisch gescheiden is van het onderste gedeelte van de zuil waar de toevoer- en tankleidingen van de brandstof zijn ondergebracht;
6° alle metalen delen van de installatie alsook de massa's van het elektrisch materieel ander dan van klasse II, zijn geaard volgens de voorwaarden voorzien in het A.R.E.I.;
7° tijdens de vulling moet een antistatische verbinding tot stand gebracht worden tussen de verdeelzuil en het motorvoertuig.
```

### flemish-vlarem-ii-1995 p-a66fb3d4a3f3b8bf0590a346 (cited by lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf, lk-9c6ff593-9532-43fa-ae55-42384157b4a2)

```text
§ 5. Indien het collectief te optimaliseren buitengebied geheel of gedeeltelijk overgaat in het collectief geoptimaliseerde buitengebied, is de noodzaak tot afkoppeling van de bestaande individuele voorbehandelingsinstallatie in het veranderde gedeelte afhankelijk van de afwateringssituatie en/of de aard van de toegepaste zuiveringstechnologie.
```

### flemish-vlarem-ii-1995 p-678f9210e70d55ef7ac663b7 (cited by lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf)

```text
§ 6. Indien het collectief te optimaliseren buitengebied geheel of gedeeltelijk overgaat in het collectief geoptimaliseerde buitengebied moeten de bestaande individuele behandelingsinstallaties voor afvalwater in het veranderde gedeelte afgekoppeld worden.
```

### flemish-vlarem-ii-1995 p-e158c327a47934320e091336 (context by lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf)

```text
ART. 4.4.3.3. (vanaf 2019-10-01 tot 2026-12-11)
```

### flemish-vlarem-ii-1995 p-1e592a5d08a38b4a0855c069 (context by lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf, lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
ART. 2.4.3.5. (vanaf 2024-10-06)
...
```

### flemish-vlarem-ii-1995 p-c26d8e280186c83daef79937 (cited by lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf, lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
ART. 4.2.1.1. (vanaf 2025-04-08)
De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:
- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;
- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,
- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2.
Zijn opgenomen in deel 6 :
- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;
- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie.
```

### flemish-vlarem-ii-1995 p-345a438ed7400b87dc66780e (context by lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf, lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
ART. 4.2.1.2. (vanaf 2025-04-08)
Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissie­grenswaarden bepaald worden in functie van de verhouding tussen de ver­schillende deelstromen.
Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.
```

### flemish-vlarem-ii-1995 p-d3232a84e527591c4ab1d78b (cited by lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf, lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
§ 4. Voor lozingen in het collectief te optimaliseren buitengebied wordt geacht aan de voorwaarden, vermeld in paragraaf 1, te zijn voldaan, als het afvalwater minstens gezuiverd wordt met een individuele voorbehandelingsinstallatie, die conform de code van goede praktijk gebouwd en uitgebaat is.
Voor het lozen van huishoudelijk afvalwater afkomstig van meer dan tien tijdelijke sanitaire installaties die geplaatst worden in openlucht bij een publiek toegankelijke inrichting, wordt het afvalwater minstens gezuiverd met een individuele behandelingsinstallatie waarvan de capaciteit is afgestemd op de aan te sluiten vuilvracht.
```

### flemish-vlarem-ii-1995 p-145abaaa1715c10dc82d591a (context by lk-67a6bba5-8b11-4c6d-bddc-728419699a71)

```text
§3. Het is verboden op hetzelfde moment een lpg-houder te vullen en een gasoliehouder of benzinehouder van hetzelfde bevoorradingsstation te vullen.
```

### flemish-vlarem-ii-1995 p-02db2e97d81049b9126f7286 (cited by lk-67a6bba5-8b11-4c6d-bddc-728419699a71)

```text
ART. 5.6.2.1.4. (vanaf 2015-06-01)
Het bevoorraden van eender welk voertuig gebeurt slechts na het stilleggen van de motoren van dit voertuig.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-78afe8f1b35fb5ef045aa0f3 (context by lk-67a6bba5-8b11-4c6d-bddc-728419699a71)

```text
ART. 5.6.2.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-20f73b464d0338049121fa9c (context by lk-67a6bba5-8b11-4c6d-bddc-728419699a71, lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
ART. 5.6.2.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-b7bb40509e778f8fc5bc94f2 (cited by lk-67a6bba5-8b11-4c6d-bddc-728419699a71, lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
§1. Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 6.5 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-ff3db7d249a093044840a689 (context by lk-67a6bba5-8b11-4c6d-bddc-728419699a71, lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
§2. Het is verboden een brandstofverdeelinstallatie voor motorvoertuigen voor de verdeling van benzine rechtstreeks onder een gebouw te plaatsen of onder de verticale projectie ervan. Een luifel wordt niet beschouwd als een gebouw.
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (context by lk-67a6bba5-8b11-4c6d-bddc-728419699a71, lk-af4c6746-9449-4849-9838-03522eb0149f)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-67a6bba5-8b11-4c6d-bddc-728419699a71, lk-af4c6746-9449-4849-9838-03522eb0149f)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-67a6bba5-8b11-4c6d-bddc-728419699a71, lk-af4c6746-9449-4849-9838-03522eb0149f)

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

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (context by lk-74675622-f358-4efd-92bc-bdebc885f8f4, lk-be0d4e74-5566-4289-8279-f42201c4ea8a, lk-da062a5b-217d-495e-bd77-e7b61fcb953d)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (cited by lk-74675622-f358-4efd-92bc-bdebc885f8f4, lk-be0d4e74-5566-4289-8279-f42201c4ea8a, lk-da062a5b-217d-495e-bd77-e7b61fcb953d)

```text
ART. 6.5.7.2. (vanaf 2025-01-01)
Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.
Na de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1.
BIJLAGE 5.17.2. (vanaf 2025-01-01)
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### flemish-vlarem-ii-1995 p-da22ed0b9544e428d3702f4d (cited by lk-74675622-f358-4efd-92bc-bdebc885f8f4, lk-be0d4e74-5566-4289-8279-f42201c4ea8a, lk-da062a5b-217d-495e-bd77-e7b61fcb953d)

```text
10° de regels, uitgegeven door de constructeurs, aanvaard door een deskundige;
11° de regels, uitgegeven door een deskundige.
In geval van onderlinge tegenstrijdigheden is de voormelde volgorde bepalend.
Van de voormelde volgorde kan alleen afgeweken worden na een gedetailleerde schriftelijke motivering van de deskundige die de controle op de bouw of prototypekeuring uitvoert. De afwijking resulteert in een systeem dat op het vlak van bodem- en grondwaterverontreiniging gelijkwaardige bescherming als de toepassing van de bovenstaande volgorde. Het attest van de motivering wordt op verzoek van de toezichthouder voorgelegd door de deskundige of de exploitant. Het attest van de motivering wordt toegevoegd aan het verslag van de controle op de bouw of aan de prototypekeuring. Een kopie van het attest wordt door de exploitant bezorgd aan de afdeling Milieu, bevoegd voor de omgevingsvergunning.
Als in een geldende constructiecode een kruisreferentie wordt gemaakt naar intussen geschrapte of gewijzigde normen, worden de vervangende normen of de meest recente normen toegepast.
Supplementaire eisen:
1° ongeacht de eisen in de constructiecode wordt de houder uitgerust met ten minste één mangat per compartiment en twee mangaten zodra de mantellengte van het compartiment meer dan 10 meter bedraagt;
2° voor een horizontale houder is geen enkel punt meer dan 5 meter verwijderd van een mangat;
3° voor verticale houders met een nominale hoogte van meer dan 10 meter wordt in een mangat onderaan in de cilindrische wand voorzien (bij dubbelwandige houders is dat dubbelwandig uitgevoerd);
4° mangaten hebben een diameter van minimaal 600 millimeter, tenzij de uitvoering van de constructie dat niet toelaat;
5° voor houders met een inhoud < 3,5 m³ mag het mangat vervangen worden door een inspectieopening met een diameter tussen 120 en 300 millimeter;
6° de supplementaire eisen zijn van toepassing op houders gebouwd vanaf 1 januari 2025.
Verder wordt in een voldoende aantal buisstukken van voldoende grote diameter voorzien voor onder meer het leegpompen, de vulling, de ontluchting, het peilen, de overvulbeveiliging, de zuig- en terugvoerleiding.
Een dubbelwandige houder is een houder die voldoet aan de toepasselijke code van goede praktijk voor de bouw van houders met dubbele wand en die beschikt over een permanent lekdetectiesysteem conform bijlage 5.17.3.
Bij dubbelwandige houders worden alle aansluitingen via het dak of de bovenste beschrijvende van de houder uitgevoerd. Het is immers weinig zinvol om een houder te voorzien van een dubbele wand als die niet bewaakt doorboord wordt onder het vloeistofniveau. Als dat niet mogelijk is (onder meer omdat de houder te hoog of de vloeistof te zwaar is of door een historische opstelling), kan een aansluiting onder het vloeistofniveau gebruikt worden. Die aansluitingen onder het vloeistofniveau moeten bewaakte doorboringen zijn. Bewaakte doorboringen zijn dubbelwandig uitgevoerd waarbij de tussenruimte wordt aangesloten op een lekdetectiesysteem van de houder of een apart lekdetectiesystem. In beide gevallen wordt in een alarmsignaal voorzien en wordt de klep in de aanzuigleiding automatisch gesloten als een lek wordt gedetecteerd.
Bij aansluitingen via het dak moet hevelwerking voorkomen worden.
Aanzuigleidingen zijn bij voorkeur de enige doorvoer onder het vloeistofniveau. Het aantal bewaakte doorvoeren onder het vloeistofniveau wordt maximaal beperkt.
Voor particuliere stookolietanks met een inhoud van minder dan 5000 kilogram worden alle openingen en aansluitingen aan de houder geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders die dienen voor verwarmingsinstallaties zonder aanzuiging, zoals kachels.
Enkele voorbeelden:
1° mangat in de zijwand
```

### flemish-vlarem-ii-1995 p-f23226341a3f3e74ef99d384 (cited by lk-74675622-f358-4efd-92bc-bdebc885f8f4, lk-be0d4e74-5566-4289-8279-f42201c4ea8a, lk-da062a5b-217d-495e-bd77-e7b61fcb953d)

```text
geldigheidsgebied van de verlenging:
datum uitbreiding van … tot
geldigheidsgebied van de uitbreiding:
datum wijziging van … tot
geldigheidsgebied van de wijziging:
6. Met deze verklaring van conformiteit wordt bevestigd dat de houder, gebouwd en onderzocht in de werkplaats in …, conform is met de volgende bepalingen van titel II van het VLAREM*:
- hoofdstuk 5.6;
- afdeling 5.17.4;
- hoofdstuk 6.5;
- bijlage 5.17.2.
( *Schrap wat niet van toepassing is.)
De constructeur, (handtekening) De deskundige, (handtekening)
Bijlagen:
- een overzichtslijst met de uitrusting en beveiligingen (lekdetectie ...) met hun verklaringen van conformiteit (als dat van toepassing is);
- een instructiehandleiding voor transport, plaatsing, onderhoud en montage.
6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op houders die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen houders die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.2, zoals van toepassing vóór 1 januari 2025.
In afwijking van het vorige lid voldoen dubbelwandige houders die vóór 1 januari 2025 gebouwd zijn, vanaf het eerstvolgende algemene onderzoek na 1 januari 2026 aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau. Als alternatief voor het bewaakt uitvoeren van doorboringen onder het vloeistofniveau kan in een inkuiping voorzien worden.
Particuliere stookolietanks met een inhoud van minder dan 5000 kilogram hoeven niet te voldoen aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau.
```

### flemish-vlarem-ii-1995 p-f5bef836f6ddc9fc88b4faa5 (cited by lk-74675622-f358-4efd-92bc-bdebc885f8f4, lk-be0d4e74-5566-4289-8279-f42201c4ea8a, lk-da062a5b-217d-495e-bd77-e7b61fcb953d)

```text
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk 1 januari 2026.
BIJLAGE 5.17.3. (vanaf 2025-01-01)
Bijlage 5.17.3. Bouw en controle van een permanent lekdetectiesysteem
1. Algemeen
Om de aangerichte schade door en het verlies van opgeslagen product te beperken, moet een lek zo vlug mogelijk worden ontdekt en is een permanente lekcontrole noodzakelijk.
Een permanent lekdetectiesysteem is een systeem dat de houder op continue basis bewaakt en een signaal geeft zodra er een lek ontstaat in de houder. Het leksignaal van lekdetectiesystemen moet akoestisch én visueel zijn en is waarneembaar op een plaats waar personen aanwezig zijn of toezicht is verzekerd.
Een kijkglas en gelijkaardige systemen (zoals vlotters en expansievaten) worden per definitie niet beschouwd als een systeem voor permanente lekdetectie.
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen, erkend in de toepasselijke (deel)domeinen.
De bouw en de controle op de bouw of prototypekeuring van alle lekdetectiesystemen voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
Voor de codes van goede praktijk die van toepassing zijn, wordt verwezen naar punt 1 van bijlage 5.17.2 en de daar aangegeven te gebruiken volgorde.
Het verkrijgen van een prototypekeuring ontslaat de constructeur niet van andere wettelijke verplichtingen.
Gezien het brand- en ontploffingsgevaar moet het lekdetectiesysteem voldoen aan de bepalingen van het Algemeen Reglement op de Elektrische Installaties (AREI).
Naast het bestendige toezicht door de exploitanten of hun aangestelden maakt het onderzoek van de goede werking van het lekdetectiesysteem deel uit van het verplichte periodieke onderzoek door de controlerende deskundigen. Bij het onderzoek kunnen ze steunen op de verder toegelichte richtlijnen voor de verschillende systemen.
Het is de taak van de constructeur en de installateur om de dikwijls moeilijk bereikbare systemen zo te ontwerpen en te bouwen dat het initiële en periodieke onderzoek op een snelle, betrouwbare en veilige manier kan verlopen zonder dat de functionaliteit ervan geschaad wordt.
Lekdetectiesystemen geven geen informatie over de staat van onderhoud van de houder of van de leidingen en sluiten de vereiste aanwezigheid van andere beveiligingen zoals de overvulbeveiliging, de kathodische bescherming, de niveaumetingen alsook een goed onderhoud niet uit.
Een lekdetectiesysteem op basis van een vloeistof, een fluïdum, in de dubbele wand van de houder is alleen toegelaten onder de volgende voorwaarden:
1° het fluïdum, waarvan de aard afhangt van het lekdetectiesysteem, mag het staal niet aantasten en mag niet stollen, zelfs niet bij de laagst mogelijke voorziene wintertemperatuur, rekening houdend met de eventuele ingraafdiepte en de plaats van het reservoir en het detectiesysteem;
2° het fluïdum is een vloeistof die door titel II van het VLAREM als niet gevaarlijk wordt beschouwd en die bodem en grondwater niet verontreinigt;
3° het fluïdum mag niet reageren met de opgeslagen vloeistof.
Bij opstelling van een houder in een zone waar geen elektriciteitsvoorziening voorhanden is, kan gebruikgemaakt worden van een lekdetectiesysteem met batterijen. In een dergelijk geval zal het lekdetectiesysteem uitgerust moeten zijn met een auditief alarm als de batterijen niet meer voldoende spanning aanleveren (low battery).
```

### flemish-vlarem-ii-1995 p-e8581e719ec0d3b64d2748f7 (context by lk-74675622-f358-4efd-92bc-bdebc885f8f4)

```text
2. Controle op de bouw van een permanent lekdetectiesysteem
2.1. De controle op de bouw van een afzonderlijk gebouwd lekdetectiesysteem
2.1.1. Voorafgaand onderzoek van het uitvoeringsdossier van een afzonderlijk gebouwd lekdetectiesysteem
Het uitvoeringsdossier bevat ten minste:
1° de naam en het adres van de constructielocatie;
2° de gebruikte constructiecode of de code van goede praktijk;
3° het beschrijvende document van alle onderdelen;
4° de constructieschets van het systeem;
5° de informatie over de chemische resistentie van de onderdelen, de temperaturen waarbij het systeem ingezet wordt, de drukken die het systeem kan weerstaan, de verwachte of berekende economische levensduur;
6° de inzetbaarheid van het systeem;
7° de resultaten van een risicoanalyse waaruit buiten de geschiktheid ook de veiligheid en de potentiële functionele afwijkingen moeten blijken;
8° een standaardgebruikshandleiding, waarin op overzichtelijke wijze de inbouw-, de gebruiks-en de onderhoudsvoorschriften zijn weergegeven;
9° de omschrijving van de methode (testprocedure) waarop door de deskundige de goede werking van het systeem initieel en periodiek onderzocht moet kunnen worden, zoals vereist in deze wetgeving;
10° eventuele technische rapporten, opgesteld door daartoe bestaande Europese instellingen, kunnen het ingediende dossier mee ondersteunen.
Het uitvoeringsdossier wordt door de deskundige geëvalueerd. De evaluatie kan supplementaire eisen bevatten.
2.1.2. Controle op de bouw
Na de goedkeuring van het uitvoeringsdossier gaat de deskundige op de plaats van de constructie over tot een controle op de bouw volgens het voorgelegde dossier.
De controle op de bouw omvat ten minste de volgende controles:
1° de controle ter plaatse van de conformiteit van het lekdetectiesysteem met het ingediende dossier;
2° de controle van de goede werking van het lekdetectiesysteem.
```

### flemish-vlarem-ii-1995 p-1bcdcfa8f9540ed1c51d8c0a (context by lk-9c6ff593-9532-43fa-ae55-42384157b4a2)

```text
ART. 4.2.8.1.1. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-ffb9c4dff1b9b58a38210178 (cited by lk-9c6ff593-9532-43fa-ae55-42384157b4a2)

```text
§ 1. In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, luiden de algemene voorwaarden voor de lozing van huishoudelijk afvalwater gelegen in het individueel te optimaliseren buitengebied of het collectief te optimaliseren buitengebied als volgt :
1° het te lozen afvalwater dat in zodanige hoeveelheden pathogene kiemen bevat dat het ontvangende water er gevaarlijk door kan worden besmet, moet ontsmet worden;
2° de pH van het geloosde water mag niet meer dan 9 of niet minder dan 6,5 bedragen;
3° het biochemisch zuurstofverbruik in vijf dagen bij 20 °C van het geloosde water mag volgende waarde niet overschrijden :
25 milligram zuurstofverbruik per liter
4° in het geloosde afvalwater mag het volgende gehalte niet overschreden worden :
60 milligram per liter voor de zwevende stoffen;
5° bovendien mag het geloosde afvalwater geen stoffen bevatten van bijlage 2C in concentraties die hoger zijn dan tien keer de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1 van dit besluit, noch alle andere stoffen, met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, voor de flora of fauna;
6° een representatief monster van het geloosde afvalwater mag geen oliën, vetten of andere drijvende stoffen bevatten in zulke hoeveelheden dat een drijvende laag op ondubbelzinnige wijze kan vastgesteld worden; in geval van twijfel, kan dit vastgesteld worden door het monster over te gieten in een schei-trechter en door vervolgens na te gaan of twee fasen gescheiden kunnen worden
7° de installatie moet lekvrij zijn, structureel stabiel, duurzaam en corrosiebestendig.
```

### flemish-vlarem-ii-1995 p-19f2b75eebb667781f6db77d (cited by lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
§ 2. Voor lozingen gelegen in een individueel te optimaliseren buitengebied wordt geacht aan de voorwaarden vermeld in paragraaf 1 te zijn voldaan indien het water minstens wordt gezuiverd door middel van een individuele behandelingsinstallatie voor afvalwater, waarvan de capaciteit is afgestemd op het aangesloten IE. Het verwijderingspercentage van deze individuele behandelingsinstallatie bedraagt minimaal 90 % voor biochemisch zuurstofverbruik en minimaal 70 % voor zwevende stoffen.
```

### flemish-vlarem-ii-1995 p-4df192fcf982a0c8c4cd7631 (cited by lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
§ 3. De inrichtingen in het individueel te optimaliseren buitengebied waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen is verleend voor de vaststelling van het definitieve zoneringsplan, moeten onmiddellijk aan de voorwaarden, vermeld in paragraaf 1 en 2, voldoen, tenzij het anders vermeld is in het gebiedsdekkend uitvoeringsplan. Als er voorzien is in een bestaande individuele behandelingsinstallatie vóór het definitieve zoneringsplan is vastgesteld, wordt er geacht voldaan te zijn aan de voorwaarden, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-c444b89cb826f3da222a769a (context by lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
§1. De exploitant van een tankenpark houdt op oordeelkundige plaatsen in de inrichting een dossier ter beschikking van de bevoegde brandweer met ten minste de volgende gegevens:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° een plan van het tankenpark en de toegangswegen;
2° een beschrijving van de brandbestrijdingsmiddelen met aanduiding ervan op een plan;
3° een beschrijving van de opgeslagen producten met de voornaamste fysische en chemische eigenschappen (gevarenkaarten) met indien van toepassing de vermelding van de indeling volgens de CLP-verordening, van het UN- nummer en van de ADR-code;
4° het waterinhoudsvermogen van de houders;
5° de samenstelling van de eventuele eigen brandweerdienst.
Elke andere evenwaardige manier van informatieverstrekking is toegelaten mits het akkoord van de toezichthouder en van de bevoegde brandweer.
```

### flemish-vlarem-ii-1995 p-874aba393bb5bf67bb21fab4 (cited by lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
ART. 5.6.2.1.2. (vanaf 2015-06-01)
Met behoud van de toepassing van de voorschriften van dit besluit, worden de nodige maatregelen getroffen om het morsen van vloeibare brandstoffen, verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
In geval van een incident worden onmiddellijk doeltreffende maatregelen getroffen om de verspreiding van vloeibare brandstoffen te voorkomen.
```

### flemish-vlarem-ii-1995 p-d8bdc4b891ce8b874cbec670 (context by lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
ART. 5.6.2.1.3. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-521422fd200c1c2bbc84c1ed (context by lk-be0d4e74-5566-4289-8279-f42201c4ea8a, lk-da062a5b-217d-495e-bd77-e7b61fcb953d)

```text
veiligheidsfactor:
afminderingsfactoren:
ontwerptemperatuur:
ontwerpdruk:
ontwerpdichtheid:
4. Deze houder is gebouwd conform het prototypekeuringsverslag nr. …, afgeleverd door de bevoegd deskundige of milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen (naam en erkenningsnummer en eventueel naam controleorgaan):
originele aanvangsdatum:
originele einddatum:
Het geldigheidsgebied van het model van de houder waarvoor de prototypekeuring is toegekend:
constructiecode:
type (horizontaal of verticaal, enkel- of dubbelwandig, rechthoekig of cilindrisch, type bodem en dak, type ondersteuning, boven- of ondergronds):
toegestane totale afmetingen:
toegestane minimale/maximale nominale inhoud:
maximale ontwerpdichtheid:
maximale ontwerpdruk:
materiaal:
toegelaten producten:
opstelling (binnen of buiten):
5. Wijzigingen/verlengingen/uitbreidingen van het geldigheidsgebied:
datum verlenging van ... tot
```

### flemish-vlarem-ii-1995 p-21a789b4f2f0ea78fa7f8745 (context by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
§ 3. De exploitant van het bevoorradingsstation moet een bevoegd persoon zijn, volledig op de hoogte van de exploitatie van het bevoorradingsstation en van de maatregelen die te nemen zijn, in geval er zich een incident voordoet. De exploitant moet zich ervan verzekeren dat zijn aangestelde eveneens aan deze eisen beantwoordt.
Bij een lpg-station moet de exploitant of zijn aangestelde tijdens de bedrijfsuren in het bevoorradingsstation bestendig aanwezig zijn en zelf de vuloperaties verrichten of toezicht houden vanuit de controlecabine.
Bij een niet publiek toegankelijk bevoorradingsstation moet de exploitant of zijn aangestelde tijdens de bedrijfsuren van het bevoorradingsstation aanwezig zijn in de ingedeelde inrichting of activiteit en zelf de vuloperaties verrichten of toezicht hierop houden, maar de aanwezigheid van een controlecabine is niet verplicht. Toezicht tijdens de vuloperaties is niet vereist als werknemers een gepaste opleiding hebben genoten.
```

### flemish-vlarem-ii-1995 p-ba11f56aec238238b457aeb8 (context by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.3.1. (vanaf )
Vulpost
```

### flemish-vlarem-ii-1995 p-cd95106dffec1588818dde70 (context by lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa)

```text
§8. Het aanbrengen van iedere wijziging aan de houder en het lassen van bijhorigheden op de houder moeten aan de voorafgaande toestemming van een erkende milieudeskundige onderworpen worden.
```

### flemish-vlarem-ii-1995 p-5e6c12d37dc06a8a44cb0ee7 (cited by lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa)

```text
ART. 5.17.3.3.16. (vanaf 2017-02-23)
Inbedrijfstelling van de opslagplaatsen
De opslagplaatsen mogen niet in bedrijf gesteld worden alvorens de exploitant in het bezit is van een verslag, opgesteld door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat de opslagplaats voldoet aan de voorschriften van dit besluit alsmede aan de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
De exploitant houdt het attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-5aaf83faa9b0096411424869 (cited by lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa)

```text
ART. 5.17.3.3.17. (vanaf 2017-02-23)
Bestaande opslagplaatsen
De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:
1° de houder draagt de volgende identificatiemerken: nummer, maximum dienstdruk, proefdruk, letter E gevolgd door de datum van de proef en door de ijkstempel van de erkende milieudeskundige; deze merken worden er ten laatste ter gelegenheid van het eerste onderzoek van de erkende milieudeskundige op aangebracht, tenzij de houder reeds bij de bouw door een erkend milieudeskundige werd nagezien en voorzien is van de voormelde letter E gevolgd door de datum van de proef en de ijkstempel van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen; dit eerste onderzoek moet ten laatste binnen de termijnen, vermeld in artikel 5.17.3.3.8, na de datum van inwerkingtreding van dit besluit plaatshebben;
2° het onderzoek, vermeld in punt 1°, omvat:
a) het nazicht van de naleving van de voorschriften van dit besluit en van de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit;
b) het nazien van de veiligheidstoestellen;
c) het onderzoek van de houder om zich ervan te verzekeren dat hij voldoende veiligheidswaarborgen biedt;
3° met het oog op dat eerste onderzoek bezorgt de eigenaar van de houder aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen alle documenten die het mogelijk kunnen maken over de veiligheid van de houders te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de houder en tot elke andere controle die hij nodig acht; ter gelegenheid van dat onderzoek stelt de milieudeskundige een verslag op met zijn vaststellingen betreffende de naleving van de reglementaire voorschriften en van de opgelegde voorwaarden; hij bepaalt in dat verslag de termijn gedurende dewelke, naar zijn mening, de houder nog veilig kan gebruikt worden voordat hij aan een nieuw onderzoek moet onderworpen worden;
4° de exploitant houdt het eventuele attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-057439a9494883b3b4b750ab (context by lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa)

```text
ART. 5.17.3.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-aebfeaa35e2e35ad48ad398b (cited by lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa)

```text
§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bb132bcccdcf5aa0f9698a4a (cited by lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa)

```text
§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen.
```

### flemish-vlarem-ii-1995 p-fe78480dc4a2bd4933e81a44 (context by lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa)

```text
ART. 5.17.3.3.2. (vanaf 2015-06-01)
Inrichting opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-a1634b1c944b114de6e20a7b (context by lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa)

```text
ART. 5.17.4.1.4. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-898beabcb97888fa6bf65810 (context by lk-da062a5b-217d-495e-bd77-e7b61fcb953d)

```text
[image]
2° doorvoer onder vloeistofniveau
[image]
Als verplaatsbare recipiënten worden ingezet als vaste houder (de houder wordt bijgevuld op de plaats van gebruik en in een hoeveelheid die het dagverbruik overschrijdt), worden ze beschouwd als vaste houder en voldoen ze aan de eisen van deze bijlage.
2. De controle van een afzonderlijk gebouwde houder
2.1. Voorafgaand onderzoek van het uitvoeringsdossier van een afzonderlijk gebouwde houder
Het uitvoeringsdossier bevat ten minste:
1° de naam en het adres van de constructielocatie;
2° de gegevens van de houder (totale afmetingen, alle belastingen die van toepassing zijn);
3° de voorgestelde constructiecode en de bijbehorende berekeningen;
4° de veiligheidsinformatiebladen en de technische fiches van de producten die opgeslagen moeten worden, of hun generieke inherente chemische eigenschappen, waarvoor de houder initieel ontworpen en berekend wordt;
5° de berekende of verwachte economische levensduur;
6° de vormgevingstechnieken;
7° het gedetailleerde constructieplan met alle las- of laminaatdetails;
8° het beschrijvende document met de vermelding van de lasmethodes, lasserkwalificaties, lasseroperatoren en lamineerderscertificaten die van toepassing zijn;
9° het beschrijvende document met alle gebruikte materialen, inclusief toevoegmaterialen, dichtingen en isolatie (als dat van toepassing is), waarbij de overeenkomstige materiaalcertificaten gevoegd moeten worden (norm, nuance en graad);
10° de resistentie van de gebruikte materialen, toevoegmaterialen, dichtingen en isolatie ten opzichte van het product dat opgeslagen moet worden;
11° het certificaat van UV-bestendigheid (als dat van toepassing is);
12° een beschrijvende lijst van ten minste de werkdrukken van de voorziene veiligheidsuitrustingen, zoals lekdetectie, overvulbeveiliging, gaswasser, over- en onderdrukventielen, vlamoverslag, peilmeting;
13° voor houders met een bekleding (in- of uitwendig) het beschrijvende document met vermelding van:
```

### flemish-vlarem-ii-1995 p-dd548b7f4e9e67fabc22086b (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART. 5.6.1.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.6.1.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of in een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-76b9ca247a2b39a0f7d2e1a3 (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART. 5.6.1.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-2caa81e28b60f75ad2e528ad (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-38d0ed5c817b306df9cbf997 (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§4. Met behoud van de toepassing van de bijzondere voorwaarden die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° een kathodische bescherming die voldoet aan deze afdeling ;
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2 | 1 augustus 1998 | 1 augustus 2000
Brandbare vloeistoffen | 3 | 1 augustus 1999 | 1 augustus 2001
```

### flemish-vlarem-ii-1995 p-21b3ce47e643b0f82c0add35 (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§5. Voor bestaande houders voor opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-42198dc15b86f54f16453870 (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-1c7e271f764e626da1757b8b (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART. 5.17.4.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.17.4.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de voormelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit besluit, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-4c4f21627c46eacc47da6b28 (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART. 5.17.4.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1c168efe819523938ba2b3a0 (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-vlarem-ii-1995 p-f49ea190a66ab053235f03ab (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§5. Met behoud van de toepassing van de bijzondere voorwaarden die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° een kathodische bescherming die voldoet aan dit hoofdstuk;
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1999 | 1 augustus 2001
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2003 | 1 januari 2005
```

### flemish-vlarem-ii-1995 p-435c3cb5be66d57deba089f5 (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§6. Voor bestaande houders voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:
1° minder dan 5000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;
2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-99891934c77ec615385ddb73 (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-f8b411ef5992fafcf2d2afc2 (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART. 5.6.1.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-d6672cf9ac46a2a5c0f41392 (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART. 5.17.4.2.12. (vanaf 2025-01-01)
```

