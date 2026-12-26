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

## lk-b59c0d3f-ec16-4f24-aa51-834aeb6ee286

- inputSha256: `15c78efa626af9c46272501010f838bdd79f87be654c34e348d209fafb478218`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-77bddf82d72443804e719841 (context), eu-machinery-regulation-2023-1230/p-addd611650199f295220ac63 (cited), eu-machinery-regulation-2023-1230/p-47ed16b58016e1935d9aa305 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b59c0d3f-ec16-4f24-aa51-834aeb6ee286","kind":"obligation","title":"Machinery Regulation: incorporation declaration in assembly instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-addd611650199f295220ac63","quote":"De montagehandleiding voor niet voltooide machines moet de EU-inbouwverklaring, of het internetadres of de machineleesbare code om de EU-inbouwverklaring te raadplegen, bevatten."}],"actor":{"text":"Manufacturer of partly completed machinery.","evidenceIds":["e1"]},"action":{"text":"Include the EU declaration of incorporation or an internet address or machine-readable code to access it in the assembly instructions.","evidenceIds":["e1"]},"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Regulation (EU) 2023/1230 generally applies from 20 January 2027; exceptions, including crisis amendments and their effective dates, require separate verification. Do not equate manufacturer requirements with ordinary site employer duties."]}
```

## lk-b8465e0b-e34f-44f9-a732-8cd2ad2a64e5

- inputSha256: `07c3aa8ff06a72b3dab34b099a087b262a2bcb8b279a9d993b355c4d3f215f82`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-f30b86420c322dc46e54e22c (context), eu-machinery-regulation-2023-1230/p-0cda06421fee36a750866d1a (cited), eu-machinery-regulation-2023-1230/p-2447fa01fa269b432e343afd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b8465e0b-e34f-44f9-a732-8cd2ad2a64e5","kind":"obligation","title":"Regulation: prevent dangerous drift from stopped position","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-0cda06421fee36a750866d1a","quote":"Wanneer een deel van een machine of verwant product tot stilstand is gebracht, moet iedere verschuiving vanuit die stilstandpositie door ongeacht welke andere oorzaak dan het hanteren van de bedieningsorganen worden voorkomen of dusdanig geschieden dat zij geen gevaar vormt."}],"actor":{"text":"Manufacturer of machinery or related products.","evidenceIds":["e1"]},"action":{"text":"Prevent unintended movement from a stopped position or ensure it is not hazardous.","evidenceIds":["e1"]},"conditions":[{"text":"Part has been stopped; movement not caused by operating controls.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role and applicable version; empty exceptions does not establish that none exist.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-b863e507-21ac-46f4-bd36-5101d6658f06

- inputSha256: `6b56ddfd4896af68b64607530631e7f08a2c9b4105ee6914600be60f85da553e`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-09320fff757e20c748f67c46 (context), eu-machinery-regulation-2023-1230/p-2e08b0506fe2aa93d2aeaca6 (cited), eu-machinery-regulation-2023-1230/p-14bf2a541758b9d75ddae6c6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b863e507-21ac-46f4-bd36-5101d6658f06","kind":"obligation","title":"Declaration of conformity: address of permanently installed lifting machinery","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-2e08b0506fe2aa93d2aeaca6","quote":"Voor hijs- of hefmachines die bestemd zijn om permanent in een gebouw of een constructie te worden geïnstalleerd en die niet in de bedrijfsruimten van de fabrikant maar alleen op de plaats van gebruik kunnen worden gemonteerd, het adres van die plaats."}],"actor":{"text":"Manufacturer issuing an EU declaration of conformity for lifting machinery","evidenceIds":["e1"]},"action":{"text":"Include the place-of-use address for lifting machinery intended for permanent installation in a building or structure that can only be assembled at the place of use rather than at the manufacturer’s premises.","evidenceIds":["e1"]},"conditions":[{"text":"Permanent installation in building or structure; assembly possible only at place of use.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-bc2db08e-04b4-4c28-89a8-375814789df2

- inputSha256: `2ad7f948d6668880e56e1fe6783db820bff2dac17344a1311c54ff32705b2767`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-bca7cd1444230586cce761ad (context), eu-machinery-regulation-2023-1230/p-eb6494963134e48457d868aa (cited), eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc2db08e-04b4-4c28-89a8-375814789df2","kind":"threshold","title":"Regulation: lifting dynamic testing coefficient and combined movements","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb6494963134e48457d868aa","quote":"De machines of de verwante producten moet zodanig zijn ontworpen en gebouwd dat zij zonder defect de dynamische test, die wordt verricht met de maximale werklast vermenigvuldigd met de dynamische-testcoëfficiënt, kunnen doorstaan. Deze dynamische-testcoëfficiënt wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 1,1. Deze tests worden in de regel uitgevoerd met de aangegeven nominale snelheden. Wanneer de bedieningskring van de machine of het verwante product meerdere gelijktijdige bewegingen toelaat, moeten de tests worden uitgevoerd onder de ongunstigste omstandigheden, hetgeen over het algemeen het geval is wanneer de bewegingen worden gecombineerd."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Design and build lifting machinery to withstand dynamic testing without defect at maximum working load multiplied by a suitable dynamic test coefficient, normally 1.1; normally test at specified nominal speeds and under the most unfavourable conditions if simultaneous movements are possible.","evidenceIds":["e1"]},"conditions":[{"text":"Simultaneous movements possible: test under most unfavourable conditions.","evidenceIds":["e1"]}],"quantities":[{"text":"Normally 1.1; suitable coefficient must ensure adequate safety; not an in-service inspection factor.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-bc823ca4-fd31-4cf1-bb22-74f395640beb

- inputSha256: `837d8bbc3925247519d3189118c7d193dba2bea6244bb418dc3256be5de8b6f6`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-24c709e37d5afc75239b913d (context), eu-machinery-regulation-2023-1230/p-edb65e5d714e93ece1711b83 (cited), eu-machinery-regulation-2023-1230/p-e9733704d0f33a86c6bef379 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc823ca4-fd31-4cf1-bb22-74f395640beb","kind":"obligation","title":"EU type-examination: notification and supplementary approval of changes","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-edb65e5d714e93ece1711b83","quote":"De fabrikant moet de aangemelde instantie die de technische documentatie betreffende het certificaat van EU-typeonderzoek bewaart, op de hoogte brengen van elke wijziging van het goedgekeurde type en van elke wijziging van de technische documentatie die van invloed kunnen zijn op de conformiteit van de machine of het verwante product met de toepasselijke essentiële gezondheids- en veiligheidseisen of de voorwaarden voor de geldigheid van dat certificaat. Dergelijke wijzigingen vereisen een aanvullende goedkeuring in de vorm van een aanvulling op het oorspronkelijke certificaat van EU-typeonderzoek."}],"actor":{"text":"Manufacturer holding EU type-examination certificate","evidenceIds":["e1"]},"action":{"text":"Notify the notified body retaining the technical documentation of changes to the approved type or technical documentation that can affect conformity or certificate validity conditions; obtain supplementary approval in the form of a supplement to the original certificate.","evidenceIds":["e1"]},"conditions":[{"text":"Changes potentially affecting conformity or certificate validity conditions.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-bf665c45-8a26-4313-8a39-b80db41fa93b

- inputSha256: `a822fd53b172ead11c10c51aa10acaa6842d9e3480e6f5f0f0b26a3ec88b9f10`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-a690196d8972b0405c74ec13 (context), eu-machinery-regulation-2023-1230/p-20dcd5e1902bd61cb845a859 (cited), eu-machinery-regulation-2023-1230/p-eb2dacab1225dd1cdf18d9f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf665c45-8a26-4313-8a39-b80db41fa93b","kind":"obligation","title":"Autonomous mobile machinery independent safety functions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-20dcd5e1902bd61cb845a859","quote":"Voor autonome mobiele machines en verwante producten moet het besturingssysteem zodanig ontworpen zijn dat het de veiligheidsfuncties zelf uitvoert, zoals in dit punt beschreven, zelfs wanneer via een toezichtfunctie op afstand de opdracht voor de handelingen wordt gegeven."}],"actor":{"text":"Manufacturer designing autonomous mobile machinery controls","evidenceIds":["e1"]},"action":{"text":"Ensure control system performs safety functions itself even when actions are commanded via remote supervision.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-c3c4cf30-149e-41e1-9c2a-5809b1d0d4f1

- inputSha256: `4c8fe5b56fcc2f30f8454552621330c4159477b9de83631a982cbde2110a18cf`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-dc53fb9d1039870063b36657 (context), eu-machinery-regulation-2023-1230/p-568d707fac43f00eb3ea2fca (cited), eu-machinery-regulation-2023-1230/p-f30b86420c322dc46e54e22c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c3c4cf30-149e-41e1-9c2a-5809b1d0d4f1","kind":"obligation","title":"Machinery Regulation: moving parts guarding","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-568d707fac43f00eb3ea2fca","quote":"De bewegende delen van machines en verwante producten moeten zijn ontworpen en gebouwd om een risico op aanraking waardoor zich ongelukken zouden kunnen voordoen, te voorkomen, of moeten, wanneer risico’s blijven bestaan, voorzien zijn van afschermingen of beveiligingsinrichtingen."}],"actor":{"text":"Manufacturer of machinery or related products.","evidenceIds":["e1"]},"action":{"text":"Prevent dangerous contact with moving parts through design and construction or use guards or protective devices if risks remain.","evidenceIds":["e1"]},"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Regulation (EU) 2023/1230 generally applies from 20 January 2027; exceptions, including crisis amendments and their effective dates, require separate verification. Do not equate manufacturer requirements with ordinary site employer duties."]}
```

## lk-c3c75e0a-5e1c-4c3a-a698-8a3cc2491371

- inputSha256: `a3345c1d0bfa47d66671f4a66e5253b9c50420445b0876af36941104c5f0c5d1`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-a4925c4bee0b782875a8f1d3 (context), eu-machinery-regulation-2023-1230/p-c3df66fcf0df5610ae4acf6b (cited), eu-machinery-regulation-2023-1230/p-59a6ba579520b939290b93d4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c3c75e0a-5e1c-4c3a-a698-8a3cc2491371","kind":"definition","title":"Substantial modification of machinery after market placement or commissioning","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c3df66fcf0df5610ae4acf6b","quote":"“substantiële wijziging”: niet door de fabrikant voorziene of geplande wijziging van een machine of verwant product met fysieke of digitale middelen nadat die machine of dat verwante product in de handel is gebracht of in bedrijf is gesteld, die gevolgen heeft voor de veiligheid van die machine of dat verwante product, door een nieuw gevaar te creëren of een bestaand risico te vergroten, zodat het volgende vereist is:"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c3df66fcf0df5610ae4acf6b","quote":"de toevoeging van afschermingen of beveiligingsinrichtingen aan die machine of dat verwante product waarvan de realisatie een wijziging vereist van het bestaande veiligheidscontrolesysteem, of"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c3df66fcf0df5610ae4acf6b","quote":"de vaststelling van aanvullende beschermingsmaatregelen om de stabiliteit of de mechanische sterkte van de machine of dat verwante product te waarborgen;"}],"actor":{"text":"Person assessing physical or digital machinery modifications","evidenceIds":["e1","e2","e3"]},"action":{"text":"Classify an unplanned or unforeseen modification as substantial when it occurs after market placement or putting into service, affects safety by creating a new hazard or increasing an existing risk, and requires either specified guard or protective device additions changing the safety control system, or additional measures for stability or mechanical strength.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"All introductory criteria plus either of the two protective-measure alternatives; not every repair or software update qualifies.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-c3e3a124-77b8-4833-b7e0-baa171a72183

- inputSha256: `e82ae100eec43c10168c0997ff24c5ffd3b81e7a5e440bcf73587c1f3be3fbed`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (context), eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (cited), eu-machinery-regulation-2023-1230/p-3e3e9852e8b16d78265f85ec (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c3e3a124-77b8-4833-b7e0-baa171a72183","kind":"obligation","title":"Regulation: inspection and maintenance crushing clearance","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-b3ad709470042de5f5b142d1","quote":"Indien het risico bestaat dat personen die zich tijdens inspectie of onderhoud onder of boven de drager bevinden, bekneld kunnen raken tussen de drager en vaste gedeelten, moet voor voldoende vrije ruimte worden gezorgd door middel van veiligheidsruimten of door mechanische inrichtingen die de beweging van de drager blokkeren."}],"actor":{"text":"Manufacturer of machinery serving fixed landings.","evidenceIds":["e1"]},"action":{"text":"Provide sufficient clearance via safety spaces or mechanical devices blocking carrier movement if inspection or maintenance exposes persons above or below the carrier to crushing.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-c5818263-2d12-4ca1-b8d4-e377c80f04f7

- inputSha256: `3737190e45ccd405a46e56fac8031be2fd0533e37e5273e5257050fb5024defc`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-8b9974c3e97a8e10fb3e2470 (context), eu-machinery-regulation-2023-1230/p-5e908a5bf994d29495c320cb (cited), eu-machinery-regulation-2023-1230/p-41aa8aaa83180edc79199de0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c5818263-2d12-4ca1-b8d4-e377c80f04f7","kind":"obligation","title":"Woodworking machinery automatic braking","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-5e908a5bf994d29495c320cb","quote":"de machines en verwante producten moeten zijn uitgerust met een automatische rem die het werktuig binnen voldoende korte tijd tot stilstand brengt wanneer het risico bestaat dat het werktuig wordt aangeraakt terwijl het vertraagt;"}],"actor":{"text":"Manufacturer of machinery for wood or physically similar material","evidenceIds":["e1"]},"action":{"text":"Provide automatic braking stopping the tool sufficiently quickly where contact during deceleration is a risk.","evidenceIds":["e1"]},"conditions":[{"text":"Risk of contact with woodworking tool during deceleration.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-regulation-2023-1230 p-77bddf82d72443804e719841 (context by lk-b59c0d3f-ec16-4f24-aa51-834aeb6ee286)

```text
de tekeningen, schema’s, beschrijvingen en toelichtingen die nodig zijn om de niet voltooide machine in te bouwen in de afgewerkte machine, die te onderhouden en te repareren en om de correcte werking ervan te controleren;
c)
waarschuwingen betreffende te ontraden gebruik van de niet voltooide machine dat, naar uit ervaring is gebleken, van de machine kan worden gemaakt;
d)
instructies voor de montage, installatie en aansluiting van de machine, met inbegrip van tekeningen, schema’s en de bevestigingsmiddelen, en aanduiding van het chassis of de installatie waarop de niet voltooide machine moet worden gemonteerd;
e)
informatie over lawaai of trillingen die door het inbouwen waarschijnlijk zullen afnemen;
f)
informatie over de essentiële gezondheids- en veiligheidseisen in bijlage III die op de niet voltooide machine van toepassing zijn;
g)
de essentiële kenmerken van de gereedschappen die op de niet voltooide machine kunnen worden gemonteerd;
h)
de voorwaarden waaronder de niet voltooide machine voldoet aan de stabiliteitseis tijdens gebruik, vervoer, montage en ontmanteling, alsmede wanneer deze buiten bedrijf is, tijdens tests en bij voorzienbare storingen;
i)
instructies met het oog op het veilig vervoeren, verplaatsen en opslaan van de niet voltooide machine, met vermelding van de massa en de verschillende onderdelen ervan, indien deze regelmatig afzonderlijk moeten worden vervoerd;
j)
de te volgen werkwijze bij ongevallen of storingen; indien het optreden van een blokkering waarschijnlijk is, de werkwijze om de blokkering van de uitrusting zonder risico te verhelpen;
k)
de beschrijving van de afstellings- en onderhoudswerkzaamheden die de gebruiker moet verrichten alsook het in acht te nemen preventieve onderhoud waarbij rekening moet worden gehouden met het ontwerp;
l)
```

### eu-machinery-regulation-2023-1230 p-addd611650199f295220ac63 (cited by lk-b59c0d3f-ec16-4f24-aa51-834aeb6ee286)

```text
instructies met het oog op het veilig afstellen en onderhouden van de niet voltooide machine, met inbegrip van de daarbij te nemen beschermingsmaatregelen;
m)
specificaties betreffende de te gebruiken vervangingsonderdelen, indien deze van invloed zijn op de gezondheid en de veiligheid van de bedieners;
n)
een duidelijke beschrijving van de versie van de montagehandleiding die overeenkomt met het niet voltooide machinemodel.
Indien de niet voltooide machine bestemd is om te worden gebruikt in machines waarop bijlage III, hoofdstukken 2 tot en met 6, van toepassing is, moet de montagehandleiding ook relevante informatie bevatten die in de gebruiksaanwijzing voor deze machine moet worden gebruikt.
3. De montagehandleiding voor niet voltooide machines moet de EU-inbouwverklaring, of het internetadres of de machineleesbare code om de EU-inbouwverklaring te raadplegen, bevatten.
BIJLAGE XII
CONCORDANTIETABEL
Richtlijn 2006/42/EG
Deze verordening
```

### eu-machinery-regulation-2023-1230 p-47ed16b58016e1935d9aa305 (context by lk-b59c0d3f-ec16-4f24-aa51-834aeb6ee286)

```text
Artikel 1
```

### eu-machinery-regulation-2023-1230 p-f30b86420c322dc46e54e22c (context by lk-b8465e0b-e34f-44f9-a732-8cd2ad2a64e5, lk-c3c4cf30-149e-41e1-9c2a-5809b1d0d4f1)

```text
a)
vaste afschermingen zijn als bedoeld in punt 1.4.2.1; of
b)
beweegbare afschermingen met vergrendeling zijn als bedoeld in punt 1.4.2.2.
Als frequente toegang te verwachten is, moeten beweegbare afschermingen met vergrendeling worden gebruikt.
1.3.8.2. Bewegende delen voor bewerking
Afschermingen of beveiligingsinrichtingen die dienen ter bescherming van personen tegen gevaren in verband met bewegende delen voor bewerking, moeten:
a)
vaste afschermingen zijn als bedoeld in punt 1.4.2.1; of
b)
beweegbare afschermingen met vergrendeling zijn als bedoeld in punt 1.4.2.2; of
c)
beveiligingsinrichtingen zijn als bedoeld in punt 1.4.3; of
d)
een combinatie zijn van bovenstaande elementen.
Indien bepaalde bewegende delen voor bewerking echter niet volledig onbereikbaar kunnen worden gemaakt wanneer zij in werking zijn omdat een handeling van de bediener vereist is, moeten deze delen worden voorzien van:
a)
vaste afschermingen of beweegbare afschermingen met vergrendeling die de niet bij de werkzaamheden gebruikte delen onbereikbaar maken; en
b)
instelbare afschermingen als bedoeld in punt 1.4.2.3 die de toegang beperken tot de bij de werkzaamheden gebruikte bewegende delen die bereikbaar moeten zijn.
```

### eu-machinery-regulation-2023-1230 p-0cda06421fee36a750866d1a (cited by lk-b8465e0b-e34f-44f9-a732-8cd2ad2a64e5)

```text
1.3.9. Risico’s in verband met niet-gecontroleerde bewegingen
Wanneer een deel van een machine of verwant product tot stilstand is gebracht, moet iedere verschuiving vanuit die stilstandpositie door ongeacht welke andere oorzaak dan het hanteren van de bedieningsorganen worden voorkomen of dusdanig geschieden dat zij geen gevaar vormt.
1.4. Vereiste kenmerken van afschermingen en beveiligingsinrichtingen
1.4.1. Algemene eisen
Afschermingen en beveiligingsinrichtingen:
a)
moeten stevig in elkaar zitten;
b)
moeten stevig op hun plaats worden gehouden;
c)
mogen geen nieuwe gevaren met zich meebrengen;
d)
mogen niet gemakkelijk omzeild of buiten werking gesteld kunnen worden;
e)
moeten ver genoeg van de gevarenzone verwijderd zijn;
f)
dienen het zicht op de werkzaamheden zo min mogelijk te belemmeren; en
g)
moeten essentiële werkzaamheden met betrekking tot de installatie en/of vervanging van apparatuur alsmede onderhoudswerkzaamheden mogelijk maken door de toegang te beperken tot uitsluitend het gedeelte waar de werkzaamheden moeten worden verricht, indien mogelijk zonder dat de afscherming hoeft te worden verwijderd of de beveiligingsinrichting hoeft te worden uitgeschakeld.
Afschermingen moeten bovendien, voor zover mogelijk, bescherming bieden tegen vallende of uitgeworpen materialen of voorwerpen, alsook tegen emissies die door machines of verwante producten worden uitgestoten.
```

### eu-machinery-regulation-2023-1230 p-2447fa01fa269b432e343afd (context by lk-b8465e0b-e34f-44f9-a732-8cd2ad2a64e5)

```text
1.4.2. Bijzondere eisen voor afschermingen
1.4.2.1. Vaste afschermingen
Vaste afschermingen moeten zodanig zijn bevestigd dat zij alleen met behulp van gereedschap kunnen worden geopend of verwijderd.
Bij demontage moeten de bevestigingsmiddelen met de afschermingen of met de machine of het verwante product verbonden blijven.
Waar mogelijk moet ervoor worden gezorgd dat afschermingen niet zonder hun bevestigingsmiddelen op hun plaats kunnen blijven.
1.4.2.2. Beweegbare afschermingen met vergrendeling
Beweegbare afschermingen met vergrendeling moeten:
a)
wanneer zij geopend zijn, zoveel mogelijk met de machine of het verwante product verbonden blijven; en
b)
zodanig worden ontworpen en gebouwd dat zij enkel met een opzettelijke handeling kunnen worden afgesteld.
Beweegbare afschermingen met vergrendeling moeten vergezeld gaan van een vergrendelinrichting die:
a)
voorkomt dat de gevaarlijke functies van de machine of het verwante product in werking treden voordat die afscherming gesloten is; en
b)
een stopopdracht geeft wanneer die afscherming niet langer gesloten is.
Indien de bediener de gevarenzone kan bereiken voordat het risico dat uit de gevaarlijke functies van de machine of het verwante product voortvloeit, is geweken, moeten de beweegbare afschermingen niet alleen met een vergrendelinrichting, maar ook met een voorziening voor het vergrendelen van de afscherming worden gecombineerd die:
a)
voorkomt dat de gevaarlijke functies van de machine of het verwante product in werking treden voordat de afscherming gesloten en vergrendeld is; en
b)
```

### eu-machinery-regulation-2023-1230 p-09320fff757e20c748f67c46 (context by lk-b863e507-21ac-46f4-bd36-5101d6658f06)

```text
f)
wanneer geharmoniseerde normen of gemeenschappelijke specificaties niet of slechts gedeeltelijk zijn toegepast, een beschrijving van de andere technische specificaties die zijn toegepast om te voldoen aan alle toepasselijke essentiële gezondheids- en veiligheidseisen;
g)
rapporten en/of resultaten van de ontwerpberekeningen, tests, inspecties en onderzoeken die zijn uitgevoerd om de overeenstemming van de niet voltooide machine met de toepasselijke essentiële gezondheids- en veiligheidseisen te controleren;
h)
een beschrijving van de middelen die de fabrikant bij de productie van de niet voltooide machine heeft gebruikt om de overeenstemming van de niet voltooide machine met de ontwerpspecificaties te garanderen;
i)
een kopie van de in bijlage XI vermelde montagehandleiding voor de niet voltooide machine;
j)
in geval van in serie vervaardigde niet voltooide machines, de interne bepalingen die worden toegepast om de overeenstemming van de niet voltooide machines met de toepasselijke essentiële gezondheids- en veiligheidseisen te handhaven;
k)
de broncode of de programmeringslogica van de veiligheidssoftware, indien een bevoegde nationale autoriteit die nodig heeft om de overeenstemming met de essentiële gezondheids- en veiligheidseisen van bijlage III te controleren en zij daar een met redenen omkleed verzoek toe doet;
l)
voor met sensoren gevoede, op afstand aangedreven of autonome niet voltooide machines, indien de veiligheidsgerelateerde handelingen worden gestuurd door sensorgegevens, een beschrijving, in voorkomend geval, van de algemene kenmerken, mogelijkheden en beperkingen van het systeem, de gegevens en de ontwikkelings-, test- en valideringsprocessen die zijn gebruikt;
m)
de resultaten van onderzoek en tests met betrekking tot de componenten, het toebehoren of de niet voltooide machine die de fabrikant heeft uitgevoerd om vast te stellen of deze qua ontwerp en bouw veilig gemonteerd en ingebouwd kan worden.
BIJLAGE V
EU-CONFORMITEITSVERKLARING EN EU-INBOUWVERKLARING
DEEL A
EU-conformiteitsverklaring van machines en verwante producten nr. … ( 6 )
```

### eu-machinery-regulation-2023-1230 p-2e08b0506fe2aa93d2aeaca6 (cited by lk-b863e507-21ac-46f4-bd36-5101d6658f06)

```text
De EU-conformiteitsverklaring moet de onderstaande informatie bevatten:
1.
De machine of het verwante product (product, type, model, partij of serienummer) of de substantieel gewijzigde machine of het verwante product.
2.
Naam en adres van de fabrikant en, indien van toepassing, de gemachtigde van de fabrikant.
3.
Voor hijs- of hefmachines die bestemd zijn om permanent in een gebouw of een constructie te worden geïnstalleerd en die niet in de bedrijfsruimten van de fabrikant maar alleen op de plaats van gebruik kunnen worden gemonteerd, het adres van die plaats.
4.
Deze conformiteitsverklaring wordt op geheel eigen verantwoording van de fabrikant verstrekt.
5.
Voorwerp van de verklaring (beschrijving aan de hand waarvan de machine of het verwante product kan worden getraceerd; deze kan, indien nodig voor de identificatie van de machine of het verwante product, een voldoende duidelijke afbeelding in kleur omvatten).
6.
Het in punt 5 bedoelde voorwerp van de verklaring is in overeenstemming met de volgende harmonisatiewetgeving van de Unie.
7.
Referentiegegevens van de in artikel 20, lid 1, bedoelde geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties die werden toegepast, met vermelding van de datum van de bekendmaking van de referentie van geharmoniseerde normen in het Publicatieblad van de Europese Unie of van de gemeenschappelijke specificatie, of andere technische specificaties waarop de conformiteitsverklaring betrekking heeft, met vermelding van de datum van de desbetreffende specificatie. Bij gedeeltelijk toegepaste geharmoniseerde normen of gemeenschappelijke specificaties moet in de EU-conformiteitsverklaring worden gespecificeerd welke delen werden toegepast.
8.
Indien van toepassing: “De aangemelde instantie … (naam, nummer) … heeft het EU-typeonderzoek (module B) verricht en het certificaat van EU-typeonderzoek … (verwijzing naar dat certificaat) afgegeven, gevolgd door conformiteit met het type op basis van interne productiecontrole (module C) of conformiteit op basis van eenheidskeuring (module G) of volledige kwaliteitsborging (module H)”.
9.
Indien van toepassing: “De machine of het verwante product is onderworpen aan de conformiteitsbeoordelingsprocedure op basis van interne productiecontrole (module A)”.
10.
```

### eu-machinery-regulation-2023-1230 p-14bf2a541758b9d75ddae6c6 (context by lk-b863e507-21ac-46f4-bd36-5101d6658f06)

```text
Aanvullende informatie:
Ondertekend voor en namens: …
(plaats en datum van afgifte):
(naam, functie) (handtekening):
DEEL B
EU-inbouwverklaring betreffende niet voltooide machines nr. … ( 7 )
De inbouwverklaring bevat de volgende gegevens:
1.
Niet voltooide machine (product, type, model, partij of serienummer).
2.
Naam en adres van de fabrikant en, indien van toepassing, de gemachtigde van de fabrikant.
3.
Deze inbouwverklaring wordt op geheel eigen verantwoording van de fabrikant verstrekt.
4.
Voorwerp van de verklaring (beschrijving aan de hand waarvan de niet voltooide machine kan worden getraceerd: deze kan, indien nodig voor de identificatie van de niet voltooide machine, een voldoende duidelijke afbeelding in kleur omvatten).
5.
Een zin om te verklaren welke essentiële gezondheids- en veiligheidseisen van bijlage III bij Verordening (EU) 2023/1230 van het Europees Parlement en de Raad ( 8 ) toegepast en vervuld zijn, waarin wordt vermeld dat de relevante technische documenten overeenkomstig bijlage IV, deel B, zijn opgesteld, alsmede in voorkomend geval een conformiteitsverklaring van de niet voltooide machine met andere toepasselijke harmonisatiewetgeving van de Unie.
6.
Referentiegegevens van de in artikel 20, lid 1, bedoelde geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties die werden toegepast, met vermelding van de datum van de norm of gemeenschappelijke specificatie, of andere technische specificaties waarop de conformiteitsverklaring betrekking heeft, met vermelding van de datum van de desbetreffende specificatie. Bij gedeeltelijk toegepaste geharmoniseerde normen of gemeenschappelijke specificaties moet in de EU-inbouwverklaring worden gespecificeerd welke delen werden toegepast.
7.
```

### eu-machinery-regulation-2023-1230 p-bca7cd1444230586cce761ad (context by lk-bc2db08e-04b4-4c28-89a8-375814789df2)

```text
a)
“hijs- of hefverrichting”: verplaatsing van ladingseenheden bestaande uit goederen en/of personen waarbij op een bepaald moment een verandering van niveau vereist is;
b)
“geleide last”: last waarvan de volledige verplaatsing gebeurt langs starre of soepele geleiders waarvan de plaats in de ruimte door vaste punten wordt bepaald;
c)
“gebruikscoëfficiënt”: rekenkundige verhouding tussen de door de fabrikant gegarandeerde last die door een component kan worden gehouden, en de maximale werklast die op de component is aangegeven;
d)
“testcoëfficiënt”: rekenkundige verhouding tussen de last die voor de statische of dynamische test van de machine of het verwante product of het hijs- of hefgereedschap wordt gebruikt, en de maximale werklast die respectievelijk op de machine of het verwante product of het hijs- of hefgereedschap is aangegeven;
e)
“statische test”: test waarbij de machine of het verwante product of het hijs- of hefgereedschap eerst wordt geïnspecteerd, waarbij daarop vervolgens een kracht wordt uitgeoefend overeenkomende met de maximale werklast vermenigvuldigd met de passende statische testcoëfficiënt, en waarbij de machine of het gereedschap nadat de uitoefening van de kracht is stopgezet, opnieuw wordt geïnspecteerd om te verifiëren of er geen schade is opgetreden;
f)
“dynamische test”: test waarbij de machine of het verwante product in alle mogelijke configuraties in werking wordt gesteld met de maximale werklast vermenigvuldigd met de juiste dynamische-testcoëfficiënt, waarbij rekening wordt gehouden met het dynamische gedrag van de hijs- of hefmachine teneinde de goede werking ervan te verifiëren;
g)
“drager”: gedeelte van de machine of het verwante product dat de personen en/of goederen draagt.
4.1.2.
Beveiliging tegen mechanische risico’s
4.1.2.1. Risico’s door onvoldoende stabiliteit
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat de overeenkomstig punt 1.3.1 vereiste stabiliteit in en buiten bedrijf gehandhaafd blijft, met inbegrip van alle stadia van het vervoer, het monteren en het ontmantelen, bij voorzienbare defecten van componenten en ook tijdens de tests die overeenkomstig de gebruiksaanwijzing worden verricht. De fabrikant gebruikt hiertoe de passende verificatiemethoden.
4.1.2.2. Machines en verwante producten die zich over geleide rails en loopsporen bewegen
De machine of het verwante product moet uitgerust zijn met voorzieningen die inwerken op de geleiding of loopsporen om ontsporing te voorkomen.
```

### eu-machinery-regulation-2023-1230 p-eb6494963134e48457d868aa (cited by lk-bc2db08e-04b4-4c28-89a8-375814789df2)

```text
Indien er ondanks de aanwezigheid van dergelijke voorzieningen een risico op ontsporing of op een defect aan een geleiding of loopspoor blijft bestaan, moeten er voorzieningen zijn die verhinderen dat uitrustingen, componenten of lasten vallen of dat de machine kantelt.
4.1.2.3. Mechanische sterkte
Machines en verwante producten, waaronder hijs- of hefgereedschappen en de componenten ervan, moeten bestand zijn tegen de belastingen waaraan zij tijdens hun levensduur in en eventueel buiten bedrijf en in alle mogelijke desbetreffende configuraties worden onderworpen onder de aangegeven installatie- en bedrijfsomstandigheden, waarbij in voorkomend geval rekening wordt gehouden met de effecten van klimatologische omstandigheden en door personen uitgeoefende krachten. Aan deze eis moet ook gedurende het vervoer, het monteren en het demonteren worden voldaan.
Machines en verwante producten, waaronder hijs- of hefgereedschappen, moeten zodanig zijn ontworpen en gebouwd dat er, rekening houdend met het beoogde gebruik en redelijkerwijs voorzienbaar verkeerd gebruik, geen defecten ten gevolge van moeheid of slijtage optreden.
De keuze van de gebruikte materialen moet zijn afgestemd op de verwachte gebruiksomstandigheden, met name waar het gaat om corrosie, slijtage, schokken, extreme temperaturen, moeheid, broosheid, straling en veroudering.
Machines en verwante producten, waaronder hijs- of hefgereedschappen, moeten zodanig zijn ontworpen en gebouwd dat zij de overbelasting waaraan zij bij statische test worden blootgesteld, zonder blijvende vervorming of kennelijk defect kunnen doorstaan. Bij de berekeningen van de sterkte moet worden gebruikgemaakt van de waarden van de statische-testcoëfficiënt, die zodanig wordt gekozen dat een adequaat veiligheidsniveau is gewaarborgd. Die coëfficiënt heeft in de regel de volgende waarden:
a)
met fysieke kracht bediende machines of verwante producten, waaronder hijs- of hefgereedschappen: 1,5;
b)
andere machines of verwante producten: 1,25.
De machines of de verwante producten moet zodanig zijn ontworpen en gebouwd dat zij zonder defect de dynamische test, die wordt verricht met de maximale werklast vermenigvuldigd met de dynamische-testcoëfficiënt, kunnen doorstaan. Deze dynamische-testcoëfficiënt wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 1,1. Deze tests worden in de regel uitgevoerd met de aangegeven nominale snelheden. Wanneer de bedieningskring van de machine of het verwante product meerdere gelijktijdige bewegingen toelaat, moeten de tests worden uitgevoerd onder de ongunstigste omstandigheden, hetgeen over het algemeen het geval is wanneer de bewegingen worden gecombineerd.
4.1.2.4. Schijven, trommels, rollen, kabels en kettingen
De diameter van de schijven, trommels en rollen moet zijn afgestemd op de afmetingen van de kabels of kettingen waarmee zij kunnen worden uitgerust.
De trommels en schijven moeten zodanig zijn ontworpen, gebouwd en aangebracht dat de kabels of kettingen waarmee zij zijn uitgerust, kunnen oprollen zonder dat zij er zijdelings aflopen.
De kabels die rechtstreeks lasten dragen of ondersteunen mogen alleen aan de uiteinden een splits hebben. Splitsen zijn echter wel toegelaten in installaties die door hun ontwerp bestemd zijn om regelmatig aan andere gebruiksdoeleinden te worden aangepast.
De gebruikscoëfficiënt van het geheel van kabel en uiteinden wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd. Deze coëfficiënt bedraagt in de regel 5.
De gebruikscoëfficiënt van hijskettingen wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd. Deze coëfficiënt bedraagt in de regel 4.
Om te controleren of de adequate gebruikscoëfficiënt wordt bereikt, moet de fabrikant voor elk rechtstreeks voor het hijsen van de last gebruikt type ketting en kabel en voor elk type kabeluiteinde de passende tests verrichten of laten verrichten.
4.1.2.5. Hijs- of hefgereedschappen en de componenten ervan
Bij de bepaling van de afmetingen van de hijs- of hefgereedschappen en de componenten ervan moet rekening zijn gehouden met moeheids- en verouderingsverschijnselen over een met de beoogde levensduur overeenkomend aantal bedrijfscycli onder de voor de aangegeven toepassing gespecificeerde bedrijfsomstandigheden.
```

### eu-machinery-regulation-2023-1230 p-49d3530850faec79943018a5 (context by lk-bc2db08e-04b4-4c28-89a8-375814789df2, lk-c3e3a124-77b8-4833-b7e0-baa171a72183)

```text
Bovendien geldt het volgende:
a)
de gebruikscoëfficiënt van het geheel van metalen kabel en kabeluiteinden moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 5. De kabels mogen alleen aan de uiteinden een splits of lus hebben;
b)
wanneer kettingen van gelaste schalmen worden gebruikt, moeten deze van het type met korte schalmen zijn. De gebruikscoëfficiënt van de kettingen wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 4;
c)
de gebruikscoëfficiënt van kabels, stroppen of banden van textielvezel hangt af van het materiaal, de wijze van vervaardiging, de afmetingen en het gebruik. De coëfficiënt moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 7, op voorwaarde dat de gebruikte materialen van een zeer goede, gecontroleerde kwaliteit zijn en dat de wijze van vervaardiging geschikt is voor het beoogde gebruik. Indien zulks niet het geval is, heeft de coëfficiënt in het algemeen een hogere waarde om een gelijkwaardig veiligheidsniveau te bieden. Kabels, stroppen of banden van textielvezel mogen geen knopen, splitsen of verbindingen hebben, behalve aan het uiteinde van de strop of aan de verbinding van een gesloten strop/lus;
d)
de gebruikscoëfficiënt van alle metalen componenten van een strop, of de in combinatie met een strop gebruikte metalen delen, wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 4;
e)
de maximale werklast van een meerwegstrop wordt berekend op basis van de gebruikscoëfficiënt van het zwakste deel, het aantal delen en een verminderingsfactor die afhangt van de wijze waarop de last wordt aangeslagen;
f)
om te controleren of de adequate gebruikscoëfficiënt wordt bereikt, moet de fabrikant voor elk van de in de punten a) tot en met d) genoemde typen onderdelen de passende tests verrichten of laten verrichten.
4.1.2.6. Beheersing van de bewegingen
De inrichtingen voor het beheersen van de bewegingen moeten zodanig werken dat de machine of het verwante product waarop zij zijn aangebracht, veilig blijft.
a)
Machines of verwante producten moeten zodanig zijn ontworpen, gebouwd of uitgerust met inrichtingen dat de amplitude van de bewegingen van de componenten ervan binnen de daarvoor vastgestelde grenzen blijft. Een waarschuwingssignaal moet in voorkomend geval van tevoren aankondigen dat die inrichtingen in werking treden.
b)
Wanneer verscheidene vaste of op rails voortbewogen machines of verwante producten tegelijkertijd bewegingen kunnen uitvoeren waarbij kans op botsingen bestaat, moeten deze machines of verwante producten zodanig zijn ontworpen en gebouwd dat zij kunnen worden uitgerust met systemen waarmee dit risico kan worden vermeden.
c)
```

### eu-machinery-regulation-2023-1230 p-24c709e37d5afc75239b913d (context by lk-bc823ca4-fd31-4cf1-bb22-74f395640beb)

```text
Evaluatieverslag
De aangemelde instantie moet een evaluatieverslag opstellen over de overeenkomstig punt 4 verrichte activiteiten en de resultaten daarvan. Onverminderd haar verplichtingen jegens de aanmeldende autoriteiten, mag de aangemelde instantie de inhoud van dat verslag uitsluitend met instemming van de fabrikant geheel of gedeeltelijk openbaar maken.
6.
Certificaat van EU-typeonderzoek
6.1. Indien het type voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen, moet de aangemelde instantie de fabrikant een certificaat van EU-typeonderzoek verstrekken.
De geldigheidsduur van een nieuw certificaat en, in voorkomend geval, van een verlengd certificaat, mag niet meer dan vijf jaar bedragen.
6.2. In het certificaat van EU-typeonderzoek moeten ten minste de volgende gegevens worden opgenomen:
a)
naam, adres en identificatienummer van de aangemelde instantie;
b)
naam en adres van de fabrikant en, indien de aanvraag door de gemachtigde van de fabrikant wordt ingediend, naam en adres van de gemachtigde;
c)
identificatie van de machine of het verwante product waarop het certificaat betrekking heeft (typenummer);
d)
een verklaring dat het type machine of verwant product voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen;
e)
als de geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties volledig of gedeeltelijk zijn toegepast, de referenties van die normen of gemeenschappelijke specificaties of delen daarvan;
f)
als andere technische specificaties zijn toegepast, de referenties van die technische specificaties;
g)
```

### eu-machinery-regulation-2023-1230 p-edb65e5d714e93ece1711b83 (cited by lk-bc823ca4-fd31-4cf1-bb22-74f395640beb)

```text
de datum van afgifte, de vervaldatum en, in voorkomend geval, de datum (data) van verlenging;
h)
alle voorwaarden die aan de afgifte van het certificaat verbonden zijn.
6.3. Het certificaat van EU-typeonderzoek kan vergezeld gaan van een of meer bijlagen.
6.4. Wanneer het type niet aan de toepasselijke essentiële gezondheids- en veiligheidseisen voldoet, weigert de aangemelde instantie een certificaat van EU-typeonderzoek te verstrekken en brengt zij de aanvrager hiervan op de hoogte met vermelding van de precieze redenen voor de weigering.
7.
Evaluatie van het certificaat van EU-typeonderzoek
7.1. De aangemelde instantie moet zich op de hoogte houden van elke verandering in de algemeen erkende stand van de techniek; indien het goedgekeurde type vanwege deze veranderingen mogelijk niet langer aan de toepasselijke essentiële gezondheids- en veiligheidseisen voldoet, moet zij beoordelen of nader onderzoek nodig is. Als dit het geval is, brengt de aangemelde instantie de fabrikant daarvan op de hoogte.
7.2. De fabrikant moet de aangemelde instantie die de technische documentatie betreffende het certificaat van EU-typeonderzoek bewaart, op de hoogte brengen van elke wijziging van het goedgekeurde type en van elke wijziging van de technische documentatie die van invloed kunnen zijn op de conformiteit van de machine of het verwante product met de toepasselijke essentiële gezondheids- en veiligheidseisen of de voorwaarden voor de geldigheid van dat certificaat. Dergelijke wijzigingen vereisen een aanvullende goedkeuring in de vorm van een aanvulling op het oorspronkelijke certificaat van EU-typeonderzoek.
7.3. De fabrikant moet ervoor zorgen dat de machine of het verwante product blijft voldoen aan de toepasselijke essentiële gezondheids- en veiligheidseisen in het licht van de stand van de techniek.
7.4. De fabrikant moet de aangemelde instantie verzoeken om het certificaat van EU-typeonderzoek te herzien:
a)
in geval van een wijziging van het goedgekeurde type als bedoeld in punt 7.2;
b)
in geval van een wijziging in de stand van de techniek als bedoeld in punt 7.3;
c)
uiterlijk vóór de datum waarop het certificaat verstrijkt.
In het in punt c) bedoelde geval mag de evaluatie slechts tot een vernieuwing van het certificaat van EU-typeonderzoek leiden als de fabrikant de aanvraag ten vroegste twaalf en ten laatste zes maanden vóór de vervaldatum van het certificaat van EU-typeonderzoek indient. Indien de fabrikant de bovengenoemde termijnen niet respecteert, kan de herziening alleen leiden tot een goedkeuring in de vorm van een aanvulling op het oorspronkelijke certificaat van EU-typeonderzoek en is de vervaldatum van het certificaat die van het oorspronkelijke certificaat.
7.5. De aangemelde instantie moet het type machine of verwant product onderzoeken en, indien dat nodig is in het licht van de aangebrachte wijzigingen, de relevante tests verrichten om te verifiëren dat het goedgekeurde type aan de toepasselijke essentiële gezondheids- en veiligheidseisen blijft voldoen. Als de aangemelde instantie zich ervan heeft vergewist dat het goedgekeurde type aan de toepasselijke essentiële gezondheids- en veiligheidseisen blijft voldoen, verlengt zij het certificaat van EU-typeonderzoek of geeft zij een aanvulling af op het oorspronkelijke certificaat van EU-typeonderzoek. De aangemelde instantie moet ervoor zorgen dat de evaluatieprocedure vóór de vervaldatum van het certificaat van EU-typeonderzoek afgerond is.
7.6. Indien de voorwaarden van punt 7.4, punten a) en b), niet vervuld zijn, moet een vereenvoudigde evaluatieprocedure worden toegepast. De fabrikant moet de aangemelde instantie het volgende verstrekken:
```

### eu-machinery-regulation-2023-1230 p-e9733704d0f33a86c6bef379 (context by lk-bc823ca4-fd31-4cf1-bb22-74f395640beb)

```text
a)
zijn of haar naam en adres en de gegevens ter identificatie van het betrokken certificaat van EU-typeonderzoek;
b)
de bevestiging dat er geen wijzigingen zijn aangebracht aan het goedgekeurde type bedoeld in punt 7.2, met inbegrip van materialen, onderdelen en subassemblages, noch aan de relevante geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties of andere toegepaste technische specificaties;
c)
de bevestiging dat er geen verandering is geweest in de stand van de techniek bedoeld in punt 7.3; en
d)
indien nog niet verstrekt, kopieën van de huidige producttekeningen en -foto’s, de productmarkering en informatie.
Als de aangemelde instantie heeft bevestigd dat er geen wijziging is aangebracht aan het goedgekeurde type bedoeld in punt 7.2, en dat zich geen verandering heeft voorgedaan in de stand van de techniek bedoeld in punt 7.3, moet de vereenvoudigde evaluatieprocedure worden toegepast en worden de onderzoeken en tests bedoeld in punt 7.5 niet uitgevoerd. In dat geval moet de aangemelde instantie het certificaat van EU-typeonderzoek verlengen.
De kosten die aan de verlenging verbonden zijn, moeten in verhouding staan tot de administratieve lasten die de vereenvoudigde procedure met zich meebrengt.
Indien de aangemelde instantie oordeelt dat zich een verandering in de stand van de techniek bedoeld in punt 7.3 heeft voorgedaan, moet de procedure van punt 7.5 van toepassing zijn.
7.7. Indien de aangemelde instantie naar aanleiding van de evaluatie tot de conclusie komt dat het certificaat van EU-typeonderzoek niet langer geldig is, moet de instantie het certificaat intrekken en moet de fabrikant het in de handel brengen van de machine of het verwante product in kwestie stoppen.
8.
Elke aangemelde instantie moet de autoriteit die haar heeft aangemeld, op de hoogte brengen van de door haar afgegeven of ingetrokken certificaten van EU-typeonderzoek en/of aanvullingen daarop, en moet de autoriteit die haar heeft aangemeld, op gezette tijden of op verzoek een lijst verstrekken van geweigerde, geschorste of anderszins beperkte certificaten en/of aanvullingen daarop.
Elke aangemelde instantie moet de andere aangemelde instanties op de hoogte brengen van de door haar geweigerde, ingetrokken, geschorste of anderszins beperkte certificaten van EU-typeonderzoek en/of aanvullingen daarop alsmede, op verzoek, van de door haar verstrekte certificaten van EU-typeonderzoek en/of aanvullingen daarop.
De Commissie, de lidstaten en de andere aangemelde instanties kunnen op verzoek een kopie van de certificaten van EU-typeonderzoek en aanvullingen daarop ontvangen. De Commissie en de lidstaten kunnen op verzoek een kopie van de technische documentatie en de resultaten van het door de aangemelde instantie verrichte onderzoek ontvangen.
De aangemelde instantie moet een kopie van het certificaat van EU-typeonderzoek, de bijlagen en aanvullingen, alsook het technisch dossier, met inbegrip van de door de fabrikant overgelegde documentatie, bewaren voor een periode van vijf jaar na het einde van de geldigheidsduur van dat certificaat.
9.
De fabrikant houdt tot ten minste tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product een kopie van het certificaat van EU-typeonderzoek, de bijlagen en aanvullingen, samen met de technische documentatie, ter beschikking van de nationale autoriteiten.
10.
```

### eu-machinery-regulation-2023-1230 p-a690196d8972b0405c74ec13 (context by lk-bf665c45-8a26-4313-8a39-b80db41fa93b)

```text
a)
moet de machine voorzien zijn van of uitgerust worden met een beveiligingssysteem dat de personen op hun zitplaats of in de beschermende structuur houdt zonder de noodzakelijke handelingen bij het werk of de bewegingen ten opzichte van de structuur als gevolg van de vering van de zitplaats te belemmeren;
als er een aanzienlijk risico bestaat op kantelen of omslaan en het beveiligingssysteem van de machine niet wordt gebruikt, mag de machine niet kunnen bewegen;
dergelijke beveiligingssystemen moeten rekening houden met ergonomische beginselen en mogen niet geplaatst worden als daardoor het risico wordt vergroot;
b)
moet op de bestuurdersplaats worden voorzien in een visueel en akoestisch signaal dat de bestuurder waarschuwt wanneer de bestuurder zich op de bestuurdersplaats bevindt en het beveiligingssysteem niet gebruikt.
3.2.3. Plaatsen voor andere personen
Indien in verband met de gebruiksomstandigheden voorzien wordt dat af en toe of regelmatig ook andere personen dan de bestuurder op de machine meegevoerd zullen worden of ermee werken, moeten daarvoor passende plaatsen worden voorzien die het vervoer of het werk zonder risico mogelijk maken.
De tweede en derde alinea van punt 3.2.1 zijn ook van toepassing op plaatsen voorzien voor andere personen dan de bestuurder.
3.2.4. Toezichtfunctie
In voorkomend geval moeten autonome mobiele machines of verwante producten over een voor de autonome modus specifieke toezichtfunctie beschikken. Met deze functie moet de toezichthouder op afstand informatie van de machine kunnen ontvangen. De toezichtfunctie staat alleen handelingen toe om de machine op afstand te stoppen en in werking te stellen of om de machine of het verwante product naar een veilige positie te verplaatsen of in een veilige toestand te krijgen om andere risico’s te voorkomen. De functie moet zodanig zijn ontworpen en ontwikkeld dat deze handelingen alleen mogelijk zijn wanneer de toezichthouder direct of indirect het bewegings- en werkgebied van de machine kan zien en de beveiligingsinrichtingen in werking zijn.
De informatie die de toezichthouder van de machine ontvangt wanneer de toezichtfunctie actief is, moet de toezichthouder in staat stellen een volledig en juist beeld te krijgen van de werking, beweging en veilige positie van de machine in het verplaatsings- en werkgebied.
Deze informatie moet de toezichthouder waarschuwen voor onvoorziene of bestaande of dreigende gevaarlijke situaties die de interventie van de toezichthouder vereisen.
Indien de toezichtfunctie niet actief is, mag de machine niet kunnen functioneren.
3.3. Besturingssystemen
Zo nodig moeten maatregelen worden genomen om niet toegelaten gebruik van de bedieningen te verhinderen.
Bij bediening op afstand moet op iedere besturingsinrichting duidelijk zijn aangegeven welke machine of welk verwant product vanaf die besturingsinrichting wordt bediend.
Het systeem voor besturing op afstand moet zo zijn ontworpen en gebouwd dat het alleen uitwerking heeft op:
a)
de machine of het verwante product in kwestie;
```

### eu-machinery-regulation-2023-1230 p-20dcd5e1902bd61cb845a859 (cited by lk-bf665c45-8a26-4313-8a39-b80db41fa93b)

```text
b)
de functies in kwestie.
Op afstand bestuurde machines of verwante producten moeten zo zijn ontworpen en gebouwd dat zij uitsluitend reageren op signalen van de desbetreffende besturingsinrichting.
Voor autonome mobiele machines en verwante producten moet het besturingssysteem zodanig ontworpen zijn dat het de veiligheidsfuncties zelf uitvoert, zoals in dit punt beschreven, zelfs wanneer via een toezichtfunctie op afstand de opdracht voor de handelingen wordt gegeven.
3.3.1. Bedieningsorganen
Vanaf de bestuurdersplaats moet de bestuurder alle bedieningsorganen kunnen bedienen die nodig zijn voor de werking van de machine of het verwante product, behalve voor functies die slechts met behulp van elders gesitueerde bedieningsorganen veilig in werking kunnen worden gesteld. Het gaat dan met name om functies waarvoor andere bedieners dan de bestuurder verantwoordelijk zijn, of om gevallen waarin de bestuurder de bestuurdersplaats moet verlaten om deze veilig te kunnen bedienen.
Eventuele pedalen moeten zo zijn ontworpen, gebouwd en geplaatst dat zij door de bestuurder veilig en met een zo gering mogelijk risico voor verkeerde bediening kunnen worden bediend. Zij moeten van een antisliplaag zijn voorzien en gemakkelijk schoon te maken zijn.
Wanneer de bediening van de bedieningsorganen, met uitzondering van de organen met vaste standen, risico’s kan veroorzaken, met name voor gevaarlijke bewegingen, moeten zij in de neutrale stand terugkeren zodra de bediener deze loslaat.
Bij machines op wielen moet de stuurinrichting zodanig zijn ontworpen en gebouwd dat deze de kracht van plotselinge bewegingen van het stuurwiel of de stuurhendel als gevolg van schokken op de gestuurde wielen afzwakt.
Ieder bedieningsorgaan waarmee het differentieel wordt geblokkeerd, moet zodanig zijn ontworpen en aangebracht dat het blokkering van het differentieel mogelijk maakt wanneer de machine in beweging is.
De zesde alinea van punt 1.2.2, betreffende geluids- en/of lichtsignalen, is uitsluitend van toepassing als achteruit wordt gereden.
3.3.2. In werking stellen/verplaatsen
Elke gewilde en ongewilde verplaatsing van een machine met eigen aandrijving met een daarop meegevoerde bestuurder mag uitsluitend mogelijk zijn indien de bestuurder zich op de bedieningspost bevindt.
Wanneer een machine voor het uit te voeren werk is uitgerust met inrichtingen die uitsteken buiten de normale vrije zone (bijvoorbeeld stabilisatoren, giek enz.), moet de bestuurder vóór het verplaatsen van de machine gemakkelijk kunnen nagaan of die inrichtingen in een bepaalde stand zijn die een veilige verplaatsing mogelijk maken.
Hetzelfde geldt voor alle andere delen die voor een veilige verplaatsing in een bepaalde, zo nodig vergrendelde stand moeten staan.
Indien dit niet tot andere gevaren of hogere risico’s leidt, mag de verplaatsing van de machine alleen mogelijk zijn bij een veilige stand van bovengenoemde delen.
Een ongewilde verplaatsing van de machine mag niet mogelijk zijn tijdens het in werking stellen van de motor.
Bij de verplaatsing van een autonome mobiele machine moet rekening worden gehouden met de risico’s die verbonden zijn aan het gebied waarbinnen zij moet bewegen en werken.
3.3.3. Verplaatsingsfunctie
Onverminderd de reglementering inzake het wegverkeer, moeten machines met eigen aandrijving en de aanhangers daarvan voldoen aan de eisen betreffende snelheidsvermindering, stoppen, remmen, en in parkeerstand zetten waarbij de veiligheid onder alle voorziene bedrijfsomstandigheden, belastingen, snelheden, bodemtoestanden en hellingen, verzekerd wordt.
```

### eu-machinery-regulation-2023-1230 p-eb2dacab1225dd1cdf18d9f5 (context by lk-bf665c45-8a26-4313-8a39-b80db41fa93b)

```text
De bestuurder moet snelheidsvermindering en het tot stilstand brengen van een machine met eigen aandrijving door middel van een hoofdremmechanisme kunnen bewerkstelligen. Voor zover dat in verband met de veiligheid nodig is, moet het, indien het hoofdremmechanisme defect raakt of als er niet de benodigde energie is om dit mechanisme in werking te stellen, mogelijk zijn de machine met behulp van een noodinrichting met een volledig onafhankelijk gemakkelijk bereikbaar bedieningsorgaan af te remmen en te stoppen.
Voor zover nodig in verband met de veiligheid, moet de stilstand van de machine met behulp van een parkeerrem worden voorzien. Deze inrichting mag gecombineerd worden met een van de in de tweede alinea bedoelde inrichtingen indien zij louter mechanisch werkt.
Een machine met afstandsbesturing moet zijn voorzien van de nodige middelen om de machine automatisch en onmiddellijk tot stilstand te brengen en om een potentieel gevaarlijk gebruik te voorkomen in de volgende situaties:
a)
wanneer de bestuurder er de macht over heeft verloren;
b)
wanneer een stopsignaal wordt ontvangen;
c)
wanneer een defect in een met de veiligheid verband houdend deel van het systeem wordt ontdekt;
d)
wanneer geen valideringssignaal gedurende een gespecificeerd tijdsverloop wordt ontdekt.
Punt 1.2.4 is niet van toepassing op de verplaatsingsfunctie.
Autonome mobiele machines of verwante producten moeten, indien noodzakelijk op grond van de risicobeoordeling, aan één of beide van de volgende voorwaarden voldoen:
i)
ze moeten bewegen en werken in een afgesloten gebied dat is voorzien van een perifeer beveiligingssysteem bestaande uit afschermingen of beveiligingsinrichtingen;
ii)
ze moeten zijn uitgerust met voorzieningen voor het detecteren van mensen, huisdieren of andere obstakels in hun omgeving, wanneer deze obstakels een risico zouden kunnen vormen voor de gezondheid en veiligheid van personen of huisdieren of voor de veilige werking van de machine of het verwante product.
De bewegingen van mobiele machines of verwante producten die verbonden zijn met een of meer aanhangwagens of getrokken voorwerpen, met inbegrip van autonome mobiele machines of verwante producten die verbonden zijn met een of meer aanhangwagens of getrokken voorwerpen, mogen geen risico’s opleveren voor personen, huisdieren of andere obstakels in de gevarenzone van dergelijke machines of verwante producten en aanhangwagens of getrokken voorwerpen.
3.3.4. Verplaatsen van machines met een bestuurder te voet
Verplaatsing van een machine met eigen aandrijving en een bestuurder te voet mag alleen kunnen plaatsvinden indien de bestuurder het betrokken bedieningsorgaan blijvend bedient. In het bijzonder mag er geen verplaatsing kunnen optreden tijdens het in werking stellen van de motor. De besturingssystemen van machines met bestuurder te voet moeten zodanig zijn ontworpen dat er een zo gering mogelijk risico bestaat als gevolg van een ongewilde verplaatsing van de machine in de richting van de bestuurder, met name:
```

### eu-machinery-regulation-2023-1230 p-dc53fb9d1039870063b36657 (context by lk-c3c4cf30-149e-41e1-9c2a-5809b1d0d4f1)

```text
de automatische of handmatige stopzetting van bewegende delen mag niet worden belemmerd;
f)
de beveiligingsinrichtingen moeten volkomen functioneel blijven of een stopopdracht geven.
1.3. Maatregelen ter beveiliging tegen mechanische risico’s
1.3.1. Risico op verlies van stabiliteit
Machines en verwante producten en onderdelen en toebehoren ervan moeten voldoende stabiel zijn opdat kantelen, omvallen of niet-gecontroleerde bewegingen worden vermeden tijdens het vervoer, de montage, de ontmanteling en elke andere handeling waarbij de machines of verwante producten betrokken zijn.
Als de vorm van de machines of verwante producten zelf of de beoogde installatie daarvan onvoldoende stabiliteit biedt, moeten passende verankeringsmiddelen worden ingebouwd, die in de gebruiksaanwijzing moeten worden vermeld.
1.3.2. Risico op breuken tijdens het gebruik
De verschillende onderdelen van machines en verwante producten en hun verbindingen moeten bestand zijn tegen de belasting waaraan zij tijdens het gebruik worden blootgesteld.
De duurzaamheid van de gebruikte materialen moet toereikend zijn voor de gebruiksomgeving waarvoor de fabrikant de machine of het verwante product heeft bestemd, met name wat betreft moeheids-, verouderings-, corrosie- en slijtageverschijnselen.
In de gebruiksaanwijzing moeten de aard en frequentie worden vermeld van het onderhoud en de inspecties die om veiligheidsredenen vereist zijn. In voorkomend geval moet worden aangegeven welke onderdelen aan slijtage onderhevig zijn en welke criteria gehanteerd worden voor vervanging.
Indien ondanks de getroffen maatregelen een risico op scheuring of afbrokkeling blijft bestaan, moeten de betreffende onderdelen zodanig worden aangebracht, gepositioneerd of beschermd dat brokstukken worden ingekapseld en gevaarlijke situaties worden voorkomen.
Zowel stijve als flexibele leidingen voor fluïda, en met name hogedrukleidingen, moeten bestand zijn tegen de beoogde interne en externe druk; zij moeten stevig zijn bevestigd of afgeschermd om ervoor te zorgen dat scheuring geen risico’s met zich meebrengt.
Bij automatische toevoer van het te bewerken materiaal naar het gereedschap moet aan de volgende voorwaarden worden voldaan om risico’s voor personen uit de weg te gaan:
a)
wanneer het stuk met het gereedschap in aanraking komt, moet het gereedschap zijn normale bedrijfsomstandigheden hebben bereikt;
b)
wanneer het gereedschap (al dan niet opzettelijk) in werking wordt gesteld en/of wordt stopgezet, moeten de toevoerbeweging en de beweging van het gereedschap gelijklopen.
1.3.3. Risico’s in verband met vallende of uitgeworpen voorwerpen
Er moeten voorzorgsmaatregelen worden getroffen om risico’s in verband met vallende of uitgeworpen voorwerpen te voorkomen.
```

### eu-machinery-regulation-2023-1230 p-568d707fac43f00eb3ea2fca (cited by lk-c3c4cf30-149e-41e1-9c2a-5809b1d0d4f1)

```text
1.3.4. Risico’s in verband met oppervlakken, randen en hoeken
Bereikbare onderdelen van machines of verwante producten mogen, voor zover hun functie dit toelaat, geen scherpe randen of hoeken of ruwe oppervlakken hebben die gemakkelijk verwondingen kunnen veroorzaken.
1.3.5. Risico’s in verband met gecombineerde machines en verwante producten
Indien machines of verwante producten bedoeld zijn om verschillende bewerkingen te verrichten waarbij het stuk na iedere bewerking handmatig wordt verwijderd (gecombineerde machine of gecombineerd verwant product), moeten de machines of verwante producten zodanig zijn ontworpen en gebouwd dat het mogelijk is ieder element afzonderlijk te gebruiken zonder dat de overige elementen voor de blootgestelde persoon een risico met zich mee brengen.
Hiertoe moet ieder element dat niet volledig is afgeschermd, afzonderlijk in werking gesteld of gestopt kunnen worden.
1.3.6. Risico’s in verband met verschillende bedrijfsomstandigheden
Machines en verwante producten die bedoeld zijn om in verschillende omstandigheden te worden gebruikt, moeten zodanig zijn ontworpen en gebouwd dat deze gebruiksomstandigheden op veilige en betrouwbare wijze kunnen worden gekozen en ingesteld.
1.3.7. Risico’s in verband met bewegende delen
De bewegende delen van machines en verwante producten moeten zijn ontworpen en gebouwd om een risico op aanraking waardoor zich ongelukken zouden kunnen voordoen, te voorkomen, of moeten, wanneer risico’s blijven bestaan, voorzien zijn van afschermingen of beveiligingsinrichtingen.
Alle nodige maatregelen moeten worden genomen om onverwachte blokkering van bewegende delen te voorkomen. Wanneer ondanks deze voorzorgsmaatregelen een grote kans bestaat dat een blokkering optreedt, moet er waar nodig voor worden gezorgd dat deze blokkering zonder gevaar kan worden verholpen met behulp van de nodige specifieke beveiligingsinrichtingen en gereedschappen.
Deze specifieke beveiligingsinrichtingen moeten in de gebruiksaanwijzing en, indien mogelijk, op de machine of het verwante product zelf worden vermeld, met een beschrijving van de manier waarop ze moeten worden gebruikt.
De voorkoming van een risico op aanraking die tot gevaarlijke situaties kan leiden en de psychische belasting die door het gebruik van de machine of het verwante product kan ontstaan, moet worden afgestemd op:
a)
het naast elkaar bestaan van mens en machine in een gedeelde ruimte zonder rechtstreekse samenwerking;
b)
de interactie tussen mens en machine.
1.3.8. Keuze van beveiliging tegen risico’s in verband met bewegende delen
Afschermingen of beveiligingsinrichtingen die dienen ter bescherming tegen risico’s in verband met bewegende delen, moeten op basis van het soort risico worden gekozen. De volgende richtsnoeren moeten helpen bij het maken van deze keuze.
1.3.8.1. Risico’s in verband met bewegende overbrengingsorganen
Afschermingen die dienen ter bescherming van personen tegen gevaren in verband met bewegende overbrengingsorganen, moeten:
```

### eu-machinery-regulation-2023-1230 p-a4925c4bee0b782875a8f1d3 (context by lk-c3c75e0a-5e1c-4c3a-a698-8a3cc2491371)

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

### eu-machinery-regulation-2023-1230 p-c3df66fcf0df5610ae4acf6b (cited by lk-c3c75e0a-5e1c-4c3a-a698-8a3cc2491371)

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

### eu-machinery-regulation-2023-1230 p-59a6ba579520b939290b93d4 (context by lk-c3c75e0a-5e1c-4c3a-a698-8a3cc2491371)

```text
“gemachtigde”: in de Unie gevestigde natuurlijke persoon of rechtspersoon die schriftelijk door de fabrikant is gemachtigd om namens de fabrikant specifieke taken te vervullen;
20)
“importeur”: in de Unie gevestigde natuurlijke persoon of rechtspersoon die een product dat binnen het toepassingsgebied van deze verordening valt, uit een derde land in de Unie in de handel brengt;
21)
“distributeur”: andere natuurlijke persoon of rechtspersoon in de toeleveringsketen dan de fabrikant of de importeur, die een product dat binnen het toepassingsgebied van deze verordening valt, op de markt aanbiedt;
22)
“marktdeelnemer”: de fabrikant, de gemachtigde, de importeur of de distributeur;
23)
“technische specificaties”: document dat technische eisen voorschrijft waaraan producten die binnen het toepassingsgebied van deze verordening vallen, moeten voldoen;
24)
“geharmoniseerde norm”: geharmoniseerde norm zoals gedefinieerd in artikel 2, punt 1, c), van Verordening (EU) nr. 1025/2012;
25)
“CE-markering”: markering waarmee de fabrikant aangeeft dat een machine of een verwant product in overeenstemming is met alle toepasselijke eisen van de harmonisatiewetgeving van de Unie die in het aanbrengen ervan voorziet;
26)
“accreditatie”: accreditatie als gedefinieerd in artikel 2, punt 10, van Verordening (EG) nr. 765/2008;
27)
“nationale accreditatie-instantie”: nationale accreditatie-instantie zoals gedefinieerd in artikel 2, punt 11, van Verordening (EG) nr. 765/2008;
28)
“conformiteitsbeoordeling”: proces waarmee wordt aangetoond of machines of verwante producten voldoen aan de toepasselijke essentiële gezondheids- en veiligheidseisen in deze verordening;
29)
```

### eu-machinery-regulation-2023-1230 p-b3ad709470042de5f5b142d1 (cited by lk-c3e3a124-77b8-4833-b7e0-baa171a72183)

```text
Machines en verwante producten moeten zo zijn ontworpen en gebouwd dat de lasten niet op gevaarlijke wijze uit hun baan of onverwachts in een vrije val kunnen geraken, zelfs niet wanneer de krachtbron geheel of gedeeltelijk uitvalt of wanneer de bediener ophoudt de machine te bedienen.
d)
Het mag onder normale bedrijfsomstandigheden niet mogelijk zijn de last uitsluitend met gebruikmaking van de frictierem te laten zakken, behalve bij machines of verwante producten waarvan de functie een dergelijke toepassing vereist.
e)
De grijporganen moeten zo zijn ontworpen en geconstrueerd dat een ongewild vallen van de last wordt vermeden.
4.1.2.7. Bewegingen van lasten tijdens behandeling daarvan
De bedieningspost van de machines moet zich op een plaats bevinden waar het zicht op de baan van de bewegende delen optimaal is om mogelijke botsingen met personen, materieel of andere machines die tegelijkertijd kunnen bewegen en die een mogelijke bron van gevaar zijn, te voorkomen.
Machines met geleide last moeten zodanig zijn ontworpen en gebouwd dat wordt voorkomen dat personen verwond kunnen worden door bewegingen van de last, de drager of eventuele tegengewichten.
4.1.2.8. Machines die vaste stopplaatsen bedienen
4.1.2.8.1. Bewegingen van de drager
De bewegingen van de drager van machines die vaste stopplaatsen bedienen, moeten gebeuren langs starre geleiders voor de bewegingen naar en op de stopplaatsen. Schaarsystemen worden eveneens als starre geleiding beschouwd.
4.1.2.8.2. Toegang tot de drager
Wanneer personen toegang tot de drager hebben, moet de machine zodanig ontworpen en gebouwd zijn dat de drager stationair blijft gedurende de tijd dat personen toegang tot de drager hebben, in het bijzonder tijdens het laden en lossen.
De machine moet zodanig ontworpen en gebouwd zijn dat het niveauverschil tussen de drager en de stopplaats geen risico voor struikelen oplevert.
4.1.2.8.3. Risico’s in verband met contact met de bewegende drager
De doorlopen ruimte moet tijdens de normale werking ontoegankelijk worden gemaakt indien dat nodig is om te voldoen aan het vereiste van punt 4.1.2.7, tweede alinea.
Indien het risico bestaat dat personen die zich tijdens inspectie of onderhoud onder of boven de drager bevinden, bekneld kunnen raken tussen de drager en vaste gedeelten, moet voor voldoende vrije ruimte worden gezorgd door middel van veiligheidsruimten of door mechanische inrichtingen die de beweging van de drager blokkeren.
4.1.2.8.4. Risico in verband met een last die van de drager valt
Indien er een risico kan ontstaan doordat de last van de drager valt, moet de machine zodanig zijn ontworpen en gebouwd dat dit risico wordt voorkomen.
4.1.2.8.5. Stopplaatsen
```

### eu-machinery-regulation-2023-1230 p-3e3e9852e8b16d78265f85ec (context by lk-c3e3a124-77b8-4833-b7e0-baa171a72183)

```text
Risico’s in verband met contact van personen op stopplaatsen met de bewegende drager of andere bewegende delen moeten worden voorkomen.
Indien het risico bestaat dat personen in de door de drager doorlopen ruimte vallen wanneer de drager niet op de stopplaats aanwezig is, moeten afschermingen worden aangebracht om dit risico te voorkomen. Die afschermingen mogen niet in de richting van de doorlopen ruimte opengaan. Ze moeten voorzien zijn van een vergrendelingsinrichting met een door de positie van de drager gecontroleerde vergrendeling van de afscherming, ter voorkoming van:
a)
gevaarlijke bewegingen van de drager, voordat de afschermingen gesloten en vergrendeld zijn;
b)
de gevaarlijke opening van een afscherming, voordat de drager is gestopt op de overeenstemmende stopplaats.
4.1.3.
Geschiktheid voor het beoogde gebruik
De fabrikant moet op het tijdstip van het in de handel brengen of van de eerste inbedrijfstelling van hijs- of hefmachines of verwante producten, waaronder hijs- of hefgereedschappen alle passende maatregelen nemen of laten nemen teneinde te waarborgen dat de bedrijfsklare machines of verwante producten, waaronder bedrijfsklare hijs- of hefgereedschappen, ongeacht of deze met mankracht of machinaal werken, hun gespecificeerde functies veilig kunnen verrichten.
De in punt 4.1.2.3 bedoelde statische en dynamische tests moeten worden uitgevoerd op alle bedrijfsklare hijs- of hefmachines of verwante producten.
Wanneer de machines of verwante producten niet kunnen worden gemonteerd in de lokalen van de fabrikant, moeten de nodige maatregelen worden genomen op de plaats van gebruik door de fabrikant. In het tegengestelde geval kunnen zij worden genomen hetzij in de ruimten van de fabrikant hetzij op de plaats van gebruik.
4.2. Eisen voor andere dan met mankracht aangedreven machines of verwante producten
4.2.1. Besturing van de bewegingen
De besturingsorganen waarmee de bewegingen van de machine of het verwante product of de uitrusting ervan worden bestuurd, moeten van het “hold-to-run”-type (besturing waarbij het bedieningsorgaan moet worden aangehouden) zijn. Voor gedeeltelijk of geheel uitgevoerde bewegingen, waarbij geen gevaar bestaat voor het tegen elkaar botsen van last en machine of verwant product, mogen bovengenoemde organen echter worden vervangen door bedieningsorganen die bewegingen met automatische stilstand op van tevoren ingestelde posities mogelijk maken, zonder dat de bediener de bedieningsorganen ingeschakeld houdt.
4.2.2. Belastingsbegrenzing
Machines en verwante producten waarvan de maximale werklast ten minste 1 000 kg of het kantelmoment ten minste 40 000 Nm bedraagt, moeten zijn uitgerust met inrichtingen die de bestuurder waarschuwen en gevaarlijke bewegingen voorkomen in geval van:
a)
overbelasting door overschrijding van de maximale werklast of van het maximale kantelmoment door een te zware werklast, of
b)
overschrijding van het kantelmoment.
```

### eu-machinery-regulation-2023-1230 p-8b9974c3e97a8e10fb3e2470 (context by lk-c5818263-2d12-4ca1-b8d4-e377c80f04f7)

```text
a)
de overbrenging van energie naar het beslagen element plaatsvindt via een intermediair onderdeel dat niet van het werktuig loslaat;
b)
de slag door een vrijgavevoorziening wordt voorkomen indien de machine of het verwante product onjuist op het basismateriaal is geplaatst en indien onvoldoende druk wordt uitgeoefend;
c)
ongewilde inwerkingstelling wordt voorkomen; indien nodig moeten met de vrijgave- en bedieningsvoorziening een serie handelingen worden verricht om de slag teweeg te brengen;
d)
ongewilde inwerkingstelling tijdens het verplaatsen of bij schokken wordt voorkomen;
e)
toevoer- en afvoerhandelingen gemakkelijk en veilig kunnen worden verricht.
Indien nodig, moet het werktuig kunnen worden voorzien van (een) door de fabrikant van de machine of het verwante product te verstrekken splinterscherm(en).
2.2.2.2. Gebruiksaanwijzing
De gebruiksaanwijzing moet de nodige informatie bevatten over:
a)
toebehoren en verwisselbare uitrustingsstukken die met de machine of het verwante product kunnen worden gebruikt;
b)
passende bevestigings- of andere slagelementen die met de machine of het verwante product kunnen worden gebruikt;
c)
in voorkomend geval, de te gebruiken geschikte patronen.
2.3. Machines en verwante producten voor de bewerking van hout en materialen met gelijkaardige fysieke kenmerken
```

### eu-machinery-regulation-2023-1230 p-5e908a5bf994d29495c320cb (cited by lk-c5818263-2d12-4ca1-b8d4-e377c80f04f7)

```text
Machines en verwante producten voor de bewerking van hout en materialen met gelijkaardige fysieke kenmerken moeten aan de volgende eisen voldoen:
a)
de machines en verwante producten moeten zodanig zijn ontworpen, gebouwd of uitgerust dat het te bewerken stuk veilig kan worden geplaatst en geleid; indien het stuk met de hand op een werkbank wordt gehouden, moet de werkbank tijdens de bewerking voldoende stabiliteit bieden en mag zij de verplaatsing van het stuk niet belemmeren;
b)
indien een grote kans bestaat dat de machines of verwante producten worden gebruikt in omstandigheden waarbij stukken in hun geheel of gedeeltelijk kunnen worden uitgeworpen, moeten de machines en verwante producten zodanig zijn ontworpen, gebouwd of uitgerust dat uitwerping wordt voorkomen of, indien dit niet mogelijk is, dat uitgeworpen materiaal geen gevaar vormt voor de bediener en/of andere blootgestelde personen;
c)
de machines en verwante producten moeten zijn uitgerust met een automatische rem die het werktuig binnen voldoende korte tijd tot stilstand brengt wanneer het risico bestaat dat het werktuig wordt aangeraakt terwijl het vertraagt;
d)
wanneer het werktuig deel uitmaakt van een niet geheel automatische machine of een niet geheel automatisch verwant product, moet deze machine of dit verwante product zodanig zijn ontworpen en gebouwd dat het risico op letsel door een ongeval wordt voorkomen of verlaagd.
2.4. Machines en verwante producten voor het aanbrengen van gewasbeschermingsmiddelen
2.4.1.
Voor de toepassing van punt 2.4. wordt verstaan onder:
“machines en verwante producten voor het aanbrengen van gewasbeschermingsmiddelen”: machines of verwante producten die specifiek bedoeld zijn voor het aanbrengen van gewasbeschermingsmiddelen in de zin van artikel 2, lid 1, van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad ( 4 ).
2.4.2.
Algemeen
De fabrikant van machines en verwante producten voor het aanbrengen van gewasbeschermingsmiddelen of de gemachtigde van deze fabrikant zorgt ervoor dat een beoordeling wordt uitgevoerd van het risico op onopzettelijke blootstelling van het milieu aan gewasbeschermingsmiddelen, in overeenstemming met de in punt 1 van de algemene beginselen bedoelde risicobeoordelings- en risicobeperkingsprocedure.
Bij het ontwerp en de bouw van machines en verwante producten voor het aanbrengen van gewasbeschermingsmiddelen moet rekening worden gehouden met de resultaten van de in de eerste alinea bedoelde risicobeoordeling, zodat de machines en verwante producten kunnen worden bediend, afgesteld en onderhouden zonder dat het milieu daarbij onopzettelijk aan gewasbeschermingsmiddelen wordt blootgesteld.
Lekkage moeten te allen tijde worden voorkomen.
2.4.3.
Controle en monitoring
```

### eu-machinery-regulation-2023-1230 p-41aa8aaa83180edc79199de0 (context by lk-c5818263-2d12-4ca1-b8d4-e377c80f04f7)

```text
Het aanbrengen van gewasbeschermingsmiddelen moet vanaf de bedienersposten op eenvoudige en nauwkeurige manier kunnen worden gecontroleerd en gemonitord en onmiddellijk kunnen worden stopgezet.
2.4.4.
Vullen en legen
De machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat zij gemakkelijk en nauwkeurig met de benodigde hoeveelheid gewasbeschermingsmiddelen kunnen worden gevuld en tevens gemakkelijk en volledig kunnen worden geleegd, waarbij morsen van gewasbeschermingsmiddelen en verontreiniging van de waterbron tijdens deze handelingen worden voorkomen.
2.4.5.
Aanbrengen van gewasbeschermingsmiddelen
2.4.5.1. Dosering
De machines en verwante producten moeten zijn uitgerust met een voorziening waarmee de dosering gemakkelijk, nauwkeurig en op betrouwbare wijze kan worden afgestemd.
2.4.5.2. Verspreiding, afzetting en drift van gewasbeschermingsmiddelen
De machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat gewasbeschermingsmiddelen over de doelgebieden worden verspreid, verliezen op andere gebieden tot een minimum worden beperkt en drift van gewasbeschermingsmiddelen in het milieu wordt voorkomen. In voorkomend geval moet worden gezorgd voor een gelijkmatige verspreiding en homogene afzetting.
2.4.5.3. Tests
Om te verifiëren of de relevante onderdelen van de machines en verwante producten aan de eisen van de punten 2.4.5.1 en 2.4.5.2 voldoen, moet de fabrikant voor elk type machine en verwant product in kwestie passende tests verrichten of laten verrichten.
2.4.5.4. Verliezen bij stilstand
De machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat verlies van gewasbeschermingsmiddelen wordt voorkomen wanneer de aanbrengfunctie wordt uitgeschakeld.
2.4.6.
Onderhoud
2.4.6.1. Reiniging
De machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat zij gemakkelijk en grondig kunnen worden gereinigd zonder dat het milieu daarbij wordt verontreinigd.
2.4.6.2. Onderhoudsbeurten
De machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat versleten onderdelen gemakkelijk kunnen worden vervangen zonder dat het milieu daarbij wordt verontreinigd.
```

