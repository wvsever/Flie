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
  "seconds": 14.2,
  "detail": "run by the remote factory executor at fe98a7a59185957c1c91d9f5f4ea840cf70a317a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.9,
  "detail": "run by the remote factory executor at fe98a7a59185957c1c91d9f5f4ea840cf70a317a"
 }
]
```

## lk-8c640d09-7b2c-4c8f-a5e3-bde730bb2c08

- inputSha256: `56d0a6d943390e8655923bf3bdd2d349087aa2dab8fb1bfd9166f19565a43f70`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d09-7b2c-4c8f-a5e3-bde730bb2c08","kind":"obligation","title":"CLP Article 28(3): precautionary statement count","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven."}],"actor":{"text":"Supplier selecting precautionary statements.","evidenceIds":["e1"]},"action":{"text":"Limit label precautionary statements to six unless more are needed to indicate the nature and severity of hazards.","evidenceIds":["e1"]},"exceptions":[{"text":"More than six where required to indicate nature and severity.","evidenceIds":["e1"]}],"limitations":["Do not apply as a truncation rule to an SDS or workplace instructions.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-8c640d0b-7b2c-4c8f-a5e3-bde730bb2c0a

- inputSha256: `bae57ce08b2537c08043ff9e238c52f50d9619af45aa9439d9109ed49e7501c8`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-f9b3eb0890d6a4a2a93ecf00 (context), eu-clp-regulation-1272-2008/p-cddf77ba4b912b95d2d944b5 (cited), eu-clp-regulation-1272-2008/p-a0ce4b941fde327e1fb87392 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d0b-7b2c-4c8f-a5e3-bde730bb2c0a","kind":"obligation","title":"CLP Article 34 bis(1)–(2): physical label and digital-only exception","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cddf77ba4b912b95d2d944b5","quote":"De in artikel 17 bedoelde etiketteringselementen voor stoffen en mengsels worden verstrekt op een etiket in fysieke vorm (“fysiek etiket”)."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cddf77ba4b912b95d2d944b5","quote":"In afwijking van lid 1 is het leveranciers toegestaan de in punt 1.6 van bijlage I vermelde etiketteringselementen uitsluitend op een digitaal etiket te verstrekken."}],"actor":{"text":"Suppliers responsible for labels.","evidenceIds":["e1","e2"]},"action":{"text":"Provide Article 17 elements on physical labels; digital labels may supplement them.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Only Annex I point 1.6 elements may be provided solely digitally under this exception.","evidenceIds":["e1","e2"]}],"limitations":["Verify amended application dates and Annex I 1.6; never treat an internal QR link as replacement for all physical labels.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-8c640d0c-7b2c-4c8f-a5e3-bde730bb2c0b

- inputSha256: `5f06e4000f3c502353b59394752ea4f8fdee30c45518f57041aca7f7f893882a`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-f9b3eb0890d6a4a2a93ecf00 (context), eu-clp-regulation-1272-2008/p-cddf77ba4b912b95d2d944b5 (cited), eu-clp-regulation-1272-2008/p-a0ce4b941fde327e1fb87392 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d0c-7b2c-4c8f-a5e3-bde730bb2c0b","kind":"obligation","title":"CLP Article 34 bis(2): alternative free supply of digital-only label elements","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cddf77ba4b912b95d2d944b5","quote":"Indien de in punt 1.6 van bijlage I vermelde etiketteringselementen uitsluitend op een digitaal etiket worden verstrekt, verstrekken leveranciers die etiketteringselementen op mondeling of schriftelijk verzoek of, wanneer het digitale etiket tijdelijk niet beschikbaar is op het moment van aankoop van de stof of het mengsel, op alternatieve wijze."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cddf77ba4b912b95d2d944b5","quote":"De leveranciers verstrekken deze elementen onafhankelijk van een aankoop en kosteloos."}],"actor":{"text":"Suppliers using permitted digital-only label elements.","evidenceIds":["e1","e2"]},"action":{"text":"Provide the elements on oral or written request or alternatively when unavailable at purchase; free and independent of purchase.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Annex I point 1.6 elements provided exclusively on digital label.","evidenceIds":["e1","e2"]}],"limitations":["Verify application dates and complete scope.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-8c640d0d-7b2c-4c8f-a5e3-bde730bb2c0c

- inputSha256: `f43e43a08b4118408aa87d33669b72ead79da0b77dfc88d7735376bacc6bb571`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cddf77ba4b912b95d2d944b5 (context), eu-clp-regulation-1272-2008/p-a0ce4b941fde327e1fb87392 (cited), eu-clp-regulation-1272-2008/p-db6da452ef5227c804e3cd62 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d0d-7b2c-4c8f-a5e3-bde730bb2c0c","kind":"obligation","title":"CLP Article 34 ter(1)(a)–(d): digital label availability and access","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a0ce4b941fde327e1fb87392","quote":"alle in artikel 17, lid 1, bedoelde etiketteringselementen worden tezamen op één plaats en gescheiden van andere informatie verstrekt;"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a0ce4b941fde327e1fb87392","quote":"de informatie op het digitale etiket is doorzoekbaar;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a0ce4b941fde327e1fb87392","quote":"de informatie op het digitale etiket is toegankelijk voor alle gebruikers in de Unie en blijft toegankelijk voor een periode van ten minste tien jaar of voor een langere periode indien vereist krachtens andere Uniewetgeving;"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a0ce4b941fde327e1fb87392","quote":"het digitale etiket is gratis toegankelijk, zonder verplichte registratie en zonder dat het nodig is om toepassingen te downloaden of installeren of een wachtwoord te verstrekken;"}],"actor":{"text":"Supplier affixing the data carrier under Article 31(1 bis).","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Provide grouped, searchable and freely accessible digital label information without registration, download, installation or password.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Accessible at least ten years, or longer where other EU law requires.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Verify application dates; separate public statutory label access from authenticated internal inventories.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-8c640d0e-7b2c-4c8f-a5e3-bde730bb2c0d

- inputSha256: `63208c18ffa7b26abe1040580de19df8a6a6990e65622bf374490c3c47d64581`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cddf77ba4b912b95d2d944b5 (context), eu-clp-regulation-1272-2008/p-a0ce4b941fde327e1fb87392 (cited), eu-clp-regulation-1272-2008/p-db6da452ef5227c804e3cd62 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d0e-7b2c-4c8f-a5e3-bde730bb2c0d","kind":"obligation","title":"CLP Article 34 ter(1)(e)–(h): digital label usability","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a0ce4b941fde327e1fb87392","quote":"de informatie op het digitale etiket wordt zodanig gepresenteerd dat ook rekening wordt gehouden met de behoeften van kwetsbare groepen en de nodige aanpassingen worden zo nodig ondersteund om de toegang tot de informatie voor die groepen te vergemakkelijken;"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a0ce4b941fde327e1fb87392","quote":"de informatie op het digitale etiket is toegankelijk met niet meer dan twee klikken;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a0ce4b941fde327e1fb87392","quote":"het digitale etiket is toegankelijk via algemeen gangbare digitale technologieën en is compatibel met alle belangrijke besturingssystemen en browsers;"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a0ce4b941fde327e1fb87392","quote":"als de informatie op het digitale etiket in meer dan één taal toegankelijk is, mag de taalkeuze niet afhankelijk zijn van de geografische locatie waar toegang wordt verkregen tot die informatie."}],"actor":{"text":"Supplier providing digital label via Article 31(1 bis) data carrier.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Support vulnerable users, at most two clicks, common technologies and major OS/browser compatibility, and non-geographic language selection when multilingual.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Verify application dates and technical delegated acts; this is a statutory label context, not every Flie page.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-8c640d0f-7b2c-4c8f-a5e3-bde730bb2c0e

- inputSha256: `e9fdca9d19fe22fd46f0762916e9659241cf064ff44e5e8517e347b528dc3834`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cddf77ba4b912b95d2d944b5 (context), eu-clp-regulation-1272-2008/p-a0ce4b941fde327e1fb87392 (cited), eu-clp-regulation-1272-2008/p-db6da452ef5227c804e3cd62 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d0f-7b2c-4c8f-a5e3-bde730bb2c0e","kind":"prohibition","title":"CLP Article 34 ter(2): digital label usage tracking","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a0ce4b941fde327e1fb87392","quote":"Het is verboden gebruiksinformatie te traceren, te analyseren of te gebruiken voor doeleinden die verder gaan dan wat absoluut noodzakelijk is voor het verstrekken van digitale etikettering."}],"actor":{"text":"Provider of digital labelling under Article 34 ter.","evidenceIds":["e1"]},"action":{"text":"Do not track, analyse or use usage information beyond what is absolutely necessary to provide digital labelling.","evidenceIds":["e1"]},"limitations":["Verify application dates and GDPR separately; avoid advertising or unnecessary analytics on statutory digital label pages.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-8c640d11-7b2c-4c8f-a5e3-bde730bb2c10

- inputSha256: `44f5aec87bd083b9501f78924b245192450efbd501620de9f0e91d3e5baf9878`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-4c4dc9f1932df812beb3db24 (context), eu-clp-regulation-1272-2008/p-6ead6c1fb244c1365c4f8521 (cited), eu-clp-regulation-1272-2008/p-148d3023ea0bafbfadc6bcdd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c640d11-7b2c-4c8f-a5e3-bde730bb2c10","kind":"obligation","title":"CLP Article 37(6): new information affecting harmonised classification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6ead6c1fb244c1365c4f8521","quote":"Fabrikanten, importeurs en downstreamgebruikers die over nieuwe informatie beschikken die tot een wijziging kan leiden van de geharmoniseerde indeling en etikettering van stoffen in deel 3 van bijlage VI dienen bij de bevoegde instantie in een van de lidstaten waar de stoffen in de handel zijn gebracht een voorstel in overeenkomstig lid 2, tweede alinea."}],"actor":{"text":"Manufacturers, importers and downstream users holding relevant new information.","evidenceIds":["e1"]},"action":{"text":"Submit a proposal under Article 37(2), second subparagraph, to a competent authority of a Member State where substances were marketed.","evidenceIds":["e1"]},"conditions":[{"text":"New information could change harmonised Annex VI Part 3 classification and labelling.","evidenceIds":["e1"]}],"limitations":["Distinguish scientific evidence from incident records; specialist assessment needed.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-a25f1709-2c90-48a5-b773-9ca730bb2c08

- inputSha256: `9932c5098e262024fdfcbe81b1b4498851e214ff3e546bf1a32b8ff9928bbd5f`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-3cd9bb09d59659049b69704d (context), eu-clp-regulation-1272-2008/p-3b756b376540ea2314d4a727 (cited), eu-clp-regulation-1272-2008/p-533c4bf280d2c64e3ed39a0a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a25f1709-2c90-48a5-b773-9ca730bb2c08","kind":"reference","title":"CLP Article 59(2): REACH SDS on request for certain nonclassified mixtures","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3b756b376540ea2314d4a727","quote":"De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3b756b376540ea2314d4a727","quote":"een stof bevat waarvoor in de Gemeenschap grenzen voor de blootstelling op het werk zijn."}],"actor":{"text":"Legal researcher tracing REACH Article 31(3).","evidenceIds":["e1","e2"]},"action":{"text":"Identify the historical amendment establishing SDS on request for specified nonclassified mixtures, including those containing a substance with an EU workplace exposure limit.","evidenceIds":["e1","e2"]},"limitations":["Check current REACH Article 31(3) and Annex II, including all alternatives; this historical amendment is not independently operative.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-a25f170a-2c90-48a5-b773-9ca730bb2c09

- inputSha256: `a8060b5f0015522a49877efd985d17dc1d6709376a85a4aad4d873819ee2257d`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-3b756b376540ea2314d4a727 (context), eu-clp-regulation-1272-2008/p-533c4bf280d2c64e3ed39a0a (cited), eu-clp-regulation-1272-2008/p-01117a3835d78b13debedc44 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a25f170a-2c90-48a5-b773-9ca730bb2c09","kind":"reference","title":"CLP Article 59(2)(c): public-sale SDS request exception in REACH","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-533c4bf280d2c64e3ed39a0a","quote":"Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt."}],"actor":{"text":"Legal researcher tracing REACH Article 31(4).","evidenceIds":["e1"]},"action":{"text":"Record historical public-sale SDS provision preserving requests by downstream users and distributors.","evidenceIds":["e1"]},"limitations":["Verify current REACH Article 31(4); distinguish professional users from consumers.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-a25f170f-2c90-48a5-b773-9ca730bb2c0e

- inputSha256: `60f7d81238fe650e47f34b9752861e98fbbd390e2af3f414d9a14646f4c486d3`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-7fa81318c8693592641c1c14 (context), eu-clp-regulation-1272-2008/p-868dfc31b3a11cf9e21e67c9 (cited), eu-clp-regulation-1272-2008/p-6ae08652bf14fa74f23b7ef7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a25f170f-2c90-48a5-b773-9ca730bb2c0e","kind":"obligation","title":"CLP Annex I 1.3.4: qualifying massive metal and alloy SDS information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-868dfc31b3a11cf9e21e67c9","quote":"Voor metalen in massieve vorm, legeringen, mengsels die polymeren bevatten en mengsels die elastomeren bevatten, is op grond van deze bijlage geen etiket vereist indien zij, ondanks hun indeling als gevaarlijk overeenkomstig de criteria van deze bijlage, in de vorm waarin ze op de markt worden gebracht geen gevaar opleveren voor de gezondheid van de mens bij inademing, opname door de mond of contact met de huid, en evenmin een gevaar voor het aquatisch milieu vormen."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-868dfc31b3a11cf9e21e67c9","quote":"In plaats daarvan verstrekt de leverancier deze informatie via het veiligheidsinformatieblad aan downstreamgebruikers en distributeurs."}],"actor":{"text":"Supplier of qualifying metals, alloys, polymer or elastomer mixtures.","evidenceIds":["e1","e2"]},"action":{"text":"Provide information via SDS to downstream users and distributors when the specific label exception applies.","evidenceIds":["e1","e2"]},"conditions":[{"text":"All criteria in Annex I 1.3.4.1 met.","evidenceIds":["e1","e2"]}],"limitations":["No exemption from workplace risk assessment for welding, cutting, grinding or other use; verify product-specific facts.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-245c0898b0b47fbb345ce186 (context by lk-8c640d09-7b2c-4c8f-a5e3-bde730bb2c08)

```text
Artikel 27
Voorrangsbeginselen voor gevarenaanduidingen
Indien een stof of mengsel in verscheidene gevarenklassen of in verscheidene onderverdelingen van een gevarenklasse is ingedeeld, worden op het etiket alle uit de indeling voortvloeiende gevarenaanduidingen aangebracht, tenzij dat onmiskenbaar leidt tot dubbele of overbodige aanduidingen.
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (cited by lk-8c640d09-7b2c-4c8f-a5e3-bde730bb2c08)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

### eu-clp-regulation-1272-2008 p-9c820443c607e016e306e9c1 (context by lk-8c640d09-7b2c-4c8f-a5e3-bde730bb2c08)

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

### eu-clp-regulation-1272-2008 p-f9b3eb0890d6a4a2a93ecf00 (context by lk-8c640d0b-7b2c-4c8f-a5e3-bde730bb2c0a, lk-8c640d0c-7b2c-4c8f-a5e3-bde730bb2c0b)

```text
Artikel 34
Verslag over de mededeling van informatie over veilig gebruik van chemische stoffen
1. Uiterlijk op 20 januari 2012 voert het Agentschap een onderzoek uit naar de mededeling van informatie aan het publiek over het veilige gebruik van stoffen en mengsels, en naar de mogelijke behoefte aan aanvullende informatie op het etiket. Dit onderzoek gebeurt in overleg met de bevoegde instanties en de belanghebbende partijen en bouwt, indien toepasselijk, voort op de beste praktijken ter zake.
2. Onverminderd de etiketteringsvoorschriften vastgelegd in deze titel, legt de Commissie, op basis van het in lid 1 bedoelde onderzoek, het Europees Parlement en de Raad een verslag voor, en dient zij, indien zulks gerechtvaardigd is, een wetgevingsvoorstel tot wijziging van deze verordening in.
▼M37
Hoofdstuk 3
Opmaak van de etikettering
```

### eu-clp-regulation-1272-2008 p-cddf77ba4b912b95d2d944b5 (cited by lk-8c640d0b-7b2c-4c8f-a5e3-bde730bb2c0a, lk-8c640d0c-7b2c-4c8f-a5e3-bde730bb2c0b, lk-8c640d0d-7b2c-4c8f-a5e3-bde730bb2c0c, lk-8c640d0e-7b2c-4c8f-a5e3-bde730bb2c0d, lk-8c640d0f-7b2c-4c8f-a5e3-bde730bb2c0e)

```text
Artikel 34 bis
Fysieke en digitale etikettering
1. De in artikel 17 bedoelde etiketteringselementen voor stoffen en mengsels worden verstrekt op een etiket in fysieke vorm (“fysiek etiket”). Naast het fysieke etiket kunnen de in artikel 17 bedoelde etiketteringselementen in digitale vorm worden verstrekt (“digitaal etiket”).
2. In afwijking van lid 1 is het leveranciers toegestaan de in punt 1.6 van bijlage I vermelde etiketteringselementen uitsluitend op een digitaal etiket te verstrekken.
Indien de in punt 1.6 van bijlage I vermelde etiketteringselementen uitsluitend op een digitaal etiket worden verstrekt, verstrekken leveranciers die etiketteringselementen op mondeling of schriftelijk verzoek of, wanneer het digitale etiket tijdelijk niet beschikbaar is op het moment van aankoop van de stof of het mengsel, op alternatieve wijze. De leveranciers verstrekken deze elementen onafhankelijk van een aankoop en kosteloos.
3. Wanneer de informatie via een digitaal etiket wordt verstrekt, zijn de voorschriften voor digitale etiketten van artikel 34 ter van toepassing.
```

### eu-clp-regulation-1272-2008 p-a0ce4b941fde327e1fb87392 (cited by lk-8c640d0b-7b2c-4c8f-a5e3-bde730bb2c0a, lk-8c640d0c-7b2c-4c8f-a5e3-bde730bb2c0b, lk-8c640d0d-7b2c-4c8f-a5e3-bde730bb2c0c, lk-8c640d0e-7b2c-4c8f-a5e3-bde730bb2c0d, lk-8c640d0f-7b2c-4c8f-a5e3-bde730bb2c0e)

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

### eu-clp-regulation-1272-2008 p-db6da452ef5227c804e3cd62 (context by lk-8c640d0d-7b2c-4c8f-a5e3-bde730bb2c0c, lk-8c640d0e-7b2c-4c8f-a5e3-bde730bb2c0d, lk-8c640d0f-7b2c-4c8f-a5e3-bde730bb2c0e)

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

### eu-clp-regulation-1272-2008 p-4c4dc9f1932df812beb3db24 (context by lk-8c640d11-7b2c-4c8f-a5e3-bde730bb2c10)

```text
Artikel 37
Procedure voor de harmonisatie van de indeling en etikettering van stoffen
▼M37
1. Een bevoegde instantie kan bij het Agentschap een voorstel voor een geharmoniseerde indeling en etikettering van een stof of een groep stoffen of voor een herziening daarvan indienen, in voorkomend geval met specifieke concentratiegrenzen, M-factoren of acutetoxiciteitsschattingen.
De Commissie kan het Agentschap of de overeenkomstig artikel 1, lid 2, van Verordening (EG) nr. 178/2002 opgerichte Europese Autoriteit voor voedselveiligheid (“de Autoriteit”) verzoeken een voorstel voor een geharmoniseerde indeling en etikettering van een stof of een groep stoffen of een herziening daarvan en, in voorkomend geval, specifieke concentratiegrenzen, M-factoren of acutetoxiciteitsschattingen op te stellen. De Commissie kan het voorstel vervolgens indienen bij het Agentschap.
De in de eerste en tweede alinea bedoelde voorstellen voor geharmoniseerde indeling en etikettering van een stof of een groep stoffen worden ingediend in het formaat dat in deel 2 van bijlage VI is aangegeven en bevatten de in deel 1 van bijlage VI genoemde relevante informatie.
▼M37
1 bis.
Wanneer dit wetenschappelijk gerechtvaardigd en mogelijk wordt geacht door een bevoegde instantie of de Commissie, wordt er in voorstellen voor geharmoniseerde indeling en etikettering naar gestreefd voorrang te geven aan groepen stoffen boven afzonderlijke stoffen.
1 ter.
Het Agentschap en de Autoriteit kunnen de bevoegde instanties en de Commissie op eigen initiatief wetenschappelijk advies verstrekken waarin wordt aangegeven dat een geharmoniseerde indeling en etikettering van een stof of groep stoffen passend is.
▼M37
2. Fabrikanten, importeurs en downstreamgebruikers kunnen bij het Agentschap een voorstel voor een geharmoniseerde indeling en etikettering van stoffen indienen, in voorkomend geval met specifieke concentratiegrenzen, M-factoren of acutetoxiciteitsschattingen, mits voor die stoffen ten aanzien van de in het voorstel aangegeven gevarenklasse of onderverdeling geen vermelding is opgenomen in deel 3 van bijlage VI.
▼B
Het voorstel wordt opgesteld overeenkomstig de desbetreffende gedeelten van de punten 1, 2 en 3 van bijlage I bij Verordening (EG) nr. 1907/2006 en volgens het formaat in deel B van het chemische veiligheidsrapport van punt 7 van die bijlage. Het bevat de relevante informatie zoals aangegeven in bijlage VI, deel 1, bij deze verordening. Artikel 111 van Verordening (EG) nr. 1907/2006 is van toepassing.
▼M37
2 bis.
Alvorens een voorstel bij het Agentschap in te dienen, stelt een bevoegde instantie, fabrikant, importeur of downstreamgebruiker het Agentschap in kennis van zijn voornemen om een voorstel voor geharmoniseerde indeling en etikettering in te dienen.
Wanneer de Commissie op grond van lid 1, tweede alinea, om de opstelling van een voorstel heeft verzocht, stelt zij het Agentschap van dat verzoek in kennis.
Binnen een week na ontvangst van de in de eerste en tweede alinea bedoelde kennisgeving publiceert het Agentschap de naam en, indien van toepassing, het EG- en CAS-nummer van de stof(fen), de status van het voorstel en de naam van de indiener. Het Agentschap werkt de informatie over de status van het voorstel bij na de voltooiing van elke fase van het in de leden 4 en 5 bedoelde proces.
```

### eu-clp-regulation-1272-2008 p-6ead6c1fb244c1365c4f8521 (cited by lk-8c640d11-7b2c-4c8f-a5e3-bde730bb2c10; excerpt; retrieve the complete passage with source.passages)

```text
[... 426 characters before]
fen overeenkomstig artikel 36, lid 3, betreft, gaat het vergezeld van de vergoeding die door de Commissie door middel van een uitvoeringshandeling volgens de in artikel 54, lid 2, bedoelde onderzoeksprocedure is vastgesteld.
▼B
4. Het krachtens artikel 76, lid 1, onder c), van Verordening (EG) nr. 1907/2006 ingestelde Comité risicobeoordeling van het Agentschap brengt binnen achttien maanden na ontvangst van een voorstel overeenkomstig lid 1 of lid 2 daarover advies uit en stelt de betrokken partijen in de gelegenheid opmerkingen te maken. Het Agentschap zendt het advies en de eventuele opmerkingen aan de Commissie.
▼M37
5. Indien de Commissie van oordeel is dat de harmonisatie van de indeling en etikettering van de betrokken stof passend is, stelt zij overeenkomstig artikel 53 bis onverwijld, en bij voorkeur vóór het einde van het kalenderjaar volgend op de bekendmaking van het advies van het Comité risicobeoordeling, gedelegeerde handelingen vast tot wijziging van bijlage VI door te voorzien in de opneming van stoffen, samen met de bijbehorende indeling en etiketteringselementen alsook, in voorkomend geval, de specifieke concentratiegrenzen, M-factoren of acutetoxiciteitsschattingen in tabel 3 in deel 3 van bijlage VI.
Indien dit in geval van de harmonisatie van de indeling en etikettering van stoffen om dwingende redenen van urgentie vereist is, is de in artikel 53 ter neergelegde procedure van toepassing op overeenkomstig dit lid vastgestelde gedelegeerde handelingen.
6. Fabrikanten, importeurs en downstreamgebruikers die over nieuwe informatie beschikken die tot een wijziging kan leiden van de geharmoniseerde indeling en etikettering van stoffen in deel 3 van bijlage VI dienen bij de bevoegde instantie in een van de lidstaten waar de stoffen in de handel zijn gebracht een voorstel in overeenkomstig lid 2, tweede alinea.
▼M37
7. Om een dubbele beoordeling van gevaarlijke eigenschappen van stoffen te voorkomen, is de Commissie bevoegd overeenkomstig artikel 53 bis gedelegeerde handelingen vast te stellen tot wijziging van tabel 3 in deel 3 van bijlage VI bij de onderhavige verordening om:
a) uiterlijk op 11 juni 2026 stoffen op te nemen als stoffen met hormoonontregelende werking met gevolgen voor de menselijke gezondheid, categorie 1, als stoffen met hormoonontregelende werking met gevolgen voor het milieu, categorie 1, als persistent, bioaccumulerend en toxisch, of als zeer persistent, zeer bioaccumulerend, samen met de relevante indelings- en etiketteringselementen op basis van de respectieve criteria, indien uiterlijk op 11 juni 2025 deze stoffen:
i) zijn opgenomen in de in artikel 59, lid 1, van Verordening (EG) nr. 1907/2006 bedoelde lijst van in aanmerking komende stoffen omdat zij hormoonontregelende eigenschappen voor de menselijke gezondheid of het milieu hebben, of persistent, bioaccumulerend en toxisch of zeer persistent en zeer bioaccumulerend zijn,
ii) worden beschouwd als stoffen met hormoonontregelende eigenschappen, overeenkomstig punt 3.6.5 of punt 3.8.2 van bijlage II bij Verordening (EG) nr. 1107/2009, of als persistente, bioaccumulerende en toxische, of als zeer persistente en zeer bioaccumulerende stoffen, overeenkomstig punt 3.7.2 of 3.7.3 van bijlage II bij die verordening, en er uit hoofde van die verordening een besluit is genomen over de aanvraag tot goedkeuring of 
[... 2253 characters after]
```

### eu-clp-regulation-1272-2008 p-148d3023ea0bafbfadc6bcdd (context by lk-8c640d11-7b2c-4c8f-a5e3-bde730bb2c10)

```text
— de aanvraag werd ingediend in het kader van Richtlijn 98/8/EG en de beoordeling door de lidstaat overeenkomstig die richtlijn uiterlijk op 1 september 2013 werd voltooid, maar vóór die datum geen besluit over de aanvraag tot goedkeuring of verlenging van de goedkeuring werd genomen, of
— het Agentschap bij de Commissie een advies heeft ingediend op grond van artikel 75, lid 1, punt g), van Verordening (EU) nr. 528/2012 naar aanleiding van een verzoek om vast te stellen of aan de respectieve criteria is voldaan.
8. In het geval van een voorstel voor een geharmoniseerde indeling en etikettering van een groep stoffen worden die stoffen gegroepeerd op basis van een duidelijke wetenschappelijke redenering, waarbij rekening wordt gehouden met de manier waarop de beschikbare informatie de groepering van stoffen rechtvaardigt en ervoor zorgt dat de eigenschap of eigenschappen van de stoffen betrouwbaar kan of kunnen worden voorspeld aan de hand van informatie over andere stoffen in de groep.
▼B
```

### eu-clp-regulation-1272-2008 p-3cd9bb09d59659049b69704d (context by lk-a25f1709-2c90-48a5-b773-9ca730bb2c08)

```text
indien de stof als in geslachtscellen mutagene stof van categorie 2 wordt ingedeeld of er op grond van het onderzoek of de onderzoeken bij herhaalde toediening aanwijzingen zijn dat de stof hyperplasie en/of preneoplastisch letsel kan induceren.”;
c) in kolom 2 wordt de tweede alinea van punt 8.9.1 vervangen door:
„Indien de stof als in geslachtscellen mutagene stof van categorie 1A of 1B wordt ingedeeld, geldt als standaard het vermoeden dat een genotoxisch mechanisme voor kankerverwekkendheid waarschijnlijk is. In dat geval zal een test naar kankerverwekkendheid normaliter niet vereist zijn.”.
15) In bijlage XIII, punt 1.3, worden het tweede en derde streepje, vervangen door:
— „—
de stof als kankerverwekkend (categorie 1A of 1B), mutageen in geslachtscellen (categorie 1A of 1B), of giftig voor de voortplanting (categorie 1A, 1B of 2) is ingedeeld, of
—
— er andere aanwijzingen voor chronische toxiciteit zijn, zoals aangegeven door de indelingen STOT (herhaalde blootstelling), categorie 1 (oraal, dermaal, inademing van gassen/dampen, inademing van stofdeeltjes/nevel/rook) of categorie 2 (oraal, dermaal, inademing van gassen/dampen, inademing van stofdeeltjes/nevel/rook) volgens Verordening (EG) nr. 1272/2008.”.
16) In de tabel van bijlage XVII, „Benaming van de stof of van de groepen van stoffen of van het preparaat” wordt als volgt gewijzigd:
a) vermelding 3 wordt vervangen door:
„3. Vloeibare stoffen of mengsels die overeenkomstig Richtlijn 1999/45/EG als gevaarlijk worden beschouwd of waarvoor de criteria van een of meer van de volgende gevarenklassen of categorieën van bijlage I bij Verordening (EG) nr. 1272/2008 vervuld zijn:
a) de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b) de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c) gevarenklasse 4.1;
d) gevarenklasse 5.1.”;
b) vermelding 40 wordt vervangen door:
„40. Stoffen die zijn ingedeeld als ontvlambare gassen van categorie 1 of 2, ontvlambare vloeistoffen van categorie 1, 2 of 3, ontvlambare vaste stoffen van categorie 1 of 2, stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen van categorie 1, 2 of 3, pyrofore vloeistoffen van categorie 1 of pyrofore vaste stoffen van categorie 1, ongeacht of zij in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn opgenomen.”.
```

### eu-clp-regulation-1272-2008 p-3b756b376540ea2314d4a727 (cited by lk-a25f1709-2c90-48a5-b773-9ca730bb2c08, lk-a25f170a-2c90-48a5-b773-9ca730bb2c09)

```text
Artikel 59
Wijziging van Verordening (EG) Nr. 1907/2006 vanaf 1 juni 2015
Verordening (EG) nr. 1907/2006 zal met ingang van 1 juni 2015 als volgt gewijzigd worden:
1) Artikel 14, lid 2, wordt vervangen door:
„2.
De chemische veiligheidsbeoordeling overeenkomstig lid 1 is niet verplicht voor een stof die aanwezig is in een preparaat indien de concentratie van die stof in het preparaat lager is dan:
a) de ondergrens van artikel 11, lid 3, van Verordening (EG) nr. 1272/2008,
b) 0,1 gewichtsprocent (g/g) indien de stof aan de criteria in bijlage XIII van deze verordening voldoet.”.
2) Artikel 31 wordt als volgt gewijzigd:
a) lid 1, onder a), wordt vervangen door:
„a)
indien een stof of mengsel voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Verordening (EG) nr. 1272/2008; of”;
b) lid 3 wordt vervangen door:
„3.
De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:
▼C9
a) in een afzonderlijke concentratie van ≥ 1 gewichtsprocent voor niet-gasvormige mengsels en ≥ 0,2 volumeprocent voor gasvormige mengsels ten minste één stof bevat die gevaren voor de gezondheid van de mens of voor het milieu inhoudt; of
▼B
b) in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels ten minste één stof bevat die kankerverwekkend van categorie 2, giftig voor de voortplanting van categorie 1A, 1B en 2, gevoelig voor de huid categorie 1 is, effecten op of via lactatie heeft, dan wel persistent, bioaccumulerend en toxisch (PBT) is volgens de criteria van bijlage XIII, of zeer persistent en sterk bioaccumulerend (zPzB) is volgens de criteria van bijlage XIII, of om andere dan de onder a) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst,; of
c) een stof bevat waarvoor in de Gemeenschap grenzen voor de blootstelling op het werk zijn.”;
```

### eu-clp-regulation-1272-2008 p-533c4bf280d2c64e3ed39a0a (cited by lk-a25f1709-2c90-48a5-b773-9ca730bb2c08, lk-a25f170a-2c90-48a5-b773-9ca730bb2c09)

```text
c) lid 4 wordt vervangen door:
„4.
Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt.”.
3) Artikel 56, lid 6, onder b), wordt vervangen door:
„b)
onder de in artikel 11, lid 3, van Verordening (EG) nr. 1272/2008 vermelde grenzen voor indeling van het mengsel als gevaarlijk, wat betreft alle overige stoffen.”.
4) In artikel 65 worden de woorden „en Richtlijn 1999/45/EG” geschrapt.
5) Bijlage II wordt als volgt gewijzigd:
a) punt 1.1 wordt vervangen door:
„1.1. Identificatie van de stof of het mengsel
De voor de identificatie van een stof gebruikte naam moet gelijk zijn aan de naam op het etiket overeenkomstig artikel 18, lid 2, van Verordening (EG) nr. 1272/2008.
De voor de identificatie van een mengsel gebruikte naam moet gelijk zijn aan de naam op het etiket overeenkomstig artikel 18, lid 3, onder a), van Verordening (EG) nr. 1272/2008.”;
b) voetnoot 1 bij punt 3.3, onder a), eerste streepje, wordt geschrapt;
c) punt 3.6 wordt vervangen door:
„3.6 Indien het Agentschap overeenkomstig artikel 24 van Verordening (EG) nr. 1272/2008 heeft besloten dat op het etiket of het veiligheidsinformatieblad de chemische identiteit van een stof vertrouwelijk mag blijven, wordt de chemische aard daarvan omschreven in punt 3, teneinde een veilige hantering te waarborgen.
De naam op het veiligheidsinformatieblad (onder meer voor de toepassing van bovengenoemde punten 1.1, 3.2, 3.3 en 3.5), is dezelfde als die op het etiket en die welke is overeengekomen overeenkomstig de procedure van artikel 24 van Verordening (EG) nr. 1272/2008.”.
6) Bijlage VI, afdeling 4.3 wordt vervangen door:
„4.3. In voorkomend geval, specifieke concentratiegrenzen als gevolg van de toepassing van artikel 10 van Verordening (EG) nr. 1272/2008.”.
7) Bijlage XVII wordt als volgt gewijzigd:
a) in de kolom „Benaming van de stof of de groepen van stoffen of van het mengsel” van de tabel in vermelding 3 worden de woorden „die overeenkomstig Richtlijn 1999/45/EG als gevaarlijk worden beschouwd” geschrapt;
```

### eu-clp-regulation-1272-2008 p-01117a3835d78b13debedc44 (context by lk-a25f170a-2c90-48a5-b773-9ca730bb2c09)

```text
b) in de kolom „Beperkingsvoorwaarden” van de tabel wordt vermelding 28 als volgt gewijzigd:
i) punt 1, tweede streepje, wordt vervangen door:
— „—
hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens.”;
ii) punt 2, onder d), wordt vervangen door:
„d)
kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen.”.
```

### eu-clp-regulation-1272-2008 p-7fa81318c8693592641c1c14 (context by lk-a25f170f-2c90-48a5-b773-9ca730bb2c0e)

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

### eu-clp-regulation-1272-2008 p-868dfc31b3a11cf9e21e67c9 (cited by lk-a25f170f-2c90-48a5-b773-9ca730bb2c0e)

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

### eu-clp-regulation-1272-2008 p-6ae08652bf14fa74f23b7ef7 (context by lk-a25f170f-2c90-48a5-b773-9ca730bb2c0e)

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

