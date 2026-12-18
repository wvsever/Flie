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
  "seconds": 11.5,
  "detail": "run by the remote factory executor at 7fd49b180bba7b7beddfaad5361583064383b295"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.7,
  "detail": "run by the remote factory executor at 7fd49b180bba7b7beddfaad5361583064383b295"
 }
]
```

## lk-41352ab7-c4bb-4d03-8f12-906d032181c5

- inputSha256: `9479de280d518e6652cd9e0ac565bf12ab16354b4f4b2237d1193dfdcebe41e2`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cb3ba1487dcce670beb8c29f (context), eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (cited), eu-clp-regulation-1272-2008/p-9e3dfd11e100fe82dab3ff41 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-41352ab7-c4bb-4d03-8f12-906d032181c5","kind":"obligation","title":"CLP Annex VIII: electronic submission format","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"De indiening moet de in deel B neergelegde informatie bevatten. Zij wordt elektronisch ingediend in het door het Agentschap kosteloos ter beschikking gestelde XML-formaat."}],"actor":{"text":"Submitter","evidenceIds":["e1"]},"action":{"text":"Submit Part B information electronically in the Agency's free XML format.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Annex table and section wording is not Article 62 merely because the mechanical index carries that label. A construction company using a purchased product is not automatically a manufacturer, importer or notification submitter. No verified effective period or executable rule."]}
```

## lk-6bc5f519-e5df-4d48-975b-580e20583325

- inputSha256: `099eeef5d979511a53b0f3ea21778329c8ec9539c95f5a682b712a65bd9dcd86`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (context), eu-clp-regulation-1272-2008/p-9e3dfd11e100fe82dab3ff41 (cited), eu-clp-regulation-1272-2008/p-67cc19028c4b748098ba99da (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6bc5f519-e5df-4d48-975b-580e20583325","kind":"obligation","title":"CLP Annex VIII: limited submission emergency contact","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9e3dfd11e100fe82dab3ff41","quote":"In het geval van een beperkte indiening zoals bedoeld in deel A, punt 2.3, moeten een naam, een telefoonnummer en een e‐mailadres worden verstrekt waar de gebruiker onverwijld terechtkan voor gedetailleerde aanvullende productinformatie die relevant is voor respons in noodgevallen met betrekking tot de gezondheid in de taal zoals bedoeld in deel A, punt 3.3. Het telefoonnummer moet 24 uur per dag, zeven dagen per week bereikbaar zijn."}],"actor":{"text":"Submitter using limited submission","evidenceIds":["e1"]},"action":{"text":"Provide name, phone and email for immediate access to detailed emergency-response information.","evidenceIds":["e1"]},"conditions":[{"text":"Limited submission under Part A point 2.3; language per point 3.3.","evidenceIds":["e1"]}],"timing":[{"text":"Telephone accessible 24 hours per day, seven days per week.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Annex table and section wording is not Article 62 merely because the mechanical index carries that label. A construction company using a purchased product is not automatically a manufacturer, importer or notification submitter. No verified effective period or executable rule."]}
```

## lk-92dfc715-a2d4-4652-9886-095defa7b448

- inputSha256: `2ef18ff563d1bf053b18183d57a94522dd5d99a2cb52e58ae390e11f469ffbcc`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b46ee06b21ef0fddb3b726cc (context), eu-clp-regulation-1272-2008/p-cb3ba1487dcce670beb8c29f (cited), eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-92dfc715-a2d4-4652-9886-095defa7b448","kind":"exception","title":"CLP Annex VIII: bespoke paint submission option","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"2.2 bis. In het geval van naar wens bereide verf kunnen de indieners, onverminderd artikel 25, lid 8, ervoor kiezen geen informatie in te dienen en geen unieke formule-identificatie overeenkomstig deze bijlage aan te maken."}],"actor":{"text":"Submitter of bespoke paint","evidenceIds":["e1"]},"action":{"text":"May choose not to submit information and not to create a UFI under Annex VIII.","evidenceIds":["e1"]},"conditions":[{"text":"Bespoke paint.","evidenceIds":["e1"]}],"exceptions":[{"text":"Without prejudice to Article 25(8).","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Annex table and section wording is not Article 62 merely because the mechanical index carries that label. A construction company using a purchased product is not automatically a manufacturer, importer or notification submitter. No verified effective period or executable rule."]}
```

## lk-9df3ec91-020e-4b6b-bd55-502862041ba0

- inputSha256: `d2d90c39cf4af7a83283e1918cffe0cdb160876968a5f1539f5d33c6c7e51e0c`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-8c3060d60e34dc17dfd0e9fa (context), eu-clp-regulation-1272-2008/p-f62411c3a343332d03ac7104 (cited), eu-clp-regulation-1272-2008/p-2fc3ca0934eb7c25472d74b9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9df3ec91-020e-4b6b-bd55-502862041ba0","kind":"obligation","title":"CLP Annex VIII: update notification before marketing changed mixture","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f62411c3a343332d03ac7104","quote":"Wanneer een van de volgende wijzigingen van toepassing is op een mengsel in een individuele of gegroepeerde indiening, moeten de indieners een geactualiseerde indiening verstrekken vóór dat aldus gewijzigde mengsel in de handel wordt gebracht:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f62411c3a343332d03ac7104","quote":"— wanneer de productidentificatie of de UFI van het mengsel is gewijzigd;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f62411c3a343332d03ac7104","quote":"— wanneer de indeling van het mengsel voor gezondheids- of fysische gevaren is gewijzigd;"}],"actor":{"text":"Submitter","evidenceIds":["e1","e2","e3"]},"action":{"text":"Update an individual or group submission when a triggering change occurs.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Changes in product identity/UFI or health/physical classification are among the triggers.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Before the changed mixture is placed on the market.","evidenceIds":["e1","e2","e3"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Annex table and section wording is not Article 62 merely because the mechanical index carries that label. A construction company using a purchased product is not automatically a manufacturer, importer or notification submitter. No verified effective period or executable rule."]}
```

## lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2

- inputSha256: `c8ebfc935251140b061520b3bfdf4b5ba8473266cdbdb0c132bcb9cc327de1bb`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (context), eu-clp-regulation-1272-2008/p-9e3dfd11e100fe82dab3ff41 (cited), eu-clp-regulation-1272-2008/p-67cc19028c4b748098ba99da (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2","kind":"obligation","title":"CLP Annex VIII: UFI presentation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9e3dfd11e100fe82dab3ff41","quote":"De UFI moet worden voorafgegaan door de afkorting “UFI” in hoofdletters, gevolgd door een dubbelepunt (“UFI:”) en moet duidelijk zichtbaar, leesbaar en onuitwisbaar worden aangebracht."}],"actor":{"text":"Submitter","evidenceIds":["e1"]},"action":{"text":"Place identifier visibly, legibly and indelibly with uppercase UFI followed by a colon.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Annex table and section wording is not Article 62 merely because the mechanical index carries that label. A construction company using a purchased product is not automatically a manufacturer, importer or notification submitter. No verified effective period or executable rule."]}
```

## lk-b1c9a0d4-0b0c-4c8f-aab4-7fa33f986329

- inputSha256: `d25490a4a62acf23b526e9cc3dc5275557461beb3c8f4b9f61f25a1c583082ae`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b46ee06b21ef0fddb3b726cc (context), eu-clp-regulation-1272-2008/p-cb3ba1487dcce670beb8c29f (cited), eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b1c9a0d4-0b0c-4c8f-aab4-7fa33f986329","kind":"exception","title":"CLP Annex VIII A 2.2: scope exclusions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"2.2. Deze bijlage is niet van toepassing op mengsels voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling, noch op mengsels voor onderzoek en ontwikkeling gericht op producten en procedés zoals gedefinieerd in artikel 3, lid 22, van Verordening (EG) nr. 1907/2006."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"Deze bijlage is niet van toepassing op mengsels die slechts voor een of meer van de volgende gevaren zijn ingedeeld:"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"1. gassen onder druk;"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"2. ontplofbare stoffen (instabiele ontplofbare stoffen en subklassen 1.1 tot en met 1.6)."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Exclude specified scientific and product/process research and development mixtures and mixtures classified only for the specified hazards from Annex VIII.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI entries and Annex VIII wording are not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Construction use of a purchased product does not itself establish importer or downstream-user placing-on-market status. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b467bd84-58f3-4adf-9a7b-8ed1acac30a3

- inputSha256: `3ce31b707b12eefa7c83194dcbf7be078754cfe8ced624f0ef1018232f155ea4`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (context), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (cited), eu-clp-regulation-1272-2008/p-85de53858830bd1745a1ecdb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b467bd84-58f3-4adf-9a7b-8ed1acac30a3","kind":"exception","title":"CLP Article 29(4 bis): alternative UFI placement","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c820443c607e016e306e9c1","quote":"Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie creëert, kan de indiener ervoor kiezen deze niet op te nemen in de aanvullende informatie op het etiket, maar op een andere manier te vermelden die op grond van deel A, punt 5, van die bijlage is toegestaan."}],"actor":{"text":"Submitter creating a UFI pursuant to Annex VIII.","evidenceIds":["e1"]},"action":{"text":"May use an alternative UFI placement permitted by Annex VIII Part A point 5 instead of supplementary label information.","evidenceIds":["e1"]},"conditions":[{"text":"UFI created pursuant to Annex VIII; alternative placement permitted by referenced provision.","evidenceIds":["e1"]}],"limitations":["Does not remove the need to provide a UFI where applicable; check Annex VIII and Article 25(7).","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b978e51c-f23d-4199-bcf7-c4f867cdab92

- inputSha256: `887cfbe0c6b9fd8626e3e9188b4f2c133e3696248b507d5b9940b6a8c8a87540`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cb3ba1487dcce670beb8c29f (context), eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (cited), eu-clp-regulation-1272-2008/p-9e3dfd11e100fe82dab3ff41 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b978e51c-f23d-4199-bcf7-c4f867cdab92","kind":"obligation","title":"CLP Annex VIII: creation of UFI","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"Aan de hand van een door het Agentschap ter beschikking gesteld elektronisch instrument creëert de indiener een unieke formule-identificatie (UFI)."}],"actor":{"text":"Submitter","evidenceIds":["e1"]},"action":{"text":"Create unique formula identifier with the Agency's electronic tool.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Annex table and section wording is not Article 62 merely because the mechanical index carries that label. A construction company using a purchased product is not automatically a manufacturer, importer or notification submitter. No verified effective period or executable rule."]}
```

## lk-c5fab9f4-a98f-443e-8d46-17ef3cd019d0

- inputSha256: `41012ba25d881dff03ec11d04e414adb18519ebe9faec1bf8452df701be31299`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cb3ba1487dcce670beb8c29f (context), eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (cited), eu-clp-regulation-1272-2008/p-9e3dfd11e100fe82dab3ff41 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c5fab9f4-a98f-443e-8d46-17ef3cd019d0","kind":"obligation","title":"CLP Annex VIII: pre-market notification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"Vóór mengsels in de handel worden gebracht, moeten de indieners in de lidstaat of lidstaten waar een mengsel in de handel wordt gebracht, aan de krachtens artikel 45, lid 1, aangewezen organen (“aangewezen organen”) informatie verstrekken met betrekking tot mengsels die wegens hun gevolgen voor de gezondheid of hun fysische effecten als gevaarlijk zijn ingedeeld."}],"actor":{"text":"Submitter","evidenceIds":["e1"]},"action":{"text":"Provide information to designated bodies in Member States of marketing.","evidenceIds":["e1"]},"conditions":[{"text":"Mixture classified hazardous on health or physical grounds.","evidenceIds":["e1"]}],"timing":[{"text":"Before placing the mixture on the market.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Annex table and section wording is not Article 62 merely because the mechanical index carries that label. A construction company using a purchased product is not automatically a manufacturer, importer or notification submitter. No verified effective period or executable rule."]}
```

## lk-cb13c912-ddf6-4565-86aa-f8b9bca39f3e

- inputSha256: `13b02a65cd2f506f87cfd94a89c307ea48abf4e1da8faf24cde6ef4f9b733605`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cb3ba1487dcce670beb8c29f (context), eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (cited), eu-clp-regulation-1272-2008/p-9e3dfd11e100fe82dab3ff41 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cb13c912-ddf6-4565-86aa-f8b9bca39f3e","kind":"exception","title":"CLP Annex VIII A 4: grouped submission conditions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"4.1. Voor meer dan één mengsel kan één enkele indiening volstaan indien alle mengsels in de groep op dezelfde wijze zijn ingedeeld voor gezondheids- en fysische gevaren. Een dergelijke indiening wordt “gegroepeerde indiening” genoemd."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"4.2. Een gegroepeerde indiening is alleen toegestaan als alle mengsels in de groep dezelfde bestanddelen bevatten (zoals vastgesteld in deel B, punt 3.2) en het gerapporteerde concentratiebereik voor elk van de bestanddelen hetzelfde is voor alle mengsels (zoals bedoeld in deel B, punt 3.4)."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"4.3. In afwijking van punt 4.2 is een gegroepeerde indiening ook toegestaan indien het verschil in samenstelling tussen verscheidene mengsels in de groep alleen betrekking heeft op geurstoffen, op voorwaarde dat de totale concentratie van de afwijkende geurstoffen in geen enkel mengsel meer dan 5 % bedraagt."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"4.4. In het geval van een gegroepeerde indiening moet de in deel B vereiste informatie in voorkomend geval voor elk van de in de groep opgenomen mengsels worden verstrekt."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Use one grouped submission only where the specified common classification, component and concentration conditions are met; provide required Part B information for each mixture as applicable.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Same health and physical hazard classification; same components and reported ranges except permitted fragrance differences.","evidenceIds":["e1","e2","e3","e4"]}],"quantities":[{"text":"Total differing fragrance concentration must not exceed 5% in any mixture under the exception.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI entries and Annex VIII wording are not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Construction use of a purchased product does not itself establish importer or downstream-user placing-on-market status. Empty arrays do not establish absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-cb3ba1487dcce670beb8c29f (cited by lk-41352ab7-c4bb-4d03-8f12-906d032181c5, lk-92dfc715-a2d4-4652-9886-095defa7b448, lk-b1c9a0d4-0b0c-4c8f-aab4-7fa33f986329, lk-b978e51c-f23d-4199-bcf7-c4f867cdab92, lk-c5fab9f4-a98f-443e-8d46-17ef3cd019d0, lk-cb13c912-ddf6-4565-86aa-f8b9bca39f3e)

```text
GEHARMONISEERDE INFORMATIE IN VERBAND MET DE GEZONDHEID, MET HET OOG OP RESPONS IN NOODGEVALLEN EN PREVENTIEVE MAATREGELEN
DEEL A
ALGEMENE VOORSCHRIFTEN
1. TOEPASSING
1.1. De importeurs en downstreamgebruikers die mengsels voor gebruik door consumenten in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen.
1.2. De importeurs en downstreamgebruikers die mengsels voor beroepsmatig gebruik in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen.
1.3. De importeurs en downstreamgebruikers die mengsels voor industrieel gebruik of mengsels met een eindgebruik waarvoor geen meldingsplicht geldt in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2024 aan deze bijlage voldoen.
1.4. De importeurs en downstreamgebruikers die vóór de in de punten 1.1, 1.2 en 1.3 vermelde toepassingsdata aan een overeenkomstig artikel 45, lid 1, aangewezen orgaan informatie hebben verstrekt met betrekking tot gevaarlijke mengsels die niet in overeenstemming zijn met deze bijlage, hoeven voor die mengsels tot 1 januari 2025 niet aan deze bijlage te voldoen.
1.5. Als vóór 1 januari 2025 een van de in deel B, punt 4.1, van deze bijlage beschreven wijzigingen plaatsvindt, moeten de importeurs en downstreamgebruikers in afwijking van punt 1.4 voldoen aan deze bijlage vóór dat aldus gewijzigde mengsel in de handel wordt gebracht.
2. DOEL, DEFINITIES EN WERKINGSSFEER
2.1. Deze bijlage bevat de voorschriften waaraan de importeurs en downstreamgebruikers die mengsels in de handel brengen, hierna “indieners” genoemd, moeten voldoen met betrekking tot de indiening van informatie die de aangewezen organen in staat stelt de taken waarvoor zij op grond van artikel 45 verantwoordelijk zijn, uit te voeren.
2.2. Deze bijlage is niet van toepassing op mengsels voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling, noch op mengsels voor onderzoek en ontwikkeling gericht op producten en procedés zoals gedefinieerd in artikel 3, lid 22, van Verordening (EG) nr. 1907/2006.
Deze bijlage is niet van toepassing op mengsels die slechts voor een of meer van de volgende gevaren zijn ingedeeld:
1. gassen onder druk;
2. ontplofbare stoffen (instabiele ontplofbare stoffen en subklassen 1.1 tot en met 1.6).
2.2 bis. In het geval van naar wens bereide verf kunnen de indieners, onverminderd artikel 25, lid 8, ervoor kiezen geen informatie in te dienen en geen unieke formule-identificatie overeenkomstig deze bijlage aan te maken.
2.3. In het geval van mengsels met een eindgebruik waarvoor geen meldingsplicht geldt of mengsels die uitsluitend voor industrieel gebruik in de handel zijn gebracht, kunnen de indieners overeenkomstig deel B, punt 3.1, tweede alinea, kiezen voor een beperkte indiening als alternatief voor de algemene indieningsvoorschriften, op voorwaarde dat snelle toegang tot gedetailleerde aanvullende productinformatie zoals vastgesteld in punt 1.3 van dat deel beschikbaar is.
2.4. Voor de toepassing van deze bijlage wordt verstaan onder:
1) “mengsel voor gebruik door consumenten”: een mengsel bedoeld om door consumenten te worden gebruikt, hetzij als zodanig, hetzij verwerkt in een ander mengsel dat bedoeld is om door consumenten te worden gebruikt en waarvoor de informatievereisten van artikel 45 gelden;
2) “mengsel voor beroepsmatig gebruik”: een mengsel bedoeld om door professionele gebruikers te worden gebruikt, maar niet op industrielocaties, hetzij als zodanig, hetzij verwerkt in een ander mengsel dat bedoeld is om door professionele gebruikers te worden gebruikt, maar niet op industrielocaties en waarvoor de informatievereisten van artikel 45 gelden;
```

### eu-clp-regulation-1272-2008 p-56d8365323c9ccec7e27dc9e (cited by lk-41352ab7-c4bb-4d03-8f12-906d032181c5, lk-6bc5f519-e5df-4d48-975b-580e20583325, lk-92dfc715-a2d4-4652-9886-095defa7b448, lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2, lk-b1c9a0d4-0b0c-4c8f-aab4-7fa33f986329, lk-b978e51c-f23d-4199-bcf7-c4f867cdab92, lk-c5fab9f4-a98f-443e-8d46-17ef3cd019d0, lk-cb13c912-ddf6-4565-86aa-f8b9bca39f3e)

```text
3) “mengsel voor industrieel gebruik”: een mengsel uitsluitend bedoeld om op industrielocaties te worden gebruikt;
4) “mengsel met een eindgebruik waarvoor geen meldingsplicht geldt”: een mengsel dat verwerkt is in een ander mengsel, waarbij dat laatstgenoemde mengsel bedoeld is om door consumenten of professionele gebruikers te worden gebruikt, maar waarvoor de informatievereisten van artikel 45 niet gelden;
5) “naar wens bereide verf”: een verf die op de plaats van verkoop in beperkte hoeveelheden voor een individuele consument of een professionele gebruiker naar wens wordt geformuleerd door middel van tinten of kleurmenging.
Indien mengsels meer dan één vorm van gebruik hebben, moet aan de voorschriften voor alle relevante categorieën van gebruik worden voldaan.
3. INDIENINGSVOORSCHRIFTEN
3.1. Vóór mengsels in de handel worden gebracht, moeten de indieners in de lidstaat of lidstaten waar een mengsel in de handel wordt gebracht, aan de krachtens artikel 45, lid 1, aangewezen organen (“aangewezen organen”) informatie verstrekken met betrekking tot mengsels die wegens hun gevolgen voor de gezondheid of hun fysische effecten als gevaarlijk zijn ingedeeld.
De indiening moet de in deel B neergelegde informatie bevatten. Zij wordt elektronisch ingediend in het door het Agentschap kosteloos ter beschikking gestelde XML-formaat.
3.2. Indien een aangewezen orgaan na ontvangst van een indiening uit hoofde van punt 3.1 een met redenen omkleed verzoek aan de indiener richt waarin dat orgaan verzoekt om aanvullende informatie of verduidelijking die het nodig heeft voor het vervullen van de taken waarvoor het op grond van artikel 45 verantwoordelijk is, moet de indiener zonder onnodige vertraging de nodige informatie of verduidelijking verstrekken.
3.3. De indiening wordt opgesteld in de officiële taal of talen van de lidstaat (lidstaten) waar het mengsel in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders is bepaald.
3.4. Het beoogde gebruik van het mengsel wordt omschreven in overeenstemming met een door het Agentschap verstrekt geharmoniseerd productindelingssysteem.
3.5. Als aan de in deel B, punt 4.1, neergelegde voorwaarden is voldaan, moet zonder onnodige vertraging een geactualiseerde indiening worden verstrekt.
4. GEGROEPEERDE INDIENING
4.1. Voor meer dan één mengsel kan één enkele indiening volstaan indien alle mengsels in de groep op dezelfde wijze zijn ingedeeld voor gezondheids- en fysische gevaren. Een dergelijke indiening wordt “gegroepeerde indiening” genoemd.
4.2. Een gegroepeerde indiening is alleen toegestaan als alle mengsels in de groep dezelfde bestanddelen bevatten (zoals vastgesteld in deel B, punt 3.2) en het gerapporteerde concentratiebereik voor elk van de bestanddelen hetzelfde is voor alle mengsels (zoals bedoeld in deel B, punt 3.4).
4.3. In afwijking van punt 4.2 is een gegroepeerde indiening ook toegestaan indien het verschil in samenstelling tussen verscheidene mengsels in de groep alleen betrekking heeft op geurstoffen, op voorwaarde dat de totale concentratie van de afwijkende geurstoffen in geen enkel mengsel meer dan 5 % bedraagt.
4.4. In het geval van een gegroepeerde indiening moet de in deel B vereiste informatie in voorkomend geval voor elk van de in de groep opgenomen mengsels worden verstrekt.
5. UNIEKE FORMULE-IDENTIFICATIE (UNIQUE FORMULA IDENTIFIER — UFI)
5.1. Aan de hand van een door het Agentschap ter beschikking gesteld elektronisch instrument creëert de indiener een unieke formule-identificatie (UFI). De UFI is een unieke alfanumerieke code die de ingediende informatie over de samenstelling van een mengsel of een groep van mengsels onmiskenbaar koppelt aan een specifiek mengsel of een specifieke groep van mengsels. De toekenning van een UFI is gratis.
Wanneer een wijziging in de samenstelling van het mengsel of de groep van mengsels aan een of meer van de in deel B, punt 4.1, eerste alinea, vierde streepje, onder a), b) en c), bedoelde voorwaarden of, naargelang het geval, aan een van de in de tweede alinea van dat punt bedoelde voorwaarden voldoet, moet een nieuwe UFI worden gecreëerd.
In afwijking van de tweede alinea van dit punt is geen nieuwe UFI vereist voor mengsels in een gegroepeerde indiening die geurstoffen bevatten, op voorwaarde dat de wijziging in samenstelling uitsluitend betrekking heeft op die geurstoffen of op de toevoeging van nieuwe geurstoffen.
```

### eu-clp-regulation-1272-2008 p-9e3dfd11e100fe82dab3ff41 (cited by lk-41352ab7-c4bb-4d03-8f12-906d032181c5, lk-6bc5f519-e5df-4d48-975b-580e20583325, lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2, lk-b978e51c-f23d-4199-bcf7-c4f867cdab92, lk-c5fab9f4-a98f-443e-8d46-17ef3cd019d0, lk-cb13c912-ddf6-4565-86aa-f8b9bca39f3e)

```text
In afwijking van de tweede alinea van dit punt is geen nieuwe UFI vereist wanneer een wijziging die aan de voorwaarde van deel B, punt 4.1, eerste alinea, vierde streepje, onder a), voldoet, uitsluitend betrekking heeft op een of meer bestanddelen die zijn opgenomen in een groep van onderling uitwisselbare bestanddelen die reeds in de indiening wordt vermeld overeenkomstig deel B, punt 3.5.
5.2. De UFI moet worden voorafgegaan door de afkorting “UFI” in hoofdletters, gevolgd door een dubbelepunt (“UFI:”) en moet duidelijk zichtbaar, leesbaar en onuitwisbaar worden aangebracht.
5.3. In plaats van de UFI in de aanvullende informatie op het etiket te vermelden, kan de indiener ervoor kiezen deze bij de andere etiketteringselementen op de binnenverpakking af te drukken of aan te brengen.
Indien de vorm van de binnenverpakking van dien aard is, of de binnenverpakking dermate klein is dat het onmogelijk is om de UFI daarop aan te brengen, kan de indiener de UFI bij de andere etiketteringselementen op een buitenverpakking afdrukken of aanbrengen.
In het geval van niet-verpakte mengsels moet de UFI op het veiligheidsinformatieblad worden vermeld of moet de UFI, naargelang het geval, worden opgenomen in het in artikel 29, lid 3, bedoelde afschrift van de etiketteringselementen.
In het geval van verpakte mengsels die worden geleverd voor gebruik op een industrielocatie, kan de indiener, in plaats van de UFI op het etiket of de verpakking te vermelden, ervoor kiezen deze op het veiligheidsinformatieblad te vermelden.
6. FORMATEN EN TECHNISCHE ONDERSTEUNING VOOR DE INDIENING VAN INFORMATIE
6.1. Het Agentschap ontwerpt de specificaties voor het UFI-genereerprogramma, voor de XML-formaten voor de indieningen en voor een geharmoniseerd productindelingssysteem, onderhoudt en actualiseert deze en stelt ze kosteloos ter beschikking op zijn website.
6.2. Het Agentschap verleent technisch en wetenschappelijk advies, technische ondersteuning en levert instrumenten waarmee het indienen van informatie wordt vereenvoudigd.
DEEL B
IN TE DIENEN INFORMATIE
1. IDENTIFICATIE VAN HET MENGSEL EN VAN DE INDIENER
1.1. Productidentificatie van het mengsel
De productidentificatie moet overeenkomstig artikel 18, lid 3, onder a), worden verstrekt.
De volledige handelsnaam van het mengsel moet worden verstrekt, met inbegrip van, in voorkomend geval, de merknaam of merknamen, de naam van het product en varianten daarvan zoals vermeld op het etiket, zonder afkortingen, aan de hand waarvan de specifieke identificatie van het mengsel mogelijk is.
Bovendien moeten de UFI’s in de indiening worden vermeld.
1.2. Gegevens van de indiener en het contactpunt
De naam, het volledige adres, het telefoonnummer en het e‐mailadres van de indiener moeten worden verstrekt en, indien verschillend, de naam, het volledige adres, het telefoonnummer en het e‐mailadres van het contactpunt dat moet worden gebruikt voor het verkrijgen van nadere informatie die relevant is voor respons in noodgevallen met betrekking tot de gezondheid.
1.3. Naam, telefoonnummer en e‐mailadres voor snelle toegang tot aanvullende productinformatie
In het geval van een beperkte indiening zoals bedoeld in deel A, punt 2.3, moeten een naam, een telefoonnummer en een e‐mailadres worden verstrekt waar de gebruiker onverwijld terechtkan voor gedetailleerde aanvullende productinformatie die relevant is voor respons in noodgevallen met betrekking tot de gezondheid in de taal zoals bedoeld in deel A, punt 3.3. Het telefoonnummer moet 24 uur per dag, zeven dagen per week bereikbaar zijn.
```

### eu-clp-regulation-1272-2008 p-67cc19028c4b748098ba99da (context by lk-6bc5f519-e5df-4d48-975b-580e20583325, lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2)

```text
2. IDENTIFICATIE VAN DE GEVAREN EN AANVULLENDE INFORMATIE
Dit punt bevat de informatie die vereist is met betrekking tot de gezondheids- en fysische gevaren van het mengsel en de passende waarschuwingen voor die gevaren, alsmede de aanvullende informatie die bij een indiening moet worden gevoegd.
2.1. Indeling van het mengsel
De indeling van het mengsel met betrekking tot de gezondheids- en fysische gevaren (gevarenklasse, ‐categorie en ‐aanduiding) wordt aangegeven overeenkomstig de indelingsregels van bijlage I.
2.2. Etiketteringselementen
De volgende krachtens artikel 17 vereiste etiketteringselementen moeten in voorkomend geval worden aangebracht:
— gevarenpictogramcodes (bijlage V);
— signaalwoord;
— gevarenaanduidingscodes (bijlage III, met inbegrip van aanvullende gevareninformatie);
— veiligheidsaanbevelingscodes (bijlage IV).
2.3. Toxicologische informatie
De indiening moet de informatie over de toxicologische effecten van het mengsel of de bestanddelen daarvan bevatten die overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 vereist is in rubriek 11 van het veiligheidsinformatieblad van het mengsel.
2.4. Aanvullende informatie
De volgende aanvullende informatie moet worden verstrekt:
— het type en de grootte van de verpakking waarin het mengsel voor gebruik door consumenten of voor beroepsmatig gebruik in de handel wordt gebracht;
— de kleur(en) en de fysische toestand(en) van het mengsel zoals geleverd;
— de pH, indien beschikbaar, van het mengsel zoals geleverd of, indien het product een vaste stof is, de pH van een waterige vloeistof of oplossing met een bepaalde concentratie. De concentratie van het testmengsel in water moet worden aangegeven. Als de pH niet beschikbaar is, moeten de redenen daarvoor worden opgegeven;
— de productcategorie (zie deel A, punt 3.4);
— het gebruik (door de consument, beroepsmatig gebruik, industrieel gebruik of een combinatie daarvan).
3. INFORMATIE OVER DE BESTANDDELEN VAN MENGSELS
```

### eu-clp-regulation-1272-2008 p-b46ee06b21ef0fddb3b726cc (context by lk-92dfc715-a2d4-4652-9886-095defa7b448, lk-b1c9a0d4-0b0c-4c8f-aab4-7fa33f986329)

```text
N; R59 | | Ozone | ►M2 H420 ◄
Noot 1 Voor deze klassen kan de aanbevolen minimumindeling als omschreven in bijlage VI, afdeling 1.2.1.1, worden gebruikt. Gegevens of andere informatie kunnen beschikbaar zijn om aan te geven dat een nieuwe indeling in een strengere categorie wenselijk is. ▼M12 Noot 2 Op grond van de oorspronkelijke gegevens is het wellicht niet mogelijk onderscheid te maken tussen categorie 1B en 1C, aangezien de blootstellingsduur volgens Verordening (EG) nr. 440/2008 in de regel maximaal 4 uur was. In deze gevallen wordt categorie 1 toegekend. Wanneer de gegevens echter afkomstig zijn van tests met een sequentiële benadering, zoals in Verordening (EG) nr. 440/2008 is voorzien, moet een verdere onderverdeling in categorie 1B of categorie 1C als mogelijkheid worden overwogen. ▼C1 Noot 3 De blootstellingsroute kan aan de gevarenaanduiding worden toegevoegd, indien afdoende bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is. ▼M4 Noot 4: De gevarenaanduidingen H360 en H361 duiden op een algemeen risico voor de vruchtbaarheid en/of ontwikkeling: „Kan de vruchtbaarheid of het ongeboren kind schaden” en „Wordt ervan verdacht de vruchtbaarheid of het ongeboren kind te schaden”. In voorkomend geval kan de algemene gevarenaanduiding worden vervangen door een specifiekere gevarenaanduiding overeenkomstig punt 1.1.2.1.2 van bijlage VI, waarin wordt aangeven om welk gevaar het gaat. Wanneer de andere onderverdeling niet wordt genoemd, is dit ofwel omdat er bewijs is dat dat gevaar niet bestaat, ofwel omdat de gegevens geen uitsluitsel geven, ofwel dat er geen gegevens zijn. In dat geval zijn de verplichtingen van artikel 4, lid 3, van toepassing op die onderverdeling. ▼C1
▼B
Tabel 1.2
Omzetting van de waarschuwingszinnen van Richtlijn 67/548/EEG naar de aanvullende etiketteringsvoorschriften van deze verordening
Richtlijn 67/548/EEG | Deze verordening
R1 | EUH001
▼M4 —————
▼B
R14 | EUH014
R18 | EUH018
R19 | EUH019
R44 | EUH044
R29 | EUH029
R31 | EUH031
R32 | EUH032
R66 | EUH066
R39-41 | EUH070
▼M26
BIJLAGE VIII
```

### eu-clp-regulation-1272-2008 p-8c3060d60e34dc17dfd0e9fa (context by lk-9df3ec91-020e-4b6b-bd55-502862041ba0)

```text
In afwijking van de punten 3.2, 3.3 en 3.4 mogen voor de in tabel 3 opgesomde brandstoffen de identiteit en de concentratie van de bestanddelen van het mengsel zoals vermeld op het veiligheidsinformatieblad overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 worden ingediend. De identiteit en de concentratie van elk ander bekend bestanddeel moeten eveneens worden ingediend.
Tabel 3
Lijst van brandstoffen
Brandstof | Productomschrijving
Benzine EN228 | Brandstoffen voor automobielen — ongelode benzine
Benzine E85 | Brandstoffen voor automobielen — ethanol (E85) — brandstof voor automobielen
Alkylaatbenzine | Motorbrandstoffen — speciale benzine voor motorwerktuigen
Lpg | Als brandstof gebruikt vloeibaar petroleumgas
LNG | Als brandstof gebruikt vloeibaar aardgas
Dieselbrandstof | Brandstoffen voor automobielen — dieselmotorbrandstoffen met/zonder biobrandstof
Paraffinehoudende dieselbrandstoffen (bv. GTL, BTL of HVO) | Brandstoffen voor automobielen — paraffinehoudende dieselbrandstof afkomstig van synthese en waterstofbehandeling
Stookolie | Vloeibare minerale brandstoffen met de kenmerken van stookolie voor huishoudelijk gebruik
MK 1-diesel | Brandstoffen voor automobielen — dieselolie van milieuklassen 1 en 2 voor hogesnelheidsdieselmotoren
Vliegtuigbrandstoffen | Vliegtuigbrandstoffen voor turbine- en zuigermotoren
Kerosine — paraffine voor verlichting | Paraffinelampolie typen B en C
Zware stookolie | Alle soorten zware stookolie
Scheepsbrandstof | Scheepsbrandstoffen, met of zonder biodiesel
Methylesters van vetzuren (FAME) — diesel B100 | Methylesters van vetzuren (FAME) voor gebruik in dieselmotoren en verwarmingstoepassingen
3.8. Indeling van mengselbestanddelen
De indeling voor de gevolgen voor de gezondheid en de fysische effecten (gevarenklassen, gevarencategorieën en gevarenaanduidingen) van de overeenkomstig punt 3.3 geïdentificeerde en in het mengsel aanwezige stoffen moet worden verstrekt. Dit omvat de indeling voor ten minste alle overeenkomstig bijlage II, punt 3.2.1, bij Verordening (EG) nr. 1907/2006 op het veiligheidsinformatieblad van het mengsel en op het veiligheidsinformatieblad van elk in het mengsel aanwezig MIM aangegeven stoffen. Voor overeenkomstig punt 3.3 geïdentificeerde MIM’s waarvoor de indiener geen toegang heeft tot de volledige samenstelling van het MIM, moet daarnaast ook de indeling voor de gevolgen voor de gezondheid en de fysische effecten van het MIM worden verstrekt.
```

### eu-clp-regulation-1272-2008 p-f62411c3a343332d03ac7104 (cited by lk-9df3ec91-020e-4b6b-bd55-502862041ba0)

```text
4. INDIENING ACTUALISEREN
4.1. Voorwaarden voor het actualiseren van de indiening
Wanneer een van de volgende wijzigingen van toepassing is op een mengsel in een individuele of gegroepeerde indiening, moeten de indieners een geactualiseerde indiening verstrekken vóór dat aldus gewijzigde mengsel in de handel wordt gebracht:
— wanneer de productidentificatie of de UFI van het mengsel is gewijzigd;
— wanneer de indeling van het mengsel voor gezondheids- of fysische gevaren is gewijzigd;
— wanneer relevante nieuwe toxicologische informatie over de gevaarlijke eigenschappen van het mengsel of de bestanddelen daarvan beschikbaar wordt, die in rubriek 11 van het veiligheidsinformatieblad vereist is;
— indien een wijziging van de samenstelling van het mengsel voldoet aan een van de volgende voorwaarden:
a) toevoeging, vervanging of weglating van een of meer bestanddelen van het mengsel die overeenkomstig punt 3.3 moeten worden vermeld;
b) een wijziging in de concentratie van een bestanddeel van het mengsel die buiten het concentratiebereik van de oorspronkelijke indiening valt;
c) de exacte concentratie van een bestanddeel was overeenkomstig punt 3.4.1 of 3.4.2 verstrekt en een wijziging in die concentratie die buiten de grenswaarden in tabel 4 valt, doet zich voor.
In afwijking van de eerste alinea, vierde streepje, geldt het volgende:
a) een geactualiseerde indiening voor mengsels met een samenstelling die overeenstemt met een van de in deel D gespecificeerde standaardformules is alleen vereist wanneer de samenstelling van het mengsel zodanig wordt gewijzigd dat de samenstelling van het mengsel niet langer overeenstemt met de standaardformule;
b) voor mengsels waarvoor de informatie over de samenstelling overeenkomstig punt 3.6 of 3.7 op basis van het veiligheidsinformatieblad is verstrekt, is een geactualiseerde indiening vereist wanneer rubriek 3 van het veiligheidsinformatieblad is bijgewerkt.
Tabel 4
Variaties van de concentratie van bestanddelen waardoor een actualisering van de indiening vereist is
Exacte concentratie van het bestanddeel in het mengsel (%) | Variaties (±) ten opzichte van de oorspronkelijke concentratie van het bestanddeel waardoor een actualisering van de indiening vereist is
> 25-≤ 100 | 5 %
> 10-≤ 25 | 10 %
> 2,5-≤ 10 | 20 %
≤ 2,5 | 30 %
```

### eu-clp-regulation-1272-2008 p-2fc3ca0934eb7c25472d74b9 (context by lk-9df3ec91-020e-4b6b-bd55-502862041ba0)

```text
Wanneer geurstoffen uit een gegroepeerde indiening wijzigen, moet de in punt 3.1 vereiste lijst van mengsels en de geurstoffen die zij bevatten, worden bijgewerkt.
4.2. Inhoud van de geactualiseerde indiening
De geactualiseerde indiening moet een herziene versie van de vorige indiening bevatten met daarin de nieuwe beschikbare informatie zoals beschreven in punt 4.1.
DEEL C
INDIENINGSFORMAAT
1. INDIENINGSFORMAAT
1.1. Indieningsformaat
De informatie moet bij de overeenkomstig artikel 45 aangewezen organen worden ingediend in een formaat dat door het Agentschap ter beschikking wordt gesteld. Het indieningsformaat omvat de volgende elementen:
1.2. Identificatie van het mengsel, van de indiener en van het contactpunt
Productidentificatie:
— volledige handelsnaam of handelsnamen van het product (in het geval van een gegroepeerde indiening moeten alle productidentificaties worden vermeld);
— andere namen, synoniemen;
— unieke formule-identificatie(s) (UFI);
— andere identificatiegegevens (vergunningsnummer, productcodes van het bedrijf).
Gegevens van de indiener en het contactpunt:
— naam;
— volledig adres;
— telefoonnummer;
— e‐mailadres.
Contactgegevens voor snelle toegang tot aanvullende productinformatie (24 uur per dag, zeven dagen per week). Alleen voor beperkte indiening:
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (context by lk-b467bd84-58f3-4adf-9a7b-8ed1acac30a3)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

### eu-clp-regulation-1272-2008 p-9c820443c607e016e306e9c1 (cited by lk-b467bd84-58f3-4adf-9a7b-8ed1acac30a3)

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

### eu-clp-regulation-1272-2008 p-85de53858830bd1745a1ecdb (context by lk-b467bd84-58f3-4adf-9a7b-8ed1acac30a3)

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

