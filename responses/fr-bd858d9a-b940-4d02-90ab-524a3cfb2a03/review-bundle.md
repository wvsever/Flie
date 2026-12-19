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
  "seconds": 11.9,
  "detail": "run by the remote factory executor at 593c1a2157b5bd278aa2e423653ee62005c3ff3d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at 593c1a2157b5bd278aa2e423653ee62005c3ff3d"
 }
]
```

## lk-0457fc5d-bf1f-4514-a69d-52a9e7e80cdc

- inputSha256: `1f82cbc35ee5fe9a43c1b426622ef441ac9944d5c1ff0f9a0e68b4fe00e858bb`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context), eu-clp-regulation-1272-2008/p-85de53858830bd1745a1ecdb (cited), eu-clp-regulation-1272-2008/p-42da5efc97d3bfaf33333cee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0457fc5d-bf1f-4514-a69d-52a9e7e80cdc","kind":"deadline","title":"CLP Article 30(1): stricter classification label updates","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-85de53858830bd1745a1ecdb","quote":"In geval van een wijziging van de indeling of etikettering van een stof of een mengsel, die leidt tot de toevoeging van een nieuwe gevarenklasse of een strengere indeling, of die nieuwe aanvullende informatie op het etiket overeenkomstig artikel 25 vereist, zorgt de leverancier van die stof of dat mengsel ervoor dat het etiket wordt bijgewerkt zonder onnodige vertraging en in elk geval uiterlijk binnen zes maanden nadat de resultaten van de in artikel 15, lid 4, bedoelde nieuwe evaluatie zijn verkregen door, of zijn meegedeeld aan, die leverancier."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-85de53858830bd1745a1ecdb","quote":"De leden 1 en 2 zijn niet van toepassing wanneer een wijziging van de indeling en etikettering van een stof of mengsel het gevolg is van een geharmoniseerde indeling en etikettering van een stof in een op grond van artikel 37, lid 5, vastgestelde gedelegeerde handeling of van een bepaling in een op grond van artikel 53, lid 1, vastgestelde gedelegeerde handeling."}],"actor":{"text":"Supplier.","evidenceIds":["e1","e2"]},"action":{"text":"Update label.","evidenceIds":["e1","e2"]},"conditions":[{"text":"New hazard class, stricter classification or new Article 25 supplementary label information.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Article 30(3) delegated-act changes excluded.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Without undue delay; at latest six months after obtaining or receiving Article 15(4) reevaluation results in archived wording.","evidenceIds":["e1","e2"]}],"limitations":["Verify amendment application dates, later changes and Article 30(4) special regimes.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-0513a29d-97ed-4dda-acbd-f8cf84db48a0

- inputSha256: `84c940b8fd3abdb68a37b55bfed232b0f689890f159de5fa1293c41f801df746`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-070686edd77c030f5e4166b6 (context), eu-clp-regulation-1272-2008/p-f43a0c95a98b8c43f1f48643 (cited), eu-clp-regulation-1272-2008/p-467cbe8548484ce17b1e3791 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0513a29d-97ed-4dda-acbd-f8cf84db48a0","kind":"prohibition","title":"CLP Article 48(3): misleading advertising","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f43a0c95a98b8c43f1f48643","quote":"Reclame voor een als gevaarlijk ingedeelde stof of ingedeeld mengsel bevat geen aanduidingen die niet op het etiket of de verpakking van die stof of dat mengsel zullen worden vermeld overeenkomstig artikel 25, lid 4."}],"actor":{"text":"Advertisers of hazardous substances or classified mixtures.","evidenceIds":["e1"]},"action":{"text":"Do not include the indications barred on product label or packaging by Article 25(4).","evidenceIds":["e1"]},"conditions":[{"text":"Advertising concerns a hazardous classified substance or mixture.","evidenceIds":["e1"]}],"limitations":["Verify Article 48 application date and full advertising provisions; distinguish advertising from internal chemical inventory.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-436e2368-90e7-48d3-9143-a31557510b3f

- inputSha256: `dbcd89e484c2cf7e6f9f4ab01aad899c462723bc9a76480395ecddc4728caed1`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (context), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (cited), eu-clp-regulation-1272-2008/p-85de53858830bd1745a1ecdb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-436e2368-90e7-48d3-9143-a31557510b3f","kind":"exception","title":"CLP Article 29(1)–(2): limited package space","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c820443c607e016e306e9c1","quote":"Indien de vorm van de verpakking van die aard is, of de verpakking dermate klein is, dat onmogelijk kan worden voldaan aan de in artikel 31 vastgestelde voorschriften voor een etiket gesteld in de officiële talen van de lidstaat waar de stof of het mengsel in de handel wordt gebracht, worden de etiketteringselementen als bedoeld in artikel 17, lid 1, verstrekt overeenkomstig punt 1.5.1 van bijlage I."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c820443c607e016e306e9c1","quote":"Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2."}],"actor":{"text":"Supplier of products with qualifying packaging constraints.","evidenceIds":["e1","e2"]},"action":{"text":"Provide label elements under Annex I 1.5.1; restrict label information only in accordance with Annex I 1.5.2 if necessary.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Packaging shape or size makes Article 31 label requirements impossible to meet in official market languages.","evidenceIds":["e1","e2"]}],"limitations":["Not blanket permission to omit labels; read exact Annex I provisions and transitional dates.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-4584f54b-746d-46c1-8d37-88473ea92f65

- inputSha256: `d437aabb8d697fe604e033ffe60c6e3940686ce002a5a5067fc352802ed3cd74`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-9cc939fa2516b7c405892521 (cited), eu-clp-regulation-1272-2008/p-5a02a2746f02d8be13946bee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4584f54b-746d-46c1-8d37-88473ea92f65","kind":"financial","title":"CLP Article 24(2): reduced fee for SMEs","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9cc939fa2516b7c405892521","quote":"De in lid 1 van dit artikel bedoelde verzoeken worden gedaan in het in artikel 111 van Verordening (EG) nr. 1907/2006 bedoelde formaat; voor deze verzoeken wordt een vergoeding geheven."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9cc939fa2516b7c405892521","quote":"Voor het MKB wordt een lagere vergoeding vastgesteld."}],"actor":{"text":"SME making an Article 24(1) alternative name request.","evidenceIds":["e1","e2"]},"action":{"text":"A reduced fee is set for SMEs in the fee-bearing request procedure.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Qualifying SME; request under Article 24(1).","evidenceIds":["e1","e2"]}],"limitations":["Verify current implementing fee schedule, SME definition and evidence; no fee amount or entitlement to approval inferred.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-a25f1710-2c90-48a5-b773-9ca730bb2c0f

- inputSha256: `10feac5da1df601b83c8733acd5fb30a1942e447cb3326747e6fc7087d7c26e6`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-868dfc31b3a11cf9e21e67c9 (context), eu-clp-regulation-1272-2008/p-6ae08652bf14fa74f23b7ef7 (cited), eu-clp-regulation-1272-2008/p-3511dbd00ad5bf8f8be37f67 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a25f1710-2c90-48a5-b773-9ca730bb2c0f","kind":"reference","title":"CLP Annex I 1.4.1: workplace safety conditions for alternative chemical names","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6ae08652bf14fa74f23b7ef7","quote":"voor deze stof in de Gemeenschap geen blootstellingsgrens voor de werkplek is vastgesteld"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6ae08652bf14fa74f23b7ef7","quote":"de fabrikant, importeur of downstreamgebruiker kan aantonen dat met het gebruik van een andere chemische naam wordt voldaan aan de eis om voldoende informatie te verstrekken opdat de nodige voorzorgsmaatregelen op het gebied van gezondheid en veiligheid op de werkplek kunnen worden genomen"}],"actor":{"text":"Manufacturer, importer or downstream user seeking alternative chemical name approval.","evidenceIds":["e1","e2"]},"action":{"text":"Check the absence of an EU workplace exposure limit and sufficient workplace safety information as part of the approval criteria.","evidenceIds":["e1","e2"]},"limitations":["Additional risk-control and exclusive hazard-category conditions apply; read full Annex I 1.4.1 and Article 24.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-a9cdff64-1731-4ad8-a9af-643555c3f871

- inputSha256: `65799831a4ed24082466adfa66b20e54ded7b727d8922677e8dad2b39f592431`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (context), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (cited), eu-clp-regulation-1272-2008/p-9cc939fa2516b7c405892521 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a9cdff64-1731-4ad8-a9af-643555c3f871","kind":"reference","title":"CLP Article 23(a)–(b): specific gas cylinder label provisions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-be0633f716eaf9637aada202","quote":"De specifieke etiketteringsvoorschriften van bijlage I, punt 1.3, gelden voor:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-be0633f716eaf9637aada202","quote":"verplaatsbare gasflessen;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-be0633f716eaf9637aada202","quote":"gasflessen bedoeld voor propaan, butaan of vloeibaar petroleumgas;"}],"actor":{"text":"Supplier assessing applicable label provisions for the listed gas cylinders.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Consult the specific labelling provisions of Annex I point 1.3.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Transportable gas cylinders or cylinders intended for propane, butane or LPG.","evidenceIds":["e1","e2","e3"]}],"limitations":["Not a blanket labelling exemption or a transport/storage safety rule; read Annex I 1.3 and relevant workplace and transport law.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b1c6319a-3ba1-4ae3-96bb-563c1ea22d51

- inputSha256: `218de1054ce22a467bea874c79ad067fa5b47cae36a050645b60db1cf8d707a4`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-9cc939fa2516b7c405892521 (context), eu-clp-regulation-1272-2008/p-5a02a2746f02d8be13946bee (cited), eu-clp-regulation-1272-2008/p-5f11788dd8c44567c7244e4c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b1c6319a-3ba1-4ae3-96bb-563c1ea22d51","kind":"prohibition","title":"CLP Article 25(4): misleading non-hazard claims on packaging","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-5a02a2746f02d8be13946bee","quote":"Vermeldingen zoals „niet toxisch”, „onschadelijk”, „niet vervuilend”, „milieuvriendelijk” of andere vermeldingen die aangeven dat een stof of mengsel niet gevaarlijk is dan wel andere aanduidingen of aanbevelingen die niet stroken met de indeling van die stof of dat mengsel, mogen niet op het etiket of de verpakking van stoffen en mengsels worden aangebracht."}],"actor":{"text":"Suppliers responsible for labels and packaging.","evidenceIds":["e1"]},"action":{"text":"Do not place the prohibited non-hazard claims or other statements inconsistent with classification on labels or packaging.","evidenceIds":["e1"]},"limitations":["Verify full Article 25 scope; do not generate or modify supplier labels automatically.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-cd44e6a1-f3d9-4c5c-bcb9-6d3ec23201db

- inputSha256: `cd1b44615c4b834e85782e2fce2f8dbc0e23645a59457f27079ff6a282f4e935`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-9cc939fa2516b7c405892521 (cited), eu-clp-regulation-1272-2008/p-5a02a2746f02d8be13946bee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cd44e6a1-f3d9-4c5c-bcb9-6d3ec23201db","kind":"exception","title":"CLP Article 24(1): alternative chemical name request","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9cc939fa2516b7c405892521","quote":"De fabrikant, importeur of downstreamgebruiker van een stof in een mengsel kan het Agentschap verzoeken een andere chemische naam voor die stof in een mengsel die de belangrijkste functionele groepen aangeeft dan wel een andere benaming te mogen gebruiken, indien de stof voldoet aan de criteria van bijlage I, deel 1, en indien hij kan aantonen dat bekendmaking van de chemische identiteit van die stof op het etiket of het veiligheidsinformatieblad de vertrouwelijkheid van zijn werkzaamheden, en in het bijzonder zijn intellectuele eigendom, in gevaar zou brengen."}],"actor":{"text":"Manufacturer, importer or downstream user of a substance in a mixture.","evidenceIds":["e1"]},"action":{"text":"May request ECHA permission to use an alternative chemical name.","evidenceIds":["e1"]},"conditions":[{"text":"Annex I Part 1 criteria met; demonstration that revealing chemical identity on label or SDS would jeopardise confidentiality, particularly intellectual property.","evidenceIds":["e1"]}],"limitations":["Not automatic permission to conceal hazardous constituents; check Article 24 procedure and Annex I 1.4.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e60f718c-6a2b-4b77-af2d-c81bf717d7f1

- inputSha256: `727905fe87ee586822628df4c03b7bd0774b42519f4be5f2b772b60d21684412`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-a0ce4b941fde327e1fb87392 (context), eu-clp-regulation-1272-2008/p-db6da452ef5227c804e3cd62 (cited), eu-clp-regulation-1272-2008/p-9703782136d1910c2ac4620b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e60f718c-6a2b-4b77-af2d-c81bf717d7f1","kind":"obligation","title":"CLP Article 35(1)(a): containment by packaging","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-db6da452ef5227c804e3cd62","quote":"Verpakkingen die gevaarlijke stoffen of gevaarlijke mengsels bevatten, voldoen aan de volgende voorschriften:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-db6da452ef5227c804e3cd62","quote":"de verpakking is zodanig ontworpen en uitgevoerd dat verlies van de inhoud wordt voorkomen, behalve als andere, specifiekere veiligheidsvoorzieningen zijn voorgeschreven;"}],"actor":{"text":"Supplier responsible for hazardous product packaging.","evidenceIds":["e1","e2"]},"action":{"text":"Use packaging designed and executed to prevent loss of contents.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Packaging contains hazardous substance or mixture.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Other more specific safety provisions may apply.","evidenceIds":["e1","e2"]}],"limitations":["Only one packaging criterion; check remaining Article 35 provisions and paragraph 3.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e80aa536-fb18-404c-b27c-92769701d2e5

- inputSha256: `4b419bbb1011b6e74dad45bb267ce4c70a97844bcfab941b6fea831c0420a5a1`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context), eu-clp-regulation-1272-2008/p-85de53858830bd1745a1ecdb (cited), eu-clp-regulation-1272-2008/p-42da5efc97d3bfaf33333cee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e80aa536-fb18-404c-b27c-92769701d2e5","kind":"deadline","title":"CLP Article 30(2): other label updates","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-85de53858830bd1745a1ecdb","quote":"Indien een andere dan de in lid 1 van dit artikel bedoelde wijziging van de indeling of etikettering van een stof of mengsel vereist is, zorgt de leverancier van die stof of dat mengsel ervoor dat het etiket wordt bijgewerkt zonder onnodige vertraging en in elk geval uiterlijk binnen 18 maanden nadat de resultaten van de in artikel 15, lid 4, bedoelde nieuwe evaluatie zijn verkregen door, of zijn meegedeeld aan, die leverancier."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-85de53858830bd1745a1ecdb","quote":"De leden 1 en 2 zijn niet van toepassing wanneer een wijziging van de indeling en etikettering van een stof of mengsel het gevolg is van een geharmoniseerde indeling en etikettering van een stof in een op grond van artikel 37, lid 5, vastgestelde gedelegeerde handeling of van een bepaling in een op grond van artikel 53, lid 1, vastgestelde gedelegeerde handeling."}],"actor":{"text":"Supplier.","evidenceIds":["e1","e2"]},"action":{"text":"Update label.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Change other than Article 30(1) changes required.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Article 30(3) delegated-act changes excluded.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Without undue delay; at latest 18 months after obtaining or receiving Article 15(4) reevaluation results in archived wording.","evidenceIds":["e1","e2"]}],"limitations":["Verify amendment application dates and Article 30(4).","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-9c820443c607e016e306e9c1 (cited by lk-0457fc5d-bf1f-4514-a69d-52a9e7e80cdc, lk-436e2368-90e7-48d3-9143-a31557510b3f, lk-e80aa536-fb18-404c-b27c-92769701d2e5)

```text
Artikel 29
Vrijstelling van de voorschriften voor het etiketteren en verpakken
▼M37
1. Indien de vorm van de verpakking van die aard is, of de verpakking dermate klein is, dat onmogelijk kan worden voldaan aan de in artikel 31 vastgestelde voorschriften voor een etiket gesteld in de officiële talen van de lidstaat waar de stof of het mengsel in de handel wordt gebracht, worden de etiketteringselementen als bedoeld in artikel 17, lid 1, verstrekt overeenkomstig punt 1.5.1 van bijlage I.
▼B
2. Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2.
▼M37
3. Indien een gevaarlijke stof of gevaarlijk mengsel als bedoeld in deel 5 van bijlage II aan het publiek wordt aangeboden zonder verpakking, wordt de etiketteringsinformatie verstrekt overeenkomstig de bepaling die in dat deel naar die stof of dat mengsel verwijst.
▼B
4. Voor bepaalde als gevaarlijk voor het milieu ingedeelde mengsels kan in uitzonderingen op bepaalde voorschriften inzake milieuetikettering of in specifieke voorschriften met betrekking tot milieuetikettering worden voorzien overeenkomstig de in artikel 53 bedoelde procedure, indien een beperking van de milieueffecten kan worden aangetoond. Die uitzonderingen of specifieke voorschriften worden omschreven in bijlage II, deel 2.
▼M21
4 bis.
Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie creëert, kan de indiener ervoor kiezen deze niet op te nemen in de aanvullende informatie op het etiket, maar op een andere manier te vermelden die op grond van deel A, punt 5, van die bijlage is toegestaan.
▼M37
4 ter.
In afwijking van artikel 17, lid 1, is het etiketteringsvoorschrift van dat artikel niet van toepassing op de verpakking van munitie die is bestemd voor gebruik door de strijdkrachten, indien etikettering overeenkomstig dat voorschrift een onaanvaardbaar veiligheidsrisico voor de munitie, het militair personeel of het burgerpersoneel zou inhouden en er niet voor voldoende camouflage kan worden gezorgd.
In het in de eerste alinea van dit lid bedoelde geval verstrekken fabrikanten, importeurs en downstreamgebruikers aan de strijdkrachten het veiligheidsinformatieblad of, indien er geen veiligheidsinformatieblad vereist is, een kopie van de etiketteringselementen zoals bepaald in artikel 17.
▼B
5. De Commissie kan het Agentschap verzoeken nadere ontwerpen voor vrijstelling van de etiketterings- en verpakkingsvoorschriften op te stellen en die aan haar voor te leggen.
▼M37
```

### eu-clp-regulation-1272-2008 p-85de53858830bd1745a1ecdb (cited by lk-0457fc5d-bf1f-4514-a69d-52a9e7e80cdc, lk-436e2368-90e7-48d3-9143-a31557510b3f, lk-e80aa536-fb18-404c-b27c-92769701d2e5)

```text
Artikel 30
Aanpassing van de informatie op het etiket
1. In geval van een wijziging van de indeling of etikettering van een stof of een mengsel, die leidt tot de toevoeging van een nieuwe gevarenklasse of een strengere indeling, of die nieuwe aanvullende informatie op het etiket overeenkomstig artikel 25 vereist, zorgt de leverancier van die stof of dat mengsel ervoor dat het etiket wordt bijgewerkt zonder onnodige vertraging en in elk geval uiterlijk binnen zes maanden nadat de resultaten van de in artikel 15, lid 4, bedoelde nieuwe evaluatie zijn verkregen door, of zijn meegedeeld aan, die leverancier.
2. Indien een andere dan de in lid 1 van dit artikel bedoelde wijziging van de indeling of etikettering van een stof of mengsel vereist is, zorgt de leverancier van die stof of dat mengsel ervoor dat het etiket wordt bijgewerkt zonder onnodige vertraging en in elk geval uiterlijk binnen 18 maanden nadat de resultaten van de in artikel 15, lid 4, bedoelde nieuwe evaluatie zijn verkregen door, of zijn meegedeeld aan, die leverancier.
3. De leden 1 en 2 zijn niet van toepassing wanneer een wijziging van de indeling en etikettering van een stof of mengsel het gevolg is van een geharmoniseerde indeling en etikettering van een stof in een op grond van artikel 37, lid 5, vastgestelde gedelegeerde handeling of van een bepaling in een op grond van artikel 53, lid 1, vastgestelde gedelegeerde handeling. In dergelijke gevallen zorgt de leverancier ervoor dat het etiket wordt bijgewerkt op de datum die in de desbetreffende gedelegeerde handeling is vastgesteld.
4. De leverancier van een stof die of een mengsel dat onder het toepassingsgebied van Verordening (EG) nr. 1107/2009 of Verordening (EU) nr. 528/2012 valt, werkt het etiket bij overeenkomstig die verordeningen.
▼B
HOOFDSTUK 2
Aanbrengen van etiketten
```

### eu-clp-regulation-1272-2008 p-42da5efc97d3bfaf33333cee (context by lk-0457fc5d-bf1f-4514-a69d-52a9e7e80cdc, lk-e80aa536-fb18-404c-b27c-92769701d2e5)

```text
Artikel 31
Algemene voorschriften voor het aanbrengen van etiketten
▼M37
1. Etiketten worden duurzaam op een of meer oppervlakken van de onmiddellijke verpakking van de stof of het mengsel bevestigd en zijn horizontaal leesbaar wanneer de verpakking op normale wijze neergezet wordt. Het etiket kan de vorm hebben van een uitvouwbaar etiket.
▼M37
1 bis.
Wanneer het etiket wordt aangeboden in de vorm van een opvouwbaar etiket, worden de in artikel 17, lid 1, bedoelde etiketteringselementen gepresenteerd overeenkomstig punt 1.2.1.6 van bijlage I.
1 ter.
Wanneer een digitaal etiket zoals bepaald in artikel 34 bis, lid 1, wordt gebruikt, wordt een gegevensdrager die naar dat digitale etiket leidt, stevig bevestigd of afgedrukt op het fysieke etiket of op de verpakking naast het etiket, op zodanige wijze dat deze automatisch kan worden verwerkt door digitale apparaten die algemeen worden gebruikt.
Wanneer etiketteringselementen alleen op een digitaal etiket worden vermeld op grond van artikel 34 bis, lid 2, gaat de gegevensdrager vergezeld van de mededeling “Meer gevareninformatie is online te vinden” of van een soortgelijke mededeling.
▼B
2. De kleur en de lay-out van etiketten zijn zodanig dat het gevarenpictogram duidelijk afsteekt.
3. De in artikel 17, lid 1, bedoelde etiketteringselementen worden duidelijk en onuitwisbaar aangebracht. Zij steken duidelijk tegen de achtergrond af en de grootte en spatiëring zijn zo gekozen dat zij gemakkelijk leesbaar zijn.
4. De vorm, kleur en grootte van een gevarenpictogram, alsook de afmetingen van het etiket voldoen aan bijlage I, deel 1.2.1.
5. Een etiket is niet vereist indien de in artikel 17, lid 1, bedoelde etiketteringselementen duidelijk op de verpakking zelf zijn aangebracht. In dat geval gelden de etiketteringsvoorschriften van dit hoofdstuk voor de informatie die op de verpakking wordt verstrekt.
```

### eu-clp-regulation-1272-2008 p-070686edd77c030f5e4166b6 (context by lk-0513a29d-97ed-4dda-acbd-f8cf84db48a0)

```text
Artikel 47
Sancties bij niet naleving
De lidstaten stellen sancties voor bij niet-naleving van deze verordening en treffen alle nodige maatregelen om ervoor te zorgen dat de bepalingen van deze verordening worden toegepast. De sancties moeten doeltreffend, evenredig en afschrikkend zijn. De lidstaten stellen de Commissie uiterlijk op 20 juli 2010 op de hoogte van de sanctiebepalingen en stellen haar onverwijld op de hoogte van eventuele latere wijzigingen.
TITEL VII
GEMEENSCHAPPELIJKE EN SLOTBEPALINGEN
▼M37
```

### eu-clp-regulation-1272-2008 p-f43a0c95a98b8c43f1f48643 (cited by lk-0513a29d-97ed-4dda-acbd-f8cf84db48a0)

```text
Artikel 48
Reclame
1. In elke reclame voor een als gevaarlijk ingedeelde stof worden in voorkomend geval de in bijlage II opgenomen gevarenpictogrammen, signaalwoorden, gevarenaanduidingen en aanvullende EUH-zinnen vermeld. In reclame voor een dergelijke stof die bestemd is voor verkoop aan het grote publiek wordt bovendien het volgende vermeld: “Neem altijd de informatie op het etiket van het product in acht.”.
2. In elke reclame voor een mengsel dat als gevaarlijk is ingedeeld of onder artikel 25, lid 6, valt, worden de in bijlage II opgenomen gevarenpictogrammen, signaalwoorden, gevarenaanduidingen en aanvullende EUH-zinnen vermeld. In reclame voor een dergelijk mengsel dat bestemd is voor verkoop aan het grote publiek wordt bovendien het volgende vermeld: “Neem altijd de informatie op het etiket van het product in acht.”.
3. Reclame voor een als gevaarlijk ingedeelde stof of ingedeeld mengsel bevat geen aanduidingen die niet op het etiket of de verpakking van die stof of dat mengsel zullen worden vermeld overeenkomstig artikel 25, lid 4.
4. In afwijking van de leden 1 en 2 mogen de gevarenpictogrammen en signaalwoorden worden weggelaten wanneer de reclame niet-visueel is.
▼M37
```

### eu-clp-regulation-1272-2008 p-467cbe8548484ce17b1e3791 (context by lk-0513a29d-97ed-4dda-acbd-f8cf84db48a0)

```text
Artikel 48 bis
Verkoop op afstand
Wanneer stoffen of mengsels via verkoop op afstand in de handel worden gebracht, vermeldt de aanbieding duidelijk en zichtbaar de in artikel 17 bedoelde etiketteringselementen.
▼B
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (context by lk-436e2368-90e7-48d3-9143-a31557510b3f)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

### eu-clp-regulation-1272-2008 p-be0633f716eaf9637aada202 (cited by lk-4584f54b-746d-46c1-8d37-88473ea92f65, lk-a9cdff64-1731-4ad8-a9af-643555c3f871, lk-cd44e6a1-f3d9-4c5c-bcb9-6d3ec23201db)

```text
Artikel 23
Afwijkingen van de van de etiketteringsvoorschriften in bijzondere gevallen
De specifieke etiketteringsvoorschriften van bijlage I, punt 1.3, gelden voor:
a) verplaatsbare gasflessen;
b) gasflessen bedoeld voor propaan, butaan of vloeibaar petroleumgas;
c) aërosolen en van een vaste verstuiver voorziene houders die stoffen of mengsels bevatten die als gevaarlijk bij aspiratie zijn ingedeeld;
d) metalen in massieve vorm, legeringen, mengsels die polymeren bevatten, mengsels die elastomeren bevatten;
e) ontplofbare stoffen als bedoeld in bijlage I, punt 2.1, die in de handel worden gebracht met het oog op hun explosieve of pyrotechnische eigenschappen;
▼M12
f) stoffen en mengsels die zijn ingedeeld als bijtend voor metalen, maar niet zijn ingedeeld voor huidcorrosie of ernstig oogletsel (categorie 1);
▼M37
g) munitie als gedefinieerd in artikel 1, lid 1, punt 3), van Richtlijn (EU) 2021/555 van het Europees Parlement en de Raad ( 3 ), tenzij het een voorwerp is dat binnen het toepassingsgebied van artikel 4, lid 8, van de onderhavige verordening valt.
▼B
```

### eu-clp-regulation-1272-2008 p-9cc939fa2516b7c405892521 (cited by lk-4584f54b-746d-46c1-8d37-88473ea92f65, lk-a9cdff64-1731-4ad8-a9af-643555c3f871, lk-b1c6319a-3ba1-4ae3-96bb-563c1ea22d51, lk-cd44e6a1-f3d9-4c5c-bcb9-6d3ec23201db)

```text
Artikel 24
Verzoek tot gebruik van een andere chemische naam
1. De fabrikant, importeur of downstreamgebruiker van een stof in een mengsel kan het Agentschap verzoeken een andere chemische naam voor die stof in een mengsel die de belangrijkste functionele groepen aangeeft dan wel een andere benaming te mogen gebruiken, indien de stof voldoet aan de criteria van bijlage I, deel 1, en indien hij kan aantonen dat bekendmaking van de chemische identiteit van die stof op het etiket of het veiligheidsinformatieblad de vertrouwelijkheid van zijn werkzaamheden, en in het bijzonder zijn intellectuele eigendom, in gevaar zou brengen.
2. De in lid 1 van dit artikel bedoelde verzoeken worden gedaan in het in artikel 111 van Verordening (EG) nr. 1907/2006 bedoelde formaat; voor deze verzoeken wordt een vergoeding geheven.
▼M37
De hoogte van de vergoedingen wordt door de Commissie door middel van uitvoeringshandelingen vastgesteld. Die uitvoeringshandelingen worden volgens de in artikel 54, lid 2, van deze verordening bedoelde onderzoeksprocedure vastgesteld.
▼B
Voor het MKB wordt een lagere vergoeding vastgesteld.
3. Het Agentschap kan de fabrikant, importeur of downstreamgebruiker die het verzoek heeft ingediend om nadere informatie vragen indien dat nodig is om een besluit te nemen. Indien het Agentschap binnen zes weken na het verzoek of de ontvangst van nadere informatie geen bezwaar aantekent, wordt het gebruik van de naam waarom is verzocht, geacht te zijn toegestaan.
4. Indien het Agentschap het verzoek niet aanvaardt, zijn de praktische regelingen bedoeld in artikel 118, lid 3, van Verordening (EG) nr. 1907/2006 van toepassing.
5. Het Agentschap stelt de bevoegde autoriteiten in overeenstemming met lid 3 of lid 4, in kennis van het resultaat van het verzoek en verstrekt hen de door de fabrikant, importeur of downstreamgebruiker ingediende informatie.
6. Ingeval uit nieuwe informatie blijkt dat het gebruik van een andere chemische naam niet voldoende informatie verschaft voor de nodige veiligheidsaanbevelingen inzake gezondheid en veiligheid op het werk en voor minimalisatie van de risico's van het omgaan met het mengsel, herbeziet het Agentschap zijn besluit betreffende het gebruik van de andere chemische naam. Het Agentschap kan zijn besluit intrekken of wijzigen bij een besluit waarin het specificeert welke andere chemische naam mag worden gebruikt. Indien het Agentschap zijn besluit intrekt of wijzigt, zijn de praktische regelingen bedoeld in artikel 118, lid 3, van Verordening (EG) nr. 1907/2006 van toepassing.
7. Indien het gebruik van een andere chemische naam is toegestaan maar de indeling van de stof in een mengsel waarvoor de naam is gebruikt niet langer aan de criteria vastgelegd in bijlage I, afdeling 1.4.1, voldoet, gebruikt de leverancier van die stof in een mengsel de productidentificatie van de stof, overeenkomstig artikel 18, op het etiket en in het veiligheidsblad, en niet de andere chemische naam.
8. Voor stoffen, als zodanig of in een mengsel, waarvoor een verantwoording overeenkomstig artikel 10, onder a), xi), van Verordening (EG) nr. 1907/2006 betreffende informatie als bedoeld in artikel 119, lid 2, onder f) of onder g), van die verordening door het Agentschap als geldig is aanvaard, mag de fabrikant, importeur of downstreamgebruiker op het etiket en in het veiligheidsblad een naam gebruiken die op het internet openbaar wordt gemaakt. Voor stoffen in een mengsel waarvoor artikel 119, lid 2, onder f) of onder g), van die verordening niet langer van toepassing is, mag de fabrikant, importeur of downstreamgebruiker het Agentschap verzoeken een andere chemische naam, als beschreven in lid 1 van dit artikel, te mogen gebruiken.
9. Indien de leverancier van een mengsel vóór 1 juni 2015 overeenkomstig artikel 15 van Richtlijn 1999/45/EG heeft aangetoond dat bekendmaking van de chemische identiteit van een stof in een mengsel de vertrouwelijke aard van zijn werkzaamheden in gevaar zou brengen, kan hij voor de toepassing van deze verordening van de overeengekomen andere naam gebruik blijven maken.
```

### eu-clp-regulation-1272-2008 p-5a02a2746f02d8be13946bee (cited by lk-4584f54b-746d-46c1-8d37-88473ea92f65, lk-b1c6319a-3ba1-4ae3-96bb-563c1ea22d51, lk-cd44e6a1-f3d9-4c5c-bcb9-6d3ec23201db)

```text
Artikel 25
Aanvullende informatie op het etiket
1. Indien als gevaarlijk ingedeelde stoffen of mengsels de in bijlage II, punten 1.1 en 1.2, bedoelde fysische of gezondheidseigenschappen hebben, wordt een vermelding opgenomen in de rubriek voor aanvullende informatie op het etiket.
De te gebruiken vermeldingen zijn opgenomen in bijlage II, punten 1.1 en 1.2, en bijlage III, deel 2.
Indien een stof is opgenomen in bijlage VI, deel 3, worden de daarin voor die stof opgenomen aanvullende gevarenaanduidingen opgenomen in de rubriek voor aanvullende informatie op het etiket.
2. Indien als gevaarlijk ingedeelde stoffen of mengsels binnen de werkingssfeer van Richtlijn 91/414/EEG vallen, wordt een vermelding opgenomen in de rubriek voor aanvullende informatie op het etiket.
De vermelding wordt geformuleerd overeenkomstig bijlage II, deel 4, en bijlage III, deel 3, bij deze verordening.
▼M37
3. De leverancier kan in de rubriek voor aanvullende informatie op het etiket andere aanvullende informatie dan bedoeld in de leden 1, 2, en 6 tot en met 9, opnemen, mits die informatie het niet moeilijker maakt de in artikel 17, lid 1, punten a) tot en met g), genoemde etiketteringselementen te onderscheiden en die informatie nadere bijzonderheden verstrekt en niet in tegenspraak is met of twijfel zaait over de geldigheid van de met die etiketteringselementen verstrekte informatie.
▼B
4. Vermeldingen zoals „niet toxisch”, „onschadelijk”, „niet vervuilend”, „milieuvriendelijk” of andere vermeldingen die aangeven dat een stof of mengsel niet gevaarlijk is dan wel andere aanduidingen of aanbevelingen die niet stroken met de indeling van die stof of dat mengsel, mogen niet op het etiket of de verpakking van stoffen en mengsels worden aangebracht.
▼M2 —————
▼B
6. ►M37 De speciale etiketteringsvoorschriften van deel 2 van bijlage II zijn van toepassing op mengsels die stoffen als bedoeld in deel 2 van die bijlage bevatten. ◄
De aanduidingen worden geformuleerd overeenkomstig bijlage III, deel 3, en worden in de rubriek voor aanvullende informatie van het etiket geplaatst.
Op het etiket wordt voorts de in artikel 18 bedoelde productidentificatie vermeld, alsmede de naam, het adres en het telefoonnummer van de leverancier van het mengsel.
▼M21
7. Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie (Unique Formula Identifier) creëert, moet deze overeenkomstig deel A, punt 5, van die bijlage in de aanvullende informatie op het etiket worden vermeld.
▼M25
8. In het geval van een naar wens bereide verf waarvoor geen indiening overeenkomstig bijlage VIII heeft plaatsgevonden en geen overeenkomstige unieke formule-identificatie is aangemaakt, worden de unieke formule-identificaties van alle in een concentratie van meer dan 0,1 % in de naar wens bereide verf voorkomende mengsels die krachtens artikel 45 moeten worden gemeld, opgenomen in de aanvullende informatie op het etiket van de naar wens bereide verf, bij elkaar en in afnemende volgorde van de concentratie van de mengsels in de naar wens bereide verf, overeenkomstig de bepalingen van bijlage VIII, deel A, punt 5.
```

### eu-clp-regulation-1272-2008 p-868dfc31b3a11cf9e21e67c9 (context by lk-a25f1710-2c90-48a5-b773-9ca730bb2c0f)

```text
b) de in artikel 17 gespecificeerde informatie worden verstrekt op een duurzaam op de fles aangebracht informatieschijfje of -plaatje.
1.3.2. Gasflessen bedoeld voor propaan, butaan of vloeibaar petroleumgas (LPG)
▼M19
1.3.2.1. Indien propaan, butaan en vloeibaar petroleumgas of een mengsel dat deze stoffen bevat en overeenkomstig de criteria van deze bijlage is ingedeeld, in gesloten navulbare flessen of in niet-navulbare gashouders in de zin van EN 417 op de markt wordt gebracht, waarbij zij alleen vrijkomen voor verbranding (meest recente uitgave van EN 417, inzake „metalen gashouders voor vloeibaar gas (LPG) voor eenmalig gebruik, met of zonder ventiel, voor gebruik met draagbare toestellen — Bouw, inspectie, beproeving en merken”), hoeven deze flessen of houders alleen te worden voorzien van een etiket met het passende pictogram en de gevarenaanduiding en veiligheidsaanbevelingen voor ontvlambaarheid.
▼B
1.3.2.2. Op het etiket behoeft geen informatie over de effecten op de gezondheid van de mens en op het milieu te worden vermeld. In plaats daarvan verstrekt de leverancier de informatie over de effecten op de gezondheid van de mens en op het milieu via het veiligheidsinformatieblad aan downstreamgebruikers of distributeurs.
1.3.2.3. Aan consumenten moet voldoende informatie worden verstrekt om hen in staat te stellen alle nodige maatregelen ter bescherming van de veiligheid en gezondheid te nemen.
1.3.3. Aërosolen en van een vaste verstuiver voorziene houders die stoffen of mengsels bevatten die als gevaarlijk bij aspiratie zijn ingedeeld
Met het oog op de toepassing van punt 3.10.4 is voor stoffen of mengsels die overeenkomstig de criteria van de punten 3.10.2 en 3.10.3 zijn ingedeeld, geen etikettering voor dat gevaar vereist wanneer zij in spuitbussen of houders met een vaste verstuiver op de markt worden gebracht.
1.3.4. Metalen in massieve vorm, legeringen, mengsels die polymeren bevatten, mengsels die elastomeren bevatten
1.3.4.1. Voor metalen in massieve vorm, legeringen, mengsels die polymeren bevatten en mengsels die elastomeren bevatten, is op grond van deze bijlage geen etiket vereist indien zij, ondanks hun indeling als gevaarlijk overeenkomstig de criteria van deze bijlage, in de vorm waarin ze op de markt worden gebracht geen gevaar opleveren voor de gezondheid van de mens bij inademing, opname door de mond of contact met de huid, en evenmin een gevaar voor het aquatisch milieu vormen.
1.3.4.2. In plaats daarvan verstrekt de leverancier deze informatie via het veiligheidsinformatieblad aan downstreamgebruikers en distributeurs.
1.3.5. Ontplofbare stoffen die met het oog op hun explosieve of pyrotechnische eigenschappen op de markt worden gebracht
Ontplofbare stoffen zoals bedoeld in punt 2.1, die met het oog op hun explosieve of pyrotechnische eigenschappen op de markt worden gebracht, worden uitsluitend overeenkomstig de voorschriften voor ontplofbare stoffen geëtiketteerd en verpakt.
▼M12
1.3.6. Stoffen en mengsels die zijn ingedeeld als bijtend voor metalen, maar niet zijn ingedeeld voor huidcorrosie of voor ernstig oogletsel (categorie 1)
Het gevarenpictogram GHS05 is niet vereist op het etiket van stoffen of mengsels in afgewerkte vorm die zijn verpakt voor gebruik door de consument en zijn ingedeeld als bijtend voor metalen, maar niet zijn ingedeeld voor huidcorrosie of voor ernstig oogletsel (categorie 1).
▼M37
1.3.7. Munitie
In het geval van munitie die een stof of mengsel is en die door een vuurwapen wordt afgeschoten, mogen de etiketteringselementen op de tussenverpakking worden aangebracht in plaats van op de binnenverpakking, of, indien er geen tussenverpakking is, op de buitenverpakking.
```

### eu-clp-regulation-1272-2008 p-6ae08652bf14fa74f23b7ef7 (cited by lk-a25f1710-2c90-48a5-b773-9ca730bb2c0f)

```text
▼B
1.4. Verzoek tot gebruik van een andere chemische naam
1.4.1. Verzoeken tot gebruik van een andere chemische naam uit hoofde van artikel 24 kunnen alleen worden ingewilligd wanneer
I) voor deze stof in de Gemeenschap geen blootstellingsgrens voor de werkplek is vastgesteld en
II) de fabrikant, importeur of downstreamgebruiker kan aantonen dat met het gebruik van een andere chemische naam wordt voldaan aan de eis om voldoende informatie te verstrekken opdat de nodige voorzorgsmaatregelen op het gebied van gezondheid en veiligheid op de werkplek kunnen worden genomen, en aan de eis dat de risico's die uit de verwerking van het mengsel voortvloeien, kunnen worden beheerst; en tevens
III) de stof uitsluitend in een of meerdere van de volgende gevarencategorieën is ingedeeld:
a) een van de gevarencategorieën vermeld in deel 2 van deze bijlage;
b) acute toxiciteit, categorie 4;
c) huidcorrosie/-irritatie, categorie 2;
d) ernstig oogletsel/oogirritatie, categorie 2;
e) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorie 2 of 3;
f) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, categorie 2;
g) gevaar voor het aquatisch milieu, chronisch, categorie 3 of 4.
1.4.2. De keuze van de chemische naam (namen) voor mengsels die voor de geur- of reukstoffensector zijn bestemd
Voor stoffen die in de natuur voorkomen, kan een chemische naam of kunnen chemische namen van het type „etherische olie van …” of „extract van …” worden gebruikt in plaats van de chemische namen van de bestanddelen van die etherische olie of dat extract bedoeld in artikel 18, lid 3, onder b).
1.5. Vrijstelling van de etiketterings- en verpakkingsvoorschriften
▼M37
1.5.1. Vrijstelling van artikel 31 overeenkomstig artikel 29, lid 1
1.5.1.1. Indien artikel 29, lid 1, van toepassing is, kunnen de etiketteringselementen zoals bedoeld in artikel 17 aangebracht worden op een hangkaartje of op een buitenverpakking.
1.5.1.2. Indien punt 1.5.1.1 van toepassing is, staan op het etiket van een binnenverpakking ten minste de gevarenpictogrammen, de signaalwoorden, de in artikel 18, lid 2, bedoelde productidentificatie voor stoffen of de in artikel 18, lid 3, punt a), bedoelde handelsnaam of benaming voor mengsels, alsmede de naam en het telefoonnummer van de leveranciers van de stof of het mengsel vermeld.
```

### eu-clp-regulation-1272-2008 p-3511dbd00ad5bf8f8be37f67 (context by lk-a25f1710-2c90-48a5-b773-9ca730bb2c0f)

```text
1.5.2. Vrijstelling van artikel 17 overeenkomstig artikel 29, lid 2
▼B
1.5.2.1. Etikettering van pakketten met een totale inhoud van ten hoogste 125 ml
1.5.2.1.1. De in artikel 17 bedoelde voorschriften inzake etiketteringselementen behoeven wat betreft de gevarenaanduidingen en de voorzorgsmaatregelen verbonden aan de volgende gevarencategorieën niet te worden nageleefd:
a) bij pakketten met een inhoud van ten hoogste 125 ml, wanneer
b) de stof of het mengsel in een of meerdere van de volgende gevarencategorieën is ingedeeld:
1) oxiderende gassen van categorie 1;
2) gassen onder druk
3) ontvlambare vloeistoffen van categorie 2 of 3;
4) ontvlambare vaste stoffen van categorie 1 of 2;
5) zelfontledende stof of mengsel, type C tot en met F;
6) voor zelfverhitting vatbare stof of mengsel van categorie 2
7) stoffen en mengsels die in contact met water ontvlambare gassen van categorie 1, 2 of 3 ontwikkelt;
8) oxiderende vloeistoffen van categorie 2 of 3;
9) oxiderende vaste stoffen van categorie 2 of 3;
10) organische peroxiden, types C tot en met F;
11) acuut toxische stoffen van categorie 4, indien de stoffen of mengsels niet aan het publiek worden aangeboden;
12) irriterend voor de huid, categorie 2;
13) irriterend voor de ogen, categorie 2;
14) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorie 2 of 3, indien de stof of het mengsel niet aan het publiek wordt aangeboden;
```

### eu-clp-regulation-1272-2008 p-fe7d606871564549a6b095a3 (context by lk-a9cdff64-1731-4ad8-a9af-643555c3f871)

```text
Artikel 22
Veiligheidsaanbevelingen
1. Op het etiket worden de toepasselijke veiligheidsaanbevelingen vermeld.
2. De veiligheidsaanbevelingen worden gekozen uit die welke zijn vermeld in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel.
4. De te gebruiken veiligheidsaanbevelingen staan vermeld in bijlage IV, deel 2.
```

### eu-clp-regulation-1272-2008 p-5f11788dd8c44567c7244e4c (context by lk-b1c6319a-3ba1-4ae3-96bb-563c1ea22d51)

```text
In een geval als bedoeld in de eerste alinea wordt, wanneer de concentratie van een mengsel met een unieke formule-identificatie in de naar wens bereide verf meer dan 5 % bedraagt, de concentratie van dat mengsel ook opgenomen in de aanvullende informatie op het etiket van de naar wens bereide verf, naast de unieke formule-identificatie ervan, overeenkomstig bijlage VIII, deel B, punt 3.4.
Voor de toepassing van dit lid wordt onder “naar wens bereide verf” verstaan: een verf die op de plaats van verkoop in beperkte hoeveelheden voor een individuele consument of een professionele gebruiker naar wens wordt geformuleerd door middel van tinten of kleurmenging.
▼M37
9. Etiketteringselementen die voortvloeien uit voorschriften van andere handelingen van de Unie, worden geplaatst in de rubriek voor aanvullende informatie op het etiket.
▼B
```

### eu-clp-regulation-1272-2008 p-a0ce4b941fde327e1fb87392 (context by lk-e60f718c-6a2b-4b77-af2d-c81bf717d7f1)

```text
Artikel 34 ter
Voorschriften voor digitale etikettering
1. De leverancier die op grond van artikel 31, lid 1 bis, een gegevensdrager aanbrengt die leidt naar een digitaal etiket, zorgt ervoor dat het digitale etiket voldoet aan de volgende algemene regels en technische voorschriften:
a) alle in artikel 17, lid 1, bedoelde etiketteringselementen worden tezamen op één plaats en gescheiden van andere informatie verstrekt;
b) de informatie op het digitale etiket is doorzoekbaar;
c) de informatie op het digitale etiket is toegankelijk voor alle gebruikers in de Unie en blijft toegankelijk voor een periode van ten minste tien jaar of voor een langere periode indien vereist krachtens andere Uniewetgeving;
d) het digitale etiket is gratis toegankelijk, zonder verplichte registratie en zonder dat het nodig is om toepassingen te downloaden of installeren of een wachtwoord te verstrekken;
e) de informatie op het digitale etiket wordt zodanig gepresenteerd dat ook rekening wordt gehouden met de behoeften van kwetsbare groepen en de nodige aanpassingen worden zo nodig ondersteund om de toegang tot de informatie voor die groepen te vergemakkelijken;
f) de informatie op het digitale etiket is toegankelijk met niet meer dan twee klikken;
g) het digitale etiket is toegankelijk via algemeen gangbare digitale technologieën en is compatibel met alle belangrijke besturingssystemen en browsers;
h) als de informatie op het digitale etiket in meer dan één taal toegankelijk is, mag de taalkeuze niet afhankelijk zijn van de geografische locatie waar toegang wordt verkregen tot die informatie.
2. Het is verboden gebruiksinformatie te traceren, te analyseren of te gebruiken voor doeleinden die verder gaan dan wat absoluut noodzakelijk is voor het verstrekken van digitale etikettering.
▼B
TITEL IV
VERPAKKING
```

### eu-clp-regulation-1272-2008 p-db6da452ef5227c804e3cd62 (cited by lk-e60f718c-6a2b-4b77-af2d-c81bf717d7f1)

```text
Artikel 35
Verpakking
1. Verpakkingen die gevaarlijke stoffen of gevaarlijke mengsels bevatten, voldoen aan de volgende voorschriften:
a) de verpakking is zodanig ontworpen en uitgevoerd dat verlies van de inhoud wordt voorkomen, behalve als andere, specifiekere veiligheidsvoorzieningen zijn voorgeschreven;
b) het materiaal van verpakking en sluiting mag niet door de inhoud kunnen worden beschadigd of daarmee een gevaarlijke verbinding kunnen vormen;
c) de verpakking en sluiting moeten in alle onderdelen zo stevig en sterk zijn dat zij niet losraken en afdoende tegen elke normale behandeling bestand zijn;
d) verpakkingen die voorzien zijn van een herbruikbare sluiting, moeten zodanig zijn ontworpen dat de verpakking herhaalde malen opnieuw kan worden gesloten zonder verlies van inhoud.
2. Verpakkingen die een gevaarlijke stof of een gevaarlijk mengsel bevatten en aan het publiek aangeboden worden, mogen niet door vorm of ontwerp de actieve nieuwsgierigheid van kinderen wekken of prikkelen noch de consument in verwarring brengen, noch een gelijkaardige aanbiedingsvorm of ontwerp hebben als gebruikt voor levensmiddelen, diervoeders, geneesmiddelen of cosmetische producten, wat de consument zou misleiden.
Een verpakking die een aan de voorschriften van bijlage II, punt 3.1.1, beantwoordende stof of mengsel bevat, moet voorzien zijn van een kinderveilige sluiting overeenkomstig bijlage II, punten 3.1.2, 3.1.3 en 3.1.4.2.
Een verpakking die een aan de voorschriften van bijlage II, punt 3.2.1, beantwoordende stof of mengsel bevat, moet voorzien zijn van een tastbare gevarenaanduiding overeenkomstig bijlage II, punt 3.2.2.
▼M10
Een vloeibaar consumentenwasmiddel als omschreven in artikel 2, punt 1 bis, van Verordening (EG) nr. 648/2004 van het Europees Parlement en de Raad ( 4 ) dat is vervat in een oplosbare verpakking voor eenmalig gebruik, moet voldoen aan de voorschriften van bijlage II, punt 3.3.
▼M37
2 bis.
Gevaarlijke stoffen of mengsels mogen alleen via navulpunten aan consumenten en professionele gebruikers worden geleverd indien ook aan de voorwaarden van punt 3.4 van bijlage II is voldaan.
De eerste alinea is niet van toepassing op gevaarlijke stoffen of mengsels die aan het publiek worden aangeboden zonder verpakking overeenkomstig artikel 29, lid 3.
▼B
3. Verpakkingen van stoffen en mengsels worden geacht aan de in lid 1, onder a), b) en c), vermelde voorschriften te beantwoorden, als ze voldoen aan de eisen voor vervoer van gevaarlijke goederen door de lucht, over zee, over de weg, per spoor of over de binnenwateren.
TITEL V
HARMONISATIE VAN DE INDELING EN ETIKETTERING VAN STOFFEN EN DE INVENTARIS VAN INDELINGEN EN ETIKETTERINGEN
```

### eu-clp-regulation-1272-2008 p-9703782136d1910c2ac4620b (context by lk-e60f718c-6a2b-4b77-af2d-c81bf717d7f1)

```text
HOOFDSTUK 1
Opstelling van een geharmoniseerde indeling en etikettering van stoffen
```

