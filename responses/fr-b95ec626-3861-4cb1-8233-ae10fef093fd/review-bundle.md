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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at bd9c6cbda859ee4ecb764148af068e4b39305cd0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.3,
  "detail": "run by the remote factory executor at bd9c6cbda859ee4ecb764148af068e4b39305cd0"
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

## lk-2068c102-78e2-40c1-bc8f-b58d28b5dff2

- inputSha256: `e34452fe411f138591cc6317249a91152ebb11a17a11205ac6a4b20a90cc81f6`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-1db84b8cd1d4d3f72a72c30d (context), eu-machinery-regulation-2023-1230/p-7bd05e5c5d9f711d8c389e48 (cited), eu-machinery-regulation-2023-1230/p-2f7bfe7e2f4d3ad7ad45c1be (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2068c102-78e2-40c1-bc8f-b58d28b5dff2","kind":"obligation","title":"Importer or distributor treated as manufacturer","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-7bd05e5c5d9f711d8c389e48","quote":"Importeurs of distributeurs worden voor de toepassing van deze verordening als fabrikant beschouwd en moeten aan de in de artikelen 10 en 11 vastgestelde verplichtingen van de fabrikant voldoen wanneer die importeurs of distributeurs een product dat binnen het toepassingsgebied van deze verordening valt, onder hun eigen naam of merk in de handel brengen of een reeds in de handel gebracht product zodanig wijzigen dat de conformiteit met de toepasselijke eisen in het gedrang kan komen."}],"actor":{"text":"Importer or distributor of an in-scope product","evidenceIds":["e1"]},"action":{"text":"Comply with Articles 10 and 11 manufacturer duties when marketing under own name or brand or modifying an already marketed product in a way that may affect conformity.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-21b62d3e-632a-4720-b77b-756b21a8f3a5

- inputSha256: `d8add5f93868a8162ce2efcff0995e7eb9036d88b0f841b2d00d0a28aeaa1a5f`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-470c156abe3e23768e77bd1b (context), eu-machinery-regulation-2023-1230/p-4023a7a952d2b92b682aefce (cited), eu-machinery-regulation-2023-1230/p-974808e79cb20f74b05ec169 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-21b62d3e-632a-4720-b77b-756b21a8f3a5","kind":"obligation","title":"Regulation: internal production control CE marking","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-4023a7a952d2b92b682aefce","quote":"De fabrikant moet de CE-markering aanbrengen op elke afzonderlijke eenheid van de machine of het verwante product die aan de toepasselijke eisen van deze verordening voldoet."}],"actor":{"text":"Manufacturer applying internal production control.","evidenceIds":["e1"]},"action":{"text":"Affix CE marking to each individual unit of machinery or related product meeting applicable regulatory requirements.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-23b12f89-dc46-4603-8cee-d873e3af4329

- inputSha256: `cba52951f25a00856a0289a9298529e240d480dc5f0b9bd3cd27d45e0099d753`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-eb6494963134e48457d868aa (context), eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (cited), eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-23b12f89-dc46-4603-8cee-d873e3af4329","kind":"threshold","title":"Textile lifting rope sling and webbing working coefficient","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-49d3530850faec79943018a5","quote":"de gebruikscoëfficiënt van kabels, stroppen of banden van textielvezel hangt af van het materiaal, de wijze van vervaardiging, de afmetingen en het gebruik. De coëfficiënt moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 7, op voorwaarde dat de gebruikte materialen van een zeer goede, gecontroleerde kwaliteit zijn en dat de wijze van vervaardiging geschikt is voor het beoogde gebruik. Indien zulks niet het geval is, heeft de coëfficiënt in het algemeen een hogere waarde om een gelijkwaardig veiligheidsniveau te bieden. Kabels, stroppen of banden van textielvezel mogen geen knopen, splitsen of verbindingen hebben, behalve aan het uiteinde van de strop of aan de verbinding van een gesloten strop/lus;"}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Select adequate coefficient based on material, manufacture, dimensions and use; normally seven with verified high-quality material and suitable manufacture, generally higher otherwise for equivalent safety. Restrict knots, splices and joins to stated end or closed sling joining locations.","evidenceIds":["e1"]},"conditions":[{"text":"Normal value applies with very good controlled material quality and manufacture suitable for intended use.","evidenceIds":["e1"]}],"exceptions":[{"text":"Otherwise generally use higher coefficient for equivalent safety.","evidenceIds":["e1"]}],"quantities":[{"text":"Normally 7 subject to stated conditions.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-25d71dab-67fb-4580-97ae-106ae7b2c25a

- inputSha256: `18b235291436ea00f72a5f1d00e98e7f206f151a128c0b4c43e02f1197dde3f3`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-099f6435f87df3156bc8e3cc (context), eu-machinery-regulation-2023-1230/p-acca3c8ff7457f5ab7b6d0d9 (cited), eu-machinery-regulation-2023-1230/p-2eda5b90f3aaaa0ead5a7358 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-25d71dab-67fb-4580-97ae-106ae7b2c25a","kind":"obligation","title":"Regulation: safety software source code on reasoned authority request","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-acca3c8ff7457f5ab7b6d0d9","quote":"de broncode of de programmeerlogica van de veiligheidssoftware om de overeenstemming van de machine of het verwante product met deze verordening aan te tonen, indien een bevoegde nationale autoriteit die nodig heeft om de overeenstemming met de essentiële gezondheids- en veiligheidseisen van bijlage III te controleren en zij daar een met redenen omkleed verzoek toe doet;"}],"actor":{"text":"Manufacturer of machinery or related products.","evidenceIds":["e1"]},"action":{"text":"Provide safety software source code or programming logic as part of conformity evidence where a competent national authority requires it to verify Annex III requirements and makes a reasoned request.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-27f92480-7b6b-437a-8199-2406aac862c1

- inputSha256: `e2029b80b4e9e3084fcfa4751ff10a53e227063dace5d4f5918bccbbdbcc1763`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-fc53959bd4cf97f1a57c02f1 (context), eu-machinery-regulation-2023-1230/p-8c2baed394c540d0c3698fd5 (cited), eu-machinery-regulation-2023-1230/p-c94b12455d63895e3c5dcb9d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-27f92480-7b6b-437a-8199-2406aac862c1","kind":"obligation","title":"Regulation: emergency stop latching and restart behaviour","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8c2baed394c540d0c3698fd5","quote":"Wanneer de werking van de noodstopvoorziening wordt beëindigd nadat een stopopdracht is gegeven, moet de opdracht door inschakeling van de noodstopvoorziening gehandhaafd blijven totdat deze specifiek wordt opgeheven; de voorziening mag niet kunnen worden ingeschakeld zonder een stopopdracht te genereren; de voorziening mag alleen met een passende handeling kunnen worden uitgeschakeld en het uitschakelen mag de machine of het verwante product niet herstarten, maar mag het herstarten ervan alleen mogelijk maken."}],"actor":{"text":"Manufacturer designing emergency stop devices","evidenceIds":["e1"]},"action":{"text":"Maintain a stop command until specifically reset; require a suitable reset action which permits but does not itself trigger restart, and prevent actuation without a stop command.","evidenceIds":["e1"]},"conditions":[{"text":"Emergency stop command has been given.","evidenceIds":["e1"]}],"timing":[{"text":"Maintain the stop command until specifically reset; reset may only permit restart.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-28406977-d743-40ca-9a5c-fc084f752ac5

- inputSha256: `d1c694757470971b6d7d5aa022d31cb7187d3da4e64fa7fd914c1d51077e055d`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-f9fb62bed67be6117885fb2c (context), eu-machinery-regulation-2023-1230/p-f0dc3b14c6d2a25cd24c4bb3 (cited), eu-machinery-regulation-2023-1230/p-f37b26ad2cd5044b3162bb03 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-28406977-d743-40ca-9a5c-fc084f752ac5","kind":"obligation","title":"Warning and signalling device reliability","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f0dc3b14c6d2a25cd24c4bb3","quote":"Machines en verwante producten moeten zodanig gebouwd zijn dat een ongewilde buitendienststelling van de waarschuwings- en signaleringsinrichtingen onmogelijk is. Als dit met het oog op de veiligheid noodzakelijk is, moeten deze inrichtingen zijn uitgerust met middelen aan de hand waarvan men kan opmaken of alles goed functioneert en die de bediener opmerkzaam maken op elk defect."}],"actor":{"text":"Manufacturer of mobile machinery or related product","evidenceIds":["e1"]},"action":{"text":"Prevent unintended disabling of warning and signalling devices; where needed for safety, provide function checking and operator fault indication.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-2b8a32b9-e9c4-467c-99b7-bb2c7d451ef4

- inputSha256: `b934e24bc7bdb331aa26a6d87f255b7d72f242dc5598a2c24c0b47ffd37f1ece`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-24c709e37d5afc75239b913d (context), eu-machinery-regulation-2023-1230/p-edb65e5d714e93ece1711b83 (cited), eu-machinery-regulation-2023-1230/p-e9733704d0f33a86c6bef379 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2b8a32b9-e9c4-467c-99b7-bb2c7d451ef4","kind":"obligation","title":"Regulation: manufacturer continuing type conformity","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-edb65e5d714e93ece1711b83","quote":"De fabrikant moet ervoor zorgen dat de machine of het verwante product blijft voldoen aan de toepasselijke essentiële gezondheids- en veiligheidseisen in het licht van de stand van de techniek."}],"actor":{"text":"Manufacturer with an approved type.","evidenceIds":["e1"]},"action":{"text":"Ensure machinery or related product continues to meet applicable essential health and safety requirements in light of the state of the art.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-2d407c59-aae6-40b5-adbd-b93b14f71524

- inputSha256: `91131cb853e8654d900e4af4b76c55b8f4cad36b88a8f097198031223f2001f4`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (context), eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (cited), eu-machinery-regulation-2023-1230/p-3e3e9852e8b16d78265f85ec (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2d407c59-aae6-40b5-adbd-b93b14f71524","kind":"prohibition","title":"Regulation: lowering load using friction brake alone","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-b3ad709470042de5f5b142d1","quote":"Het mag onder normale bedrijfsomstandigheden niet mogelijk zijn de last uitsluitend met gebruikmaking van de frictierem te laten zakken, behalve bij machines of verwante producten waarvan de functie een dergelijke toepassing vereist."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Prevent lowering loads solely with the friction brake under normal operating conditions, except machinery whose function requires this application.","evidenceIds":["e1"]},"conditions":[{"text":"Normal operating conditions.","evidenceIds":["e1"]}],"exceptions":[{"text":"Machinery whose function requires such use.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-2fe4cd3b-ad5e-46f4-bdf7-d1da90d9d5bd

- inputSha256: `cef51374a814f81c40daa568e3d48f95d99035941706c8c0c16f4cc888dd9020`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-eb6494963134e48457d868aa (context), eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (cited), eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2fe4cd3b-ad5e-46f4-bdf7-d1da90d9d5bd","kind":"threshold","title":"Metal lifting rope assembly working coefficient","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-49d3530850faec79943018a5","quote":"de gebruikscoëfficiënt van het geheel van metalen kabel en kabeluiteinden moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 5. De kabels mogen alleen aan de uiteinden een splits of lus hebben;"}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Select a working coefficient ensuring adequate safety, normally five; permit splices or loops only at rope ends.","evidenceIds":["e1"]},"conditions":[{"text":"Metal rope and end assembly.","evidenceIds":["e1"]}],"quantities":[{"text":"Normally 5; not an unconditional minimum.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-regulation-2023-1230 p-b3ad709470042de5f5b142d1 (cited by lk-1990a6ce-16d6-4e22-bcf3-4efb01187343, lk-23b12f89-dc46-4603-8cee-d873e3af4329, lk-2d407c59-aae6-40b5-adbd-b93b14f71524, lk-2fe4cd3b-ad5e-46f4-bdf7-d1da90d9d5bd)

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

### eu-machinery-regulation-2023-1230 p-3e3e9852e8b16d78265f85ec (cited by lk-1990a6ce-16d6-4e22-bcf3-4efb01187343, lk-2d407c59-aae6-40b5-adbd-b93b14f71524)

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

### eu-machinery-regulation-2023-1230 p-d4f513a48512a6b07adf031c (context by lk-1990a6ce-16d6-4e22-bcf3-4efb01187343)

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

### eu-machinery-regulation-2023-1230 p-1db84b8cd1d4d3f72a72c30d (context by lk-2068c102-78e2-40c1-bc8f-b58d28b5dff2)

```text
Artikel 16
Verplichtingen van distributeurs van niet voltooide machines
1.
Distributeurs die niet voltooide machines op de markt aanbieden, betrachten de nodige zorgvuldigheid in verband met de voorschriften van deze verordening.
2.
Alvorens een niet voltooide machine op de markt aan te bieden, controleren de distributeurs of:
a)
de niet voltooide machine vergezeld gaat van de in artikel 11, lid 8, bedoelde EU-inbouwverklaring;
b)
de niet voltooide machine vergezeld gaat van de in artikel 11, lid 7, bedoelde montagehandleiding en of die gesteld is in een taal die de persoon die de niet voltooide machine inbouwt, gemakkelijk kan begrijpen, zoals bepaald door de lidstaat waar de niet voltooide machine op de markt wordt aangeboden;
c)
de fabrikant en de importeur hebben voldaan aan de in artikel 11, leden 5 en 6, respectievelijk artikel 14, lid 3, bedoelde eisen.
3.
Distributeurs die van mening zijn of redenen hebben om aan te nemen dat een niet voltooide machine niet overeenstemt met deze verordening, bieden de niet voltooide machine pas op de markt aan nadat deze in overeenstemming is gebracht. Indien de niet voltooide machine een risico oplevert in verband met relevante essentiële gezondheids- en veiligheidseisen, brengt de distributeur bovendien de fabrikant of de importeur alsmede de markttoezichtautoriteiten daarvan op de hoogte.
4.
De distributeurs zorgen gedurende de periode dat zij voor een niet voltooide machine verantwoordelijk zijn, voor zodanige opslag- en vervoersomstandigheden dat de overeenstemming van de niet voltooide machine met de relevante essentiële gezondheids- en veiligheidseisen van bijlage III niet in het gedrang komt.
5.
Distributeurs die van mening zijn of redenen hebben om aan te nemen dat een door hen op de markt aangeboden niet voltooide machine niet overeenstemt met deze verordening, zorgen ervoor dat de nodige corrigerende maatregelen worden genomen om die niet voltooide machine conform te maken of zo nodig uit de handel te nemen of terug te roepen. Indien de niet voltooide machine een risico oplevert in verband met de relevante essentiële gezondheids- en veiligheidseisen, brengen de distributeurs bovendien onmiddellijk de bevoegde nationale autoriteiten van de lidstaten waar zij de niet voltooide machine op de markt hebben aangeboden hiervan op de hoogte, waarbij zij met name de niet-conformiteit en alle genomen corrigerende maatregelen in detail beschrijven.
6.
Distributeurs verstrekken op een met redenen omkleed verzoek van een bevoegde nationale autoriteit aan deze autoriteit op papier of digitaal alle benodigde informatie en documentatie om de conformiteit van de niet voltooide machine met deze verordening aan te tonen. Op verzoek van deze autoriteit verlenen zij medewerking aan alle maatregelen die worden genomen om de risico’s in verband met de essentiële gezondheids- en veiligheidseisen van de niet voltooide machines die zij op de markt hebben aangeboden, weg te nemen.
```

### eu-machinery-regulation-2023-1230 p-7bd05e5c5d9f711d8c389e48 (cited by lk-2068c102-78e2-40c1-bc8f-b58d28b5dff2)

```text
Artikel 17
Gevallen waarin de verplichtingen van fabrikanten van toepassing zijn op importeurs en distributeurs
Importeurs of distributeurs worden voor de toepassing van deze verordening als fabrikant beschouwd en moeten aan de in de artikelen 10 en 11 vastgestelde verplichtingen van de fabrikant voldoen wanneer die importeurs of distributeurs een product dat binnen het toepassingsgebied van deze verordening valt, onder hun eigen naam of merk in de handel brengen of een reeds in de handel gebracht product zodanig wijzigen dat de conformiteit met de toepasselijke eisen in het gedrang kan komen.
```

### eu-machinery-regulation-2023-1230 p-2f7bfe7e2f4d3ad7ad45c1be (context by lk-2068c102-78e2-40c1-bc8f-b58d28b5dff2)

```text
Artikel 18
Andere gevallen waarin de verplichtingen van fabrikanten van toepassing zijn
Een natuurlijke persoon of een rechtspersoon die een machine of een verwant product substantieel wijzigt, wordt voor de toepassing van deze verordening als fabrikant beschouwd en is onderworpen aan de in artikel 10 vastgestelde verplichtingen van de fabrikant voor die machine of dat verwante product of, indien de substantiële wijziging alleen van invloed is op de veiligheid van een machine die of een verwant product dat deel uitmaakt van een samenstel van machines, voor de machine of het verwante product in kwestie, zoals aangetoond in de risicobeoordeling.
De persoon die de substantiële wijziging uitvoert, zorgt er met name, maar onverminderd andere verplichtingen van artikel 10, voor dat de machine of het verwante product in kwestie in overeenstemming is met de toepasselijke eisen van deze verordening, verklaart op eigen verantwoordelijkheid dat dit het geval is en past de desbetreffende conformiteitsbeoordelingsprocedure van artikel 25, leden 2, 3 en 4, van deze verordening toe.
Niet-professionele gebruikers die hun machine of verwant product substantieel wijzigen voor eigen gebruik, worden voor de toepassing van deze verordening niet als fabrikant beschouwd en zijn niet onderworpen aan de in artikel 10 vastgestelde verplichtingen van de fabrikant.
```

### eu-machinery-regulation-2023-1230 p-470c156abe3e23768e77bd1b (context by lk-21b62d3e-632a-4720-b77b-756b21a8f3a5)

```text
Een verbintenis om de relevante informatie over deze niet voltooide machine door te geven indien de nationale autoriteiten daar een met redenen omkleed verzoek toe doen. Deze verbintenis moet ook een vermelding bevatten van de wijze van doorgifte en moet de intellectuele-eigendomsrechten van de fabrikant van de niet voltooide machine onverlet laten.
8.
Een verklaring dat de niet voltooide machine niet in bedrijf mag worden gesteld totdat de afgewerkte machine waarin zij zal worden ingebouwd, in overeenstemming met deze verordening is verklaard.
9.
Aanvullende informatie:
Ondertekend voor en namens: …
(plaats en datum van afgifte):
(naam, functie) (handtekening):
BIJLAGE VI
INTERNE PRODUCTIECONTROLE
(Module A)
1.
Met “interne productiecontrole” wordt de conformiteitsbeoordelingsprocedure bedoeld waarbij de fabrikant de verplichtingen in de punten 2, 3 en 4 nakomt en op geheel eigen verantwoording garandeert en verklaart dat de machine of het verwante product in kwestie voldoet aan de toepasselijke eisen van deze verordening.
2.
Technische documentatie
De fabrikant moet de technische documentatie opstellen die is beschreven in bijlage IV, deel A.
3.
Fabricage
De fabrikant moet alle nodige maatregelen nemen om ervoor te zorgen dat het fabricage- en controleproces waarborgt dat de vervaardigde machine of het vervaardigde verwante product conform is met de in punt 2 bedoelde technische documentatie en met de toepasselijke eisen van deze verordening.
4.
```

### eu-machinery-regulation-2023-1230 p-4023a7a952d2b92b682aefce (cited by lk-21b62d3e-632a-4720-b77b-756b21a8f3a5)

```text
CE-markering en EU-conformiteitsverklaring
4.1. De fabrikant moet de CE-markering aanbrengen op elke afzonderlijke eenheid van de machine of het verwante product die aan de toepasselijke eisen van deze verordening voldoet.
4.2. De fabrikant moet overeenkomstig artikel 21 voor elk model van machine of verwant product een EU-conformiteitsverklaring opstellen en moet deze verklaring, samen met de technische documentatie, tot ten minste tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product ter beschikking houden van de nationale autoriteiten. In de EU-conformiteitsverklaring moet worden aangegeven op welk model van machine of verwant product de verklaring betrekking heeft.
Een kopie van de EU-conformiteitsverklaring moet aan de bevoegde autoriteiten worden verstrekt indien zij daarom verzoeken.
5.
Gemachtigde
De in punt 4 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde van de fabrikant, op voorwaarde dat deze in het mandaat gespecificeerd zijn.
BIJLAGE VII
EU-TYPEONDERZOEK
(Module B)
1.
Met “EU-typeonderzoek” wordt dat gedeelte van een conformiteitsbeoordelingsprocedure bedoeld waarin de aangemelde instantie het technisch ontwerp van een machine of verwant product onderzoekt om te controleren of de machine of het verwante product aan de toepasselijke eisen van deze verordening voldoet, en zulks attesteert.
2.
Het EU-typeonderzoek moet worden verricht door middel van een beoordeling van de geschiktheid van het technisch ontwerp van de machine of het verwante product via een onderzoek van de technische documentatie, plus een onderzoek van een voor de betrokken productie representatief monster van de machine of het verwante product (productietype).
3.
Aanvraag voor het EU-typeonderzoek
De fabrikant moet een aanvraag voor het EU-typeonderzoek indienen bij een aangemelde instantie van zijn of haar keuze.
De aanvraag moet het volgende omvatten:
a)
naam en adres van de fabrikant en, indien de aanvraag door de gemachtigde van de fabrikant wordt ingediend, naam en adres van de gemachtigde;
```

### eu-machinery-regulation-2023-1230 p-974808e79cb20f74b05ec169 (context by lk-21b62d3e-632a-4720-b77b-756b21a8f3a5)

```text
b)
een schriftelijke verklaring dat dezelfde aanvraag niet is ingediend bij een andere aangemelde instantie;
c)
de technische documentatie zoals beschreven in bijlage IV, deel A;
d)
toegang tot de voor de geplande productie representatieve monsters van de machine of het verwante product. De aangemelde instantie kan meer exemplaren verlangen als dit voor het testprogramma nodig is. Voor machines en verwante producten die in serie zijn vervaardigd, waarbij elk exemplaar wordt aangepast aan een individuele gebruiker, moeten monsters worden verstrekt die representatief zijn voor het hele gamma van verschillende gebruikers, terwijl voor machines en verwante producten die individueel zijn vervaardigd om te voldoen aan de bijzondere behoeften van een individuele gebruiker, een basismodel moet worden verstrekt.
4.
EU-typeonderzoek
De aangemelde instantie moet de volgende handelingen verrichten:
a)
de technische documentatie onderzoeken om te beoordelen of het technisch ontwerp van de machine of het verwante product geschikt is. Bij dat onderzoek hoeft geen rekening te worden gehouden met bijlage IV, deel A, tweede alinea, punten h) en l);
b)
voor machines en verwante producten die in serie zijn vervaardigd, waarbij elk exemplaar wordt aangepast aan een individuele gebruiker, de beschrijving van de maatregelen onderzoeken om te beoordelen of zij toereikend zijn;
c)
controleren of de monsters in overeenstemming met de technische documentatie zijn vervaardigd en vaststellen welke elementen overeenkomstig de toepasselijke bepalingen van de relevante geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties zijn ontworpen, alsook welke elementen zijn ontworpen overeenkomstig andere technische specificaties;
d)
de nodige onderzoeken en tests verrichten of laten verrichten om, wanneer de fabrikant ervoor heeft gekozen de oplossingen uit de desbetreffende geharmoniseerde normen of de gemeenschappelijke specificaties die de Commissie overeenkomstig artikel 20, lid 3, heeft vastgesteld, toe te passen, te controleren of deze op de juiste wijze zijn toegepast;
e)
de nodige onderzoeken en tests verrichten of laten verrichten om, ingeval de oplossingen uit de relevante geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties niet zijn toegepast, te controleren of de door de fabrikant gekozen oplossingen, met inbegrip van oplossingen uit andere technische specificaties, aan de desbetreffende essentiële gezondheids- en veiligheidseisen voldoen en correct zijn toegepast.
5.
```

### eu-machinery-regulation-2023-1230 p-eb6494963134e48457d868aa (context by lk-23b12f89-dc46-4603-8cee-d873e3af4329, lk-2fe4cd3b-ad5e-46f4-bdf7-d1da90d9d5bd)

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

### eu-machinery-regulation-2023-1230 p-49d3530850faec79943018a5 (cited by lk-23b12f89-dc46-4603-8cee-d873e3af4329, lk-2d407c59-aae6-40b5-adbd-b93b14f71524, lk-2fe4cd3b-ad5e-46f4-bdf7-d1da90d9d5bd)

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

### eu-machinery-regulation-2023-1230 p-099f6435f87df3156bc8e3cc (context by lk-25d71dab-67fb-4580-97ae-106ae7b2c25a)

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

### eu-machinery-regulation-2023-1230 p-acca3c8ff7457f5ab7b6d0d9 (cited by lk-25d71dab-67fb-4580-97ae-106ae7b2c25a)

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

### eu-machinery-regulation-2023-1230 p-2eda5b90f3aaaa0ead5a7358 (context by lk-25d71dab-67fb-4580-97ae-106ae7b2c25a)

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

### eu-machinery-regulation-2023-1230 p-fc53959bd4cf97f1a57c02f1 (context by lk-27f92480-7b6b-437a-8199-2406aac862c1)

```text
de machine of het verwante product opnieuw in werking wordt gesteld na een stilstand, ongeacht de oorzaak daarvan;
b)
een belangrijke wijziging in de bedrijfsomstandigheden wordt bewerkstelligd.
Voor zover dit niet tot een gevaarlijke situatie leidt, mag het opnieuw in werking stellen van de machine of het verwante product of het wijzigen van de bedrijfsomstandigheden geschieden door een opzettelijk verrichte handeling met een ander orgaan dan het hiervoor bestemde bedieningsorgaan.
Bij machines of verwante producten die werken in automatische modus mag het in werking stellen, het opnieuw in werking stellen na een stilstand of het wijzigen van de bedrijfsomstandigheden, zonder interventie kunnen plaatsvinden als dit geen gevaarlijke situatie oplevert.
Wanneer de machine of het verwante product door meer dan één bedieningsorgaan in werking kan worden gesteld en de bedieners elkaar daardoor in gevaar kunnen brengen, moeten aanvullende inrichtingen worden aangebracht om dit risico uit te sluiten. Wanneer het om veiligheidsredenen nodig is de machine of het verwante product volgens een specifieke volgorde in werking te stellen en/of stop te zetten, moeten er inrichtingen zijn die waarborgen dat deze handelingen in de correcte volgorde worden uitgevoerd.
1.2.4. Stopzetting
1.2.4.1. Normale stopzetting
Machines en verwante producten moeten voorzien zijn van een bedieningsorgaan waarmee zij op veilige wijze volledig kunnen worden stopgezet.
Elke werkplek moet voorzien zijn van een bedieningsorgaan waarmee, naargelang van de bestaande gevaren, hetzij alle functies van de machine of het verwante product, hetzij een aantal daarvan kunnen worden stilgelegd, zodat de machine of het verwante product in veilige toestand wordt gebracht.
De stopopdracht aan de machine of het verwante product moet voorrang hebben op startopdrachten.
Wanneer de machine of het verwante product of de gevaarlijke functies ervan tot stilstand zijn gekomen, moet de energievoorziening van de betrokken aandrijvingen worden onderbroken.
1.2.4.2. Operationele stopzetting
Indien om operationele redenen een stopopdracht moet worden gegeven die de energievoorziening van de aandrijvingen niet onderbreekt, moet de stoptoestand worden bewaakt en gehandhaafd.
1.2.4.3. Noodstop
Machines en verwante producten moeten voorzien zijn van een of meer noodstopvoorzieningen waarmee reële of dreigende gevaarlijke situaties kunnen worden afgewend.
Dit geldt niet voor:
a)
machines en verwante producten waarbij het risico niet verminderd zou worden door de noodstopvoorziening, hetzij omdat deze de normale tijd waarbinnen het machineproduct stopt, niet vermindert, hetzij omdat deze het niet mogelijk maakt de bijzondere maatregelen te nemen die het risico vereist;
b)
```

### eu-machinery-regulation-2023-1230 p-8c2baed394c540d0c3698fd5 (cited by lk-27f92480-7b6b-437a-8199-2406aac862c1)

```text
draagbare machines en verwante producten die met de hand worden vastgehouden of met de hand worden geleid.
De voorziening moet:
a)
duidelijk herkenbare, goed zichtbare en snel bereikbare bedieningsorganen hebben;
b)
stopzetting van een gevaarlijk proces binnen de kortst mogelijke tijd bewerkstelligen zonder aanvullende risico’s te scheppen;
c)
indien nodig, bepaalde veiligheidsbewegingen in gang zetten of ervoor zorgen dat deze in gang kunnen worden gezet.
Wanneer de werking van de noodstopvoorziening wordt beëindigd nadat een stopopdracht is gegeven, moet de opdracht door inschakeling van de noodstopvoorziening gehandhaafd blijven totdat deze specifiek wordt opgeheven; de voorziening mag niet kunnen worden ingeschakeld zonder een stopopdracht te genereren; de voorziening mag alleen met een passende handeling kunnen worden uitgeschakeld en het uitschakelen mag de machine of het verwante product niet herstarten, maar mag het herstarten ervan alleen mogelijk maken.
De noodstopfunctie moet te allen tijde beschikbaar zijn en operationeel zijn, ongeacht de bedrijfsmodus.
Noodstopvoorzieningen dienen ter ondersteuning van andere veiligheidsmaatregelen, niet ter vervanging ervan.
1.2.4.4. Samenstel van machines en verwante producten
In het geval van machines of verwante producten of onderdelen van machines of verwante producten die ontworpen zijn om samen te functioneren, moeten de machines zodanig zijn ontworpen en gebouwd dat de stopvoorzieningen, met inbegrip van de noodstopvoorzieningen, niet alleen de machines en verwante producten, maar tevens alle daarmee verbonden installaties kunnen stopzetten, indien het blijven werken daarvan een gevaar kan vormen.
1.2.5. Keuze van de bedienings- of bedrijfsmodus
De gekozen bedienings- of bedrijfsmodus moet voorrang hebben op alle andere bedienings- of bedrijfsmodi, met uitzondering van de noodstopvoorziening.
Indien machines of verwante producten zijn ontworpen en gebouwd om gebruikt te worden volgens verschillende bedienings- of bedrijfsmodi die verschillende beschermingsmaatregelen en/of werkwijzen vereisen, moeten zij zijn voorzien van een functiekeuzeschakelaar die in elke stand kan worden vergrendeld. Elke positie van de functiekeuzeschakelaar moet duidelijk herkenbaar zijn en mag slechts met één bedienings- of bedrijfsmodus verbonden zijn.
Om het gebruik van bepaalde functies van machines of verwante producten tot bepaalde categorieën bedieners te beperken, mag de keuzeschakelaar door andere keuzemethoden worden vervangen.
Indien machines of verwante producten voor bepaalde handelingen moeten kunnen functioneren met een verplaatste of verwijderde afscherming en/of een uitgeschakelde beveiligingsinrichting, moet de functiekeuzeschakelaar voor de bedienings- of bedrijfsmodus tegelijkertijd:
a)
alle andere bedienings- en bedrijfsmodi uitschakelen;
```

### eu-machinery-regulation-2023-1230 p-c94b12455d63895e3c5dcb9d (context by lk-27f92480-7b6b-437a-8199-2406aac862c1)

```text
b)
de werking van gevaarlijke functies alleen mogelijk maken door middel van bedieningsorganen die onafgebroken moeten worden bediend;
c)
de werking van gevaarlijke functies alleen mogelijk maken in omstandigheden met een verlaagd risico en daarbij gevaren in verband met aan elkaar geschakelde regelingen voorkomen;
d)
de werking van gevaarlijke functies door gewilde of ongewilde invloed op de sensoren van de machines of de verwante producten onmogelijk maken.
Indien niet gelijktijdig aan deze vier voorwaarden kan worden voldaan, moet de functiekeuzeschakelaar andere beschermingsmaatregelen in werking stellen die ontworpen en gebouwd zijn om een veilige werkruimte te waarborgen.
Voorts moeten bedieners vanaf de bedieningspost de werking van de onderdelen waarop zij invloed uitoefenen, kunnen beheersen.
1.2.6. Defecten in de energievoorziening of de verbinding met het communicatienetwerk
Een onderbreking, het herstel na een onderbreking of een schommeling van welke aard ook in de energievoorziening van een machine of verwant product of de verbinding ervan met het communicatienetwerk, mag niet tot gevaarlijke situaties leiden.
Hierbij moet in het bijzonder op de volgende punten worden gelet:
a)
de machine of het verwante product mag niet onverwacht in werking worden gesteld;
b)
de parameters van de machine of het verwante product mogen niet op ongecontroleerde wijze veranderen indien hierdoor gevaarlijke situaties kunnen ontstaan;
c)
de stopzetting van de machine of het verwante product mag niet worden verhinderd indien de stopopdracht reeds is gegeven;
d)
geen enkel bewegend deel van de machine of het verwante product en geen enkel stuk dat door de machine of het verwante product wordt vastgehouden mag vallen of worden uitgeworpen;
e)
```

### eu-machinery-regulation-2023-1230 p-f9fb62bed67be6117885fb2c (context by lk-28406977-d743-40ca-9a5c-fc084f752ac5)

```text
De accu’s van mobiele machines of verwante producten, met inbegrip van autonome mobiele machines of verwante producten, die automatisch opladen, moeten zodanig zijn ontworpen dat gevaren als bedoeld in de punten 1.3.8.2 en 1.5.1, met inbegrip van risico’s van contact of aanrijding van de machine of het verwante product met een persoon of een andere machine of ander verwant product wanneer de machine autonoom naar het laadstation beweegt, worden voorkomen.
3.5.2. Brand
Afhankelijk van de gevaren die de fabrikant voorziet moet de machine, indien de afmetingen ervan dit toelaten:
a)
hetzij met gemakkelijk bereikbare brandblusapparaten kunnen worden uitgerust;
b)
hetzij zijn voorzien van brandblussystemen die een integrerend deel van de machine uitmaken.
3.5.3. Emissie van gevaarlijke stoffen
De tweede en derde alinea van punt 1.5.13 zijn niet van toepassing wanneer het aanbrengen van gevaarlijke stoffen de hoofdfunctie van de machine is. De bediener moet echter worden beschermd tegen het risico van blootstelling aan dergelijke uitgestoten gevaarlijke stoffen.
Mobiele machines met een bestuurdersplaats die als hoofdfunctie het aanbrengen van gevaarlijke stoffen hebben, moeten beschikken over met filters uitgeruste cabines of gelijkwaardige veiligheidsmaatregelen.
3.5.4. Risico’s van contact met onder stroom staande bovengrondse elektriciteitsleidingen
Afhankelijk van de hoogte ervan moeten mobiele machines of verwante producten, indien van toepassing, zodanig zijn ontworpen, gebouwd en uitgerust dat het risico van contact met een onder stroom staande bovengrondse elektriciteitsleiding of het risico dat er een elektrische boog ontstaat tussen een onderdeel van de machine of een bediener die de machine bestuurt, en een onder stroom staande bovengrondse elektriciteitsleiding wordt voorkomen.
Wanneer het risico van contact met een onder stroom staande bovengrondse elektriciteitsleiding voor de personen die de machines bedienen niet volledig kan worden vermeden, moeten de mobiele machines of verwante producten zodanig zijn ontworpen, gebouwd en uitgerust dat gevaren in verband met elektriciteit worden voorkomen.
3.6. Informatie en aanduidingen
3.6.1. Signalisatie, signalen en waarschuwingen
Alle machines en verwante producten moeten, daar waar dat nodig is voor de gezondheid en veiligheid van personen, zijn uitgerust met signalisatie en/of met bordjes met aanwijzingen omtrent het gebruik, het afstellen en het onderhoud. Die middelen moeten zodanig zijn gekozen, ontworpen en uitgevoerd dat ze duidelijk zichtbaar en onuitwisbaar zijn.
Onverminderd de bepalingen van de wegverkeerswetgeving moeten machines en verwante producten met daarop een bestuurder, de volgende uitrusting hebben:
a)
een geluidsignaleerinrichting om personen te kunnen waarschuwen;
b)
```

### eu-machinery-regulation-2023-1230 p-f0dc3b14c6d2a25cd24c4bb3 (cited by lk-28406977-d743-40ca-9a5c-fc084f752ac5)

```text
een lichtsignaleringssysteem dat is afgestemd op de voorziene gebruiksomstandigheden; deze laatste eis is niet van toepassing op machines en verwante producten die uitsluitend voor ondergrondse werkzaamheden zijn bestemd en die geen elektriciteit verbruiken;
c)
indien nodig, een aangepaste verbinding tussen de aanhanger en de machine of het verwante product om de signalen te doen werken.
Wanneer bij gebruik van op afstand bestuurde machines of verwante producten onder normale gebruiksomstandigheden personen gevaar lopen op botsingen of beknellingen, moeten deze machines van passende middelen zijn voorzien om hun bewegingen te signaleren of van middelen om personen tegen die risico’s te beschermen. Dit geldt ook voor machines en verwante producten waarvan het gebruik een systematische herhaling van voor- en achteruitbewegingen op één lijn impliceert en wanneer de bestuurder geen rechtstreeks zicht heeft op de zone achter de machine.
Machines en verwante producten moeten zodanig gebouwd zijn dat een ongewilde buitendienststelling van de waarschuwings- en signaleringsinrichtingen onmogelijk is. Als dit met het oog op de veiligheid noodzakelijk is, moeten deze inrichtingen zijn uitgerust met middelen aan de hand waarvan men kan opmaken of alles goed functioneert en die de bediener opmerkzaam maken op elk defect.
Indien de bewegingen van een machine of bijbehorend gereedschap bijzondere gevaren met zich meebrengen, moet op de machine een opschrift zijn aangebracht dat op voldoende afstand leesbaar is voor iemand die de machine nadert en hem of haar in verband met zijn of haar veiligheid verbiedt zich tijdens de werkzaamheden in de nabijheid van de machine te begeven.
3.6.2. Merktekens
1) Machines en verwante producten moeten goed leesbaar en onuitwisbaar de volgende aanduidingen hebben:
a)
het nominale vermogen uitgedrukt in kilowatt (kW);
b)
de massa van de meest gangbare configuratie uitgedrukt in kilogram (kg).
2) Daarnaast moeten machines en verwante producten in voorkomend geval goed leesbaar en onuitwisbaar de volgende aanduidingen hebben:
a)
de voorziene maximale trekkracht op de trekhaak, uitgedrukt in Newton (N);
b)
de voorziene maximale verticale belasting op de trekhaak, uitgedrukt in Newton (N).
3.6.3. Gebruiksaanwijzing
3.6.3.1. Trillingen
In de gebruiksaanwijzing moeten de volgende gegevens worden vermeld betreffende de trillingen, uitgedrukt als versnelling (m/s2), die door de machine of het verwante product worden doorgegeven aan het hand-armstelsel dan wel aan het gehele lichaam:
```

### eu-machinery-regulation-2023-1230 p-f37b26ad2cd5044b3162bb03 (context by lk-28406977-d743-40ca-9a5c-fc084f752ac5)

```text
a)
de totale waarde van de trillingen waaraan het hand-armstelsel wordt blootgesteld als gevolg van continue trillingen;
b)
de gemiddelde waarde van de piekamplitude van de versnelling ten gevolge van herhaalde schoktrillingen waaraan het hand-armstelsel wordt blootgesteld;
c)
de maximale kwadratische gemiddelde waarde van de frequentie van de gewogen versnelling waaraan het gehele lichaam wordt blootgesteld, wanneer deze meer dan 0,5 m/s2 bedraagt. Wanneer deze waarde niet meer dan 0,5 m/s2 bedraagt, moet dit worden vermeld;
d)
de onzekerheid van de metingen.
Deze waarden moeten voor de betrokken machine of het betrokken verwante product daadwerkelijk worden gemeten, dan wel vastgesteld uitgaande van metingen bij een technisch vergelijkbare machine die of een technisch vergelijkbaar verwant product dat representatief is voor de te vervaardigen machine of het te vervaardigen verwante product.
Wanneer de geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties niet kunnen worden toegepast, moeten de trillingen worden gemeten met de voor de betreffende machine of het betreffende verwante product meest geschikte meetnorm.
De bedrijfsomstandigheden van de machine tijdens de metingen en de voor de metingen gebruikte meetnorm moeten worden beschreven.
3.6.3.2. Multifunctioneel gebruik
De gebruiksaanwijzing van een machine die of verwant product dat afhankelijk van de gebruikte uitrusting voor verschillende gebruiksdoeleinden geschikt is, en de gebruiksaanwijzing van verwisselbare uitrustingsstukken moeten de noodzakelijke gegevens bevatten om de eigenlijke machine of het eigenlijke verwante product en de verwisselbare uitrustingsstukken die erop kunnen worden gemonteerd, zonder gevaar te kunnen monteren en gebruiken.
3.6.3.3. Autonome mobiele machines of verwante producten
In de gebruiksaanwijzing van autonome mobiele machines of verwante producten moeten de kenmerken van de voorziene bewegings- en werkgebieden en gevarenzones worden vermeld.
4. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE AAN HIJS- OF HEFVERRICHTINGEN VERBONDEN RISICO’S TE VERHELPEN
Machines of verwante producten waaraan risico’s in verband met hijs- of hefverrichtingen verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
4.1. Algemeen
4.1.1.
Voor de toepassing van punt 4.1. wordt verstaan onder:
```

### eu-machinery-regulation-2023-1230 p-24c709e37d5afc75239b913d (context by lk-2b8a32b9-e9c4-467c-99b7-bb2c7d451ef4)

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

### eu-machinery-regulation-2023-1230 p-edb65e5d714e93ece1711b83 (cited by lk-2b8a32b9-e9c4-467c-99b7-bb2c7d451ef4)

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

### eu-machinery-regulation-2023-1230 p-e9733704d0f33a86c6bef379 (context by lk-2b8a32b9-e9c4-467c-99b7-bb2c7d451ef4)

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

