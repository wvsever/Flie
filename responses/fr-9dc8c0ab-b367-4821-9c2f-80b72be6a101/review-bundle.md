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
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-1c1a9aa3-1d62-4a00-8b68-a364ddb4fa30

- inputSha256: `345bbdb22634cfd35dec7b651f55a71ce5b7d84a00d0b7c1809e823b9d6cf729`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-c859798c1e2c414a4bada513 (context), eu-clp-regulation-1272-2008/p-c106d4462bde3b3b7daf2d45 (cited), eu-clp-regulation-1272-2008/p-a2526581a2cfc5e15500786a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1c1a9aa3-1d62-4a00-8b68-a364ddb4fa30","kind":"exception","title":"CLP Annex I 1.5.2.4.1(a): small inner packaging research exception","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"De in artikel 17 voorgeschreven etiketteringselementen hoeven niet op de binnenverpakking te staan wanneer de binnenverpakking niet meer dan 10 ml bevat en een of meer van de volgende zaken van toepassing is:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"de stof of het mengsel wordt in de handel gebracht voor levering aan een distributeur of een downstreamgebruiker voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling of voor analyses ten behoeve van kwaliteitscontrole en de binnenverpakking zit in een buitenverpakking die aan de voorschriften van artikel 17 voldoet;"}],"actor":{"text":"Suppliers of qualifying inner packages.","evidenceIds":["e1","e2"]},"action":{"text":"May omit Article 17 elements on inner package under branch (a).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scientific research/development or quality-control analysis supply to distributor or downstream user; outer packaging meets Article 17.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Inner packaging contains no more than 10 ml.","evidenceIds":["e1","e2"]}],"limitations":["Not a general small-container exemption; check mandatory residual labels and amendment timing.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-630729db-f5e4-4010-b263-40efaf7c0bf2

- inputSha256: `8979ef3f4a3e44ca0ef0b419c369a43bd07b6f18dfb9711bc3ed638165aefbb8`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-e572a08f56d58ff7b4922165 (context), eu-clp-regulation-1272-2008/p-6979a9eddc18bf274a27c971 (cited), eu-clp-regulation-1272-2008/p-ef12c4e7bbed36a5c72d6f8a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-630729db-f5e4-4010-b263-40efaf7c0bf2","kind":"exception","title":"CLP Annex I 2.11.4.2: specialist self-heating assessment","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6979a9eddc18bf274a27c971","quote":"De indelingsprocedure voor stoffen en mengsels die voor zelfverhitting vatbaar zijn, hoeft niet te worden toegepast als de resultaten van een screeningtest afdoende getoetst kunnen worden aan de indelingstest en een passende veiligheidsmarge wordt toegepast."}],"actor":{"text":"Competent classifier of substances and mixtures.","evidenceIds":["e1"]},"action":{"text":"May omit specified classification procedure if stated screening conditions are met.","evidenceIds":["e1"]},"conditions":[{"text":"Screening results adequately correlated to classification test and suitable safety margin applied.","evidenceIds":["e1"]}],"limitations":["Specialist classification only; do not infer safe storage or handling.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-a25f170b-2c90-48a5-b773-9ca730bb2c0a

- inputSha256: `bfaad8be8194636d76c09aac313071353576499fdc90c5cc793d0d38fb5505c6`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (context), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (cited), eu-clp-regulation-1272-2008/p-098f60dc1bdf30e7d9ec3775 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a25f170b-2c90-48a5-b773-9ca730bb2c0a","kind":"obligation","title":"CLP Annex I 1.1.0: supply chain cooperation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-16b522b7b7ce0d12b6b758a8","quote":"Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsvoorschriften vastgelegd in deze verordening te voldoen."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-16b522b7b7ce0d12b6b758a8","quote":"Wanneer leveranciers in een bedrijfstak aldus samenwerken, blijft iedere leverancier evenwel volledig verantwoordelijk voor de indeling, etikettering en verpakking van de stoffen en mengsels die hij in de handel brengt, en voor de naleving van alle andere voorschriften van deze verordening."}],"actor":{"text":"Suppliers in a supply chain.","evidenceIds":["e1","e2"]},"action":{"text":"Cooperate on CLP requirements while retaining individual responsibility for marketed products and compliance.","evidenceIds":["e1","e2"]},"limitations":["Not a transfer of liability to Flie or a shared database.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-a25f170c-2c90-48a5-b773-9ca730bb2c0b

- inputSha256: `183d137bd0fc44384748d7d03bfacef381b7608c908611b5ee89b0bc81ee2ff5`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-clp-regulation-1272-2008/p-098f60dc1bdf30e7d9ec3775 (cited), eu-clp-regulation-1272-2008/p-7dbab6f529329960ebc55b17 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a25f170c-2c90-48a5-b773-9ca730bb2c0b","kind":"reference","title":"CLP Annex I 1.1.2.2.2: general cutoffs in the absence of specific limits","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-098f60dc1bdf30e7d9ec3775","quote":"voor stoffen waarvoor geen specifieke concentratiegrens is bepaald voor de toepasselijke gevarenklasse of onderverdeling daarvan, hetzij in deel 3 van bijlage VI hetzij in de in artikel 42 bedoelde inventaris van indelingen en etiketteringen, en wanneer de gevarenklasse of onderverdeling daarvan in Tabel 1.1 wordt genoemd, de toepasselijke algemene ondergrens als genoemd in deze tabel;"}],"actor":{"text":"Qualified chemical classification specialist.","evidenceIds":["e1"]},"action":{"text":"Consult the applicable general cutoff in Table 1.1 where the stated conditions hold.","evidenceIds":["e1"]},"limitations":["Cutoffs are not safe exposure limits; check all notes, specific limits and current annex. No automatic chemical classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-a25f170d-2c90-48a5-b773-9ca730bb2c0c

- inputSha256: `4fda40e787b65eaf5fa608ea0e095e2fb992372a5ae88ec391212f87e4689141`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-098f60dc1bdf30e7d9ec3775 (context), eu-clp-regulation-1272-2008/p-7dbab6f529329960ebc55b17 (cited), eu-clp-regulation-1272-2008/p-2f335a6fe22d0acd6b56ecd2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a25f170d-2c90-48a5-b773-9ca730bb2c0c","kind":"reference","title":"CLP Annex I 1.1.3.2: production-batch bridging principle","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7dbab6f529329960ebc55b17","quote":"Er kan van uit worden gegaan dat de gevarencategorie van een geteste productiepartij van een mengsel in wezen gelijkwaardig is aan die van een andere, ongeteste productiepartij van hetzelfde handelsproduct die door of onder toezicht van dezelfde leverancier is vervaardigd, tenzij er redenen zijn om aan te nemen dat er zodanige significante afwijkingen zijn dat de gevarenindeling van de ongeteste partij is gewijzigd. In dat geval is een nieuwe beoordeling noodzakelijk."}],"actor":{"text":"Qualified classification specialist.","evidenceIds":["e1"]},"action":{"text":"Consider batch bridging only under the stated same-product and same-supplier conditions; reassess if significant differences could change classification.","evidenceIds":["e1"]},"limitations":["Specialist classification principle; not permission to disregard changed composition or supplier evidence.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-a25f170e-2c90-48a5-b773-9ca730bb2c0d

- inputSha256: `75990139dc6e7e5024028281f7d5ebca5c4330b75f332ddd70f6a72c9dc8b62f`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-2f335a6fe22d0acd6b56ecd2 (context), eu-clp-regulation-1272-2008/p-7fa81318c8693592641c1c14 (cited), eu-clp-regulation-1272-2008/p-868dfc31b3a11cf9e21e67c9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a25f170e-2c90-48a5-b773-9ca730bb2c0d","kind":"obligation","title":"CLP Annex I 1.2.1.2: hazard pictogram design","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7fa81318c8693592641c1c14","quote":"Voor de in bijlage V vermelde gevarenpictogrammen wordt een zwart symbool op een witte achtergrond gebruikt in een rood kader dat groot genoeg is om duidelijk zichtbaar te zijn."}],"actor":{"text":"Supplier preparing CLP labels.","evidenceIds":["e1"]},"action":{"text":"Use black symbol on white background with a clearly visible red border for Annex V pictograms.","evidenceIds":["e1"]},"limitations":["Read current full physical label dimensions and applicable amendment dates; not a requirement for every internal icon.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-a25f1710-2c90-48a5-b773-9ca730bb2c0f

- inputSha256: `10feac5da1df601b83c8733acd5fb30a1942e447cb3326747e6fc7087d7c26e6`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-868dfc31b3a11cf9e21e67c9 (context), eu-clp-regulation-1272-2008/p-6ae08652bf14fa74f23b7ef7 (cited), eu-clp-regulation-1272-2008/p-3511dbd00ad5bf8f8be37f67 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a25f1710-2c90-48a5-b773-9ca730bb2c0f","kind":"reference","title":"CLP Annex I 1.4.1: workplace safety conditions for alternative chemical names","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6ae08652bf14fa74f23b7ef7","quote":"voor deze stof in de Gemeenschap geen blootstellingsgrens voor de werkplek is vastgesteld"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6ae08652bf14fa74f23b7ef7","quote":"de fabrikant, importeur of downstreamgebruiker kan aantonen dat met het gebruik van een andere chemische naam wordt voldaan aan de eis om voldoende informatie te verstrekken opdat de nodige voorzorgsmaatregelen op het gebied van gezondheid en veiligheid op de werkplek kunnen worden genomen"}],"actor":{"text":"Manufacturer, importer or downstream user seeking alternative chemical name approval.","evidenceIds":["e1","e2"]},"action":{"text":"Check the absence of an EU workplace exposure limit and sufficient workplace safety information as part of the approval criteria.","evidenceIds":["e1","e2"]},"limitations":["Additional risk-control and exclusive hazard-category conditions apply; read full Annex I 1.4.1 and Article 24.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-a25f1711-2c90-48a5-b773-9ca730bb2c10

- inputSha256: `368361c874bfef3331e795a7962ded67083cee8ad926ac23d5fa252289033187`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-6ae08652bf14fa74f23b7ef7 (context), eu-clp-regulation-1272-2008/p-3511dbd00ad5bf8f8be37f67 (cited), eu-clp-regulation-1272-2008/p-c859798c1e2c414a4bada513 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a25f1711-2c90-48a5-b773-9ca730bb2c10","kind":"reference","title":"CLP Annex I 1.5.2.1.1: limited small-package label derogation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3511dbd00ad5bf8f8be37f67","quote":"De in artikel 17 bedoelde voorschriften inzake etiketteringselementen behoeven wat betreft de gevarenaanduidingen en de voorzorgsmaatregelen verbonden aan de volgende gevarencategorieën niet te worden nageleefd:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3511dbd00ad5bf8f8be37f67","quote":"bij pakketten met een inhoud van ten hoogste 125 ml, wanneer"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3511dbd00ad5bf8f8be37f67","quote":"de stof of het mengsel in een of meerdere van de volgende gevarencategorieën is ingedeeld:"}],"actor":{"text":"Supplier assessing small-package labelling.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Consult the narrowly scoped derogation for specified hazard and precautionary statements on packages of at most 125 ml.","evidenceIds":["e1","e2","e3"]},"limitations":["Not a blanket small-container label exemption; verify listed categories, public-sale conditions, other labels and current amendment dates.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-a25f1712-2c90-48a5-b773-9ca730bb2c11

- inputSha256: `a69e7811e3a1d2d778881a9d204a1befc1e342ee6a1a0179b36dee80fdf817aa`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-3511dbd00ad5bf8f8be37f67 (context), eu-clp-regulation-1272-2008/p-c859798c1e2c414a4bada513 (cited), eu-clp-regulation-1272-2008/p-c106d4462bde3b3b7daf2d45 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a25f1712-2c90-48a5-b773-9ca730bb2c11","kind":"reference","title":"CLP Annex I 1.5.2.1.2: precautionary statement derogation for small packages","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c859798c1e2c414a4bada513","quote":"De voorzorgsmaatregelen verbonden aan de volgende gevarencategorieën mogen uit de bij artikel 17 voorgeschreven etiketteringselementen worden weggelaten:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c859798c1e2c414a4bada513","quote":"bij pakketten met een inhoud van ten hoogste 125 ml, wanneer"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c859798c1e2c414a4bada513","quote":"chronisch gevaar voor het aquatisch milieu, categorie 3 of 4."}],"actor":{"text":"Supplier assessing small-package labels.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Consult the limited precautionary statement derogation for the listed categories, including chronic aquatic hazard categories 3 and 4, for packages of at most 125 ml.","evidenceIds":["e1","e2","e3"]},"limitations":["Read complete list and remaining requirements; no general exemption from physical labelling or SDS.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b36e2801-4b91-4a63-a6b2-7ca830bc2d00

- inputSha256: `0b4f774f68b6f36123593d357743fd1de5e38a562a091f010044bf8d4a5e5fdb`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-c106d4462bde3b3b7daf2d45 (context), eu-clp-regulation-1272-2008/p-a2526581a2cfc5e15500786a (cited), eu-clp-regulation-1272-2008/p-af061e7486246415e5db77f0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b36e2801-4b91-4a63-a6b2-7ca830bc2d00","kind":"reference","title":"CLP Annex I 1.6: digital-only supplementary information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a2526581a2cfc5e15500786a","quote":"Etiketteringselementen waarvan het is toegestaan dat zij alleen op een digitaal etiket worden verstrekt"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a2526581a2cfc5e15500786a","quote":"Aanvullende informatie zoals bedoeld in artikel 25, lid 3."}],"actor":{"text":"Suppliers assessing the digital-only exception.","evidenceIds":["e1","e2"]},"action":{"text":"Consult the limited list of supplementary information in Annex I 1.6 in conjunction with Article 34 bis.","evidenceIds":["e1","e2"]},"limitations":["Read the applicable version of Article 25(3), Article 34 bis and delegated amendments; this is not permission to remove mandatory physical labels.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b36e2802-4b91-4a63-a6b2-7ca830bc2d01

- inputSha256: `80c57a9ffd2c8957181dfa11d98cf6f34d7af655cde296180c0ca66240b36057`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-a2526581a2cfc5e15500786a (context), eu-clp-regulation-1272-2008/p-af061e7486246415e5db77f0 (cited), eu-clp-regulation-1272-2008/p-1cf8c8888f555171d5dd92e8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b36e2802-4b91-4a63-a6b2-7ca830bc2d01","kind":"reference","title":"CLP Annex I 2.1.2: specialist explosive hazard classification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-af061e7486246415e5db77f0","quote":"Stoffen, mengsels en voorwerpen van deze klasse die niet als instabiele ontplofbare stof zijn ingedeeld, worden aan de hand van het soort gevaar dat zij opleveren in een van de volgende subklassen ingedeeld:"}],"actor":{"text":"Qualified chemical hazard classification specialist.","evidenceIds":["e1"]},"action":{"text":"Refer to the applicable official hazard classification and subclass for hazard communication.","evidenceIds":["e1"]},"limitations":["No testing procedures or explosive classification calculations are implemented; obtain authoritative supplier documentation.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b36e2803-4b91-4a63-a6b2-7ca830bc2d02

- inputSha256: `52934c27aeb5f0071a1dfe2d9a72a7a5357f8c3f7303214d3c270d5a77107a16`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-1cf8c8888f555171d5dd92e8 (context), eu-clp-regulation-1272-2008/p-8bc4cbeed7cc705d50e9d44d (cited), eu-clp-regulation-1272-2008/p-7663e93341dea18cc8783ce3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b36e2803-4b91-4a63-a6b2-7ca830bc2d02","kind":"reference","title":"CLP Annex I 2.1.3: residual explosive hazard communication","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-8bc4cbeed7cc705d50e9d44d","quote":"De gebruiker wordt in kennis gesteld van deze intrinsieke explosieve eigenschappen omdat hier rekening mee moet worden gehouden bij de behandeling"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-8bc4cbeed7cc705d50e9d44d","quote":"Daarom worden de explosieve eigenschappen van de stof of het mengsel bekendgemaakt in rubriek 2 (identificatie van de gevaren) en rubriek 9 (fysische en chemische eigenschappen) van het veiligheidsinformatieblad en andere rubrieken van het veiligheidsinformatieblad, indien van toepassing."}],"actor":{"text":"Supplier and safety professional reviewing relevant SDS.","evidenceIds":["e1","e2"]},"action":{"text":"Preserve warnings about intrinsic explosive properties in the applicable SDS sections under the circumstances of Annex I 2.1.3 Note 2.","evidenceIds":["e1","e2"]},"limitations":["Specific specialist circumstances only; no inference that absence of a classification implies absence of hazard.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b36e2804-4b91-4a63-a6b2-7ca830bc2d03

- inputSha256: `62d449d5e4254842a4263206111a31b8e4ea811e5e43b57964cb2049ce0f05a2`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-0d9366f44f698b61cbbf8843 (context), eu-clp-regulation-1272-2008/p-1a032ab79d82a6c1291dbfad (cited), eu-clp-regulation-1272-2008/p-de78adbbe8eade8c11b8dcde (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b36e2804-4b91-4a63-a6b2-7ca830bc2d03","kind":"reference","title":"CLP Annex I 2.2.2: flammable gas classification categories","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-1a032ab79d82a6c1291dbfad","quote":"Een ontvlambare gas wordt in overeenstemming met tabel 2.2.1 ingedeeld in categorie 1A, 1B of 2."}],"actor":{"text":"Qualified classifier or safety professional recording supplier data.","evidenceIds":["e1"]},"action":{"text":"Recognise the flammable gas categories in the cited table.","evidenceIds":["e1"]},"limitations":["No automated assignment of a category; preserve supplier classification and seek specialist review.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b36e2805-4b91-4a63-a6b2-7ca830bc2d04

- inputSha256: `d733677cd468c300592065cec6fef6fb934c9852c8fea91e76c793b1bbdf578d`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-1a032ab79d82a6c1291dbfad (context), eu-clp-regulation-1272-2008/p-de78adbbe8eade8c11b8dcde (cited), eu-clp-regulation-1272-2008/p-b9f32303ba317c6b5d178d25 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b36e2805-4b91-4a63-a6b2-7ca830bc2d04","kind":"reference","title":"CLP Annex I 2.2.2 Note 1: aerosol classification distinction","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-de78adbbe8eade8c11b8dcde","quote":"Aerosolen worden niet als ontvlambare gassen ingedeeld. Zie afdeling 2.3."}],"actor":{"text":"Qualified classifier or safety professional.","evidenceIds":["e1"]},"action":{"text":"Distinguish aerosols under section 2.3 from the flammable gas class.","evidenceIds":["e1"]},"limitations":["Other hazards can apply; retain actual supplier classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b36e2806-4b91-4a63-a6b2-7ca830bc2d05

- inputSha256: `689caa3dd217829d916c596a6de2448dbd531d22026df3e197e22d63b7f9ba30`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-de78adbbe8eade8c11b8dcde (context), eu-clp-regulation-1272-2008/p-b9f32303ba317c6b5d178d25 (cited), eu-clp-regulation-1272-2008/p-85ec190a4ed9eb6bfb672011 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b36e2806-4b91-4a63-a6b2-7ca830bc2d05","kind":"obligation","title":"CLP Annex I 2.2.3: pyrophoric and unstable gas hazard communication","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b9f32303ba317c6b5d178d25","quote":"Als een ontvlambaar gas of gasmengsel als pyrofoor en/of chemisch instabiel is ingedeeld, dan moet(en) de relevante indeling(en) op de veiligheidsinformatiebladen worden vermeld, zoals bepaald in bijlage II bij Verordening (EG) nr. 1907/2006, en moeten de relevante gevarenvoorlichtingselementen op het etiket worden vermeld."}],"actor":{"text":"Supplier responsible for SDS and labels.","evidenceIds":["e1"]},"action":{"text":"Communicate relevant existing classifications in SDS and relevant hazard information on labels when the gas is classified as pyrophoric or chemically unstable.","evidenceIds":["e1"]},"limitations":["No gas testing or predictive classification; verify current REACH Annex II.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b36e2807-4b91-4a63-a6b2-7ca830bc2d06

- inputSha256: `04229e18e90bfa08a98d0bb62a3320445d4369fbd2a0d59668a8f85fd4300092`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-325b2021f8614df776c9d2d8 (context), eu-clp-regulation-1272-2008/p-cc4160d7eda824e8e866f0e6 (cited), eu-clp-regulation-1272-2008/p-312eef302c7457957e00a00d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b36e2807-4b91-4a63-a6b2-7ca830bc2d06","kind":"definition","title":"CLP Annex I 2.3.1: aerosol container definition","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cc4160d7eda824e8e866f0e6","quote":"Onder „aerosolen”, d.w.z. spuitbussen, wordt verstaan niet-navulbare houders van metaal, glas of kunststof die een samengeperst, vloeibaar gemaakt of onder druk opgelost gas bevatten"}],"actor":{"text":"Safety professional recording product type.","evidenceIds":["e1"]},"action":{"text":"Recognise the non-refillable aerosol container concept in the applicable definition.","evidenceIds":["e1"]},"limitations":["Partial definition; read complete section 2.3.1 including dispensing system. Not an automated product classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b36e2808-4b91-4a63-a6b2-7ca830bc2d07

- inputSha256: `a3bf8b35dbc3d06807cb1c4f63d5b7291904ba25cbd6fc3ae082aad885fd6b8e`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cc4160d7eda824e8e866f0e6 (context), eu-clp-regulation-1272-2008/p-312eef302c7457957e00a00d (cited), eu-clp-regulation-1272-2008/p-081e777698fc0280de3776b5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b36e2808-4b91-4a63-a6b2-7ca830bc2d07","kind":"reference","title":"CLP Annex I 2.3.2 Note 2: separate aerosol hazard class","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-312eef302c7457957e00a00d","quote":"Aerosolen vallen niet tevens onder punt 2.2 (ontvlambare gassen), 2.5 (gassen onder druk), 2.6 (ontvlambare vloeistoffen) en 2.7 (ontvlambare vaste stoffen). Afhankelijk van hun inhoud kunnen aerosolen echter binnen het toepassingsgebied van andere gevarenklassen en hun etiketteringselementen vallen."}],"actor":{"text":"Qualified classifier or safety professional.","evidenceIds":["e1"]},"action":{"text":"Recognise the separate aerosol class and retain other applicable hazard classifications.","evidenceIds":["e1"]},"limitations":["No assumption that aerosols are harmless or exempt from storage rules.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b36e2809-4b91-4a63-a6b2-7ca830bc2d08

- inputSha256: `a993351009af053a09d3b2ff3d508d11cfb40ff0052607281184191d4c7cbedc`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d3c049bfe91695d189316ffb (context), eu-clp-regulation-1272-2008/p-9450bee8bf190384c3f5d481 (cited), eu-clp-regulation-1272-2008/p-50585914684edf717e5f8f33 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b36e2809-4b91-4a63-a6b2-7ca830bc2d08","kind":"obligation","title":"CLP Annex I 2.3.3: aerosol hazard label table","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9450bee8bf190384c3f5d481","quote":"Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.3.1 vermelde etiketteringselementen gebruikt."}],"actor":{"text":"Supplier responsible for aerosol labels.","evidenceIds":["e1"]},"action":{"text":"Use the applicable Annex I table 2.3.1 label elements for classified aerosols.","evidenceIds":["e1"]},"limitations":["Verify actual supplier labels; no category calculation or label generation.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b36e280a-4b91-4a63-a6b2-7ca830bc2d09

- inputSha256: `761509f9051582d9eaff0a4e8fcdd1e70af1c5306ef00b31cab7aebd95f314e5`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-a9983d5263aff9b0bc975253 (context), eu-clp-regulation-1272-2008/p-ebdce219fbc1a91526b9598b (cited), eu-clp-regulation-1272-2008/p-ff643367107611df29560997 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b36e280a-4b91-4a63-a6b2-7ca830bc2d09","kind":"reference","title":"CLP Annex I 2.5.3: gas pressure pictogram precedence","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ebdce219fbc1a91526b9598b","quote":"Pictogram GHS04 is niet vereist voor gassen onder druk die voorzien zijn van pictogram GHS02 of pictogram GHS06."}],"actor":{"text":"Supplier assessing pictogram precedence.","evidenceIds":["e1"]},"action":{"text":"Consult the specific GHS04 precedence exception where GHS02 or GHS06 is present.","evidenceIds":["e1"]},"limitations":["Absence of GHS04 is not proof that gas is not pressurised; preserve SDS and other applicable requirements.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b36e280b-4b91-4a63-a6b2-7ca830bc2d0a

- inputSha256: `5888a46f7f262451074f3e41652c4e3397a57c463faf2aebc34a673301eb1014`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-ff643367107611df29560997 (context), eu-clp-regulation-1272-2008/p-129f4bb15bc0e6fb0abfdb24 (cited), eu-clp-regulation-1272-2008/p-4fb01fdf9b665177652ed72c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b36e280b-4b91-4a63-a6b2-7ca830bc2d0a","kind":"reference","title":"CLP Annex I 2.6.4.1: flammable liquid classification data","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-129f4bb15bc0e6fb0abfdb24","quote":"Voor de indeling van ontvlambare vloeistoffen zijn gegevens over het vlampunt en het beginkookpunt vereist."}],"actor":{"text":"Qualified chemical classification specialist.","evidenceIds":["e1"]},"action":{"text":"Identify flash point and initial boiling point as specialist classification evidence.","evidenceIds":["e1"]},"limitations":["Obtain authoritative SDS and specialist evidence; no test protocols or calculation.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b36e280c-4b91-4a63-a6b2-7ca830bc2d0b

- inputSha256: `9b026db2b18088c078e019b1e9e2fa5386c0bf5f71b283345f59cffaea2cc60e`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-4fb01fdf9b665177652ed72c (context), eu-clp-regulation-1272-2008/p-7ccb5f2ed6c288a8b4239b1a (cited), eu-clp-regulation-1272-2008/p-760eb0bc59a6703939a647b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b36e280c-4b91-4a63-a6b2-7ca830bc2d0b","kind":"definition","title":"CLP Annex I 2.7.1.1: flammable solid definition","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7ccb5f2ed6c288a8b4239b1a","quote":"Onder „ontvlambare vaste stoffen” worden verstaan vaste stoffen die gemakkelijk brandbaar zijn of die door wrijving brand kunnen veroorzaken of bevorderen."}],"actor":{"text":"Safety professional recording product hazards.","evidenceIds":["e1"]},"action":{"text":"Recognise the statutory concept of flammable solids.","evidenceIds":["e1"]},"limitations":["Not sufficient to assign a category; use supplier classification and competent assessment.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b36e280f-4b91-4a63-a6b2-7ca830bc2d0e

- inputSha256: `4cb8781e9c7ee82a13d4bfcb1d2e2841a283ddde22174de48ae24f41df503984`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-f0223995239e2a55c81053b7 (context), eu-clp-regulation-1272-2008/p-5e823a935fd3f5fe7d933645 (cited), eu-clp-regulation-1272-2008/p-e572a08f56d58ff7b4922165 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b36e280f-4b91-4a63-a6b2-7ca830bc2d0e","kind":"definition","title":"CLP Annex I 2.11.1.2: self-heating process","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-5e823a935fd3f5fe7d933645","quote":"Zelfverhitting van een stof of mengsel is een proces waarbij door de geleidelijke reactie van die stof of dat mengsel met zuurstof (uit de lucht) warmteontwikkeling plaatsvindt."}],"actor":{"text":"Safety professional reviewing workplace hazards.","evidenceIds":["e1"]},"action":{"text":"Recognise self-heating as a distinct hazard mechanism for safety documentation.","evidenceIds":["e1"]},"limitations":["Consult supplier SDS and competent risk assessment; no experimental or predictive model.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000014

- inputSha256: `d4525349c55d062dfefe39956b8e6058306579f9cc145e4089df3069b920eb50`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-7e5ccc986e0c64748b526db7 (context), eu-clp-regulation-1272-2008/p-17b4586be8ac1611b55221b1 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000014","kind":"reference","title":"CLP Annex footnote: flashpoint calculation limitations","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-17b4586be8ac1611b55221b1","quote":"( 6 ) Tot nu toe is de berekeningsmethode gevalideerd voor mengsels die maximaal zes vluchtige bestanddelen bevatten. Deze bestanddelen kunnen ontvlambare vloeistoffen als koolwaterstoffen, ethers, alcohol en esters (behalve acrylaten) zijn en water. Zij is evenwel nog niet gevalideerd voor mengsels die gehalogeneerde, zwavel- en/of fosforverbindingen, alsmede reactieve acrylaten bevatten."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-17b4586be8ac1611b55221b1","quote":"( 7 ) Als het berekende vlampunt minder dan 5 °C hoger ligt dan het geldende indelingscriterium, mag de berekeningsmethode niet worden gebruikt en moet het vlampunt proefondervindelijk worden bepaald."}],"actor":{"text":"Substance classifier","evidenceIds":["e1","e2"]},"action":{"text":"Recognise the stated validation limitations of the flashpoint calculation method and the requirement for experimental determination where the specified margin is insufficient. Verify the parent provision before any application.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c3461b47b9f7a5a7876634c797bac6c3. Verify authentic publication, amendments, referenced provisions and actor-specific applicability.","Annex and footnote content is not Article 62 despite inherited index labels. No automatic chemical classification, workplace safety instruction, or executable rule. Verify precise identity, complete table and parent provision, and product-specific safety data sheets."]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000015

- inputSha256: `631f932dc7bc4daae03992e7b7d959fe24c9fd91c5cd270c4fb265da8eff96fb`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-7e5ccc986e0c64748b526db7 (context), eu-clp-regulation-1272-2008/p-17b4586be8ac1611b55221b1 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000015","kind":"reference","title":"CLP Annex footnote: acute toxicity route extrapolation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-17b4586be8ac1611b55221b1","quote":"( 8 ) ►M2 Wanneer mengsels bestanddelen bevatten waarvoor geen acute toxiciteitsgegevens beschikbaar zijn voor elke blootstellingsroute, mogen de acute toxiciteitsschattingen uit de beschikbare gegevens geëxtrapoleerd en op de relevante routes toegepast worden (zie punt 3.1.3.2). In bijzondere wetgeving kunnen echter tests voor een specifieke route worden voorgeschreven. In dat geval wordt de indeling voor die route uitgevoerd overeenkomstig de wettelijke voorschriften. ◄"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Recognise the referenced possibility of extrapolating acute toxicity estimates to relevant exposure routes where data are absent, subject to specific legislation requiring testing for a route. Verify the parent provision.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c3461b47b9f7a5a7876634c797bac6c3. Verify authentic publication, amendments, referenced provisions and actor-specific applicability.","Annex and footnote content is not Article 62 despite inherited index labels. No automatic chemical classification, workplace safety instruction, or executable rule. Verify precise identity, complete table and parent provision, and product-specific safety data sheets."]}
```

## lk-c47f3904-5a92-4b74-b7c3-6db941cd3e03

- inputSha256: `28b01563cb6217e9dab4489e71623d3e482e7265394ba80db048bb3d91a44fbc`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-c8aedc3091adc5e3fb52947f (context), eu-clp-regulation-1272-2008/p-aa26902f8ad12e68300d6829 (cited), eu-clp-regulation-1272-2008/p-98d75ac565ee3794e32b435b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c47f3904-5a92-4b74-b7c3-6db941cd3e03","kind":"reference","title":"CLP Annex I 2.14.4.3: existing experience in oxidising hazard assessment","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-aa26902f8ad12e68300d6829","quote":"Als de testresultaten afwijken van de bestaande ervaring met de verwerking en het gebruik van stoffen of mengsels, die uitwijst dat zij oxiderend zijn, weegt de evaluatie op grond van bestaande ervaring zwaarder dan de testresultaten."}],"actor":{"text":"Qualified classification specialist.","evidenceIds":["e1"]},"action":{"text":"Consider the stated priority of existing handling and use evidence when it conflicts with test results.","evidenceIds":["e1"]},"limitations":["Specialist assessment only; do not perform or prescribe chemical tests.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-c859798c1e2c414a4bada513 (cited by lk-1c1a9aa3-1d62-4a00-8b68-a364ddb4fa30, lk-a25f1711-2c90-48a5-b773-9ca730bb2c10, lk-a25f1712-2c90-48a5-b773-9ca730bb2c11)

```text
15) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, categorie 2, indien de stof of het mengsel niet aan het publiek wordt aangeboden;
16) acuut gevaar voor het aquatisch milieu, categorie 1;
17) chronisch gevaar voor het aquatisch milieu, categorie 1 of 2.
De vrijstellingen van Richtlijn 75/324/EEG, op grond waarvan kleine pakketten van aërosolen niet als ontvlambaar hoeven te worden geëtiketteerd, is van toepassing op spuitbussen.
1.5.2.1.2. De voorzorgsmaatregelen verbonden aan de volgende gevarencategorieën mogen uit de bij artikel 17 voorgeschreven etiketteringselementen worden weggelaten:
a) bij pakketten met een inhoud van ten hoogste 125 ml, wanneer
b) de stof of het mengsel in een of meerdere van de volgende gevarencategorieën is ingedeeld:
1) ontvlambare gassen van categorie 2;
2) giftig voor de voortplanting; effecten op of via lactatie.
3) chronisch gevaar voor het aquatisch milieu, categorie 3 of 4.
1.5.2.1.3. ►M2 De pictogrammen, signaalwoorden, gevarenaanduidingen en voorzorgsmaatregelen die aan de volgende gevarencategorieën verbonden zijn, mogen uit de krachtens artikel 17 vereiste etiketteringselementen worden weggelaten: ◄
a) bij pakketten met een inhoud van ten hoogste 125 ml, wanneer
b) de stof of het mengsel in een of meerdere van de volgende gevarencategorieën is ingedeeld:
1) bijtend voor metalen.
1.5.2.2. Etikettering van oplosbare verpakkingen voor eenmalig gebruik
De bij artikel 17 voorgeschreven etiketteringselementen mogen van oplosbare verpakkingen voor eenmalig gebruik worden weggelaten:
a) bij oplosbare verpakkingen met een inhoud van ten hoogste 25 ml;
▼M2
b) wanneer de inhoud van de oplosbare verpakking in uitsluitend een of meer van de bij punt 1.5.2.1.1, onder b), 1.5.2.1.2, onder b), of 1.5.2.1.3, onder b), vermelde gevarencategorieën is ingedeeld, en
▼B
```

### eu-clp-regulation-1272-2008 p-c106d4462bde3b3b7daf2d45 (cited by lk-1c1a9aa3-1d62-4a00-8b68-a364ddb4fa30, lk-a25f1712-2c90-48a5-b773-9ca730bb2c11, lk-b36e2801-4b91-4a63-a6b2-7ca830bc2d00)

```text
c) wanneer de oplosbare verpakkingen in een buitenverpakking zit die volledig aan de eisen van artikel 17 voldoet.
1.5.2.3. Punt 1.5.2.2 is niet van toepassing op stoffen of mengsels die onder Richtlijn 91/414/EEG of Richtlijn 98/8/EG vallen.
▼M4
1.5.2.4. Etikettering van binnenverpakkingen met een totale inhoud van ten hoogste 10 ml
▼M37
1.5.2.4.1. De in artikel 17 voorgeschreven etiketteringselementen hoeven niet op de binnenverpakking te staan wanneer de binnenverpakking niet meer dan 10 ml bevat en een of meer van de volgende zaken van toepassing is:
a) de stof of het mengsel wordt in de handel gebracht voor levering aan een distributeur of een downstreamgebruiker voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling of voor analyses ten behoeve van kwaliteitscontrole en de binnenverpakking zit in een buitenverpakking die aan de voorschriften van artikel 17 voldoet;
b) de stof of het mengsel behoeft overeenkomstig de delen 1 of 2 van bijlage II niet te worden geëtiketteerd en is niet ingedeeld in een van de volgende gevarenklassen en -categorieën:
i) acute toxiciteit, alle categorieën;
ii) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorieën 1 en 2;
iii) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, alle categorieën;
iv) huidcorrosie, categorie 1, alle subcategorieën;
v) ernstig oogletsel, categorie 1;
vi) sensibilisatie van de luchtwegen, alle categorieën;
vii) aspiratiegevaar;
viii) mutageniteit in geslachtscellen, alle categorieën;
ix) kankerverwekkendheid, alle categorieën;
x) voortplantingstoxiciteit, alle categorieën;
xi) hormoonontregelende werking met gevolgen voor de menselijke gezondheid, alle categorieën;
c) de stof of het mengsel moet overeenkomstig de delen 1 of 2 van bijlage II worden geëtiketteerd, maar is niet ingedeeld in een van de in punt b) van dit punt bedoelde gevarenklassen en -categorieën, en heeft een binnenverpakking die in een buitenverpakking zit die voldoet aan de voorschriften van artikel 17.
```

### eu-clp-regulation-1272-2008 p-a2526581a2cfc5e15500786a (cited by lk-1c1a9aa3-1d62-4a00-8b68-a364ddb4fa30, lk-b36e2801-4b91-4a63-a6b2-7ca830bc2d00, lk-b36e2802-4b91-4a63-a6b2-7ca830bc2d01)

```text
▼M4
1.5.2.4.2. Niettegenstaande de punten 1.5.1.2 en 1.5.2.4.1 moet(en) de productidentificatie en in voorkomend geval de gevarenpictogrammen „GHS01”, „GHS05”, „GHS06” en/of „GHS08” op het etiket van de binnenverpakking staan. Indien meer dan twee pictogrammen zijn toegewezen, krijgen „GHS06” en „GHS08” voorrang op „GHS01” en „GHS05”.
1.5.2.5. | Punt 1.5.2.4 is niet van toepassing op stoffen of mengsels die onder Verordeningen (EG) nr. 1107/2009 of (EU) nr. 528/2012 vallen.
▼M37
1.6. Etiketteringselementen waarvan het is toegestaan dat zij alleen op een digitaal etiket worden verstrekt
Aanvullende informatie zoals bedoeld in artikel 25, lid 3.
▼B
2. DEEL 2: FYSISCHE GEVAREN
2.1. Ontplofbare stoffen
2.1.1. Definities
2.1.1.1. Onder de klasse ontplofbare stoffen vallen:
a) ontplofbare stoffen en mengsels;
b) ontplofbare voorwerpen, met uitzondering van apparatuur die ontplofbare stoffen of mengsels in zodanige hoeveelheid of van zodanige aard bevat dat onopzettelijke of accidentele ontsteking of inleiding ervan geen effecten buiten die apparatuur teweegbrengt door scherfwerking, brand, rook, warmte of lawaai; en tevens
▼M19
c) niet onder a) en b) hierboven vermelde stoffen, mengsels en voorwerpen die vervaardigd zijn om een praktisch explosief of pyrotechnisch effect teweeg te brengen.
▼B
2.1.1.2. Voor de toepassing van deze verordening wordt verstaan onder:
„ontplofbare stoffen of mengsels”: vaste of vloeibare stoffen of mengsels van stoffen die als zodanig door een chemische reactie gassen kunnen ontwikkelen met een zodanige temperatuur en druk, en met zodanige snelheid dat schade aan de omgeving wordt toegebracht. Hieronder vallen ook pyrotechnische stoffen die geen gassen ontwikkelen;
„pyrotechnische stoffen of mengsels”: stoffen of mengsels van stoffen bestemd om als gevolg van niet-detonatieve, zichzelf onderhoudende exotherme chemische reacties een effect te veroorzaken in de vorm van warmte, licht, geluid, gas of rook of een combinatie daarvan;
„instabiele ontplofbare stoffen”: ontplofbare stoffen of mengsels die thermisch instabiel zijn en/of te gevoelig zijn om normaal te worden behandeld, vervoerd en gebruikt;
```

### eu-clp-regulation-1272-2008 p-e572a08f56d58ff7b4922165 (context by lk-630729db-f5e4-4010-b263-40efaf7c0bf2, lk-b36e280f-4b91-4a63-a6b2-7ca830bc2d0e)

```text
Stoffen en mengsels die voor zelfverhitting vatbaar zijn
Categorie | Criteria
1 | Een test met een kubusvormig monster met een ribbe van 25 mm bij 140 oC levert een positief resultaat op.
2 | a) een positief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 100 mm bij 140 oC en een test met een kubusvormig monster met een ribbe van 25 mm bij 140 oC levert een negatief resultaat op en de stof of het mengsel zal worden verpakt in verpakkingen met een volume van meer dan 3 m3; of b) een positief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 100 mm bij 140 oC en een test met een kubusvormig monster met een ribbe van 25 mm bij 140 oC levert een negatief resultaat op, een positief resultaat wordt verkregen met een kubusvormig monster met en ribbe van 100 mm bij 120 oC en de stof of het mengsel zal worden verpakt in verpakkingen met een volume van meer dan 450 liter; of c) een positief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 100 mm bij 140 oC en een negatief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 25 mm bij 140 oC en een positief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 100 mm bij 100 oC;
Noot:
De test wordt uitgevoerd op de stof of het mengsel in de aangeboden fysische vorm. Als een bepaalde chemische stof bijvoorbeeld voor levering of opslag wordt aangeboden in een andere fysische vorm dan degene waarin zij is getest en het waarschijnlijk wordt geacht dat deze vorm gevolgen voor de resultaten van de stof in een indelingstest heeft, wordt de stof ook in de nieuwe vorm getest.
2.11.2.3. Stoffen en mengsels waarvan de zelfontbrandingstemperatuur voor een volume van 27 m3 hoger is dan 50 oC, worden niet ingedeeld als voor zelfverhitting vatbare stoffen of mengsels.
2.11.2.4. Stoffen en mengsels waarvan de zelfontbrandingstemperatuur voor een volume van 450 liter hoger is dan 50 oC, worden niet ingedeeld in categorie 1 van deze klasse.
2.11.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.11.2 vermelde etiketteringselementen gebruikt.
▼M12
Tabel 2.11.2.
Etiketteringselementen voor stoffen en mengsels die voor zelfverhitting vatbaar zijn
Indeling | Categorie 1 | Categorie 2
GHS-pictogrammen | [image: image] | [image: image]
Signaalwoord | Gevaar | Waarschuwing
Gevarenaanduiding | H251: Vatbaar voor zelfverhitting; kan vlam vatten | H252: In grote hoeveelheden vatbaar voor zelfverhitting; kan vlam vatten
Veiligheidsaanbevelingen i.v.m. preventie | P235 P280 | P235 P280
Veiligheidsaanbevelingen i.v.m. reactie
Veiligheidsaanbevelingen i.v.m. opslag | P407 P413 P420 | P407 P413 P420
```

### eu-clp-regulation-1272-2008 p-6979a9eddc18bf274a27c971 (cited by lk-630729db-f5e4-4010-b263-40efaf7c0bf2)

```text
Veiligheidsaanbevelingen i.v.m. verwijdering
▼B
2.11.4. Aanvullende overwegingen bij de indeling
2.11.4.1. Zie figuur 2.11.1 voor een gedetailleerd stroomschema van de indeling, waarin is aangegeven welke tests voor de verschillende categorieën moeten worden verricht.
2.11.4.2. De indelingsprocedure voor stoffen en mengsels die voor zelfverhitting vatbaar zijn, hoeft niet te worden toegepast als de resultaten van een screeningtest afdoende getoetst kunnen worden aan de indelingstest en een passende veiligheidsmarge wordt toegepast. Voorbeelden van screeningtests zijn:
a) de test met de Grewer-oven (VDI guideline 2263, deel 1, 1990, Test methods for the Determination of the Safety Characteristics of Dusts) met een begintemperatuur van 80 K boven de referentietemperatuur voor een volume van 1 l;
b) de screeningtest voor bulkpoeder (N. Gibson, D.J Harper en R. Rogers, Evaluation of the fire and explosion risks in drying powders, Plant Operations Progress, 4 (3), 181-189, 1985) met een begintemperatuur van 60 K boven de referentietemperatuur voor een volume van 1 l.
Figuur 2.11.1
Figuur voor zelfverhitting vatbare stoffen en mengsels
[image: image]
Tekst van het beeld
STOF/MENGSEL
Ontstaat gevaarlijke zelfverhitting bij een test met een
kubusvormig monster met een ribbe van 100 mm bij 140 °C?
NEE
NIET INGEDEELD
JA
Ontstaat gevaarlijke zelfverhitting bij een test met een
kubusvormig monster met een ribbe van 25 mm bij 140 °C?
JA
```

### eu-clp-regulation-1272-2008 p-ef12c4e7bbed36a5c72d6f8a (context by lk-630729db-f5e4-4010-b263-40efaf7c0bf2)

```text
Categorie 1
Gevaar
NEE
Is de stof/het mengsel verpakt in meer dan 3 m3?
JA
Categorie 2
Waarschuwing
NEE
Ontstaat gevaarlijke zelfverhitting bij een test met een
kubusvormig monster met een ribbe van 100 mm bij 120 °C?
NEE
NIET INGEDEELD
JA
Is de stof/het mengsel verpakt in een volume van meer dan
450 liter?
JA
Catégorie 2
Waarschuwing
NEE
Ontstaat gevaarlijke zelfverhitting bij een test met een
```

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (context by lk-a25f170b-2c90-48a5-b773-9ca730bb2c0a)

```text
Artikel 62
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
VOORSCHRIFTEN VOOR DE INDELING EN ETIKETTERING VAN GEVAARLIJKE STOFFEN EN MENGSELS
Deze bijlage bevat de criteria voor de indeling in gevarenklassen en in onderverdelingen daarvan, alsmede nadere bepalingen voor de toepassing van die criteria.
1. DEEL 1: ALGEMENE BEGINSELEN VOOR DE INDELING EN ETIKETTERING
1.0. Definities
Gas: een stof die
i) bij 50 oC een dampspanning heeft van meer dan 300 kPa (absoluut); of
ii) bij 20 oC volledig gasvormig is bij een standaarddruk van 101,3 kPa;
Vloeistof: een stof die of een mengsel dat
i) bij 50 oC een dampspanning heeft van maximaal 300 kPa (3 bar);
ii) bij 20 oC en een standaarddruk van 101,3 kPa niet volledig gasvormig is;
iii) en een smeltpunt of beginsmeltpunt heeft van 20 oC of minder bij een standaarddruk van 101,3 kPa;
Vaste stof: een stof die of een mengsel dat niet beantwoordt aan de definities van vloeistof of gas.
1.1. Indeling van stoffen en mengsels
1.1.0. Samenwerking om aan de voorschriften van deze verordening te voldoen
```

### eu-clp-regulation-1272-2008 p-16b522b7b7ce0d12b6b758a8 (cited by lk-a25f170b-2c90-48a5-b773-9ca730bb2c0a, lk-a25f170c-2c90-48a5-b773-9ca730bb2c0b; excerpt; retrieve the complete passage with source.passages)

```text
Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsvoorschriften vastgelegd in deze verordening te voldoen.
Leveranciers in een bedrijfstak mogen samenwerken om de overgangsregelingen bedoeld in artikel 61 voor in de handel gebrachte stoffen en mengsels te beheren.
Leveranciers in een bedrijfstak mogen door middel van de vorming van een netwerk of via andere middelen samenwerken om gegevens en deskundigheid te delen bij de indeling van stoffen en mengsels overeenkomstig Titel II van deze verordening. In dit geval leggen leveranciers in een bedrijfstak de basis waarop indelingsbeslissingen worden genomen volledig vast in documenten en stellen zij de documentatie, samen met de gegevens en informatie waarop de indelingen zijn gebaseerd, ter beschikking van de bevoegde autoriteiten en, op verzoek, aan de handhavingsautoriteiten. Wanneer leveranciers in een bedrijfstak aldus samenwerken, blijft iedere leverancier evenwel volledig verantwoordelijk voor de indeling, etikettering en verpakking van de stoffen en mengsels die hij in de handel brengt, en voor de naleving van alle andere voorschriften van deze verordening.
Het netwerk kan ook worden gebruikt om informatie en beste praktijken uit te wisselen met het oog op vereenvoudiging van de nakoming van de kennisgevingsverplichtingen.
1.1.1. Rol en gebruik van de mening van deskundigen en bepaling van de bewijskracht
1.1.1.1. Indien de criteria niet rechtstreeks op de beschikbare geïnventariseerde informatie kunnen worden toegepast, of indien uitsluitend de in artikel 6, lid 5, bedoelde informatie beschikbaar is, wordt overeenkomstig respectievelijk artikel 9, lid 3, of artikel 9, lid 4, de bewijskracht bepaald met behulp van de mening van deskundigen.
1.1.1.2. Voor de indeling van mengsels kan de mening van deskundigen op een aantal gebieden worden gebruikt, zodat bestaande informatie voor zoveel mogelijk mengsels ter bescherming van de gezondheid van de mens en het milieu kan worden gebruikt. Deskundig advies kan ook nodig zijn bij het interpreteren van gegevens voor de gevarenindeling van stoffen, vooral wanneer er beoordeling van de bewijskracht nodig is.
▼M37
1.1.1.3. Het bepalen van de bewijskracht houdt in dat alle beschikbare relevante informatie over het gevaar naast elkaar wordt gelegd, bijvoorbeeld de resultaten van relevante in-vitrotests, relevante gegevens over dieren, ervaringen bij mensen, zoals beroepsgegevens en gegevens uit ongevallendatabanken, epidemiologische en klinische studies, en goed gedocumenteerde casusverslagen en waarnemingen. Voor stoffen wordt ook de informatie afkomstig uit de categoriebenadering (groeperi
[... 4193 characters after]
```

### eu-clp-regulation-1272-2008 p-098f60dc1bdf30e7d9ec3775 (cited by lk-a25f170b-2c90-48a5-b773-9ca730bb2c0a, lk-a25f170c-2c90-48a5-b773-9ca730bb2c0b, lk-a25f170d-2c90-48a5-b773-9ca730bb2c0c)

```text
iii) voor stoffen waarvoor geen specifieke concentratiegrens is bepaald voor de toepasselijke gevarenklasse of onderverdeling daarvan, hetzij in deel 3 van bijlage VI hetzij in de in artikel 42 bedoelde inventaris van indelingen en etiketteringen, en wanneer de gevarenklasse of onderverdeling daarvan in Tabel 1.1 wordt genoemd, de toepasselijke algemene ondergrens als genoemd in deze tabel; of
(iv) voor stoffen waarvoor geen specifieke concentratiegrens is bepaald voor de toepasselijke gevarenklasse of onderverdeling daarvan, hetzij in deel 3 van bijlage VI hetzij in de in artikel 42 bedoelde inventaris van indelingen en etiketteringen, en wanneer de gevarenklasse of onderverdeling daarvan in Tabel 1.1 niet wordt genoemd, de algemene concentratiegrens voor indeling in de toepasselijke punten van de delen 3, 4 en 5 van deze bijlage.
b) Voor gevaren voor het aquatisch milieu in punt 4.1 van deze bijlage:
i) voor stoffen waarvoor een M-factor is bepaald voor de toepasselijke gevarencategorie in deel 3 van bijlage VI, of in de in artikel 42 bedoelde inventaris van indelingen en etiketteringen, de algemene ondergrens in Tabel 1.1, aangepast met behulp van de berekening in punt 4.1 van deze bijlage; of
ii) voor stoffen waarvoor geen M-factor is bepaald voor de toepasselijke gevarencategorie in deel 3 van bijlage VI of in de in artikel 42 bedoelde inventaris van indelingen en etiketteringen, de algemene ondergrens in Tabel 1.1.
▼M19
Tabel 1.1
Algemene ondergrenzen
Gevarenklasse | Algemene ondergrenzen waarmee rekening moet worden gehouden
Acute toxiciteit:
— Categorieën 1, 2 en 3 | 0,1 %
— Categorie 4 | 1 %
Huidcorrosie/-irritatie | 1 % (1)
Ernstig oogletsel/oogirritatie | 1 % (2)
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorie 3 | 1 % (3)
Aspiratietoxiciteit | 1 %
Gevaarlijk voor het aquatisch milieu
— Acuut, categorie 1 | 0,1 % (4)
— Chronisch, categorie 1 | 0,1 % (4)
— Chronisch, categorieën 2, 3 en 4 | 1 %
```

### eu-clp-regulation-1272-2008 p-7dbab6f529329960ebc55b17 (cited by lk-a25f170c-2c90-48a5-b773-9ca730bb2c0b, lk-a25f170d-2c90-48a5-b773-9ca730bb2c0c)

```text
(1) Of, in bepaalde gevallen, < 1 %, zie punt 3.2.3.3.1. (2) Of, in bepaalde gevallen, < 1 %, zie punt 3.3.3.3.1. (3) Of, in bepaalde gevallen, < 1 %, zie punt 3.8.3.4.6. (4) Of, in bepaalde gevallen, < 0,1 %, zie punt 4.1.3.1.
▼M2
Noot:
De algemene ondergrenzen zijn uitgedrukt in gewichtspercenten, behalve bij gasmengsels voor gevarenklassen waarbij de algemene ondergrenzen het best in volumepercenten kunnen worden uitgedrukt.
▼B
1.1.3. Extrapolatieprincipes voor de indeling van mengsels wanneer er geen testgegevens over het mengsel als geheel beschikbaar zijn
Wanneer het mengsel zelf niet op gevaarlijke eigenschappen is getest, maar er wel voldoende gegevens over soortgelijke geteste mengsels en afzonderlijke gevaarlijke samenstellende stoffen beschikbaar zijn om de gevaren van het mengsel adequaat te typeren, worden deze gegevens gebruikt overeenkomstig de volgende extrapolatieregels, als bedoeld in artikel 9, lid 4, voor elke afzonderlijke gevarenklasse in de delen 3 en 4 van deze bijlage behoudens de eventuele specifieke bepalingen voor mengsels in elke gevarenklasse.
1.1.3.1. Verdunning
►M2 Indien een getest mengsel ◄ wordt verdund met een stof (verdunningsmiddel) die in een gelijkwaardige of lagere gevarencategorie is ingedeeld als de minst gevaarlijke oorspronkelijke samenstellende stof en die naar verwachting de gevarenindeling van andere samenstellende stoffen niet beïnvloedt, wordt een van de volgende werkwijzen gevolgd:
— het nieuwe mengsel wordt ingedeeld in een categorie die gelijkwaardig is aan die van het oorspronkelijke mengsel;
— de in elk punt van deel 3 en in deel 4 beschreven methode voor de indeling van mengsels wanneer gegevens over alle bestanddelen of over enkele bestanddelen van het mengsel beschikbaar zijn, wordt toegepast;
— in het geval van acute toxiciteit wordt de methode voor de indeling van mengsels op basis van de bestanddelen van het mengsel (somformule) toegepast.
▼M2
1.1.3.2. Productiepartijen
Er kan van uit worden gegaan dat de gevarencategorie van een geteste productiepartij van een mengsel in wezen gelijkwaardig is aan die van een andere, ongeteste productiepartij van hetzelfde handelsproduct die door of onder toezicht van dezelfde leverancier is vervaardigd, tenzij er redenen zijn om aan te nemen dat er zodanige significante afwijkingen zijn dat de gevarenindeling van de ongeteste partij is gewijzigd. In dat geval is een nieuwe beoordeling noodzakelijk.
1.1.3.3. Concentratie van zeer gevaarlijke mengsels
Bij de indeling van mengsels die onder de punten 3.1, 3.2, 3.3, 3.8, 3.9, 3.10 en 4.1 vallen, wordt, indien een getest mengsel in de hoogste gevarencategorie of -subcategorie is ingedeeld en de concentratie van de bestanddelen van het geteste mengsel die in die categorie of subcategorie zijn ingedeeld wordt verhoogd, het resulterende ongeteste mengsel in dezelfde categorie of -subcategorie ingedeeld, zonder dat aanvullende tests worden verricht.
▼M12
1.1.3.4. Interpolatie binnen een gevarencategorie
▼M2
```

### eu-clp-regulation-1272-2008 p-2f335a6fe22d0acd6b56ecd2 (context by lk-a25f170d-2c90-48a5-b773-9ca730bb2c0c, lk-a25f170e-2c90-48a5-b773-9ca730bb2c0d)

```text
Bij de indeling van mengsels die onder de punten 3.1, 3.2, 3.3, 3.8, 3.9, 3.10 en 4.1 vallen, wordt, in geval van drie mengsels (A, B en C) met identieke bestanddelen, waarvan de mengsels A en B getest zijn en tot dezelfde gevarencategorie behoren en het ongeteste mengsel C dezelfde gevaarlijke bestanddelen bevat als de mengsels A en B, in concentraties die tussen de concentraties van die gevaarlijke bestanddelen in de mengsels A en B liggen, mengsel C geacht tot dezelfde gevarencategorie te behoren als A en B.
▼B
1.1.3.5. In wezen gelijke mengsels
Gegeven:
a) twee mengsels die elk twee bestanddelen bevatten:
i) A + B
ii) C + B;
b) de concentratie van bestanddeel B is in wezen gelijk in beide mengsels;
c) de concentratie van bestanddeel A in mengsel i) is gelijk aan die van bestanddeel C in mengsel ii);
d) de gegevens over de gevaren van A en C zijn beschikbaar en in wezen gelijkwaardig, dat wil zeggen dat zij tot dezelfde gevarencategorie behoren en niet verwacht wordt dat zij de gevarenindeling van B beïnvloeden.
▼M2
Indien een van de mengsels i) of ii) al op basis van testgegevens is ingedeeld, wordt het andere mengsel in dezelfde gevarencategorie ingedeeld.
▼B
1.1.3.6. Herziening van de indeling indien de samenstelling van een mengsel is gewijzigd
Voor de toepassing van artikel 15, lid 2, onder a), worden de volgende afwijkingen van de oorspronkelijke concentratie vastgesteld:
Tabel 1.2
Extrapolatieprincipe voor wijzigingen van de samenstelling van een mengsel
Oorspronkelijk concentratiebereik van het bestanddeel | Toegestane afwijking van de oorspronkelijke concentratie van het bestanddeel
≤ 2,5 % | ± 30 %
2,5 < C ≤ 10 % | ± 20 %
```

### eu-clp-regulation-1272-2008 p-7fa81318c8693592641c1c14 (cited by lk-a25f170e-2c90-48a5-b773-9ca730bb2c0d)

```text
10 < C ≤ 25 % | ± 10 %
25 < C ≤ 100 % | ± 5 %
▼M19
1.1.3.7. Aerosolen
Bij de indeling van mengsels die onder de afdelingen 3.1, 3.2, 3.3, 3.4, 3.8 en 3.9 vallen, wordt een aerosolvorm van een mengsel in dezelfde gevarencategorie ingedeeld als het onderzochte, niet in aerosolvorm gebrachte mengsel, mits het toegevoegde drijfgas bij het sproeien geen invloed heeft op de gevaarlijke eigenschappen van het mengsel.
▼M2
1.2. Etikettering
1.2.1. Algemene voorschriften voor het aanbrengen van etiketten krachtens artikel 31
1.2.1.1. | De gevarenpictogrammen hebben de vorm van een vierkant op zijn punt.
1.2.1.2. | Voor de in bijlage V vermelde gevarenpictogrammen wordt een zwart symbool op een witte achtergrond gebruikt in een rood kader dat groot genoeg is om duidelijk zichtbaar te zijn.
1.2.1.3. | Elk gevarenpictogram beslaat ten minste een vijftiende deel van de minimumoppervlakte van het etiket die bestemd is voor de krachtens artikel 17 vereiste informatie. De oppervlakte van elk gevarenpictogram is niet minder dan 1 cm2.
1.2.1.4. | De afmetingen van het etiket en van elk pictogram zijn als volgt: Tabel 1.3 Minimumafmetingen van de etiketten en pictogrammen Inhoud van de verpakking | Afmetingen van het etiket (in mm) voor de krachtens artikel 17 vereiste informatie | Afmetingen van elk pictogram (in mm) Niet meer dan 3 l: | zo mogelijk ten minste 52 × 74 | niet kleiner dan 10 × 10 zo mogelijk ten minste 16 × 16 Meer dan 3 l, maar niet meer dan 50 l: | ten minste 74 × 105 | ten minste 23 × 23 Meer dan 50 l, maar niet meer dan 500 l: | ten minste 105 × 148 | ten minste 32 × 32 Meer dan 500 l: | ten minste 148 × 210 | ten minste 46 × 46
▼M37
1.2.1.6. | Uitvouwbare etiketten 1.2.1.6.1. De voorpagina van het uitvouwbare etiket bevat ten minste de volgende elementen: i) de naam, adres en telefoonnummer van de leveranciers; ii) nominale hoeveelheid van de stof of het mengsel in de aan het publiek aangeboden verpakking, tenzij die hoeveelheid elders op de verpakking wordt vermeld; ▼C16 iii) productidentificaties overeenkomstig artikel 18, lid 2, voor stoffen en artikel 18, lid 3, punt a), voor mengsels in alle talen van het etiket die in de binnenpagina’s worden gebruikt; ▼M37 iv) indien van toepassing, de gevarenpictogrammen; v) indien van toepassing, de signaalwoorden in alle talen van het etiket die in de binnenpagina’s worden gebruikt; vi) in voorkomend geval, de unieke formule-identificatie, tenzij deze overeenkomstig deel A, punt 5.3, van bijlage VIII bij deze verordening op de binnenverpakking is gedrukt of aangebracht; vii) een verwijzing naar de volledige veiligheidsinformatie in het uitvouwbare etiket in alle talen van het etiket, of een symbool om de gebruiker ervan in kennis te stellen dat het etiket kan worden geopend en om erop te wijzen dat er binnenpagina’s zijn met aanvullende informatie; viii) een afkorting van de taal (landcode of taalcode) voor alle talen die in de binnenpagina’s worden gebruikt. 1.2.1.6.2. De binnenbladzijden van het uitvouwbare etiket bevatten alle in artikel 17, lid 1, bepaalde etiketteringselementen, met uitzondering van het gevarenpictogram en de leveranciersidentificatie, in elk van de op de voorpagina vermelde talen en gegroepeerd per taal, met gebruikmaking van de afkorting van de taal (landcode of taalcode). 1.2.1.6.3. De achterpagina van het uitvouwbare etiket bevat alle etiketteringselementen die op de voorpagina worden vermeld, met uitzondering van de afkortingen voor de talen die in de binnenpagina’s worden gebruikt.
▼B
1.3. Afwijkingen van de etiketteringsvoorschriften in bijzondere gevallen
Overeenkomstig artikel 23 zijn de volgende afwijkingen van toepassing:
1.3.1. Transportabele gasflessen
Bij transportabele gasflessen met een watercapaciteit van 150 liter of minder mag:
a) gebruik worden gemaakt van de opmaak en de afmetingen die zijn voorgeschreven in de meest recente uitgave van de norm ISO 7225 „Gasflessen — Veiligheidsetiketten”. In dit geval mag het etiket de gangbare benaming of de industriële of handelsbenaming van de stof of het mengsel dragen, mits de namen van de gevaarlijke stoffen in een mengsel duidelijk en onuitwisbaar op de buitenkant van de gasfles worden vermeld; of
```

### eu-clp-regulation-1272-2008 p-868dfc31b3a11cf9e21e67c9 (context by lk-a25f170e-2c90-48a5-b773-9ca730bb2c0d, lk-a25f1710-2c90-48a5-b773-9ca730bb2c0f)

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

### eu-clp-regulation-1272-2008 p-6ae08652bf14fa74f23b7ef7 (cited by lk-a25f1710-2c90-48a5-b773-9ca730bb2c0f, lk-a25f1711-2c90-48a5-b773-9ca730bb2c10)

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

### eu-clp-regulation-1272-2008 p-3511dbd00ad5bf8f8be37f67 (cited by lk-a25f1710-2c90-48a5-b773-9ca730bb2c0f, lk-a25f1711-2c90-48a5-b773-9ca730bb2c10, lk-a25f1712-2c90-48a5-b773-9ca730bb2c11)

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

### eu-clp-regulation-1272-2008 p-af061e7486246415e5db77f0 (cited by lk-b36e2801-4b91-4a63-a6b2-7ca830bc2d00, lk-b36e2802-4b91-4a63-a6b2-7ca830bc2d01)

```text
„ontplofbare voorwerpen”: voorwerpen die een of meer ontplofbare stoffen of mengsels bevatten;
„pyrotechnische voorwerpen”: voorwerpen die een of meer pyrotechnische stoffen of mengsels bevatten;
„intentionele ontplofbare stoffen”: stoffen, mengsels en voorwerpen die vervaardigd zijn om een praktisch explosief of pyrotechnisch effect teweeg te brengen.
2.1.2. Indelingscriteria
2.1.2.1. Stoffen, mengsels en voorwerpen van deze klasse worden als instabiele ontplofbare stoffen ingedeeld op basis van de flowchart in figuur 2.1.2. ►M4 De testmethoden staan beschreven in deel I van de UN RTDG, Manual of Tests and Criteria. ◄
2.1.2.2. Stoffen, mengsels en voorwerpen van deze klasse die niet als instabiele ontplofbare stof zijn ingedeeld, worden aan de hand van het soort gevaar dat zij opleveren in een van de volgende subklassen ingedeeld:
a) Subklasse 1.1 stoffen, mengsels en voorwerpen met gevaar voor massa-explosie (een massa-explosie is een explosie die vrijwel onmiddellijk nagenoeg de volledige aanwezige hoeveelheid treft);
b) Subklasse 1.2 stoffen, mengsels en voorwerpen met gevaar voor scherfwerking, maar zonder gevaar voor massa-explosie;
c) Subklasse 1.3 stoffen, mengsels en voorwerpen met gevaar voor brand en hetzij een gering gevaar voor luchtdrukwerking, hetzij een gering gevaar voor scherfwerking, of beide, maar zonder gevaar voor massa-explosie:
i) waarvan de verbranding aanzienlijke warmtestraling oplevert; of
ii) die een voor een uitbranden, waarbij een geringe luchtdruk- of scherfwerking, of beide, optreden;
d) Subklasse 1.4 stoffen, mengsels en voorwerpen die geen groot gevaar opleveren:
— stoffen, mengsels en voorwerpen die slechts een gering gevaar opleveren bij ontsteking of inleiding. De gevolgen blijven in hoofdzaak beperkt tot de verpakking en er valt geen scherfwerking van enige omvang of reikwijdte te verwachten. Een van buitenaf inwerkende brand mag niet leiden tot een vrijwel onmiddellijke ontploffing van nagenoeg de gehele inhoud van de verpakking;
e) Subklasse 1.5 zeer weinig gevoelige stoffen of mengsels met gevaar voor massa-explosie:
— stoffen en mengsels met gevaar voor massa-explosie, maar die zo weinig gevoelig zijn dat er onder normale omstandigheden een zeer geringe kans bestaat op inleiding of op de overgang van verbranding naar detonatie;
▼M19
f) Subklasse 1.6 extreem weinig gevoelige voorwerpen zonder gevaar voor massa-explosie:
— voorwerpen die voornamelijk extreem weinig gevoelige stoffen of mengsels bevatten;
— en een verwaarloosbare kans op een onbedoelde inleiding of voortplanting vertonen.
▼B
```

### eu-clp-regulation-1272-2008 p-1cf8c8888f555171d5dd92e8 (context by lk-b36e2802-4b91-4a63-a6b2-7ca830bc2d01, lk-b36e2803-4b91-4a63-a6b2-7ca830bc2d02)

```text
2.1.2.3. Ontplofbare stoffen die niet als instabiele ontplofbare stof zijn ingedeeld, worden in een van de zes, in punt 2.1.2.2 van deze bijlage bedoelde subklassen ingedeeld op basis de testreeksen 2 tot en met 8 in deel I van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria aan de hand van de resultaten van de in tabel 2.1.1 vermelde tests:
Tabel 2.1.1
Criteria voor ontplofbare stoffen
Categorie | Criteria
Instabiele ontplofbare stoffen of ontplofbare stoffen van de subklassen 1.1 t/m 1.6 | Voor ontplofbare stoffen van de subklassen 1.1 tot en met 1.6 wordt de volgende basistestreeks uitgevoerd:
Ontplofbaarheid: VN-testreeks 2 (afdeling 12 van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria). Intentionele ontplofbare stoffen () worden niet aan VN-testreeks 2 onderworpen.
Gevoeligheid: VN-testreeks 3 (afdeling 13 van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria).
Thermische stabiliteit: VN-testreeks 3(c) (onderafdeling 13.6.1 van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria). Nadere tests zijn noodzakelijk voor de indeling in de juiste subklasse.
(1) Hieronder vallen stoffen, mengsels en voorwerpen die vervaardigd zijn om een praktisch explosief of pyrotechnisch effect teweeg te brengen.
2.1.2.4. Als ontplofbare stoffen onverpakt zijn of zijn herverpakt in een andere verpakking dan de oorspronkelijke verpakking of een soortgelijke verpakking, worden zij opnieuw getest.
▼M12
2.1.3. Voorlichting over de gevaren
Voor stoffen, mengsels en voorwerpen die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.1.2 vermelde etiketteringselementen gebruikt.
Tabel 2.1.2
Etiketteringselementen voor ontplofbare stoffen
Indeling | Instabiele ontplofbare stof | Subklasse 1.1 | Subklasse 1.2 | Subklasse 1.3 | Subklasse 1.4 | Subklasse 1.5 | Subklasse 1.6
GHS-pictogrammen | [image: image] | [image: image] | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Gevaar | Gevaar | Gevaar | Waarschuwing | Gevaar | Geen signaalwoord
Gevarenaanduiding | H200: Instabiele ontplofbare stof | H201: Ontplofbare stof; gevaar voor massaexplosie | H202: Ontplofbare stof; ernstig gevaar voor scherfwerking | H203: Ontplofbare stof; gevaar voor brand, luchtdrukwerking of scherfwerking | H204: Gevaar voor brand of scherfwerking | H205: Gevaar voor massaexplosie bij brand | Geen gevarenaanduiding
Veiligheidsaanbevelingen i.v.m. preventie | P201 P250 P280 | P210 P230 P234 P240 P250 P280 | P210 P230 P234 P240 P250 P280 | P210 P230 P234 P240 P250 P280 | P210 P234 P240 P250 P280 | P210 P230 P234 P240 P250 P280 | Geen veiligheidsaanbevelingen
```

### eu-clp-regulation-1272-2008 p-8bc4cbeed7cc705d50e9d44d (cited by lk-b36e2803-4b91-4a63-a6b2-7ca830bc2d02)

```text
Veiligheidsaanbevelingen i.v.m. reactie | P370 + P372 + P380 + P373 | P370 + P372 + P380 + P373 | P370 + P372 + P380 + P373 | P370 + P372 + P380 + P373 | P370 + P372 + P380 + P373 P370 + P380 + P375 | P370 + P372 + P380 + P373 | Geen veiligheidsaanbevelingen
Veiligheidsaanbevelingen i.v.m. opslag | P401 | P401 | P401 | P401 | P401 | P401 | Geen veiligheidsaanbevelingen
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501 | P501 | P501 | P501 | P501 | Geen veiligheidsaanbevelingen
NOOT 1: Onverpakte ontplofbare stoffen of ontplofbare stoffen die zijn herverpakt in een andere verpakking dan de oorspronkelijke verpakking of een soortgelijke verpakking, worden voorzien van alle onderstaande etiketteringselementen:
a) het pictogram: ontploffende bom;
b) het signaalwoord „Gevaar”, en
c) de gevarenaanduiding: „Ontplofbare stof; gevaar voor massaexplosie”
tenzij aangetoond is dat het gevaar met een van de gevarencategorieën in tabel 2.1.2 overeenkomt, in welk geval de daarmee overeenkomende symbolen, signaalwoorden en/of gevarenaanduidingen worden toegekend.
NOOT 2: Stoffen en mengsels met een positief resultaat in testreeks 2 in deel I, afdeling 12, van de UN RDTG, Manual of Tests and Criteria die zijn vrijgesteld van indeling als ontplofbare stoffen (op basis van een negatief resultaat in testreeks 6 in deel I, afdeling 16, van de UN RDTG, Manual of Tests and Criteria) hebben nog steeds explosieve eigenschappen. De gebruiker wordt in kennis gesteld van deze intrinsieke explosieve eigenschappen omdat hier rekening mee moet worden gehouden bij de behandeling — met name wanneer de stof of het mengsel uit de verpakking wordt genomen of wordt herverpakt — en bij de opslag. Daarom worden de explosieve eigenschappen van de stof of het mengsel bekendgemaakt in rubriek 2 (identificatie van de gevaren) en rubriek 9 (fysische en chemische eigenschappen) van het veiligheidsinformatieblad en andere rubrieken van het veiligheidsinformatieblad, indien van toepassing.
▼B
2.1.4. Aanvullende overwegingen bij de indeling
2.1.4.1. De indeling van stoffen, mengsels en voorwerpen in gevarenklassen voor ontplofbare stoffen en de verdere indeling in subklassen is een zeer complexe procedure, die uit drie stappen bestaat. Er moet verwezen worden naar deel I van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria.
Als eerste stap wordt nagegaan of de stof of het mengsel ontplofbaar is (testreeks 1). De tweede stap is de acceptatieprocedure (testreeksen 2 tot en met 4) en de derde stap is de indeling in een gevarensubklasse (testreeksen 5 tot en met 7). De vraag of een kandidaat voor „ammoniumnitraatemulsie, -suspensie of -gel, tussenproduct voor brisante ontplofbare stoffen (ANE)” voldoende weinig gevoelig is om te worden opgenomen als oxiderende vloeistof (punt 2.13) of oxiderende vaste stof (punt 2.14), wordt beantwoord met behulp van de tests van testreeks 8.
▼M19
Bepaalde ontplofbare stoffen en mengsels worden bevochtigd met water of alcohol, verdund met andere stoffen, of opgelost of in suspensie gebracht in water of andere vloeistoffen om hun explosieve eigenschappen te onderdrukken. Deze komen in aanmerking voor indeling als ongevoelig gemaakte ontplofbare stoffen (zie afdeling 2.17).
▼B
Bepaalde fysische gevaren (als gevolg van explosieve eigenschappen) worden gewijzigd door verdunning, zoals het geval is bij ongevoelig gemaakte ontplofbare stoffen, door opname in een mengsel of voorwerp, door verpakking of door andere factoren.
De indelingsprocedure volgt het onderstaande stroomschema (zie figuren 2.1.1 tot en met 2.1.4).
Figuur 2.1.1
Algemeen schema van de indelingsprocedure voor een stof, mengsel of voorwerp in de klasse ontplofbare stoffen (vervoersklasse 1)
```

### eu-clp-regulation-1272-2008 p-7663e93341dea18cc8783ce3 (context by lk-b36e2803-4b91-4a63-a6b2-7ca830bc2d02)

```text
[image: image]
Tekst van het beeld
STOF, MENGSEL OF VOORWERP
VOOR INDELING
ACCEPTATIEPROCEDURE
INDELEN als INSTABIELE
ONTPLOFBARE STOF
VERWERPEN
Geen ontplofbare stof
INDELEN ALS ONTPLOFBARE STOF
INDELING IN SUBKLASSE GEVAARLIJKE STOFFEN
INDELING IN COMPATIBILITEITSGROEP
SUBKLASSE 1.1, 1.2, 1.3, 1.4, 1.5 OF 1.6
COMPATIBILITEITSGROEP A, B, C, D, E, F, G, H, J, K, L, N of S *
INDELINGSCODE *
* zie UN Recommendations on the Transport of Dangerous Goods, Model Regulations, 15de, herziene uitgave, punt 2.1.2.
►(1) M2
►(2) M4
Figuur 2.1.2
Procedure voor de voorlopige acceptatie van een stof, mengsel of voorwerp in de klasse ontplofbare stoffen (vervoersklasse 1)
```

### eu-clp-regulation-1272-2008 p-0d9366f44f698b61cbbf8843 (context by lk-b36e2804-4b91-4a63-a6b2-7ca830bc2d03)

```text
De zuurstofbalans wordt berekend voor de chemische reactie:
CxHyOz + [x + (y/4) - (z/2)] O2 → x CO2 + (y/2) H2O
Gebruikte formule:
zuurstofbalans = -1 600 [2x + (y/2) - z]/molecuulgewicht;
▼M19
c) voor één organische stof of een homogeen mengsel van organische stoffen, die chemische groepen bevat die met explosieve eigenschappen worden geassocieerd:
— de exotherme ontledingsenergie lager is dan 500 J/g, of
— de exotherme ontleding bij 500 °C of meer begint,
zoals aangegeven in tabel 2.1.3.
▼M19
Tabel 2.1.3
Besluit om de acceptatieprocedure te gebruiken voor de gevarenklasse „Ontplofbare stoffen” voor een organische stof of een homogeen mengsel van organische stoffen
Ontledingsenergie (J/g) | Begintemperatuur van de ontleding (°C) | Acceptatieprocedure toepassen? (Ja/Neen)
< 500 | < 500 | Neen
< 500 | ≥ 500 | Neen
≥ 500 | < 500 | Ja
≥ 500 | ≥ 500 | Neen
De exotherme ontledingsenergie kan worden geschat met een geschikte calorimetrische techniek (zie onderafdeling 20.3.3.3 van de UN Recommendations on the Transport of Dangerous Goods, Manual of Tests and Criteria).
▼B
d) bij mengsels van anorganische oxiderende stoffen met een of meer organische materialen, de concentratie van de anorganische oxiderende stof:
```

### eu-clp-regulation-1272-2008 p-1a032ab79d82a6c1291dbfad (cited by lk-b36e2804-4b91-4a63-a6b2-7ca830bc2d03, lk-b36e2805-4b91-4a63-a6b2-7ca830bc2d04)

```text
— minder bedraagt dan 15 gewichtspercent, indien de oxiderende stof in categorie 1 of 2 is ingedeeld;
— minder bedraagt dan 30 gewichtspercent, indien de oxiderende stof in categorie 3 is ingedeeld.
2.1.4.4. Bij mengsels die bekende ontplofbare stoffen bevatten, wordt de acceptatieprocedure toegepast.
▼M19
2.2. Ontvlambare gassen
2.2.1. Definities
2.2.1.1.
Onder „ontvlambare gassen” worden verstaan gassen of gasmengsels die een ontvlambaarheidsinterval met lucht hebben bij 20 °C en een standaarddruk van 101,3 kPa.
2.2.1.2.
Onder „pyrofore gassen” wordt verstaan ontvlambare gassen die in lucht bij een temperatuur van 54 °C of minder spontaan kunnen ontsteken.
2.2.1.3.
Onder „chemisch instabiele gassen” wordt verstaan ontvlambare gassen die zelfs zonder lucht of zuurstof explosief kunnen reageren.
▼M4
2.2.2. Indelingscriteria
▼M19
2.2.2.1. Een ontvlambare gas wordt in overeenstemming met tabel 2.2.1 ingedeeld in categorie 1A, 1B of 2. Ontvlambare gassen die pyrofoor en/of chemisch instabiel zijn, worden altijd ingedeeld in categorie 1A.
Tabel 2.2.1
Criteria voor indeling van ontvlambare gassen
Categorie | Criteria
1A | Ontvlambare gassen | Gassen die bij 20 °C en een standaarddruk van 101,3 kPa: a) ontvlambaar zijn wanneer zij 13 volumepercent of minder uitmaken van een mengsel met lucht, of b) een ontvlambaarheidsinterval met lucht van ten minste 12 procentpunt hebben, ongeacht de ondergrens van het ontvlambaarheidsinterval tenzij zij aantoonbaar voldoen aan de criteria van categorie 1B
```

### eu-clp-regulation-1272-2008 p-de78adbbe8eade8c11b8dcde (cited by lk-b36e2804-4b91-4a63-a6b2-7ca830bc2d03, lk-b36e2805-4b91-4a63-a6b2-7ca830bc2d04, lk-b36e2806-4b91-4a63-a6b2-7ca830bc2d05)

```text
Pyrofore gassen | Ontvlambare gassen die in lucht bij een temperatuur van 54 °C of minder spontaan kunnen ontsteken
Chemisch instabiele gassen | A | Ontvlambare gassen die bij 20 °C en een standaarddruk van 101,3 kPa chemisch instabiel zijn
B | Ontvlambare gassen die bij een temperatuur van meer dan 20 °C en/of een druk van meer dan 101,3 kPa chemisch instabiel zijn
1B | Ontvlambare gassen | Gassen die voldoen aan de ontvlambaarheidscriteria van categorie 1A maar die pyrofoor noch chemisch instabiel zijn, en waarvan ten minste a) de ondergrens van de ontvlambaarheid meer is dan 6 volumeprocent in lucht, of b) de fundamentele brandsnelheid minder dan 10 cm/s is
2 | Ontvlambare gassen | Gassen, met uitzondering van gassen van categorie 1A of 1B, die bij 20 °C en een standaarddruk van 101,3 kPa een ontvlambaarheidsinterval hebben wanneer zij gemengd zijn met lucht
Noot 1: Aerosolen worden niet als ontvlambare gassen ingedeeld. Zie afdeling 2.3.
Noot 2: Bij gebrek aan gegevens op grond waarvan zij in categorie 1B ingedeeld zouden kunnen worden, worden ontvlambare gassen die voldoen aan de criteria voor indeling in categorie 1A automatisch in categorie 1A ingedeeld.
Noot 3: Spontane ontsteking van pyrofore gassen is niet altijd onmiddellijk; er kan een zekere vertraging plaatsvinden.
Noot 4: Bij gebrek aan gegevens waarmee vastgesteld zou kunnen worden of een gas pyrofoor is, worden ontvlambare gassen als pyrofoor ingedeeld als zij meer dan 1 volumeprocent aan pyrofore componenten bevatten.
▼M4
2.2.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.2.3 vermelde etiketteringselementen gebruikt.
▼M19
Tabel 2.2.2
Etiketteringselementen voor ontvlambare gassen
| Categorie 1A | Gassen die zijn ingedeeld in categorie 1A omdat zij voldoen aan de A/B-criteria voor pyrofore of instabiele gassen | Categorie 1B | Categorie 2
| Pyrofore gassen | Chemisch instabiele gassen
Categorie A | Categorie B
GHS-pictogram | [image: image] | [image: image] | [image: image] | [image: image] | [image: image] | Geen pictogram
Signaalwoord | Gevaar | Gevaar | Gevaar | Gevaar | Gevaar | Waarschuwing
```

### eu-clp-regulation-1272-2008 p-b9f32303ba317c6b5d178d25 (cited by lk-b36e2805-4b91-4a63-a6b2-7ca830bc2d04, lk-b36e2806-4b91-4a63-a6b2-7ca830bc2d05)

```text
Gevarenaanduiding | H220: Zeer licht ontvlambaar gas | H220: Zeer licht ontvlambaar gas. H232: Kan spontaan ontbranden bij blootstelling aan lucht | H220: Zeer licht ontvlambaar gas. H230: Kan explosief reageren zelfs in afwezigheid van lucht | H220: Zeer licht ontvlambaar gas. H231: Kan explosief reageren zelfs in afwezigheid van lucht bij verhoogde druk en/of temperatuur | H221: Ontvlambare gassen | H221: Ontvlambare gassen
Veiligheidsaanbevelingen i.v.m. preventie | P210 | P210 P222 P280 | P202 P210 | P202 P210 | P210 | P210
Veiligheidsaanbevelingen i.v.m. reactie | P377 P381 | P377 P381 | P377 P381 | P377 P381 | P377 P381 | P377 P381
Veiligheidsaanbeveling i.v.m. opslag | P403 | P403 | P403 | P403 | P403 | P403
Veiligheidsaanbeveling i.v.m. verwijdering
▼M19
Als een ontvlambaar gas of gasmengsel als pyrofoor en/of chemisch instabiel is ingedeeld, dan moet(en) de relevante indeling(en) op de veiligheidsinformatiebladen worden vermeld, zoals bepaald in bijlage II bij Verordening (EG) nr. 1907/2006, en moeten de relevante gevarenvoorlichtingselementen op het etiket worden vermeld.
▼M19
De indelingsprocedure volgt het onderstaande stroomschema (zie figuur 2.2.1).
Figuur 2.2.1
Ontvlambare gassen
[image: image]
Tekst van het beeld
Heeft de stof/het mengsel een ontvlambaarheidsinterval met lucht bij 20 °Cen een standaarddruk van 101,3 kPa?
Categorie 1A
Chemisch instabiele gas A
Categorie 1A
Pyrofoor gas
Categorie 1A
Pyrofoor gas enchemisch instabiel gas B
```

### eu-clp-regulation-1272-2008 p-85ec190a4ed9eb6bfb672011 (context by lk-b36e2806-4b91-4a63-a6b2-7ca830bc2d05)

```text
Gevaar
Gevaar
Gevaar
Gevaar
Categorie 1A
Pyrofoor gas enchemisch instabiel gas A
Is de stof/het mengsel bij 20 °C en een standaarddruk van 101,3 kPachemisch instabiel?
Is de stof/het mengsel bij een temperatuur: meer dan 20 °C en/of een druk van meer dan 101,3 kPa chemisch instabiel?
Is de stof/het mengsel bij 20 °C en een standaarddruk van101,3 kPachemisch instabiel?
Vindt er bij 54 °C of lager spontane ontbranding plaats in lucht? (1)
Niet ingedeeldals ontvlambaar gas
Ja
Nee
Nee
Nee
Ja
Ja
Nee
Nee
Ja
```

### eu-clp-regulation-1272-2008 p-325b2021f8614df776c9d2d8 (context by lk-b36e2807-4b91-4a63-a6b2-7ca830bc2d06)

```text
Ja
De stof/het mengsel is een gas
(1) Bij gebrek aan gegevens waarmee vastgesteld zou kunnen worden of een gas pyrofoor is, worden ontvlambare gassen als pyrofoor ingedeeld als zij meer dan 1 volumeprocent aan pyrofore componenten bevatten.
[image: image]
Tekst van het beeld
Categorie 2
Geen pictogram
Waarschuwing
Heeft de stof of het mengsel een ondergrens van de ontvlambaarheid &gt; 6 volumepercent in lucht en/of een fundamentele brandsnelheid &lt; 10 cm/s?
Is de stof of het mengsel bij 20 °C en een standaarddruk van 101,3 kPa
(a) ontvlambaar wanneer het 13 volumepercent ofminder uitmaakt van een mengsel met lucht? of
(b) heeft de stof of het mengsel een ontvlambaarheidsinterval met lucht van ten minste 12 procentpunt, ongeacht de ondergrens van het ontvlambaarkeidsinterval?
Is de stof/het mengsel bij een temperatuur van meer dan 20 °C en/of een druk van meer dan 101,3 kPa chemisch instabiel?
Niet of onbekend
Ja
Ja
Ja
Nee
Nee
Categorie 1B
```

### eu-clp-regulation-1272-2008 p-cc4160d7eda824e8e866f0e6 (cited by lk-b36e2807-4b91-4a63-a6b2-7ca830bc2d06, lk-b36e2808-4b91-4a63-a6b2-7ca830bc2d07)

```text
Categorie 1A
Gevaar
Gevaar
Gevaar
Categorie 1A
Chemisch instabiel gas B
▼M19 —————
▼M4
2.2.4. Aanvullende overwegingen bij de indeling
▼M19
2.2.4.1. De ontvlambaarheid wordt bepaald met tests of, bij mengsels waarover voldoende gegevens beschikbaar zijn, met berekeningen volgens de ISO-methoden (zie ISO 10156, zoals gewijzigd, „Gases and gas mixtures — Determination of fire potential and oxidising ability for the selection of cilinder valve outlet” en, als de fundamentele brandsnelheid bij categorie 1B wordt gebruikt, ISO 817 zoals gewijzigd „Refrigerants-Designation and safety classification, Annex C:- Method of test for burning velocity measurement of flammable gases”). In plaats van de testapparatuur volgens ISO 10156, zoals gewijzigd, mag de testapparatuur voor de buismethode volgens punt 4.2 van EN 1839, zoals gewijzigd (Determination of explosion limits of gases and vapours), worden gebruikt.
▼M19
2.2.4.2. Pyroforiciteit wordt bepaald bij 54 °C ofwel volgens IEC 60079-20-1 ed 1.0 (2010-01) „Explosive atmospheres — Part 20-1: Material characteristics for gas and vapour classification — Test methods and data” dan wel volgens DIN 51794 „Determining the ignition temperature of petroleum products”.
2.2.4.3. De indelingsprocedure voor pyrofore gassen hoeft niet te worden toegepast wanneer de ervaring met de vervaardiging of verwerking uitwijst dat een stof of mengsel bij blootstelling aan lucht bij een temperatuur van 54 °C of minder niet spontaan ontbrandt. Ontvlambare gasmengsels die niet op pyroforiciteit zijn getest en die meer dan één procent aan pyrofore componenten bevatten, worden ingedeeld als pyrofore gassen. De beslissing om ontvlambare gasmengsels met minder dan één procent pyrofore componenten al dan niet in te delen, wordt gebaseerd op een deskundig oordeel van de eigenschappen en fysische gevaren van pyrofore gassen en mengsels daarvan. In zulke gevallen hoeft testen alleen te worden overwogen als het deskundig oordeel aangeeft dat het indelingsproces ondersteund moeten worden met aanvullende gegevens.
▼M4
►M19 2.2.4.4. ◄ Chemische instabiliteit moet overeenkomstig de methode in deel III van de UN RTDG, Manual of Tests and Criteria worden bepaald. Indien uit de berekeningen overeenkomstig ISO 10156, zoals gewijzigd, blijkt dat een gasmengsel niet ontvlambaar is, hoeven geen tests ter bepaling van chemische instabiliteit voor indelingsdoeleinden te worden uitgevoerd.
2.3. Aerosolen
2.3.1. Definities
Onder „aerosolen”, d.w.z. spuitbussen, wordt verstaan niet-navulbare houders van metaal, glas of kunststof die een samengeperst, vloeibaar gemaakt of onder druk opgelost gas bevatten, al dan niet met een vloeistof, pasta of poeder, en voorzien zijn van een afgiftesysteem waarmee de inhoud als vaste of vloeibare deeltjes in suspensie in een gas dan wel als schuim, pasta, poeder, vloeistof of gas kan worden vrijgegeven.
2.3.2. Indelingscriteria
```

### eu-clp-regulation-1272-2008 p-312eef302c7457957e00a00d (cited by lk-b36e2807-4b91-4a63-a6b2-7ca830bc2d06, lk-b36e2808-4b91-4a63-a6b2-7ca830bc2d07)

```text
▼M12
2.3.2.1. Aerosolen worden ingedeeld in een van de drie categorieën van deze gevarenklasse, op basis van hun ontvlambare eigenschappen en verbrandingswarmte. Zij komen in aanmerking voor indeling in categorie 1 of categorie 2 indien zij ten minste 1 gewichtspercent aan bestanddelen bevatten die overeenkomstig de criteria in dit deel als ontvlambaar zijn ingedeeld, dat wil zeggen:
— ontvlambare gassen (zie punt 2.2);
— vloeistoffen waarvan het vlampunt niet hoger is dan 93 °C, waaronder ontvlambare vloeistoffen overeenkomstig punt 2.6;
— ontvlambare vaste stoffen (zie punt 2.7),
of indien hun verbrandingswarmte ten minste 20 kJ/g is.
NOOT 1: Onder ontvlambare bestanddelen worden niet verstaan pyrofore, voor zelfverhitting vatbare of met water reagerende stoffen en mengsels, omdat dergelijke bestanddelen nooit in aerosolen worden gebruikt.
NOOT 2: Aerosolen vallen niet tevens onder punt 2.2 (ontvlambare gassen), 2.5 (gassen onder druk), 2.6 (ontvlambare vloeistoffen) en 2.7 (ontvlambare vaste stoffen). Afhankelijk van hun inhoud kunnen aerosolen echter binnen het toepassingsgebied van andere gevarenklassen en hun etiketteringselementen vallen.
▼M4
2.3.2.2. Aerosolen moeten op basis van de bestanddelen, de chemische verbrandingswarmte, en in voorkomend geval de resultaten van de schuimtest (voor schuimaerosolen) of de ontbrandingsafstandtest en de ontbrandingstest in gesloten ruimte (voor sprayaerosolen) overeenkomstig de figuren 2.3.1 a) tot en met c) van deze bijlage en de punten 31.4, 31.5 en 31.6 van deel III van de UN RTDG, Manual of Tests and Criteria in een van de drie categorieën van deze klasse worden ingedeeld. Aerosolen die niet voldoen aan de criteria voor indeling in categorie 1 of 2 worden ingedeeld in categorie 3.
Noot:
Aerosolen die meer dan 1 % ontvlambare bestanddelen bevatten of een verbrandingswarmte van ten minste 20 kJ/g hebben en niet zijn onderworpen aan de indelingsprocedures voor ontvlambaarheid van dit punt worden als aerosolen van categorie 1 ingedeeld.
▼M12
Figuur 2.3.1 a)
Voor aerosolen
[image: image]
Tekst van het beeld
AEROSOL
Bevat de aerosol ≤ 1 gewichtspercent ontvlambare bestanddelen en heeft hij een verbrandingswarmte van < 20 kJ/g?
JA
```

### eu-clp-regulation-1272-2008 p-081e777698fc0280de3776b5 (context by lk-b36e2808-4b91-4a63-a6b2-7ca830bc2d07)

```text
Categorie 3
Geen pictogram
Waarschuwing
NEEN
Bevat de aerosol ≥ 85 gewichtspercent ontvlambare bestanddelen en heeft hij een verbrandingswarmte van ≥ 30 kJ/g?
JA
Categorie 1
Gevaar
NEEN
Voor sprayaerosolen, zie stroomschema 2.3.1 b)
Voor schuimaerosolen, zie stroomschema 2.3.1 c)
▼C4
Figuur 2.3.1 b)
Sprayaerosolen
[image: image]
Tekst van het beeld
SPRAYAEROSOL
Waarschuwing
Waarschuwing
Waarschuwing
```

### eu-clp-regulation-1272-2008 p-d3c049bfe91695d189316ffb (context by lk-b36e2809-4b91-4a63-a6b2-7ca830bc2d08)

```text
NEEN
In de ontbrandingsafstandtest, vindt de ontbranding plaats bij een afstand van ≥ 75 cm?
▼M4
Figuur 2.3.1 c)
Schuimaerosolen
[image: image]
Tekst van het beeld
SCHUIMAEROSOL
In de schuimtest, is:
a) de vlamhoogte ≥ 20 cm en de vlamduur ≥ 2 s; of
b) de vlamhoogte ≥ 4 cm en de vlamduur ≥ 7s?
JA
Categorie 1
Gevaar
NEEN
In de schuimtest, is de vlamhoogte ≥ 4 cm en de vlamduur ≥ 2 s?
JA
Categorie 2
Waarschuwing
NEEN
```

### eu-clp-regulation-1272-2008 p-9450bee8bf190384c3f5d481 (cited by lk-b36e2809-4b91-4a63-a6b2-7ca830bc2d08)

```text
Categorie 3
Geen pictogram
Waarschuwing
2.3.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.3.1 vermelde etiketteringselementen gebruikt.
Tabel 2.3.1.
▼M12
Etiketteringselementen voor aerosolen
▼M4
Indeling | Categorie 1 | Categorie 2 | Categorie 3
GHS-pictogrammen | [image: image] | [image: image] | Geen pictogram
Signaalwoord | Gevaar | Waarschuwing | Waarschuwing
Gevarenaanduiding | H222: Zeer licht ontvlambare aerosol H229: Houder onder druk: kan openbarsten bij verhitting | H223: Ontvlambare aerosol H229: Houder onder druk: kan openbarsten bij verhitting | H229: Houder onder druk: kan openbarsten bij verhitting
Veiligheidsaanbevelingen i.v.m. preventie | P210 P211 P251 | P210 P211 P251 | P210 P251
Veiligheidsaanbevelingen i.v.m. reactie
Veiligheidsaanbevelingen i.v.m. opslag | P410 + P412 | P410 + P412 | P410 + P412
Veiligheidsaanbevelingen i.v.m. verwijdering
2.3.4. Aanvullende overwegingen bij de indeling
2.3.4.1. De chemische verbrandingswarmte (ΔΗc), uitgedrukt in kilojoule per gram (kJ/g), is het product van de theoretische verbrandingswarmte (ΔΗcomb) en een verbrandingsrendement, gewoonlijk minder dan 1,0 (een gebruikelijk verbrandingsrendement is 0,95 of 95 %).
Voor samengestelde aerosolen is de chemische verbrandingswarmte de som van de gewogen verbrandingswarmten van de afzonderlijke bestanddelen:
```

### eu-clp-regulation-1272-2008 p-50585914684edf717e5f8f33 (context by lk-b36e2809-4b91-4a63-a6b2-7ca830bc2d08)

```text
[image: image]
waarbij:
ΔΗc | = | chemische verbrandingswarmte (kJ/g);
wi % | = | de massafractie van bestanddeel i in het product;
ΔΗc(i) | = | de specifieke verbrandingswarmte (kJ/g) van bestanddeel i in het product.
De chemische verbrandingswarmte kan aan de literatuur worden ontleend, worden berekend of proefondervindelijk worden bepaald (zie ASTM D 240, zoals gewijzigd, Standard Test Methods for Heat of Combustion of Liquid Hydrocarbon Fuels by Bomb Calorimeter, EN/ISO 13943, zoals gewijzigd, 86.1 t/m 86.3, Fire safety, Vocabulary, en NFPA 30B, zoals gewijzigd, Code for the Manufacture and Storage of Aerosol Products).
▼B
2.4. Oxiderende gassen
2.4.1. Definities
Onder „oxiderende gassen” worden verstaan gassen of gasmengsels die, gewoonlijk door het afstaan van zuurstof, de verbranding van ander materiaal in grotere mate veroorzaken of bevorderen dan lucht.
2.4.2. Indelingscriteria
2.4.2.1. Een oxiderend gas wordt overeenkomstig tabel 2.4.1 in de enige categorie van deze klasse ingedeeld.
Tabel 2.4.1.
Criteria voor oxiderende gassen
Categorie | Criteria
1 | Een gas dat, gewoonlijk door het afstaan van zuurstof, de verbranding van ander materiaal in grotere mate veroorzaakt of bevordert dan lucht.
▼M4
Noot:
Onder „gassen die de verbranding van ander materiaal in grotere mate veroorzaken of bevorderen dan lucht” wordt verstaan zuivere gassen of gasmengsels met een oxiderende kracht groter dan 23,5 %, vastgesteld volgens de methode gespecificeerd in ISO 10156, zoals gewijzigd.
▼B
```

### eu-clp-regulation-1272-2008 p-a9983d5263aff9b0bc975253 (context by lk-b36e280a-4b91-4a63-a6b2-7ca830bc2d09)

```text
2.5.1.2. De kritische temperatuur is de temperatuur waarboven een zuiver gas, ongeacht de mate van compressie, niet vloeibaar kan worden gemaakt.
▼M4
2.5.2. Indelingscriteria
2.5.2.1. Gassen onder druk worden overeenkomstig tabel 2.5.1 in één van vier groepen ingedeeld, op basis van hun fysische toestand in de verpakking.
Tabel 2.5.1.
Criteria voor gassen onder druk
Groep | Criteria
Samengeperst gas | Een gas dat, wanneer het onder druk is verpakt, volledig gasvormig is bij – 50 °C, waaronder alle gassen met een kritische temperatuur van ten hoogste – 50 °C.
Vloeibaar gemaakt gas | Een gas dat, wanneer het onder druk is verpakt, gedeeltelijk vloeibaar is bij temperaturen hoger dan – 50 °C. Er wordt onderscheid gemaakt tussen: i) bij hoge druk vloeibare gassen: gassen met een kritische temperatuur tussen – 50 °C en + 65 °C, en ii) bij lage druk vloeibare gassen: gassen met een kritische temperatuur van meer dan + 65 °C.
Sterk gekoeld vloeibaar gas | Een gas dat, wanneer het verpakt is, door de lage temperatuur gedeeltelijk vloeibaar is.
Opgelost gas | Een gas dat, wanneer het onder druk verpakt is, opgelost is in een oplosmiddel in de vloeistoffase.
Noot: Aerosolen worden niet als gassen onder druk ingedeeld. zie punt 2.3.
▼B
2.5.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.5.2 vermelde etiketteringselementen gebruikt.
▼M12
Tabel 2.5.2.
Etiketteringselementen voor gassen onder druk
Indeling | Samengeperst gas | Vloeibaar gemaakt gas | Sterk gekoeld vloeibaar gas | Opgelost gas
GHS-pictogrammen | [image: image] | [image: image] | [image: image] | [image: image]
```

### eu-clp-regulation-1272-2008 p-ebdce219fbc1a91526b9598b (cited by lk-b36e280a-4b91-4a63-a6b2-7ca830bc2d09)

```text
Signaalwoord | Waarschuwing | Waarschuwing | Waarschuwing | Waarschuwing
Gevarenaanduiding | H280: Bevat gas onder druk; kan ontploffen bij verwarming | H280: Bevat gas onder druk; kan ontploffen bij verwarming | H281: Bevat sterk gekoeld gas; kan cryogene brandwonden of letsel veroorzaken | H280: Bevat gas onder druk; kan ontploffen bij verwarming
Veiligheidsaanbevelingen i.v.m. preventie | | | P282
Veiligheidsaanbevelingen i.v.m. reactie | | | P336 + P315
Veiligheidsaanbevelingen i.v.m. opslag | P410 + P403 | P410 + P403 | P403 | P410 + P403
Veiligheidsaanbevelingen i.v.m. verwijdering
▼M2
Noot
Pictogram GHS04 is niet vereist voor gassen onder druk die voorzien zijn van pictogram GHS02 of pictogram GHS06.
▼B
2.5.4. Aanvullende overwegingen bij de indeling
Voor deze groep gassen moet de volgende informatie bekend zijn:
— de dampspanning bij 50 oC;
— de fysische toestand bij 20 oC en standaardomgevingsdruk;
— de kritische temperatuur.
▼M4
De gegevens kunnen aan de literatuur worden ontleend, worden berekend of proefondervindelijk worden bepaald. De meeste zuivere gassen zijn al ingedeeld in de UN RTDG, Model Regulations.
▼B
2.6. Ontvlambare vloeistoffen
2.6.1. Definitie
```

### eu-clp-regulation-1272-2008 p-ff643367107611df29560997 (context by lk-b36e280a-4b91-4a63-a6b2-7ca830bc2d09, lk-b36e280b-4b91-4a63-a6b2-7ca830bc2d0a)

```text
Onder „ontvlambare vloeistoffen” worden verstaan vloeistoffen waarvan het vlampunt niet hoger is dan 60 oC.
2.6.2. Indelingscriteria
2.6.2.1. Een ontvlambare vloeistof wordt overeenkomstig tabel 2.6.1 in een van de drie categorieën van deze klasse ingedeeld.
Tabel 2.6.1.
Criteria voor ontvlambare vloeistoffen
Categorie | Criteria
1 | Vlampunt < 23 oC en beginkookpunt ≤ 35 oC
2 | Vlampunt < 23 oC en beginkookpunt > 35 oC
3 | Vlampunt ≥ 23 oC en ≤ 60 oC ()
(1) Voor de toepassing van deze verordening kunnen gasolie, diesel en lichte stookolie met een vlampuntbereik tussen ≥ 55 oC en ≤ 75 oC tot categorie 3 worden gerekend.
▼M2
Noot
Aerosolen worden niet als ontvlambare vloeistoffen ingedeeld; zie punt 2.3.
▼B
2.6.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.6.2 vermelde etiketteringselementen gebruikt.
Tabel 2.6.2.
Etiketteringselementen voor ontvlambare vloeistoffen
Indeling | categorie 1 | categorie 2 | categorie 3
GHS-pictogrammen | [image: image] | [image: image] | [image: image]
```

### eu-clp-regulation-1272-2008 p-129f4bb15bc0e6fb0abfdb24 (cited by lk-b36e280b-4b91-4a63-a6b2-7ca830bc2d0a)

```text
Signaalwoord: | Gevaar | Gevaar | Waarschuwing
Gevarenaanduiding | H224: Zeer licht ontvlambare vloeistof en damp | H225: Licht ontvlambare vloeistof en damp | H226: Ontvlambare vloeistof en damp
Voorzorgsmaatregelen i.v.m. reactie | P210 P233 P240 P241 P242 P243 P280 | P210 P233 P240 P241 P242 P243 P280 | P210 P233 P240 P241 P242 P243 P280
Voorzorgsmaatregelen i.v.m. reactie | P303 + P361 + P353 P370 + P378 | P303 + P361 + P353 P370 + P378 | P303 + P361 + P353 P370 + P378
Voorzorgsmaatregelen i.v.m. opslag | P403 + P235 | P403 + P235 | P403 + P235
Voorzorgsmaatregelen i.v.m. reactie | P501 | P501 | P501
2.6.4. Aanvullende overwegingen bij de indeling
2.6.4.1. Voor de indeling van ontvlambare vloeistoffen zijn gegevens over het vlampunt en het beginkookpunt vereist. De gegevens kunnen aan de literatuur worden ontleend, worden berekend of proefondervindelijk worden bepaald. Indien geen gegevens beschikbaar zijn, worden het vlampunt en het beginkookpunt proefondervindelijk bepaald. Voor de bepaling van het vlampunt wordt een methode met gesloten kroes gevolgd.
▼M19
2.6.4.2. Bij mengsels ( 8 ) die bekende ontvlambare vloeistoffen bevatten in vastgestelde concentraties, hoewel zij ook niet-vluchtige bestanddelen, zoals polymeren of additieven kunnen bevatten, behoeft het vlampunt niet proefondervindelijk te worden bepaald als het volgens de methode in punt 2.6.4.3 hieronder berekende vlampunt van het mengsel ten minste 5 °C ( 9 ) hoger ligt dan dat van het desbetreffende indelingscriterium, en mits:
▼B
a) de precieze samenstelling van het mengsel bekend is (als het materiaal een gespecificeerd samenstellingsbereik heeft, wordt de samenstelling met het laagste berekende vlampunt voor de beoordeling gebruikt);
b) de onderste ontploffingsgrens van elk bestanddeel bekend is (wanneer deze gegevens worden geëxtrapoleerd naar andere temperaturen dan de testomstandigheden, vindt passende correlatie plaats) alsmede een methode voor de berekening van de onderste ontploffingsgrens ►M2 van het mengsel ◄ ;
c) de temperatuursafhankelijkheid van de verzadigde dampspanning en van de activiteitscoëfficiënt voor elk bestanddeel van het mengsel bekend is;
d) de vloeistoffase homogeen is.
2.6.4.3. Één geschikte methode staat beschreven in Gmehling and Rasmussen (Ind. Eng. Fundament, 21, 186, (1982)). Voor een mengsel dat niet-vluchtige bestanddelen bevat, wordt het vlampunt berekend op grond van de vluchtige bestanddelen. Niet-vluchtige bestanddelen worden geacht de partiële druk van de oplosmiddelen slechts licht te verlagen, en het berekende vlampunt ligt dan ook slechts iets onder de gemeten waarde.
2.6.4.4. Mogelijke testmethoden voor het bepalen van het vlampunt van ontvlambare vloeistoffen zijn opgenbomen in tabel 2.6.3.
Tabel 2.6.3.
Methoden voor het bepalen van het vlampunt van ontvlambare vloeistoffen:
Europese normen: | EN ISO 1516, gewijzigd Bepaling vlampunt/geen vlampunt — Evenwichtsmethode met afgesloten kroes
```

### eu-clp-regulation-1272-2008 p-4fb01fdf9b665177652ed72c (context by lk-b36e280b-4b91-4a63-a6b2-7ca830bc2d0a, lk-b36e280c-4b91-4a63-a6b2-7ca830bc2d0b)

```text
EN ISO 1523, gewijzigd Bepaling vlampunt — Evenwichtsmethode met afgesloten kroes
EN ISO 2719, gewijzigd Bepaling vlampunt — Pensky-Martens methode met afgesloten kroes
EN ISO 3679, gewijzigd Bepaling vlampunt — Versnelde evenwichtsmethode met afgesloten kroes
EN ISO 3680, gewijzigd Bepaling vlampunt/geen vlampunt — Versnelde evenwichtsmethode met afgesloten kroes
EN ISO 13736, gewijzigd Petroleumproducten en andere vloeistoffen — Bepaling vlampunt — Abel methode met afgesloten kroes
Nationale normen:
Association française de normalisation, AFNOR: | NF M07-036, gewijzigd Bepaling vlampunt — Vase clos Abel-Pensky (identiek met DIN 51755)
▼M2 —————
▼B
Deutsches Institut für Normung | DIN 51755 (vlampunten onder 65 oC), gewijzigd Prüfung von Mineralölen und anderen brennbaren Flüssigkeiten; Bestimmung des Flammpunktes im geschlossenen Tiegel, nach Abel-Pensky (identiek met NF M07-036)
▼M2
2.6.4.5. Vloeistoffen met een vlampunt hoger dan 35 °C maar niet hoger dan 60 °C behoeven niet in categorie 3 te worden ingedeeld indien test L.2 van de UN RDTG, Manual of Tests and Criteria, deel III, afdeling 32, ter bepaling van het vermogen om verbranding te doorstaan, een negatief resultaat heeft opgeleverd.
▼M2
2.6.4.6. Mogelijke testmethoden voor het bepalen van het beginkookpunt van ontvlambare vloeistoffen zijn opgenomen in tabel 2.6.4.
Tabel 2.6.4
Methoden voor het bepalen van het beginkookpunt van ontvlambare vloeistoffen
Europese normen: | EN ISO 3405, gewijzigd Aardolieproducten — Bepaling van de destillatiekromme bij atmosferische druk
EN ISO 3924, gewijzigd Aardolieproducten — Bepaling van de kooktrajectverdeling — Gaschromatografische methode
EN ISO 4626, gewijzigd Vluchtige organische vloeistoffen — Bepaling van het kooktraject van als grondstof gebruikte organische oplosmiddelen
Verordening (EG) nr. 440/2008 (1) | Methode A.2 zoals beschreven in deel A van de bijlage bij Verordening (EG) nr. 440/2008
```

### eu-clp-regulation-1272-2008 p-7ccb5f2ed6c288a8b4239b1a (cited by lk-b36e280c-4b91-4a63-a6b2-7ca830bc2d0b)

```text
(1) PB L 142 van 31.5.2008, blz. 1.
▼B
2.7. Ontvlambare vaste stoffen
2.7.1. Definitie
2.7.1.1. Onder „ontvlambare vaste stoffen” worden verstaan vaste stoffen die gemakkelijk brandbaar zijn of die door wrijving brand kunnen veroorzaken of bevorderen.
Onder „gemakkelijk brandbare vaste stoffen” worden verstaan poedervormige, korrelige of pasteuze stoffen of mengsels die gevaarlijk zijn omdat zij gemakkelijk worden ontstoken door kortstondig contact met de ontstekingsbron, zoals een brandende lucifer, en omdat de vlammen zich snel verspreiden.
2.7.2. Indelingscriteria
2.7.2.1. Poedervormige, korrelige of pasteuze stoffen of mengsels (met uitzondering van poeders van metalen of metaallegeringen — zie punt 2.7.2.2) worden ingedeeld als gemakkelijk brandbare vaste stoffen indien in een of meer tests, uitgevoerd volgens de in deel III, onderafdeling 33.2.1, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria beschreven testmethode, de brandduur minder dan 45 seconden bedraagt of de verbrandingssnelheid hoger ligt dan 2,2 mm/s.
▼M19
2.7.2.2. Poeders van metalen of metaallegeringen worden ingedeeld als ontvlambare vaste stoffen indien zij kunnen worden ontstoken en de reactie zich binnen tien minuten over de gehele lengte van het monster (100 mm) uitbreidt.
▼B
2.7.2.3. Een ontvlambare vaste stof wordt overeenkomstig tabel 2.7.1 in een van de twee categorieën van deze klasse ingedeeld aan de hand van methode N.1, zoals beschreven in onderafdeling 33.2.1 van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria.
Tabel 2.7.1.
Criteria voor ontvlambare vaste stoffen
Categorie | Criteria
1 | Verbrandingssnelheidstest Andere stoffen en mengsels dan metaalpoeders: a) bevochtigde zone stopt vuur niet en b) brandduur < 45 seconden of verbrandingssnelheid > 2,2 mm/s. Metaalpoeders: brandduur ≤ 5 minuten.
2 | Verbrandingssnelheidstest Andere stoffen en mengsels dan metaalpoeders: a) bevochtigde zone stopt het vuur ten minste 4 minuten en b) brandduur < 45 seconden of verbrandingssnelheid > 2,2 mm/s. Metaalpoeders: brandduur > 5 minuten en ≤ 10 minuten.
▼M2
Noot 1
De test wordt uitgevoerd op de stof of het mengsel in de aangeboden fysische vorm. Als een bepaalde chemische stof bijvoorbeeld voor levering of opslag wordt aangeboden in een andere fysische vorm dan die waarin zij is getest en het waarschijnlijk wordt geacht dat deze vorm gevolgen voor de resultaten van de stof in een indelingstest heeft, moet de stof ook in de nieuwe vorm worden getest.
```

### eu-clp-regulation-1272-2008 p-760eb0bc59a6703939a647b0 (context by lk-b36e280c-4b91-4a63-a6b2-7ca830bc2d0b)

```text
Noot 2
Aerosolen worden niet als ontvlambare vaste stoffen ingedeeld; zie punt 2.3.
▼B
2.7.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.7.2 vermelde etiketteringselementen gebruikt.
Tabel 2.7.2.
Etiketteringselementen voor ontvlambare vaste stoffen
Indeling | categorie 1 | categorie 2
GHS-pictogrammen | [image: image] | [image: image]
Signaalwoord: | Gevaar | Waarschuwing
Gevarenaanduiding | H228: Ontvlambare vaste stof | H228: Ontvlambare vaste stof
Voorzorgsmaatregelen i.v.m. reactie | P210 P240 P241 P280 | P210 P240 P241 P280
Voorzorgsmaatregelen i.v.m. reactie | P370 + P378 | P370 + P378
Voorzorgsmaatregelen i.v.m. opslag
Voorzorgsmaatregelen i.v.m. reactie
2.8. Zelfontledende stoffen en mengsels
2.8.1. Definitie
2.8.1.1. Onder „zelfontledende stoffen of mengsels” worden verstaan thermisch instabiele vloeibare of vaste stoffen of mengsels die, ook zonder dat daarbij zuurstof (lucht) is betrokken, een sterk exotherme ontleding kunnen ondergaan. Stoffen en mengsels die overeenkomstig dit deel als ontplofbare stoffen, organische peroxiden of oxiderende stoffen zijn ingedeeld, vallen niet onder deze definitie.
2.8.1.2. Zelfontledende stoffen en mengsels worden geacht explosieve eigenschappen te hebben wanneer laboratoriumproeven uitwijzen dat zij kunnen detoneren, snel explosief kunnen verbranden of bij verwarming onder opsluiting een heftige reactie kunnen vertonen.
2.8.2. Indelingscriteria
```

### eu-clp-regulation-1272-2008 p-f0223995239e2a55c81053b7 (context by lk-b36e280f-4b91-4a63-a6b2-7ca830bc2d0e)

```text
2.10.1. Definitie
Onder „pyrofore vaste stoffen” worden verstaan vaste stoffen of mengsels die bij blootstelling aan lucht zelfs in kleine hoeveelheden binnen vijf minuten ontbranden.
2.10.2. Indelingscriteria
2.10.2.1. Een pyrofore vaste stof wordt overeenkomstig tabel 2.10.1 in de enige categorie van deze klasse ingedeeld aan de hand van test N.2 in deel III, onderafdeling 33.3.1.4, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria.
Tabel 2.10.1.
Criteria voor pyrofore vaste stoffen
Categorie | Criteria
1 | De vaste stof ontbrandt binnen vijf minuten na blootstelling aan lucht.
Noot:
De test wordt uitgevoerd op de stof of het mengsel in de aangeboden fysische vorm. Als een bepaalde chemische stof bijvoorbeeld voor levering of opslag wordt aangeboden in een andere fysische vorm dan degene waarin zij is getest en het waarschijnlijk wordt geacht dat deze vorm gevolgen voor de resultaten van de stof in een indelingstest heeft, wordt de stof ook in de nieuwe vorm getest.
2.10.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.10.2 vermelde etiketteringselementen gebruikt.
▼M12
Tabel 2.10.2.
Etiketteringselementen voor pyrofore vaste stoffen
Indeling | Categorie 1
GHS-pictogram | [image: image]
Signaalwoord | Gevaar
Gevarenaanduiding | H250: Vat spontaan vlam bij blootstelling aan lucht
Veiligheidsaanbevelingen i.v.m. preventie | P210 P222 P231 + P232 P233 P280
```

### eu-clp-regulation-1272-2008 p-5e823a935fd3f5fe7d933645 (cited by lk-b36e280f-4b91-4a63-a6b2-7ca830bc2d0e)

```text
Veiligheidsaanbevelingen i.v.m. reactie | P302 + P335 + P334 P370 + P378
Veiligheidsaanbevelingen i.v.m. opslag
Veiligheidsaanbevelingen i.v.m. verwijdering
▼B
2.10.4. Aanvullende overwegingen bij de indeling
2.10.4.1. De indelingsprocedure voor pyrofore vaste stoffen hoeft niet te worden toegepast wanneer de ervaring met de vervaardiging of verwerking uitwijst dat een stof of mengsel bij blootstelling aan lucht bij normale temperaturen niet spontaan ontbrandt (dat wil zeggen dat bekend is dat de stof bij kamertemperatuur langdurig (verscheidene dagen) stabiel is).
2.11. Voor zelfverhitting vatbare stoffen en mengsels
2.11.1. Definitie
2.11.1.1. Onder „voor zelfverhitting vatbare stoffen en mengsels” worden verstaan vloeibare of vaste stoffen of mengsels, met uitzondering van pyrofore vloeistoffen en pyrofore vaste stoffen, die bij blootstelling aan lucht zonder toevoer van energie voor zelfverhitting vatbaar zijn; deze stoffen en mengsels verschillen van pyrofore vloeistoffen en pyrofore vaste stoffen doordat zij slechts in grote hoeveelheden (verscheidene kilogrammen) en na lange tijdsduur (uren of dagen) ontbranden.
▼M2
2.11.1.2. Zelfverhitting van een stof of mengsel is een proces waarbij door de geleidelijke reactie van die stof of dat mengsel met zuurstof (uit de lucht) warmteontwikkeling plaatsvindt. Indien de warmte sneller geproduceerd wordt dan zij wordt afgevoerd, stijgt de temperatuur van de stof of het mengsel, waardoor na zekere tijd zelfontsteking en verbranding kunnen optreden.
▼B
2.11.2. Indelingscriteria
2.11.2.1. Stoffen en mengsels worden ingedeeld als voor zelfverhitting vatbare stoffen of mengsels van deze klasse als bij de tests in de ►M4 UN RTDG ◄ , Manual of Tests and Criteria, deel III, onderafdeling 33.3.1.6:
a) een positief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 25 mm bij 140 oC;
b) een positief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 100 mm bij 140 oC en een negatief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 100 mm bij 120 oC en de stof of het mengsel zal worden verpakt in verpakkingen met een volume van meer dan 3 m3;
c) een positief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 100 mm bij 140 oC en een test met een kubusvormig monster met een ribbe van 100 mm bij 100 oC levert een negatief resultaat op en de stof of het mengsel zal worden verpakt in verpakkingen met een volume van meer dan 450 liter;
d) een test met een kubusvormig monster met een ribbe van 100 mm bij 140 oC levert een positief resultaat op en een test met een kubusvormig monster met een ribbe van 100 mm bij 100 oC levert een positief resultaat op.
2.11.2.2. Voor zelfverhitting vatbare stoffen en mengsels worden in een van de twee categorieën van deze klasse ingedeeld als het resultaat van de tests die overeenkomstig testmethode N.4 in deel III, onderafdeling 33.3.1.6, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria worden verricht, aan de criteria in tabel 2.11.1 beantwoordt.
Tabel 2.11.1.
```

### eu-clp-regulation-1272-2008 p-7e5ccc986e0c64748b526db7 (context by lk-bf284f5c-2b18-45f1-bf56-000000000014, lk-bf284f5c-2b18-45f1-bf56-000000000015)

```text
Water | 231-791-2 | 5-8
Aggregaten | 273-727-6 | 70-80
Luchtinsluitingsmiddelen (additief) | — | 0,04-0,08
Weekmakers/superweekmakers (additief) | — | 0-0,15
Vertragers (additief) | — | 0-0,4
Versnellers (additief) | — | 0-0,2
Waterdichtheid (additief) | — | 0-0,25
Vliegas | 931-322-8 | 0-8
Microsilica | 273-761-1 | 0-3
Hoogovenzand (GGBS) | 266-002-0 | 0-6
( ) PB L 159 van 29.6.1996, blz. 1.
( ) PB L 114 van 27.4.2006, blz. 9.
( 1 ) Richtlijn (EU) 2021/555 van het Europees Parlement en de Raad van 24 maart 2021 inzake de controle op de verwerving en het voorhanden hebben van wapens (PB L 115 van 6.4.2021, blz. 1).
( 2 ) Verordening (EG) nr. 648/2004 van het Europees Parlement en de Raad van 31 maart 2004 betreffende detergentia (PB L 104 van 8.4.2004, blz. 1).
( 3 ) PB L 123 van 12.5.2016, blz. 1.
( 4 ) Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad van 16 februari 2011 tot vaststelling van de algemene voorschriften en beginselen die van toepassing zijn op de wijze waarop de lidstaten de uitoefening van de uitvoeringsbevoegdheden door de Commissie controleren (PB L 55 van 28.2.2011, blz. 13).
( *1 ) PB L 353 van 31.12.2008, blz. 1 ”;
( *2 ) PB L 353 van 31.12.2008, blz. 1 ”.
( *3 ) PB L 353 van 31.12.2008, blz. 1 ”;
( 5 ) Verordening (EU) 2024/2865 van het Europees Parlement en de Raad van 23 oktober 2024 tot wijziging van Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad betreffende de indeling, etikettering en verpakking van stoffen en mengsels (PB L, 2024/2865, 20.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2865/oj).
```

### eu-clp-regulation-1272-2008 p-17b4586be8ac1611b55221b1 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000014, lk-bf284f5c-2b18-45f1-bf56-000000000015)

```text
( 6 ) Tot nu toe is de berekeningsmethode gevalideerd voor mengsels die maximaal zes vluchtige bestanddelen bevatten. Deze bestanddelen kunnen ontvlambare vloeistoffen als koolwaterstoffen, ethers, alcohol en esters (behalve acrylaten) zijn en water. Zij is evenwel nog niet gevalideerd voor mengsels die gehalogeneerde, zwavel- en/of fosforverbindingen, alsmede reactieve acrylaten bevatten.
( 7 ) Als het berekende vlampunt minder dan 5 °C hoger ligt dan het geldende indelingscriterium, mag de berekeningsmethode niet worden gebruikt en moet het vlampunt proefondervindelijk worden bepaald.
( 7 ) Zie UN RTDG, Manual of Tests and Criteria, punten 28.1, 28.2 en 28.3 en tabel 28.3.
Zie UN RTDG, Manual of Tests and Criteria, punten 28.1, 28.2 en 28.3 en tabel 28.3.
◄
( 7 ) Zie UN RTDG, Manual of Tests and Criteria, punten 28.1, 28.2 en 28.3 en tabel 28.3.
Zie UN RTDG, Manual of Tests and Criteria, punten 28.1, 28.2 en 28.3 en tabel 28.3.
◄
( 7 ) ►M4 Zoals bepaald met testreeks E van de UN RTDG, Manual of Tests and Criteria, deel II. ◄
( 8 ) Instabiele ontplofbare stoffen zoals gedefinieerd in afdeling 2.1 kunnen ook door ongevoeligmaking worden gestabiliseerd en vervolgens worden ingedeeld als ongevoelig gemaakte ontplofbare stoffen, mits aan alle criteria van afdeling 2.17 wordt voldaan. In dat geval moet de ongevoelig gemaakte ontplofbare stof worden getest volgens testseries 3 (deel I van de UN Recommendations on the Transport of Dangerous Goods, Manual of Tests and Criteria) omdat informatie over de gevoeligheid voor mechanische prikkels waarschijnlijk belangrijk is voor het bepalen van de omstandigheden waarin de stof veilig kan worden verwerkt en gebruikt. De resultaten worden bekendgemaakt in het veiligheidsinformatieblad.
( 8 ) ►M2 Wanneer mengsels bestanddelen bevatten waarvoor geen acute toxiciteitsgegevens beschikbaar zijn voor elke blootstellingsroute, mogen de acute toxiciteitsschattingen uit de beschikbare gegevens geëxtrapoleerd en op de relevante routes toegepast worden (zie punt 3.1.3.2). In bijzondere wetgeving kunnen echter tests voor een specifieke route worden voorgeschreven. In dat geval wordt de indeling voor die route uitgevoerd overeenkomstig de wettelijke voorschriften. ◄
( 9 ) Momenteel zijn geen erkende en gevalideerde diermodellen beschikbaar voor het testen van overgevoeligheid van de luchtwegen. Onder bepaalde omstandigheden kunnen gegevens uit dierproeven nuttige informatie opleveren bij een beoordeling op basis van de bewijskracht.
( 10 ) De mechanismen waarmee stoffen astmasymptomen veroorzaken, zijn nog niet volledig bekend. Met het oog op preventieve maatregelen worden deze stoffen als inhalatieallergenen beschouwd. Als echter op grond van de gegevens kan worden aangetoond dat deze stoffen alleen bij mensen met bronchiale hyperreactiviteit astmasymptomen veroorzaken door irritatie, worden deze niet als inhalatieallergenen beschouwd.
( 10 ) Erkend wordt dat ook het mannetje invloed kan hebben op de paringsindex en de vruchtbaarheidsindex.
( 11 ) Het Europees Agentschap voor chemische stoffen heeft specifieke richtsnoeren verstrekt voor het gebruik van deze gegevens voor dergelijke stoffen om aan de eisen van de indelingscriteria te voldoen.
( 12 ) PB L 286 van 31.10.2009, blz. 1.
( 12 ) PB C 146 A van 15.6.1990.
( *4 ) Verordening (EG) nr. 440/2008 van de Commissie van 30 mei 2008 houdende vaststelling van testmethoden uit hoofde van Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (Reach) (PB L 142 van 31.5.2008, blz. 1).
```

### eu-clp-regulation-1272-2008 p-c8aedc3091adc5e3fb52947f (context by lk-c47f3904-5a92-4b74-b7c3-6db941cd3e03)

```text
Criteria voor oxiderende vaste stoffen
Categorie | Criteria bij gebruik van test O.1 | Criteria bij gebruik van test O.3
1 | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een lagere gemiddelde brandduur vertonen dan een mengsel van kaliumbromaat en cellulose in een massaverhouding van 3:2. | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een grotere gemiddelde verbrandingssnelheid vertonen dan een mengsel van calciumperoxide en cellulose in een massaverhouding van 3:1.
2 | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een gelijke of lagere gemiddelde brandduur vertonen dan een mengsel van kaliumbromaat en cellulose in een massaverhouding van 2:3, en niet aan de criteria voor categorie 1 voldoen. | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een gelijke of grotere gemiddelde verbrandingssnelheid vertonen dan een mengsel van calciumperoxide en cellulose in een massaverhouding van 1:1, en niet aan de criteria voor categorie 1 voldoen.
3 | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een gelijke of lagere gemiddelde brandduur vertonen dan een mengsel van kaliumbromaat en cellulose in een massaverhouding van 3:7, en niet aan de criteria voor de categorieën 1 en 2 voldoen. | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een gelijke of grotere gemiddelde verbrandingssnelheid vertonen dan een mengsel van calciumperoxide en cellulose in een massaverhouding van 1:2, en niet aan de criteria voor de categorieën 1 en 2 voldoen.
▼B
Noot 1:
Sommige oxiderende vaste stoffen leveren ook onder bepaalde omstandigheden ontploffingsgevaar op (wanneer zij in grote hoeveelheden worden bewaard). Sommige soorten ammoniumnitraat leveren bij extreme omstandigheden ontploffingsgevaar op; dit gevaar kan worden beoordeeld met de „Resistance to detonation test” ►M12 (IMSBC-code (International Maritime Solid Bulk Cargoes Code, IMO), aanhangsel 2, punt 5) ◄ . Op het veiligheidsinformatieblad moet relevante informatie worden gegeven.
Noot 2:
De test wordt uitgevoerd op de stof of het mengsel in de aangeboden fysische vorm. Als een bepaalde chemische stof bijvoorbeeld voor levering of opslag wordt aangeboden in een andere fysische vorm dan degene waarin zij is getest en het waarschijnlijk wordt geacht dat deze vorm gevolgen voor de resultaten van de stof in een indelingstest heeft, wordt de stof ook in de nieuwe vorm getest.
2.14.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.14.2 vermelde etiketteringselementen gebruikt.
▼M12
Tabel 2.14.2.
Etiketteringselementen voor oxiderende vaste stoffen
| Categorie 1 | Categorie 2 | Categorie 3
GHS-pictogrammen | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Gevaar | Waarschuwing
Gevarenaanduiding | H271: Kan brand of ontploffingen veroorzaken; sterk oxiderend | H272: Kan brand bevorderen; oxyderend | H272: Kan brand bevorderen; oxyderend
Veiligheidsaanbevelingen i.v.m. preventie | P210 P220 P280 P283 | P210 P220 P280 | P210 P220 P280
```

### eu-clp-regulation-1272-2008 p-aa26902f8ad12e68300d6829 (cited by lk-c47f3904-5a92-4b74-b7c3-6db941cd3e03)

```text
Veiligheidsaanbevelingen i.v.m. reactie | P306 + P360 P371 + P380 + P375 P370 + P378 | P370 + P378 | P370 + P378
Veiligheidsaanbevelingen i.v.m. opslag | P420
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501 | P501
▼B
2.14.4. Aanvullende overwegingen bij de indeling
2.14.4.1. Voor organische stoffen en mengsels is de indelingsprocedure voor deze klasse niet van toepassing als:
a) de stof of het mengsel geen zuurstof, fluor of chloor bevat; of
b) de stof of het mengsel zuurstof, fluor of chloor bevat en deze elementen uitsluitend chemisch gebonden zijn aan koolstof of waterstof.
2.14.4.2. Voor anorganische stoffen of mengsels is de indelingsprocedure voor deze klasse niet van toepassing als zij geen zuurstof- of halogeenatomen bevatten.
2.14.4.3. Als de testresultaten afwijken van de bestaande ervaring met de verwerking en het gebruik van stoffen of mengsels, die uitwijst dat zij oxiderend zijn, weegt de evaluatie op grond van bestaande ervaring zwaarder dan de testresultaten.
2.15. Organische peroxiden
2.15.1. Definitie
2.15.1.1. Onder „organische peroxiden” worden verstaan vloeibare of vaste organische stoffen die het bivalente structuurelement -O-O- bevatten en als derivaten van waterstofperoxide kunnen worden beschouwd, waarin één of beide waterstofatomen vervangen zijn door organische radicalen. Hieronder worden ook begrepen organische peroxidemengsels (samenstellingen) die ten minste één organisch peroxide bevatten. Organische peroxiden zijn stoffen en mengsels die thermisch instabiel zijn en vatbaar zijn voor exotherme zelfversnellende ontleding. Daarnaast kunnen zij een of meer van de volgende eigenschappen bezitten:
i) vatbaar zijn voor explosieve ontleding;
ii) snel verbranden;
iii) schok- of wrijvingsgevoelig zijn;
iv) gevaarlijk reageren met andere stoffen.
2.15.1.2. Organische peroxiden worden geacht explosieve eigenschappen te hebben wanneer laboratoriumproeven uitwijzen dat het mengsel (de formulering) kan detoneren, snel explosief kan verbranden of bij verwarming onder opsluiting een heftige reactie kan vertonen.
2.15.2. Indelingscriteria
2.15.2.1. Indeling in deze klasse wordt overwogen voor alle organische peroxiden, tenzij zij:
```

### eu-clp-regulation-1272-2008 p-98d75ac565ee3794e32b435b (context by lk-c47f3904-5a92-4b74-b7c3-6db941cd3e03)

```text
a) niet meer dan 1,0 % beschikbare zuurstof afkomstig van de organische peroxiden bevatten, wanneer zij niet meer dan 1,0 % waterstofperoxide bevatten; of
b) niet meer dan 0,5 % beschikbare zuurstof afkomstig van de organische peroxiden bevatten, wanneer zij meer dan 1,0 %, maar niet meer dan 7,0 % waterstofperoxide bevatten.
Opmerking
Het beschikbare zuurstofgehalte ( %) van een organisch peroxidemengsel wordt gegeven door de formule:
[image: image]
waarbij:
ni | = | het aantal peroxygroepen per molecuul organisch peroxide i;
ci | = | de concentratie (gewichtspercent) van organisch peroxide i;
mi | = | de molecuulmassa van organisch peroxide i.
2.15.2.2. Organische peroxiden worden volgens de volgende principes ingedeeld in een van de zeven categorieën (typen A tot en met G) van deze klasse:
a) organische peroxiden die in de verpakking kunnen detoneren of snel explosief kunnen verbranden, worden ingedeeld als organisch peroxide van TYPE A;
b) organische peroxiden met explosieve eigenschappen die in de verpakking niet kunnen detoneren of snel explosief kunnen verbranden, maar wel onder invloed van warmte in de verpakking kunnen ontploffen, worden ingedeeld als organisch peroxide van TYPE B;
c) organische peroxiden met explosieve eigenschappen die in de verpakking niet kunnen detoneren, snel explosief kunnen verbranden of onder invloed van warmte kunnen ontploffen, worden ingedeeld als organisch peroxide van TYPE C;
d) organische peroxiden die bij laboratoriumproeven:
i) gedeeltelijk detoneren, niet snel explosief verbranden en bij verwarming onder opsluiting geen heftige reactie vertonen; of
ii) in het geheel niet detoneren, langzaam explosief verbranden en bij verwarming onder opsluiting geen heftige reactie vertonen; of
iii) in het geheel niet detoneren of explosief verbranden en bij verwarming onder opsluiting een matige reactie vertonen,
worden ingedeeld als organisch peroxide van TYPE D;
e) organische peroxiden die bij laboratoriumproeven in het geheel niet detoneren of explosief verbranden en bij verwarming onder opsluiting een geringe of geen reactie vertonen, worden ingedeeld als organisch peroxide van TYPE E;
f) organische peroxiden die bij laboratoriumproeven niet onder invloed van cavitatie detoneren, in het geheel niet explosief verbranden, een geringe of geen reactie vertonen bij verwarming onder opsluiting en een gering of geen explosief vermogen bezitten, worden ingedeeld als organisch peroxide van TYPE F;
```

