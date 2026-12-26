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
  "seconds": 13.2,
  "detail": "run by the remote factory executor at bd9c6cbda859ee4ecb764148af068e4b39305cd0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.5,
  "detail": "run by the remote factory executor at bd9c6cbda859ee4ecb764148af068e4b39305cd0"
 }
]
```

## lk-7a950706-09c4-48b3-a0a2-f273964dbb38

- inputSha256: `181010ca3639430d1ef3573b7372790e3465a2d25b610b39848a9a46e3fb5f0a`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-66e9b21b2aecce1ee3e7ffb4 (context), eu-machinery-regulation-2023-1230/p-f35c1dd7ba5047ff85262872 (cited), eu-machinery-regulation-2023-1230/p-3d5eb110efd7488dd3ad4f43 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7a950706-09c4-48b3-a0a2-f273964dbb38","kind":"obligation","title":"Regulation: person-lifting load control regardless of load and overturning moment","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f35c1dd7ba5047ff85262872","quote":"De eisen van punt 4.2.2 zijn van toepassing ongeacht de waarden van de maximale werklast en het maximale kantelmoment, tenzij de fabrikant kan aantonen dat er geen risico voor overbelasting of kantelen bestaat."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Apply point 4.2.2 regardless of maximum working load and maximum overturning moment unless the manufacturer demonstrates absence of overload or overturning risk.","evidenceIds":["e1"]},"conditions":[{"text":"Person-lifting machinery powered by a source other than human effort, as indicated by surrounding heading.","evidenceIds":["e1"]}],"exceptions":[{"text":"Manufacturer demonstrates absence of overload or overturning risk.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-7c2d7a93-3fee-4ef4-8e1e-5a67ac15e063

- inputSha256: `be4b3933a78dc7b4ff4f163873c50d39b17effff8c486c4b6bd30772db3ca6d3`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-470c156abe3e23768e77bd1b (context), eu-machinery-regulation-2023-1230/p-4023a7a952d2b92b682aefce (cited), eu-machinery-regulation-2023-1230/p-974808e79cb20f74b05ec169 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7c2d7a93-3fee-4ef4-8e1e-5a67ac15e063","kind":"obligation","title":"Regulation: declaration copy to authorities","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-4023a7a952d2b92b682aefce","quote":"Een kopie van de EU-conformiteitsverklaring moet aan de bevoegde autoriteiten worden verstrekt indien zij daarom verzoeken."}],"actor":{"text":"Manufacturer applying internal production control.","evidenceIds":["e1"]},"action":{"text":"Provide a copy of the EU declaration of conformity to competent authorities on request.","evidenceIds":["e1"]},"conditions":[{"text":"Request from competent authorities.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-7cdad8cf-3244-4b79-a617-b3a23de7cddd

- inputSha256: `8db23fe04c53643b1757af68fc9da317a07e64786cb7e87b6eb0b335a3a13774`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-3e3e9852e8b16d78265f85ec (context), eu-machinery-regulation-2023-1230/p-d4f513a48512a6b07adf031c (cited), eu-machinery-regulation-2023-1230/p-43e020f01514d9e143ea46b9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7cdad8cf-3244-4b79-a617-b3a23de7cddd","kind":"obligation","title":"Regulation: lifting chain rope and webbing identification","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-d4f513a48512a6b07adf031c","quote":"Iedere ketting-, kabel- of bandlengte die geen deel uitmaakt van een samenstel moet een merkteken of, wanneer dat niet mogelijk is, een etiket of een niet verwijderbare ring dragen met de gegevens van de fabrikant, alsmede de identificatie van het desbetreffende certificaat."}],"actor":{"text":"Manufacturer of lifting chain, rope or webbing lengths not forming part of an assembly.","evidenceIds":["e1"]},"action":{"text":"Mark each length, or if marking is impossible use a label or non-removable ring, identifying the manufacturer and certificate.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-7d3bcb0f-e0e6-40d8-8595-f9e675395f6c

- inputSha256: `81e8893a5b43f2442a5a9e76470c95b1656d0e0c9275f30524849bda1cfd037c`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-2a4158c9e4b2e399c7e1c241 (context), eu-machinery-regulation-2023-1230/p-5dea659b491805e54a9bd5e6 (cited), eu-machinery-regulation-2023-1230/p-8b9974c3e97a8e10fb3e2470 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7d3bcb0f-e0e6-40d8-8595-f9e675395f6c","kind":"obligation","title":"Regulation: portable machinery vibration information","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-5dea659b491805e54a9bd5e6","quote":"De gebruiksaanwijzing moet de volgende informatie bevatten over de trillingen, uitgedrukt als versnelling (m/s2), die worden overgebracht door draagbare machines of verwante producten die met de hand worden vastgehouden of met de hand worden geleid:"}],"actor":{"text":"Manufacturer of portable hand-held or hand-guided machinery or related products.","evidenceIds":["e1"]},"action":{"text":"Include prescribed vibration information expressed as acceleration in the instructions; the subsequent list must be separately reviewed.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-7df71b86-3d91-4bcf-91bb-fb0e628bab4d

- inputSha256: `141f97d55099a8db8b9e2436c29f2e6233a6bc1f0436c8b03b587b480cf21e71`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-e9733704d0f33a86c6bef379 (context), eu-machinery-regulation-2023-1230/p-884d0621335bbbbec8db80b3 (cited), eu-machinery-regulation-2023-1230/p-3e83bd70844cf17bdb683702 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7df71b86-3d91-4bcf-91bb-fb0e628bab4d","kind":"obligation","title":"Regulation: module C CE marking","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-884d0621335bbbbec8db80b3","quote":"De fabrikant moet de CE-markering aanbrengen op elke machine die of elk verwant product dat conform is met het type als beschreven in het certificaat van EU-typeonderzoek en voldoet aan de toepasselijke eisen van deze verordening."}],"actor":{"text":"Manufacturer using conformity to type based on internal production control","evidenceIds":["e1"]},"action":{"text":"Affix CE marking to each machine or related product conforming to approved type and applicable regulation requirements.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-81a53eae-b5be-46a5-8917-2aa4b80e4f37

- inputSha256: `495a5fd1ec98da6b5cb5b34bceb656f10a81db3527a59973c602339379035545`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-c6eb612e62971498c4bd4cbf (context), eu-machinery-regulation-2023-1230/p-7f2386768b3b0e08a11cdd0e (cited), eu-machinery-regulation-2023-1230/p-df437e3373b26629916c80a3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-81a53eae-b5be-46a5-8917-2aa4b80e4f37","kind":"exception","title":"Crisis machinery: CE marking exception","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-7f2386768b3b0e08a11cdd0e","quote":"In afwijking van de artikelen 4, 23 en 24 worden machines of verwante producten waarvoor overeenkomstig lid 1 van dit artikel een vergunning is verleend, niet voorzien van de CE-markering en is artikel 4 daarop niet van toepassing."}],"actor":{"text":"Machinery or related products granted authorisation under the crisis derogation.","evidenceIds":["e1"]},"action":{"text":"Do not affix CE marking under this specific authorisation; this is not a general CE exemption.","evidenceIds":["e1"]},"conditions":[{"text":"Authorisation granted under paragraph 1 of the relevant crisis provision.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Regulation (EU) 2023/1230 generally applies from 20 January 2027; exceptions, including crisis amendments and their effective dates, require separate verification. Do not equate manufacturer requirements with ordinary site employer duties."]}
```

## lk-84e75fd1-e0f9-4dfb-8361-dd8c8663c719

- inputSha256: `03811f40729d3c5391a7bb57f5b38ec24d04edea60bcc9e0827f42d23c58e0df`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-d4f513a48512a6b07adf031c (context), eu-machinery-regulation-2023-1230/p-43e020f01514d9e143ea46b9 (cited), eu-machinery-regulation-2023-1230/p-b764e56f1e9ffee04e66bd25 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-84e75fd1-e0f9-4dfb-8361-dd8c8663c719","kind":"obligation","title":"Regulation: maximum working load marking","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-43e020f01514d9e143ea46b9","quote":"De maximale werklast moet goed zichtbaar op hijs- of hefmachines of verwante producten worden aangegeven. Deze markering moet leesbaar, onuitwisbaar en ongecodeerd zijn."}],"actor":{"text":"Manufacturer of lifting machinery or related products.","evidenceIds":["e1"]},"action":{"text":"Mark maximum working load visibly, legibly, indelibly and without coding.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-85667c39-263f-4c3a-8b76-95a536bf82e6

- inputSha256: `8cf5504beb24f28c92ec3931efcdfdabb61c23187ba4ccc0975f0fb5acf02437`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-946f9927cb84d95cde968eca (context), eu-machinery-regulation-2023-1230/p-35b3a89282b7c75593232f15 (cited), eu-machinery-regulation-2023-1230/p-fc0343e1d78d56eeb3976817 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-85667c39-263f-4c3a-8b76-95a536bf82e6","kind":"obligation","title":"Regulation: safe dissipation of stored energy","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-35b3a89282b7c75593232f15","quote":"Nadat de energietoevoer is onderbroken, moet de in de stroomkringen van de machine of het verwante product resterende of opgeslagen energie kunnen worden afgevoerd zonder dat daarbij risico voor personen ontstaat."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-35b3a89282b7c75593232f15","quote":"In afwijking van het voorschrift dat in bovenstaande alinea’s is neergelegd, mogen bepaalde stroomkringen aangesloten blijven op hun energiebron, bijvoorbeeld om bepaalde onderdelen op hun plaats te houden, bepaalde informatie te behouden of inwendige gedeelten te verlichten. In dit geval moeten speciale maatregelen worden getroffen om de veiligheid van de bediener te waarborgen."}],"actor":{"text":"Manufacturer of machinery or related products.","evidenceIds":["e1"]},"action":{"text":"Enable residual or stored energy in machinery circuits to be dissipated safely after energy isolation.","evidenceIds":["e1"]},"exceptions":[{"text":"Certain circuits may remain connected to their energy source, for example to hold parts in place, retain information or light interior parts; special measures must then ensure the operator's safety.","evidenceIds":["e2"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-8b2666aa-aa5e-46a2-bc97-7e773d00c22f

- inputSha256: `0cc0dc0002c17d8b3d5bd797e1fa87fbed20520a0283a7c6d2adefca5b87c8c7`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-edb65e5d714e93ece1711b83 (context), eu-machinery-regulation-2023-1230/p-e9733704d0f33a86c6bef379 (cited), eu-machinery-regulation-2023-1230/p-884d0621335bbbbec8db80b3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b2666aa-aa5e-46a2-bc97-7e773d00c22f","kind":"deadline","title":"Regulation: EU type-examination certificate retention","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-e9733704d0f33a86c6bef379","quote":"De fabrikant houdt tot ten minste tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product een kopie van het certificaat van EU-typeonderzoek, de bijlagen en aanvullingen, samen met de technische documentatie, ter beschikking van de nationale autoriteiten."}],"actor":{"text":"Manufacturer holding EU type-examination certificate","evidenceIds":["e1"]},"action":{"text":"Keep certificate copy, annexes, supplements and technical documentation available to national authorities for at least ten years after placing on market or putting into service.","evidenceIds":["e1"]},"timing":[{"text":"At least ten years after market placement or putting into service.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-8b975dae-4df5-4b9b-a177-90881f0a23f4

- inputSha256: `b077effaf83abea629a80f665f7759301668ba85bc7b970cfc3a02a58c5538a7`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-472c57b10992a9fb2c851595 (context), eu-machinery-regulation-2023-1230/p-39e0b7597e182e4ff0923847 (cited), eu-machinery-regulation-2023-1230/p-9e139bcc71681255357b6a11 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b975dae-4df5-4b9b-a177-90881f0a23f4","kind":"obligation","title":"Ergonomic design of machinery","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-39e0b7597e182e4ff0923847","quote":"Onder de beoogde gebruiksomstandigheden moeten de hinder, vermoeidheid en fysieke en psychische belasting waarmee de bediener wordt geconfronteerd, worden weggenomen of tot een minimum worden beperkt, met inachtneming van ten minste de volgende ergonomische beginselen:"}],"actor":{"text":"Manufacturer of machinery or related product","evidenceIds":["e1"]},"action":{"text":"Eliminate or minimise operator discomfort, fatigue and physical and psychological strain under intended use, applying the specified ergonomic principles.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-regulation-2023-1230 p-66e9b21b2aecce1ee3e7ffb4 (context by lk-7a950706-09c4-48b3-a0a2-f273964dbb38)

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

### eu-machinery-regulation-2023-1230 p-f35c1dd7ba5047ff85262872 (cited by lk-7a950706-09c4-48b3-a0a2-f273964dbb38)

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

### eu-machinery-regulation-2023-1230 p-3d5eb110efd7488dd3ad4f43 (context by lk-7a950706-09c4-48b3-a0a2-f273964dbb38)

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

### eu-machinery-regulation-2023-1230 p-470c156abe3e23768e77bd1b (context by lk-7c2d7a93-3fee-4ef4-8e1e-5a67ac15e063)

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

### eu-machinery-regulation-2023-1230 p-4023a7a952d2b92b682aefce (cited by lk-7c2d7a93-3fee-4ef4-8e1e-5a67ac15e063)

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

### eu-machinery-regulation-2023-1230 p-974808e79cb20f74b05ec169 (context by lk-7c2d7a93-3fee-4ef4-8e1e-5a67ac15e063)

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

### eu-machinery-regulation-2023-1230 p-3e3e9852e8b16d78265f85ec (context by lk-7cdad8cf-3244-4b79-a617-b3a23de7cddd)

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

### eu-machinery-regulation-2023-1230 p-d4f513a48512a6b07adf031c (cited by lk-7cdad8cf-3244-4b79-a617-b3a23de7cddd, lk-84e75fd1-e0f9-4dfb-8361-dd8c8663c719)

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

### eu-machinery-regulation-2023-1230 p-43e020f01514d9e143ea46b9 (cited by lk-7cdad8cf-3244-4b79-a617-b3a23de7cddd, lk-84e75fd1-e0f9-4dfb-8361-dd8c8663c719)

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

### eu-machinery-regulation-2023-1230 p-2a4158c9e4b2e399c7e1c241 (context by lk-7d3bcb0f-e0e6-40d8-8595-f9e675395f6c)

```text
zodanig zijn ontworpen en gebouwd dat uitstekende delen, randen en uitsparingen voor montage tot een minimum zijn beperkt;
iii)
gemakkelijk gereinigd en gedesinfecteerd kunnen worden, indien nodig na verwijdering van gemakkelijk te demonteren onderdelen; inwendige oppervlakken moeten gebogen zijn en een straal hebben die groot genoeg is om grondige reiniging mogelijk te maken;
c)
uit levensmiddelen, cosmetica of farmaceutische producten en uit reinigings-, ontsmettings- en spoelmiddelen afkomstige vloeistoffen, gassen en aerosolen moeten volledig uit de machines of verwante producten kunnen worden afgevoerd (indien mogelijk door middel van een “reinigingsstand”);
d)
de machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat infiltratie van stoffen, binnendringing door levende wezens, met name door insecten, en ophoping van organisch materiaal in delen die niet gereinigd kunnen worden, wordt voorkomen;
e)
de machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat hulpmiddelen, met inbegrip van de gebruikte smeermiddelen, die een gevaar vormen voor de gezondheid, niet met levensmiddelen of voor menselijke consumptie bestemd water, cosmetica of farmaceutische producten in aanraking kunnen komen; waar nodig moeten de machines en verwante producten zodanig zijn ontworpen en gebouwd dat kan worden nagegaan of voortdurend aan deze eis wordt voldaan.
2.1.2. Gebruiksaanwijzing
In de gebruiksaanwijzing voor machines en verwante producten voor de verwerking van levensmiddelen en machines en verwante producten voor de verwerking van cosmetica en farmaceutische producten moeten de aanbevolen producten en methoden worden vermeld voor het reinigen, desinfecteren en afspoelen ervan; niet alleen van de delen die gemakkelijk te bereiken zijn, maar ook van de delen die onbereikbaar zijn of beter niet kunnen worden bereikt.
2.2. Draagbare machines en verwante producten die met de hand worden vastgehouden of met de hand worden geleid
2.2.1. Algemeen
Draagbare machines en verwante producten die met de hand worden vastgehouden of met de hand worden geleid:
a)
moeten afhankelijk van het type machine of verwant product een steunvlak hebben dat groot genoeg is en genoeg zodanig aangebrachte handvatten en steunen van gepast formaat hebben dat de stabiliteit van de machine of het verwante product in de beoogde bedrijfsomstandigheden verzekerd is;
b)
moeten, tenzij dit technisch onmogelijk is of indien er sprake is van een onafhankelijk bedieningsorgaan en de handvatten niet volkomen veilig kunnen worden losgelaten, voorzien zijn van handmatige bedieningsorganen voor het in werking stellen en stopzetten van de machine of het verwante product, die zodanig zijn aangebracht dat zij door de bediener bediend kunnen worden zonder dat de handvatten hoeven te worden losgelaten;
c)
mogen geen risico met zich meebrengen op het onopzettelijk in werking stellen of in werking blijven van de machine of het verwante product nadat de handvatten door de bediener zijn losgelaten; indien deze eis technisch onhaalbaar is, moeten gelijkwaardige voorzieningen worden getroffen;
```

### eu-machinery-regulation-2023-1230 p-5dea659b491805e54a9bd5e6 (cited by lk-7d3bcb0f-e0e6-40d8-8595-f9e675395f6c)

```text
d)
moeten, waar nodig, zicht bieden op de gevarenzone en de werking van de apparatuur en het materiaal dat daarmee wordt bewerkt;
e)
moeten beschikken over een voorziening of een aangesloten uitlaatsysteem met een extractieaansluiting of een gelijkwaardig systeem voor het afvangen of beperken van emissies van gevaarlijke stoffen; deze eis is niet van toepassing indien daardoor een nieuw gevaar tot stand komt noch indien de voornaamste functie van de machine of het verwante product het aanbrengen van gevaarlijke stoffen is, en is evenmin van toepassing op emissies uit inwendige verbrandingsmotoren;
f)
moeten zodanig worden ontworpen en gebouwd dat de handvatten van de draagbare machine of het verwante draagbare product het in werking stellen en stopzetten van de machine of het verwante product eenvoudig maken.
2.2.1.1. Gebruiksaanwijzing
De gebruiksaanwijzing moet de volgende informatie bevatten over de trillingen, uitgedrukt als versnelling (m/s2), die worden overgebracht door draagbare machines of verwante producten die met de hand worden vastgehouden of met de hand worden geleid:
a)
de totale waarde van de trillingen waaraan het hand-armstelsel wordt blootgesteld als gevolg van continue trillingen;
b)
de gemiddelde waarde van de piekamplitude van de versnelling ten gevolge van herhaalde schoktrillingen waaraan het hand-armstelsel wordt blootgesteld;
c)
de onzekerheid van beide metingen.
De in de eerste alinea genoemde waarden moeten voor de betreffende machine of het betreffende verwante product daadwerkelijk worden gemeten, dan wel worden vastgesteld op basis van metingen die zijn verricht bij een technisch vergelijkbare machine die of een technisch vergelijkbaar verwant product dat naar de stand van de techniek is vervaardigd.
Wanneer de geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties niet kunnen worden toegepast, moeten de trillingen worden gemeten met de voor de betreffende machine of het betreffende verwante product meest geschikte meetcode.
De bedrijfsomstandigheden van de machine tijdens de metingen en de voor de metingen gebruikte methoden, of de referentie van de toegepaste geharmoniseerde norm moeten worden gespecificeerd.
2.2.2. Draagbare bevestigings- en andere slagwerktuigen of verwante producten
2.2.2.1. Algemeen
Draagbare bevestigings- en andere slagwerktuigen of verwante producten moeten zodanig zijn ontworpen en gebouwd dat:
```

### eu-machinery-regulation-2023-1230 p-8b9974c3e97a8e10fb3e2470 (context by lk-7d3bcb0f-e0e6-40d8-8595-f9e675395f6c)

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

### eu-machinery-regulation-2023-1230 p-e9733704d0f33a86c6bef379 (cited by lk-7df71b86-3d91-4bcf-91bb-fb0e628bab4d, lk-8b2666aa-aa5e-46a2-bc97-7e773d00c22f)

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

### eu-machinery-regulation-2023-1230 p-884d0621335bbbbec8db80b3 (cited by lk-7df71b86-3d91-4bcf-91bb-fb0e628bab4d, lk-8b2666aa-aa5e-46a2-bc97-7e773d00c22f)

```text
De gemachtigde van de fabrikant kan de in punt 3 bedoelde aanvraag indienen en de in de punten 7.2, 7.4 en 9 vermelde verplichtingen vervullen, op voorwaarde dat deze in het mandaat worden gespecificeerd.
BIJLAGE VIII
CONFORMITEIT MET HET TYPE OP BASIS VAN INTERNE PRODUCTIECONTROLE
(Module C)
1.
Met “conformiteit met het type op basis van interne productiecontrole” wordt het gedeelte van een conformiteitsbeoordelingsprocedure bedoeld waarin de fabrikant de verplichtingen van de punten 2 en 3 nakomt en op geheel eigen verantwoording garandeert en verklaart dat de betrokken machine of het verwante product conform is met het type als beschreven in het certificaat van EU-typeonderzoek en voldoet aan de toepasselijke eisen van deze verordening.
2.
Fabricage
De fabrikant moet alle nodige maatregelen nemen om ervoor te zorgen dat het fabricage- en controleproces waarborgt dat de vervaardigde machine of het verwante product conform is met het type als beschreven in het certificaat van EU-typeonderzoek en met de toepasselijke eisen van deze verordening.
3.
CE-markering en EU-conformiteitsverklaring
3.1. De fabrikant moet de CE-markering aanbrengen op elke machine die of elk verwant product dat conform is met het type als beschreven in het certificaat van EU-typeonderzoek en voldoet aan de toepasselijke eisen van deze verordening.
3.2. De fabrikant moet voor een model van machine of verwant product een EU-conformiteitsverklaring opstellen en deze verklaring tot tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product ter beschikking van de nationale autoriteiten houden. In de EU-conformiteitsverklaring moet worden aangegeven op welke machine of welk verwant product de verklaring betrekking heeft.
Een kopie van de EU-conformiteitsverklaring moet aan de bevoegde autoriteiten worden verstrekt indien zij daarom verzoeken.
4.
Gemachtigde
De in punt 3 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde van de fabrikant, op voorwaarde dat deze in het mandaat gespecificeerd zijn.
BIJLAGE IX
CONFORMITEIT OP BASIS VAN VOLLEDIGE KWALITEITSBORGING
(Module H)
```

### eu-machinery-regulation-2023-1230 p-3e83bd70844cf17bdb683702 (context by lk-7df71b86-3d91-4bcf-91bb-fb0e628bab4d)

```text
1.
Met “conformiteit op basis van volledige kwaliteitsborging” wordt de conformiteitsbeoordelingsprocedure bedoeld waarbij de fabrikant de verplichtingen in de punten 2 en 5 nakomt en op geheel eigen verantwoording garandeert en verklaart dat de betrokken machine of het verwante product aan de toepasselijke eisen van deze verordening voldoet.
2.
Fabricage
De fabrikant moet op het ontwerp, het vervaardigen, de eindproductcontrole en de test van de betrokken machine of het verwante product een goedgekeurd kwaliteitssysteem als bedoeld in punt 3 toepassen, waarop overeenkomstig punt 4 toezicht wordt uitgeoefend.
3.
Kwaliteitssysteem
3.1. De fabrikant moet voor de betrokken machine of het verwante product bij een aangemelde instantie van zijn of haar keuze een aanvraag tot beoordeling van zijn of haar kwaliteitssysteem indienen.
De aanvraag moet het volgende omvatten:
a)
naam en adres van de fabrikant en, indien de aanvraag door de gemachtigde van de fabrikant wordt ingediend, naam en adres van de gemachtigde;
b)
de technische documentatie als omschreven in bijlage IV, deel A, punten a) tot en met g), i) tot en met k), m) en o), voor één model van elke categorie te vervaardigen machines of verwante producten.
c)
de documentatie over het kwaliteitssysteem; en
d)
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend.
3.2. Het kwaliteitssysteem moet waarborgen dat de machines of verwante producten in overeenstemming zijn met de toepasselijke eisen van deze verordening.
Alle door de fabrikant vastgestelde gegevens, eisen en bepalingen moeten systematisch en geordend worden gebundeld in een document met schriftelijk vastgelegde beleidsmaatregelen, procedures en instructies. Aan de hand van deze documentatie van het kwaliteitssysteem moeten de kwaliteitsprogramma’s, -plannen, -handboeken en -dossiers eenduidig kunnen worden geïnterpreteerd.
De documentatie moet met name een behoorlijke beschrijving bevatten van:
```

### eu-machinery-regulation-2023-1230 p-c6eb612e62971498c4bd4cbf (context by lk-81a53eae-b5be-46a5-8917-2aa4b80e4f37)

```text
Artikel 25 quater
Afwijking van de conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen
1.
In afwijking van artikel 25 kan een lidstaat op grond van een naar behoren gemotiveerd verzoek van een marktdeelnemer toestemming verlenen voor het in de handel brengen of het in bedrijf stellen op het grondgebied van die lidstaat van specifieke machines of verwante producten die zijn opgenomen in de in artikel 25 bis, lid 1, bedoelde uitvoeringshandeling en waarvoor de in artikel 25 bedoelde conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen, niet zijn uitgevoerd, maar waarvoor is aangetoond dat aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III is voldaan in overeenstemming met de in die vergunning bedoelde procedures.
2.
De lidstaat stelt de Commissie en de andere lidstaten onmiddellijk in kennis van een eventuele vergunning die is afgegeven overeenkomstig lid 1 van dit artikel. Mits de eisen in de vergunning garanderen dat wordt voldaan aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III, stelt de Commissie onverwijld een uitvoeringshandeling vast waarbij de geldigheid van de door een lidstaat overeenkomstig lid 1 van dit artikel verleende vergunning gedurende een beperkte periode tot het grondgebied van de hele Unie wordt uitgebreid, en bepaalt zij de voorwaarden waaronder de specifieke machine of verwante producten in de handel mogen worden gebracht of in bedrijf mogen worden gesteld. Bij het opstellen van de ontwerpuitvoeringshandeling kan de Commissie nationale markttoezichtautoriteiten verzoeken relevante informatie of opmerkingen te verstrekken over de technische beoordeling die als basis heeft gediend voor de in lid 1 van dit artikel bedoelde vergunning. Die uitvoeringshandeling wordt vastgesteld volgens de in artikel 48, lid 3, bedoelde onderzoeksprocedure.
Op de machines of verwante producten waarop de in de eerste alinea bedoelde uitbreiding van de geldigheid van toepassing is, wordt vermeld dat zij als “crisisrelevante goederen” in de handel worden gebracht of in bedrijf worden gesteld. In de in de eerste alinea bedoelde uitvoeringshandeling worden de inhoud en de presentatie van die informatie gespecificeerd. Die informatie en eventuele etikettering zijn duidelijk, verstaanbaar en begrijpelijk en worden, indien relevant, verwoord in een door de betrokken lidstaat bepaalde taal die de consumenten en andere eindgebruikers gemakkelijk kunnen begrijpen.
3.
Om naar behoren gemotiveerde dwingende redenen van urgentie die verband houden met de noodzaak om de gezondheid en veiligheid van personen te beschermen, stelt de Commissie volgens de in artikel 48, lid 4, bedoelde procedure onmiddellijk toepasselijke uitvoeringshandelingen vast.
4.
Zolang een in lid 2 of lid 3 bedoelde uitvoeringshandeling niet is vastgesteld, is de door een bevoegde nationale autoriteit in één lidstaat verleende vergunning alleen geldig op het grondgebied van die lidstaat en op het grondgebied van alle andere lidstaten waarvan de bevoegde nationale autoriteiten de geldigheid van die vergunning hebben erkend vóór de vaststelling van een dergelijke uitvoeringshandeling. De lidstaten stellen de Commissie en de andere lidstaten in kennis van elk besluit waarbij de geldigheid van die vergunning wordt erkend.
5.
Fabrikanten van machines of van verwante producten waarop de in lid 1 bedoelde vergunningsprocedure van toepassing is, verklaren op eigen verantwoordelijkheid dat de machines of verwante producten in kwestie voldoen aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III en zijn verantwoordelijk voor de naleving van alle door de bevoegde nationale autoriteit aangegeven conformiteitsbeoordelingsprocedures.
6.
In elke op grond van lid 1 afgegeven vergunning worden de voorwaarden en eisen vermeld waaronder de machines of verwante producten in de handel mogen worden gebracht of in bedrijf mogen worden gesteld. Dergelijke vergunningen bevatten ten minste het volgende:
a)
een beschrijving van de procedures waarmee met succes is aangetoond dat aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III bij deze verordening is voldaan;
b)
eventuele specifieke eisen met betrekking tot de traceerbaarheid van de machine en het verwante product in kwestie;
c)
```

### eu-machinery-regulation-2023-1230 p-7f2386768b3b0e08a11cdd0e (cited by lk-81a53eae-b5be-46a5-8917-2aa4b80e4f37)

```text
een einddatum van de geldigheid van de vergunning, die niet later mag vallen dan de laatste dag van de periode waarvoor de noodfase voor de interne markt is geactiveerd overeenkomstig artikel 18 van Verordening (EU) 2024/2747;
d)
eventuele specifieke eisen met betrekking tot de noodzaak om een permanente conformiteitsbeoordeling van de machines en de verwante producten in kwestie te waarborgen;
e)
maatregelen die moeten worden genomen na het verstrijken of deactiveren van de noodfase voor de interne markt met betrekking tot de machines of verwante producten in kwestie die in de handel zijn gebracht of in bedrijf zijn gesteld.
7.
In afwijking van de artikelen 4, 23 en 24 worden machines of verwante producten waarvoor overeenkomstig lid 1 van dit artikel een vergunning is verleend, niet voorzien van de CE-markering en is artikel 4 daarop niet van toepassing.
8.
De markttoezichtautoriteiten van een lidstaat waar een vergunning op grond van de leden 1, 2 en 4 van dit artikel geldig is, hebben het recht om op nationaal niveau met betrekking tot dergelijke machines en verwante producten alle corrigerende en beperkende maatregelen te nemen waarin uit hoofde van Verordening (EU) 2019/1020 en deze verordening is voorzien. Zij stellen de Commissie en de markttoezichtautoriteiten van alle andere lidstaten onmiddellijk van die maatregelen in kennis.
9.
Het gebruik van de in de leden 1 tot en met 4 van dit artikel beschreven vergunningsprocedure laat de toepassing van de relevante conformiteitsbeoordelingsprocedures van artikel 25 op het grondgebied van de betrokken lidstaat onverlet.
```

### eu-machinery-regulation-2023-1230 p-df437e3373b26629916c80a3 (context by lk-81a53eae-b5be-46a5-8917-2aa4b80e4f37)

```text
Artikel 25 quinquies
Vermoeden van conformiteit op grond van normen en gemeenschappelijke specificaties
1.
Wanneer machines of verwante producten als crisisrelevante goederen zijn aangemerkt, is de Commissie in de volgende gevallen bevoegd om uitvoeringshandelingen vast te stellen waarin passende normen worden opgenomen of gemeenschappelijke specificaties worden bepaald voor dergelijke machines of verwante producten teneinde de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III bij deze verordening te bestrijken:
a)
wanneer er geen referentie van geharmoniseerde normen overeenkomstig Verordening (EU) nr. 1025/2012 is bekendgemaakt in het Publicatieblad van de Europese Unie voor de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III bij deze verordening, en een dergelijke referentie naar verwachting niet binnen een redelijke termijn zal worden bekendgemaakt, of
b)
wanneer ernstige verstoringen van de werking van de interne markt, die hebben geleid tot de activering van de noodfase voor de interne markt overeenkomstig artikel 18 van Verordening (EU) 2024/2747, de fabrikanten aanzienlijk beperken in hun mogelijkheden om gebruik te maken van de geharmoniseerde normen die de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III bij deze verordening bestrijken en waarvan de referenties reeds zijn bekendgemaakt in het Publicatieblad van de Europese Unie overeenkomstig Verordening (EU) nr. 1025/2012.
2.
In de in lid 1 bedoelde uitvoeringshandelingen wordt de meest geschikte alternatieve technische oplossing vastgelegd voor het vestigen van een vermoeden van conformiteit overeenkomstig lid 5. Daartoe kunnen referenties van Europese normen of referenties van relevante toepasselijke nationale of internationale normen in die uitvoeringshandelingen worden bekendgemaakt of, indien er geen Europese norm of relevante toepasselijke nationale of internationale norm bestaat, kunnen in die uitvoeringshandelingen gemeenschappelijke specificaties worden vastgesteld.
3.
De in lid 1 van dit artikel bedoelde uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 48, lid 3, bedoelde onderzoeksprocedure en zijn van toepassing tot de laatste dag van de periode waarin de noodfase voor de interne markt geactiveerd is, tenzij die uitvoeringshandelingen worden gewijzigd of ingetrokken overeenkomstig lid 7 van dit artikel.
4.
Alvorens de in lid 1 van dit artikel bedoelde ontwerpuitvoeringshandeling op te stellen, stelt de Commissie het in artikel 22 van Verordening (EU) nr. 1025/2012 bedoelde comité ervan in kennis dat zij van oordeel is dat aan de voorwaarden van lid 1 van dit artikel is voldaan. Bij het opstellen van die ontwerpuitvoeringshandeling neemt de Commissie de standpunten van relevante instanties of deskundigengroepen die zijn opgezet uit hoofde van deze verordening in aanmerking en raadpleegt zij alle belanghebbenden naar behoren.
5.
Onverminderd artikel 20 worden machines en verwante producten die in overeenstemming zijn met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties of delen daarvan, geacht in overeenstemming te zijn met de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III die door die normen, gemeenschappelijke specificaties of delen daarvan worden bestreken. Vanaf de dag na het verstrijken of deactiveren van de noodfase voor de interne markt kunnen fabrikanten niet langer uitgaan van het vermoeden van conformiteit waarin de normen of de gemeenschappelijke specificaties als bedoeld in de in lid 1 van dit artikel bedoelde uitvoeringshandelingen voorzien.
6.
In afwijking van artikel 25 bis, lid 3, eerste alinea, worden de in de handel gebrachte of in bedrijf gestelde machines en verwante producten die in overeenstemming zijn met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties geacht in overeenstemming te zijn met de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III na het verstrijken of intrekken van een op grond van lid 3 van dit artikel vastgestelde uitvoeringshandeling en na het verstrijken of deactiveren van de noodfase voor de interne markt, tenzij er voldoende redenen zijn om aan te nemen dat de onder die normen of gemeenschappelijke specificaties vallende machines en verwante producten een risico vormen voor de gezondheid of veiligheid van personen.
7.
Wanneer een lidstaat van oordeel is dat een in lid 1 bedoelde norm of gemeenschappelijke specificatie niet volledig voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III, stelt hij de Commissie daarvan in kennis door middel van een gedetailleerde toelichting. De Commissie beoordeelt die gedetailleerde toelichting en kan zo nodig de uitvoeringshandeling waarin de desbetreffende norm is opgenomen of waarbij de desbetreffende gemeenschappelijke specificatie is vastgesteld, wijzigen of intrekken.
```

### eu-machinery-regulation-2023-1230 p-b764e56f1e9ffee04e66bd25 (context by lk-84e75fd1-e0f9-4dfb-8361-dd8c8663c719)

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

### eu-machinery-regulation-2023-1230 p-946f9927cb84d95cde968eca (context by lk-85667c39-263f-4c3a-8b76-95a536bf82e6)

```text
Wanneer het werkproces niet in een volledig afgesloten ruimte plaatsvindt tijdens de normale werking van de machines en verwante producten, moeten de opvang-, afvang-, filtratie- of scheidings- en afzuigvoorzieningen zich op de plaats bevinden waar zij een zo groot mogelijk effect sorteren.
1.5.14. Risico om in een machine opgesloten te raken
Machines en verwante producten moeten zijn ontworpen, gebouwd of uitgerust met een voorziening die voorkomt dat personen erin opgesloten kunnen raken of moeten, indien dit niet kan worden voorkomen, zijn voorzien van een middel waarmee om hulp kan worden gevraagd.
1.5.15. Risico op uitglijden, struikelen of vallen
Delen van machines en verwante producten waaromtrent personen zich geregeld verplaatsen of waar zij geregeld staan, moeten zodanig zijn ontworpen en gebouwd dat personen niet kunnen uitglijden op, struikelen over of vallen op of van deze delen.
Deze delen moeten in voorkomend geval zijn voorzien van vaste handgrepen die gebruikers in staat stellen hun stabiliteit te behouden.
1.5.16. Blikseminslag
Machines en verwante producten die, wanneer zij gebruikt worden, tegen blikseminslag moeten worden beschermd, moeten voorzien zijn van een systeem om de opgevangen elektrische lading naar de aarde te geleiden.
1.6. Onderhoud
1.6.1. Onderhoud van machines en verwante producten
De afstel- en onderhoudspunten moeten zich buiten de gevarenzones bevinden. Machines en verwante producten moeten kunnen worden afgesteld, onderhouden, gerepareerd en gereinigd en moeten een onderhoudsbeurt kunnen krijgen wanneer zij tot stilstand zijn gekomen.
Indien om technische redenen niet aan een of meer van de bovenstaande voorwaarden kan worden voldaan, moeten maatregelen worden genomen om ervoor te zorgen dat deze verrichtingen veilig kunnen worden uitgevoerd (zie punt 1.2.5).
Op geautomatiseerde machines en, waar nodig, op andere machines of verwante producten moet diagnostische foutopsporingsapparatuur kunnen worden aangesloten.
Onderdelen van geautomatiseerde machines of verwante producten die regelmatig moeten worden vervangen, moeten gemakkelijk en veilig kunnen worden verwijderd en vervangen. Deze onderdelen moeten zodanig bereikbaar zijn dat de desbetreffende taken met de benodigde technische middelen en volgens een gespecificeerde werkwijze kunnen worden uitgevoerd.
1.6.2. Toegang tot bedienersposten en plaatsen waar onderhoudsbeurten worden verricht
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat alle plaatsen waar tijdens de werking, de afstelling, het onderhoud en de reiniging ervan handelingen moeten worden verricht, veilig kunnen worden bereikt.
In het geval van machines en verwante producten die betreden moeten worden om te worden bediend, afgesteld, onderhouden of gereinigd, moet de toegang groot genoeg en geschikt zijn voor het gebruik van reddingsmiddelen met het oog op de verlening van noodhulp aan personen.
1.6.3. Onderbreking van de energietoevoer
Machines en verwante producten moeten voorzien zijn van inrichtingen waarmee de energietoevoer uit alle energiebronnen kan worden onderbroken. Deze inrichtingen moeten duidelijk te herkennen zijn. Zij moeten kunnen worden vergrendeld indien het opnieuw aansluiten van de machines of verwante producten personen in gevaar zou kunnen brengen. Deze inrichtingen moeten ook kunnen worden vergrendeld indien de bediener niet vanaf alle bereikbare plaatsen kan nagaan of de energietoevoer nog altijd onderbroken is.
Bij machines en verwante producten die met behulp van een stekker van elektriciteit kunnen worden voorzien, volstaat het de stekker te verwijderen, mits de bediener vanaf alle bereikbare plaatsen kan nagaan of de stekker nog altijd verwijderd is.
```

### eu-machinery-regulation-2023-1230 p-35b3a89282b7c75593232f15 (cited by lk-85667c39-263f-4c3a-8b76-95a536bf82e6)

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

### eu-machinery-regulation-2023-1230 p-fc0343e1d78d56eeb3976817 (context by lk-85667c39-263f-4c3a-8b76-95a536bf82e6)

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

### eu-machinery-regulation-2023-1230 p-edb65e5d714e93ece1711b83 (context by lk-8b2666aa-aa5e-46a2-bc97-7e773d00c22f)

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

### eu-machinery-regulation-2023-1230 p-472c57b10992a9fb2c851595 (context by lk-8b975dae-4df5-4b9b-a177-90881f0a23f4)

```text
1.1.5. Ontwerp van een machine of een verwant product om het hanteren ervan gemakkelijker te maken
Een machine of een verwant product of elk van de componenten daarvan moet:
a)
veilig kunnen worden gehanteerd en vervoerd;
b)
verpakt of ontworpen zijn om veilig en zonder beschadigingen te kunnen worden opgeslagen.
Bij vervoer van de machine of het verwante product of onderdelen daarvan mogen zich geen plotselinge verplaatsingen kunnen voordoen en mag er geen gevaar ontstaan door gebrek aan stabiliteit, indien de machine of het verwante product of onderdelen daarvan volgens de gebruiksaanwijzing worden gehanteerd.
Wanneer het gewicht, de omvang of de vorm van een machine of een verwant product of de verschillende componenten ervan handmatige verplaatsing onmogelijk maakt, moet ervoor worden gezorgd dat de machine of het verwante product of elk samenstellend deel:
a)
voorzien is van bevestigingspunten voor een hefinrichting, of
b)
zodanig is ontworpen dat dergelijke bevestigingspunten kunnen worden aangebracht, of
c)
een vorm heeft die gemakkelijke bevestiging van standaard hijs- en hefgereedschap mogelijk maakt.
Wanneer een machine of een verwant product of een van de samenstellende delen daarvan met de hand wordt verplaatst, moet deze/dit:
a)
gemakkelijk verplaatsbaar zijn, of
b)
uitgerust zijn om veilig te kunnen worden opgepakt en verplaatst.
Bijzondere voorzieningen moeten worden getroffen voor het hanteren van gereedschappen en/of onderdelen van machines of verwante producten die gevaarlijk zouden kunnen zijn, zelfs als deze een gering gewicht hebben.
```

### eu-machinery-regulation-2023-1230 p-39e0b7597e182e4ff0923847 (cited by lk-8b975dae-4df5-4b9b-a177-90881f0a23f4)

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

### eu-machinery-regulation-2023-1230 p-9e139bcc71681255357b6a11 (context by lk-8b975dae-4df5-4b9b-a177-90881f0a23f4)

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

