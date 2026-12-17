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
  "seconds": 13.3,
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

## lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd

- inputSha256: `27d8cfe3dfdb6345be06b066df6fc182123ed0663eb41fa8ccdaf817c19dddee`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-1647c3661d5181b098282cca (context), eu-machinery-regulation-2023-1230/p-a690196d8972b0405c74ec13 (cited), eu-machinery-regulation-2023-1230/p-20dcd5e1902bd61cb845a859 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd","kind":"obligation","title":"Autonomous mobile machinery remote supervision function","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a690196d8972b0405c74ec13","quote":"In voorkomend geval moeten autonome mobiele machines of verwante producten over een voor de autonome modus specifieke toezichtfunctie beschikken. Met deze functie moet de toezichthouder op afstand informatie van de machine kunnen ontvangen. De toezichtfunctie staat alleen handelingen toe om de machine op afstand te stoppen en in werking te stellen of om de machine of het verwante product naar een veilige positie te verplaatsen of in een veilige toestand te krijgen om andere risico’s te voorkomen. De functie moet zodanig zijn ontworpen en ontwikkeld dat deze handelingen alleen mogelijk zijn wanneer de toezichthouder direct of indirect het bewegings- en werkgebied van de machine kan zien en de beveiligingsinrichtingen in werking zijn."}],"actor":{"text":"Manufacturer of autonomous mobile machinery or related product","evidenceIds":["e1"]},"action":{"text":"Where applicable provide autonomous-mode supervision allowing remote information and only specified safe remote actions, conditional on supervisor visibility of work and movement area and active protective devices.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-a5bcc056-c1d5-4835-90e9-a148bd6a2654

- inputSha256: `7de1b70c04489ed5f3d6695020d5be88cd6d798663f6ced4634bcfa112ef3eeb`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-34d7ca322e8b09ca38fe3c7e (context), eu-machinery-regulation-2023-1230/p-f9fb62bed67be6117885fb2c (cited), eu-machinery-regulation-2023-1230/p-f0dc3b14c6d2a25cd24c4bb3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a5bcc056-c1d5-4835-90e9-a148bd6a2654","kind":"obligation","title":"Mobile machinery overhead power line contact risk","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f9fb62bed67be6117885fb2c","quote":"Wanneer het risico van contact met een onder stroom staande bovengrondse elektriciteitsleiding voor de personen die de machines bedienen niet volledig kan worden vermeden, moeten de mobiele machines of verwante producten zodanig zijn ontworpen, gebouwd en uitgerust dat gevaren in verband met elektriciteit worden voorkomen."}],"actor":{"text":"Manufacturer of mobile machinery or related products","evidenceIds":["e1"]},"action":{"text":"Design, build and equip machinery to prevent electrical hazards where operator contact risk with live overhead power lines cannot be entirely avoided.","evidenceIds":["e1"]},"conditions":[{"text":"Risk of contact with live overhead electrical lines for machinery operators cannot be completely avoided.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-a779ab06-0cd1-4f4a-9c54-ea5fe0f8b489

- inputSha256: `7123d5780334a4256a57066bc49fac8681f1ae545634120d43be1fb35309ab2a`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-eb2dacab1225dd1cdf18d9f5 (context), eu-machinery-regulation-2023-1230/p-2bee6b0adce3fb4132cc4c12 (cited), eu-machinery-regulation-2023-1230/p-34d7ca322e8b09ca38fe3c7e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a779ab06-0cd1-4f4a-9c54-ea5fe0f8b489","kind":"obligation","title":"Regulation: rollover protective structure","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-2bee6b0adce3fb4132cc4c12","quote":"Wanneer bij een machine met eigen aandrijving, met daarop een bestuurder, bediener(s) of andere persoon of personen, gevaar voor omvallen of kantelen bestaat, moet de machine van een passende beschermingsstructuur zijn voorzien, tenzij daardoor een groter risico ontstaat."}],"actor":{"text":"Manufacturer of self-propelled machinery carrying persons.","evidenceIds":["e1"]},"action":{"text":"Provide suitable protective structure if overturning or tipping risk exists, unless it creates greater risk.","evidenceIds":["e1"]},"conditions":[{"text":"Self-propelled machine carrying a driver, operator or other person; overturning or tipping risk.","evidenceIds":["e1"]}],"exceptions":[{"text":"Where a protective structure would create a greater risk.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role and applicable version; empty exceptions does not establish that none exist.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-bf665c45-8a26-4313-8a39-b80db41fa93b

- inputSha256: `a822fd53b172ead11c10c51aa10acaa6842d9e3480e6f5f0f0b26a3ec88b9f10`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-a690196d8972b0405c74ec13 (context), eu-machinery-regulation-2023-1230/p-20dcd5e1902bd61cb845a859 (cited), eu-machinery-regulation-2023-1230/p-eb2dacab1225dd1cdf18d9f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf665c45-8a26-4313-8a39-b80db41fa93b","kind":"obligation","title":"Autonomous mobile machinery independent safety functions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-20dcd5e1902bd61cb845a859","quote":"Voor autonome mobiele machines en verwante producten moet het besturingssysteem zodanig ontworpen zijn dat het de veiligheidsfuncties zelf uitvoert, zoals in dit punt beschreven, zelfs wanneer via een toezichtfunctie op afstand de opdracht voor de handelingen wordt gegeven."}],"actor":{"text":"Manufacturer designing autonomous mobile machinery controls","evidenceIds":["e1"]},"action":{"text":"Ensure control system performs safety functions itself even when actions are commanded via remote supervision.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-cd36123d-c554-4d6e-aa38-514565af995a

- inputSha256: `edcac36d9f35c36ffff0aa823b56e093c48c182963de25948ac0405ca714b658`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-e0997c81a3bb7aaf14b72f41 (context), eu-machinery-regulation-2023-1230/p-1647c3661d5181b098282cca (cited), eu-machinery-regulation-2023-1230/p-a690196d8972b0405c74ec13 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cd36123d-c554-4d6e-aa38-514565af995a","kind":"obligation","title":"Machinery Regulation: safe visibility from driving position","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-1647c3661d5181b098282cca","quote":"Het zicht vanaf de bestuurdersplaats moet zodanig zijn dat de bestuurder de machine of het verwante product met de gereedschappen daarvan in de redelijkerwijs voorzienbare werkomstandigheden veilig kan laten werken zonder dat de bediener of andere personen aan gevaar worden blootgesteld."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-1647c3661d5181b098282cca","quote":"Indien nodig moeten risico’s wegens ontoereikend direct zicht met behulp van passende middelen worden weggenomen."}],"actor":{"text":"Manufacturer of mobile machinery or related products with a driving position.","evidenceIds":["e1","e2"]},"action":{"text":"Provide sufficient visibility for safe operation in reasonably foreseeable conditions; eliminate risks from insufficient direct visibility by suitable means where needed.","evidenceIds":["e1","e2"]},"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Regulation (EU) 2023/1230 generally applies from 20 January 2027; exceptions, including crisis amendments and their effective dates, require separate verification. Do not equate manufacturer requirements with ordinary site employer duties."]}
```

## lk-d64187a3-71a3-4436-9895-8431b75c5b7b

- inputSha256: `b24249b5c316019208cad33adcf6ca978c981371ce83b82b1abf05182ad5374a`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-20dcd5e1902bd61cb845a859 (context), eu-machinery-regulation-2023-1230/p-eb2dacab1225dd1cdf18d9f5 (cited), eu-machinery-regulation-2023-1230/p-2bee6b0adce3fb4132cc4c12 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d64187a3-71a3-4436-9895-8431b75c5b7b","kind":"obligation","title":"Regulation: self-propelled machinery braking redundancy","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb2dacab1225dd1cdf18d9f5","quote":"De bestuurder moet snelheidsvermindering en het tot stilstand brengen van een machine met eigen aandrijving door middel van een hoofdremmechanisme kunnen bewerkstelligen. Voor zover dat in verband met de veiligheid nodig is, moet het, indien het hoofdremmechanisme defect raakt of als er niet de benodigde energie is om dit mechanisme in werking te stellen, mogelijk zijn de machine met behulp van een noodinrichting met een volledig onafhankelijk gemakkelijk bereikbaar bedieningsorgaan af te remmen en te stoppen."}],"actor":{"text":"Manufacturer of self-propelled machinery","evidenceIds":["e1"]},"action":{"text":"Enable speed reduction and stopping via main brake; where safety requires, provide an independent readily accessible emergency control enabling braking and stopping if main brake fails or lacks energy.","evidenceIds":["e1"]},"conditions":[{"text":"Independent emergency braking control required where necessary for safety, when main brake fails or lacks the energy required to operate.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-e1ab3585-4795-4ffc-9a82-2d424f2a88f1

- inputSha256: `f8196efa3903772da9d7fbc13962669377f49e10fcdbce79f4daaab8276d4440`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-20dcd5e1902bd61cb845a859 (context), eu-machinery-regulation-2023-1230/p-eb2dacab1225dd1cdf18d9f5 (cited), eu-machinery-regulation-2023-1230/p-2bee6b0adce3fb4132cc4c12 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e1ab3585-4795-4ffc-9a82-2d424f2a88f1","kind":"obligation","title":"Mobile machinery parking brake","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb2dacab1225dd1cdf18d9f5","quote":"Voor zover nodig in verband met de veiligheid, moet de stilstand van de machine met behulp van een parkeerrem worden voorzien. Deze inrichting mag gecombineerd worden met een van de in de tweede alinea bedoelde inrichtingen indien zij louter mechanisch werkt."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Provide a parking brake where required for safety; it may be combined with a device referred to in the preceding provision if it operates purely mechanically.","evidenceIds":["e1"]},"conditions":[{"text":"Where necessary for safety.","evidenceIds":["e1"]}],"exceptions":[{"text":"Combination with preceding specified devices permitted if purely mechanical.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645

- inputSha256: `3de33707d0e78aeb730c9fb0c773ccac277dcd5834cac594f9b111c69479c345`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-071c4f0f1431045f864da891 (context), eu-machinery-regulation-2023-1230/p-e0997c81a3bb7aaf14b72f41 (cited), eu-machinery-regulation-2023-1230/p-1647c3661d5181b098282cca (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645","kind":"obligation","title":"Machinery Regulation: additional mobility requirements","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-e0997c81a3bb7aaf14b72f41","quote":"Machines en verwante producten waaraan risico’s in verband met de mobiliteit verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen"}],"actor":{"text":"Manufacturer of machinery or related products presenting mobility risks.","evidenceIds":["e1"]},"action":{"text":"Meet the additional essential health and safety requirements in Annex III chapter 3.","evidenceIds":["e1"]},"conditions":[{"text":"Risks connected to mobility.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Regulation (EU) 2023/1230 generally applies from 20 January 2027; exceptions, including crisis amendments and their effective dates, require separate verification. Do not equate manufacturer requirements with ordinary site employer duties."]}
```

## lk-f070391d-0a0c-41d9-b2d1-45b09f49a81a

- inputSha256: `7b9073a5e66ac3dd51824dba576cc9d5f4281686bae7622c463820db98b2c9e9`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-34d7ca322e8b09ca38fe3c7e (context), eu-machinery-regulation-2023-1230/p-f9fb62bed67be6117885fb2c (cited), eu-machinery-regulation-2023-1230/p-f0dc3b14c6d2a25cd24c4bb3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f070391d-0a0c-41d9-b2d1-45b09f49a81a","kind":"obligation","title":"Automatic charging safety of mobile machinery batteries","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f9fb62bed67be6117885fb2c","quote":"De accu’s van mobiele machines of verwante producten, met inbegrip van autonome mobiele machines of verwante producten, die automatisch opladen, moeten zodanig zijn ontworpen dat gevaren als bedoeld in de punten 1.3.8.2 en 1.5.1, met inbegrip van risico’s van contact of aanrijding van de machine of het verwante product met een persoon of een andere machine of ander verwant product wanneer de machine autonoom naar het laadstation beweegt, worden voorkomen."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Design automatic charging batteries to prevent specified mechanical and electrical hazards, including contact or collision while moving autonomously to charging station.","evidenceIds":["e1"]},"conditions":[{"text":"Automatic charging of mobile machinery batteries.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-f8c2715a-cb0b-4326-95e3-7efa7088a57e

- inputSha256: `c5b3b3d1e2e7e425bcb74e63b62ba1aa56b70a1ba6c7ce07a0e46944813c3703`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-f0dc3b14c6d2a25cd24c4bb3 (context), eu-machinery-regulation-2023-1230/p-f37b26ad2cd5044b3162bb03 (cited), eu-machinery-regulation-2023-1230/p-bca7cd1444230586cce761ad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f8c2715a-cb0b-4326-95e3-7efa7088a57e","kind":"obligation","title":"Regulation: autonomous mobile machinery instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f37b26ad2cd5044b3162bb03","quote":"In de gebruiksaanwijzing van autonome mobiele machines of verwante producten moeten de kenmerken van de voorziene bewegings- en werkgebieden en gevarenzones worden vermeld."}],"actor":{"text":"Manufacturer of autonomous mobile machinery or related products.","evidenceIds":["e1"]},"action":{"text":"Specify the characteristics of intended movement and working areas and danger zones in the instructions.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role and applicable version; empty exceptions does not establish that none exist.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-regulation-2023-1230 p-1647c3661d5181b098282cca (cited by lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd, lk-cd36123d-c554-4d6e-aa38-514565af995a, lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

```text
“machines of verwante producten waaraan risico’s verbonden zijn in verband met de mobiliteit ervan”:
i)
machines of verwante producten waarvan de werking hetzij een mobiliteit bij het werk hetzij een continue of halfcontinue verplaatsing langs een reeks vaste werklocaties vereist; of
ii)
machines of verwante producten die zonder verplaatsing werken, maar die voorzien kunnen zijn van middelen om ze gemakkelijker te verplaatsen van de ene plaats naar de andere;
b)
“bestuurder”: een bediener die belast is met het verplaatsen van een machine of verwant product, die hetzij door de machine wordt meegevoerd, hetzij de machine te voet begeleidt, hetzij de machine op afstand bedient;
c)
“autonome mobiele machine”: een mobiele machine met een autonome modus waarin alle essentiële veiligheidsfuncties van de mobiele machine in het bewegings- en werkgebied ervan zijn gewaarborgd zonder permanente interactie van een bediener;
d)
“toezichthouder”: een persoon die verantwoordelijk is voor het toezicht op autonome mobiele machines;
e)
“toezichtfunctie”: niet-permanente bewaking op afstand van autonome mobiele machines door middel van een inrichting waarmee informatie of waarschuwingen kunnen worden ontvangen en beperkte opdrachten aan deze machines kunnen worden gegeven.
3.2. Werkplekken
3.2.1. Bestuurdersplaats
Het zicht vanaf de bestuurdersplaats moet zodanig zijn dat de bestuurder de machine of het verwante product met de gereedschappen daarvan in de redelijkerwijs voorzienbare werkomstandigheden veilig kan laten werken zonder dat de bediener of andere personen aan gevaar worden blootgesteld. Indien nodig moeten risico’s wegens ontoereikend direct zicht met behulp van passende middelen worden weggenomen.
De machine of het verwante product waarop de bestuurder wordt meegevoerd, moet zo zijn ontworpen en gebouwd dat er vanaf de bestuurdersplaats geen risico bestaat dat de bestuurder onopzettelijk met de wielen of rupsbanden in aanraking komt.
Indien de afmetingen dit toelaten en dit de risico’s niet vergroot, moet de bestuurdersplaats van een met de machine meegevoerde bestuurder zodanig zijn ontworpen en gebouwd dat zij met een cabine kan worden uitgerust. De cabine moet een ruimte bevatten waar de gebruiksaanwijzing voor de bestuurder kan worden opgeborgen.
3.2.2. Zitplaatsen
Als het risico bestaat dat door de machine meegevoerde bedieners of andere personen bij kanteling of omslaan bekneld kunnen raken tussen de delen van de machine en de omgeving, met name in geval van machines die zijn uitgerust met een beschermende structuur als bedoeld in punt 3.4.3 of punt 3.4.4:
```

### eu-machinery-regulation-2023-1230 p-a690196d8972b0405c74ec13 (cited by lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd, lk-bf665c45-8a26-4313-8a39-b80db41fa93b, lk-cd36123d-c554-4d6e-aa38-514565af995a)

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

### eu-machinery-regulation-2023-1230 p-20dcd5e1902bd61cb845a859 (cited by lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd, lk-bf665c45-8a26-4313-8a39-b80db41fa93b, lk-d64187a3-71a3-4436-9895-8431b75c5b7b, lk-e1ab3585-4795-4ffc-9a82-2d424f2a88f1)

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

### eu-machinery-regulation-2023-1230 p-34d7ca322e8b09ca38fe3c7e (context by lk-a5bcc056-c1d5-4835-90e9-a148bd6a2654, lk-a779ab06-0cd1-4f4a-9c54-ea5fe0f8b489, lk-f070391d-0a0c-41d9-b2d1-45b09f49a81a)

```text
Deze structuur moet zodanig zijn dat zij de meegevoerde personen bij het vallen van voorwerpen of materialen een doeltreffend vervormingsbeperkend volume garandeert.
Om te verifiëren of de structuur aan de eis van de tweede alinea voldoet, moet de fabrikant voor elk type structuur passende tests verrichten of laten verrichten.
3.4.5. Toegangsmiddelen
Handgrepen en voetsteunen moeten zodanig zijn ontworpen, gebouwd en geplaatst dat de bedieners deze instinctief gebruiken en niet de bedieningsorganen gebruiken als hulpmiddel om toegang te verkrijgen.
3.4.6. Trekhaken en -inrichtingen
Elke machine die als trekker wordt gebruikt of zelf moet worden voortgetrokken, moet zijn uitgerust met een trekhaakvoorziening of koppeling die zodanig is ontworpen, gebouwd en aangebracht dat het koppelen en loskoppelen gemakkelijk en veilig geschiedt en het ongewild losraken tijdens gebruik wordt voorkomen.
Voor zover dit met het oog op de trekstangbelasting vereist is, moeten deze machines zijn uitgerust met een ondersteuning waarvan het draagvlak op de belasting en het terrein is afgestemd.
3.4.7. Krachtoverbrenging tussen een machine (of trekker) met eigen aandrijving en de aangedreven machine
Verwijderbare mechanische overbrengingssystemen die de verbinding moeten vormen tussen een machine met eigen aandrijving (of een trekker) en de eerste vaste aslager van de aangedreven machine, moeten zo zijn ontworpen en gebouwd dat ieder tijdens de werking bewegend deel over zijn gehele lengte wordt afgeschermd.
Aan de zijde van de machine met eigen aandrijving (of de trekker) moet de aftakas waaraan het verwijderbare mechanische overbrengingssysteem is gekoppeld, zijn beveiligd hetzij met behulp van een aan deze machine (of de trekker) bevestigde en daarmee verbonden afscherming hetzij door een andere inrichting die een gelijkwaardige bescherming verzekert.
Deze afscherming moet geopend kunnen worden om toegang te krijgen tot het verwijderbare overbrengingssysteem. Wanneer de afscherming is geïnstalleerd, moet er voldoende plaats vrij blijven om te voorkomen dat de afscherming wordt beschadigd door de aandrijfas wanneer de machine (of de trekker) zich voortbeweegt.
Aan de zijde van de aangedreven machine moet de aangedreven as geplaatst zijn in een beveiligingshuis dat aan de voortgetrokken machine is bevestigd.
Bij een cardanoverbrenging mag een koppelbegrenzer of een vrijloop uitsluitend worden toegepast aan de zijde van de koppeling aan de aangedreven machine. In dit geval moet op het verwijderbare mechanische overbrengingssysteem de monteerrichting worden aangegeven.
Elke aangedreven machine waarvan voor de werking een verwijderbaar mechanisch overbrengingssysteem nodig is dat haar verbindt met een machine met eigen aandrijving (of met een trekker), moet van een zodanig koppelsysteem voor het verwijderbare mechanische overbrengingssysteem zijn voorzien dat bij ontkoppeling van de machine het verwijderbare mechanische overbrengingssysteem en zijn afscherming niet beschadigd kunnen worden door contact met de grond of een onderdeel van de machine.
De uitwendige delen van de afscherming moeten zodanig zijn ontworpen, gebouwd en aangebracht dat ze niet met het verwijderbare mechanische overbrengingssysteem kunnen meedraaien. De overbrenging moet in haar geheel zijn afgeschermd tot aan de uiteinden waar de binnenste vorken zich bevinden in het geval van een enkelvoudige cardankoppeling en ten minste tot het midden van de buitenste verbinding(en) in het geval van een zogenaamde groothoekcardankoppeling.
Indien zich toegangen tot de werkplekken in de nabijheid van het verwijderbare mechanische overbrengingssysteem bevinden, moeten deze zo zijn ontworpen en gebouwd dat de afschermingen van deze assen niet als opstap kunnen worden gebruikt, tenzij zij daartoe zijn ontworpen en gebouwd.
3.5. Maatregelen ter beveiliging tegen andere risico’s
3.5.1. Accu’s
De behuizing voor de accu moet zodanig zijn ontworpen en gebouwd dat wordt voorkomen dat in geval van kanteling of omslaan, de bediener met opspattend elektrolyt in aanraking komt en dat wordt voorkomen dat de bedieningsruimten met dampen gevuld raken.
Machines of verwante producten moeten zodanig zijn ontworpen en gebouwd dat de accu’s kunnen worden ontkoppeld door middel van een daarvoor aangebrachte inrichting die gemakkelijk bereikbaar is.
```

### eu-machinery-regulation-2023-1230 p-f9fb62bed67be6117885fb2c (cited by lk-a5bcc056-c1d5-4835-90e9-a148bd6a2654, lk-f070391d-0a0c-41d9-b2d1-45b09f49a81a)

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

### eu-machinery-regulation-2023-1230 p-f0dc3b14c6d2a25cd24c4bb3 (context by lk-a5bcc056-c1d5-4835-90e9-a148bd6a2654, lk-f070391d-0a0c-41d9-b2d1-45b09f49a81a, lk-f8c2715a-cb0b-4326-95e3-7efa7088a57e)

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

### eu-machinery-regulation-2023-1230 p-eb2dacab1225dd1cdf18d9f5 (cited by lk-a779ab06-0cd1-4f4a-9c54-ea5fe0f8b489, lk-bf665c45-8a26-4313-8a39-b80db41fa93b, lk-d64187a3-71a3-4436-9895-8431b75c5b7b, lk-e1ab3585-4795-4ffc-9a82-2d424f2a88f1)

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

### eu-machinery-regulation-2023-1230 p-2bee6b0adce3fb4132cc4c12 (cited by lk-a779ab06-0cd1-4f4a-9c54-ea5fe0f8b489, lk-d64187a3-71a3-4436-9895-8431b75c5b7b, lk-e1ab3585-4795-4ffc-9a82-2d424f2a88f1)

```text
a)
beknelling;
b)
verwonding als gevolg van draaiende gereedschappen.
De verplaatsingssnelheid van de machine moet afgestemd zijn op de snelheid van een bestuurder te voet.
Bij machines waarop een draaiend gereedschap kan worden gemonteerd, mag het in werking stellen van het gereedschap niet mogelijk zijn wanneer de achteruitrijstand is ingeschakeld, behalve indien de verplaatsing van de machine het resultaat is van de beweging van het werktuig. In dit laatste geval moet de snelheid tijdens het achteruitrijden zo laag zijn dat dit geen gevaar voor de bestuurder oplevert.
3.3.5. Defecten in het besturingscircuit
Bij een defect in de voeding van de eventueel aanwezige stuurbekrachtiging moet de machine zolang bestuurbaar blijven als nodig is om haar tot stilstand te kunnen brengen.
Bij autonome mobiele machines mag een defect in de stuurinrichting geen invloed hebben op de veiligheid van de machine.
3.4. Maatregelen ter beveiliging tegen mechanische risico’s
3.4.1. Niet-gecontroleerde bewegingen
Een machine of verwant product moet zodanig zijn ontworpen, gebouwd en, in voorkomend geval, op een mobiele draagconstructie zijn gemonteerd, dat bij verplaatsing onbeheerste schommelingen van het zwaartepunt de stabiliteit niet aantasten en geen overmatige krachten op de constructie uitoefenen.
3.4.2. Bewegende overbrengingsonderdelen
In afwijking van punt 1.3.8.1 is het bij motoren toegestaan dat de beweegbare afschermingen die de toegang tot de bewegende delen in het motorcompartiment afsluiten, niet in elkaar grijpen, op voorwaarde dat ze slechts kunnen worden geopend met behulp van een werktuig of sleutel of met een bedieningsorgaan vanaf de bestuurdersplaats, mits deze laatste zich in een volledig afgesloten en permanent vergrendelde cabine bevindt die verhindert dat niet-bevoegde personen toegang hebben.
3.4.3. Omvallen en kantelen
Wanneer bij een machine met eigen aandrijving, met daarop een bestuurder, bediener(s) of andere persoon of personen, gevaar voor omvallen of kantelen bestaat, moet de machine van een passende beschermingsstructuur zijn voorzien, tenzij daardoor een groter risico ontstaat.
Deze structuur moet zodanig zijn dat zij bij omvallen of kantelen de persoon of personen die zich op de machine bevinden, een doeltreffend vervormingsbeperkend volume garandeert.
Om te verifiëren of de structuur aan de eis van de tweede alinea voldoet, moet de fabrikant voor elk type structuur passende tests verrichten of laten verrichten.
3.4.4. Vallende voorwerpen
Wanneer bij een machine met eigen aandrijving met daarop een bestuurder, bediener(s) of andere persoon of personen, een risico bestaat door vallende voorwerpen of materialen, moet in het ontwerp en de bouw van de machine met dit risico rekening zijn gehouden en moet de machine, indien de afmetingen dit toelaten, van een passende beschermingsstructuur zijn voorzien.
```

### eu-machinery-regulation-2023-1230 p-e0997c81a3bb7aaf14b72f41 (cited by lk-cd36123d-c554-4d6e-aa38-514565af995a, lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

```text
e)
de specificatie van de kalibratie, het dagelijks onderhoud, de voorbereiding voor de winter en andere controles die nodig zijn om de correcte werking van de machine of het verwante product te garanderen;
f)
de typen gewasbeschermingsmiddelen die kunnen leiden tot een incorrecte werking van de machine of het verwante product;
g)
de boodschap dat de bediener te allen tijde op de in punt 2.4.9 bedoelde specifieke plaats de naam moet aanbrengen van het gewasbeschermingsmiddel dat op het betreffende moment in gebruik is;
h)
de aansluiting en het gebruik van speciale apparatuur of toebehoren, en de noodzakelijke voorzorgsmaatregelen die getroffen moeten worden;
i)
de boodschap dat de machine of het verwante product onderworpen kan zijn aan nationale eisen betreffende regelmatige inspectie door bevoegde instanties, zoals is vastgelegd in Richtlijn 2009/128/EG van het Europees Parlement en de Raad ( 5 );
j)
de onderdelen van de machine of het verwante product die geïnspecteerd moeten worden om de correcte werking van de machine of het verwante product te waarborgen;
k)
instructies voor de aansluiting van de nodige meetinstrumenten.
3. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE RISICO’S IN VERBAND MET DE MOBILITEIT VAN MACHINES OF VERWANTE PRODUCTEN TE VERHELPEN
Machines en verwante producten waaraan risico’s in verband met de mobiliteit verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
3.1. Algemeen
3.1.1.
Voor de toepassing van dit punt wordt verstaan onder:
a)
```

### eu-machinery-regulation-2023-1230 p-071c4f0f1431045f864da891 (context by lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

```text
2.4.7.
Inspecties
De nodige meetinstrumenten moeten gemakkelijk op de machines en verwante producten kunnen worden aangesloten om de correcte werking van de machines en verwante producten te controleren.
2.4.8.
Markering van spuitdoppen, zeven en filters
Spuitdoppen, zeven en filters moeten gemarkeerd worden zodat duidelijk is om welk type en om welke maat het gaat.
2.4.9.
Aanduiding van het gebruikte gewasbeschermingsmiddel
In voorkomend geval moeten de machines en verwante producten een specifieke plaats hebben waar de bediener de naam kan aanbrengen van het gewasbeschermingsmiddel dat op het betreffende moment in gebruik is.
2.4.10.
Gebruiksaanwijzing
De gebruiksaanwijzing moet de volgende informatie bevatten:
a)
de voorzorgsmaatregelen die bij het mengen, laden, aanbrengen, legen en reinigen, alsook bij onderhoudsbeurten en vervoer moeten worden genomen om verontreiniging van het milieu te voorkomen;
b)
gedetailleerde gebruiksomstandigheden voor de verschillende beoogde gebruiksomgevingen, met inbegrip van de daarmee gepaard gaande voorbereiding en de vereiste afstelling om ervoor te zorgen dat het gewasbeschermingsmiddel wordt afgezet op de doelgebieden, dat verliezen op andere gebieden tot een minimum worden beperkt en dat drift van pesticiden in het milieu wordt voorkomen, en, in voorkomend geval, om te zorgen voor de gelijkmatige verspreiding en homogene afzetting van het gewasbeschermingsmiddel;
c)
de verschillende typen en maten van spuitdoppen, zeven en filters die met de machine of het verwante product kunnen worden gebruikt;
d)
de frequentie van de controles van en de criteria en methode voor de vervanging van onderdelen die aan slijtage onderhevig zijn, zoals spuitdoppen, zeven en filters, en de correcte werking van de machine of het verwante product kunnen beïnvloeden;
```

### eu-machinery-regulation-2023-1230 p-f37b26ad2cd5044b3162bb03 (cited by lk-f8c2715a-cb0b-4326-95e3-7efa7088a57e)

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

### eu-machinery-regulation-2023-1230 p-bca7cd1444230586cce761ad (context by lk-f8c2715a-cb0b-4326-95e3-7efa7088a57e)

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

