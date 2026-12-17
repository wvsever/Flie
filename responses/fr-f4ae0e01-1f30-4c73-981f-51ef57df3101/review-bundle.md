# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 12.0,
  "detail": "run by the remote factory executor at 5b77f567d365536751b2f82987f8dd9d89538afe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.9,
  "detail": "run by the remote factory executor at 5b77f567d365536751b2f82987f8dd9d89538afe"
 }
]
```

## lk-3b8f2802-b851-4e55-ae2e-dfe10ca5996e

- inputSha256: `8186e3bd9490d3202e8b9fff93aceb34ffb20f447865cf0c5673e32fecec17d7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7abf0e23b10167dd5dc7bc9d (context), flemish-vlarem-ii-1995/p-289d867657cab1272989c706 (cited), flemish-vlarem-ii-1995/p-e872bc5ad56faa5f66ccaa4a (context), flemish-vlarem-ii-1995/p-4d8f89ef210a60fe8f60955c (context), flemish-vlarem-ii-1995/p-f67b1b72466299ee76c7dfcf (cited), flemish-vlarem-ii-1995/p-e244beb9f3fef8b905e11fde (cited), flemish-vlarem-ii-1995/p-3b6eb2091abb4b9ad952583e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3b8f2802-b851-4e55-ae2e-dfe10ca5996e","kind":"obligation","title":"VLAREM archived swimming pool quays and barefoot floors","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-289d867657cab1272989c706","versionStart":"2019-10-01","quote":"§ 1. Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de akte van de melding, wordt het bad volledig omringd door een kade die minstens 1,5 meter breed is."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f67b1b72466299ee76c7dfcf","versionStart":"2019-10-01","quote":"§ 4. De kaden zijn zo aangelegd dat het water daarvan niet in het bad, noch in het zuiveringscircuit terechtkomt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f67b1b72466299ee76c7dfcf","versionStart":"2019-10-01","quote":"Het water wordt afgevoerd via een voldoende aantal afvoerpunten die zo zijn gebouwd dat stilstaand water voorkomen wordt."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f67b1b72466299ee76c7dfcf","versionStart":"2019-10-01","quote":"Die turbiditeit mag bij zwembaden en therapiebaden maximaal 0,5 NTU bedragen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e244beb9f3fef8b905e11fde","versionStart":"2019-10-01","quote":"zijn alle vloeren waarop blootsvoets wordt gelopen, vervaardigd uit slipwerend, gemakkelijk afwasbaar materiaal waaraan de bezoekers zich niet kunnen verwonden."}],"actor":{"text":"Operator of a swimming pool.","evidenceIds":["e1"]},"action":{"text":"Surround the pool with a quay at least 1.5 m wide, lay quays so their water does not reach the pool or treatment circuit, with enough drains to prevent standing water, and use slip-resistant washable floors where people walk barefoot.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"If quays do not meet the drainage conditions, cleaning water goes through a three-way valve and turbidity is added to the monthly analysis.","evidenceIds":["e4"]}],"exceptions":[{"text":"The quay width and floor material apply unless the permit or acknowledgement of notification states otherwise.","evidenceIds":["e1","e5"]}],"quantities":[{"text":"Quay at least 1.5 m wide.","evidenceIds":["e1"]},{"text":"Turbidity maximum 0.5 NTU in that fallback case.","evidenceIds":["e4"]}],"limitations":["Section 5.32.8 applies to classified fixed baths and swimming facilities; the obligations fall on the operator. A builder or renovator of a pool is named here only as the party likely to execute the design, which the text does not state.","Archived VLAREM II consolidation only (source SHA-256 1acee144…); the passage carries the marker 'vanaf 2019-10-01' but no verified end date, and VLAREM II has been amended many times since. Verify the current consolidated text, authentic publication in the Belgisch Staatsblad, the classification rubric and any permit-specific conditions before use.","Research proposition rejected by Fable; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-490aa784-1895-4359-9150-e388e165644e

- inputSha256: `f93e7102755afd866b5ee0f40b3f9653f8beb87ee2168f97d3184f803149bd4a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e244beb9f3fef8b905e11fde (context), flemish-vlarem-ii-1995/p-3b6eb2091abb4b9ad952583e (cited), flemish-vlarem-ii-1995/p-b81584d7869012bf7a32a307 (context), flemish-vlarem-ii-1995/p-0d75b3798626c10899097735 (cited), flemish-vlarem-ii-1995/p-65331f9174ea15c27d701534 (cited), flemish-vlarem-ii-1995/p-8a6ea0de09753d2e21ee1660 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-490aa784-1895-4359-9150-e388e165644e","kind":"obligation","title":"VLAREM archived swimming facility changing cabins, toilets and showers","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3b6eb2091abb4b9ad952583e","versionStart":"2019-10-01","quote":"De omkleedcabines zijn vervaardigd uit niet-wateropslorpend, gemakkelijk afwasbaar materiaal waaraan de bezoekers zich niet kunnen verwonden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3b6eb2091abb4b9ad952583e","versionStart":"2019-10-01","quote":"Bij de overdekte zwembaden en overdekte natuurlijke zwembaden zijn de omkleedcabines en kleedkamers van het wisseltype zodat de geschoeide en ongeschoeide zone van elkaar gescheiden zijn."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0d75b3798626c10899097735","versionStart":"2019-10-01","quote":"2° vanaf 1 oktober 2022 zijn alle toiletten in de ongeschoeide zone van het hangtype, dus bevestigd tegen de muur van de toiletruimte;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0d75b3798626c10899097735","versionStart":"2019-10-01","quote":"4° de vloer van de sanitaire voorzieningen heeft een helling van 1 tot en met 2% waardoor het afvalwater naar een afvoer wordt geleid die verbonden is met de lozingsinrichting;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65331f9174ea15c27d701534","versionStart":"2019-10-01","quote":"De stortbaden zijn voorzien van water met aangepaste temperatuur, afkomstig van een warmwaterinstallatie met water van ten minste 60° C. Het mengventiel is in de onmiddellijke nabijheid van het stortbad geplaatst."}],"actor":{"text":"Operator of a swimming pool.","evidenceIds":["e1"]},"action":{"text":"Build changing cabins from non-absorbent washable material, of the pass-through type in indoor pools, use wall-hung toilets in the barefoot zone, slope sanitary floors 1 to 2% to a drain, and supply showers from a hot-water installation of at least 60 °C with a mixing valve close to the shower.","evidenceIds":["e1","e2","e3","e4","e5"]},"exceptions":[{"text":"If separate toilets per zone or the floor slope cannot be achieved, a hygiene plan approved by the public health department applies instead.","evidenceIds":["e4"]}],"timing":[{"text":"Wall-hung toilets in the barefoot zone from 1 October 2022.","evidenceIds":["e3"]}],"quantities":[{"text":"Sanitary floor slope 1 to 2%.","evidenceIds":["e4"]},{"text":"Hot water at least 60 °C.","evidenceIds":["e5"]}],"limitations":["Section 5.32.8 applies to classified fixed baths and swimming facilities; the obligations fall on the operator. A builder or renovator of a pool is named here only as the party likely to execute the design, which the text does not state.","The exception for indoor pools permitted before 1 October 2014 and therapy baths (no pass-through cabins if an approved separated zone exists) is in the same passage but not quoted.","Archived VLAREM II consolidation only (source SHA-256 1acee144…); the passage carries the marker 'vanaf 2019-10-01' but no verified end date, and VLAREM II has been amended many times since. Verify the current consolidated text, authentic publication in the Belgisch Staatsblad, the classification rubric and any permit-specific conditions before use.","Research proposition rejected by Fable; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-56addd26-6b01-4c80-818b-7189f8a63b81

- inputSha256: `9895e0fa1f3b883b4ad1b31a214ec0c85a8e1c1cc105e7c75a5575ddd0bebb63`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-493a6b33b23bdf5faafde7c8 (context), flemish-vlarem-ii-1995/p-75035c62b8fc103f302833cb (cited), flemish-vlarem-ii-1995/p-c39b3e5a7333f1363803ac9a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-56addd26-6b01-4c80-818b-7189f8a63b81","kind":"obligation","title":"VLAREM archived swimming pool building changes reported to the health inspectorate","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-75035c62b8fc103f302833cb","versionStart":"2019-10-01","quote":"De exploitant meldt de volgende informatie aan de afdeling, bevoegd voor het toezicht op de volksgezondheid:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-75035c62b8fc103f302833cb","versionStart":"2019-10-01","quote":"4° alle bouwtechnische veranderingen, ook als die intern worden doorgevoerd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-75035c62b8fc103f302833cb","versionStart":"2019-10-01","quote":"De exploitant is ook verplicht om elke wijziging van de inrichting drie maanden vooraf ter goedkeuring voor te leggen aan en te bespreken met de afdeling, bevoegd voor het toezicht op de volksgezondheid"}],"actor":{"text":"Operator of a bath or swimming facility.","evidenceIds":["e1"]},"action":{"text":"Report all building-technical changes, even internal ones, to the public health supervision department, and submit every change of the facility for approval three months in advance.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Three months before the change.","evidenceIds":["e3"]}],"limitations":["Section 5.32.8 applies to classified fixed baths and swimming facilities; the obligations fall on the operator. A builder or renovator of a pool is named here only as the party likely to execute the design, which the text does not state.","This duty is without prejudice to the environmental permit procedure referred to in the same passage. For a contractor it may matter as a planning lead time, which the text does not say.","Archived VLAREM II consolidation only (source SHA-256 1acee144…); the passage carries the marker 'vanaf 2019-10-01' but no verified end date, and VLAREM II has been amended many times since. Verify the current consolidated text, authentic publication in the Belgisch Staatsblad, the classification rubric and any permit-specific conditions before use.","Research proposition rejected by Fable; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-60220648-7111-4b3f-9a08-177ee1de28d3

- inputSha256: `3acc5cb53ee61615134c417229d93027ae6e0f5c35b20caec9da2152bc5d3b99`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-167dd16973c32b1952423b53 (context), flemish-vlarem-ii-1995/p-6f775a7b1c80c98cd68b276e (cited), flemish-vlarem-ii-1995/p-f310dbebf20a37d195126ee6 (context), flemish-vlarem-ii-1995/p-92c48c0277048e78c9669cc4 (context), flemish-vlarem-ii-1995/p-8c8f264b015cb7b2bd2c8552 (cited), flemish-vlarem-ii-1995/p-08645563aae154394cb7c3be (context)

```json
{"schemaVersion":"1.1.0","id":"lk-60220648-7111-4b3f-9a08-177ee1de28d3","kind":"reference","title":"VLAREM II art. 5.29.0.12: the storage of scrap metal classified under rubric 29.6 of the classification list must meet the criteria of Regulation (EU) No 333/2011 on when certain types of scrap metal cease to be waste under Directive 2008/98/EC","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f775a7b1c80c98cd68b276e","versionStart":"2013-09-20","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in subru-briek 20.2 en rubriek 29 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c8f264b015cb7b2bd2c8552","versionStart":"2019-10-01","quote":"De opslag van schroot, ingedeeld in rubriek 29.6 van de indelingslijst, moet voldoen aan de criteria, vermeld in verordening (EU) nr. 333/2011 tot vaststelling van criteria die bepalen wanneer bepaalde soorten metaalschroot niet langer als afval worden aangemerkt overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad."}],"actor":{"text":"Operator of a scrap-metal storage classified under rubric 29.6.","evidenceIds":["e1","e2"]},"action":{"text":"Store the scrap in accordance with the criteria of Regulation (EU) No 333/2011.","evidenceIds":["e2"]},"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)' but the archive records no effective dates and holds several historical versions. Force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","The scope article 5.29.0.1 § 1 (archive version 'vanaf 2013-09-20', outside this batch) was read as context. Rubric 29.6 thresholds, and whether a construction or demolition company's metal skips or yard storage fall under it rather than under waste rules, were not checked. Regulation 333/2011 itself was not read; this proposition only records the cross-reference.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000009

- inputSha256: `78fe89e3cef3260a8e3c0db6ff06904bc55d0ce283429f4c74c3a6aebafc182d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-da61c8f00bf927f7bcbc6c11 (context), flemish-vlarem-ii-1995/p-c462901c78f480a5c0c5d1bb (cited), flemish-vlarem-ii-1995/p-e48b40d80accd9d9809b12ba (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000009","kind":"obligation","title":"VLAREM archived smog emission mitigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c462901c78f480a5c0c5d1bb","quote":"Maatregelen bij smog\nGedurende de periodes van wegens ongunstige meteorologische omstandigheden tijdelijk verhoogde luchtverontreiniging dient de exploitant van een in artikel 4.4.5.1. bedoelde inrichting alle mogelijke maatregelen te treffen om de emissies van verontreinigende stoffen maximaal te beperken. Deze maatregelen zullen inzonderheid betrekking hebben op:\n1° de tijdelijke beperking van produktieprocessen alsook van verbrandingsprocessen die aanleiding geven tot bedoelde emissies;\n2° de tijdelijke overschakeling naar zwavelarme brandstof en zo mogelijk naar aardgas als brandstof;\n3° de tijdelijke opschorting van uitstelbare luchtverontreinigende activiteiten;\n4° het uitstellen van het opstarten van bepaalde processen wanneer dit met een extra emissie zou gepaard gaan."}],"actor":{"text":"Operator of installation referred to in article 4.4.5.1.","evidenceIds":["e1"]},"action":{"text":"Take all possible measures to minimise pollution emissions during temporary elevated pollution.","evidenceIds":["e1"]},"conditions":[{"text":"Unfavourable meteorological conditions and elevated air pollution.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000030

- inputSha256: `ce6ccaef0c3615bf218e4ac185ee8e89186720f330825c8c06ec1e95cf2fccf4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3b91de74d0deebbff439b449 (context), flemish-vlarem-ii-1995/p-f8f7015df33a2b48f3c79199 (cited), flemish-vlarem-ii-1995/p-8dcdf78ef133e1eddc58e6b9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000030","kind":"obligation","title":"VLAREM archived solvent vapour pipe construction","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8f7015df33a2b48f3c79199","quote":"§ 2. Leidingen die tetrachlooretheendampen kunnen bevatten, moeten gasdicht zijn uitgevoerd en van een materiaal zijn dat bestand is tegen tetrachlooretheen­dampen."}],"actor":{"text":"Party responsible for pipes that may contain tetrachloroethylene vapours.","evidenceIds":["e1"]},"action":{"text":"Construct gas-tight pipes from material resistant to the vapours.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000031

- inputSha256: `a800c7c9dec16c3a48be1d950a6ad901c79530449b68d37e97d14e90d9a70915`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8dcdf78ef133e1eddc58e6b9 (context), flemish-vlarem-ii-1995/p-a2194a96fb76d17f33f682f5 (cited), flemish-vlarem-ii-1995/p-d22c8a5d97dfd38b3af9aef5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000031","kind":"obligation","title":"VLAREM archived solvent room floor construction","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a2194a96fb76d17f33f682f5","quote":"§ 4. De vloer van lokalen waar oplosmiddel in vloeiba­re vorm aanwezig is, moet vloeistofdicht en oplosmid­delbestendig uitgevoerd worden."}],"actor":{"text":"Party responsible for rooms containing liquid solvent.","evidenceIds":["e1"]},"action":{"text":"Construct liquid-tight solvent-resistant floors.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000038

- inputSha256: `f06a8a3792243e0fd3053e6863220ef8a1f7aacecbbfec42fbdc74221b1d9787`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-38b42e13efe236bb00adf26d (context), flemish-vlarem-ii-1995/p-6c0c44f70b638d2bda51e66a (cited), flemish-vlarem-ii-1995/p-d99a6a99e265fb17ef1541c8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000038","kind":"exception","title":"VLAREM archived specific waste installation weighbridge exception","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6c0c44f70b638d2bda51e66a","quote":"§ 1. In afwijking van artikel 5.2.1.2 is geen weegbrug vereist."}],"actor":{"text":"Installation covered by article 5.2.2.11.2.","evidenceIds":["e1"]},"action":{"text":"No weighbridge required by derogation from article 5.2.1.2.","evidenceIds":["e1"]},"conditions":[{"text":"Only the installation within the cited section.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000039

- inputSha256: `2acda45050b552bb4408e08f9519ac6ad63e92da8eef4c2265b98f17591e9abf`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6c0c44f70b638d2bda51e66a (context), flemish-vlarem-ii-1995/p-d99a6a99e265fb17ef1541c8 (cited), flemish-vlarem-ii-1995/p-26b4706558ad9e766113f6a4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000039","kind":"obligation","title":"VLAREM archived specific waste installation work plan","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d99a6a99e265fb17ef1541c8","quote":"§ 2. In afwijking van artikel 5.2.1.3 moet het werk­plan enkel omvatten:\n1° de organisatie van de aanvoer van de afvalstoffen;\n2° de organisatie van de verwerking van de aange­voer­de afvalstoffen;\n3° de organisatie van de afvoer van de afvalstoffen;\n4° de verwerkingswijze van de aangevoerde afval­stoffen indien de inrichting (tijdelijk) buiten werking is;\n5° de maatregelen voor het opvangen van ongewenste neveneffecten en het voorkomen van de hinder."}],"actor":{"text":"Installation covered by article 5.2.2.11.2.","evidenceIds":["e1"]},"action":{"text":"Work plan covers incoming, processing and outgoing waste, downtime handling, and unwanted effects and nuisance measures.","evidenceIds":["e1"]},"conditions":[{"text":"Derogation from general work-plan article 5.2.1.3.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000040

- inputSha256: `8cfda4a448188fffaaec67369a0765f0b15fc7ea5ffa99fc84a4a1facde75df8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d99a6a99e265fb17ef1541c8 (context), flemish-vlarem-ii-1995/p-26b4706558ad9e766113f6a4 (cited), flemish-vlarem-ii-1995/p-ce872b994cf919620b8eee9b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000040","kind":"exception","title":"VLAREM archived specific waste installation sign exception","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-26b4706558ad9e766113f6a4","quote":"§ 3. In afwijking van artikel 5.2.1.5, § 1, moet geen uithangbord worden voorzien. (ing. B.V.R. 19 januari 1999, art. 64, I: 1 mei 1999)]"}],"actor":{"text":"Installation covered by article 5.2.2.11.2.","evidenceIds":["e1"]},"action":{"text":"No sign required by derogation from article 5.2.1.5 §1.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000048

- inputSha256: `d4186a5c97c46d0d82f5bf29f672cf3356acb9e31b7db557a92c5731cfc2031c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-fc026732957521ad150359ac (context), flemish-vlarem-ii-1995/p-942ebcec335f664339c7979d (cited), flemish-vlarem-ii-1995/p-5b77dd987ded557b1e8e7b5e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000048","kind":"obligation","title":"VLAREM archived suitable filling and emptying equipment","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-942ebcec335f664339c7979d","quote":"§ 3. Het vullen of het ledigen van de reservoirs dient te gebeuren op een gepaste wijze en met geschikt gereed­schap."}],"actor":{"text":"Party filling or emptying covered reservoirs.","evidenceIds":["e1"]},"action":{"text":"Use appropriate method and suitable tools.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000062

- inputSha256: `8e59aa4bdf3f531d4c3f525528acba9bc7d8bc2e6191aa2c6eb5a2d586cfaddb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-22904489296422b7d89fa577 (context), flemish-vlarem-ii-1995/p-c395c8694dcac9c2a6d46084 (cited), flemish-vlarem-ii-1995/p-cc1edb91d0521585de39fe60 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000062","kind":"exception","title":"VLAREM archived Specific waste installation weighbridge and register","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c395c8694dcac9c2a6d46084","quote":"In afwijking van de algemeen geldende voorwaarden voor inrichtingen voor de verwerking van afvalstoffen, is geen weegbrug vereist en worden in het register enkel ingeschreven de gegevens inzake de afge-voerde afvalstoffen en de ondervonden moeilijkheden en storingen, waarnemingen, metingen en andere inlichtingen betreffende de uitbating van de inrichting."}],"actor":{"text":"Operator of installations covered by this article","evidenceIds":["e1"]},"action":{"text":"Apply the stated weighbridge exemption and restrict the register to specified outgoing waste and operational events.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000063

- inputSha256: `8c964de35fd4e3a26b4f48756e38ff75fb9f1fba62354ff630d475a481f9ecd7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-920af34b715216ac1b42a88e (context), flemish-vlarem-ii-1995/p-c0d6eef07e76494cc1a9a898 (cited), flemish-vlarem-ii-1995/p-11f2cb39cdf57584964c7aad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000063","kind":"exception","title":"VLAREM archived Specific waste facility weighbridge exemption","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c0d6eef07e76494cc1a9a898","quote":"In afwijking van de algemeen geldende voorwaarden voor de verwerking van afvalstoffen, is geen weegbrug vereist. (ing. B.V.R. 12 december 2003, art. 17, I: 13 februari 2004) ]"}],"actor":{"text":"Operator covered by article 5.2.3bis.3.4","evidenceIds":["e1"]},"action":{"text":"Apply the stated weighbridge exemption.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000066

- inputSha256: `277f0b2133828bcbf601d45b3246e5b75443e051736c528f29644789a57fbfab`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6b41eed069b5a47e27bb2daf (context), flemish-vlarem-ii-1995/p-65b8aee2c5415ac26efb8617 (cited), flemish-vlarem-ii-1995/p-a765cae28d7dca486c734bce (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000066","kind":"obligation","title":"VLAREM archived White lead manufacture exposure controls","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65b8aee2c5415ac26efb8617","quote":"Onverminderd de verbodsbepalingen van artikel 5.4.1.3., § 2 is het berei­den van loodwit onder­wor­pen aan de volgende voorwaar­den:\n1° het smelten van het lood moet gebeuren in een afzonderlijk uit­slui­tend daartoe bestemd lokaal; de smeltverrichtin­gen mogen uitslui­tend gebeuren onder een mechani­sche rookvang die de dampen en nevels naar een filterinstal­latie afvoert; tij­dens het aftappen van het gesmolten lood moet de opening in deze rook­vang beperkt zijn tot het voor de uitvoe­ring van de ver­rich­tin­gen strikt nood­zake­lijke; deze opening moet verder maximaal volledig gesloten worden gehouden;\n2° de nodige maatregelen dienen getroffen om te ver­mijden dat het wegnemen van de roosters, de plaatjes of de mest het minste stof zou veroorzaken; indien nodig zullen deze roos­ters, plaatjes of elk mestbed hiertoe op voldoen­de wijze bevochtigd wor­den;\n3° het manueel afkloppen, afbijten en zeven is ver­bo­den; vanaf het afbijten van de roosters tot na het einde van het verbrij­zelen met water, moet het lood­wit volledig machinaal worden gemanipu­leerd;\n4° de loodwitbroodjes moeten machinaal verbrijzeld worden en de verbrijzel-, maal- en builtoestellen dienen derwijze opge­steld dat het loodwit automatisch van het een in het ander toestel komt; deze toestellen dienen eveneens in een afzonder­lijk uitsluitend daar­toe be­stemd lokaal opgesteld; de niet in het water gedompel­de machina­le bijt- of verbrijzeltoestellen alsmede de maal- en buil­toestellen moeten voorzien zijn van goed dicht­ge­sloten metalen bekledingen welke verbonden zijn met een voldoende krachtige stofafzuigingsin­stalla­tie, derwij­ze geplaatst dat de emissies van loodhou­dend stof naar een filter­installa­tie worden afgevoerd; voor­melde toe­stel­len mogen slechts geopend worden na volledige neerslag van het poeder­ach­tige stof;\n5° het verpakken van droog loodwit mag uitsluitend machinaal gebeuren en moet derwijze geschieden dat hoege­naamd geen stof kan ontsnappen;\n6° het loodwitpoeder mag enkel machinaal in de laad­trechter van de pletma­chine met olie gebracht wor­den, derwijze dat er hoegenaamd geen stof kan ont­staan; deze trechter dient voor­zien van een bekle­ding verbon­den met een stofafzuigingsinstal­la­tie aangeslo­ten op een filter­installatie;\n7° het mengen van het droog lood met de olie alsook de eerste ver­brij­zelverrichtin­gen moeten in een vol­komen dicht gesloten toestel ge­schieden; vanuit dit toestel moet de loodwitdeeg automa­tisch naar de ver­schillende pletrollen worden gevoerd."}],"actor":{"text":"Operator manufacturing white lead","evidenceIds":["e1"]},"action":{"text":"Observe applicable prohibitions and specified enclosure, ventilation, dust-control and handling requirements.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000080

- inputSha256: `6aff6bfb948f19914b2e9f5a6bf35d94dfddbce80d070ecad1c5d0772e73731e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9dfd5d12b23e6660fa17a96d (context), flemish-vlarem-ii-1995/p-1903b3e10d05693196fafb05 (cited), flemish-vlarem-ii-1995/p-cb44e01636a65d6f97dae455 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000080","kind":"obligation","title":"VLAREM archived Waste gas capture and chimney dispersion","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1903b3e10d05693196fafb05","quote":"De afvalgassen dienen op de plaats waar ze ontstaan opgevangen en, na de eventueel noodzakelijke zuivering ter naleving van de van toepassing zijnde emissie- en immissievoorschriften, in de omgevings-lucht geloosd via een schoorsteen. Deze schoorsteen dient voldoende hoog te zijn met het oog op een vanuit milieu-oogpunt en voor de volksgezondheid voldoende spreiding van de geloosde stoffen. De minimumhoogte dient bepaald overeenkomstig het schoorsteenhoogteberekeningssysteem zoals bepaald in art. 4.4.2.3. van dit besluit."}],"actor":{"text":"Operator of installation within the provision","evidenceIds":["e1"]},"action":{"text":"Capture waste gas at origin, treat as necessary and discharge via chimney with adequate dispersion and prescribed height.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000081

- inputSha256: `6ae9beddedb5bae72e3b9007e939e4d5a43f9a0efaf2086b26f84ef4abca3c21`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-aaee197392f98573ff44a29c (context), flemish-vlarem-ii-1995/p-44ea2aa5927b1650aaaecdd8 (cited), flemish-vlarem-ii-1995/p-b74087b914f20e6cb953ffbc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000081","kind":"exception","title":"VLAREM archived Short-duration quay transit storage scope","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-44ea2aa5927b1650aaaecdd8","quote":"§ 2. De bepalingen van dit hoofdstuk zijn niet van toepassing op de doorvoeropslagplaatsen met kortstondige opslag gevestigd op de voorkaaien, zijnde opslagplaatsen die niet onder de toepassing vallen van de indelingslijst noch van dit reglement."}],"actor":{"text":"Operator of short-duration quay transit storage","evidenceIds":["e1"]},"action":{"text":"Apply the stated exclusion from the section scope.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000086

- inputSha256: `9a15148aa9c64ae90048664bd9e8cdfbd568a5696b0670114341a767f51548f3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9342f6cbf9120538a36195bd (context), flemish-vlarem-ii-1995/p-8eb7ee90e4deea06c8defd90 (cited), flemish-vlarem-ii-1995/p-0ec0b30eb9791d9f9f9bb85a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000086","kind":"obligation","title":"VLAREM archived Uncertain contained-use risk classification","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8eb7ee90e4deea06c8defd90","quote":"§ 3. Wanneer er twijfel bestaat over welk risiconi­veau passend is voor het voorgestelde ingeperkt gebruik, past de gebruiker de strengste beschermings­maatrege­len toe, verbonden aan het hoog­ste risiconi­veau dat in dit spe­cifieke geval in aanmerking komt, tenzij in over­leg met de bevoegde instantie op basis van we­tenschappelijke gegevens afdoende wordt aangetoond dat bepaalde maatregelen van dit risico­niveau over­bodig zijn."}],"actor":{"text":"Operator conducting contained use","evidenceIds":["e1"]},"action":{"text":"Apply measures for the higher risk class in case of doubt unless the competent authority agrees on scientific evidence.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7252c0e8-8cb9-46e8-8d1d-d1229c8201ac

- inputSha256: `ae865659829e54571e3501f42e7c4e1f9c54c1fc7e4c7f53cf43fc9f284d82ff`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-381723a1bc215aaabf2c5ebb (context), flemish-vlarem-ii-1995/p-ca118f8e9e70a46a0f090665 (cited), flemish-vlarem-ii-1995/p-1f4fddad4ff4520ddbddbd5b (cited), flemish-vlarem-ii-1995/p-ff294e9fbdcab06155a0812e (cited), flemish-vlarem-ii-1995/p-fda6bf4522893e58c8d83e5d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7252c0e8-8cb9-46e8-8d1d-d1229c8201ac","kind":"obligation","title":"VLAREM archived swimming facility architectural requirements","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca118f8e9e70a46a0f090665","versionStart":"2019-10-01","quote":"§ 1. Het bad en de zwemhal zijn gemakkelijk toegankelijk voor externe hulpdiensten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1f4fddad4ff4520ddbddbd5b","versionStart":"2019-10-01","quote":"§ 2. Aan de zwembadwand en -bodem kunnen bezoekers zich niet verwonden en ze zijn gemakkelijk afwasbaar."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ff294e9fbdcab06155a0812e","versionStart":"2019-10-01","quote":"§ 3. Alle interne uitrustingen en recreatieve of therapeutische voorzieningen zijn vervaardigd uit duurzaam, corrosiewerend en gemakkelijk afwasbaar materiaal waaraan de bezoekers zich niet kunnen verwonden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1f4fddad4ff4520ddbddbd5b","versionStart":"2019-10-01","quote":"Bij dompelbaden en hot whirlpools waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt dit artikel vanaf 1 oktober 2022."}],"actor":{"text":"Operator of a bath or swimming facility.","evidenceIds":["e1"]},"action":{"text":"Keep bath and hall easily accessible for emergency services, make pool walls and bottom non-injurious and easy to wash, and make internal equipment from durable, corrosion-resistant, washable material.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"For immersion baths and hot whirlpools first permitted before 1 October 2019, from 1 October 2022.","evidenceIds":["e4"]}],"limitations":["Section 5.32.8 applies to classified fixed baths and swimming facilities; the obligations fall on the operator. A builder or renovator of a pool is named here only as the party likely to execute the design, which the text does not state.","Archived VLAREM II consolidation only (source SHA-256 1acee144…); the passage carries the marker 'vanaf 2019-10-01' but no verified end date, and VLAREM II has been amended many times since. Verify the current consolidated text, authentic publication in the Belgisch Staatsblad, the classification rubric and any permit-specific conditions before use.","Research proposition rejected by Fable; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-b33a6ce8-8203-4bbe-9e4e-d2cb26208b6b

- inputSha256: `0b5713290e52c436a04a9d2c9e389d3ce9a64f8149fdd9282c7a551adc95cd3f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2eb6e8be7c288e9ca191e1a6 (context), flemish-vlarem-ii-1995/p-5f9bfe9eec306534bdf863cb (cited), flemish-vlarem-ii-1995/p-76cd56a3df5036d4cf483ffb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b33a6ce8-8203-4bbe-9e4e-d2cb26208b6b","kind":"definition","title":"VLAREM II art. 4.5.6.1 § 1 (version from 23 February 2017): the permitting authority may impose stricter limit values and measurement conditions for the specific noise of class 1 or 2 installations near noise-sensitive institutions (buildings such as homes for the elderly, hospitals and schools) or noise-sensitive zones (in particular residential areas and natural areas of scientific value under the regional or spatial implementation plan, and recognised nature and forest reserves)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5f9bfe9eec306534bdf863cb","versionStart":"2017-02-23","quote":"§ 1. De vergunningverlenende overheid kan strengere grenswaarden en meetomstandigheden opleggen voor het specifieke geluid voortgebracht door inrichtingen van klasse 1 of 2 gelegen in de nabijheid van stiltebehoevende instellingen of zones."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5f9bfe9eec306534bdf863cb","versionStart":"2017-02-23","quote":"1° \"stiltebehoevende instellingen\": gebouwen waar omwille van de functie en het gebruik ervan het geluid in de omgeving steeds moet beperkt worden; dit zijn inzonderheid bejaardentehuizen, ziekenhuizen, scholen en gelijkaardige;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5f9bfe9eec306534bdf863cb","versionStart":"2017-02-23","quote":"2° \"stiltebehoevende zones\": zones waar omwille van de functie ervan het geluid in de omgeving al of niet tijdelijk moet beperkt worden; deze zones omvatten inzonderheid de woongebieden en de natuurgebieden met een wetenschappelijke waarde, volgens het gewestplan of een ruimtelijk uitvoeringsplan, alsook de erkende natuur- en bosreservaten."}],"actor":{"text":"The authority granting the environmental permit for a class 1 or 2 installation.","evidenceIds":["e1"]},"action":{"text":"May impose stricter limit values and measurement conditions for the specific noise of class 1 or 2 installations near noise-sensitive institutions or zones.","evidenceIds":["e1"]},"conditions":[{"text":"Noise-sensitive institutions: buildings where, because of their function and use, ambient noise must always be limited, in particular homes for the elderly, hospitals, schools and similar.","evidenceIds":["e2"]},{"text":"Noise-sensitive zones: zones where noise must be limited, permanently or temporarily, in particular residential areas, natural areas of scientific value under the regional plan or a spatial implementation plan, and recognised nature and forest reserves.","evidenceIds":["e3"]}],"limitations":["Research package rq-84bcdc261bccc1f1243c63e0977202b7 (flemish-vlarem-ii-1995). Assigned passages p-5f9bfe9eec306534bdf863cb.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.5.6.1 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the version of art. 4.5.6.1 quoted here (from 23 February 2017) as current, with no later or future version; the Official Gazette amending decrees were not read, so force rests on Codex alone.","The definitions are given 'for the application of these provisions' (section 4.5.6); they are not a general definition for construction-site noise. The heading passage p-2eb6e8be7c288e9ca191e1a6 holds only the article number.","For Flie: a site or yard near a school, hospital or home for the elderly may carry stricter permit conditions; Flie can show the permit conditions the office records, not derive them.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-caf31c2d-6a7b-4016-8ec8-32297bebc4b7

- inputSha256: `e4f987d30afaacd0db6545cb251ea6d16f08e9b67f0a9ece641a8dc143117412`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-520caf2b9b3d1fac073b4ddb (context), flemish-vlarem-ii-1995/p-5c55f993247e4c3872de6dee (cited), flemish-vlarem-ii-1995/p-ba0b0de9b2f5ff9755e3678c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-caf31c2d-6a7b-4016-8ec8-32297bebc4b7","kind":"prohibition","title":"VLAREM II art. 6.11.1: burning any substance in the open air is prohibited, without prejudice to the Rural Code, the Forest Decree and the Nature Conservation Decree, except for nine listed cases (nature management, own agricultural and landscape plant waste where removal is not possible, phytosanitary need, campfires and patio heaters with dry untreated wood, animal waste with permission, folklore events with municipal permission over 100 m from housing, fire-brigade exercises); none of the listed cases concerns construction or demolition waste","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"Met behoud van de toepassing van het Veldwetboek, het Bosdecreet van 13 juni 1990 en het decreet Natuurbehoud van 21 oktober 1997, is de verbranding in open lucht van welke stoffen ook verboden, behalve als het gaat om :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"5° het verbranden van droog onbehandeld hout bij het maken van een kampvuur;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"8° het verbranden van droog brandbaar materiaal, met uitzondering van afvalstoffen, droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven en de activiteit op een afstand van meer dan 100 meter van bewoning plaatsvindt;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"3° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van het onderhoud van landschapselementen, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;"}],"actor":{"text":"Anyone (no specific actor named).","evidenceIds":["e1"]},"action":{"text":"Do not burn any substance in the open air.","evidenceIds":["e1"]},"exceptions":[{"text":"Nine listed cases, among them plant waste from maintaining landscape elements when removal or on-site processing is not possible, campfires with dry untreated wood and folklore events (not waste) with written municipal permission more than 100 m from housing.","evidenceIds":["e2","e3","e4"]}],"quantities":[{"text":"Folklore fires: more than 100 metres from housing.","evidenceIds":["e3"]}],"limitations":["Duplicate: lk-8b3482fe-06e4-4d6e-8c2c-b8e37fe5b4ad covers the same art. 6.11.1 from the same passage, quotes all nine exceptions and adds the Materials Decree levy. Use that proposition.","That none of the nine exceptions covers construction, demolition or packaging waste on a site is a reading of the full list in the passage, which is quoted only in part here. Waste law (Materials Decree, VLAREMA) may also apply and was not read.","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","Research proposition rejected by Fable, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-7abf0e23b10167dd5dc7bc9d (context by lk-3b8f2802-b851-4e55-ae2e-dfe10ca5996e)

```text
ART 5.32.8.2.1.3. (vanaf 2019-10-01)
Kaden en vloeren
```

### flemish-vlarem-ii-1995 p-289d867657cab1272989c706 (cited by lk-3b8f2802-b851-4e55-ae2e-dfe10ca5996e)

```text
§ 1. Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de akte van de melding, wordt het bad volledig omringd door een kade die minstens 1,5 meter breed is.
```

### flemish-vlarem-ii-1995 p-e872bc5ad56faa5f66ccaa4a (context by lk-3b8f2802-b851-4e55-ae2e-dfe10ca5996e)

```text
§ 2. De kaden en de vloeren voldoen aan de volgende voorwaarden:
1° overdekte zwembaden en overdekte natuurlijke zwembaden: bij elke toegang tot de kaden van het bad zijn er voldoende stortbaden in functie van de gebruikscapaciteit van de zwemgelegenheid, en een voetwaadbak of voldoende voetsproeiers.
De zone die door personen met schoenen wordt betreden, is volledig gescheiden van de zone waarop blootsvoets wordt gelopen;
2° openlucht zwembaden en openlucht natuurlijke zwembaden:
de exploitant verbiedt de baders de toegang tot het zwembad en de kaden als ze niet eerst door een voetwaadbak of langs voetsproeiers en door een stortbad zijn gegaan;
3° therapiebaden:de zone die de baders betreden, is volledig gescheiden van de overige delen van de inrichting.
```

### flemish-vlarem-ii-1995 p-4d8f89ef210a60fe8f60955c (context by lk-3b8f2802-b851-4e55-ae2e-dfe10ca5996e)

```text
§ 3. De rechtstreekse toegang tot de kaden vanuit de kleedkamers of de recreatiezones bevindt zich bij voorkeur ter hoogte van het ondiepe gedeelte van het bad. Als dat niet het geval is, belemmert een hindernis de directe toegang tot het diepe deel.
```

### flemish-vlarem-ii-1995 p-f67b1b72466299ee76c7dfcf (cited by lk-3b8f2802-b851-4e55-ae2e-dfe10ca5996e)

```text
§ 4. De kaden zijn zo aangelegd dat het water daarvan niet in het bad, noch in het zuiveringscircuit terechtkomt.
Het water wordt afgevoerd via een voldoende aantal afvoerpunten die zo zijn gebouwd dat stilstaand water voorkomen wordt.
Het water wordt afgevoerd naar een openbare riolering of naar een oppervlaktewater met inachtname van de voorschriften van dit reglement en de bijzondere voorwaarden die eventueel opgelegd zijn in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in de akte van de melding.
Om het reinigen met een waterslang mogelijk te maken, zijn er voldoende wateraftappunten en geschikte voorzieningen om het gebruikte water te verwijderen.
Als de kaden niet voldoen aan de voorwaarden, vermeld in deze paragraaf, wordt het kuiswater via een systeem met een driewegkraan afgevoerd en wordt de turbiditeit, uitgedrukt in NTU, als extra parameter opgenomen in de maandelijkse waterkwaliteitsanalyse, uitgevoerd door een erkend laboratorium in de discipline water, als vermeld in artikel 6, 5°, a), van het VLAREL. Die turbiditeit mag bij zwembaden en therapiebaden maximaal 0,5 NTU bedragen.
```

### flemish-vlarem-ii-1995 p-e244beb9f3fef8b905e11fde (cited by lk-3b8f2802-b851-4e55-ae2e-dfe10ca5996e, lk-490aa784-1895-4359-9150-e388e165644e)

```text
§ 5. Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn alle vloeren waarop blootsvoets wordt gelopen, vervaardigd uit slipwerend, gemakkelijk afwasbaar materiaal waaraan de bezoekers zich niet kunnen verwonden.
```

### flemish-vlarem-ii-1995 p-3b6eb2091abb4b9ad952583e (cited by lk-3b8f2802-b851-4e55-ae2e-dfe10ca5996e, lk-490aa784-1895-4359-9150-e388e165644e)

```text
ART 5.32.8.2.1.4. (vanaf 2019-10-01)
Omkleedcabines en stortbaden
De omkleedcabines zijn vervaardigd uit niet-wateropslorpend, gemakkelijk afwasbaar materiaal waaraan de bezoekers zich niet kunnen verwonden.
Bij de overdekte zwembaden en overdekte natuurlijke zwembaden zijn de omkleedcabines en kleedkamers van het wisseltype zodat de geschoeide en ongeschoeide zone van elkaar gescheiden zijn.
In afwijking van de voorwaarden, vermeld in deze paragraaf, hoeven de omkleedcabines en de kleedkamers bij overdekte zwembaden die vóór 1 oktober 2014 vergund of geakteerd zijn, en bij therapiebaden niet van het wisseltype zijn als de exploitant een duidelijk gescheiden zone voor geschoeide en niet-geschoeide bezoekers creëert op een wijze die is goedgekeurd door de afdeling, bevoegd voor het toezicht op de volksgezondheid.
```

### flemish-vlarem-ii-1995 p-b81584d7869012bf7a32a307 (context by lk-490aa784-1895-4359-9150-e388e165644e)

```text
ART 5.32.8.2.1.5. (vanaf 2019-10-01)
Sanitaire voorzieningen en stortbaden
```

### flemish-vlarem-ii-1995 p-0d75b3798626c10899097735 (cited by lk-490aa784-1895-4359-9150-e388e165644e)

```text
§ 1. De sanitaire voorzieningen voldoen aan de volgende voorwaarden:
1° er zijn voldoende toiletten in functie van de gebruikscapaciteit van de zwemgelegenheid.
In elke toiletruimte is er ten minste één wastafel;
2° vanaf 1 oktober 2022 zijn alle toiletten in de ongeschoeide zone van het hangtype, dus bevestigd tegen de muur van de toiletruimte;
3° er zijn afzonderlijke toiletten beschikbaar, zowel in de geschoeide als in de ongeschoeide zone;
4° de vloer van de sanitaire voorzieningen heeft een helling van 1 tot en met 2% waardoor het afvalwater naar een afvoer wordt geleid die verbonden is met de lozingsinrichting;
5° als aan de voorwaarden, vermeld in punt 3° en 4°, niet kan voldaan worden, wordt een hygiëneplan opgemaakt met goedkeuring van de afdeling, bevoegd voor het toezicht op de volksgezondheid.
```

### flemish-vlarem-ii-1995 p-65331f9174ea15c27d701534 (cited by lk-490aa784-1895-4359-9150-e388e165644e)

```text
§ 2. Er zijn voldoende stortbaden in functie van de gebruikscapaciteit van de zwemgelegenheid.
De stortbaden zijn voorzien van water met aangepaste temperatuur, afkomstig van een warmwaterinstallatie met water van ten minste 60° C. Het mengventiel is in de onmiddellijke nabijheid van het stortbad geplaatst. Bij therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt deze bepaling vanaf 1 oktober 2022.
```

### flemish-vlarem-ii-1995 p-8a6ea0de09753d2e21ee1660 (context by lk-490aa784-1895-4359-9150-e388e165644e)

```text
ART 5.32.8.2.1.6. (vanaf 2019-10-01)
Waterbehandelingssysteem
```

### flemish-vlarem-ii-1995 p-493a6b33b23bdf5faafde7c8 (context by lk-56addd26-6b01-4c80-818b-7189f8a63b81)

```text
§3. De verlichtingsinstallatie wordt zo ingericht dat als een van de stroombronnen, vermeld in paragraaf 2, uitvalt, er op geen enkel ogenblik een zo grote duisternis kan zijn dat de toeschouwers, baders en het personeel erdoor gehinderd worden om naar buiten te gaan.
```

### flemish-vlarem-ii-1995 p-75035c62b8fc103f302833cb (cited by lk-56addd26-6b01-4c80-818b-7189f8a63b81)

```text
ART 5.32.8.1.4. (vanaf 2019-10-01)
Meldingen aan de afdeling, bevoegd voor het toezicht op de volksgezondheid
De exploitant meldt de volgende informatie aan de afdeling, bevoegd voor het toezicht op de volksgezondheid:
1° de datum van de eerste ingebruikname;
2° de sluitingsperiode;
3° de heringebruikname van het bad of de zweminrichting;
4° alle bouwtechnische veranderingen, ook als die intern worden doorgevoerd.
De exploitant is ook verplicht om elke wijziging van de inrichting drie maanden vooraf ter goedkeuring voor te leggen aan en te bespreken met de afdeling, bevoegd voor het toezicht op de volksgezondheid, met behoud van toepassing van de procedure, vermeld in het decreet van 25 april 2014 betreffende de omgevingsvergunning en het besluit van de Vlaamse Regering van 27 november 2015 betreffende de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-c39b3e5a7333f1363803ac9a (context by lk-56addd26-6b01-4c80-818b-7189f8a63b81)

```text
ART 5.32..8.1.5. (vanaf 2019-10-01)
De exploitant kan het zwembad volledig laten leeglopen in overleg met de beheerder van de ontvangende waterloop of de rioolwaterzuiveringsinstallatie.
```

### flemish-vlarem-ii-1995 p-167dd16973c32b1952423b53 (context by lk-60220648-7111-4b3f-9a08-177ee1de28d3)

```text
ART. 5.29.0.1. (vanaf 2013-09-20)
```

### flemish-vlarem-ii-1995 p-6f775a7b1c80c98cd68b276e (cited by lk-60220648-7111-4b3f-9a08-177ee1de28d3)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in subru-briek 20.2 en rubriek 29 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f310dbebf20a37d195126ee6 (context by lk-60220648-7111-4b3f-9a08-177ee1de28d3)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-92c48c0277048e78c9669cc4 (context by lk-60220648-7111-4b3f-9a08-177ee1de28d3)

```text
ART. 5.29.0.8. (vanaf 2019-10-01)
Met betrekking tot het gladschuren van meta­len, als vermeld in rubriek 29.5.2 van de indelingslijst, dienen de volgende voor­schriften in acht genomen:
Onverminderd de bepalingen van artikel 5.29.0.6., § 1 dienen de slijpste­nen, schijven, viltbekleding en po­lijst­molentjes voor­zien van omhulsels die alleen het voor de arbeid strikt nodig gedeelte onbedekt laten en ver­bon­den zijn met mechani­sche zuigtoestellen van het opvangsysteem.
```

### flemish-vlarem-ii-1995 p-8c8f264b015cb7b2bd2c8552 (cited by lk-60220648-7111-4b3f-9a08-177ee1de28d3)

```text
ART 5.29.0.12. (vanaf 2019-10-01)
De opslag van schroot, ingedeeld in rubriek 29.6 van de indelingslijst, moet voldoen aan de criteria, vermeld in verordening (EU) nr. 333/2011 tot vaststelling van criteria die bepalen wanneer bepaalde soorten metaalschroot niet langer als afval worden aangemerkt overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad.
```

### flemish-vlarem-ii-1995 p-08645563aae154394cb7c3be (context by lk-60220648-7111-4b3f-9a08-177ee1de28d3)

```text
ART. 5.30.1.3. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-da61c8f00bf927f7bcbc6c11 (context by lk-7016b71a-2f4a-42a2-af92-000000000009)

```text
ART. 4.4.1.2. (vanaf )
In de beschermingszones en in de speciale beschermingszones, zoals gedefinieerd in art. 1.1.2. is, onverminderd de bepalingen van dit reglement die voor het hele grondgebied, met inbegrip van bedoelde zones, van toepassing zijn, het gebruik van voor verwarming van gebouwen bestemde brandstof aan volgende regels onderworpen:
a) [de verbranding van turf, van bruinkool en van niet-rookloze kolenagglomeraten is verboden; (verv. B.V.R. 19 januari 1999, art. 43, I: 1 mei 1999) ]
b) het zwavelgehalte van vloeibare brandstoffen mag niet meer bedragen dan 1 % van het gewicht, ongeacht het type van de gebruikte vloeibare brandstof;
c) het gehalte aan vluchtige zwavel van vaste brandstoffen mag niet meer bedragen dan 1 % van het gewicht.
```

### flemish-vlarem-ii-1995 p-c462901c78f480a5c0c5d1bb (cited by lk-7016b71a-2f4a-42a2-af92-000000000009)

```text
ART. 4.4.5.2. (vanaf )
Maatregelen bij smog
Gedurende de periodes van wegens ongunstige meteorologische omstandigheden tijdelijk verhoogde luchtverontreiniging dient de exploitant van een in artikel 4.4.5.1. bedoelde inrichting alle mogelijke maatregelen te treffen om de emissies van verontreinigende stoffen maximaal te beperken. Deze maatregelen zullen inzonderheid betrekking hebben op:
1° de tijdelijke beperking van produktieprocessen alsook van verbrandingsprocessen die aanleiding geven tot bedoelde emissies;
2° de tijdelijke overschakeling naar zwavelarme brandstof en zo mogelijk naar aardgas als brandstof;
3° de tijdelijke opschorting van uitstelbare luchtverontreinigende activiteiten;
4° het uitstellen van het opstarten van bepaalde processen wanneer dit met een extra emissie zou gepaard gaan.
```

### flemish-vlarem-ii-1995 p-e48b40d80accd9d9809b12ba (context by lk-7016b71a-2f4a-42a2-af92-000000000009)

```text
ART. 4.4.5.4. (vanaf )
Alarmfase
```

### flemish-vlarem-ii-1995 p-3b91de74d0deebbff439b449 (context by lk-7016b71a-2f4a-42a2-af92-000000000030)

```text
ART. 5.41.2.4. (vanaf )
[§ 1. Als de ruimtes waarin zich tex­tielrei­nigingsmachines bevinden, uitgerust zijn met een goot of afvoerput moet die goot of afvoerput hermetisch afgesloten zijn tijdens de droogreinigings­activiteiten.
```

### flemish-vlarem-ii-1995 p-f8f7015df33a2b48f3c79199 (cited by lk-7016b71a-2f4a-42a2-af92-000000000030)

```text
§ 2. Leidingen die tetrachlooretheendampen kunnen bevatten, moeten gasdicht zijn uitgevoerd en van een materiaal zijn dat bestand is tegen tetrachlooretheen­dampen.
```

### flemish-vlarem-ii-1995 p-8dcdf78ef133e1eddc58e6b9 (context by lk-7016b71a-2f4a-42a2-af92-000000000030, lk-7016b71a-2f4a-42a2-af92-000000000031)

```text
§ 3. Elke reinigingsmachine heeft een opvangbak die hittebestendig, onbrandbaar en geschikt is voor de opvang van het oplosmiddel. Het volume van deze opvangbak moet minstens gelijk zijn aan de helft van de inhoud van de reservoirs of aan de inhoud van het grootste reser­voir, als de inhoud van het grootste reser­voir groter is dan de helft van de inhoud van alle reser­voirs. Deze opvangbak moet duidelijk afhel­len naar een goed zichtbare plaats, zodat een visuele controle van mogelijk uitgelo­pen oplosmiddel steeds mogelijk is. De opvangbak moet ook een druip­zone voor de machine en een behandelingsruimte achter de machine omvatten. De behandelingsruimte achter de machine moet vol­doende groot zijn zodat alle in gebruik zijnde hulpmid­delen en recipiënten voor contactwater erin opgesteld kunnen worden.
```

### flemish-vlarem-ii-1995 p-a2194a96fb76d17f33f682f5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000031)

```text
§ 4. De vloer van lokalen waar oplosmiddel in vloeiba­re vorm aanwezig is, moet vloeistofdicht en oplosmid­delbestendig uitgevoerd worden.
```

### flemish-vlarem-ii-1995 p-d22c8a5d97dfd38b3af9aef5 (context by lk-7016b71a-2f4a-42a2-af92-000000000031)

```text
§ 5. Het is verboden te roken in ruimtes waar reini­gings­machines staan, voorontvlekking plaatsvindt of oplosmiddel opgeslagen wordt.
```

### flemish-vlarem-ii-1995 p-38b42e13efe236bb00adf26d (context by lk-7016b71a-2f4a-42a2-af92-000000000038)

```text
ART. 5.2.2.11.2. (vanaf )
```

### flemish-vlarem-ii-1995 p-6c0c44f70b638d2bda51e66a (cited by lk-7016b71a-2f4a-42a2-af92-000000000038, lk-7016b71a-2f4a-42a2-af92-000000000039)

```text
§ 1. In afwijking van artikel 5.2.1.2 is geen weegbrug vereist.
```

### flemish-vlarem-ii-1995 p-d99a6a99e265fb17ef1541c8 (cited by lk-7016b71a-2f4a-42a2-af92-000000000038, lk-7016b71a-2f4a-42a2-af92-000000000039, lk-7016b71a-2f4a-42a2-af92-000000000040)

```text
§ 2. In afwijking van artikel 5.2.1.3 moet het werk­plan enkel omvatten:
1° de organisatie van de aanvoer van de afvalstoffen;
2° de organisatie van de verwerking van de aange­voer­de afvalstoffen;
3° de organisatie van de afvoer van de afvalstoffen;
4° de verwerkingswijze van de aangevoerde afval­stoffen indien de inrichting (tijdelijk) buiten werking is;
5° de maatregelen voor het opvangen van ongewenste neveneffecten en het voorkomen van de hinder.
```

### flemish-vlarem-ii-1995 p-26b4706558ad9e766113f6a4 (cited by lk-7016b71a-2f4a-42a2-af92-000000000039, lk-7016b71a-2f4a-42a2-af92-000000000040)

```text
§ 3. In afwijking van artikel 5.2.1.5, § 1, moet geen uithangbord worden voorzien. (ing. B.V.R. 19 januari 1999, art. 64, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-ce872b994cf919620b8eee9b (context by lk-7016b71a-2f4a-42a2-af92-000000000040)

```text
ART. 5.2.3.1.1. (vanaf )
[... (opgeh. BVR 1 juni 1995, art. 5.2.3bis.1.37, I: 28 december 2005)]
```

### flemish-vlarem-ii-1995 p-fc026732957521ad150359ac (context by lk-7016b71a-2f4a-42a2-af92-000000000048)

```text
§ 2. De recipiënten welke een dichtheidsdefect, een vervor­ming of welke bescha­diging ook vertonen die een risico inhouden mogen niet worden gevuld.
```

### flemish-vlarem-ii-1995 p-942ebcec335f664339c7979d (cited by lk-7016b71a-2f4a-42a2-af92-000000000048)

```text
§ 3. Het vullen of het ledigen van de reservoirs dient te gebeuren op een gepaste wijze en met geschikt gereed­schap.
```

### flemish-vlarem-ii-1995 p-5b77dd987ded557b1e8e7b5e (context by lk-7016b71a-2f4a-42a2-af92-000000000048)

```text
§ 4. Schikkingen dienen getroffen om het omverwer­pen of kante­len van de recipiënten te vermijden.
```

### flemish-vlarem-ii-1995 p-22904489296422b7d89fa577 (context by lk-7016b71a-2f4a-42a2-af92-000000000062)

```text
ART. 4.8.0.4. (vanaf )
[... (opgeh. B.V.R. 5 december 2003, art. 10.2.1, I: 1 juni 2004) ]
```

### flemish-vlarem-ii-1995 p-c395c8694dcac9c2a6d46084 (cited by lk-7016b71a-2f4a-42a2-af92-000000000062)

```text
ART. 5.2.2.1.2. (vanaf )
In afwijking van de algemeen geldende voorwaarden voor inrichtingen voor de verwerking van afvalstoffen, is geen weegbrug vereist en worden in het register enkel ingeschreven de gegevens inzake de afge-voerde afvalstoffen en de ondervonden moeilijkheden en storingen, waarnemingen, metingen en andere inlichtingen betreffende de uitbating van de inrichting.
```

### flemish-vlarem-ii-1995 p-cc1edb91d0521585de39fe60 (context by lk-7016b71a-2f4a-42a2-af92-000000000062)

```text
ART. 5.2.3bis.2.1. (vanaf )
Deze voorwaarden zijn van toepassing op inrichtingen, ingedeeld volgens rubriek 2.3.4.3 van de indelingslijst. (ing. B.V.R. 12 december 2003, art. 17, I: 13 februari 2004) ]
```

### flemish-vlarem-ii-1995 p-920af34b715216ac1b42a88e (context by lk-7016b71a-2f4a-42a2-af92-000000000063)

```text
ART. 5.2.3bis.3.2. (vanaf )
De exploitant van de installatie treft in samenhang met de aflevering en inontvangst-neming van de krengen alle nodige voorzorgsmaatregelen om negatieve gevolgen voor het milieu, in het bijzonder de verontreiniging van lucht, bodem, oppervlaktewater en grondwater, alsmede stankoverlast en geluidshinder, en directe risico's voor de menselijke gezondheid te voorkomen of, voor zover dat haalbaar is, te beperken. (ing. B.V.R. 12 december 2003, art. 17, I: 13 februari 2004) ]
```

### flemish-vlarem-ii-1995 p-c0d6eef07e76494cc1a9a898 (cited by lk-7016b71a-2f4a-42a2-af92-000000000063)

```text
ART. 5.2.3bis.3.4. (vanaf )
In afwijking van de algemeen geldende voorwaarden voor de verwerking van afvalstoffen, is geen weegbrug vereist. (ing. B.V.R. 12 december 2003, art. 17, I: 13 februari 2004) ]
```

### flemish-vlarem-ii-1995 p-11f2cb39cdf57584964c7aad (context by lk-7016b71a-2f4a-42a2-af92-000000000063)

```text
ART. 5.2.4.0.2. (vanaf )
[Kosten van het storten
De exploitant draagt er zorg voor dat minimaal de volgende kosten worden aangerekend voor het storten van de afvalstoffen op de stortplaats:
- alle kosten voor de inrichting en de exploitatie van de stortplaats;
- de kosten voor het stellen van de financiële zeker­heid;
- de kosten voor het sluiten en de nazorg. (verv. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001)]
```

### flemish-vlarem-ii-1995 p-6b41eed069b5a47e27bb2daf (context by lk-7016b71a-2f4a-42a2-af92-000000000066)

```text
ART. 5.4.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de rubrieken 4 en 21 van de indelingslijst, zoals nader gepreciseerd in de hierna volgende afdelingen. De bepalingen van dit hoofdstuk zijn niet van toepassing op de drooginstallaties die een integrerend deel uitmaken van de spuitcabine met als enig doel het drogingsproces te activeren en waarvan de objecttemperatuur de 100°C niet overschrijdt.
```

### flemish-vlarem-ii-1995 p-65b8aee2c5415ac26efb8617 (cited by lk-7016b71a-2f4a-42a2-af92-000000000066)

```text
ART. 5.4.2.4. (vanaf )
Onverminderd de verbodsbepalingen van artikel 5.4.1.3., § 2 is het berei­den van loodwit onder­wor­pen aan de volgende voorwaar­den:
1° het smelten van het lood moet gebeuren in een afzonderlijk uit­slui­tend daartoe bestemd lokaal; de smeltverrichtin­gen mogen uitslui­tend gebeuren onder een mechani­sche rookvang die de dampen en nevels naar een filterinstal­latie afvoert; tij­dens het aftappen van het gesmolten lood moet de opening in deze rook­vang beperkt zijn tot het voor de uitvoe­ring van de ver­rich­tin­gen strikt nood­zake­lijke; deze opening moet verder maximaal volledig gesloten worden gehouden;
2° de nodige maatregelen dienen getroffen om te ver­mijden dat het wegnemen van de roosters, de plaatjes of de mest het minste stof zou veroorzaken; indien nodig zullen deze roos­ters, plaatjes of elk mestbed hiertoe op voldoen­de wijze bevochtigd wor­den;
3° het manueel afkloppen, afbijten en zeven is ver­bo­den; vanaf het afbijten van de roosters tot na het einde van het verbrij­zelen met water, moet het lood­wit volledig machinaal worden gemanipu­leerd;
4° de loodwitbroodjes moeten machinaal verbrijzeld worden en de verbrijzel-, maal- en builtoestellen dienen derwijze opge­steld dat het loodwit automatisch van het een in het ander toestel komt; deze toestellen dienen eveneens in een afzonder­lijk uitsluitend daar­toe be­stemd lokaal opgesteld; de niet in het water gedompel­de machina­le bijt- of verbrijzeltoestellen alsmede de maal- en buil­toestellen moeten voorzien zijn van goed dicht­ge­sloten metalen bekledingen welke verbonden zijn met een voldoende krachtige stofafzuigingsin­stalla­tie, derwij­ze geplaatst dat de emissies van loodhou­dend stof naar een filter­installa­tie worden afgevoerd; voor­melde toe­stel­len mogen slechts geopend worden na volledige neerslag van het poeder­ach­tige stof;
5° het verpakken van droog loodwit mag uitsluitend machinaal gebeuren en moet derwijze geschieden dat hoege­naamd geen stof kan ontsnappen;
6° het loodwitpoeder mag enkel machinaal in de laad­trechter van de pletma­chine met olie gebracht wor­den, derwijze dat er hoegenaamd geen stof kan ont­staan; deze trechter dient voor­zien van een bekle­ding verbon­den met een stofafzuigingsinstal­la­tie aangeslo­ten op een filter­installatie;
7° het mengen van het droog lood met de olie alsook de eerste ver­brij­zelverrichtin­gen moeten in een vol­komen dicht gesloten toestel ge­schieden; vanuit dit toestel moet de loodwitdeeg automa­tisch naar de ver­schillende pletrollen worden gevoerd.
```

### flemish-vlarem-ii-1995 p-a765cae28d7dca486c734bce (context by lk-7016b71a-2f4a-42a2-af92-000000000066)

```text
ART. 5.7.1.1. (vanaf )
```

### flemish-vlarem-ii-1995 p-9dfd5d12b23e6660fa17a96d (context by lk-7016b71a-2f4a-42a2-af92-000000000080)

```text
ART. 5.46.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 46 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-1903b3e10d05693196fafb05 (cited by lk-7016b71a-2f4a-42a2-af92-000000000080)

```text
ART. 5.46.0.2. (vanaf )
De afvalgassen dienen op de plaats waar ze ontstaan opgevangen en, na de eventueel noodzakelijke zuivering ter naleving van de van toepassing zijnde emissie- en immissievoorschriften, in de omgevings-lucht geloosd via een schoorsteen. Deze schoorsteen dient voldoende hoog te zijn met het oog op een vanuit milieu-oogpunt en voor de volksgezondheid voldoende spreiding van de geloosde stoffen. De minimumhoogte dient bepaald overeenkomstig het schoorsteenhoogteberekeningssysteem zoals bepaald in art. 4.4.2.3. van dit besluit.
```

### flemish-vlarem-ii-1995 p-cb44e01636a65d6f97dae455 (context by lk-7016b71a-2f4a-42a2-af92-000000000080)

```text
ART. 5.47.0.1. (vanaf )
Voor inrichtingen, bedoeld onder rubriek 47 van de indelingslijst, worden geen sectorale voorschriften bepaald. De algemene bepalingen en eventuele bijzondere voorwaarden zijn onverminderd van toepassing.
```

### flemish-vlarem-ii-1995 p-aaee197392f98573ff44a29c (context by lk-7016b71a-2f4a-42a2-af92-000000000081)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 48 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-44ea2aa5927b1650aaaecdd8 (cited by lk-7016b71a-2f4a-42a2-af92-000000000081)

```text
§ 2. De bepalingen van dit hoofdstuk zijn niet van toepassing op de doorvoeropslagplaatsen met kortstondige opslag gevestigd op de voorkaaien, zijnde opslagplaatsen die niet onder de toepassing vallen van de indelingslijst noch van dit reglement.
```

### flemish-vlarem-ii-1995 p-b74087b914f20e6cb953ffbc (context by lk-7016b71a-2f4a-42a2-af92-000000000081)

```text
§ 3. De bepalingen van dit hoofdstuk zijn evenmin van toepassing op de opslagplaatsen andere dan doorvoer-opslagplaatsen die niet onder de toepassing vallen van rubriek 48 van de indelingslijst. Op deze opslagplaatsen zijn de voor de desbetreffende inrichtingen door dit reglement vastgestelde voorwaarden onverminderd van toepassing.
```

### flemish-vlarem-ii-1995 p-9342f6cbf9120538a36195bd (context by lk-7016b71a-2f4a-42a2-af92-000000000086)

```text
§ 2. De analyse, bedoeld in § 1, moet leiden tot een indeling in risiconiveaus.
De risiconiveaus zijn als volgt bepaald:
1° risiconiveau 1: activiteiten die geen of een ver­waar­loosbaar risico inhouden, dat wil zeggen waarbij inper­kingsniveau 1 een passende bescherming biedt voor de menselijke gezondheid en het milieu;
2° risiconiveau 2: activiteiten die weinig risico inhou­den, dat wil zeggen waarbij inperkingsniveau 2 een passende bescherming biedt voor de menselijke ge­zond­heid en het milieu;
3° risiconiveau 3: activiteiten die enig risico inhou­den, dat wil zeggen waarbij inperkingsniveau 3 een passende bescherming biedt voor de menselijke ge­zondheid en het milieu;
4° risiconiveau 4: activiteiten die een groot risico in­houden, dat wil zeggen waarbij inperkingsniveau 4 een passende be­scherming biedt voor de menselijke gezond­heid en het milieu.
```

### flemish-vlarem-ii-1995 p-8eb7ee90e4deea06c8defd90 (cited by lk-7016b71a-2f4a-42a2-af92-000000000086)

```text
§ 3. Wanneer er twijfel bestaat over welk risiconi­veau passend is voor het voorgestelde ingeperkt gebruik, past de gebruiker de strengste beschermings­maatrege­len toe, verbonden aan het hoog­ste risiconi­veau dat in dit spe­cifieke geval in aanmerking komt, tenzij in over­leg met de bevoegde instantie op basis van we­tenschappelijke gegevens afdoende wordt aangetoond dat bepaalde maatregelen van dit risico­niveau over­bodig zijn.
```

### flemish-vlarem-ii-1995 p-0ec0b30eb9791d9f9f9bb85a (context by lk-7016b71a-2f4a-42a2-af92-000000000086)

```text
§ 4. Bij de in § 1 bedoelde analyse wordt in het bijzon­der rekening gehouden met het aspect van de afvoer van de afval­stoffen en van het afvalwater. Ter bescher­ming van de menselijke gezond­heid en het milieu moe­ten zo nodig de vereiste veiligheidsmaat­regelen worden toegepast. (verv. B.V.R. 6 februari 2004, art. 9, I: 1 april 2004)]
```

### flemish-vlarem-ii-1995 p-381723a1bc215aaabf2c5ebb (context by lk-7252c0e8-8cb9-46e8-8d1d-d1229c8201ac)

```text
ART 5.32.8.1.11. (vanaf 2019-10-01)
Architectonische normen
```

### flemish-vlarem-ii-1995 p-ca118f8e9e70a46a0f090665 (cited by lk-7252c0e8-8cb9-46e8-8d1d-d1229c8201ac)

```text
§ 1. Het bad en de zwemhal zijn gemakkelijk toegankelijk voor externe hulpdiensten. Bij hot whirlpools en dompelbaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt dit artikel vanaf 1 oktober 2022.
```

### flemish-vlarem-ii-1995 p-1f4fddad4ff4520ddbddbd5b (cited by lk-7252c0e8-8cb9-46e8-8d1d-d1229c8201ac)

```text
§ 2. Aan de zwembadwand en -bodem kunnen bezoekers zich niet verwonden en ze zijn gemakkelijk afwasbaar. Bij dompelbaden en hot whirlpools waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt dit artikel vanaf 1 oktober 2022.
```

### flemish-vlarem-ii-1995 p-ff294e9fbdcab06155a0812e (cited by lk-7252c0e8-8cb9-46e8-8d1d-d1229c8201ac)

```text
§ 3. Alle interne uitrustingen en recreatieve of therapeutische voorzieningen zijn vervaardigd uit duurzaam, corrosiewerend en gemakkelijk afwasbaar materiaal waaraan de bezoekers zich niet kunnen verwonden. Bij hot whirlpools en dompelbaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt deze bepaling vanaf 1 oktober 2022.
Alle interne uitrustingen en recreatieve of therapeutische voorzieningen mogen de veiligheid van de baders niet in gevaar brengen.
```

### flemish-vlarem-ii-1995 p-fda6bf4522893e58c8d83e5d (context by lk-7252c0e8-8cb9-46e8-8d1d-d1229c8201ac)

```text
§ 4. De constructie van de recreatieve of therapeutische voorzieningen strookt met de normen van het Europees Comité voor Normalisatie (CEN).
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

### flemish-vlarem-ii-1995 p-520caf2b9b3d1fac073b4ddb (context by lk-caf31c2d-6a7b-4016-8ec8-32297bebc4b7)

```text
ART 6.8.5.1. (vanaf 2016-09-05)
De terugwinning van gefluoreerde broeikasgassen uit klimaatregelingsapparatuur in motorvoertuigen die onder het toepassingsgebied, vermeld in artikel 1 van verordening (EG) nr. 307/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen voor opleidingsprogramma's en de voorwaarden voor wederzijdse erkenning van opleidingsgetuigschriften voor personeel op het gebied van bepaalde gefluoreerde broeikasgassen bevattende klimaatregelingssystemen in bepaalde motorvoertuigen, vallen, mag alleen uitgevoerd worden door een erkende technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i), van het VLAREL.
Het eerste lid is niet van toepassing op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen als vermeld in artikel 17/5, 2°, van het VLAREL, op voorwaarde dat de terugwinning uitgevoerd wordt onder toezicht van een erkende technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
```

### flemish-vlarem-ii-1995 p-5c55f993247e4c3872de6dee (cited by lk-caf31c2d-6a7b-4016-8ec8-32297bebc4b7)

```text
ART. 6.11.1. (vanaf 2016-09-05)
Met behoud van de toepassing van het Veldwetboek, het Bosdecreet van 13 juni 1990 en het decreet Natuurbehoud van 21 oktober 1997, is de verbranding in open lucht van welke stoffen ook verboden, behalve als het gaat om :
1° het maken van vuur in open lucht in bos- en natuurgebieden, als beheermaatregel wanneer afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven of als die activiteit als beheermaatregel is opgenomen in een goedgekeurd beheerplan of vergund door het Agentschap voor Natuur en Bos zoals voorzien in het Bosdecreet en het decreet Natuurbehoud;
2° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
3° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van het onderhoud van landschapselementen, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
4° de verbranding in open lucht van plantaardige afvalstoffen als dat vanuit fytosanitair oogpunt noodzakelijk is;
5° het verbranden van droog onbehandeld hout bij het maken van een kampvuur;
6° het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;
7° het verbranden van dierlijk afval, in overeenstemming met de bepalingen, vermeld in artikel 6 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten. Die activiteit mag pas plaatsvinden met schriftelijke toestemming van de toezichthouder;
8° het verbranden van droog brandbaar materiaal, met uitzondering van afvalstoffen, droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven en de activiteit op een afstand van meer dan 100 meter van bewoning plaatsvindt;
9° de verbranding in open lucht, met uitzondering van afvalstoffen, in het kader van blusoefeningen, uitgevoerd door de brandweer van een gemeente, regio of bedrijf of door de civiele bescherming.
```

### flemish-vlarem-ii-1995 p-ba0b0de9b2f5ff9755e3678c (context by lk-caf31c2d-6a7b-4016-8ec8-32297bebc4b7)

```text
ART 6.12.1. (vanaf 2016-09-05)
Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer.
```

