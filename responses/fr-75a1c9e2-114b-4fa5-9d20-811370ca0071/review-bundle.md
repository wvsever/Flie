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
  "seconds": 10.3,
  "detail": "run by the remote factory executor at 5cc0c7c7153a51cbdadbfc6938545b43315a3a00"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.4,
  "detail": "run by the remote factory executor at 5cc0c7c7153a51cbdadbfc6938545b43315a3a00"
 }
]
```

## lk-1990a6ce-16d6-4e22-bcf3-4efb01187343

- inputSha256: `bb1b990f5e6afc18529a051e727ac3aa149a2d4d0b73a71f7a7949946eecdbef`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (context), eu-machinery-regulation-2023-1230/p-3e3e9852e8b16d78265f85ec (cited), eu-machinery-regulation-2023-1230/p-d4f513a48512a6b07adf031c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1990a6ce-16d6-4e22-bcf3-4efb01187343","kind":"obligation","title":"Static and dynamic tests of ready-to-use lifting machinery","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-3e3e9852e8b16d78265f85ec","quote":"De in punt 4.1.2.3 bedoelde statische en dynamische tests moeten worden uitgevoerd op alle bedrijfsklare hijs- of hefmachines of verwante producten."}],"actor":{"text":"Manufacturer of lifting machinery or related products","evidenceIds":["e1"]},"action":{"text":"Perform the static and dynamic tests specified in point 4.1.2.3 on all ready-to-use lifting machinery or related products.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-7cdad8cf-3244-4b79-a617-b3a23de7cddd

- inputSha256: `8db23fe04c53643b1757af68fc9da317a07e64786cb7e87b6eb0b335a3a13774`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-3e3e9852e8b16d78265f85ec (context), eu-machinery-regulation-2023-1230/p-d4f513a48512a6b07adf031c (cited), eu-machinery-regulation-2023-1230/p-43e020f01514d9e143ea46b9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7cdad8cf-3244-4b79-a617-b3a23de7cddd","kind":"obligation","title":"Regulation: lifting chain rope and webbing identification","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-d4f513a48512a6b07adf031c","quote":"Iedere ketting-, kabel- of bandlengte die geen deel uitmaakt van een samenstel moet een merkteken of, wanneer dat niet mogelijk is, een etiket of een niet verwijderbare ring dragen met de gegevens van de fabrikant, alsmede de identificatie van het desbetreffende certificaat."}],"actor":{"text":"Manufacturer of lifting chain, rope or webbing lengths not forming part of an assembly.","evidenceIds":["e1"]},"action":{"text":"Mark each length, or if marking is impossible use a label or non-removable ring, identifying the manufacturer and certificate.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-84e75fd1-e0f9-4dfb-8361-dd8c8663c719

- inputSha256: `03811f40729d3c5391a7bb57f5b38ec24d04edea60bcc9e0827f42d23c58e0df`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-d4f513a48512a6b07adf031c (context), eu-machinery-regulation-2023-1230/p-43e020f01514d9e143ea46b9 (cited), eu-machinery-regulation-2023-1230/p-b764e56f1e9ffee04e66bd25 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-84e75fd1-e0f9-4dfb-8361-dd8c8663c719","kind":"obligation","title":"Regulation: maximum working load marking","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-43e020f01514d9e143ea46b9","quote":"De maximale werklast moet goed zichtbaar op hijs- of hefmachines of verwante producten worden aangegeven. Deze markering moet leesbaar, onuitwisbaar en ongecodeerd zijn."}],"actor":{"text":"Manufacturer of lifting machinery or related products.","evidenceIds":["e1"]},"action":{"text":"Mark maximum working load visibly, legibly, indelibly and without coding.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-9b1d0831-cd4c-412a-844e-21181b902f62

- inputSha256: `fa3e37f20f1da2d14285ef5749e01f30c90d0aab384e3697aeb1ff13585652df`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-43e020f01514d9e143ea46b9 (context), eu-machinery-regulation-2023-1230/p-b764e56f1e9ffee04e66bd25 (cited), eu-machinery-regulation-2023-1230/p-66e9b21b2aecce1ee3e7ffb4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9b1d0831-cd4c-412a-844e-21181b902f62","kind":"obligation","title":"Regulation: lifting machinery support and anchorage forces in instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-b764e56f1e9ffee04e66bd25","quote":"de op steun- en bevestigingspunten uitgeoefende krachten en, in voorkomend geval, de kenmerken van de banen;"}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Include forces exerted on support and attachment points and, where applicable, characteristics of tracks in lifting machinery instructions.","evidenceIds":["e1"]},"conditions":[{"text":"Track characteristics where applicable.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-ae3f4bad-eccf-412b-b1b4-ecfa5ef39a1c

- inputSha256: `ac6588af8e07330c85cbd44d224a3a95c2bf895ab802fb1a5311f64104b9117d`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-d4f513a48512a6b07adf031c (context), eu-machinery-regulation-2023-1230/p-43e020f01514d9e143ea46b9 (cited), eu-machinery-regulation-2023-1230/p-b764e56f1e9ffee04e66bd25 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ae3f4bad-eccf-412b-b1b4-ecfa5ef39a1c","kind":"obligation","title":"Regulation: durable lifting accessory markings","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-43e020f01514d9e143ea46b9","quote":"De informatie moet leesbaar zijn en moet aangebracht worden op een plaats waar zij niet kan verdwijnen als gevolg van slijtage en waar zij geen gevaar vormt voor de sterkte van het gereedschap."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Ensure information on lifting accessories is readable and located where wear cannot erase it and it does not compromise accessory strength.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-b863e507-21ac-46f4-bd36-5101d6658f06

- inputSha256: `6b56ddfd4896af68b64607530631e7f08a2c9b4105ee6914600be60f85da553e`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-09320fff757e20c748f67c46 (context), eu-machinery-regulation-2023-1230/p-2e08b0506fe2aa93d2aeaca6 (cited), eu-machinery-regulation-2023-1230/p-14bf2a541758b9d75ddae6c6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b863e507-21ac-46f4-bd36-5101d6658f06","kind":"obligation","title":"Declaration of conformity: address of permanently installed lifting machinery","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-2e08b0506fe2aa93d2aeaca6","quote":"Voor hijs- of hefmachines die bestemd zijn om permanent in een gebouw of een constructie te worden geïnstalleerd en die niet in de bedrijfsruimten van de fabrikant maar alleen op de plaats van gebruik kunnen worden gemonteerd, het adres van die plaats."}],"actor":{"text":"Manufacturer issuing an EU declaration of conformity for lifting machinery","evidenceIds":["e1"]},"action":{"text":"Include the place-of-use address for lifting machinery intended for permanent installation in a building or structure that can only be assembled at the place of use rather than at the manufacturer’s premises.","evidenceIds":["e1"]},"conditions":[{"text":"Permanent installation in building or structure; assembly possible only at place of use.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-c7e5a528-07f9-4c06-b382-49ec16aae384

- inputSha256: `a447e4a3bee0b3784919dd9d0c0216d53f1f0b145f9a7990c2e03b35cdc5bf92`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-d4f513a48512a6b07adf031c (context), eu-machinery-regulation-2023-1230/p-43e020f01514d9e143ea46b9 (cited), eu-machinery-regulation-2023-1230/p-b764e56f1e9ffee04e66bd25 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c7e5a528-07f9-4c06-b382-49ec16aae384","kind":"obligation","title":"Regulation: configuration-specific lifting capacity chart at each control station","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-43e020f01514d9e143ea46b9","quote":"Als de maximale werklast afhangt van de configuratie van de hijs- of hefmachine of het verwante product, moet elke bedieningspost zijn voorzien van een plaatje dat bij voorkeur in tabelvorm of schematisch de toegestane werklast voor elke configuratie vermeldt."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Provide each control station with a plate, preferably a table or diagram, showing permissible working load for each configuration when maximum working load depends on configuration.","evidenceIds":["e1"]},"conditions":[{"text":"Maximum working load depends on configuration.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-cb8f7d8b-79c2-48dd-9800-95ab7e20dba2

- inputSha256: `db7393b8cb8139a61fc6f463a8fb17ae968054c52398222a3ae27cb1fa77c53e`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-b764e56f1e9ffee04e66bd25 (context), eu-machinery-regulation-2023-1230/p-66e9b21b2aecce1ee3e7ffb4 (cited), eu-machinery-regulation-2023-1230/p-f35c1dd7ba5047ff85262872 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cb8f7d8b-79c2-48dd-9800-95ab7e20dba2","kind":"obligation","title":"Regulation: lifting machinery test report in instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-66e9b21b2aecce1ee3e7ffb4","quote":"indien nodig, een testverslag met details betreffende de statische en dynamische tests die door of voor de fabrikant zijn verricht;"}],"actor":{"text":"Manufacturer preparing lifting machinery instructions.","evidenceIds":["e1"]},"action":{"text":"Include a report detailing static and dynamic tests performed by or for the manufacturer, where needed.","evidenceIds":["e1"]},"conditions":[{"text":"Where needed.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-e3d8acb4-b999-4572-9f52-34a580171162

- inputSha256: `1249d5451d8c4d942d669e443e3ed4485e1edc4c8df09c7c17c434fc437bad0b`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-35b3a89282b7c75593232f15 (context), eu-machinery-regulation-2023-1230/p-fc0343e1d78d56eeb3976817 (cited), eu-machinery-regulation-2023-1230/p-5bb257bcd368534227ab6449 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e3d8acb4-b999-4572-9f52-34a580171162","kind":"obligation","title":"Regulation: marking of component mass for lifting","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fc0343e1d78d56eeb3976817","quote":"Indien tijdens het gebruik van een machine of verwant product een onderdeel moet worden verplaatst met behulp van hijs- of hefwerktuigen, moet de massa van dit onderdeel leesbaar, onuitwisbaar en ondubbelzinnig worden aangegeven."}],"actor":{"text":"Manufacturer of machinery or related products.","evidenceIds":["e1"]},"action":{"text":"Indicate component mass legibly, indelibly and unambiguously when the component must be moved using lifting equipment during use.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-f2d56386-b0f0-446f-b4f3-d5cfcba9d5a5

- inputSha256: `75dda2eddfcf8689844b8f50cea1840961c675829aea934773dc4b3a47a2a87e`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-b764e56f1e9ffee04e66bd25 (context), eu-machinery-regulation-2023-1230/p-66e9b21b2aecce1ee3e7ffb4 (cited), eu-machinery-regulation-2023-1230/p-f35c1dd7ba5047ff85262872 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f2d56386-b0f0-446f-b4f3-d5cfcba9d5a5","kind":"obligation","title":"Regulation: commissioning instructions for lifting machinery assembled away from manufacturer premises","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-66e9b21b2aecce1ee3e7ffb4","quote":"voor hijs- of hefmachines of verwante producten die niet in de lokalen van de fabrikant gebruiksklaar worden gemonteerd, de nodige instructies voor het nemen van de in punt 4.1.3 bedoelde maatregelen vóór de eerste inbedrijfstelling ervan."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Provide instructions needed for taking the measures in point 4.1.3 before initial commissioning if lifting machinery or related product is not assembled ready for use at the manufacturer's premises.","evidenceIds":["e1"]},"conditions":[{"text":"Not assembled ready for use at manufacturer premises.","evidenceIds":["e1"]}],"timing":[{"text":"Before first putting into service; consult point 4.1.3.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-regulation-2023-1230 p-b3ad709470042de5f5b142d1 (context by lk-1990a6ce-16d6-4e22-bcf3-4efb01187343)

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

### eu-machinery-regulation-2023-1230 p-3e3e9852e8b16d78265f85ec (cited by lk-1990a6ce-16d6-4e22-bcf3-4efb01187343, lk-7cdad8cf-3244-4b79-a617-b3a23de7cddd)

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

### eu-machinery-regulation-2023-1230 p-d4f513a48512a6b07adf031c (cited by lk-1990a6ce-16d6-4e22-bcf3-4efb01187343, lk-7cdad8cf-3244-4b79-a617-b3a23de7cddd, lk-84e75fd1-e0f9-4dfb-8361-dd8c8663c719, lk-ae3f4bad-eccf-412b-b1b4-ecfa5ef39a1c, lk-c7e5a528-07f9-4c06-b382-49ec16aae384)

```text
4.2.3. Door kabels geleide installaties
Draag-, trek- of draag-trekkabels moeten worden gespannen door een tegengewicht of door een inrichting waarmee permanent de spanning kan worden geregeld.
4.3. Informatie en merktekens
4.3.1. Kettingen, kabels en banden
Iedere ketting-, kabel- of bandlengte die geen deel uitmaakt van een samenstel moet een merkteken of, wanneer dat niet mogelijk is, een etiket of een niet verwijderbare ring dragen met de gegevens van de fabrikant, alsmede de identificatie van het desbetreffende certificaat.
Het hierboven genoemde certificaat moet de volgende minimumgegevens bevatten:
a)
naam en adres van de fabrikant;
b)
een beschrijving van de ketting of kabel met vermelding van:
i)
de nominale afmetingen;
ii)
de uitvoering;
iii)
het fabricagemateriaal;
iv)
elke speciale metallurgische behandeling van het materiaal;
c)
de toegepaste testmethode;
```

### eu-machinery-regulation-2023-1230 p-43e020f01514d9e143ea46b9 (cited by lk-7cdad8cf-3244-4b79-a617-b3a23de7cddd, lk-84e75fd1-e0f9-4dfb-8361-dd8c8663c719, lk-9b1d0831-cd4c-412a-844e-21181b902f62, lk-ae3f4bad-eccf-412b-b1b4-ecfa5ef39a1c, lk-c7e5a528-07f9-4c06-b382-49ec16aae384)

```text
d)
de maximale belasting van de ketting of de kabel bij gebruik. Naargelang van de beoogde toepassingen kan een reeks van waarden worden aangegeven.
4.3.2. Hijs- of hefgereedschappen
Hijs- of hefgereedschappen moeten de volgende informatie dragen:
a)
identificatie van het materiaal wanneer deze informatie nodig is met het oog op het veilige gebruik ervan;
b)
de maximale werklast.
Indien het onmogelijk is deze informatie op de hijs- of hefgereedschappen aan te brengen, moet de in de eerste alinea vermelde informatie worden aangebracht op een etiket of een ander gelijkwaardig middel en stevig aan het gereedschap worden bevestigd.
De informatie moet leesbaar zijn en moet aangebracht worden op een plaats waar zij niet kan verdwijnen als gevolg van slijtage en waar zij geen gevaar vormt voor de sterkte van het gereedschap.
4.3.3. Hijs- of hefmachines of verwante producten
De maximale werklast moet goed zichtbaar op hijs- of hefmachines of verwante producten worden aangegeven. Deze markering moet leesbaar, onuitwisbaar en ongecodeerd zijn.
Als de maximale werklast afhangt van de configuratie van de hijs- of hefmachine of het verwante product, moet elke bedieningspost zijn voorzien van een plaatje dat bij voorkeur in tabelvorm of schematisch de toegestane werklast voor elke configuratie vermeldt.
Op machines of verwante producten die uitsluitend zijn bedoeld voor het hijsen of heffen van goederen en die zijn uitgerust met een drager die toegankelijk is voor personen, moet duidelijk en onuitwisbaar vermeld staan dat het heffen van personen verboden is. Deze vermelding moet duidelijk zichtbaar zijn op iedere plaats waar toegang mogelijk is.
4.4. Gebruiksaanwijzing
4.4.1. Hijs- of hefgereedschappen
Ieder hijs- of hefgereedschap of iedere commercieel ondeelbare partij hijs- of hefgereedschappen moet vergezeld gaan van een gebruiksaanwijzing die ten minste de volgende gegevens bevat:
a)
het beoogde gebruik;
b)
```

### eu-machinery-regulation-2023-1230 p-b764e56f1e9ffee04e66bd25 (cited by lk-84e75fd1-e0f9-4dfb-8361-dd8c8663c719, lk-9b1d0831-cd4c-412a-844e-21181b902f62, lk-ae3f4bad-eccf-412b-b1b4-ecfa5ef39a1c, lk-c7e5a528-07f9-4c06-b382-49ec16aae384, lk-cb8f7d8b-79c2-48dd-9800-95ab7e20dba2, lk-f2d56386-b0f0-446f-b4f3-d5cfcba9d5a5)

```text
de gebruiksgrenzen (met name voor hijs- of hefgereedschappen zoals magnetische of vacuümzuignappen die niet geheel aan punt 4.1.2.6, e), voldoen);
c)
aanwijzingen voor het monteren, het gebruik en het onderhoud;
d)
de gebruikte statischetestcoëfficiënt.
4.4.2. Hijs- of hefmachines of verwante producten
Bij hijs- of hefmachines of verwante producten moet een gebruiksaanwijzing met de volgende gegevens zijn gevoegd:
a)
de technische kenmerken van de hijs- of hefmachine of het verwante product, met name:
i)
de maximale werklast en zo nodig een kopie van het plaatje of de tabel met de werklasten als omschreven in punt 4.3.3, tweede alinea;
ii)
de op steun- en bevestigingspunten uitgeoefende krachten en, in voorkomend geval, de kenmerken van de banen;
iii)
zo nodig een omschrijving van de ballast en de manieren om deze aan te brengen;
b)
de inhoud van het onderhoudsboekje voor de hijs- of hefmachine, indien dit niet met de hijs- of hefmachine wordt meegeleverd;
c)
de werkwijze die moet worden gevolgd, met name indien het rechtstreekse zicht dat de bediener op de last heeft, niet toereikend is;
d)
```

### eu-machinery-regulation-2023-1230 p-66e9b21b2aecce1ee3e7ffb4 (cited by lk-9b1d0831-cd4c-412a-844e-21181b902f62, lk-cb8f7d8b-79c2-48dd-9800-95ab7e20dba2, lk-f2d56386-b0f0-446f-b4f3-d5cfcba9d5a5)

```text
indien nodig, een testverslag met details betreffende de statische en dynamische tests die door of voor de fabrikant zijn verricht;
e)
voor hijs- of hefmachines of verwante producten die niet in de lokalen van de fabrikant gebruiksklaar worden gemonteerd, de nodige instructies voor het nemen van de in punt 4.1.3 bedoelde maatregelen vóór de eerste inbedrijfstelling ervan.
5. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN VOOR MACHINES EN VERWANTE PRODUCTEN DIE BESTEMD ZIJN VOOR GEBRUIK BIJ ONDERGRONDSE WERKZAAMHEDEN
Machines en verwante producten bestemd om bij ondergrondse werkzaamheden te worden gebruikt, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
5.1. Risico door onvoldoende stabiliteit
Wandelondersteuningen moeten zodanig zijn ontworpen en gebouwd dat bij verplaatsing ervan een goede oriëntatie mogelijk is en dat zij niet kantelen voor en tijdens het onder druk brengen en na het wegnemen van de druk. Zij moeten zijn voorzien van verankeringen voor de kopplaten van de afzonderlijke hydraulische steunbalken.
5.2. Doortocht
Wandelondersteuningen moeten personen een ongehinderde doortocht bieden.
5.3. Bedieningsorganen
De bedieningsorganen voor het versnellen en afremmen van op rails rijdende machines moeten met de hand worden bediend. Vrijgavevoorzieningen mogen echter met voetbediening zijn uitgevoerd.
De bedieningsorganen van wandelondersteuningen moeten zodanig zijn ontworpen en aangebracht dat de bedieners tijdens het schiften beschut zijn door een ter plaatse aanwezige stut. De bedieningsorganen moeten beschermd zijn tegen iedere ongewilde inschakeling.
5.4. Stoppen
Machines op rails met eigen aandrijving die bestemd zijn voor ondergrondse werkzaamheden, moeten zijn uitgerust met een vrijgavevoorziening die ingrijpt op het circuit dat de beweging van de machine bepaalt, zodat de verplaatsing wordt stopgezet wanneer de bediener de verplaatsing niet langer beheerst.
5.5. Brand
Het vereiste van punt 3.5.2, punt b), is verplicht voor machines en verwante producten die sterk ontvlambare delen bevatten.
Het remsysteem van machines en verwante producten die bestemd zijn om bij ondergrondse werkzaamheden te worden gebruikt, moet zodanig zijn ontworpen en geconstrueerd dat het geen vonken of brand kan veroorzaken.
Machines en verwante producten met een verbrandingsmotor die bestemd zijn om bij ondergrondse werkzaamheden te worden gebruikt, mogen uitsluitend zijn uitgerust met een motor waarbij een brandstof met lage dampspanning wordt gebruikt en waarbij elektrische vonken uitgesloten zijn.
5.6. Uitstoot van gassen
De uitstoot van uitlaatgassen van verbrandingsmotoren mag niet naar boven worden afgevoerd.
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

### eu-machinery-regulation-2023-1230 p-f35c1dd7ba5047ff85262872 (context by lk-cb8f7d8b-79c2-48dd-9800-95ab7e20dba2, lk-f2d56386-b0f0-446f-b4f3-d5cfcba9d5a5)

```text
6. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN VOOR MACHINES EN VERWANTE PRODUCTEN WAARAAN SPECIFIEKE RISICO’S IN VERBAND MET HET HEFFEN VAN PERSONEN ZIJN VERBONDEN
Machines en verwante producten waaraan specifieke risico’s in verband met het heffen of hijsen van personen verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
6.1. Algemeen
6.1.1. Mechanische sterkte
De drager en eventuele luiken moeten zodanig ontworpen en gebouwd zijn dat zij qua ruimte en sterkte berekend zijn op het maximale aantal personen dat is toegelaten op de drager en de maximale werklast.
De in de punten 4.1.2.4 en 4.1.2.5 bepaalde gebruikscoëfficiënten voor componenten zijn niet voldoende voor machines of verwante producten die bestemd zijn voor het heffen of hijsen van personen, en moeten in de regel worden verdubbeld. Machines en verwante producten die bestemd zijn voor het heffen van personen of personen en goederen, moeten voorzien zijn van een ophangings- of ondersteuningsinrichting voor de drager die zodanig is ontworpen en gebouwd dat een aanvaardbaar algemeen veiligheidsniveau wordt gegarandeerd en dat wordt voorkomen dat de drager valt.
Wanneer de drager aan kabels of kettingen is opgehangen, zijn in de regel ten minste twee onafhankelijke kabels of kettingen vereist, elk met een eigen verankering.
6.1.2. Controle van de belasting voor machines of verwante producten die worden aangedreven door een andere krachtbron dan menskracht
De eisen van punt 4.2.2 zijn van toepassing ongeacht de waarden van de maximale werklast en het maximale kantelmoment, tenzij de fabrikant kan aantonen dat er geen risico voor overbelasting of kantelen bestaat.
6.2. Bedieningsorganen
Wanneer de veiligheidseisen niet verplichten tot andere oplossingen, moet de drager in de regel zodanig zijn ontworpen en gebouwd dat de personen in de drager beschikken over bedieningsorganen om de drager te laten stijgen en dalen en in voorkomend geval andere verplaatsingen te laten uitvoeren.
Tijdens bedrijf moeten deze bedieningsorganen voorrang hebben op alle andere bedieningsorganen voor dezelfde bewegingen, behalve op de noodstopinrichtingen.
De bedieningsorganen voor de in de eerste alinea bedoelde bewegingen moeten van het “hold-to-run”-type (waarbij de bediening moet worden aangehouden) zijn, behalve indien de drager volledig omsloten is. Indien er geen risico bestaat dat personen of voorwerpen op de drager botsen of vallen en er geen andere risico’s verbonden zijn het laten stijgen en dalen van de drager, mogen bedieningsorganen die bewegingen met automatische stilstand op van tevoren ingestelde posities mogelijk maken, worden gebruikt in plaats van bedieningsorganen van het “hold-to-run”-type.
6.3. Risico’s voor personen in of op de drager
6.3.1. Risico’s in verband met bewegingen van de drager
Machines en verwante producten voor het heffen of hijsen van personen moeten zodanig zijn ontworpen, gebouwd of uitgerust dat versnelling of vertraging van de drager geen risico voor personen oplevert.
6.3.2. Risico van het uit of van de drager vallen
De drager mag niet zodanig hellen dat er risico voor vallen van de vervoerde personen ontstaat, ook niet tijdens de bewegingen van de machine of het verwante product en drager.
Indien de drager is ontworpen om als werkplek te worden gebruikt, moet de stabiliteit ervan worden gewaarborgd en moeten gevaarlijke bewegingen worden voorkomen.
Indien de in punt 1.5.15 bedoelde maatregelen niet voldoende zijn, moet de drager zijn uitgerust met voldoende passende verankeringspunten voor het aantal personen dat zich in de drager mag bevinden. De verankeringspunten moeten sterk genoeg zijn om de persoonlijke beschermingsmiddelen tegen vallen te bevestigen.
```

### eu-machinery-regulation-2023-1230 p-35b3a89282b7c75593232f15 (context by lk-e3d8acb4-b999-4572-9f52-34a580171162)

```text
Nadat de energietoevoer is onderbroken, moet de in de stroomkringen van de machine of het verwante product resterende of opgeslagen energie kunnen worden afgevoerd zonder dat daarbij risico voor personen ontstaat.
In afwijking van het voorschrift dat in bovenstaande alinea’s is neergelegd, mogen bepaalde stroomkringen aangesloten blijven op hun energiebron, bijvoorbeeld om bepaalde onderdelen op hun plaats te houden, bepaalde informatie te behouden of inwendige gedeelten te verlichten. In dit geval moeten speciale maatregelen worden getroffen om de veiligheid van de bediener te waarborgen.
1.6.4. Ingreep door de bediener
Machines en verwante producten moeten zodanig zijn ontworpen, gebouwd en uitgerust dat de bediener slechts in beperkte mate hoeft in te grijpen. Wanneer de bediener toch moet ingrijpen, moet de ingreep gemakkelijk en veilig kunnen verlopen.
1.6.5. Reiniging van inwendige delen
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat de inwendige delen ervan die voorheen gevaarlijke stoffen of mengsels bevatten, kunnen worden gereinigd zonder dat de inwendige delen betreden hoeven te worden; eventuele blokkering moet ook van buitenaf kunnen worden verholpen. Indien het betreden van de inwendige delen onvermijdelijk is, moeten de machines en verwante producten zodanig zijn ontworpen en gebouwd dat zij op een veilige manier kunnen worden gereinigd.
1.7. Informatie
1.7.1. Informatie en waarschuwingen op machines en verwante producten
Informatie en waarschuwingen op machines en verwante producten moeten bij voorkeur worden verstrekt in de vorm van gemakkelijk te begrijpen symbolen of pictogrammen.
Schriftelijke of verbale informatie en waarschuwingen moeten worden gesteld in een taal die de gebruikers gemakkelijk verstaan, zoals bepaald door de betrokken lidstaat.
1.7.1.1. Informatie en informatiesystemen
De informatie die nodig is voor de bediening van machines en verwante producten, moet in een ondubbelzinnige en gemakkelijk te begrijpen vorm worden verstrekt. Deze informatie mag niet zo uitgebreid zijn dat te hoge eisen aan de bediener worden gesteld.
Beeldschermen en andere interactieve middelen die bestemd zijn voor communicatie tussen de bediener en de machine of het verwante product, moeten gemakkelijk te begrijpen en te gebruiken zijn.
1.7.1.2. Waarschuwingssystemen
Indien de gezondheid of veiligheid van personen in gevaar kan komen als gevolg van de gebrekkige werking van machines of verwante producten die zonder toezicht werken, moeten die machines en verwante producten zijn uitgerust met een inrichting die een passend geluids- of lichtsignaal afgeeft.
Indien machines of verwante producten zijn uitgerust met een waarschuwingssysteem, moeten de signalen die daardoor worden afgegeven ondubbelzinnig zijn en gemakkelijk kunnen worden opgemerkt. De bediener moet te allen tijde kunnen nagaan of deze waarschuwingssystemen naar behoren functioneren.
De voorschriften van de specifieke rechtshandelingen van de Unie inzake kleuren en veiligheidssignalen moeten in acht worden genomen.
1.7.2. Waarschuwing voor restrisico’s
Indien er ondanks de maatregelen die eigen zijn aan een veilig ontwerp en de genomen en aanvullende beschermingsmaatregelen risico’s blijven bestaan, moet in de nodige waarschuwingen en waarschuwingssystemen worden voorzien.
1.7.3. Markeringen op machines en verwante producten
```

### eu-machinery-regulation-2023-1230 p-fc0343e1d78d56eeb3976817 (cited by lk-e3d8acb4-b999-4572-9f52-34a580171162)

```text
In aanvulling op de in de artikelen 10 en 24 vastgestelde markeringseisen moeten op machines en verwante producten zichtbare, duidelijk leesbare en onuitwisbare markeringen worden aangebracht.
Machines en verwante producten die onder de hoofdstukken 2 tot en met 6 van deze bijlage vallen, moeten ook overeenkomstig de in die hoofdstukken vastgestelde aanvullende eisen worden gemarkeerd.
Indien een machine of verwant product is ontworpen en gebouwd om gebruikt te worden in een omgeving met ontploffingsgevaar, moet dit eveneens worden vermeld.
Op machines en verwante producten moet bovendien volledige informatie worden vermeld over het type machine of verwant product, alsook essentiële informatie voor het veilige gebruik ervan. Deze informatie is onderworpen aan de in punt 1.7.1 opgenomen eisen.
Indien tijdens het gebruik van een machine of verwant product een onderdeel moet worden verplaatst met behulp van hijs- of hefwerktuigen, moet de massa van dit onderdeel leesbaar, onuitwisbaar en ondubbelzinnig worden aangegeven.
1.7.4. Gebruiksaanwijzing
In aanvulling op de in artikel 10, lid 7, vastgestelde verplichtingen moet een gebruiksaanwijzing worden opgesteld, zoals hieronder uiteengezet.
In afwijking van artikel 10, lid 7, hoeven onderhoudsinstructies die bestemd zijn voor gespecialiseerd personeel dat voor de fabrikant of de gemachtigde van de fabrikant werkt, slechts in één van de door dat personeel begrepen officiële talen van de Unie te worden verstrekt.
1.7.4.1. Algemene beginselen voor de opstelling van de gebruiksaanwijzing
a)
In de inhoud van de gebruiksaanwijzing mag niet alleen worden uitgegaan van het beoogde gebruik van machines en verwante producten, maar moet tevens rekening worden gehouden met elk redelijkerwijs voorzienbaar verkeerd gebruik daarvan.
b)
Indien machines of verwante producten bestemd zijn voor gebruik door niet-professionele bedieners, moet bij de formulering en presentatie van de gebruiksaanwijzing rekening worden gehouden met het algemene opleidingsniveau en inzicht dat redelijkerwijs van deze bedieners kan worden verwacht.
1.7.4.2. Inhoud van de gebruiksaanwijzing
1. De gebruiksaanwijzing moet, indien van toepassing, ten minste de volgende informatie bevatten:
a)
de firmanaam en het volledige adres van de fabrikant en, indien van toepassing, de gemachtigde van de fabrikant;
b)
de typeaanduiding van de machine of het verwante product als aangegeven op de machine of het verwante product zelf, met uitzondering van het serienummer (zie punt 1.7.3);
c)
```

### eu-machinery-regulation-2023-1230 p-5bb257bcd368534227ab6449 (context by lk-e3d8acb4-b999-4572-9f52-34a580171162)

```text
de EU-conformiteitsverklaring of het internetadres of de machineleesbare code waar de EU-conformiteitsverklaring kan worden geraadpleegd, overeenkomstig artikel 10, lid 8;
d)
een algemene beschrijving van de machine of het verwante product;
e)
de tekeningen, schema’s, beschrijvingen en toelichtingen die nodig zijn om de machine of het verwante product te gebruiken, te onderhouden en te repareren, en om de correcte werking ervan te controleren;
f)
een beschrijving van de werkplek(ken) die de bedieners naar alle waarschijnlijkheid zullen innemen;
g)
een beschrijving van het beoogde gebruik van de machine of het verwante product;
h)
waarschuwingen betreffende te ontraden gebruik dat, naar uit ervaring is gebleken, van de machine of het verwante product kan worden gemaakt;
i)
instructies voor de montage, installatie en aansluiting van de machine of het verwante product, met inbegrip van tekeningen, schema’s en bevestigingsmiddelen, alsmede de aanduiding van het chassis of de installatie waarop de machine of het verwante product moet worden gemonteerd;
j)
instructies voor een zodanige installatie en montage dat geluid of trillingen worden beperkt;
k)
instructies voor de inbedrijfstelling en het gebruik van de machine of het verwante product, en zo nodig instructies voor de opleiding van bedieners;
l)
informatie over de restrisico’s die ondanks de geïntegreerde veiligheid bij ontwerp en de genomen en aanvullende beschermingsmaatregelen blijven bestaan;
m)
```

