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
  "detail": "run by the remote factory executor at 90a437f1b5931cc7f8c0f91bcde2f1ad0fabc407"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at 90a437f1b5931cc7f8c0f91bcde2f1ad0fabc407"
 }
]
```

## lk-cc3354e1-195f-4160-a50d-8cbcbf9072e3

- inputSha256: `ed615b9c6fbf2a52e1e5d9110908f1200f70907dc2c3dc570b89c1b4205a6c5f`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-be4ac5a4ce957d8c4afbff6b (context), flemish-vlarebo-2007/p-0375420be48b0da3a0b4acb5 (cited), flemish-vlarebo-2007/p-84f8ee8d30090de187bffe15 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cc3354e1-195f-4160-a50d-8cbcbf9072e3","kind":"obligation","title":"VLAREBO: additional waterbed investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-0375420be48b0da3a0b4acb5","versionId":"1106213","versionStart":"2008-06-01","quote":"Als de OVAM van oordeel is dat het waterbodemonderzoek niet conform de vereisten van artikel 125 van het Bodemdecreet werd uitgevoerd, legt ze aanvullende onderzoeksverrichtingen op. De OVAM bepaalt de termijn waarbinnen de aanvullende onderzoeksverrichtingen moeten worden uitgevoerd en het verslag ervan bij de OVAM moet worden ingediend. Als de aanvullende onderzoeksverrichtingen niet of in onvoldoende mate werden uitgevoerd, kan de minister de OVAM gelasten ambtshalve de nodige aanvullende onderzoeksverrichtingen uit te voeren."}],"actor":{"text":"OVAM","evidenceIds":["e1"]},"action":{"text":"Impose supplementary investigation and determine its completion and reporting deadline if the waterbed investigation is not compliant with article 125.","evidenceIds":["e1"]},"exceptions":[{"text":"If not or insufficiently performed, the minister may instruct OVAM to carry out supplementary investigations ex officio.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Codex version 1106213. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-cd341b92-185c-4512-a33d-6ec338d6e3e3

- inputSha256: `aaf14060267dbaca8420f9421efe8c12b85b92ca1f6ad23eafe529e670d3a655`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-25f01f101b82cc522e5f68f3 (context), flemish-vlarebo-2007/p-063c3a200428a00c97dc32d5 (cited), flemish-vlarebo-2007/p-15e4d207450cb8abac0a457b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cd341b92-185c-4512-a33d-6ec338d6e3e3","kind":"obligation","title":"VLAREBO: soil management organisation recognition conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"Om als bodembeheerorganisatie erkend te worden en erkend te blijven, moet de organisatie aan al de volgende voorwaarden voldoen :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"1° opgericht zijn als een vereniging zonder winstoogmerk conform het Wetboek van vennootschappen en verenigingen;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"2° voldoende representatief zijn voor de verschillende sectoren die betrokken zijn bij het gebruik van bodemmaterialen. Een bodembeheerorganisatie is representatief als in de raad van bestuur twee of meer beroepsorganisaties die voldoende representatief zijn voor de sectoren die bij het gebruik van uitgegraven bodem betrokken zijn, een mandaat bekleden;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"3° uitsluitend als statutair doel hebben om de taken die in dit besluit zijn toegewezen, uit te voeren, studiewerk over bodemmaterialen te verrichten en informatie en advies over bodemmaterialen te verstrekken. Voor de uitvoering van haar taken beschikt de bodembeheerorganisatie over een kwaliteitsborgingssysteem dat de OVAM heeft goedgekeurd;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"4° een of meer natuurlijke personen in dienst hebben die samen een grondige kennis van bodemkunde of geologie, fysica en scheikunde hebben;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"5° een of meer natuurlijke personen in dienst hebben die minstens drie jaar beroepservaring hebben in een milieusector die relevant is voor de uitvoering van bodemsanering of het gebruik van afvalstoffen als grondstof gedurende de zes jaar die aan de datum van de erkenningsaanvraag voorafgaan;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"6° een of meer natuurlijke personen in dienst hebben die een grondige kennis van dit hoofdstuk hebben;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"7° een of meer natuurlijke personen in dienst hebben met de nodige ervaring in de beoordeling van bemonsteringsprocedures en analyseresultaten en in de beoordeling van het technisch verslag op de praktische uitvoerbaarheid ervan;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"8° een of meer natuurlijke personen in dienst hebben die een grondige kennis en ervaring hebben om het gebruik van bodemmaterialen overeenkomstig dit hoofdstuk te garanderen;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"9° voldoen aan een kwaliteitsborgingssysteem dat de organisatie in staat stelt de taken die opgelegd zijn door of krachtens dit besluit, correct en kwaliteitsvol uit te voeren, met inbegrip van de uitvoering van steekproefsgewijze werfcontroles en van het bijhouden van de volgende registers die ter inzage van de toezichthoudende overheid liggen :"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"a) een klachtenregister;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"b) een register van de technische verslagen, met inbegrip van de opmerkingen van de organisatie over die technische verslagen. De technische verslagen worden gedurende vijf jaar bewaard;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"c) een register van de grondverzettoelatingen. De grondverzettoelatingen worden gedurende vijf jaar bewaard;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"d) een register van conformverklaringen van technische verslagen. De conformverklaringen worden gedurende vijf jaar bewaard;"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"e) een register van bodembeheerrapporten. De bodembeheerrapporten worden gedurende vijf jaar bewaard;"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"f) een register waarin onregelmatigheden worden vastgesteld conform de bepalingen van het kwaliteitsborgingssysteem, vermeld in punt 3° ;"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"10° beschikken over een procedure die de organisatie in staat stelt bodemmaterialen te traceren, met inbegrip van het traceren via een niet-erkende tussentijdse opslagplaats, een niet-erkend grondreinigingscentrum of een niet-erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie;"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"11° beschikken over een procedure die de organisatie in staat stelt om een gesloten volumebalans voor de vrijgekomen bodem- en andere materialen te kunnen opmaken;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"12° beschikken over een verzekering die haar beroepsaansprakelijkheid dekt;"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"13° wat de bestuurders en de personen die de rechtspersoon kunnen verbinden betreft : beschikken over hun burgerlijke en politieke rechten en geen strafrechtelijke veroordeling opgelopen hebben voor overtredingen van de milieuwetgeving van een lidstaat van de Europese Unie;"}],"actor":{"text":"Soil management organisation","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},"action":{"text":"To obtain and maintain recognition satisfy article 202 conditions including non-profit legal form, sector representation and specified statutory purpose.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},"limitations":["Unreviewed research from archived Codex version 1520658. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Full article contains additional conditions; not an exhaustive recognition checklist."]}
```

## lk-cee09ec8-61e1-4e14-8fd8-7fd7776e1080

- inputSha256: `0b963d92dd2bd1a57b9255406472651eb1e73acddbceeb9943ea8f2d1550bd9b`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-6c664e4d6bd3869ccb6516d1 (context), flemish-vlarebo-2007/p-6f5f2f80d05cd0e2005b106f (cited), flemish-vlarebo-2007/p-3f20b21dea9a08b99e90694a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cee09ec8-61e1-4e14-8fd8-7fd7776e1080","kind":"obligation","title":"VLAREBO: annual subsidy application supporting material","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-6f5f2f80d05cd0e2005b106f","versionId":"1106195","versionStart":"2008-06-01","quote":"Een jaarlijkse aanvraag tot subsidiëring als vermeld in artikel 135 moet gebaseerd zijn op de volgende prognoses en rapporten :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-6f5f2f80d05cd0e2005b106f","versionId":"1106195","versionStart":"2008-06-01","quote":"1° de twee meest recente saneringsprogramma's, vermeld in artikel 129, 5°;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-6f5f2f80d05cd0e2005b106f","versionId":"1106195","versionStart":"2008-06-01","quote":"2° de prognose van de som van alle bedragen die de bodemsaneringsorganisatie het lopende en het volgende jaar meent te zullen ontvangen in het kader van de door haar gesloten of te sluiten overeenkomsten, vermeld in artikel 97 van het Bodemdecreet;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-6f5f2f80d05cd0e2005b106f","versionId":"1106195","versionStart":"2008-06-01","quote":"3° een financieel jaarverslag, geattesteerd door een bedrijfsrevisor, van het voorbije werkingsjaar."}],"actor":{"text":"Recognised soil remediation organisation","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Base annual subsidy application on two most recent remediation programmes, current and next-year contribution forecasts, and previous financial year report attested by a company auditor.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Unreviewed research from archived Codex version 1106195. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-d136d973-f3f2-4f76-bb7e-0372a781f679

- inputSha256: `d20f2db58566028397fd52bb8d3920419ca0ebb3f08ab33d7ec0714a430e8f53`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-cee1ee24391133d50df32770 (context), flemish-vlarebo-2007/p-91fca202adce2e4604458146 (cited), flemish-vlarebo-2007/p-5bc464a427ef2b2ed9074390 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d136d973-f3f2-4f76-bb7e-0372a781f679","kind":"financial","title":"VLAREBO: specific information fee calculation hourly rates","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-91fca202adce2e4604458146","versionId":"1520660","versionStart":"2025-01-23","quote":"§ 2. Voor de berekening van de kosten doet de OVAM een zo realistisch mogelijke inschatting van het aantal werkuren die verricht zullen moeten worden om de gevraagde informatie aan te leveren, en vermenigvuldigt ze die met het uurtarief van de in te zetten personeelsleden. Dit uurtarief is enkel afhankelijk van het niveau van de ingezette personeelsleden."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-91fca202adce2e4604458146","versionId":"1520660","versionStart":"2025-01-23","quote":"Per niveau is dit uurtarief gelijk aan de gemiddelde kost van een werkuur van de diverse personeelsleden van de OVAM binnen dit niveau, met inbegrip van de overheadkosten. De OVAM maakt deze uurtarieven bekend op haar website en bezorgt ze op eerste verzoek aan iedereen die er om vraagt."}],"actor":{"text":"OVAM","evidenceIds":["e1","e2"]},"action":{"text":"Estimate work hours needed to provide requested information, multiply by staff-level hourly tariff based on average level cost including overhead, publish tariffs and provide on request.","evidenceIds":["e1","e2"]},"limitations":["Unreviewed research from archived Codex version 1520660. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-d178f918-fccf-41f8-b810-e4eb10b6af38

- inputSha256: `c66961aa4c59daf6585849b312cb4c200ce7186d28b83c52201c12c843dfe89c`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-8fb52cadf9f17ec4a723efb9 (context), flemish-vlarebo-2007/p-81d62e577ed243d5f0959153 (cited), flemish-vlarebo-2007/p-a65c9fa6445f9a26a5102a5f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d178f918-fccf-41f8-b810-e4eb10b6af38","kind":"financial","title":"VLAREBO: subsidy maximum","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-81d62e577ed243d5f0959153","versionId":"1335854","versionStart":"2018-04-15","quote":"De subsidie, vermeld in artikel 98 van het Bodemdecreet, is maximaal gelijk aan de som van alle bijdragen die de bodemsaneringsorganisatie ontvangen heeft in het kader van de overeenkomsten die gesloten zijn ter uitvoering van artikel 97 van het Bodemdecreet, met behoud van de toepassing van de bepalingen van het tweede lid."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-81d62e577ed243d5f0959153","versionId":"1335854","versionStart":"2018-04-15","quote":"Voor de evaluatie van de door derden gemaakte en door de erkende bodemsaneringsorganisatie aanvaarde kosten, vermeld in artikel 98 van het Bodemdecreet, moet de erkende bodemsaneringsorganisatie een beoordelingskader aan de OVAM voorleggen. Binnen zestig dagen nadat ze het beoordelingskader ontvangen heeft, keurt de OVAM het goed of legt ze aanvullingen of wijzigingen op. Als de OVAM aanvullingen of wijzigingen oplegt, wordt het aangepaste beoordelingskader aan de OVAM bezorgd binnen een termijn die de OVAM bepaalt. Binnen zestig dagen nadat ze het aangepaste beoordelingskader ontvangen heeft, spreekt de OVAM zich erover uit. Op eenvoudig verzoek van de OVAM moet de erkende bodemsaneringsorganisatie het beoordelingskader aanpassen."}],"actor":{"text":"Recognised soil remediation organisation","evidenceIds":["e1","e2"]},"action":{"text":"The article 98 subsidy is capped at the sum of contributions received under agreements implementing article 97, subject to the second paragraph.","evidenceIds":["e1","e2"]},"limitations":["Unreviewed research from archived Codex version 1335854. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45

- inputSha256: `7bced2a07bf6ecabb77c267dd92bf273abef5b0f473b82029b187f0e7b12f4f0`
- dependencyDigests: `{"lk-3b97731e-7026-40a6-a1c5-6492fec690fe": "6d0a655178e2a8690a6b57a26f2bf366e45353c93632fab4fff6de02d06a477f"}`
- passages: flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (cited), flemish-vlarebo-2007/p-295fd8943f03fcd11670796f (cited), flemish-vlarebo-2007/p-dcf381ee159f8c2e0a5c57d3 (context), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-2d72bfa64d923795dc21819e (cited), flemish-vlarebo-2007/p-e3e00eb355a6fcd537cf0338 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context), flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45","kind":"obligation","title":"VLAREBO art. 173/1, § 1, second paragraph: works contractor holds the client's declaration that no technical report is required","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"Als de opmaak van een technisch verslag niet verplicht is, beschikt de uitvoerder over de verklaring van de bouwheer dat er geen technisch verslag opgemaakt hoeft te worden."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-295fd8943f03fcd11670796f","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-2d72bfa64d923795dc21819e","versionId":"1494947","versionStart":"2024-09-01","quote":"uitvoerder van de werken : de natuurlijke persoon of rechtspersoon die de werken uitvoert in opdracht en voor rekening van de initiatiefnemer van de werken;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen"}],"actor":{"text":"Works contractor (uitvoerder van de werken, art. 158, 10°).","evidenceIds":["e1","e3"]},"action":{"text":"Have available the declaration of the client (bouwheer) that no technical report needs to be drawn up.","evidenceIds":["e1"]},"conditions":[{"text":"Drawing up a technical report is not mandatory for the works (art. 173 exemptions).","evidenceIds":["e1","e5"]},{"text":"Applies whatever the vehicle mass: the art. 173/1, § 2 derogation for vehicles below 3.5 tonnes lifts only the transport report to the recognised soil management organisation, not this duty.","evidenceIds":["e1","e2"]},{"text":"Scope: Chapter on the traceability and use of soil materials as soil, for structural soil use or in a form-stable product (art. 159).","evidenceIds":["e4"]}],"limitations":["Split in LR5 from lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7.","LR5 improvement 2026-12-16: split from the compound record lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7, which two blind Opus initial reviews (run-lr5-opus-w19-c4c2-a and -b, package lp-c4c26a36f17ed1d901e77ee0) found to bundle the art. 173/1 transport-report routes with the separate duty to hold the client's declaration (reviewer b: MAJOR ATOMICITY; reviewer a: MINOR). This record states the duty to hold the client's declaration. Quotations re-checked against the archived text; the original keeps its text and history.","The vehicle-mass derogation of art. 173/1, § 2 (e2) only lifts the duty to report transport to the recognised soil management organisation; on its words it does not lift the duty to hold the declaration. The text sets no form, content, timing or retention period for the declaration; those stay unknown. Whether the duty applies when no soil materials leave the site is not stated (the sentence stands in the transport article); unknown.","Text read in the archived Codex Vlaanderen consolidation of VLAREBO (flemish-vlarebo-2007): art. 173/1 version 1356545 from 1 April 2019, open-ended; art. 173 version 1356544 and art. 159 version 1356530 from 1 April 2019; art. 158 version 1494947 from 1 September 2024; art. 190 version 1356563 from 1 April 2019; art. 200 version 1520657 from 23 January 2025. No later or future version of these articles is archived; the archived Flemish government decree of 16 October 2026 (Chapter 5) amends VLAREBO arts. 62, 135, 137, 140, 155 and inserts 157/1-157/2, not these articles. The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked.","Codes of good practice and OVAM or soil-management-organisation procedures and forms are guidance and were not used as law. VLAREBO enforcement and sanctions (Environmental Code/DABM) are outside this record.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7","evidenceIds":["e1"],"note":"Atomic successor: art. 173/1, § 1, second paragraph, second sentence (client declaration)."},{"type":"DEPENDS_ON","target":"lk-3b97731e-7026-40a6-a1c5-6492fec690fe","evidenceIds":["e1","e5"],"note":"Whether a technical report is mandatory follows from art. 173, stated in that record."}]}
```

## lk-e15163c6-e1d7-4360-97e0-5d3f26a9aab5

- inputSha256: `98e04909491e8eb802568bd440def010eddf9d478c01657fb908436d36f17e27`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context), flemish-vlarebo-2007/p-d4d76ff88a70c20acd83373a (cited), flemish-vlarebo-2007/p-4fc2bfc4af2f7289ea659fb3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e15163c6-e1d7-4360-97e0-5d3f26a9aab5","kind":"deadline","title":"VLAREBO: permit-related remediation project advice","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-d4d76ff88a70c20acd83373a","versionId":"1310287","versionStart":"2017-02-23","quote":"Als het bodemsaneringsproject de exploitatie van ingedeelde inrichtingen omvat die overeenkomstig artikel 6, eerste lid, van het decreet betreffende de omgevingsvergunning vergunningsplichtig zijn, legt de OVAM het ontvankelijke en volledige bodemsaneringsproject binnen een termijn van veertien dagen na ontvangst ervan voor advies voor aan de volgende instanties :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-d4d76ff88a70c20acd83373a","versionId":"1310287","versionStart":"2017-02-23","quote":"1° het college van burgemeester en schepenen van de gemeente waar de gronden gelegen zijn waarop de vergunningsplichtige inrichtingen worden gevestigd;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-d4d76ff88a70c20acd83373a","versionId":"1310287","versionStart":"2017-02-23","quote":"2° de andere overheidsorganen die krachtens artikel 37 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning aangewezen zijn om advies uit te brengen over een omgevingsvergunningsaanvraag voor die inrichtingen, met uitzondering van de OVAM."}],"actor":{"text":"OVAM","evidenceIds":["e1","e2","e3"]},"action":{"text":"Refer an admissible and complete remediation project for advice to the municipal executive and other specified advisory authorities when it involves installations requiring an environmental permit.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"OVAM itself is excluded from the other advisory authorities.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Within 14 days of receipt.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Codex version 1310287. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-e6d5c068-3106-4719-9568-c5644b2c97ae

- inputSha256: `7edbd7fa0355bc893c14ad454f2e9d12aa2514bb325bcd1430734c7ed7977235`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-d3cd5f72d03d7763127461e4 (context), flemish-vlarebo-2007/p-1dcc6a7498e57c4cd9aaf0db (cited), flemish-vlarebo-2007/p-25f01f101b82cc522e5f68f3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e6d5c068-3106-4719-9568-c5644b2c97ae","kind":"deadline","title":"VLAREBO: annual remediation subsidy application","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-1dcc6a7498e57c4cd9aaf0db","versionId":"1520656","versionStart":"2025-01-23","quote":"Een aanvraag tot subsidiëring als vermeld in artikel 135, tweede lid, moet jaarlijks ingediend worden, uiterlijk op 31 maart van het jaar waarop de subsidie betrekking heeft."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-1dcc6a7498e57c4cd9aaf0db","versionId":"1520656","versionStart":"2025-01-23","quote":"Een aanvraag tot subsidiëring als vermeld in artikel 135, derde lid, kan ten vroegste ingediend worden samen met de erkenningsaanvraag, vermeld in artikel 127, § 1."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-1dcc6a7498e57c4cd9aaf0db","versionId":"1520656","versionStart":"2025-01-23","quote":"De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een aanvraag tot subsidiëring een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van de aanvraag. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-1dcc6a7498e57c4cd9aaf0db","versionId":"1520656","versionStart":"2025-01-23","quote":"Als de minister om wijzigingen of aanvullingen verzoekt, wordt de aangepaste aanvraag tot subsidiëring opnieuw ingediend overeenkomstig artikel 135, tweede lid. De minister zendt binnen een termijn van dertig dagen na ontvangst van de aangepaste aanvraag een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van de aangepaste aanvraag tot subsidiëring."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-1dcc6a7498e57c4cd9aaf0db","versionId":"1520656","versionStart":"2025-01-23","quote":"De Vlaamse Regering spreekt zich, uiterlijk op 30 november van het jaar waarop de subsidie betrekking heeft uit over de aanvraag tot subsidiëring. De Vlaamse Regering houdt bij dat besluit rekening met haar besluit over het voorstel van subsidiëringsprogramma en met de beschikbare begrotingskredieten. Ze kan op basis van de intussen verkregen informatie en verslagen, vermeld in artikel 138, verrekenen wat te veel of te weinig werd uitbetaald in de voorgaande jaren."}],"actor":{"text":"Recognised soil remediation organisation seeking annual subsidy","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Submit annual subsidy application under article 135 second paragraph.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Subject to budget credits and programme decision.","evidenceIds":["e1","e2","e3","e4","e5"]}],"timing":[{"text":"By 31 March of the subsidy year; minister acknowledges and states admissibility/completeness within 30 days; Flemish Government decides by 30 November.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Codex version 1520656. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64

- inputSha256: `c502f6a2c79129ed0f4545f3e7e9b062213d6a68b5da2f7d21dbe3d185e24df9`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-e41b3aeca2665c86f0063618 (context), flemish-vlarebo-2007/p-529dfc6fc5716972f44ea88e (cited), flemish-vlarebo-2007/p-75af1c5c13def7fb2fd219d2 (context), flemish-environment-technical-amending-decree-2026-10-16/p-6a67a54a2c473fb32af34b37 (context), flemish-environment-technical-amending-decree-2026-10-16/p-77372ba574e2e1a8ece0ed56 (cited), flemish-environment-technical-amending-decree-2026-10-16/p-eb13d06d54ecad11874b3ad8 (context), flemish-environment-technical-amending-decree-2026-10-16/p-f7256827d9c91e8361726c4c (context), flemish-environment-technical-amending-decree-2026-10-16/p-1c39761fa44d1b10bf4d56bf (cited), flemish-environment-technical-amending-decree-2026-10-16/p-3de8c3d018b2c75f37b60e31 (context), special-act-institutional-reform-1980-08-08/p-cc6ee01ba2629ecd67edd4db (context), special-act-institutional-reform-1980-08-08/p-1fa46494327cc1183e91413e (cited), special-act-institutional-reform-1980-08-08/p-c2f8bcc6679ec37218cf662c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64","kind":"deadline","title":"VLAREBO: subsidy payment timing and deferral until reserves fall below the maximum (version from 6 December 2026)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-529dfc6fc5716972f44ea88e","versionId":"1553781","versionStart":"2026-12-06","quote":"De subsidie wordt uiterlijk op 31 december van het jaar waarop ze betrekking heeft, overgeschreven op de rekening van de bodemsaneringsorganisatie."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-529dfc6fc5716972f44ea88e","versionId":"1553781","versionStart":"2026-12-06","quote":"In afwijking van het eerste lid kan de Vlaamse Regering beslissen de subsidie slechts uit te betalen uiterlijk op 31 december van het jaar waarin de bodemsaneringsorganisatie aantoont dat haar gecumuleerde reserves lager zijn dan het maximumbedrag dat voor het betrokken subsidiejaar werd vastgesteld in de beslissing, vermeld in artikel 137, derde lid."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-529dfc6fc5716972f44ea88e","versionId":"1553781","versionStart":"2026-12-06","quote":"De bodemsaneringsorganisatie levert het bewijs, vermeld in het tweede lid, aan de hand van de documenten, vermeld in artikel 129, 6°, of van gelijkwaardige documenten die door een bedrijfsrevisor zijn geattesteerd."},{"id":"e4","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-77372ba574e2e1a8ece0ed56","quote":"Art. 25. Aan artikel 140 van hetzelfde besluit wordt een tweede en een derde lid toegevoegd, die luiden als volgt:"},{"id":"e5","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-1c39761fa44d1b10bf4d56bf","quote":"Beeld van het Belgisch Staatsblad (pdf) van 26 november 2026"},{"id":"e6","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-1fa46494327cc1183e91413e","quote":"De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen."}],"actor":{"text":"Subsidy-paying authority","evidenceIds":["e1"]},"action":{"text":"Transfer the subsidy to the remediation organisation account.","evidenceIds":["e1","e4"]},"exceptions":[{"text":"The Flemish Government may decide to pay only by 31 December of the year in which the organisation shows that its cumulated reserves are below the maximum set for that subsidy year in the art. 137 decision; the organisation proves this with the art. 129, 6° documents or equivalent documents attested by a company auditor.","evidenceIds":["e2","e3"]}],"timing":[{"text":"By 31 December of the year to which the subsidy relates.","evidenceIds":["e1"]},{"text":"This version applies from 6 December 2026. The amending decree of 16 October 2026 was published in the Belgian Official Gazette of 26 November 2026 and sets no other date for this article, so it binds from the tenth day after the day of publication (special act of 8 August 1980, art. 84, 2°).","evidenceIds":["e5","e6"]}],"limitations":["Successor of lk-4879bc58-d4e9-4435-8dd7-cfd2b61a326c for publisher version 1553781 (from 2026-12-06), the version that replaces the one the earlier proposition quotes. Change: two paragraphs are added that let the Flemish Government defer payment until 31 December of the year in which the organisation shows its cumulated reserves are below the maximum set under art. 137, third paragraph. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md. Amending act: Flemish government decree of 16 October 2026 on technical adjustments in the Omgeving policy area (Gazette 26 November 2026, numac 2026008436), read on 9 December 2026: Art. 25 of the decree of 16 October 2026 adds the second and third paragraphs (deferred payment and its proof). The decree sets no separate commencement for this article: its only commencement provisions are arts. 68 and 69, and art. 68 refers to the entry into force of art. 22 without giving a date. 6 December 2026 is the tenth day after the publication of 26 November 2026, the default of art. 84, 2° of the special act of 8 August 1980 (quoted from the saved Justel consolidation), and matches Codex.","Version dates are publisher metadata, not verified legal applicability. Verify the authentic amending act and its commencement before relying on this; empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Research proposition rejected by Fable: the rule binds no construction or field-service company. Not legal advice."]}
```

## lk-f5dd9441-ad12-4822-bb2e-a4a05cc4610c

- inputSha256: `b458db2fdcfa23f3d3d8bd7fef2df33149f7ac2629191a7aad44ce0bf89e226d`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-ad2be6bda46edb4cf14b8688 (context), flemish-vlarebo-2007/p-d3cd5f72d03d7763127461e4 (cited), flemish-vlarebo-2007/p-1dcc6a7498e57c4cd9aaf0db (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f5dd9441-ad12-4822-bb2e-a4a05cc4610c","kind":"obligation","title":"VLAREBO: remediation organisation subsidy programme procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-d3cd5f72d03d7763127461e4","versionId":"1520655","versionStart":"2025-01-23","versionEnd":"2026-12-05","quote":"Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe bij aangetekende brief tegen ontvangstbewijs minstens vijfjaarlijks een voorstel van subsidiëringsprogramma bezorgen aan de Vlaamse Regering, per adres van de minister, volgens de voorwaarden, vermeld in artikel 136 en 137."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-d3cd5f72d03d7763127461e4","versionId":"1520655","versionStart":"2025-01-23","versionEnd":"2026-12-05","quote":"Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks bij aangetekende brief tegen ontvangstbewijs een aanvraag tot subsidiëring indienen bij de Vlaamse Regering, per adres van de minister, volgens de voorwaarden, vermeld in artikel 138 en 139."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-d3cd5f72d03d7763127461e4","versionId":"1520655","versionStart":"2025-01-23","versionEnd":"2026-12-05","quote":"De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren."}],"actor":{"text":"Recognised remediation organisation seeking article 98 subsidy","evidenceIds":["e1","e2","e3"]},"action":{"text":"Submit programme proposal by registered letter against receipt to Flemish Government via minister; following approval, file annual subsidy application by registered letter against receipt.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Programme at least every five years; subsidy application annually after approval.","evidenceIds":["e1","e2","e3"]}],"limitations":["Research proposition rejected by Fable, from archived Codex version 1520655. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","The quoted version is replaced by a later version; see successor lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-be4ac5a4ce957d8c4afbff6b (context by lk-cc3354e1-195f-4160-a50d-8cbcbf9072e3)

```text
Als de OVAM van oordeel is dat het waterbodemonderzoek conform de vereisten, vermeld in artikel 125 van het Bodemdecreet werd uitgevoerd, reikt ze een conformiteitsattest voor het waterbodemonderzoek uit.
Als in het verslag van het waterbodemonderzoek gegevens als vermeld in artikel 125, § 4, tweede lid, van het Bodemdecreet opgenomen zijn, kan de OVAM een uitspraak over die gegevens in het conformiteitsattest van het waterbodemonderzoek opnemen.
```

### flemish-vlarebo-2007 p-0375420be48b0da3a0b4acb5 (cited by lk-cc3354e1-195f-4160-a50d-8cbcbf9072e3)

```text
Als de OVAM van oordeel is dat het waterbodemonderzoek niet conform de vereisten van artikel 125 van het Bodemdecreet werd uitgevoerd, legt ze aanvullende onderzoeksverrichtingen op. De OVAM bepaalt de termijn waarbinnen de aanvullende onderzoeksverrichtingen moeten worden uitgevoerd en het verslag ervan bij de OVAM moet worden ingediend. Als de aanvullende onderzoeksverrichtingen niet of in onvoldoende mate werden uitgevoerd, kan de minister de OVAM gelasten ambtshalve de nodige aanvullende onderzoeksverrichtingen uit te voeren.
```

### flemish-vlarebo-2007 p-84f8ee8d30090de187bffe15 (context by lk-cc3354e1-195f-4160-a50d-8cbcbf9072e3)

```text
De OVAM stelt de opdrachtgever van het waterbodemonderzoek in kennis van de beslissingen, vermeld in artikelen 155 en 156.
```

### flemish-vlarebo-2007 p-25f01f101b82cc522e5f68f3 (context by lk-cd341b92-185c-4512-a33d-6ec338d6e3e3, lk-e6d5c068-3106-4719-9568-c5644b2c97ae)

```text
Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :
1° de identiteit van de uitvoerder van de werken;
2° de identiteit van de vervoerder;
3° de datum van transport van de bodemmaterialen;
4° de plaats van oorsprong van de bodemmaterialen;
5° de plaats van bestemming van de bodemmaterialen;
6° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft.
Na de uitvoering van de werken meldt de uitvoerder van de werken de hoeveelheid geleverde bodemmaterialen aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-063c3a200428a00c97dc32d5 (cited by lk-cd341b92-185c-4512-a33d-6ec338d6e3e3)

```text
Om als bodembeheerorganisatie erkend te worden en erkend te blijven, moet de organisatie aan al de volgende voorwaarden voldoen :
1° opgericht zijn als een vereniging zonder winstoogmerk conform het Wetboek van vennootschappen en verenigingen;
2° voldoende representatief zijn voor de verschillende sectoren die betrokken zijn bij het gebruik van bodemmaterialen. Een bodembeheerorganisatie is representatief als in de raad van bestuur twee of meer beroepsorganisaties die voldoende representatief zijn voor de sectoren die bij het gebruik van uitgegraven bodem betrokken zijn, een mandaat bekleden;
3° uitsluitend als statutair doel hebben om de taken die in dit besluit zijn toegewezen, uit te voeren, studiewerk over bodemmaterialen te verrichten en informatie en advies over bodemmaterialen te verstrekken. Voor de uitvoering van haar taken beschikt de bodembeheerorganisatie over een kwaliteitsborgingssysteem dat de OVAM heeft goedgekeurd;
4° een of meer natuurlijke personen in dienst hebben die samen een grondige kennis van bodemkunde of geologie, fysica en scheikunde hebben;
5° een of meer natuurlijke personen in dienst hebben die minstens drie jaar beroepservaring hebben in een milieusector die relevant is voor de uitvoering van bodemsanering of het gebruik van afvalstoffen als grondstof gedurende de zes jaar die aan de datum van de erkenningsaanvraag voorafgaan;
6° een of meer natuurlijke personen in dienst hebben die een grondige kennis van dit hoofdstuk hebben;
7° een of meer natuurlijke personen in dienst hebben met de nodige ervaring in de beoordeling van bemonsteringsprocedures en analyseresultaten en in de beoordeling van het technisch verslag op de praktische uitvoerbaarheid ervan;
8° een of meer natuurlijke personen in dienst hebben die een grondige kennis en ervaring hebben om het gebruik van bodemmaterialen overeenkomstig dit hoofdstuk te garanderen;
9° voldoen aan een kwaliteitsborgingssysteem dat de organisatie in staat stelt de taken die opgelegd zijn door of krachtens dit besluit, correct en kwaliteitsvol uit te voeren, met inbegrip van de uitvoering van steekproefsgewijze werfcontroles en van het bijhouden van de volgende registers die ter inzage van de toezichthoudende overheid liggen :
a) een klachtenregister;
b) een register van de technische verslagen, met inbegrip van de opmerkingen van de organisatie over die technische verslagen. De technische verslagen worden gedurende vijf jaar bewaard;
c) een register van de grondverzettoelatingen. De grondverzettoelatingen worden gedurende vijf jaar bewaard;
d) een register van conformverklaringen van technische verslagen. De conformverklaringen worden gedurende vijf jaar bewaard;
e) een register van bodembeheerrapporten. De bodembeheerrapporten worden gedurende vijf jaar bewaard;
f) een register waarin onregelmatigheden worden vastgesteld conform de bepalingen van het kwaliteitsborgingssysteem, vermeld in punt 3° ;
10° beschikken over een procedure die de organisatie in staat stelt bodemmaterialen te traceren, met inbegrip van het traceren via een niet-erkende tussentijdse opslagplaats, een niet-erkend grondreinigingscentrum of een niet-erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie;
11° beschikken over een procedure die de organisatie in staat stelt om een gesloten volumebalans voor de vrijgekomen bodem- en andere materialen te kunnen opmaken;
12° beschikken over een verzekering die haar beroepsaansprakelijkheid dekt;
13° wat de bestuurders en de personen die de rechtspersoon kunnen verbinden betreft : beschikken over hun burgerlijke en politieke rechten en geen strafrechtelijke veroordeling opgelopen hebben voor overtredingen van de milieuwetgeving van een lidstaat van de Europese Unie;
```

### flemish-vlarebo-2007 p-15e4d207450cb8abac0a457b (context by lk-cd341b92-185c-4512-a33d-6ec338d6e3e3)

```text
14° op verzoek van de OVAM al de volgende gegevens ter beschikken stellen :
a) de informatie over verontreinigde gronden;
b) de milieuhygiënische kwaliteit en het gebruik van de bodemmaterialen;
c) het gebruik van bodemmaterialen als alternatief voor primaire oppervlaktedelfstoffen. De organisatie rapporteert daarover conform een code van goede praktijk. Als documenten door een geïnformatiseerd systeem worden opgemaakt, uitgereikt, ontvangen of bewaard, worden de gegevens die op informatiedragers geplaatst zijn, in een leesbare en verstaanbare vorm aan de OVAM bezorgd.
De grondige kennis, vermeld in het eerste lid, 4°, wordt aangetoond met academische diploma's, diploma's van het hoger onderwijs van het lange type of daarmee gelijkgestelde diploma's, uitgereikt in een lidstaat van de Europese Unie.
De ervaring, vermeld in het eerste lid, 5°, 7° en 8°, wordt aangetoond aan de hand van een curriculum vitae.
De grondige kennis, vermeld in het eerste lid, 6° en 8°, wordt aangetoond aan de hand van een curriculum vitae of aan de hand van een interview, afgenomen door en op verzoek van de OVAM.
```

### flemish-vlarebo-2007 p-6c664e4d6bd3869ccb6516d1 (context by lk-cee09ec8-61e1-4e14-8fd8-7fd7776e1080)

```text
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een voorstel van subsidiëringsprogramma een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van het voorstel. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt het aangepaste voorstel van subsidiëringsprogramma opnieuw ingediend overeenkomstig artikel 135, eerste lid. De minister zendt binnen dertig dagen na ontvangst van het aangepaste voorstel een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van het voorstel van subsidiëringsprogramma.
Op advies van de OVAM bezorgt de minister een voorstel van beslissing over het voorstel van subsidiëringsprogramma aan de Vlaamse Regering. De Vlaamse Regering spreekt zich uit over het voorstel van subsidiëringsprogramma binnen een termijn van negentig dagen na het versturen van het ontvangstbewijs waarbij het voorstel tot subsidiëringsprogramma ontvankelijk en volledig werd verklaard. Binnen tien dagen nadat de beslissing genomen is, wordt die aan de bodemsaneringsorganisatie betekend.
Alle documenten die met de toepassing van dit artikel verstuurd worden, worden verstuurd bij aangetekende brief tegen ontvangstbewijs.
```

### flemish-vlarebo-2007 p-6f5f2f80d05cd0e2005b106f (cited by lk-cee09ec8-61e1-4e14-8fd8-7fd7776e1080)

```text
Een jaarlijkse aanvraag tot subsidiëring als vermeld in artikel 135 moet gebaseerd zijn op de volgende prognoses en rapporten :
1° de twee meest recente saneringsprogramma's, vermeld in artikel 129, 5°;
2° de prognose van de som van alle bedragen die de bodemsaneringsorganisatie het lopende en het volgende jaar meent te zullen ontvangen in het kader van de door haar gesloten of te sluiten overeenkomsten, vermeld in artikel 97 van het Bodemdecreet;
3° een financieel jaarverslag, geattesteerd door een bedrijfsrevisor, van het voorbije werkingsjaar.
```

### flemish-vlarebo-2007 p-3f20b21dea9a08b99e90694a (context by lk-cee09ec8-61e1-4e14-8fd8-7fd7776e1080)

```text
De subsidie wordt uiterlijk op 31 december van het jaar waarop ze betrekking heeft, overgeschreven op de rekening van de bodemsaneringsorganisatie.
```

### flemish-vlarebo-2007 p-cee1ee24391133d50df32770 (context by lk-d136d973-f3f2-4f76-bb7e-0372a781f679)

```text
§ 1. Het bedrag van de retributie voor specifieke informatie als vermeld in artikel 19 is gelijk aan de kosten voor het verstrekken van de gevraagde informatie en wordt bepaald door de OVAM na de beoordeling van de ontvankelijkheid van de vraag tot maatwerk.
```

### flemish-vlarebo-2007 p-91fca202adce2e4604458146 (cited by lk-d136d973-f3f2-4f76-bb7e-0372a781f679)

```text
§ 2. Voor de berekening van de kosten doet de OVAM een zo realistisch mogelijke inschatting van het aantal werkuren die verricht zullen moeten worden om de gevraagde informatie aan te leveren, en vermenigvuldigt ze die met het uurtarief van de in te zetten personeelsleden. Dit uurtarief is enkel afhankelijk van het niveau van de ingezette personeelsleden.
Per niveau is dit uurtarief gelijk aan de gemiddelde kost van een werkuur van de diverse personeelsleden van de OVAM binnen dit niveau, met inbegrip van de overheadkosten. De OVAM maakt deze uurtarieven bekend op haar website en bezorgt ze op eerste verzoek aan iedereen die er om vraagt.
```

### flemish-vlarebo-2007 p-5bc464a427ef2b2ed9074390 (context by lk-d136d973-f3f2-4f76-bb7e-0372a781f679)

```text
...
```

### flemish-vlarebo-2007 p-8fb52cadf9f17ec4a723efb9 (context by lk-d178f918-fccf-41f8-b810-e4eb10b6af38)

```text
§ 6. Bij opheffing van de erkenning heeft de bodemsaneringsorganisatie alleen de mogelijkheid om opnieuw erkend te worden na het doorlopen van een nieuwe procedure tot erkenning als vermeld in artikelen 126 tot en met 128.
```

### flemish-vlarebo-2007 p-81d62e577ed243d5f0959153 (cited by lk-d178f918-fccf-41f8-b810-e4eb10b6af38)

```text
De subsidie, vermeld in artikel 98 van het Bodemdecreet, is maximaal gelijk aan de som van alle bijdragen die de bodemsaneringsorganisatie ontvangen heeft in het kader van de overeenkomsten die gesloten zijn ter uitvoering van artikel 97 van het Bodemdecreet, met behoud van de toepassing van de bepalingen van het tweede lid.
Voor de evaluatie van de door derden gemaakte en door de erkende bodemsaneringsorganisatie aanvaarde kosten, vermeld in artikel 98 van het Bodemdecreet, moet de erkende bodemsaneringsorganisatie een beoordelingskader aan de OVAM voorleggen. Binnen zestig dagen nadat ze het beoordelingskader ontvangen heeft, keurt de OVAM het goed of legt ze aanvullingen of wijzigingen op. Als de OVAM aanvullingen of wijzigingen oplegt, wordt het aangepaste beoordelingskader aan de OVAM bezorgd binnen een termijn die de OVAM bepaalt. Binnen zestig dagen nadat ze het aangepaste beoordelingskader ontvangen heeft, spreekt de OVAM zich erover uit. Op eenvoudig verzoek van de OVAM moet de erkende bodemsaneringsorganisatie het beoordelingskader aanpassen.
```

### flemish-vlarebo-2007 p-a65c9fa6445f9a26a5102a5f (context by lk-d178f918-fccf-41f8-b810-e4eb10b6af38)

```text
De zekerheidsteller kan bij de OVAM een aanvraag indienen om het bedrag of de looptijd van de gestelde financiële zekerheid te verminderen. De OVAM neemt hierover een beslissing, rekening houdend met de resultaten van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet werd gesteld en met de nog uit te voeren verplichtingen.
```

### flemish-vlarebo-2007 p-48c01337e07fd6fc22e13b6d (cited by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen :
1° de bodemmaterialen zijn afkomstig van een niet-verdachte grond en het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt of afkomstig is van het triëren en wassen van een oogst uit de vollegrond, bedraagt minder dan 250 m3;
2° de bodemmaterialen zijn afkomstig van een verdachte grond, het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt, bedraagt minder dan 250 m3 en de bodemmaterialen worden binnen de kadastrale werkzone gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een kadastrale werkzone;
3° de bodemmaterialen worden binnen de zone voor het gebruik ter plaatse opnieuw gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een zone voor het gebruik ter plaatse;
4° de bodemmaterialen worden uitgegraven, gebaggerd of geruimd in het kader van de uitvoering van een bodemsaneringsproject en worden gebruikt volgens de voorwaarden van het conformiteitsattest van het bodemsaneringsproject of het beperkt bodemsaneringsproject.
In afwijking van de gevallen, vermeld in het eerste lid, 1° en 2°, wordt toch een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt als de bodemmaterialen afkomstig zijn van een partij die is samengesteld uit verschillende kleine partijen uitgegraven bodem, bagger- en ruimingsspecie of bentonietslib die van herkomst verschillen, en als het totale volume van de samengestelde partij bodemmaterialen groter is of was dan 250 m3.
```

### flemish-vlarebo-2007 p-8aa9def2dcd80669b66cd5f3 (cited by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
§ 1. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, maar waarbij dat technisch verslag pas na de uitvoering van de werken in een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie wordt opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 190, § 2, eerste lid.
Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200. Als de opmaak van een technisch verslag niet verplicht is, beschikt de uitvoerder over de verklaring van de bouwheer dat er geen technisch verslag opgemaakt hoeft te worden.
```

### flemish-vlarebo-2007 p-295fd8943f03fcd11670796f (cited by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-dcf381ee159f8c2e0a5c57d3 (context by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
§ 3. Voor de georganiseerde regelmatige afvoer naar een vaste vergunde inrichting van bodemmaterialen, afkomstig van werken aan nutsvoorzieningen, kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
Voor de georganiseerde regelmatige afvoer van grondbrij kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### flemish-vlarebo-2007 p-2d72bfa64d923795dc21819e (cited by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
3) de aard van de verontreiniging;
4) de ernst van de verontreiniging;
e) de specifieke toepassing van bodemmaterialen die in het verleden aangevoerd zijn.
Het project kan bestaan uit de uitvoering van natuurinrichting, landinrichting of landschapsaanleg, of de ontwikkeling van een bouwwerk, infrastructuur of een civieltechnische toepassing, of meerdere van die elementen samen, waarbij de verwezenlijking van die elementen een geografisch of operationeel samenhangend geheel vormt dat gefaseerd kan worden uitgevoerd en voorwerp kan zijn van afzonderlijke vergunningen of machtigingen;
6° ontvangende grond : de grond waarop bodemmaterialen worden gebruikt;
7° ontvanger : de natuurlijke persoon of rechtspersoon die de bodemmaterialen gebruikt voor rekening van de eindgebruiker of de eindgebruiker zelf;
8° opmetingstabel : de tabel waarop de volumes en de gebruiksmogelijkheden van de bodemmaterialen vermeld staan;
9° tussentijdse opslagplaats : de locatie voor een in de tijd beperkte opslag van bodemmaterialen in afwachting van het gebruik ervan;
10° uitvoerder van de werken : de natuurlijke persoon of rechtspersoon die de werken uitvoert in opdracht en voor rekening van de initiatiefnemer van de werken;
11° verdachte grond :
a) risicogrond;
b) grond die opgenomen is in het Grondeninformatieregister, als in een bodemonderzoek in het vaste deel van de aarde van die grond concentraties van stoffen zijn aangetroffen die hoger liggen dan de richtwaarden voor de bodemkwaliteit voor het vaste deel van de aarde;
c) openbare weg, oude wegbedding en wegberm;
d) grond waarvoor aanwijzingen bestaan van de aanwezigheid in het vaste deel van de aarde van stoffen in concentraties die hoger liggen dan de richtwaarden voor de bodemkwaliteit van het vaste deel van de aarde, en die is aangewezen door de minister;
e) waterbodem van een oppervlaktewaterlichaam waarin huishoudelijk afvalwater of bedrijfsafvalwater wordt geloosd, of die hemelwater ontvangt dat afkomstig is van een gewest-, provinciale en snelweg;
12° vormvast product : elk product waarin bodemmaterialen worden gebruikt en dat vormvast is gemaakt door bindmiddelen of thermische processen;
13° zone voor het gebruik ter plaatse : de zone waarin de bodemmaterialen op dezelfde plaats worden teruggelegd;
14° zoneringsplan : het plan van de plaats van de uitgraving, het baggeren of het ruimen waarop de verschillende gebruiksmogelijkheden van de uit te graven of van de uit te baggeren of te ruimen waterbodem grafisch worden voorgesteld, of het plan waarop de indeling van de verschillende gebruiksmogelijkheden van de deelpartijen van een partij opgeslagen bodemmaterialen grafisch worden voorgesteld.
```

### flemish-vlarebo-2007 p-e3e00eb355a6fcd537cf0338 (context by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
Een kadastrale werkzone wordt afgebakend conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister. De code van goede praktijk voor de afbakening van een kadastrale werkzone wordt op voorstel van de OVAM vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-a37bd0d900424041353bf417 (context by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
De exploitant betekent zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 122, § 5, van het Bodemdecreet met een brief aan de OVAM. Hij doet dat, op straffe van verval, binnen een termijn van negentig dagen na de ontvangst van de aanmaning om een beschrijvend bodemonderzoek uit te voeren of om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of voldaan is aan de voorwaarden, vermeld in artikel 122, § 5, van het Bodemdecreet. De OVAM brengt de exploitant binnen een termijn van zestig dagen na de ontvangst van het gemotiveerde standpunt op de hoogte van haar beslissing.
```

### flemish-vlarebo-2007 p-f80ce151c8ea2359416d4352 (cited by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen :
1° als bodem;
2° voor bouwkundig bodemgebruik;
3° in een vormvast product.
```

### flemish-vlarebo-2007 p-66cf8286c6f6643e76f6267d (context by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
Het is verboden om verscheidene partijen uitgegraven bodem met verschillende milieuhygiënische kwaliteit tijdens of na de uitgraving ervan te mengen met de bedoeling om door de lagere concentratie van één of meer stoffen die aanwezig zijn in de uitgegraven bodem, voor de aldus gemengde uitgegraven bodem een gebruiksmethode in aanmerking te laten komen die voor de niet-gemengde uitgegraven bodem niet is toegestaan.
```

### flemish-vlarebo-2007 p-6fb322968c4e242d4c43e1da (context by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
In afwijking van artikel 168 kunnen bodemmaterialen die voldoen aan de voorwaarden voor gebruik als bodem binnen de kadastrale werkzone, vermeld in artikel 164 en 165, voor bouwkundig bodemgebruik of in een vormvast product worden gebruikt binnen de kadastrale werkzone.
```

### flemish-vlarebo-2007 p-5c3e48a5bca3b385c4cebe29 (context by lk-e15163c6-e1d7-4360-97e0-5d3f26a9aab5)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO' met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-d4d76ff88a70c20acd83373a (cited by lk-e15163c6-e1d7-4360-97e0-5d3f26a9aab5)

```text
Als het bodemsaneringsproject de exploitatie van ingedeelde inrichtingen omvat die overeenkomstig artikel 6, eerste lid, van het decreet betreffende de omgevingsvergunning vergunningsplichtig zijn, legt de OVAM het ontvankelijke en volledige bodemsaneringsproject binnen een termijn van veertien dagen na ontvangst ervan voor advies voor aan de volgende instanties :
1° het college van burgemeester en schepenen van de gemeente waar de gronden gelegen zijn waarop de vergunningsplichtige inrichtingen worden gevestigd;
2° de andere overheidsorganen die krachtens artikel 37 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning aangewezen zijn om advies uit te brengen over een omgevingsvergunningsaanvraag voor die inrichtingen, met uitzondering van de OVAM.
```

### flemish-vlarebo-2007 p-4fc2bfc4af2f7289ea659fb3 (context by lk-e15163c6-e1d7-4360-97e0-5d3f26a9aab5)

```text
Als het bodemsaneringsproject stedenbouwkundige handelingen omvat die overeenkomstig artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening vergunningsplichtig zijn, legt de OVAM het ontvankelijke en volledige bodemsaneringsproject binnen een termijn van veertien dagen na ontvangst ervan voor advies voor aan de gewestelijke omgevingsambtenaar.
```

### flemish-vlarebo-2007 p-d3cd5f72d03d7763127461e4 (cited by lk-e6d5c068-3106-4719-9568-c5644b2c97ae, lk-f5dd9441-ad12-4822-bb2e-a4a05cc4610c)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe bij aangetekende brief tegen ontvangstbewijs minstens vijfjaarlijks een voorstel van subsidiëringsprogramma bezorgen aan de Vlaamse Regering, per adres van de minister, volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks bij aangetekende brief tegen ontvangstbewijs een aanvraag tot subsidiëring indienen bij de Vlaamse Regering, per adres van de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-vlarebo-2007 p-1dcc6a7498e57c4cd9aaf0db (cited by lk-e6d5c068-3106-4719-9568-c5644b2c97ae, lk-f5dd9441-ad12-4822-bb2e-a4a05cc4610c)

```text
Een aanvraag tot subsidiëring als vermeld in artikel 135, tweede lid, moet jaarlijks ingediend worden, uiterlijk op 31 maart van het jaar waarop de subsidie betrekking heeft.
Een aanvraag tot subsidiëring als vermeld in artikel 135, derde lid, kan ten vroegste ingediend worden samen met de erkenningsaanvraag, vermeld in artikel 127, § 1.
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een aanvraag tot subsidiëring een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van de aanvraag. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt de aangepaste aanvraag tot subsidiëring opnieuw ingediend overeenkomstig artikel 135, tweede lid. De minister zendt binnen een termijn van dertig dagen na ontvangst van de aangepaste aanvraag een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van de aangepaste aanvraag tot subsidiëring.
De Vlaamse Regering spreekt zich, uiterlijk op 30 november van het jaar waarop de subsidie betrekking heeft uit over de aanvraag tot subsidiëring. De Vlaamse Regering houdt bij dat besluit rekening met haar besluit over het voorstel van subsidiëringsprogramma en met de beschikbare begrotingskredieten. Ze kan op basis van de intussen verkregen informatie en verslagen, vermeld in artikel 138, verrekenen wat te veel of te weinig werd uitbetaald in de voorgaande jaren.
```

### flemish-vlarebo-2007 p-e41b3aeca2665c86f0063618 (context by lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een voorstel van subsidiëringsprogramma een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van het voorstel. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt het aangepaste voorstel van subsidiëringsprogramma opnieuw ingediend overeenkomstig artikel 135, eerste lid. De minister zendt binnen dertig dagen na ontvangst van het aangepaste voorstel een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van het voorstel van subsidiëringsprogramma.
Op advies van de OVAM bezorgt de minister een voorstel van beslissing over het voorstel van subsidiëringsprogramma aan de Vlaamse Regering. De Vlaamse Regering spreekt zich uit over het voorstel van subsidiëringsprogramma binnen een termijn van negentig dagen na het versturen van het ontvangstbewijs waarbij het voorstel tot subsidiëringsprogramma ontvankelijk en volledig werd verklaard. Binnen tien dagen nadat de beslissing genomen is, wordt die aan de bodemsaneringsorganisatie betekend.
```

### flemish-vlarebo-2007 p-529dfc6fc5716972f44ea88e (cited by lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
De subsidie wordt uiterlijk op 31 december van het jaar waarop ze betrekking heeft, overgeschreven op de rekening van de bodemsaneringsorganisatie.
In afwijking van het eerste lid kan de Vlaamse Regering beslissen de subsidie slechts uit te betalen uiterlijk op 31 december van het jaar waarin de bodemsaneringsorganisatie aantoont dat haar gecumuleerde reserves lager zijn dan het maximumbedrag dat voor het betrokken subsidiejaar werd vastgesteld in de beslissing, vermeld in artikel 137, derde lid.
De bodemsaneringsorganisatie levert het bewijs, vermeld in het tweede lid, aan de hand van de documenten, vermeld in artikel 129, 6°, of van gelijkwaardige documenten die door een bedrijfsrevisor zijn geattesteerd.
```

### flemish-vlarebo-2007 p-75af1c5c13def7fb2fd219d2 (context by lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Als de OVAM van oordeel is dat het waterbodemonderzoek conform de vereisten, vermeld in artikel 125 van het Bodemdecreet werd uitgevoerd, reikt ze een conformiteitsattest voor het waterbodemonderzoek uit.
Als in het verslag van het waterbodemonderzoek gegevens als vermeld in artikel 125, §1, tweede lid, van het Bodemdecreet opgenomen zijn, kan de OVAM een uitspraak over die gegevens in het conformiteitsattest van het waterbodemonderzoek opnemen.
```

### flemish-environment-technical-amending-decree-2026-10-16 p-6a67a54a2c473fb32af34b37 (context by lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Art. 24. In artikel 137 van hetzelfde besluit wordt het vierde lid opgeheven.
```

### flemish-environment-technical-amending-decree-2026-10-16 p-77372ba574e2e1a8ece0ed56 (cited by lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Art. 25. Aan artikel 140 van hetzelfde besluit wordt een tweede en een derde lid toegevoegd, die luiden als volgt:
"In afwijking van het eerste lid kan de Vlaamse Regering beslissen de subsidie slechts uit te betalen uiterlijk op 31 december van het jaar waarin de bodemsaneringsorganisatie aantoont dat haar gecumuleerde reserves lager zijn dan het maximumbedrag dat voor het betrokken subsidiejaar werd vastgesteld in de beslissing, vermeld in artikel 137, derde lid.
De bodemsaneringsorganisatie levert het bewijs, vermeld in het tweede lid, aan de hand van de documenten, vermeld in artikel 129, 6�, of van gelijkwaardige documenten die door een bedrijfsrevisor zijn geattesteerd.".
```

### flemish-environment-technical-amending-decree-2026-10-16 p-eb13d06d54ecad11874b3ad8 (context by lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Art. 26. In artikel 155, tweede lid, van hetzelfde besluit wordt de zinsnede "artikel 125, § 4, tweede lid" vervangen door de zinsnede "artikel 125, § 1, tweede lid".
```

### flemish-environment-technical-amending-decree-2026-10-16 p-f7256827d9c91e8361726c4c (context by lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Art. 70. De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Brussel, 16 oktober 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Omgeving en Landbouw,
J. BROUNS
```

### flemish-environment-technical-amending-decree-2026-10-16 p-1c39761fa44d1b10bf4d56bf (cited by lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2026/10/16/2026008436/staatsblad Link kopi�ren
Beeld van het Belgisch Staatsblad (pdf) van 26 november 2026
JUSTEL - Geconsolideerde wetgeving
```

### flemish-environment-technical-amending-decree-2026-10-16 p-3de8c3d018b2c75f37b60e31 (context by lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Externe link
Raad van State
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright � 2024 Belgische Federale Overheidsdiensten
```

### special-act-institutional-reform-1980-08-08 p-cc6ee01ba2629ecd67edd4db (context by lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Art. 83. � 1. De (Regering), in de tot de bevoegdheid van de Gemeenschap of het Gewest behorende aangelegenheden : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1� Beraadslaagt over ieder ontwerp van decreet of van koninklijk besluit of besluit, al naar het geval;
2� Stelt de bestemming van de begrotingskredieten voor;
3� Ontwerpt en co�rdineert het beleid van de Gemeenschap of het Gewest.
� 2. Het beraad in de (Regering) komt in de plaats van het bij wet of koninklijk besluit voorgeschreven overleg in de Ministerraad of in een nationaal Ministercomit�, telkens als het om een zaak gaat die tot de bevoegdheid van de (Regering) behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
� 3. De bevoegdheden toegewezen aan een Minister bij wet, bij decreet of bij koninklijk besluit, worden uitgeoefend door de (Regering), telkens als het om een zaak gaat die tot de bevoegdheid van deze laatste behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Afdeling 4. _ Bekendmaking en inwerkingtreding van de besluiten.
```

### special-act-institutional-reform-1980-08-08 p-1fa46494327cc1183e91413e (cited by lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Art. 84.De bekendmaking en de inwerkingtreding van de besluiten van de (Regeringen) geschieden als volgt : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1� De besluiten van de (Regeringen) worden in het Belgisch Staatsblad bekendgemaakt met een vertaling in het Frans of in het Nederlands, naargelang van het geval. De besluiten van de (Waalse Regering) worden bekendgemaakt met bovendien een vertaling in het Duits. [1 Bij het verrichten van het vertaalwerk in het Duits houdt men rekening met de regels inzake terminologie zoals het bevoegde orgaan van de Duitstalige Gemeenschap ze heeft vastgelegd.]1 <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Wanneer zij geen belang hebben voor de algemeenheid van de burgers, mogen de in het eerste lid bedoelde besluiten evenwel bij uittreksel bekendgemaakt worden of het voorwerp zijn van een gewone vermelding in het Belgisch Staatsblad; wanneer hun bekendmaking geen openbaar nut heeft, mag daarvan afgezien worden.
2� De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen.
De besluiten waarvan kennis is gegeven aan de belanghebbenden, worden verbindend zodra daarvan kennis is gegeven of vanaf de bekendmaking, als deze voorafgaat.
----------
(1)<W 2024-01-24/05, art. 4, 061; Inwerkingtreding : 01-02-2024>
```

### special-act-institutional-reform-1980-08-08 p-c2f8bcc6679ec37218cf662c (context by lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Art. 85. (opgeheven) <W 1993-07-16/30, art. 64, � 1, 006; Inwerkingtreding : 1993-07-30>
```

### flemish-vlarebo-2007 p-ad2be6bda46edb4cf14b8688 (context by lk-f5dd9441-ad12-4822-bb2e-a4a05cc4610c)

```text
Een bodemsaneringsorganisatie kan erkend worden door de Vlaamse Regering als ze voldoet aan de voorwaarden van het Bodemdecreet, en aan de volgende aanvullende erkenningsvoorwaarden :
1° een bodemsaneringsorganisatie is opgericht als vereniging zonder winstgevend doel overeenkomstig het Wetboek van vennootschappen en verenigingen;
2° een bodemsaneringsorganisatie heeft als statutair doel de uitvoering van de opdrachten, vermeld in artikelen 96 en 97 van het Bodemdecreet;
3° de bestuurders van de bodemsaneringsorganisatie en de personen die de bodemsaneringsorganisatie kunnen verbinden, hebben hun burgerlijke en politieke rechten.
```

