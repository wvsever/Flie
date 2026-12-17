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
  "seconds": 8.7,
  "detail": "run by the remote factory executor at 34a21bacebcc1fdc10f8ffd664a5b0d94dcbbdb8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.4,
  "detail": "run by the remote factory executor at 34a21bacebcc1fdc10f8ffd664a5b0d94dcbbdb8"
 }
]
```

## lk-25d71dab-67fb-4580-97ae-106ae7b2c25a

- inputSha256: `18b235291436ea00f72a5f1d00e98e7f206f151a128c0b4c43e02f1197dde3f3`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-099f6435f87df3156bc8e3cc (context), eu-machinery-regulation-2023-1230/p-acca3c8ff7457f5ab7b6d0d9 (cited), eu-machinery-regulation-2023-1230/p-2eda5b90f3aaaa0ead5a7358 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-25d71dab-67fb-4580-97ae-106ae7b2c25a","kind":"obligation","title":"Regulation: safety software source code on reasoned authority request","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-acca3c8ff7457f5ab7b6d0d9","quote":"de broncode of de programmeerlogica van de veiligheidssoftware om de overeenstemming van de machine of het verwante product met deze verordening aan te tonen, indien een bevoegde nationale autoriteit die nodig heeft om de overeenstemming met de essentiële gezondheids- en veiligheidseisen van bijlage III te controleren en zij daar een met redenen omkleed verzoek toe doet;"}],"actor":{"text":"Manufacturer of machinery or related products.","evidenceIds":["e1"]},"action":{"text":"Provide safety software source code or programming logic as part of conformity evidence where a competent national authority requires it to verify Annex III requirements and makes a reasoned request.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-313791f8-55f8-4d16-b1a3-2c22894d4380

- inputSha256: `bf7c5e599d241323d6d95375f42a4eed32d4753d8ef730e6ae9724582436f1ed`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-9e139bcc71681255357b6a11 (context), eu-machinery-regulation-2023-1230/p-408fbc5a955f22c12f08ff08 (cited), eu-machinery-regulation-2023-1230/p-e0e7c4d43016511e1fcd5b60 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-313791f8-55f8-4d16-b1a3-2c22894d4380","kind":"obligation","title":"Regulation: traceability logs of interventions and safety software","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-408fbc5a955f22c12f08ff08","quote":"het traceringslogboek de gegevens die bij een ingreep zijn gegenereerd, en de versies van veiligheidssoftware die zijn geüpload nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld, registreert en gedurende vijf jaar na het uploaden ter beschikking stelt, uitsluitend om de overeenstemming van de machine of het verwante product met deze bijlage aan te tonen, indien een nationale bevoegde autoriteit daar een met redenen omkleed verzoek toe doet."}],"actor":{"text":"Manufacturer designing machinery or related product control systems.","evidenceIds":["e1"]},"action":{"text":"Design traceability logging for intervention data and safety software versions uploaded after market placement or putting into service; make them available for five years after upload solely to demonstrate Annex III conformity on a reasoned national authority request.","evidenceIds":["e1"]},"conditions":[{"text":"Reasoned national competent authority request; purpose limited to Annex III conformity.","evidenceIds":["e1"]}],"timing":[{"text":"Five years after upload.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role and applicable version; empty exceptions does not establish that none exist.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-338d4f1b-e969-48de-9332-ccf1bb0b4a5d

- inputSha256: `03da983ddf2ce937f5ae95ae0f561bf9954e30d071fa68d2218853ccee8429bf`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-099f6435f87df3156bc8e3cc (context), eu-machinery-regulation-2023-1230/p-acca3c8ff7457f5ab7b6d0d9 (cited), eu-machinery-regulation-2023-1230/p-2eda5b90f3aaaa0ead5a7358 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-338d4f1b-e969-48de-9332-ccf1bb0b4a5d","kind":"obligation","title":"Technical documentation: sensor-driven safety systems","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-acca3c8ff7457f5ab7b6d0d9","quote":"voor met sensoren gevoede, op afstand aangedreven of autonome machines of verwante producten, indien de veiligheidsgerelateerde handelingen worden gestuurd door sensorgegevens, een beschrijving, in voorkomend geval, van de algemene kenmerken, mogelijkheden en beperkingen van het systeem, de gegevens en de ontwikkelings-, test- en valideringsprocessen die zijn gebruikt;"}],"actor":{"text":"Manufacturer preparing technical documentation for sensor-fed, remotely driven or autonomous machinery or related products","evidenceIds":["e1"]},"action":{"text":"Include where applicable a description of general system characteristics, capabilities and limitations, data and development, testing and validation processes used when safety-related actions are controlled by sensor data.","evidenceIds":["e1"]},"conditions":[{"text":"Sensor-fed, remotely driven or autonomous product; safety-related actions controlled by sensor data; description where applicable.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-341b9466-a601-443e-9f40-148c1c495a88

- inputSha256: `c9ae9fa8ca2452b395e0d8fe173bb21bcc71b00cd79638b070d72845fffe908e`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-39e0b7597e182e4ff0923847 (context), eu-machinery-regulation-2023-1230/p-9e139bcc71681255357b6a11 (cited), eu-machinery-regulation-2023-1230/p-408fbc5a955f22c12f08ff08 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-341b9466-a601-443e-9f40-148c1c495a88","kind":"obligation","title":"Safety-critical software and data integrity","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9e139bcc71681255357b6a11","quote":"Software en gegevens die van cruciaal belang zijn voor de overeenstemming van de machine of het verwante product met de relevante essentiële gezondheids- en veiligheidseisen, moeten als zodanig herkenbaar zijn en afdoende beveiligd worden tegen al dan niet opzettelijke corruptie."}],"actor":{"text":"Manufacturer of machinery or related products","evidenceIds":["e1"]},"action":{"text":"Identify software and data critical to conformity with essential health and safety requirements and adequately protect them against intentional or accidental corruption.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-4643e0f7-3729-460d-ae2a-71817fdfd129

- inputSha256: `3507e03b266e688138b840c43b5757dec1ba176ec5933bc93eb6b54f6d78c0d4`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-3d5eb110efd7488dd3ad4f43 (context), eu-machinery-regulation-2023-1230/p-099f6435f87df3156bc8e3cc (cited), eu-machinery-regulation-2023-1230/p-acca3c8ff7457f5ab7b6d0d9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4643e0f7-3729-460d-ae2a-71817fdfd129","kind":"obligation","title":"Machinery Regulation: technical documentation of risk assessment","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-099f6435f87df3156bc8e3cc","quote":"de documentatie over de risicobeoordeling waaruit de gevolgde procedure blijkt, met inbegrip van de volgende gegevens:"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-099f6435f87df3156bc8e3cc","quote":"een lijst van de essentiële gezondheids- en veiligheidseisen die op de machine of het verwante product van toepassing zijn;"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-099f6435f87df3156bc8e3cc","quote":"de beschrijving van de beschermende maatregelen die zijn uitgevoerd om aan alle toepasselijke gezondheids- en veiligheidseisen te voldoen"}],"actor":{"text":"Manufacturer of machinery or related products.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Include the risk assessment procedure, applicable essential requirements and protective measures in technical documentation.","evidenceIds":["e1","e2","e3"]},"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Regulation (EU) 2023/1230 generally applies from 20 January 2027; exceptions, including crisis amendments and their effective dates, require separate verification. Do not equate manufacturer requirements with ordinary site employer duties."]}
```

## lk-536c8ea0-e209-48dc-a9a7-36c0670a69e8

- inputSha256: `3dd35fa39caf9cda4086de7af52550c1fb3134a609f5e74f55f83693962fb654`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-39e0b7597e182e4ff0923847 (context), eu-machinery-regulation-2023-1230/p-9e139bcc71681255357b6a11 (cited), eu-machinery-regulation-2023-1230/p-408fbc5a955f22c12f08ff08 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-536c8ea0-e209-48dc-a9a7-36c0670a69e8","kind":"obligation","title":"Machinery identification of installed safety software","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9e139bcc71681255357b6a11","quote":"De machine of het verwante product moet de in zich geïnstalleerde software die nodig is om veilig te functioneren identificeren en deze informatie te allen tijde in een gemakkelijk toegankelijke vorm kunnen verstrekken."}],"actor":{"text":"Manufacturer of machinery or related products","evidenceIds":["e1"]},"action":{"text":"Ensure machinery identifies installed software necessary for safe functioning and can provide that information at any time in an easily accessible form.","evidenceIds":["e1"]},"conditions":[{"text":"Installed software necessary for safe functioning.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-648e6c18-cd36-41a3-8db7-633a3663591a

- inputSha256: `6366ae6975c19b1d90ecf33bf53b113e72af0c00635ed628f4e4fd3b8b86e60b`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-39e0b7597e182e4ff0923847 (context), eu-machinery-regulation-2023-1230/p-9e139bcc71681255357b6a11 (cited), eu-machinery-regulation-2023-1230/p-408fbc5a955f22c12f08ff08 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-648e6c18-cd36-41a3-8db7-633a3663591a","kind":"obligation","title":"Machinery software intervention and change evidence","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9e139bcc71681255357b6a11","quote":"De machine of het verwante product moet bewijzen van al dan niet rechtmatige ingrepen in en wijzigingen van de in de machine of het verwante product of een configuratie ervan geïnstalleerde software verzamelen."}],"actor":{"text":"Manufacturer of machinery or related products","evidenceIds":["e1"]},"action":{"text":"Ensure machinery collects evidence of legitimate or illegitimate interventions in and changes to installed software or its configuration.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-69eb6370-4885-4454-b328-19230e547a59

- inputSha256: `65d2afddbd4ed8c2bdb5fc2dc7ccf65d4bd45680110aa4eee28109a6cf28a062`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-175441637636aa3749e2e1e0 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (cited), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-69eb6370-4885-4454-b328-19230e547a59","kind":"obligation","title":"Machinery Regulation: manufacturer risk assessment","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-6d8be7600869dad41c8bf733","quote":"De fabrikant van een machine of een verwant product moet ervoor zorgen dat een risicobeoordeling wordt uitgevoerd om na te gaan welke essentiële veiligheids- en gezondheidseisen op die machine of op dat verwant product van toepassing zijn."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-6d8be7600869dad41c8bf733","quote":"Bij het ontwerpen en bouwen van de machine of het verwante product wordt vervolgens rekening gehouden met de resultaten van deze risicobeoordeling om gevaren weg te nemen of, indien dat niet mogelijk is, alle relevante risico’s tot een minimum te beperken."}],"actor":{"text":"Manufacturer of machinery or a related product.","evidenceIds":["e1","e2"]},"action":{"text":"Ensure a risk assessment to determine the applicable essential health and safety requirements and use the results in design and construction.","evidenceIds":["e1","e2"]},"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Regulation (EU) 2023/1230 generally applies from 20 January 2027; exceptions, including crisis amendments and their effective dates, require separate verification. Do not equate manufacturer requirements with ordinary site employer duties."]}
```

## lk-a9635287-c5d3-4e1f-84d0-c78fe56f7888

- inputSha256: `9848110835f2e2f542083e22bfec5821ab9b7d15bf158a57e3a910d97d24f8e4`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a9635287-c5d3-4e1f-84d0-c78fe56f7888","kind":"obligation","title":"Machinery Regulation: lifecycle and integrated machinery risks","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De risicobeoordeling en de risicoreductie omvatten de gevaren die tijdens de levenscyclus van de machine of het verwante product zouden kunnen optreden en die, op het moment dat de machine of het verwante product in de handel wordt gebracht, voorzienbaar zijn, omdat het de beoogde ontwikkeling betreft van het volledig of gedeeltelijk zelfontwikkelende gedrag of de volledig of gedeeltelijk zelfontwikkelende logica van de machine of het verwante product dat ontworpen is om met variërende niveaus van autonomie te functioneren."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De risicobeoordeling en de risicoreductie omvatten de risico’s die voortvloeien uit de interacties tussen machines die, teneinde tot hetzelfde resultaat te komen, zodanig zijn opgesteld en worden bestuurd dat zij als één geheel functioneren en dus een machine vormen als omschreven in artikel 3, punt 1), d)."}],"actor":{"text":"Manufacturer conducting the Annex III risk assessment.","evidenceIds":["e1","e2"]},"action":{"text":"Include foreseeable lifecycle risks from intended evolving behaviour or logic and risks from interactions of machines operating as an integrated whole.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Lifecycle hazards: only those foreseeable when the machine is placed on the market because they concern the intended evolution of fully or partly self-evolving behaviour or logic of a product designed to operate with varying levels of autonomy. Interaction risks: machines arranged and controlled to function as an integrated whole forming a machine under Article 3, point 1(d).","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Regulation (EU) 2023/1230 generally applies from 20 January 2027; exceptions, including crisis amendments and their effective dates, require separate verification. Do not equate manufacturer requirements with ordinary site employer duties."]}
```

## lk-fb68d1a3-4f4c-4c41-9129-342f74bc6ab1

- inputSha256: `4a19b8f216b7f7b12783e7c517515e7fa0e2cfd7f47dcb800be944df0f87df3c`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-cd26c88d3198e2525e3940de (context), eu-machinery-regulation-2023-1230/p-a4925c4bee0b782875a8f1d3 (cited), eu-machinery-regulation-2023-1230/p-c3df66fcf0df5610ae4acf6b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fb68d1a3-4f4c-4c41-9129-342f74bc6ab1","kind":"definition","title":"Safety component including software","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4925c4bee0b782875a8f1d3","quote":"“veiligheidscomponent”: fysieke of digitale component, met inbegrip van software, van een product dat binnen het toepassingsgebied van deze verordening valt, die ontworpen of bedoeld is om een veiligheidsfunctie te vervullen en die afzonderlijk in de handel wordt gebracht, waarvan het niet of verkeerd functioneren de veiligheid van personen in gevaar brengt, maar die niet nodig is voor de werking van dat product, of die door gewone componenten kan worden vervangen om dat product te doen werken;"}],"actor":{"text":"Operator classifying a component","evidenceIds":["e1"]},"action":{"text":"Apply the safety component definition to physical or digital components including software designed or intended for a safety function, separately marketed, whose failure endangers persons, and not necessary for operation or replaceable by ordinary components.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-regulation-2023-1230 p-099f6435f87df3156bc8e3cc (cited by lk-25d71dab-67fb-4580-97ae-106ae7b2c25a, lk-338d4f1b-e969-48de-9332-ccf1bb0b4a5d, lk-4643e0f7-3729-460d-ae2a-71817fdfd129)

```text
b)
de maximale werklast.
BIJLAGE IV
Technische documentatie
DEEL A
Technische documentatie voor machines en verwante producten
De technische documentatie moet de middelen specificeren die de fabrikant heeft gebruikt om ervoor te zorgen dat de machine of het verwante product voldoet aan de in bijlage III vastgestelde toepasselijke essentiële gezondheids- en veiligheidseisen.
De technische documentatie moet minimaal de volgende elementen omvatten:
a)
een volledige beschrijving van de machine of het verwante product en van het beoogde gebruik ervan;
b)
de documentatie over de risicobeoordeling waaruit de gevolgde procedure blijkt, met inbegrip van de volgende gegevens:
i)
een lijst van de essentiële gezondheids- en veiligheidseisen die op de machine of het verwante product van toepassing zijn;
ii)
de beschrijving van de beschermende maatregelen die zijn uitgevoerd om aan alle toepasselijke gezondheids- en veiligheidseisen te voldoen en, in voorkomend geval, informatie over de restrisico’s in verband met de machine of het verwante product;
c)
ontwerp- en fabricagetekeningen, alsmede schema’s van de machine of het verwante product en van de onderdelen, subassemblages en circuits;
d)
de beschrijvingen en toelichtingen die nodig zijn voor het begrijpen van de in punt c) bedoelde tekeningen en schema’s en van de werking van de machine of het verwante product;
```

### eu-machinery-regulation-2023-1230 p-acca3c8ff7457f5ab7b6d0d9 (cited by lk-25d71dab-67fb-4580-97ae-106ae7b2c25a, lk-338d4f1b-e969-48de-9332-ccf1bb0b4a5d, lk-4643e0f7-3729-460d-ae2a-71817fdfd129)

```text
e)
de referenties van de geharmoniseerde normen als bedoeld in artikel 20, lid 1, of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke technische specificaties die zijn toegepast bij het ontwerp en de vervaardiging van de machine of het verwante product. Bij gedeeltelijk toegepaste geharmoniseerde normen of gemeenschappelijke specificaties moet in de technische documentatie worden gespecificeerd welke delen zijn toegepast;
f)
wanneer geharmoniseerde normen of gemeenschappelijke specificaties niet of slechts gedeeltelijk zijn toegepast, een beschrijving van de andere technische specificaties die zijn toegepast om te voldoen aan alle toepasselijke essentiële gezondheids- en veiligheidseisen;
g)
rapporten en/of resultaten van de ontwerpberekeningen, tests, inspecties en onderzoeken die zijn uitgevoerd om de overeenstemming van de machine of het verwante product met de toepasselijke essentiële gezondheids- en veiligheidseisen te controleren;
h)
een beschrijving van de middelen die de fabrikant bij de productie van de machine of het verwante product heeft gebruikt om de overeenstemming van de machine of het verwante product met de ontwerpspecificaties te garanderen;
i)
een kopie van de in punt 1.7.4 van bijlage III vermelde gebruiksaanwijzing en gegevens;
j)
in voorkomend geval, de EU-inbouwverklaring betreffende niet voltooide machines als vastgesteld in bijlage V, deel B, en de montagehandleiding als beschreven in bijlage XI;
k)
in voorkomend geval, kopieën van de EU-conformiteitsverklaringen van de machines of verwante producten, alsmede van alle producten die vallen onder andere harmonisatiewetgeving van de Unie en die in de machine of het verwante product zijn verwerkt;
l)
in geval van in serie vervaardigde machines of verwante producten, de interne bepalingen die zullen worden toegepast ter waarborging dat de machine of het verwante product in overeenstemming met deze verordening blijft;
m)
de broncode of de programmeerlogica van de veiligheidssoftware om de overeenstemming van de machine of het verwante product met deze verordening aan te tonen, indien een bevoegde nationale autoriteit die nodig heeft om de overeenstemming met de essentiële gezondheids- en veiligheidseisen van bijlage III te controleren en zij daar een met redenen omkleed verzoek toe doet;
n)
voor met sensoren gevoede, op afstand aangedreven of autonome machines of verwante producten, indien de veiligheidsgerelateerde handelingen worden gestuurd door sensorgegevens, een beschrijving, in voorkomend geval, van de algemene kenmerken, mogelijkheden en beperkingen van het systeem, de gegevens en de ontwikkelings-, test- en valideringsprocessen die zijn gebruikt;
```

### eu-machinery-regulation-2023-1230 p-2eda5b90f3aaaa0ead5a7358 (context by lk-25d71dab-67fb-4580-97ae-106ae7b2c25a, lk-338d4f1b-e969-48de-9332-ccf1bb0b4a5d)

```text
o)
de resultaten van onderzoek en tests met betrekking tot de componenten, het toebehoren of de machine of het verwante product die de fabrikant heeft uitgevoerd om vast te stellen of deze/dit qua ontwerp en bouw veilig gemonteerd en in bedrijf gesteld kan worden.
DEEL B
Technische documentatie voor niet voltooide machines
De technische documentatie moet de middelen specificeren die de fabrikant heeft gebruikt om ervoor te zorgen dat de niet voltooide machine voldoet aan de in bijlage III vastgestelde relevante essentiële gezondheids- en veiligheidseisen.
De technische documentatie moet minimaal de volgende elementen omvatten:
a)
een volledige beschrijving van de niet voltooide machine en van de beoogde functie indien die is ingebouwd in of gekoppeld aan andere niet voltooide machines of uitrusting;
b)
de documentatie over de risicobeoordeling waaruit de uitgevoerde procedure blijkt, met inbegrip van de volgende gegevens:
i)
een lijst van de essentiële gezondheids- en veiligheidseisen die op de niet voltooide machine van toepassing zijn;
ii)
de beschrijving van de beschermingsmaatregelen die zijn toegepast om vastgestelde gevaren weg te nemen of onderkende risico’s te verminderen en, in voorkomend geval, informatie over de restrisico’s;
c)
ontwerp- en fabricagetekeningen, alsmede schema’s van de niet voltooide machine en van de onderdelen, subassemblages en circuits;
d)
de beschrijvingen en toelichtingen die nodig zijn voor het begrijpen van de in punt c) bedoelde tekeningen en schema’s en van de werking van de niet voltooide machine;
e)
de referenties van de geharmoniseerde normen als bedoeld in artikel 20, lid 1, of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties die zijn toegepast bij het ontwerp en de vervaardiging van de niet voltooide machine. Bij gedeeltelijk toegepaste geharmoniseerde normen of gemeenschappelijke specificaties moet in de technische documentatie worden gespecificeerd welke delen zijn toegepast;
```

### eu-machinery-regulation-2023-1230 p-9e139bcc71681255357b6a11 (cited by lk-313791f8-55f8-4d16-b1a3-2c22894d4380, lk-341b9466-a601-443e-9f40-148c1c495a88, lk-536c8ea0-e209-48dc-a9a7-36c0670a69e8, lk-648e6c18-cd36-41a3-8db7-633a3663591a)

```text
1.1.8. Zitplaatsen
In voorkomend geval en wanneer de arbeidsomstandigheden dit toelaten, moeten de bedieningsposten die een integrerend deel van de machine of het verwante product uitmaken, zo ontworpen zijn dat zitplaatsen kunnen worden geïnstalleerd.
Indien het de bedoeling is dat de bediener tijdens het werk zit en indien de bedieningspost een integrerend deel van de machine of het verwante product uitmaakt, moet op de machine of het verwante product een zitplaats zijn aangebracht.
De zitplaats moet de bediener de mogelijkheid bieden een stabiele positie te behouden. Bovendien moeten de zitplaats en de afstand tussen de zitplaats en de bedieningsorganen kunnen worden aangepast aan de bediener.
Als de machine of het verwante product aan trillingen onderhevig is, moet de zitplaats zodanig zijn ontworpen en gebouwd dat het doorgeven van trillingen aan de bediener zoveel als redelijkerwijs mogelijk is, wordt beperkt. De verankering van de zitplaats moet tegen alle mogelijke belastingen bestand zijn. Indien zich onder de voeten van de bediener geen vloer bevindt, moet deze kunnen gebruikmaken van voetsteunen met een antislip-bekleding.
1.1.9. Bescherming tegen corruptie
De machine of het verwante product moet zodanig ontworpen en gebouwd zijn dat de verbinding ervan met een ander apparaat, via een functie van het aangesloten apparaat zelf of via een apparaat op afstand dat communiceert met de machine of het verwante product, niet tot een gevaarlijke situatie leidt.
Een hardwarecomponent die een signaal of gegevens uitzendt die relevant zijn voor aansluiting op of toegang tot software die van essentieel belang is voor de overeenstemming van de machine of het verwante product met de relevante essentiële veiligheids- en gezondheidseisen, moet zodanig ontworpen zijn dat deze afdoende beschermd is tegen al dan niet opzettelijke corruptie. De machine of het verwante product moet bewijzen verzamelen van al dan niet rechtmatige ingrepen in de bovenvermelde hardwarecomponent indien deze relevant zijn voor de aansluiting op of de toegang tot software die van essentieel belang is voor de overeenstemming van de machine of het verwante product.
Software en gegevens die van cruciaal belang zijn voor de overeenstemming van de machine of het verwante product met de relevante essentiële gezondheids- en veiligheidseisen, moeten als zodanig herkenbaar zijn en afdoende beveiligd worden tegen al dan niet opzettelijke corruptie.
De machine of het verwante product moet de in zich geïnstalleerde software die nodig is om veilig te functioneren identificeren en deze informatie te allen tijde in een gemakkelijk toegankelijke vorm kunnen verstrekken.
De machine of het verwante product moet bewijzen van al dan niet rechtmatige ingrepen in en wijzigingen van de in de machine of het verwante product of een configuratie ervan geïnstalleerde software verzamelen.
1.2. Besturingssystemen
1.2.1. Veiligheid en betrouwbaarheid van de besturingssystemen
De besturingssystemen moeten zodanig ontworpen en gebouwd zijn dat er geen gevaarlijke situaties ontstaan.
De besturingssystemen moeten zodanig ontworpen en gebouwd zijn dat:
a)
zij, gezien de omstandigheden en de risico’s, bestand zijn tegen de voorziene bedrijfsbelasting en tegen al dan niet voorziene invloeden van buitenaf, met inbegrip van redelijkerwijs voorzienbare kwaadwillige pogingen van derden die tot een gevaarlijke situatie leiden;
b)
een storing in de hardware of de besturingslogica niet tot een gevaarlijke situatie leidt;
c)
```

### eu-machinery-regulation-2023-1230 p-408fbc5a955f22c12f08ff08 (cited by lk-313791f8-55f8-4d16-b1a3-2c22894d4380, lk-341b9466-a601-443e-9f40-148c1c495a88, lk-536c8ea0-e209-48dc-a9a7-36c0670a69e8, lk-648e6c18-cd36-41a3-8db7-633a3663591a)

```text
fouten in de besturingslogica niet tot een gevaarlijke situatie leiden;
d)
de grenzen van de veiligheidsfuncties moeten worden vastgesteld in het kader van de risicobeoordeling door de fabrikant, en er geen wijzigingen mogelijk zijn aan de instellingen of regels die door de machine of het verwante product of door de bedieners worden gegenereerd, ook niet in de leerfase van de machine of het verwante product, indien dergelijke wijzigingen tot een gevaarlijke situatie zouden kunnen leiden;
e)
redelijkerwijs voorzienbare menselijke fouten gedurende de werking niet tot een gevaarlijke situatie leiden;
f)
het traceringslogboek de gegevens die bij een ingreep zijn gegenereerd, en de versies van veiligheidssoftware die zijn geüpload nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld, registreert en gedurende vijf jaar na het uploaden ter beschikking stelt, uitsluitend om de overeenstemming van de machine of het verwante product met deze bijlage aan te tonen, indien een nationale bevoegde autoriteit daar een met redenen omkleed verzoek toe doet.
De besturingssystemen van machines en verwante producten met volledig of gedeeltelijk zelfontwikkelend gedrag of volledig of gedeeltelijk zelfontwikkelende logica die zijn ontworpen om met verschillende niveaus van autonomie te werken, zijn zodanig ontworpen en gebouwd dat:
a)
zij de machine of het verwante product geen handelingen laten uitvoeren buiten zijn vastgelegde taak en bewegingsruimte;
b)
gegevens worden geregistreerd over het veiligheidsgerelateerde besluitvormingsproces voor op software gebaseerde veiligheidssystemen die veiligheidsfuncties waarborgen, met inbegrip van veiligheidscomponenten, nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld, en dat dergelijke gegevens gedurende één jaar na de verzameling ervan worden bewaard, uitsluitend om de overeenstemming van de machine of het verwante product met deze bijlage aan te tonen, indien een bevoegde nationale autoriteit daar een met redenen omkleed verzoek toe doet;
c)
het te allen tijde mogelijk is de machine of het verwante product te corrigeren om de intrinsieke veiligheid ervan te handhaven.
De volgende punten verdienen bijzondere aandacht:
a)
de machine of het verwante product mag niet onverwacht starten;
b)
de parameters van de machine of het verwante product mogen niet op ongecontroleerde wijze veranderen wanneer dit tot gevaarlijke situaties zou kunnen leiden;
c)
```

### eu-machinery-regulation-2023-1230 p-e0e7c4d43016511e1fcd5b60 (context by lk-313791f8-55f8-4d16-b1a3-2c22894d4380)

```text
wijzigingen van de instellingen of regels die door de machine of het verwante product of door de bedieners worden gegenereerd, ook in de leerfase van de machine of het verwante product, moeten worden voorkomen indien dergelijke wijzigingen tot gevaarlijke situaties zouden kunnen leiden;
d)
het stopzetten van de machine of het verwante product mag niet worden verhinderd indien de stopopdracht reeds is gegeven;
e)
geen enkel bewegend deel van de machine of het verwante product en geen enkel stuk dat door de machine of het verwante product wordt vastgehouden mag vallen of worden uitgeworpen;
f)
het automatisch of manueel stopzetten van enig bewegend deel mag niet worden gehinderd;
g)
de beveiligingsinrichtingen moeten volkomen functioneel blijven of een opdracht tot stopzetten geven;
h)
de veiligheidsgerelateerde elementen van het besturingssysteem gelden op een coherente wijze voor een samenstel van machines of verwante producten, of deels voltooide machines of een combinatie daarvan.
In het geval van draadloze besturing mag een storing in de communicatie of verbinding of een gebrekkige verbinding niet tot een gevaarlijke situatie leiden.
1.2.2. Bedieningsorganen
De bedieningsorganen moeten:
a)
duidelijk zichtbaar en herkenbaar zijn en, waar nodig, voorzien zijn van pictogrammen;
b)
zodanig zijn geplaatst dat de bediening veilig, zonder aarzeling of tijdverlies en zonder misverstand kan gebeuren;
c)
zodanig zijn ontworpen dat er een logisch verband bestaat tussen de beweging van het bedieningsorgaan en het bewerkstelligde effect;
```

### eu-machinery-regulation-2023-1230 p-39e0b7597e182e4ff0923847 (context by lk-341b9466-a601-443e-9f40-148c1c495a88, lk-536c8ea0-e209-48dc-a9a7-36c0670a69e8, lk-648e6c18-cd36-41a3-8db7-633a3663591a)

```text
1.1.6. Ergonomie
Onder de beoogde gebruiksomstandigheden moeten de hinder, vermoeidheid en fysieke en psychische belasting waarmee de bediener wordt geconfronteerd, worden weggenomen of tot een minimum worden beperkt, met inachtneming van ten minste de volgende ergonomische beginselen:
a)
het rekening houden met de verscheidenheid aan fysieke afmetingen, kracht en uithoudingsvermogen van de bedieners;
b)
het vermijden van de noodzakelijkheid van veeleisende werkhoudingen of bewegingen en van krachtinspanningen die de capaciteit van de bediener te boven gaan;
c)
het voorhanden zijn van voldoende ruimte opdat de bediener zijn lichaamsdelen vrijelijk kan bewegen;
d)
het vermijden dat de machine het werktempo bepaalt;
e)
het vermijden dat langdurige concentratie is vereist;
f)
het aanpassen van het raakvlak tussen mens en machine op de te voorziene eigenschappen van de bedieners, ook met betrekking tot een machine of een verwant product met voorzien volledig of gedeeltelijk zelfontwikkelend gedrag of voorziene volledig of gedeeltelijk zelfontwikkelende logica die/dat is ontworpen om met verschillende niveaus van autonomie te werken;
g)
waar relevant, het aanpassen van een machine of een verwant product met voorzien volledig of gedeeltelijk zelfontwikkelend gedrag of voorziene volledig of gedeeltelijk zelfontwikkelende logica die/dat is ontworpen om met verschillende niveaus van autonomie te werken om adequaat en passend te reageren op mensen (bijvoorbeeld verbaal via woorden en non-verbaal door middel van gebaren, gezichtsuitdrukkingen of lichaamsbewegingen) en om haar of zijn geplande handelingen (bijvoorbeeld wat de machine of het verwant product gaat doen en waarom) op begrijpelijke wijze aan de bedieners mee te delen.
1.1.7. Bedienerspost
De bedienerspost moet zodanig ontworpen en gebouwd zijn dat ieder risico door uitlaatgassen of zuurstofgebrek wordt vermeden.
Indien de machine of het verwante product bedoeld is om te worden gebruikt in een gevaarlijke omgeving die risico’s voor de gezondheid of de veiligheid van de bediener vertoont, dan wel indien de machine of het verwante product zelf een gevaarlijke omgeving creëert, moet er met passende middelen voor worden gezorgd dat de bediener in goede arbeidsomstandigheden werkt en beschermd is tegen alle voorzienbare gevaren.
In voorkomend geval moet de werkplek van een deugdelijke cabine zijn voorzien, die zo moet zijn ontworpen, gebouwd of uitgerust dat aan de bovengenoemde eisen wordt voldaan. De uitgang moet een snelle ontruiming mogelijk maken. Bovendien moet, in voorkomend geval, een nooduitgang worden voorzien in een andere richting dan de gewone uitgang.
```

### eu-machinery-regulation-2023-1230 p-3d5eb110efd7488dd3ad4f43 (context by lk-4643e0f7-3729-460d-ae2a-71817fdfd129)

```text
Luiken in het grondvlak of het plafond of zijdeuren moeten zodanig zijn ontworpen en gebouwd dat zij niet onopzettelijk kunnen worden geopend, en dat de openingsrichting ervan het risico van vallen bij onverwacht opengaan ondervangt.
6.3.3. Risico in verband met voorwerpen die op de drager vallen
Indien het risico bestaat dat voorwerpen op de drager vallen en personen in gevaar brengen, moet de drager voorzien zijn van een beschermdak.
6.4. Machines en verwante producten die vaste stopplaatsen bedienen
6.4.1. Risico’s voor personen die zich in of op de drager bevinden
De drager moet zodanig zijn ontworpen en gebouwd dat risico’s in verband met contacten tussen personen en/of voorwerpen in of op de drager, en vaste of bewegende elementen worden voorkomen. Indien nodig moet de drager zelf daartoe volledig worden omsloten en worden uitgerust met deuren die voorzien zijn van een vergrendelingsmechanisme dat gevaarlijke bewegingen van de drager verhindert zolang de deuren niet gesloten zijn. De deuren moeten gesloten blijven wanneer de drager stopt tussen stopplaatsen en als er gevaar bestaat voor uit of van de drager vallen.
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd, en indien nodig uitgerust zijn met inrichtingen, dat onbeheerste bewegingen van de drager naar boven of naar beneden worden voorkomen. De inrichtingen moeten in staat zijn om een drager met de maximale werklast bij de voorzienbare maximumsnelheid te stoppen.
De remvertraging bij het stoppen mag geen gevaar opleveren voor de personen die zich in of op de drager bevinden, ongeacht de belasting van de drager.
6.4.2. Besturingssysteem bij de stopplaatsen
De bedieningsorganen bij stopplaatsen, met uitzondering van de noodinrichtingen, mogen geen bewegingen van de drager teweegbrengen wanneer:
a)
de bedieningsorganen in of op de drager worden bediend;
b)
de drager niet bij een stopplaats is.
6.4.3. Toegang tot de drager
De afschermingen bij de stopplaatsen en op de drager moeten zodanig zijn ontworpen en gebouwd dat een veilige overgang naar en van de drager wordt gewaarborgd, rekening houdend met het voorzienbare scala van goederen en personen die moeten worden gehesen of geheven.
6.5. Merktekens
Op de drager moet de noodzakelijke informatie met het oog de veiligheid zijn aangebracht, met inbegrip van:
a)
het maximumaantal personen dat in of op de drager is toegestaan;
```

### eu-machinery-regulation-2023-1230 p-175441637636aa3749e2e1e0 (context by lk-69eb6370-4885-4454-b328-19230e547a59)

```text
energieopnemende buffers, met niet-lineaire karakteristiek of met terugslagdemping;
e)
energieafvoerende buffers;
f)
veiligheidsinrichtingen op vijzels van de hydraulische circuits en als vanginrichtingen gebruikt;
g)
veiligheidsschakelaars met elektronische componenten.
18. Software voor de werking van veiligheidsfuncties.
19. Veiligheidscomponenten met volledig of gedeeltelijk zelfontwikkelend gedrag waarbij wordt gebruikgemaakt van methoden op basis van machinaal leren die veiligheidsfuncties waarborgen.
20. Filtersystemen die bestemd zijn om in machinecabines te worden ingebouwd om bedieners of andere personen te beschermen tegen gevaarlijke materialen en stoffen waaronder gewasbeschermingsmiddelen, en filters voor dergelijke filtersystemen.
BIJLAGE III
ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN BETREFFENDE HET ONTWERP EN DE BOUW VAN MACHINES EN VERWANTE PRODUCTEN
DEEL A
Definities
Voor de toepassing van deze bijlage wordt verstaan onder:
a)
“gevaar”: een mogelijke bron van verwonding of aantasting van de gezondheid;
b)
“gevarenzone”: zone in en/of rondom een machine of een verwant product waarin een persoon blootstaat aan gevaar voor zijn of haar veiligheid of gezondheid;
c)
```

### eu-machinery-regulation-2023-1230 p-6d8be7600869dad41c8bf733 (cited by lk-69eb6370-4885-4454-b328-19230e547a59, lk-a9635287-c5d3-4e1f-84d0-c78fe56f7888)

```text
“blootgestelde persoon”: persoon die zich geheel of gedeeltelijk in een gevarenzone bevindt;
d)
“bediener”: persoon die een machine of een verwant product installeert, laat werken, afstelt, onderhoudt, reinigt, herstelt of verplaatst;
e)
“risico”: combinatie van de waarschijnlijkheid en de ernst van een letsel dat of een aantasting van de gezondheid die zich kan voordoen in een gevaarlijke situatie;
f)
“afscherming”: een onderdeel van een machine of een verwant product dat specifiek wordt gebruikt om te beschermen door middel van een materiële barrière;
g)
“beveiligingsinrichting”: inrichting (anders dan een afscherming) die, alleen of in combinatie met een afscherming, een risico vermindert;
h)
“beoogd gebruik”: gebruik van een machine of een verwant product overeenkomstig de informatie in de gebruiksaanwijzing;
i)
“redelijkerwijs voorzienbaar verkeerd gebruik”: gebruik van een machine of een verwant product op een manier die niet in de gebruiksaanwijzing staat maar het resultaat kan zijn van gemakkelijk voorspelbaar menselijk gedrag.
DEEL B
Algemene beginselen
1. De fabrikant van een machine of een verwant product moet ervoor zorgen dat een risicobeoordeling wordt uitgevoerd om na te gaan welke essentiële veiligheids- en gezondheidseisen op die machine of op dat verwant product van toepassing zijn. Bij het ontwerpen en bouwen van de machine of het verwante product wordt vervolgens rekening gehouden met de resultaten van deze risicobeoordeling om gevaren weg te nemen of, indien dat niet mogelijk is, alle relevante risico’s tot een minimum te beperken.
Via het herhalen van in de eerste alinea bedoelde risicobeoordeling en -beperking moet de fabrikant:
a)
de grenzen van de machine of het verwante product bepalen, zowel uitgaande van het beoogde gebruik als van elk redelijkerwijs voorzienbare verkeerde gebruik daarvan;
b)
```

### eu-machinery-regulation-2023-1230 p-881ea47ad6e5f0df438c12d7 (cited by lk-69eb6370-4885-4454-b328-19230e547a59, lk-a9635287-c5d3-4e1f-84d0-c78fe56f7888)

```text
nagaan welke gevaren door de machine of het verwante product kunnen worden veroorzaakt en welke gevaarlijke situaties daaraan verbonden zijn;
c)
de risico’s inschatten met inachtneming van de ernst van het mogelijke letsel of de aantasting van de gezondheid en de waarschijnlijkheid dat het letsel of de aantasting zich voordoet;
d)
de risico’s beoordelen teneinde, overeenkomstig de doelstelling van deze verordening, te bepalen of risicoreductie vereist is;
e)
de gevaren wegnemen of de aan deze gevaren verbonden risico’s verminderen door de toepassing van beschermingsmaatregelen in de in punt 1.1.2, b), vastgestelde volgorde.
De risicobeoordeling en de risicoreductie omvatten de gevaren die tijdens de levenscyclus van de machine of het verwante product zouden kunnen optreden en die, op het moment dat de machine of het verwante product in de handel wordt gebracht, voorzienbaar zijn, omdat het de beoogde ontwikkeling betreft van het volledig of gedeeltelijk zelfontwikkelende gedrag of de volledig of gedeeltelijk zelfontwikkelende logica van de machine of het verwante product dat ontworpen is om met variërende niveaus van autonomie te functioneren. De risicobeoordeling en de risicoreductie omvatten de risico’s die voortvloeien uit de interacties tussen machines die, teneinde tot hetzelfde resultaat te komen, zodanig zijn opgesteld en worden bestuurd dat zij als één geheel functioneren en dus een machine vormen als omschreven in artikel 3, punt 1), d).
2. De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt. De beginselen van geïntegreerde veiligheid die zijn vastgesteld in punt 1.1.2 en de voorschriften inzake markering van machines en verwante producten als bedoeld in punt 1.7.3 en inzake de gebruiksaanwijzing als bedoeld in punt 1.7.4 gelden echter in alle gevallen.
3. De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd.
4. Deze bijlage bestaat uit zes hoofdstukken. Het eerste hoofdstuk heeft een algemene werkingssfeer en is van toepassing op alle machines en verwante producten. De andere hoofdstukken betreffen bepaalde soorten meer specifieke gevaren. De gehele bijlage moet evenwel worden bekeken om zeker te zijn dat aan alle relevante essentiële veiligheids- en gezondheidseisen is voldaan. Bij het ontwerpen van een machine of een verwant product worden de eisen van het eerste hoofdstuk en de eisen van één of meer andere hoofdstukken in aanmerking genomen, naargelang van de resultaten van de risicobeoordeling uitgevoerd overeenkomstig punt 1 van deze algemene beginselen. Essentiële gezondheids- en veiligheidseisen voor de bescherming van het milieu zijn enkel van toepassing op de machines of verwante producten als bedoeld in punt 2.4.
5. Deze algemene beginselen zijn van toepassing op de risicobeoordeling die door de fabrikant van niet voltooide machines wordt verricht.
1. ESSENTIËLE GEZONDHEIDS- EN VEILIGHEIDSEISEN
1.1. Algemeen
1.1.1. Toepasbaarheid
De verplichtingen uit hoofde van de essentiële veiligheids- en gezondheidseisen zijn van toepassing op niet voltooide machines, voor zover die eisen relevant zijn.
De relevante eisen met betrekking tot niet voltooide machines hebben geen betrekking op de eisen waaraan alleen kan worden voldaan op het moment dat de niet voltooide machine wordt ingebouwd. De in punt 1.1.2 vastgestelde beginselen van geïntegreerde veiligheid zijn echter in alle gevallen van toepassing.
1.1.2. Beginselen van geïntegreerde veiligheid
a)
Machines en verwante producten moeten zodanig ontworpen en gebouwd zijn dat zij geschikt zijn voor hun functie, en bediend, afgesteld en onderhouden kunnen worden zonder dat personen aan een risico worden blootgesteld, waarbij niet alleen rekening wordt gehouden met de omstandigheden tijdens het beoogde gebruik, maar ook met redelijkerwijs voorzienbaar verkeerd gebruik. De beschermingsmaatregelen zijn erop gericht elk risico gedurende de te verwachten levensduur van de machine of het verwante product, met inbegrip van de fasen van het vervoer, het monteren, het ontmantelen, de buitenbedrijfstelling en de sloop, uit te sluiten.
```

### eu-machinery-regulation-2023-1230 p-d6a1a4ba6c326a940f10c3fb (context by lk-a9635287-c5d3-4e1f-84d0-c78fe56f7888)

```text
b)
Bij het kiezen van de meest geschikte oplossingen moet de fabrikant de volgende beginselen toepassen, in de aangeduide volgorde:
i)
de gevaren wegnemen, of, indien dat niet mogelijk is, de risico’s tot een minimum beperken (veiligheid in het ontwerp en de bouw van de machine of het verwante product integreren);
ii)
de noodzakelijke beschermingsmaatregelen treffen voor risico’s die niet kunnen worden uitgesloten;
iii)
de gebruikers informeren over de restrisico’s ten gevolge van een tekortkoming van de getroffen beschermingsmaatregelen, aangeven of een bijzondere opleiding vereist is en aangeven of en wanneer het nodig is om persoonlijke beschermingsmiddelen te verstrekken.
c)
Bij ontwerp en bouw van een machine of een verwant product en bij het opstellen van de gebruiksaanwijzing moet de fabrikant niet alleen het beoogde gebruik van de machine of het verwante product maar ook elk redelijkerwijs voorzienbare verkeerd gebruik voor ogen houden. De machine of het verwante product moet zodanig ontworpen en gebouwd zijn dat abnormaal gebruik, indien dat een risico zou inhouden, wordt voorkomen. In voorkomend geval moet de gebruiksaanwijzing de aandacht van de gebruiker vestigen op manieren waarop de machine of het verwante product niet mag worden gebruikt, maar waarvan de praktijk heeft uitgewezen dat dit wel gebeurt.
d)
Bij ontwerp en bouw van machines of verwante producten moet rekening worden gehouden met de belemmeringen die de bediener ondervindt door een noodzakelijk of voorzienbaar gebruik van persoonlijke beschermingsmiddelen.
e)
Machines en verwante producten moeten zodanig ontworpen en gebouwd zijn dat de gebruiker de veiligheidsfuncties in voorkomend geval kan testen. De machine of het verwante product moet worden geleverd met alle speciale uitrusting en toebehoren en, in voorkomend geval, met een beschrijving van specifieke functionele testprocedures die essentieel zijn om die machine of dat product veilig te kunnen testen, afstellen, onderhouden en gebruiken.
1.1.3. Materialen en producten
De materialen die zijn gebruikt om een machine of een verwant product te bouwen of producten die zijn gebruikt of ontstaan gedurende het gebruik ervan mogen geen gevaar voor de gezondheid of de veiligheid van personen opleveren. Met name bij het gebruik van fluïda moeten machines en verwante producten ontworpen en gebouwd zijn om risico’s als gevolg van vullen, gebruiken, opvangen en afvoeren te voorkomen.
1.1.4. Verlichting
Machines en verwante producten moeten worden geleverd met een ingebouwde, aan de werkzaamheden aangepaste verlichting indien afwezigheid van die ingebouwde verlichting ondanks een normale ruimteverlichting een risico kan inhouden.
Een machine of een verwant product moet zodanig ontworpen en gebouwd zijn dat de verlichting geen hinderlijke schaduwzones, verblinding of gevaarlijke stroboscopische effecten op de bewegende delen veroorzaakt.
Indien bepaalde onderdelen aan de binnenzijde dikwijls moeten worden geïnspecteerd en afgeregeld, moeten zij van een passende verlichting voorzien zijn; dit geldt tevens voor de zones waar afstelling en onderhoud plaatsvinden.
```

### eu-machinery-regulation-2023-1230 p-cd26c88d3198e2525e3940de (context by lk-fb68d1a3-4f4c-4c41-9129-342f74bc6ab1)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“machine”:
a)
samenstel, voorzien van of bestemd om te worden voorzien van een aandrijfsysteem – maar niet op basis van rechtstreeks gebruikte menselijke of dierlijke spierkracht –, van onderling verbonden onderdelen of componenten waarvan er ten minste één kan bewegen, en die samengevoegd worden voor een bepaalde toepassing;
b)
samenstel als bedoeld in punt a), waaraan slechts de componenten voor de montage op de plaats van gebruik of voor de aansluiting op kracht- of aandrijfbronnen ontbreken;
c)
samenstel als bedoeld in de punten a) en b) dat gereed is voor montage en dat alleen in deze staat kan functioneren na montage op een vervoermiddel of montage in een gebouw of bouwwerk;
d)
samenstel van machines als bedoeld in de punten a), b) en c) of van niet voltooide machines, dat – teneinde tot hetzelfde resultaat te komen – zodanig is opgesteld en wordt bestuurd dat het als één geheel functioneert;
e)
samenstel van onderling verbonden onderdelen of componenten waarvan er ten minste één kan bewegen, die in hun samenhang bestemd zijn voor het heffen van lasten en waarvan de enige krachtbron rechtsreeks uitgeoefende menselijke spierkracht is;
f)
samenstel als bedoeld in de punten a) tot en met e) waarop enkel de software voor de specifieke, door de fabrikant bedoelde toepassing ervan ontbreekt;
2)
“verwisselbaar uitrustingsstuk”: inrichting die na inbedrijfstelling van een machine of een landbouw- of bosbouwtrekker door de bediener hieraan wordt gekoppeld om deze een andere of nieuwe functie te geven, mits het uitrustingsstuk geen gereedschap is;
3)
```

### eu-machinery-regulation-2023-1230 p-a4925c4bee0b782875a8f1d3 (cited by lk-fb68d1a3-4f4c-4c41-9129-342f74bc6ab1)

```text
“veiligheidscomponent”: fysieke of digitale component, met inbegrip van software, van een product dat binnen het toepassingsgebied van deze verordening valt, die ontworpen of bedoeld is om een veiligheidsfunctie te vervullen en die afzonderlijk in de handel wordt gebracht, waarvan het niet of verkeerd functioneren de veiligheid van personen in gevaar brengt, maar die niet nodig is voor de werking van dat product, of die door gewone componenten kan worden vervangen om dat product te doen werken;
4)
“veiligheidsfunctie”: functie van een beschermende maatregel die ontworpen is om een risico weg te nemen of, indien dat niet mogelijk is, te verminderen, en die, indien zij uitvalt, tot een toename van dat risico zou kunnen leiden;
5)
“hijs- of hefgereedschap”: niet vast met de hijs- of hefmachine verbonden onderdeel of uitrustingsstuk voor het hijsen of heffen van een last dat tussen de machine en de last of op de last zelf wordt aangebracht dan wel bestemd is om een integrerend deel van de last uit te maken en dat afzonderlijk in de handel wordt gebracht, met inbegrip van stroppen en componenten daarvan;
6)
“kettingen”: kettingen die zijn ontworpen en geproduceerd voor hijs- en hefdoeleinden als onderdeel van hijs- of hefmachines of van hijs- of hefgereedschap;
7)
“kabels”: kabels die zijn ontworpen en geproduceerd voor hijs- en hefdoeleinden als onderdeel van hijs- of hefmachines of van hijs- of hefgereedschap;
8)
“banden”: banden die zijn ontworpen en geproduceerd voor hijs- en hefdoeleinden als onderdeel van hijs- of hefmachines of van hijs- of hefgereedschap;
9)
“verwijderbare mechanische overbrengingsinrichting”: een verwijderbare component voor krachtoverbrenging tussen een machine met eigen aandrijving of een trekker en een andere machine of een verwant product door ze te verbinden bij de eerste vaste aslager; wanneer de inrichting samen met een afscherming in de handel wordt gebracht, moeten de inrichting en de afscherming als één product worden beschouwd;
10)
“niet voltooide machine”: samenstel dat nog geen machine vormt, aangezien het niet zelfstandig een bepaalde toepassing kan realiseren, en dat slechts is bedoeld om te worden ingebouwd in of te worden samengebouwd met andere, al dan niet voltooide, machines of uitrusting om een machine te vormen;
11)
“op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een product dat binnen het toepassingsgebied van deze verordening valt, met het oog op distributie of gebruik op de markt van de Unie;
12)
“in de handel brengen”: het voor het eerst in de Unie op de markt aanbieden van een product dat binnen het toepassingsgebied van deze verordening valt;
13)
```

### eu-machinery-regulation-2023-1230 p-c3df66fcf0df5610ae4acf6b (context by lk-fb68d1a3-4f4c-4c41-9129-342f74bc6ab1)

```text
“inbedrijfstelling”: eerste gebruik in de Unie van machines of verwante producten overeenkomstig het gebruiksdoel;
14)
“essentiële gezondheids- en veiligheidseisen”: de in bijlage III opgenomen bindende bepalingen betreffende het ontwerp en de bouw van producten die binnen het toepassingsgebied van deze verordening vallen, om te zorgen voor een hoog beschermingsniveau van de gezondheid en de veiligheid van personen en, in voorkomend geval, huisdieren en eigendommen en, indien van toepassing, van het milieu;
15)
“harmonisatiewetgeving van de Unie”: alle wetgeving van de Unie die de voorwaarden voor het verhandelen van producten harmoniseert;
16)
“substantiële wijziging”: niet door de fabrikant voorziene of geplande wijziging van een machine of verwant product met fysieke of digitale middelen nadat die machine of dat verwante product in de handel is gebracht of in bedrijf is gesteld, die gevolgen heeft voor de veiligheid van die machine of dat verwante product, door een nieuw gevaar te creëren of een bestaand risico te vergroten, zodat het volgende vereist is:
a)
de toevoeging van afschermingen of beveiligingsinrichtingen aan die machine of dat verwante product waarvan de realisatie een wijziging vereist van het bestaande veiligheidscontrolesysteem, of
b)
de vaststelling van aanvullende beschermingsmaatregelen om de stabiliteit of de mechanische sterkte van de machine of dat verwante product te waarborgen;
17)
“gebruiksaanwijzing”: door de fabrikant bij het in de handel brengen of in bedrijf stellen van de machine of het verwante product verstrekte informatie om de gebruiker van de machine of het verwante product op de hoogte te brengen van het beoogde en juiste gebruik van die machine of dat verwante product, alsook informatie over bij het gebruik of de installatie van de machine of het verwante product te nemen voorzorgsmaatregelen, met inbegrip van informatie over de veiligheidsaspecten en over de wijze waarop ervoor moet worden gezorgd dat die machine of dat verwante product veilig blijft en gedurende zijn hele levensduur berekend blijft op zijn taak;
18)
“fabrikant”: elke natuurlijke of rechtspersoon die:
a)
producten die binnen het toepassingsgebied van deze verordening vallen, vervaardigt of deze producten laat ontwerpen of vervaardigen, en die die producten onder zijn of haar eigen naam of merk in de handel brengt; of
b)
producten die binnen het toepassingsgebied van deze verordening vallen, voor eigen gebruik vervaardigt en in bedrijf stelt;
19)
```

