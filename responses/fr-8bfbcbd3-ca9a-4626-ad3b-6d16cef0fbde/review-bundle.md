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
  "seconds": 11.6,
  "detail": "run by the remote factory executor at 0fe81de033cae4fab7fdeaca4080ea97050c04c3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.7,
  "detail": "run by the remote factory executor at 0fe81de033cae4fab7fdeaca4080ea97050c04c3"
 }
]
```

## lk-86ca88fa-c347-48c8-9d8e-9efafcf48ae4

- inputSha256: `a9fe335a3cf7baac73e9e785b0e7ce49a10d294fce75b0545f3316e74abfa632`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-e8755adbb1493d1bcf56f9eb (context), eu-clp-regulation-1272-2008/p-055cdb1a735521cd9f4ec5c9 (cited), eu-clp-regulation-1272-2008/p-0043acb9c7df6ba2f5bf894b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-86ca88fa-c347-48c8-9d8e-9efafcf48ae4","kind":"definition","title":"CLP Annex VI: turpentine oil entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-055cdb1a735521cd9f4ec5c9","quote":"650-002-00-6 | terpentijn, olie | 232-350-7 | 8006-64-2 | Flam. Liq. 3 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Asp. Tox. 1 Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 Aquatic Chronic 2 | H226 H332 H312 H302 H304 H319 H315 H317 H411 | GHS02 GHS08 GHS07 GHS09 Dgr | H226 H332 H312 H302 H304 H319 H315 H317 H411"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify entry 650-002-00-6 (CAS 8006-64-2) and its listed hazard classifications; check minimum-classification asterisks.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI entries and Annex VIII wording are not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Construction use of a purchased product does not itself establish importer or downstream-user placing-on-market status. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-87dc80a0-2248-48ad-87cc-469673e90c21

- inputSha256: `4cf261a8b7a448b0b0447ad3b2481f54e3f456e8b585cd872310adf100119647`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-4600ade59813e454d9e494d6 (context), eu-clp-regulation-1272-2008/p-28fe0b25061c460bb1f0c89f (cited), eu-clp-regulation-1272-2008/p-07af55f9c637ee2429014c91 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-87dc80a0-2248-48ad-87cc-469673e90c21","kind":"definition","title":"CLP Annex VI: silver form-specific entries","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-28fe0b25061c460bb1f0c89f","quote":"047-004-00-9 | massief zilver: [deeltjesdiameter ≥ 1 mm] | 231-131-3 | 7440-22-4 | Repr. 2 STOT RE 2 | H361f H373 (zenuwstelsel) | GHS08 Wng | H361f H373 (zenuwstelsel)"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-28fe0b25061c460bb1f0c89f","quote":"047-005-00-4 | zilverpoeder: [deeltjesdiameter > 100 nm < 1 mm] | 231-131-3 | 7440-22-4 | Repr. 2 STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H361f H373 (zenuwstelsel) H400 H410 | GHS08 GHS09 Wng | H361f H373 (zenuwstelsel) H410 | | M = 10 M = 10"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-28fe0b25061c460bb1f0c89f","quote":"047-006-00-X | nanozilver: [deeltjesdiameter > 1 nm ≤ 100 nm] | 231-131-3 | 7440-22-4 | Repr. 2 STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H361f H373 (zenuwstelsel) H400 H410 | GHS08 GHS09 Wng | H361f H373 (zenuwstelsel) H410 | | M = 1 000 M = 1 000"}],"actor":{"text":"Classifier","evidenceIds":["e1","e2","e3"]},"action":{"text":"Distinguish massive silver, silver powder and nanosilver by the exact entry definitions; common CAS/EC identity is not sufficient to choose the entry.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000007

- inputSha256: `109bce7ae07691bdedade534c3aa15d677b028519819cf33312c2b0fb570a450`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context), eu-construction-products-regulation-2024-3110/p-45f6d318cd3215a1fb6ad379 (cited), eu-construction-products-regulation-2024-3110/p-03f4915929a6efd1c6d18036 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000007","kind":"reference","title":"CPR Annex I: basic works requirements are not autonomous duties","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-45f6d318cd3215a1fb6ad379","quote":"De volgende lijst van fundamentele eisen voor bouwwerken dient als basis voor de identificatie van de essentiële kenmerken van producten en voor de opstelling van normalisatieverzoeken, geharmoniseerde technische specificaties en Europese beoordelingsdocumenten."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-45f6d318cd3215a1fb6ad379","quote":"Die fundamentele eisen voor bouwwerken vormen geen verplichtingen die op de marktdeelnemers of de lidstaten rusten."}],"actor":{"text":"Product requirements assessor","evidenceIds":["e1","e2"]},"action":{"text":"Treat the Annex I basic works requirements as the basis for product essential characteristics and technical specifications, not as standalone CPR obligations on economic operators or Member States.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Annexes I, IV, V and VI are not Article 96 despite inherited navigation labels. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000008

- inputSha256: `1c5a018cbba02050d64e27de3eca06d3d59ee1209cef593a4089a653362e6b46`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-896480c431fec6334b315ba4 (context), eu-construction-products-regulation-2024-3110/p-4165880951fa00a7df63522f (cited), eu-construction-products-regulation-2024-3110/p-5236589dc87ccf647c690b31 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000008","kind":"reference","title":"CPR Annex IV 2.1: installation and maintenance safety information","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-4165880951fa00a7df63522f","quote":"de potentiële risico’s die het product en elk redelijkerwijs voorzienbaar verkeerd gebruik ervan met zich meebrengen;"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-4165880951fa00a7df63522f","quote":"aanwijzingen voor de montage, installatie en aansluiting, inclusief tekeningen, diagrammen en, indien relevant, de wijze van bevestiging aan andere producten en delen van bouwwerken;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-4165880951fa00a7df63522f","quote":"aanwijzingen voor veilige bediening en veilig onderhoud, met inbegrip van de beschermingsmaatregelen die tijdens die handelingen moeten worden getroffen;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-4165880951fa00a7df63522f","quote":"indien nodig, aanwijzingen voor de opleiding van de installateurs of gebruikers;"},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-4165880951fa00a7df63522f","quote":"informatie over wat er moet worden gedaan in geval van productgebreken of ongevallen."}],"actor":{"text":"Manufacturer preparing product information","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Capture foreseeable misuse risks, assembly and installation instructions, safe operation and maintenance measures, training instructions where necessary, and actions in case of defects or accidents.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Annex IV information content; resolve applicability through Article 22 and applicable technical specifications.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Annex IV is not Article 96 despite inherited navigation labels. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000009

- inputSha256: `5957fc948979a49e2c77c4554abe938c98682af447adfc0a1c51ca5580c763ec`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-4165880951fa00a7df63522f (context), eu-construction-products-regulation-2024-3110/p-5236589dc87ccf647c690b31 (cited), eu-construction-products-regulation-2024-3110/p-0feb32dcce5dee00c22c0c53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000009","kind":"reference","title":"CPR Annex IV 2.3: maintenance information","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-5236589dc87ccf647c690b31","quote":"een beschrijving van de afstellings- en onderhoudswerkzaamheden die de gebruikers moeten verrichten, alsook de in acht te nemen preventieve onderhoudsmaatregelen;"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-5236589dc87ccf647c690b31","quote":"het type en de frequentie van de inspecties en onderhoudswerkzaamheden die om veiligheids- en duurzaamheidsredenen vereist zijn en, waar nodig, de onderdelen die aan slijtage onderhevig zijn en de criteria voor de vervanging ervan;"}],"actor":{"text":"Manufacturer preparing product information","evidenceIds":["e1","e2"]},"action":{"text":"Include adjustments, preventive maintenance, inspection and maintenance frequency, wear components and replacement criteria where needed to preserve product performance.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Annexes I, IV, V and VI are not Article 96 despite inherited navigation labels. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000010

- inputSha256: `056f73e7c6fb92e560d1a5533478f82ca9a0457bd7d7956f97701a30257d81d7`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-4165880951fa00a7df63522f (context), eu-construction-products-regulation-2024-3110/p-5236589dc87ccf647c690b31 (cited), eu-construction-products-regulation-2024-3110/p-0feb32dcce5dee00c22c0c53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000010","kind":"reference","title":"CPR Annex IV 2.4: safe-use information","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-5236589dc87ccf647c690b31","quote":"aanwijzingen inzake de door de gebruiker te nemen beschermingsmaatregelen, waaronder, indien passend, de persoonlijke-beschermingsuitrusting waarin moet worden voorzien;"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-5236589dc87ccf647c690b31","quote":"aanwijzingen voor een veilig gebruik van het product, met inbegrip van de beschermingsmaatregelen die bij het gebruik ervan moeten worden getroffen;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-5236589dc87ccf647c690b31","quote":"informatie over wat er moet worden gedaan in geval van productgebreken of ongevallen tijdens het gebruik ervan."}],"actor":{"text":"Manufacturer preparing product information","evidenceIds":["e1","e2","e3"]},"action":{"text":"Include user protective measures, appropriate personal protective equipment where applicable, safe-use instructions and actions in case of product defects or accidents during use.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Annexes I, IV, V and VI are not Article 96 despite inherited navigation labels. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000011

- inputSha256: `a45cad08c2d1e3bc05a58cc7fb44e99b3b2010410b733a3bfc39bae9d9fac591`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-0feb32dcce5dee00c22c0c53 (context), eu-construction-products-regulation-2024-3110/p-67b3e099e26d77b4116ab1d1 (cited), eu-construction-products-regulation-2024-3110/p-a6e49c2beab3277d1fbf4abb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000011","kind":"reference","title":"CPR Annex V 1(a–d): declaration product identification","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-67b3e099e26d77b4116ab1d1","quote":"unieke identificatiecode van het producttype en, indien beschikbaar, het partij- of serienummer;"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-67b3e099e26d77b4116ab1d1","quote":"productcategorie zoals gedefinieerd in de geharmoniseerde technische specificaties of de Europese beoordelingsdocumenten;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-67b3e099e26d77b4116ab1d1","quote":"het aangegeven gebruik van het product, binnen het toepassingsgebied van de toepasselijke geharmoniseerde technische specificatie of het Europees beoordelingsdocument;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-67b3e099e26d77b4116ab1d1","quote":"de nominale afmetingen of indeling van het product;"}],"actor":{"text":"Manufacturer preparing a declaration of performance and conformity","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Capture product-type unique identification, batch or serial number if available, category, declared intended use within applicable specification or EAD, and nominal dimensions or classification.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Annexes I, IV, V and VI are not Article 96 despite inherited navigation labels. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000012

- inputSha256: `a0629c0b7a59ed8bc9a487d5c80a3a00ff8b4f19b82ef9169cd3f28e918452f7`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-67b3e099e26d77b4116ab1d1 (context), eu-construction-products-regulation-2024-3110/p-a6e49c2beab3277d1fbf4abb (cited), eu-construction-products-regulation-2024-3110/p-2d2e9cdca2c5932b7eb654b7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000012","kind":"reference","title":"CPR Annex V 1(e–h): components and prior installation","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a6e49c2beab3277d1fbf4abb","quote":"belangrijke onderdelen van het product, indien van toepassing;"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a6e49c2beab3277d1fbf4abb","quote":"geraamde gemiddelde en minimale levensduur bij het aangegeven gebruik (duurzaamheid);"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a6e49c2beab3277d1fbf4abb","quote":"eventuele varianten en hun omschrijvingen;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a6e49c2beab3277d1fbf4abb","quote":"ingeval het product eerder in een bouwwerk is geïnstalleerd, de datum en plaats van de laatste de-installatie."}],"actor":{"text":"Manufacturer preparing a declaration of performance and conformity","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Capture applicable important components, estimated average and minimum service life for declared use, variants and their descriptions, and last de-installation date and location for previously installed products.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Annexes I, IV, V and VI are not Article 96 despite inherited navigation labels. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000013

- inputSha256: `97f748b6610ee1d4cf886b800a52de8d6db6e174d749d8779c6c61f468d4cfa9`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-67b3e099e26d77b4116ab1d1 (context), eu-construction-products-regulation-2024-3110/p-a6e49c2beab3277d1fbf4abb (cited), eu-construction-products-regulation-2024-3110/p-2d2e9cdca2c5932b7eb654b7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000013","kind":"reference","title":"CPR Annex V 2: links and data carriers","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a6e49c2beab3277d1fbf4abb","quote":"Permalinks of gegevensdragers met betrekking tot het volgende, tenzij de informatie op grond van artikel 76 in het digitale productpaspoort is opgenomen:"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a6e49c2beab3277d1fbf4abb","quote":"eventuele productregistraties van de fabrikant in databanken van de Unie;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a6e49c2beab3277d1fbf4abb","quote":"indien van toepassing, informatie die overeenkomstig Verordening (EG) nr. 1907/2006 moet worden verstrekt;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a6e49c2beab3277d1fbf4abb","quote":"algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie in overeenstemming met bijlage IV."}],"actor":{"text":"Manufacturer preparing a declaration of performance and conformity","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Provide permalinks or data carriers for relevant Union product registrations, applicable REACH information and Annex IV product, use and safety information unless that information is included in the digital product passport under Article 76.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Annexes I, IV, V and VI are not Article 96 despite inherited navigation labels. Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-f2e095d4-8a61-4721-8c12-78bbf69e9a80

- inputSha256: `20fb7d540eb9caf09613ce31cb0f0585195f49eac9ed70bbafc628cbb173f7cb`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-ecb82b8362d676659ec3d81b (context), eu-clp-regulation-1272-2008/p-f3af5d321870723d883f551c (cited), eu-clp-regulation-1272-2008/p-7288f0a9fb729d8ee5017510 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f2e095d4-8a61-4721-8c12-78bbf69e9a80","kind":"definition","title":"CLP Annex VI: sulphuric acid entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f3af5d321870723d883f551c","quote":"016-020-00-8 | zwavelzuur … % | 231-639-5 | 7664-93-9 | Skin Corr. 1A | H314 | GHS05 Dgr | H314 | | Skin Corr. 1A; H314: C ≥ 15 % Skin Irrit. 2; H315: 5 % ≤ C < 15 % Eye Irrit. 2; H319: 5 % ≤ C < 15 % | B"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify sulphuric acid entry 016-020-00-8 (CAS 7664-93-9), including its Skin Corr. 1A classification; use the relevant concentration and entry notes for solutions.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-e8755adbb1493d1bcf56f9eb (context by lk-86ca88fa-c347-48c8-9d8e-9efafcf48ae4; excerpt; retrieve the complete passage with source.passages)

```text
649-512-00-1 | destillaten (aardolie), waterstofgekraakte met oplosmiddel geraffineerde lichte; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling met oplosmiddel van een destillaat van waterstofgekraakte aardoliedestillaten. Bestaat voornamelijk uit koolwaterstoffen, overwegend C18 tot en met C27, met een kooktraject van ongeveer 370 oC tot 450 oC (698 oF tot 842 oF).] | 307-010-7 | 97488-73-8 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-513-00-7 | destillaten (aardolie), met oplosmiddel geraffineerde gehydrogeneerde zware; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een gehydrogeneerd aardoliedestillaat met een oplosmiddel. Bestaat voornamelijk uit koolwaterstoffen, overwegend C19 tot en met C40, met een kooktraject van ongeveer 390 oC tot 550 oC (734 oF tot 1 022 oF).] | 307-011-2 | 97488-74-9 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-514-00-2 | smeeroliën (aardolie), C18-27-, waterstofgekraakte met oplosmiddel van was ontdane; basisolie — niet gespecifieerd; | 307-034-8 | 97488-95-4 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-515-00-8 | koolwaterstoffen, C17-30-, met waterstof behandeld met oplosmiddel gedeasfalteerd residu van de atmosferische destillatie, lichte destillatiefracties; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen als de eerste fracties uit de vacuümdestillatie van de vloeistoffen die worden verkregen bij de behandeling van een met oplosmiddel gedeasfalteerd kleverig residu met waterstof in aanwezigheid van een katalysator. Bestaat voornamelijk uit koolwaterstoffen, overwegend C17 tot en met C30, met een kooktraject van ongeveer 300 oC tot 400 oC (572 oF tot 752 oF). Vormt een voltooide olie met een viscositeit van 4 cSt bij ongeveer 100 oC (212 oF).] | 307-661-7 | 97675-87-1 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-516-00-3 | koolwaterstoffen, C17-40-, met waterstof behandeld met oplosmiddel gedeasfalteerd destillatieresidu, lichte vacuümdestillatiefracties; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen als de eerste fracties uit de vacuümdestillatie van de vloeistoffen die worden verkregen door de katalytische behandeling met waterstof van een met oplosmiddel gedeasfalteerd kleverig residu met een viscositeit van 8 cSt bij ongeveer 100 oC (212 oF). Bestaat voornamelijk uit koolwaterstoffen, overwegend C17 tot en met C40, met een kooktraject van ongeveer 300 oC tot 500 oC (592 oF tot 932 oF).] | 307-755-8 | 97722-06-0 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-517-00-9 | koolwaterstoffen, C13-27-, met oplosmiddel geëxtraheerde lichte naftenische; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door extractie van de aromaten uit een naftenisch licht destillaat met een viscositeit van 9,5 cSt bij 40 oC (104 oF). Bestaat voornamelijk uit koolwaterstoffen, overwegend C13 tot en met C27, met een kooktraject van ongeveer 240 oC tot 400 oC (464 oF tot 752 oF).] | 307-758-4 | 97722-09-3 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-518-00-4 | koolwaterstoffen, C14-29-, met oplosmiddel geëxtraheerde lichte naftenische; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door extractie van de aromaten uit een naftenisch licht destillaat met een viscositeit van 16 cSt bij 40 oC (104 oF). Bestaat voornamelijk uit koolwaterstoffen, overwegend C14 tot en met C29, met een kooktraject van ongeveer 250 oC tot 425 oC (482 oF tot 797 oF).] | 307-760-5 | 97722-10-6 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-519-00-X | koolwaterstoffen, C27-42-, gedearomatiseerd; basisolie — niet gespecifieerd; | 308-131-8 | 97862-81-2 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-520-00-5 | koolwaterstoffen, C17-30-, met waterstof behandelde destillaten, lichte destillatiefracties; basisolie — niet gespecifieerd; | 308-132-3 | 97862-82-3 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-521-00-0 | koolwaterstoffen, C27-45-, naftenische vacuümdestillatie-; basisolie — niet gespecifieerd; | 308-133-9 | 97862-83-4 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-522-00-6 | koolwaterstoffen, C27-45-, gedearomatiseerd; basisolie — niet gespecifieerd; | 308-287-7 | 97926-68-6 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-523-00-1 | koolwaterstoffen, C20-58-, met waterstof behandeld; basisolie — niet gespecifieerd; | 308-289-8 | 97926-70-0 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-524-00-7 | koolwaterstoffen, C27-42-, naftenisch; basisolie — niet gespecifieerd; | 308-290-3 | 97926-71-1 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-525-00-2 | residuoliën (aardolie), behandeld met koolstof en met oplosmiddel van was ontdaan; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van met oplosmiddel van was ontdane residuoliën uit aardolie met geactiveerde kool teneinde sporen van polaire bestanddelen en onzuiverheden te verwijderen.] | 309-710-8 | 100684-37-5 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-526-00-8 | residuoliën (aardolie), behandeld met klei en met oplosmiddel van was ontdaan; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van met oplosmiddel van was ontdane residuoliën uit aardolie met bleekaarde teneinde sporen van polaire bestanddelen en onzuiverheden te verwijderen.] | 309-711-3 | 100684-38-6 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-527-00-3 | smeeroliën (aardolie), C>25, met oplosmiddel geëxtraheerd, gedeasfalteerd, van was ontdaan, gehydrogeneerd; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door oplosmiddelextractie en hydrogenering van vacuümdestillatieresiduen. Bestaat voornamelijk uit koolwaterstoffen, overwegend groter dan C25
[... 2111 more characters]
```

### eu-clp-regulation-1272-2008 p-055cdb1a735521cd9f4ec5c9 (cited by lk-86ca88fa-c347-48c8-9d8e-9efafcf48ae4; excerpt; retrieve the complete passage with source.passages)

```text
[... 8746 characters before]
del-, behandeld met koolstof; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt verkregen door oplosmiddelextractie van lichte vacuümgasolie uit aardolie, behandeld met geactiveerde kool teneinde sporen van polaire bestanddelen en onzuiverheden te verwijderen. Bestaat voornamelijk uit aromatische koolwaterstoffen, overwegend C13 tot en met C30.] | 309-674-3 | 100684-04-6 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-548-00-8 | extracten (aardolie), lichte vacuümgasolie oplosmiddel-, behandeld met klei; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt verkregen door oplosmiddelextractie van lichte vacuümgasoliën uit aardolie, behandeld met bleekaarde teneinde sporen van polaire bestanddelen en onzuiverheden te verwijderen. Bestaat voornamelijk uit aromatische koolwaterstoffen, overwegend C13 tot en met C30.] | 309-675-9 | 100684-05-7 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-549-00-3 | bezinkselolie (aardolie); bezinkselolie; [een complexe verzameling koolwaterstoffen die wordt verkregen als de oliefractie uit een oplosmiddel-olieverwijderings- of een wasuitzwetingsproces. Bestaat voornamelijk uit vertakte koolwaterstoffen, overwegend C20 tot en met C50.] | 265-171-8 | 64742-67-2 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-550-00-9 | bezinkselolie (aardolie), met waterstof behandeld; bezinkselolie | 295-394-6 | 92045-12-0 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
650-002-00-6 | terpentijn, olie | 232-350-7 | 8006-64-2 | Flam. Liq. 3 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Asp. Tox. 1 Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 Aquatic Chronic 2 | H226 H332 H312 H302 H304 H319 H315 H317 H411 | GHS02 GHS08 GHS07 GHS09 Dgr | H226 H332 H312 H302 H304 H319 H315 H317 H411
```

### eu-clp-regulation-1272-2008 p-0043acb9c7df6ba2f5bf894b (context by lk-86ca88fa-c347-48c8-9d8e-9efafcf48ae4)

```text
650-003-00-1 | fenson (ISO); 4-chloorfenylbenzeensulfonaat; | 201-274-6 | 80-38-6 | Acute Tox. 4 * Eye Irrit. 2 Aquatic Chronic 2 | H302 H319 H411 | GHS07 GHS09 Wng | H302 H319 H411
650-004-00-7 | norbormide (ISO); 5-(α-hydroxy-α-2-pyridylbenzyl)-7-(α-2-pyridylbenzylideen)bicyclo[2.2.1]hept-5-een-2,3-dicarboximide | 213-589-6 | 991-42-4 | Acute Tox. 4 * | H302 | GHS07 Wng | H302
650-005-00-2 | (2R,6aS,12aS)-1,2,6,6a,12,12a-hexahydro-2-isopropenyl-8,9-dimethoxychromeno[3,4-b]furo[2,3-h]chromeen-6-on, rotenon | 201-501-9 | 83-79-4 | Acute Tox. 3 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H301 H319 H335 H315 H400 H410 | GHS06 GHS09 Dgr | H301 H319 H335 H315 H410
650-006-00-8 | benquinox (ISO); p-benzochinon-1-benzoylhydrazon-4-oxim | 207-807-9 | 495-73-8 | Acute Tox. 3 * Acute Tox. 4 * | H301 H312 | GHS06 Dgr | H301 H312
650-007-00-3 | chloordimeform (ISO); N2-(4-chloor-o-tolyl)-N 1,N 1-dimethylformamidine | 228-200-5 | 6164-98-3 | Carc. 2 Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H351 H312 H302 H400 H410 | GHS08 GHS07 GHS09 Wng | H351 H312 H302 H410
650-008-00-9 | drazoxolon (ISO); 4-(2-chloorfenylhydrazon)-3-methyl-5-isoxazolon | 227-197-8 | 5707-69-7 | Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H301 H400 H410 | GHS06 GHS09 Dgr | H301 H410
650-009-00-4 | chloordimeform-hydrochloride; N'-(4-chloor-o-tolyl)-N,N-dimethylformamidine-monohydrochloride; N2-(4-chloor-o-tolyl)-N 1,N 1-dimethylformamidine-hydrochloride | 243-269-1 | 19750-95-9 | Carc. 2 Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H351 H302 H400 H410 | GHS08 GHS07 GHS09 Wng | H351 H302 H410
650-010-00-X | benzyl violet 4B; α-[4-(4-dimethylamino-α-{4-[ethyl(3-natriosulfonato-benzyl)amino] fenyl}benzylideen)cyclohexa-2,5-diënylideen(ethyl)ammonio]tolueen-3-sulfonaat | 216-901-9 | 1694-09-3 | Carc. 2 | H351 | GHS08 Wng | H351
650-012-00-0 | erioniet | — | 12510-42-8 | Carc. 1A | H350 | GHS08 Dgr | H350
650-013-00-6 | asbest | — — — — — — — | 12001-28-4 132207-32-0 12172-73-5 77536-66-4 77536-68-6 77536-67-5 12001-29-5 | Carc. 1A STOT RE 1 | H350 H372 ** | GHS08 Dgr | H350 H372 **
650-014-00-1 | diëthyl-2,4-dihydroxycyclodisiloxaan-2,4-diylbis(trimethyleen)difosfonaat, tetranatriumzout, reactieproducten met dinatriummetasilicaat | 401-770-4 | — | Skin Corr. 1B Acute Tox. 4 * | H314 H302 | GHS05 GHS07 Dgr | H314 H302
650-015-00-7 | pijnhars; colofonium | 232-475-7 232-484-6 277-299-1 | 8050-09-7 8052-10-6 73138-82-6 | Skin Sens. 1 | H317 | GHS07 Wng | H317
650-016-00-2 | minerale wol, tenzij elders in deze bijlage vermeld; [kunstmatige (silicaat)glasvezels met een willekeurige oriëntatie en een gehalte aan alkali- en aardalkalioxiden (Na2O + K2O + CaO + MgO + BaO) van meer dan 18 gewichtsprocent] | — | — | Carc. 2 | H351 | GHS08 Wng | H351 | | | AQR
650-017-00-8 | vuurvaste keramische vezels, vezels voor speciale toepassingen, tenzij elders in deze bijlage vermeld; [kunstmatige (silicaat)glasvezels met een willekeurige oriëntatie en een gehalte aan alkali- en aardalkalioxiden (Na2O + K2O + CaO + MgO + BaO) van ten hoogste 18 gewichtsprocent] | — | — | Carc. 1B | H350i | GHS08 Dgr | H350i | | | AR
650-018-00-3 | reactieproduct van: acetofenon, formaldehyde, cyclohexylamine, methanol en azijnzuur | 406-230-1 | — | Flam. Liq. 3 Carc. 2 Skin Corr. 1B Acute Tox. 4 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H226 H351 H314 H332 H317 H400 H410 | GHS02 GHS08 GHS05 GHS07 GHS09 Dgr | H226 H351 H314 H332 H317 H410
650-031-00-4 | bis(4-hydroxy-N-methylanilinium)sulfaat | 200-237-1 | 55-55-0 | Acute Tox. 4 * STOT RE 2 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H373 ** H317 H400 H410 | GHS08 GHS07 GHS09 Wng | H302 H373 ** H317 H410
▼M15
650-032-00-X | cyproconazool (ISO); (2RS,3RS;2RS,3SR)-2-(4-chloorfenyl)-3-cyclopropyl-1-(1H-1,2,4-triazool-1-yl)butaan-2-ol | — | 94361-06-5 | Repr. 1B Acute Tox. 3 STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H360D H301 H373 (lever) H400 H410 | GHS08 GHS06 GHS09 Dgr | H360D H301 H373 (lever) H410 | | M = 10 M = 1
▼M1 —————
▼M16
```

### eu-clp-regulation-1272-2008 p-4600ade59813e454d9e494d6 (context by lk-87dc80a0-2248-48ad-87cc-469673e90c21)

```text
034-001-00-2 | seleen | 231-957-4 | 7782-49-2 | Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Chronic 4 | H331 H301 H373 ** H413 | GHS06 GHS08 Dgr | H331 H301 H373 ** H413
034-002-00-8 | seleenverbindingen met uitzondering van cadmiumsulfoselenide, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H331 H301 H373** H400 H410 | GHS06 GHS08 GHS09 Dgr | H331 H301 H373** H410 | | | A
034-003-00-3 | natriumseleniet | 233-267-9 | 10102-18-8 | Acute Tox. 2 * Acute Tox. 3 * Skin Sens. 1 Aquatic Chronic 2 | H300 H331 H317 H411 | GHS06 GHS09 Dgr | H300 H331 H317 H411 | EUH031
035-001-00-5 | broom | 231-778-1 | 7726-95-6 | Acute Tox. 2 * Skin Corr. 1A Aquatic Acute 1 | H330 H314 H400 | GHS06 GHS05 GHS09 Dgr | H330 H314 H400
035-002-00-0 | waterstofbromide | 233-113-0 | 10035-10-6 | Press. Gas Skin Corr. 1A STOT SE 3 | H314 H335 | GHS04 GHS05 GHS07 Dgr | H314 H335 | | | U
035-002-01-8 | waterstofbromideoplossing … % | — | — | Skin Corr. 1B STOT SE 3 | H314 H335 | GHS05 GHS07 Dgr | H314 H335 | | Skin Corr. 1B; H314: C ≥ 40 % Skin Irrit. 2; H315: 10 % ≤ C < 40 % Eye Irrit. 2; H319: 10 % ≤ C < 40 % STOT SE 3; H335: C ≥ 10 % | B
035-003-00-6 | kaliumbromaat | 231-829-8 | 7758-01-2 | Ox. Sol. 1 Carc. 1B Acute Tox. 3 * | H271 H350 H301 | GHS03 GHS06 GHS08 Dgr | H271 H350 H301
035-004-00-1 | 2-hydroxyethylammoniumperbromide | 407-440-6 | — | Ox. Sol. 2 **** Acute Tox. 4 * Skin Corr. 1A Skin Sens. 1 Aquatic Acute 1 | H272 H302 H314 H317 H400 | GHS03 GHS05 GHS07 GHS09 Dgr | H272 H302 H314 H317 H400
▼M31
035-005-00-7 | ammoniumbromide | 235-183-8 | 12124-97-9 | Repr. 1B Lact. STOT SE 3 STOT RE 1 Eye Irrit. 2 | H360FD H362 H336 H372 (zenuwstelsel) H319 | GHS08 GHS07 Dgr | H360FD H362 H336 H372 (zenuwstelsel) H319
▼M16
040-001-00-3 | zirkoniumpoeder (pyrofoor) | 231-176-9 | 7440-67-7 | Water-react. 1 Pyr. Sol. 1 | H260 H250 | GHS02 Dgr | H260 H250 | | | T
040-002-00-9 | zirkoniumpoeder, droog (niet-pyrofoor) | — | — | Self-heat. 1 | H251 | GHS02 Dgr | H251 | | | T
040-003-00-4 | reactieproduct van 3,5-di-tert-butylsalicylzuur en zirkoniumoxychloride, gedehydreerd, basisch Zr: DTBS = 1,0: 1,0 tot en met 1.0: 1,5 | 430-610-6 | 226996-19-6 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
042-001-00-9 | molybdeentrioxide | 215-204-7 | 1313-27-5 | Carc. 2 Eye Irrit. 2 STOT SE 3 | H351 H319 H335 | GHS08 GHS07 Wng | H351 H319 H335
042-002-00-4 | tetrakis(dimethylditetradecylammonium)hexa-μ-oxotetra-μ3-oxodi-μ5-oxotetradecaoxoöctamolybdaat(4–) | 404-760-8 | 117342-25-3 | Acute Tox. 3 * Eye Dam. 1 | H331 H318 | GHS06 GHS05 Dgr | H331 H318
042-003-00-X | tetrakis(trimethylhexadecylammonium)hexa-μ-oxotetra-μ3-oxodi-μ5-oxotetradecaoxoöctamolybdaat(4–) | 404-860-1 | 116810-46-9 | Flam. Sol. 1 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H228 H318 H400 H410 | GHS02 GHS05 GHS09 Dgr | H228 H318 H410 | | | T
042-004-00-5 | reactieproduct van ammoniummolybdaat en C12-C24-gediëthoxyleerd alkylamine (1:5-1:3) | 412-780-3 | — | Skin Irrit. 2 Skin Sens. 1 Aquatic Chronic 2 | H315 H317 H411 | GHS07 GHS09 Wng | H315 H317 H411
042-005-00-0 | reactiemassa van: mono- en diglycerolen van canolaolie; canolaoliezuuramide van N-[3-(tridecyloxy)propyl]-1,3-propaandiamine, vertakt N,N-diorganodithiocarbamaatmolybdeencomplex | 434-240-6 | — | Skin Sens. 1 Aquatic Chronic 2 | H317 H411 | GHS07 GHS09 Wng | H317 H411
046-001-00-X | tetraämminepalladium(II)waterstofcarbonaat | 425-270-0 | 134620-00-1 | Acute Tox. 4 * STOT RE 2 * Eye Dam. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H373** H318 H317 H400 H410 | GHS05 GHS08 GHS07 GHS09 Dgr | H302 H373** H318 H317 H410
```

### eu-clp-regulation-1272-2008 p-28fe0b25061c460bb1f0c89f (cited by lk-87dc80a0-2248-48ad-87cc-469673e90c21)

```text
047-001-00-2 | zilvernitraat | 231-853-9 | 7761-88-8 | Ox. Sol. 2 Skin Corr. 1B Aquatic Acute 1 Aquatic Chronic 1 | H272 H314 H400 H410 | GHS03 GHS05 GHS09 Dgr | H272 H314 H410
047-002-00-8 | polyfosforzuur, koper-, natrium-, magnesium-, calcium-, zilver- en zinkzout | 416-850-4 | — | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
▼M15
047-003-00-3 | zilverzinkzeoliet (zeoliet, type LTA, oppervlakte gewijzigd met zilver- en zinkionen) [Deze rubriek betreft zeoliet van het type LTA (Linde-type A) waarvan de oppervlakte is gewijzigd met zowel zilver- als zinkionen met de gehalten Ag+ 0,5 % — 6 %, Zn2 + 5 % — 16 %, en eventueel met fosfor, NH4+, mg2+ en/of Ca2+, telkens < 3 %] | — | 130328-20-0 | Repr. 2 Skin Irrit. 2 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H361d H315 H318 H400 H410 | GHS08 GHS05 GHS09 Dgr | H361d H315 H318 H410 | | M = 100 M = 100
▼M36
047-004-00-9 | massief zilver: [deeltjesdiameter ≥ 1 mm] | 231-131-3 | 7440-22-4 | Repr. 2 STOT RE 2 | H361f H373 (zenuwstelsel) | GHS08 Wng | H361f H373 (zenuwstelsel)
047-005-00-4 | zilverpoeder: [deeltjesdiameter > 100 nm < 1 mm] | 231-131-3 | 7440-22-4 | Repr. 2 STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H361f H373 (zenuwstelsel) H400 H410 | GHS08 GHS09 Wng | H361f H373 (zenuwstelsel) H410 | | M = 10 M = 10
047-006-00-X | nanozilver: [deeltjesdiameter > 1 nm ≤ 100 nm] | 231-131-3 | 7440-22-4 | Repr. 2 STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H361f H373 (zenuwstelsel) H400 H410 | GHS08 GHS09 Wng | H361f H373 (zenuwstelsel) H410 | | M = 1 000 M = 1 000
▼M16
048-001-00-5 | cadmiumverbindingen met uitzondering van cadmiumsulfoselenide (xCdS.yCdSe), van reactiemassa van cadmiumsulfide met zinksulfide (xCdS.yZnS) en van reactiemassa van cadmiumsulfide met kwiksulfide (xCdS.yHgS), tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H332 H312 H302 H400 H410 | GHS07 GHS09 Wng | H332 H312 H302 H410 | | * | A1
048-002-00-0 | cadmium (niet-pyrofoor); [1] cadmiumoxide (niet-pyrofoor) [2] | 231-152-8 [1] 215-146-2 [2] | 7440-43-9 [1] 1306-19-0 [2] | Carc. 1B Muta. 2 Repr. 2 Acute Tox. 2 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H341 H361fd H330 H372 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H350 H341 H361fd H330 H372 ** H410
048-003-00-6 | cadmiumdiformiaat; cadmiumformiaat | 224-729-0 | 4464-23-7 | Acute Tox. 3 * Acute Tox. 3 * Carc. 2 STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H301 H351 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H331 H301 H351 H373 ** H410 | | * STOT RE 2; H373: C ≥0,25 %
048-004-00-1 | cadmiumcyanide | 208-829-1 | 542-83-6 | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * Carc. 2 STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H310 H300 H351 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H330 H310 H300 H351 H373 ** H410 | EUH032 | STOT RE 2; H373: C ≥0,1 % EUH032:C≥1 %
048-005-00-7 | cadmiumhexafluorosilicaat(2–); cadmiumfluorosilica | 241-084-0 | 17010-21-8 | Acute Tox. 3 * Acute Tox. 3 * Carc. 2 STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H301 H351 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H331 H301 H351 H373 ** H410 | | * STOT RE 2; H373: C ≥0,1 %
048-006-00-2 | cadmiumfluoride | 232-222-0 | 7790-79-6 | Carc. 1B Muta. 1B Repr. 1B Acute Tox. 2 * Acute Tox. 3 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H340 H360FD H330 H301 H372 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H350 H340 H360FD H330 H301 H372 ** H410 | | Carc. 1B; H350: C ≥ 0,01 % * oral STOT RE 1; H372: C ≥ 7 % STOT RE 2: 0,1 % ≤ C <7 %
048-007-00-8 | cadmiumjodide | 232-223-6 | 7790-80-9 | Acute Tox. 3 * Acute Tox. 3 * Carc. 2 STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H301 H351 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H331 H301 H351 H373 ** H410 | | * STOT RE 2; H373: C ≥ 0,1 %
048-008-00-3 | cadmiumchloride | 233-296-7 | 10108-64-2 | Carc. 1B Muta. 1B Repr. 1B Acute Tox. 2 * Acute Tox. 3 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H340 H360FD H330 H301 H372 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H350 H340 H360FD H330 H301 H372 ** H410 | | Carc. 1B; H350: C ≥ 0,01 % * oral STOT RE 1; H372: C ≥ 7 % STOT RE 2; H373: 0,1 % ≤ C < 7 %
048-009-00-9 | cadmiumsulfaat | 233-331-6 | 10124-36-4 | Carc. 1B Muta. 1B Repr. 1B Acute Tox. 2 * Acute Tox. 3 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H340 H360FD H330 H301 H372 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H350 H340 H360FD H330 H301 H372 ** H410 | | Carc. 1B; H350: C ≥ 0,01 % * oral STOT RE 1; H372: C ≥ 7 % STOT RE 2; H373 0,1 % ≤ C < 7 %
048-010-00-4 | cadmiumsulfide | 215-147-8 | 1306-23-6 | Carc. 1B Muta. 2 Repr. 2 STOT RE 1 Acute Tox. 4 * Aquatic Chronic 4 | H350 H341 H361fd H372 ** H302 H413 | GHS08 GHS07 Dgr | H350 H341 H361fd H372 ** H302 H413 | | * STOT RE 1; H372: C ≥ 10 % STOT RE 2; H373: 0,1 % ≤ C < 10 % | 1
048-011-00-X | cadmium (pyrofoor) | 231-152-8 | 7440-43-9 | Pyr. Sol. 1 Carc. 1B Muta. 2 Repr. 2 Acute Tox. 2 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H250 H350 H341 H361fd H330 H372 ** H400 H410 | GHS02 GHS06 GHS08 GHS09 Dgr | H250 H350 H341 H361fd H330 H372 ** H410
```

### eu-clp-regulation-1272-2008 p-07af55f9c637ee2429014c91 (context by lk-87dc80a0-2248-48ad-87cc-469673e90c21)

```text
▼M15
048-012-00-5 | cadmiumcarbonaat | 208-168-9 | 513-78-0 | Carc. 1B Muta. 1B Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H340 H332 H312 H302 H372 (nier, bot) H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H340 H332 H312 H302 H372 (nier, bot) H410 | | | A1
048-013-00-0 | cadmiumhydroxide; cadmiumdihydroxide | 244-168-5 | 21041-95-2 | Carc. 1B Muta. 1B Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H340 H332 H312 H302 H372 (nier, bot) H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H340 H332 H312 H302 H372 (nier, bot) H410 | | | A1
048-014-00-6 | cadmiumnitraat; cadmiumdinitraat | 233-710-6 | 10325-94-7 | Carc. 1B Muta. 1B Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H340 H332 H312 H302 H372 (nier, bot) H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H340 H332 H312 H302 H372 (nier, bot) H410 | | Carc. 1B; H350: C ≥ 0,01 % | A1
▼M16
050-001-00-5 | tintetrachloride; tin(IV)chloride | 231-588-9 | 7646-78-8 | Skin Corr. 1B Aquatic Chronic 3 | H314 H412 | GHS05 Dgr | H314 H412 | | STOT SE 3; H335:C≥5 %
050-002-00-0 | cyhexatin (ISO); hydroxytricyclohexylstannaan; tri(cyclohexyl)tinhydroxide | 236-049-1 | 13121-70-5 | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H332 H312 H302 H400 H410 | GHS07 GHS09 Wng | H332 H312 H302 H410 | | M=1000
050-003-00-6 | fentin-acetaat (ISO); trifenyltinacetaat | 212-984-0 | 900-95-8 | Carc. 2 Repr. 2 Acute Tox. 2 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 1 STOT SE 3 Skin Irrit. 2 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H351 H361d*** H330 H311 H301 H372** H335 H315 H318 H400 H410 | GHS06 GHS05 GHS08 GHS09 Dgr | H351 H361d*** H330 H311 H301 H372** H335 H315 H318 H410 | | M=10
050-004-00-1 | fentin-hydroxide (ISO); trifenyltinhydroxide | 200-990-6 | 76-87-9 | Carc. 2 Repr. 2 Acute Tox. 2 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 1 STOT SE 3 Skin Irrit. 2 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H351 H361d*** H330 H311 H301 H372** H335 H315 H318 H400 H410 | GHS06 GHS05 GHS08 GHS09 Dgr | H351 H361d*** H330 H311 H301 H372** H335 H315 H318 H410 | | M=10
050-005-00-7 | trimethyltinverbindingen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H310 H300 H400 H410 | GHS06 GHS09 Dgr | H330 H310 H300 H410 | | * | A1
050-006-00-2 | triëthyltinverbindingen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H310 H300 H400 H410 | GHS06 GHS09 Dgr | H330 H310 H300 H410 | | * | A1
050-007-00-8 | tripropyltinverbindingen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H311 H301 H400 H410 | GHS06 GHS09 Dgr | H331 H311 H301 H410 | | * | A1
▼M11
050-008-00-3 | tributyltinverbindingen, met uitzondering van de elders in deze bijlage met name genoemde | — | — | Repr. 1B Acute tox. 3 Acute tox. 4* STOT RE 1 Huidirrit. 2 Oogirrit. 2 Aquatisch acuut 1 Aquatisch chronisch 1 | H360FD H301 H312 H372** H315 H319 H400 H410 | GHS08 GHS06 GHS09 Dgr | H360FD H301 H312 H372** H315 H319 H410 | | * STOT RE 1; H372: C ≥ 1 % STOT RE 2; H373: 0,25 % ≤ C < 1 % Huidirrit. 2; H315: C ≥ 1 % Oogirrit. 2; H319: C ≥ 1 % M = 10 | A 1
▼M16
050-009-00-9 | fluortripentylstannaan; [1] hexapentyldistannoxaan [2] | 243-546-7 [1] 247-143-7 [2] | 20153-49-5 [1] 25637-27-8 [2] | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H332 H312 H302 H400 H410 | GHS07 GHS09 Wng | H332 H312 H302 H410 | | * | 1
050-010-00-4 | fluortrihexylstannaan | 243-547-2 | 20153-50-8 | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H332 H312 H302 H400 H410 | GHS07 GHS09 Wng | H332 H312 H302 H410 | | * | 1
050-011-00-X | trifenyltinverbindingen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H311 H301 H400 H410 | GHS06 GHS09 Dgr | H331 H311 H301 H410 | | * M=100 | A1
050-012-00-5 | tetracyclohexylstannaan; [1] chloortricyclohexylstannaan; [2] butyltricyclohexylstannaan [3] | 215-910-5 [1] 221-437-5 [2] 230-358-5 [3] | 1449-55-4 [1] 3091-32-5 [2] 7067-44-9 [3] | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H332 H312 H302 H400 H410 | GHS07 GHS09 Wng | H332 H312 H302 H410 | | * | A1
050-013-00-0 | trioctyltinverbindingen, tenzij elders in deze bijlage vermeld | — | — | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Chronic 4 | H319 H335 H315 H413 | GHS07 Wng | H319 H335 H315 H413 | | Skin Irrit. 2; H315: C ≥ 1 % Eye Irrit.2; H319: C ≥ 1 % STOT SE 3; H335: C ≥ 1 % | A1
```

### eu-construction-products-regulation-2024-3110 p-a15a9059c4e1af7f0f0083fe (context by lk-891cfb40-5a92-49f9-ae0c-000000000007; excerpt; retrieve the complete passage with source.passages)

```text
(9) Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad van 25 oktober 2012 betreffende Europese normalisatie, tot wijziging van de Richtlijnen 89/686/EEG en 93/15/EEG van de Raad alsmede de Richtlijnen 94/9/EG, 94/25/EG, 95/16/EG, 97/23/EG, 98/34/EG, 2004/22/EG, 2007/23/EG, 2009/23/EG en 2009/105/EG van het Europees Parlement en de Raad en tot intrekking van Beschikking 87/95/EEG van de Raad en Besluit nr. 1673/2006/EG van het Europees Parlement en de Raad (PB L 316 van 14.11.2012, blz. 12).
(10) Besluit nr. 768/2008/EG van het Europees Parlement en de Raad van 9 juli 2008 betreffende een gemeenschappelijk kader voor het verhandelen van producten en tot intrekking van Besluit 93/465/EEG van de Raad (PB L 218 van 13.8.2008, blz. 82).
(11) Richtlijn 89/106/EEG van de Raad van 21 december 1988 betreffende de onderlinge aanpassing van de wettelijke en bestuursrechtelijke bepalingen der lidstaten inzake voor de bouw bestemde producten (PB L 40 van 11.2.1989, blz. 12).
(12) Verordening (EU) 2024/1781 van het Europees Parlement en de Raad van 13 juni 2024 betreffende de totstandbrenging van een kader voor het vaststellen van vereisten inzake ecologisch ontwerp voor duurzame producten, tot wijziging van Richtlijn (EU) 2020/1828 en Verordening (EU) 2023/1542, en tot intrekking van Richtlijn 2009/125/EG (PB L, 2024/1781, 28.6.2024, ELI: http://data.europa.eu/eli/reg/2024/1781/oj).
(13) Richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot intrekking van een aantal richtlijnen (PB L 312 van 22.11.2008, blz. 3).
(14) Verordening (EG) nr. 765/2008 van het Europees Parlement en de Raad van 9 juli 2008 tot vaststelling van de eisen inzake accreditatie en tot intrekking van Verordening (EEG) nr. 339/93 (PB L 218 van 13.8.2008, blz. 30).
(15) Verordening (EU) 2019/1020 van het Europees Parlement en de Raad van 20 juni 2019 betreffende markttoezicht en conformiteit van producten en tot wijziging van Richtlijn 2004/42/EG en de Verordeningen (EG) nr. 765/2008 en (EU) nr. 305/2011 (PB L 169 van 25.6.2019, blz. 1).
(16) Verordening (EU) 2023/988 van het Europees Parlement en de Raad van 10 mei 2023 inzake algemene productveiligheid, tot wijziging van Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad en Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad, en tot intrekking van Richtlijn 2001/95/EG van het Europees Parlement en de Raad en Richtlijn 87/357/EEG van de Raad (PB L 135 van 23.5.2023, blz. 1).
(17) PB L 123 van 12.5.2016, blz. 1.
(18) Verordening (EU) 2024/2748 van het Europees Parlement en de Raad van 9 oktober 2024 tot wijziging van de Verordeningen (EU) nr. 305/2011, (EU) 2016/424, (EU) 2016/425, (EU) 2016/426, (EU) 2023/988 en (EU) 2023/1230 inzake noodprocedures voor conformiteitsbeoordeling, vermoeden van conformiteit, vaststelling van gemeenschappelijke specificaties en markttoezicht in geval van noodsituaties op de interne markt (PB L, 2024/2748, 8.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2748/oj).
(19) Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad van 16 februari 2011 tot vaststelling van de algemene voorschriften en beginselen die van toepassing zijn op de wijze waarop de lidstaten de uitoefening van de uitvoeringsbevoegdheden door de Commissie controleren (PB L 55 van 28.2.2011, blz. 13).
(20) Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG (PB L 257 van 28.8.2014, blz. 73).
(21) Richtlijn 2014/33/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake liften en veiligheidscomponenten voor liften (PB L 96 van 29.3.2014, blz. 251).
(22) Richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad van 16 december 2020 betreffende de kwaliteit van voor menselijke consumptie bestemd water (PB L 435 van 23.12.2020, blz. 1).
(23) Aanbeveling 2003/361/EG van de Commissie van 6 mei 2003 betreffende de definitie van kleine, middelgrote en micro-ondernemingen (PB L 124 van 20.5.2003, blz. 36).
(24) Verordening (EU) 2024/2747 van het Europees Parlement en de Raad van 9 oktober 2024 tot vaststelling van een kader van maatregelen in verband met noodsituaties op de interne markt en met de veerkracht van de interne markt en tot wijziging van Verordening (EG) nr. 2679/98 van de Raad (Verordening inzake noodsituaties op de interne markt en veerkracht van de interne markt) (PB L, 2024/2747, 8.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2747/oj).
(25) Verordening (EU) 2018/1724 van het Europees Parlement en de Raad van 2 oktober 2018 tot oprichting van één digitale toegangspoort voor informatie, procedures en diensten voor ondersteuning en probleemoplossing en houdende wijziging van Verordening (EU) nr. 1024/2012 (PB L 295 van 21.11.2018, blz. 1).
(26) Richtlijn (EU) 2015/1535 van het Europees Parlement en de Raad van 9 september 2015 betreffende een informatieprocedure op het gebied van technische voorschriften en regels betreffende de diensten van de informatiemaatschappij (PB L 241 van 17.9.2015, blz. 1).
(27) Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie (PB L 396 van 30.12.2006, blz. 1).
(28) Verordening (EU) 2022/2065 van het Europees Parlement en de Raad van 19 oktober 2022 betreffende een een
[... 144 more characters]
```

### eu-construction-products-regulation-2024-3110 p-45f6d318cd3215a1fb6ad379 (cited by lk-891cfb40-5a92-49f9-ae0c-000000000007)

```text
(29) Verordening (EU) 2019/515 van het Europees Parlement en de Raad van 19 maart 2019 betreffende de wederzijdse erkenning van goederen die in een andere lidstaat rechtmatig in de handel zijn gebracht en tot intrekking van Verordening (EG) nr. 764/2008 (PB L 91 van 29.3.2019, blz. 1).
(30) Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (Algemene verordening gegevensbescherming) (PB L 119 van 4.5.2016, blz. 1).
(31) Richtlijn (EU) 2016/943 van het Europees Parlement en de Raad van 8 juni 2016 betreffende de bescherming van niet-openbaar gemaakte knowhow en bedrijfsinformatie (bedrijfsgeheimen) tegen het onrechtmatig verkrijgen, gebruiken en openbaar maken daarvan (PB L 157 van 15.6.2016, blz. 1).
(32) Richtlijn 2014/24/EU van het Europees Parlement de Raad van 26 februari 2014 betreffende het plaatsen van overheidsopdrachten en tot intrekking van Richtlijn 2004/18/EG (PB L 94 van 28.3.2014, blz. 65).
(33) Richtlijn 2014/25/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende het plaatsen van opdrachten in de sectoren water- en energievoorziening, vervoer en postdiensten en houdende intrekking van Richtlijn 2004/17/EG (PB L 94 van 28.3.2014, blz. 243).
(34) Verordening (EG) nr. 66/2010 van het Europees Parlement en de Raad van 25 november 2009 betreffende de EU-milieukeur (PB L 27 van 30.1.2010, blz. 1).
BIJLAGE I
Fundamentele eisen voor bouwwerken
De volgende lijst van fundamentele eisen voor bouwwerken dient als basis voor de identificatie van de essentiële kenmerken van producten en voor de opstelling van normalisatieverzoeken, geharmoniseerde technische specificaties en Europese beoordelingsdocumenten.
Die fundamentele eisen voor bouwwerken vormen geen verplichtingen die op de marktdeelnemers of de lidstaten rusten.
Bij de beoogde levensduur in verband met de fundamentele eisen voor bouwwerken wordt rekening gehouden met het waarschijnlijke effect van de klimaatverandering.
1. Structurele integriteit van bouwwerken
Bouwwerken en de relevante delen ervan worden zodanig ontworpen, gebouwd, gebruikt, onderhouden en ontmanteld of gesloopt dat alle relevante belastingen en combinaties ervan op een veilige manier worden ondersteund en naar de grond worden overgebracht zonder dat dat leidt tot verbuigingen of vervormingen van enig deel van de bouwwerken of verplaatsing van de grond waardoor de duurzaamheid, structurele weerstand, bruikbaarheid en robuustheid van de bouwwerken worden aangetast.
De constructie en structurele elementen van bouwwerken worden zodanig ontworpen, vervaardigd, gebouwd, onderhouden en ontmanteld of gesloopt dat zij aan de volgende eisen voldoen:
a)
ze zijn gedurende hun beoogde levensduur duurzaam (duurzaamheidseis);
b)
ze kunnen alle krachten en invloeden die zich tijdens de bouw, het gebruik en de ontmanteling of sloop waarschijnlijk zullen voordoen, met een gepaste mate van betrouwbaarheid en op een kosteneffectieve wijze doorstaan (eis inzake structurele weerstand) en:
i)
storten niet in;
```

### eu-construction-products-regulation-2024-3110 p-03f4915929a6efd1c6d18036 (context by lk-891cfb40-5a92-49f9-ae0c-000000000007)

```text
ii)
vervormen niet in ontoelaatbare mate;
iii)
brengen geen schade toe aan andere delen van de bouwwerken, aansluitingen of installaties als gevolg van een aanzienlijke vervorming van de dragende constructie;
c)
ze blijven gedurende hun beoogde levensduur met een gepaste mate van betrouwbaarheid en op economische wijze binnen hun gespecificeerde bruikbaarheidseisen (bruikbaarheidseis);
d)
ze behouden naar behoren hun integriteit bij ongewenste voorvallen, zoals aardbevingen, explosies, brand, effecten of gevolgen van menselijke fouten, in onevenredige mate ten opzichte van de oorspronkelijke oorzaak (robuustheidseis).
2. Brandveiligheid van bouwwerken
De bouwwerken en de relevante delen ervan worden zodanig ontworpen, gebouwd, gebruikt, onderhouden en ontmanteld of gesloopt dat brand op gepaste wijze wordt voorkomen, onder meer door adequaat gebruik van brandalarm- en detectiesystemen. De brand en rook worden ingeperkt en blijven onder controle en de gebruikers en bewoners van de bouwwerken worden tegen brand en rook beschermd. Er zijn passende regelingen getroffen om ervoor te zorgen dat alle gebruikers en bewoners de bouwwerken op een veilige manier kunnen verlaten en dat de bouwwerken veilig kunnen worden geëvacueerd.
De bouwwerken en alle delen ervan worden zodanig ontworpen, gebouwd, gebruikt en onderhouden dat ze in geval van brand aan de volgende eisen voldoen:
a)
het draagvermogen van de bouwwerken blijft gedurende een bepaalde tijd behouden om gebruikers en bewoners de tijd te geven het gebouw te verlaten;
b)
de toegang van de reddings- en hulpdiensten is gewaarborgd en er is voorzien in passende middelen om het werk van die diensten te vergemakkelijken;
c)
het ontstaan en de verspreiding van vuur en rook zijn onder controle en worden ingeperkt;
d)
de verspreiding van de brand en rook naar belendende bouwwerken is beperkt;
e)
```

### eu-construction-products-regulation-2024-3110 p-896480c431fec6334b315ba4 (context by lk-891cfb40-5a92-49f9-ae0c-000000000008)

```text
naam;
b)
postadres;
c)
telefoonnummer;
d)
e-mailadres;
e)
website, indien beschikbaar.
1.4.
Indien anders dan punt 1.3, contactgegevens van de fabrikant of gemachtigde die zich bezighoudt met:
a)
informatie over installatie, onderhoud, gebruik, ontmanteling en sloop;
b)
informatie over de risico’s;
c)
kennisgeving in geval van productgebreken.
1.5.
Contactgegevens van het productcontactpunt voor de bouw in de lidstaat waar het product op de markt wordt aangeboden.
2. Gebruiksaanwijzingen en veiligheidsinformatie
```

### eu-construction-products-regulation-2024-3110 p-4165880951fa00a7df63522f (cited by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009, lk-891cfb40-5a92-49f9-ae0c-000000000010)

```text
2.1.
Veiligheid tijdens het vervoer, de installatie, de de-installatie, het onderhoud, de ontmanteling en de sloop:
a)
de potentiële risico’s die het product en elk redelijkerwijs voorzienbaar verkeerd gebruik ervan met zich meebrengen;
b)
aanwijzingen voor de montage, installatie en aansluiting, inclusief tekeningen, diagrammen en, indien relevant, de wijze van bevestiging aan andere producten en delen van bouwwerken;
c)
aanwijzingen voor veilige bediening en veilig onderhoud, met inbegrip van de beschermingsmaatregelen die tijdens die handelingen moeten worden getroffen;
d)
indien nodig, aanwijzingen voor de opleiding van de installateurs of gebruikers;
e)
informatie over wat er moet worden gedaan in geval van productgebreken of ongevallen.
2.2.
Compatibiliteit en integratie in systemen of kits:
a)
de compatibiliteit met andere materialen of producten, ongeacht of die onder deze verordening vallen;
b)
de elektrische en elektromagnetische compatibiliteit;
c)
de compatibiliteit van de software;
```

### eu-construction-products-regulation-2024-3110 p-5236589dc87ccf647c690b31 (cited by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009, lk-891cfb40-5a92-49f9-ae0c-000000000010)

```text
d)
de integratie in systemen of kits.
2.3.
Onderhoudsbehoeften met het oog op het behoud van de prestaties van het product gedurende de levensduur ervan:
a)
een beschrijving van de afstellings- en onderhoudswerkzaamheden die de gebruikers moeten verrichten, alsook de in acht te nemen preventieve onderhoudsmaatregelen;
b)
het type en de frequentie van de inspecties en onderhoudswerkzaamheden die om veiligheids- en duurzaamheidsredenen vereist zijn en, waar nodig, de onderdelen die aan slijtage onderhevig zijn en de criteria voor de vervanging ervan;
c)
informatie over wat er moet worden gedaan in geval van productgebreken of ongevallen.
2.4.
Veiligheid tijdens het gebruik:
a)
aanwijzingen inzake de door de gebruiker te nemen beschermingsmaatregelen, waaronder, indien passend, de persoonlijke-beschermingsuitrusting waarin moet worden voorzien;
b)
aanwijzingen voor een veilig gebruik van het product, met inbegrip van de beschermingsmaatregelen die bij het gebruik ervan moeten worden getroffen;
c)
informatie over wat er moet worden gedaan in geval van productgebreken of ongevallen tijdens het gebruik ervan.
2.5.
Opleiding en andere vereisten waaraan noodzakelijkerwijs moet worden voldaan voor een veilig gebruik.
```

### eu-construction-products-regulation-2024-3110 p-0feb32dcce5dee00c22c0c53 (context by lk-891cfb40-5a92-49f9-ae0c-000000000009, lk-891cfb40-5a92-49f9-ae0c-000000000010, lk-891cfb40-5a92-49f9-ae0c-000000000011)

```text
2.6.
Risicobeperkingsmogelijkheden die verder gaan dan de punten 2.1 tot en met 2.5.
2.7.
Aanbevelingen voor:
a)
de reparatie van een product;
b)
de de-installatie van een product;
c)
het hergebruik van een product;
d)
de herproductie van een product;
e)
de recycling van een product;
f)
het veilig storten van een product.
2.8.
Indien toepasselijk, informatie over de prestaties van het product, gemeten aan de hand van de “gevolgen voor de klimaatverandering — totaal”, zoals bedoeld in bijlage II, punt a), en “toxiciteit voor de mens, kanker”, zoals bedoeld in bijlage II, punt q).
3.
De over de in punt 2 genoemde elementen verstrekte informatie volstaat, zowel kwantitatief als kwalitatief, om ervoor te zorgen dat potentiële kopers met kennis van zaken beslissingen kunnen nemen alvorens tot aankoop over te gaan, en omvat onder meer informatie over de benodigde hoeveelheid, de installatie, het gebruik, het onderhoud, de demontage, het hergebruik en de recycling van het desbetreffende product. De informatie kan alle tekeningen, diagrammen, beschrijvingen en toelichtingen bevatten die nodig zijn om de informatie te begrijpen.
```

### eu-construction-products-regulation-2024-3110 p-67b3e099e26d77b4116ab1d1 (cited by lk-891cfb40-5a92-49f9-ae0c-000000000011, lk-891cfb40-5a92-49f9-ae0c-000000000012, lk-891cfb40-5a92-49f9-ae0c-000000000013)

```text
In die informatie wordt, waar passend en voor zover mogelijk, rekening gehouden met de behoeften van de ontwerpers, bouwautoriteiten, bouwprofessionals, autoriteiten voor bouwtoezicht, consumenten en andere gebruikers, bewoners, beheerders en onderhoudsprofessionals.
4.
In overeenkomstig artikel 9, lid 2, afgegeven richtsnoeren en technische details wordt ook aanbevolen waar de desbetreffende informatie moet worden verstrekt. Dat gebeurt op een plaats waar de informatie het minst waarschijnlijk over het hoofd wordt gezien.
BIJLAGE V
De in artikel 15 (1) bedoelde prestatie- en conformiteitsverklaring
Naam van de fabrikant: …
Verklaringscode: … (2)
Versie nr.: … (3)
Datum versie: …
1.
Productomschrijving
a)
unieke identificatiecode van het producttype en, indien beschikbaar, het partij- of serienummer;
b)
productcategorie zoals gedefinieerd in de geharmoniseerde technische specificaties of de Europese beoordelingsdocumenten;
c)
het aangegeven gebruik van het product, binnen het toepassingsgebied van de toepasselijke geharmoniseerde technische specificatie of het Europees beoordelingsdocument;
d)
de nominale afmetingen of indeling van het product;
e)
```

### eu-construction-products-regulation-2024-3110 p-a6e49c2beab3277d1fbf4abb (cited by lk-891cfb40-5a92-49f9-ae0c-000000000011, lk-891cfb40-5a92-49f9-ae0c-000000000012, lk-891cfb40-5a92-49f9-ae0c-000000000013)

```text
belangrijke onderdelen van het product, indien van toepassing;
f)
geraamde gemiddelde en minimale levensduur bij het aangegeven gebruik (duurzaamheid);
g)
eventuele varianten en hun omschrijvingen;
h)
ingeval het product eerder in een bouwwerk is geïnstalleerd, de datum en plaats van de laatste de-installatie.
2.
Permalinks of gegevensdragers met betrekking tot het volgende, tenzij de informatie op grond van artikel 76 in het digitale productpaspoort is opgenomen:
a)
eventuele productregistraties van de fabrikant in databanken van de Unie;
b)
indien van toepassing, informatie die overeenkomstig Verordening (EG) nr. 1907/2006 moet worden verstrekt;
c)
algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie in overeenstemming met bijlage IV.
3.
Fabrikant:
a)
naam;
b)
```

### eu-construction-products-regulation-2024-3110 p-2d2e9cdca2c5932b7eb654b7 (context by lk-891cfb40-5a92-49f9-ae0c-000000000012, lk-891cfb40-5a92-49f9-ae0c-000000000013)

```text
geregistreerde handelsnaam;
c)
geregistreerde bedrijfszetel;
d)
postadres;
e)
telefoonnummer;
f)
e-mailadres;
g)
website.
4.
Gemachtigde (indien van toepassing):
a)
naam;
b)
geregistreerde handelsnaam;
c)
geregistreerde bedrijfszetel;
d)
```

### eu-clp-regulation-1272-2008 p-ecb82b8362d676659ec3d81b (context by lk-f2e095d4-8a61-4721-8c12-78bbf69e9a80)

```text
016-002-00-X | bariumsulfide | 244-214-4 | 21109-95-5 | Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 | H332 H302 H400 | GHS07 GHS09 Wng | H332 H302 H400 | EUH031
016-003-00-5 | bariumpolysulfiden | 256-814-3 | 50864-67-0 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Acute 1 | H319 H335 H315 H400 | GHS07 GHS09 Wng | H319 H335 H315 H400 | EUH031
016-004-00-0 | calciumsulfide | 243-873-5 | 20548-54-3 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Acute 1 | H319 H335 H315 H400 | GHS07 GHS09 Wng | H319 H335 H315 H400 | EUH031
016-005-00-6 | calciumpolysulfiden | 215-709-2 | 1344-81-6 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Acute 1 | H319 H335 H315 H400 | GHS07 GHS09 Wng | H319 H335 H315 H400 | EUH031
016-006-00-1 | dikaliumsulfide; kaliumsulfide | 215-197-0 | 1312-73-8 | Skin Corr. 1B Aquatic Acute 1 | H314 H400 | GHS05 GHS09 Dgr | H314 H400 | EUH031
016-007-00-7 | kaliumpolysulfiden | 253-390-1 | 37199-66-9 | Skin Corr. 1B Aquatic Acute 1 | H314 H400 | GHS05 GHS09 Dgr | H314 H400 | EUH031
016-008-00-2 | ammoniumpolysulfiden | 232-989-1 | 9080-17-5 | Skin Corr. 1B Aquatic Acute 1 | H314 H400 | GHS05 GHS09 Dgr | H314 H400 | EUH031 | EUH031: C ≥1 %
016-009-00-8 | dinatriumsulfide; natriumsulfide | 215-211-5 | 1313-82-2 | Acute Tox. 3 * Acute Tox. 4 * Skin Corr. 1B Aquatic Acute 1 | H311 H302 H314 H400 | GHS06 GHS05 GHS09 Dgr | H311 H302 H314 H400
016-010-00-3 | natriumpolysulfiden | 215-686-9 | 1344-08-7 | Acute Tox. 3 * Skin Corr. 1B Aquatic Acute 1 | H301 H314 H400 | GHS06 GHS05 GHS09 Dgr | H301 H314 H400 | EUH031
▼M35
016-011-00-9 | zwaveldioxide | 231-195-2 | 7446-09-5 | Press. Gas Acute Tox. 3 STOT SE 1 Skin. Corr. 1B | H331 H370 (luchtwegen) (inademing) H314 | GHS04 GHS06 GHS08 GHS05 Dgr | H331 H370 (luchtwegen) (inademing) H314 | | inademing: ATE = 1 000 ppmV (gassen) | U, 5
▼M16
016-012-00-4 | dizwaveldichloride; zwavelmonochloride | 233-036-2 | 10025-67-9 | Acute Tox. 3 * Acute Tox. 4 * Skin Corr. 1A Aquatic Acute 1 | H301 H332 H314 H400 | GHS06 GHS05 GHS09 Dgr | H301 H332 H314 H400 | EUH014 EUH029 | STOT SE 3; H335: C ≥ 1 %
016-013-00-X | zwaveldichloride | 234-129-0 | 10545-99-0 | Skin Corr. 1B STOT SE 3 Aquatic Acute 1 | H314 H335 H400 | GHS05 GHS07 GHS09 Dgr | H314 H335 H400 | EUH014 | STOT SE 3; H335: C ≥ 5 %
016-014-00-5 | zwaveltetrachloride | — | 13451-08-6 | Skin Corr. 1B Aquatic Acute 1 | H314 H400 | GHS05 GHS09 Dgr | H314 H400 | EUH014 | STOT SE 3; H335: C ≥ 5 %
016-015-00-0 | thionyldichloride; thionylchloride | 231-748-8 | 7719-09-7 | Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1A | H332 H302 H314 | GHS05 GHS07 Dgr | H332 H302 H314 | EUH014 EUH029 | STOT SE 3; H335: C ≥ 1 %
016-016-00-6 | sulfurylchloride | 232-245-6 | 7791-25-5 | Skin Corr. 1B STOT SE 3 | H314 H335 | GHS05 GHS07 Dgr | H314 H335 | EUH014
016-017-00-1 | chloorsulfonzuur | 232-234-6 | 7790-94-5 | Skin Corr. 1A STOT SE 3 | H314 H335 | GHS05 GHS07 Dgr | H314 H335 | EUH014
016-018-00-7 | fluorsulfonzuur | 232-149-4 | 7789-21-1 | Acute Tox. 4 * Skin Corr. 1A | H332 H314 | GHS05 GHS07 Dgr | H332 H314
016-019-00-2 | oleum (rokend zwavelzuur) … % SO3 | — | — | Skin Corr. 1A STOT SE 3 | H314 H335 | GHS05 GHS07 Dgr | H314 H335 | EUH014 | | B
```

### eu-clp-regulation-1272-2008 p-f3af5d321870723d883f551c (cited by lk-f2e095d4-8a61-4721-8c12-78bbf69e9a80)

```text
016-020-00-8 | zwavelzuur … % | 231-639-5 | 7664-93-9 | Skin Corr. 1A | H314 | GHS05 Dgr | H314 | | Skin Corr. 1A; H314: C ≥ 15 % Skin Irrit. 2; H315: 5 % ≤ C < 15 % Eye Irrit. 2; H319: 5 % ≤ C < 15 % | B
016-021-00-3 | methaanthiol; methylmercaptaan | 200-822-1 | 74-93-1 | Flam. Gas. 1 Press. Gas Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H220 H331 H400 H410 | GHS02 GHS04 GHS06 GHS09 Dgr | H220 H331 H410 | | | U
▼M36
016-022-00-9 | ethaanthiol; ethylmercaptaan | 200-837-3 | 75-08-1 | Flam. Liq. 1 Acute Tox. 3 Acute Tox. 4 Aquatic Acute 1 Aquatic Chronic 1 | H224 H331 H302 H400 H410 | GHS02 GHS06 GHS09 Dgr | H224 H331 H302 H410 | | inademing: ATE = 7,1 mg/l (dampen) oraal: ATE = 680 mg/kg lg
▼M16
016-023-00-4 | dimethylsulfaat | 201-058-1 | 77-78-1 | Carc. 1B Muta. 2 Acute Tox. 2 * Acute Tox. 3 * Skin Corr. 1B Skin Sens. 1 | H350 H341 H330 H301 H314 H317 | GHS06 GHS08 GHS05 Dgr | H350 H341 H330 H301 H314 H317 | | Carc. 1B; H350: C ≥ 0,01 % Muta. 2 H341: C ≥ 0,01 % STOT SE 3; H335: C ≥ 5 %
016-024-00-X | dimexano (ISO); bis(methoxythiocarbonyl)disulfide | 215-993-8 | 1468-37-7 | Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H410
016-025-00-5 | disul (ISO); 2-(2,4-dichloorfenoxy)ethylwaterstofsulfaat; 2,4-DES | 205-259-5 | 149-26-8 | Acute Tox. 4 * Skin Irrit. 2 Eye Dam. 1 | H302 H315 H318 | GHS05 GHS07 Dgr | H302 H315 H318
016-026-00-0 | sulfamidezuur; sulfaminezuur; amidosulfonzuur | 226-218-8 | 5329-14-6 | Eye Irrit. 2 Skin Irrit. 2 Aquatic Chronic 3 | H319 H315 H412 | GHS07 Wng | H319 H315 H412
016-027-00-6 | diëthylsulfaat | 200-589-6 | 64-67-5 | Carc. 1B Muta. 1B Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B | H350 H340 H332 H312 H302 H314 | GHS05 GHS08 GHS07 Dgr | H350 H340 H332 H312 H302 H314
016-028-00-1 | natriumdithioniet; natriumhydrosulfiet | 231-890-0 | 7775-14-6 | Self-heat. 1 Acute Tox. 4 * | H251 H302 | GHS02 GHS07 Dgr | H251 H302 | EUH031
016-029-00-7 | p-tolueensulfonzuur, (met meer dan 5 % H2SO4) | — | — | Skin Corr. 1B | H314 | GHS05 Dgr | H314 | | Skin Corr. 1B; H314: C ≥ 25 % Skin Irrit. 2; H315: 10 % ≤ C < 25 % Eye Irrit. 2; H319: 10 % ≤ C < 25 %
016-030-00-2 | p-tolueensulfonzuur (met ten hoogste 5 % H2SO4) | 203-180-0 | 104-15-4 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 | H319 H335 H315 | GHS07 Wng | H319 H335 H315 | | STOT SE 3; H335: C ≥ 20 %
016-031-00-8 | tetrahydrothiofeen-1,1-dioxide; sulfolaan | 204-783-1 | 126-33-0 | Acute Tox. 4 * | H302 | GHS07 Wng | H302
016-032-00-3 | 1,3-propaansulton; 1,2-oxathiolaan-2,2-dioxide | 214-317-9 | 1120-71-4 | Carc. 1B Acute Tox. 4 * Acute Tox. 4 * | H350 H312 H302 | GHS08 GHS07 Dgr | H350 H312 H302 | | Carc. 1B; H350: C ≥ 0,01 %
016-033-00-9 | dimethylsulfamoylchloride | 236-412-4 | 13360-57-1 | Carc. 1B Acute Tox. 2 * Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B | H350 H330 H312 H302 H314 | GHS06 GHS05 GHS08 Dgr | H350 H330 H312 H302 H314
016-034-00-4 | tetranatrium-3,3'-(piperazine-1,4-diylbis((6-chloor-1,3,5-triazine-4,2-diyl)imino(2-aceetamido)-4,1-fenyleenazo))bis(naftaleen-1,5- disulfonaat) | 400-010-9 | 81898-60-4 | Skin Sens. 1 | H317 | GHS07 Wng | H317
016-035-00-X | pentanatrium-5-anilino-3-(4-(4-(6-chloor-4-(3-sulfonatoanilino)-1,3,5-triazine-2-ylamino)-2,5-dimethylfenylazo)-2,5-disulfonatofenylazo)-4-hydroxynaftaleen-2,7-disulfonaat | 400-120-7 | — | Eye Irrit. 2 | H319 | GHS07 Wng | H319
016-036-00-5 | tetranatrium-5-(4,6-dichloor-5-cyaanpyrimidine-2-ylamino)-4-hydroxy-2,3-azodinaftaleen-1,2,5,7-disulfonaat | 400-130-1 | — | Resp. Sens. 1 Aquatic Chronic 2 | H334 H411 | GHS08 GHS09 Dgr | H334 H411
016-037-00-0 | dinatrium-1-amino-4-(4-benzeensulfonamido-3-sulfonatoanilino)antrachinon-2-sulfonaat | 400-350-8 | 85153-93-1 | Eye Dam. 1 Aquatic Chronic 3 | H318 H412 | GHS05 Dgr | H318 H412
```

### eu-clp-regulation-1272-2008 p-7288f0a9fb729d8ee5017510 (context by lk-f2e095d4-8a61-4721-8c12-78bbf69e9a80)

```text
016-038-00-6 | dinatrium-6-((4-chloor-6-(N-methyl)-2-toluïdino)-1,3,5-triazine-2-ylamino)-1-hydroxy-2-(4-methoxy-2-sulfonatofenylazo)naftaleen-3-sulfonaat | 400-380-1 | 86393-35-3 | Skin Sens. 1 | H317 | GHS07 Wng | H317
016-039-00-1 | tetranatrium-2-(6-chloor-4-(4-(2,5-dimethyl-4-(2,5-disulfonatofenylazo)fenylazo)-3-ureïdoanilino)-1,3,5-triazine-2-ylamino)benzeen-1,4-disulfonaat | 400-430-2 | — | Skin Sens. 1 | H317 | GHS07 Wng | H317
016-040-00-7 | reactiemassa van dinatrium-6-(2,4-dihydroxyfenylazo)-3-(4-(4-(2,4-dihydroxyfenylazo)anilino)-3-sulfonatofenylazo)-4-hydroxynaftaleen-2-sulfonaat en dinatrium-6-(2,4-diaminofenylazo)-3-(4-(4-(2,4-diaminofenylazo)anilino)-3-sulfonatofenylazo)-4-hydroxynaftaleen-2-sulfonaat en trinatrium-6-(2,4-dihydroxyfenylazo)-3-(4-(4-(7-(2,4-dihydroxyfenylazo)-1-hydroxy-3-sulfonato-2-naftylazo)anilino)-3-sulfonatofenylazo)-4-hydroxynaftaleen-2-sulfonaat | 400-570-4 | — | Eye Irrit. 2 | H319 | GHS07 Wng | H319
016-041-00-2 | calcium-2,5-dichloor-4-(4-((5-chloor-4-methyl-2-sulfonatofenyl)azo)-5-hydroxy-3-methylpyrazool-1-yl)benzeensulfonaat | 400-710-4 | — | Acute Tox. 4 * | H332 | GHS07 Wng | H332
016-042-00-8 | tetranatrium-5-benzamido-3-(5-(4-fluor-6-(1-sulfonato-2-naftylamino)-1,3,5-triazine-2-ylamino)-2-sulfonatofenylazo)-4-hydroxynaftaleen-2,7- disulfonaat | 400-790-0 | 85665-97-0 | Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 | H319 H315 H317 | GHS07 Wng | H319 H315 H317
016-043-00-3 | dilithium-6-aceetamido-4-hydroxy-3-(4-((2-sulfonatoöxy)ethylsulfonyl)fenylazo)naftaleen-2-sulfonaat | 401-010-1 | — | Skin Sens. 1 | H317 | GHS07 Wng | H317
016-044-00-9 | dinatrium-S,S-hexaan-1,6-diyldi(thiosulfaat)-dihydraat | 401-320-7 | — | Skin Sens. 1 Aquatic Chronic 3 | H317 H412 | GHS07 Wng | H317 H412
016-045-00-4 | lithium-natrium-waterstof-4-amino-6-(5-(5-chloor-2,6-difluorpyrimidine-4-ylamino)-2-sulfonatofenylazo)-5-hydroxy-3-(4-(2-(sulfonatoöxy)ethylsulfonyl)fenylazo)naftaleen-2,7-disulfonaat | 401-560-2 | 108624-00-6 | Skin Sens. 1 | H317 | GHS07 Wng | H317
016-046-00-X | natriumwaterstofsulfaat | 231-665-7 | 7681-38-1 | Eye Dam. 1 | H318 | GHS05 Dgr | H318
016-047-00-5 | hexanatrium-7-(4-(4-(4-(2,5-disulfonatoanilino)-6-fluor-1,3,5-triazine-2-ylamino)-2-methylfenylazo)-7-sulfonatonaftylazo)naftaleen-1,3,5- trisulfonaat | 401-650-1 | 85665-96-9 | Skin Sens. 1 | H317 | GHS07 Wng | H317
016-048-00-0 | natrium-3,5-dichloor-2-(5-cyaan-2,6-bis(3-hydroxypropylamino)-4-methylpyridine-3-ylazo)benzeensulfonaat | 401-870-8 | — | Eye Dam. 1 Aquatic Chronic 3 | H318 H412 | GHS05 Dgr | H318 H412
016-049-00-6 | calciumoctadecylxyleensulfonaat | 402-040-8 | — | Skin Corr. 1B Aquatic Chronic 2 | H314 H411 | GHS05 GHS09 Dgr | H314 H411
016-050-00-1 | kaliumnatrium-5-(4-chloor-6-(N-(4-(4-chloor-6-(5-hydroxy-2,7-disulfonato-6-(2-sulfonatofenylazo)-4-naftylamino)-1,3,5-triazine-2-ylamino)fenyl-N-methyl)amino)-1,3,5-triazine-2-ylamino)-4-hydroxy-3-(2-sulfonatofenylazo)naftaleen-2,7-disulfonaat | 402-150-6 | — | Eye Irrit. 2 Skin Sens. 1 | H319 H317 | GHS07 Wng | H319 H317
016-051-00-7 | trinatrium-7-(4-(6-fluor-4-(2-(2-vinylsulfonylethoxy)ethylamino)-1,3,5-triazine-2-ylamino)-2-ureïdofenylazo)naftaleen-1,3,6- trisulfonaat | 402-170-5 | 106359-91-5 | Skin Sens. 1 | H317 | GHS07 Wng | H317
016-052-00-2 | benzyltributylammonium-4-hydroxynaftaleen-1-sulfonaat | 402-240-5 | 102561-46-6 | Acute Tox. 4 * Aquatic Chronic 2 | H332 H411 | GHS07 GHS09 Wng | H332 H411
016-053-00-8 | (C16 of C18-n-alkyl)(C16 of C18-n-alkyl)ammonium-2-((C16 of C18-n-alkyl)(C16 of C18-n-alkyl)carbamoyl)benzeensulfonaat | 402-460-1 | — | Skin Irrit. 2 Skin Sens. 1 Aquatic Chronic 4 | H315 H317 H413 | GHS07 Wng | H315 H317 H413
016-054-00-3 | natrium-4-(2,4,4-trimethylpentylcarbonyloxy)benzeensulfonaat | 400-030-8 | — | Acute Tox. 3 * STOT RE 1 Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 Skin Sens. 1 | H331 H372 ** H302 H319 H335 H317 | GHS06 GHS08 Dgr | H331 H372 ** H302 H319 H335 H317
016-055-00-9 | tetranatrium-4-amino-3,6-bis(5-(6-chloor-4-(2-hydroxyethylamino)-1,3,5-triazine-2-ylamino)-2-sulfonatofenylazo)-5-hydroxynaftaleen-2,7-sulfonaat (met > 35 % natriumchloride en natriumacetaat) | 400-510-7 | — | Eye Dam. 1 Skin Sens. 1 | H318 H317 | GHS05 GHS07 Dgr | H318 H317
016-056-00-4 | kaliumwaterstofsulfaat | 231-594-1 | 7646-93-7 | Skin Corr. 1B STOT SE 3 | H314 H335 | GHS05 GHS07 Dgr | H314 H335
016-057-00-X | styreen-4-sulfonylchloride | 404-770-2 | 2633-67-2 | Skin Irrit. 2 Eye Dam. 1 Skin Sens. 1 | H315 H318 H317 | GHS05 GHS07 Dgr | H315 H318 H317
```

