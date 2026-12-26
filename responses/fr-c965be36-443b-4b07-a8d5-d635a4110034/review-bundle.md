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
  "seconds": 16.3,
  "detail": "run by the remote factory executor at fe98a7a59185957c1c91d9f5f4ea840cf70a317a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.5,
  "detail": "run by the remote factory executor at fe98a7a59185957c1c91d9f5f4ea840cf70a317a"
 }
]
```

## lk-125e3268-f612-4694-9b06-826db98c575c

- inputSha256: `218314711a64720afdd85110425c0a5cb0338b47ec2a065237c39b6d874c98bd`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-125e3268-f612-4694-9b06-826db98c575c","kind":"deadline","title":"AI Act Article 111(4): synthetic content systems transition","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"Aanbieders van AI-systemen, met inbegrip van AI-systemen voor algemene doeleinden, die synthetische audio-, beeld-, video- of tekstinhoud genereren en vóór 2 augustus 2026 in de handel zijn gebracht, nemen de nodige stappen om uiterlijk op 2 december 2026 aan artikel 50, lid 2, te voldoen."}],"actor":{"text":"Providers of AI systems generating synthetic audio, image, video or text, including general-purpose AI systems.","evidenceIds":["e1"]},"action":{"text":"Take necessary steps to comply with Article 50(2).","evidenceIds":["e1"]},"conditions":[{"text":"System placed on market before 2 August 2026.","evidenceIds":["e1"]}],"timing":[{"text":"By 2 December 2026 in the archived amended text.","evidenceIds":["e1"]}],"limitations":["Read Article 50(2) scope and exceptions, authentic amendment, and current dates; distinguish provider from deployer.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5

- inputSha256: `765cceb994c50d111a2bc67c04c2740dd2d11cde93e326ec9ca518fee24712ee`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-5c22ea4e81264bdd1b658ec2 (context), eu-ai-act-regulation-2024-1689/p-3f0e0d41ab3f9df350ba1d6f (cited), eu-ai-act-regulation-2024-1689/p-6f6e358da9727b6542d06099 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5","kind":"obligation","title":"AI Act Annex IV point 1: technical documentation system identity","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3f0e0d41ab3f9df350ba1d6f","quote":"het beoogde doel, de naam van de aanbieder en de versie van het systeem, waarbij het verband met eerdere versies duidelijk gemaakt wordt;"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3f0e0d41ab3f9df350ba1d6f","quote":"de versies van de betreffende software of firmware en eventuele eisen met betrekking tot versie-updates;"}],"actor":{"text":"Provider preparing technical documentation under Article 11(1).","evidenceIds":["e1","e2"]},"action":{"text":"Include intended purpose, provider name, system version and relationship to earlier versions, software or firmware versions and applicable update requirements.","evidenceIds":["e1","e2"]},"limitations":["Partial Annex IV documentation requirements; read complete Annex IV and Article 11.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-f2d56386-b0f0-446f-b4f3-d5cfcba9d5a5

- inputSha256: `75dda2eddfcf8689844b8f50cea1840961c675829aea934773dc4b3a47a2a87e`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-b764e56f1e9ffee04e66bd25 (context), eu-machinery-regulation-2023-1230/p-66e9b21b2aecce1ee3e7ffb4 (cited), eu-machinery-regulation-2023-1230/p-f35c1dd7ba5047ff85262872 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f2d56386-b0f0-446f-b4f3-d5cfcba9d5a5","kind":"obligation","title":"Regulation: commissioning instructions for lifting machinery assembled away from manufacturer premises","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-66e9b21b2aecce1ee3e7ffb4","quote":"voor hijs- of hefmachines of verwante producten die niet in de lokalen van de fabrikant gebruiksklaar worden gemonteerd, de nodige instructies voor het nemen van de in punt 4.1.3 bedoelde maatregelen vóór de eerste inbedrijfstelling ervan."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Provide instructions needed for taking the measures in point 4.1.3 before initial commissioning if lifting machinery or related product is not assembled ready for use at the manufacturer's premises.","evidenceIds":["e1"]},"conditions":[{"text":"Not assembled ready for use at manufacturer premises.","evidenceIds":["e1"]}],"timing":[{"text":"Before first putting into service; consult point 4.1.3.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-f8a5daea-330a-4301-839b-06503ff3697c

- inputSha256: `ad2ba53f8ff994e34de63e7ecf31444d47ec40571cf112c4c0fba0416a32ce9a`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (cited), eu-machinery-regulation-2023-1230/p-e0d0a91bb6a3937aacdbac87 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f8a5daea-330a-4301-839b-06503ff3697c","kind":"obligation","title":"Partly completed machinery assembly instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"Fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de montagehandleiding in bijlage XI."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"De montagehandleiding mag door de fabrikant worden verstrekt in digitaal formaat."}],"actor":{"text":"Manufacturer of partly completed machinery","evidenceIds":["e1","e2"]},"action":{"text":"Supply Annex XI assembly instructions; digital format is permitted subject to the further provisions.","evidenceIds":["e1","e2"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-f8c2715a-cb0b-4326-95e3-7efa7088a57e

- inputSha256: `c5b3b3d1e2e7e425bcb74e63b62ba1aa56b70a1ba6c7ce07a0e46944813c3703`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-f0dc3b14c6d2a25cd24c4bb3 (context), eu-machinery-regulation-2023-1230/p-f37b26ad2cd5044b3162bb03 (cited), eu-machinery-regulation-2023-1230/p-bca7cd1444230586cce761ad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f8c2715a-cb0b-4326-95e3-7efa7088a57e","kind":"obligation","title":"Regulation: autonomous mobile machinery instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f37b26ad2cd5044b3162bb03","quote":"In de gebruiksaanwijzing van autonome mobiele machines of verwante producten moeten de kenmerken van de voorziene bewegings- en werkgebieden en gevarenzones worden vermeld."}],"actor":{"text":"Manufacturer of autonomous mobile machinery or related products.","evidenceIds":["e1"]},"action":{"text":"Specify the characteristics of intended movement and working areas and danger zones in the instructions.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role and applicable version; empty exceptions does not establish that none exist.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-f8cece80-0644-4298-a4c4-aab4f0335df1

- inputSha256: `f113d897c7e996abc0f4df95968519175685ce4cf708815c8f9333363ad73674`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-c95e66708ef7f6d4b682fb15 (context), eu-machinery-regulation-2023-1230/p-92a77505c3bca1aef3ad2568 (cited), eu-machinery-regulation-2023-1230/p-946f9927cb84d95cde968eca (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f8cece80-0644-4298-a4c4-aab4f0335df1","kind":"obligation","title":"External radiation interference protection","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-92a77505c3bca1aef3ad2568","quote":"Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat uitwendige straling de werking ervan niet kan verstoren."}],"actor":{"text":"Manufacturer of machinery or related product","evidenceIds":["e1"]},"action":{"text":"Design and build to prevent external radiation from interfering with operation.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-f8da3c43-b30d-4714-a14c-11c5745bf023

- inputSha256: `bffacc0664128603ac95fa5cc790c8a1723f0736667a88de3b26f1cc975c0d64`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-099f6435f87df3156bc8e3cc (context), eu-machinery-regulation-2023-1230/p-acca3c8ff7457f5ab7b6d0d9 (cited), eu-machinery-regulation-2023-1230/p-2eda5b90f3aaaa0ead5a7358 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f8da3c43-b30d-4714-a14c-11c5745bf023","kind":"obligation","title":"Technical documentation: incorporated product declarations","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-acca3c8ff7457f5ab7b6d0d9","quote":"in voorkomend geval, de EU-inbouwverklaring betreffende niet voltooide machines als vastgesteld in bijlage V, deel B, en de montagehandleiding als beschreven in bijlage XI;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-acca3c8ff7457f5ab7b6d0d9","quote":"in voorkomend geval, kopieën van de EU-conformiteitsverklaringen van de machines of verwante producten, alsmede van alle producten die vallen onder andere harmonisatiewetgeving van de Unie en die in de machine of het verwante product zijn verwerkt;"}],"actor":{"text":"Manufacturer preparing technical documentation","evidenceIds":["e1","e2"]},"action":{"text":"Include where applicable the EU declaration of incorporation and assembly instructions for partly completed machinery and copies of EU declarations of conformity for incorporated machinery, related products and other products covered by Union harmonisation legislation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where applicable to incorporated products or partly completed machinery.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-f91b8a81-87e2-43bb-91dd-b19b1ad8a9b5

- inputSha256: `3d8c094981368f2c98fe60390d723da5eb7696720af6076d9f9be6140bd25653`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-5dea659b491805e54a9bd5e6 (context), eu-machinery-regulation-2023-1230/p-8b9974c3e97a8e10fb3e2470 (cited), eu-machinery-regulation-2023-1230/p-5e908a5bf994d29495c320cb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f91b8a81-87e2-43bb-91dd-b19b1ad8a9b5","kind":"obligation","title":"Portable impact tool splinter guard provision","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8b9974c3e97a8e10fb3e2470","quote":"Indien nodig, moet het werktuig kunnen worden voorzien van (een) door de fabrikant van de machine of het verwante product te verstrekken splinterscherm(en)."}],"actor":{"text":"Manufacturer of portable fixing or other impact tool","evidenceIds":["e1"]},"action":{"text":"Where necessary enable fitting splinter guards supplied by the manufacturer.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-fb68d1a3-4f4c-4c41-9129-342f74bc6ab1

- inputSha256: `4a19b8f216b7f7b12783e7c517515e7fa0e2cfd7f47dcb800be944df0f87df3c`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-cd26c88d3198e2525e3940de (context), eu-machinery-regulation-2023-1230/p-a4925c4bee0b782875a8f1d3 (cited), eu-machinery-regulation-2023-1230/p-c3df66fcf0df5610ae4acf6b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fb68d1a3-4f4c-4c41-9129-342f74bc6ab1","kind":"definition","title":"Safety component including software","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4925c4bee0b782875a8f1d3","quote":"“veiligheidscomponent”: fysieke of digitale component, met inbegrip van software, van een product dat binnen het toepassingsgebied van deze verordening valt, die ontworpen of bedoeld is om een veiligheidsfunctie te vervullen en die afzonderlijk in de handel wordt gebracht, waarvan het niet of verkeerd functioneren de veiligheid van personen in gevaar brengt, maar die niet nodig is voor de werking van dat product, of die door gewone componenten kan worden vervangen om dat product te doen werken;"}],"actor":{"text":"Operator classifying a component","evidenceIds":["e1"]},"action":{"text":"Apply the safety component definition to physical or digital components including software designed or intended for a safety function, separately marketed, whose failure endangers persons, and not necessary for operation or replaceable by ordinary components.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-ff857ea0-834f-4d4a-9c7d-d8a2c6e939d4

- inputSha256: `75698691498167a6e986d0a0cb9567b5fab073f55980ec6a302364b7ac99b23b`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-c94b12455d63895e3c5dcb9d (context), eu-machinery-regulation-2023-1230/p-dc53fb9d1039870063b36657 (cited), eu-machinery-regulation-2023-1230/p-568d707fac43f00eb3ea2fca (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ff857ea0-834f-4d4a-9c7d-d8a2c6e939d4","kind":"obligation","title":"Regulation: safety inspection intervals in instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-dc53fb9d1039870063b36657","quote":"In de gebruiksaanwijzing moeten de aard en frequentie worden vermeld van het onderhoud en de inspecties die om veiligheidsredenen vereist zijn. In voorkomend geval moet worden aangegeven welke onderdelen aan slijtage onderhevig zijn en welke criteria gehanteerd worden voor vervanging."}],"actor":{"text":"Manufacturer of machinery or related product","evidenceIds":["e1"]},"action":{"text":"Specify nature and frequency of safety-related maintenance and inspection in instructions and where appropriate identify wearing parts and replacement criteria.","evidenceIds":["e1"]},"conditions":[{"text":"Maintenance and inspections are required for safety reasons; wearing parts and replacement criteria are identified where appropriate.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-ai-act-regulation-2024-1689 p-832a64cb73d3a07d36f3c601 (context by lk-125e3268-f612-4694-9b06-826db98c575c)

```text
Artikel 110
Wijziging van Richtlijn (EU) 2020/1828
In bijlage I bij Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad ( 3 ) wordt het volgende punt toegevoegd:
„68)
Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
```

### eu-ai-act-regulation-2024-1689 p-7e5599173ccdfa0a72c39cdf (cited by lk-125e3268-f612-4694-9b06-826db98c575c)

```text
Artikel 111
Reeds in de handel gebrachte of in gebruik gestelde AI-systemen
1.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, lid 3, punt a), worden AI-systemen die componenten zijn van de bij de in bijlage X vermelde rechtshandelingen opgezette grootschalige IT-systemen die vóór 2 augustus 2027 in de handel zijn gebracht of in gebruik zijn gesteld, uiterlijk op 31 december 2030 in overeenstemming met deze verordening gebracht.
De in deze verordening vastgelegde eisen worden in aanmerking genomen bij de evaluatie van elk volgens de in bijlage X vermelde rechtshandelingen opgezet grootschalig IT-systeem die moet worden uitgevoerd zoals bepaald in die rechtshandelingen en wanneer die rechtshandelingen worden vervangen of gewijzigd.
▼M1
2.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, derde alinea, punt a), is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan. In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen.
▼B
3.
Aanbieders van AI-modellen voor algemene doeleinden die vóór 2 augustus 2025 in de handel zijn gebracht, ondernemen de nodige stappen om uiterlijk op 2 augustus 2027 aan de verplichtingen van deze verordening te voldoen.
▼M1
4.
Aanbieders van AI-systemen, met inbegrip van AI-systemen voor algemene doeleinden, die synthetische audio-, beeld-, video- of tekstinhoud genereren en vóór 2 augustus 2026 in de handel zijn gebracht, nemen de nodige stappen om uiterlijk op 2 december 2026 aan artikel 50, lid 2, te voldoen.
▼B
```

### eu-ai-act-regulation-2024-1689 p-d74437c90f0ce84590a81d82 (context by lk-125e3268-f612-4694-9b06-826db98c575c)

```text
Artikel 112
Evaluatie en toetsing
1.
De Commissie beoordeelt vanaf de inwerkingtreding van deze verordening en tot het einde van de in artikel 97 vermelde periode van de bevoegdheidsdelegatie eenmaal per jaar of de lijst van bijlage III en de lijst van de verboden AI-praktijken in artikel 5 moeten worden gewijzigd. De Commissie deelt de bevindingen van die beoordeling mee aan het Europees Parlement en de Raad.
2.
Uiterlijk op 2 augustus 2028 en vervolgens om de vier jaar verricht de Commissie een evaluatie en brengt zij verslag uit bij het Europees Parlement en de Raad over het volgende:
a)
de noodzaak om bestaande gebiedsrubrieken uit te breiden of nieuwe gebiedsrubrieken toe te voegen aan bijlage III;
b)
wijzigingen van de lijst van AI-systemen die aanvullende transparantiemaatregelen vereisen krachtens artikel 50;
c)
wijzigingen ter verbetering van de doeltreffendheid van het toezicht- en governancesysteem.
3.
Uiterlijk op 2 augustus 2029 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Het verslag bevat een beoordeling van de structuur van de handhaving en de eventuele noodzaak van een Agentschap van de Unie om vastgestelde tekortkomingen op te lossen. Op basis van de bevindingen gaat dat verslag indien passend vergezeld van een voorstel tot wijziging van deze verordening. De verslagen worden openbaar gemaakt.
4.
In de in lid 2 bedoelde verslagen wordt specifieke aandacht besteed aan het volgende:
a)
de status van de financiële, technische en personele middelen van de nationale bevoegde autoriteiten teneinde de hun krachtens deze verordening toegewezen taken doeltreffend uit te voeren;
b)
de stand van zaken wat betreft sancties, met name administratieve geldboeten als bedoeld in artikel 99, lid 1, die door lidstaten zijn toegepast wegens inbreuken op deze verordening;
```

### eu-ai-act-regulation-2024-1689 p-5c22ea4e81264bdd1b658ec2 (context by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5)

```text
a)
AI-systemen die bedoeld zijn om door of namens bevoegde overheidsinstanties of door instellingen, organen of instanties van de Unie te worden gebruikt als leugendetector of soortgelijke hulpmiddelen;
b)
AI-systemen die bedoeld zijn om door of namens bevoegde overheidsinstanties of door instellingen, organen of instanties van de Unie te worden gebruikt om risico’s te beoordelen, waaronder een veiligheidsrisico, een risico op illegale migratie of een gezondheidsrisico, uitgaat van een natuurlijke persoon die voornemens is het grondgebied van een lidstaat te betreden of dat heeft gedaan;
c)
AI-systemen die bedoeld zijn om door of namens bevoegde overheidsinstanties of door instellingen, organen of instanties van de Unie te worden gebruikt om bevoegde overheidsinstanties bij te staan bij de behandeling van aanvragen voor asiel, visa of verblijfsvergunningen en bij de behandeling van aanverwante klachten in verband met het al dan niet in aanmerking komen van de natuurlijke personen die een aanvraag voor een status indienen, met inbegrip van hieraan gerelateerde beoordelingen van de betrouwbaarheid van bewijsmateriaal;
d)
AI-systemen die bedoeld zijn om door of namens bevoegde overheidsinstanties, of door instellingen, organen of instanties van de Unie, te worden gebruikt in het kader van migratie-, asiel- of grenstoezichtsbeheer, met het oog op het opsporen, herkennen of identificeren van natuurlijke personen, met uitzondering van de verificatie van reisdocumenten.
8.
Rechtsbedeling en democratische processen:
a)
AI-systemen die bedoeld zijn om door of namens een gerechtelijke instantie te worden gebruikt om een gerechtelijke instantie te ondersteunen bij het onderzoeken en uitleggen van feiten of de wet en bij de toepassing van het recht op een concrete reeks feiten of om te worden gebruikt op soortgelijke wijze in het kader van alternatieve geschillenbeslechting;
b)
AI-systemen die bedoeld zijn om te worden gebruikt voor het beïnvloeden van de uitslag van een verkiezing of referendum of van het stemgedrag van natuurlijke personen bij de uitoefening van hun stemrecht bij verkiezingen of referenda. Dit geldt niet voor AI-systemen aan de output waarvan natuurlijke personen niet rechtstreeks worden blootgesteld, zoals instrumenten die worden gebruikt om politieke campagnes te organiseren, te optimaliseren of te structureren vanuit administratief of logistiek oogpunt.
BIJLAGE IV
Technische documentatie als bedoeld in artikel 11, lid 1
De technische documentatie als bedoeld in artikel 11, lid 1, bevat ten minste de volgende informatie, zoals van toepassing op het betreffende AI-systeem:
1.
Een algemene beschrijving van het AI-systeem, met daarin:
a)
```

### eu-ai-act-regulation-2024-1689 p-3f0e0d41ab3f9df350ba1d6f (cited by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5)

```text
het beoogde doel, de naam van de aanbieder en de versie van het systeem, waarbij het verband met eerdere versies duidelijk gemaakt wordt;
b)
hoe het AI-systeem interageert of kan worden gebruikt om te interageren met hardware of software, ook met andere AI-systemen die geen deel uitmaken van het AI-systeem zelf, indien van toepassing;
c)
de versies van de betreffende software of firmware en eventuele eisen met betrekking tot versie-updates;
d)
de beschrijving van alle vormen waarin het AI-systeem in de handel wordt gebracht of in gebruik wordt gesteld, zoals in hardware ingebedde softwarepakketten, downloads of API’s;
e)
de beschrijving van de hardware waarop het AI-systeem moet worden uitgevoerd;
f)
indien het AI-systeem een component vormt van producten, foto’s of illustraties: de externe kenmerken, markeringen en interne lay-out van die producten;
g)
een basisbeschrijving van de gebruikersinterface die aan de gebruiksverantwoordelijke wordt verstrekt;
h)
gebruiksinstructies voor de gebruiksverantwoordelijke en een basisbeschrijving van de gebruikersinterface die aan de gebruiksverantwoordelijke wordt verstrekt, indien van toepassing.
2.
Een gedetailleerde beschrijving van de elementen van het AI-systeem en van het proces voor de ontwikkeling ervan, waaronder:
a)
de uitgevoerde methoden en stappen voor de ontwikkeling van het AI-systeem, met inbegrip van, indien relevant, het gebruik van door derden geleverde vooraf getrainde systemen of hulpmiddelen en hoe die zijn gebruikt, geïntegreerd of aangepast door de aanbieder;
b)
```

### eu-ai-act-regulation-2024-1689 p-6f6e358da9727b6542d06099 (context by lk-129f8d3c-3bd3-4fcb-ade3-d2ae21a339a5)

```text
de ontwerpspecificaties van het systeem, met name de algemene logica van het AI-systeem en van de algoritmen; de belangrijkste ontwerpkeuzen, waaronder de motivering en de gedane aannamen, ook met betrekking tot personen of groepen personen ten aanzien van wie het systeem bedoeld is om te worden gebruikt; de belangrijkste classificatiekeuzen; voor welke optimalisatie het systeem is ontworpen en de relevantie van de verschillende parameters; de beschrijving van de verwachte output en outputkwaliteit van het systeem; de beslissingen ten aanzien van eventuele afwegingen met betrekking tot technische oplossingen die zijn vastgesteld om te voldoen aan de eisen van hoofdstuk III, afdeling 2;
c)
de beschrijving van de systeemarchitectuur met een toelichting bij hoe softwarecomponenten op elkaar voortbouwen of elkaar informatie aanleveren en hoe de integratie in de algemene verwerking plaatsvindt; de rekenhulpmiddelen die zijn gebruikt voor het ontwikkelen, trainen, testen en valideren van het AI-systeem;
d)
indien relevant, de datavereisten voor de informatiebladen waarop de trainingsmethoden en -technieken zijn beschreven en de gebruikte reeksen trainingsdata, met inbegrip van een algemene beschrijving van deze datasets en informatie over de herkomst, reikwijdte en belangrijkste kenmerken ervan; hoe de data zijn verkregen en geselecteerd; labelingprocedures (bv. voor gecontroleerd leren), methoden voor dataopschoning (bv. opsporing van uitschieters);
e)
een beoordeling van de in overeenstemming met artikel 14 benodigde maatregelen op het gebied van menselijk toezicht, waaronder een beoordeling van de benodigde technische maatregelen voor de vereenvoudiging van de interpretatie van de output van AI-systemen door gebruiksverantwoordelijken, in overeenstemming met artikel 13, lid 3, punt d);
f)
indien van toepassing, een gedetailleerde beschrijving van vooraf bepaalde wijzigingen in het AI-systeem en de prestaties ervan, samen met alle relevante informatie die verband houdt met de technische oplossingen die zijn ingevoerd om de voortdurende naleving door het AI-systeem van de relevante eisen van hoofdstuk III, afdeling 2, te waarborgen;
g)
de gebruikte validatie- en testprocedures, waaronder informatie over de gebruikte validatie- en testdata en de belangrijkste kenmerken ervan; de statistieken die worden gebruikt voor het meten van de nauwkeurigheid, robuustheid, en naleving van andere relevante eisen van hoofdstuk III, afdeling 2, evenals mogelijk discriminerende gevolgen; logbestanden over en alle verslagen van tests die zijn gedateerd en ondertekend door de verantwoordelijken, waaronder met betrekking tot vooraf vastgestelde wijzigingen als bedoeld in punt f);
h)
gehanteerde cyberbeveiligingsmaatregelen.
3.
Gedetailleerde informatie over de monitoring, werking en controle van het AI-systeem, meer bepaald met betrekking tot: de mogelijkheden en beperkingen op het gebied van de prestaties van het systeem, waaronder de verschillende maten van nauwkeurigheid voor specifieke personen of groepen personen waarvoor het systeem bedoeld is om te worden gebruikt en het totale verwachte nauwkeurigheidsniveau in verhouding tot het beoogde doel; de voorzienbare onbedoelde resultaten en risicobronnen voor de gezondheid en veiligheid, de grondrechten en discriminatie gelet op het beoogde doel van het AI-systeem; de in overeenstemming met artikel 14 benodigde maatregelen voor menselijk toezicht, met inbegrip van de technische maatregelen die zijn getroffen om de interpretatie van de output van AI-systemen door gebruiksverantwoordelijken te vergemakkelijken; specificaties over inputdata, indien van toepassing.
4.
Een beschrijving van de geschiktheid van de prestatiestatistieken voor het specifieke AI-systeem.
5.
Een gedetailleerde beschrijving van het systeem voor risicobeheer overeenkomstig artikel 9.
6.
```

### eu-machinery-regulation-2023-1230 p-b764e56f1e9ffee04e66bd25 (context by lk-f2d56386-b0f0-446f-b4f3-d5cfcba9d5a5)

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

### eu-machinery-regulation-2023-1230 p-66e9b21b2aecce1ee3e7ffb4 (cited by lk-f2d56386-b0f0-446f-b4f3-d5cfcba9d5a5)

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

### eu-machinery-regulation-2023-1230 p-f35c1dd7ba5047ff85262872 (context by lk-f2d56386-b0f0-446f-b4f3-d5cfcba9d5a5)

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

### eu-machinery-regulation-2023-1230 p-ba72fc77938e68cf91a9bcc3 (context by lk-f8a5daea-330a-4301-839b-06503ff3697c)

```text
op de machine of het verwante product of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale gebruiksaanwijzing kan worden geraadpleegd;
b)
de gebruiksaanwijzing ter beschikking stellen in een formaat dat de gebruiker in staat stelt de gebruiksaanwijzing af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de machine of het verwante product; dit vereiste geldt ook wanneer de gebruiksaanwijzing is geïntegreerd in de software van de machine of het verwante product;
c)
de gebruiksaanwijzing online toegankelijk maken gedurende de verwachte levensduur van de machine of het verwante product en gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht.
Indien de gebruiker hier bij de aankoop om vraagt, verstrekt de fabrikant de gebruiksaanwijzing echter binnen een maand kosteloos op papier.
In het geval van machines of verwante producten die bestemd zijn voor niet-professionele gebruikers of die onder redelijkerwijs voorzienbare omstandigheden door niet-professionele gebruikers kunnen worden gebruikt, ook al zijn zij niet voor hen bestemd, verstrekt de fabrikant op papier de veiligheidsinformatie die essentieel is om de machine of het verwante product in bedrijf te stellen en op een veilige manier te gebruiken.
De gebruiksaanwijzing, de veiligheidsinformatie en de in bijlage III vervatte informatie worden opgesteld in een voor gebruikers gemakkelijk te begrijpen taal, zoals bepaald door de betrokken lidstaat, en zijn duidelijk, begrijpelijk en leesbaar.
8.
De fabrikanten zorgen ervoor dat de machine of het verwante product vergezeld gaat van de in bijlage V, deel A, beschreven EU-conformiteitsverklaring of zij vermelden, als alternatief, het internetadres waarop of de machineleesbare code waarmee die EU-conformiteitsverklaring kan worden geraadpleegd in de gebruiksaanwijzing en de informatie als bepaald in bijlage III.
De digitale EU-conformiteitsverklaring wordt online toegankelijk gemaakt gedurende de verwachte levensduur van de machine of het verwante product en in elk geval gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld.
9.
Fabrikanten die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebrachte of in bedrijf gestelde machine of een door hen in de handel gebracht of in bedrijf gesteld verwant product niet in overeenstemming is met deze verordening, nemen onmiddellijk de nodige corrigerende maatregelen om die machine of dat verwante product in overeenstemming te brengen, uit de handel te nemen of terug te roepen, zoals van toepassing. Indien de machine of het verwante product een risico oplevert voor de gezondheid of veiligheid van personen en indien passend huisdieren of eigendommen, alsook in voorkomend geval voor het milieu, brengen de fabrikanten bovendien onmiddellijk de bevoegde nationale autoriteiten van de lidstaten waar zij de machine of het verwante product op de markt hebben aangeboden of in bedrijf hebben gesteld hiervan op de hoogte, waarbij zij in het bijzonder de niet-conformiteit en alle getroffen corrigerende maatregelen in detail beschrijven.
10.
Indien een bevoegde nationale autoriteit daar een met redenen omkleed verzoek toe doet, verstrekken de fabrikanten haar op papier of in digitale vorm alle informatie en documentatie die nodig is om de overeenstemming van de machine of het verwante product met deze verordening aan te tonen, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van die autoriteit verlenen zij medewerking aan alle maatregelen die worden genomen om de risico’s van de machine die of het verwante product dat zij in de handel hebben gebracht of in bedrijf hebben gesteld, weg te nemen.
```

### eu-machinery-regulation-2023-1230 p-817127f1b6d13ffc79ccd89e (cited by lk-f8a5daea-330a-4301-839b-06503ff3697c)

```text
Artikel 11
Verplichtingen van fabrikanten van niet voltooide machines
1.
Wanneer fabrikanten een niet voltooide machine in de handel brengen, waarborgen zij dat deze overeenkomstig de relevante essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd.
2.
Alvorens niet voltooide machines in de handel te brengen, stellen fabrikanten de in bijlage IV, deel B, beschreven technische documentatie op.
Wanneer in de in bijlage IV, deel B, beschreven technische documentatie is aangetoond dat een niet voltooide machine voldoet aan de relevante essentiële veiligheids- en gezondheidseisen van bijlage III, stellen fabrikanten de EU-inbouwverklaring op overeenkomstig artikel 22.
3.
De fabrikanten houden de technische documentatie en de EU-inbouwverklaring gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht ter beschikking van de markttoezichtautoriteiten. In voorkomend geval wordt de in de technische documentatie opgenomen broncode of programmeerlogica op een met redenen omkleed verzoek ter beschikking gesteld van de bevoegde nationale autoriteiten, mits zij die broncode of programmeerlogica nodig hebben om de overeenstemming met de relevante essentiële gezondheids- en veiligheidseisen van bijlage III te controleren.
4.
Fabrikanten zorgen ervoor dat zij beschikken over procedures om de conformiteit van een in serie geproduceerde niet voltooide machine met deze verordening te blijven waarborgen. Er wordt terdege rekening gehouden met veranderingen in het productieproces, het ontwerp of de kenmerken van de niet voltooide machine en veranderingen in de geharmoniseerde normen, in andere technische specificaties of in de gemeenschappelijke specificaties als bedoeld in artikel 20, die als referentie dienen om de conformiteit van een niet voltooide machine te verklaren of te verifiëren.
5.
De fabrikanten zorgen ervoor dat op de niet voltooide machines die zij in de handel brengen, minstens een aanduiding van de niet voltooide machine, het bouwjaar, dat wil zeggen het jaar waarin het productieproces werd afgerond, het model en de serie of het type en elk bestaand partij- of serienummer, dan wel een ander bestaand identificatiemiddel, is aangebracht, of wanneer dit door de omvang of aard van de niet voltooide machine niet mogelijk is, dat de vereiste informatie op de verpakking of in een bij de niet voltooide machine gevoegd document is vermeld.
6.
De fabrikanten vermelden hun naam, geregistreerde handelsnaam of geregistreerd handelsmerk en hun postadres en website, e-mailadres of andere digitale contactgegevens waarop zij bereikbaar zijn op de niet voltooide machine, of wanneer dit niet mogelijk is, op de verpakking of in een bij de niet voltooide machine gevoegd document. Het adres vermeldt één plaats waar contact kan worden opgenomen met de fabrikant. De contactgegevens worden gesteld in een taal die de persoon die de niet voltooide machine in een machine inbouwt, en de markttoezichtautoriteiten gemakkelijk kunnen begrijpen.
7.
Fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de montagehandleiding in bijlage XI.
De montagehandleiding mag door de fabrikant worden verstrekt in digitaal formaat.
Wanneer de montagehandleiding wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:
a)
```

### eu-machinery-regulation-2023-1230 p-e0d0a91bb6a3937aacdbac87 (context by lk-f8a5daea-330a-4301-839b-06503ff3697c)

```text
op de niet voltooide machine of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale montagehandleiding kan worden geraadpleegd;
b)
de gebruiksaanwijzing ter beschikking stellen in een formaat dat de persoon die de niet voltooide machine in een machine inbouwt, in staat stelt de montagehandleiding af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de niet voltooide machine; dit vereiste geldt ook wanneer de montagehandleiding is geïntegreerd in de software van de niet voltooide machine;
c)
de montagehandleiding online toegankelijk maken gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht.
Indien de persoon die de niet voltooide machine in een machine inbouwt hierom verzoekt op het ogenblik van aankoop, verstrekt de fabrikant de montagehandleiding echter binnen een maand kosteloos op papier.
De montagehandleiding wordt opgesteld in een voor de persoon die de niet voltooide machine in een machine inbouwt, gemakkelijk te begrijpen taal, zoals bepaald door de betrokken lidstaat, en is duidelijk, begrijpelijk en leesbaar.
8.
De fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de in bijlage V, deel B, beschreven EU-inbouwverklaring of, als alternatief, vermelden zij het internetadres waarop of de machineleesbare code waarmee die EU-inbouwverklaring kan worden geraadpleegd in de montagehandleiding als bepaald in bijlage XI.
Digitale EU-inbouwverklaringen worden online toegankelijk gemaakt gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht.
9.
Fabrikanten die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebrachte niet voltooide machine niet in overeenstemming is met deze verordening, nemen onmiddellijk de nodige corrigerende maatregelen om die niet voltooide machine in overeenstemming te brengen, uit de handel te nemen of terug te roepen, zoals van toepassing. Indien de niet voltooide machine een risico oplevert in verband met de relevante essentiële gezondheids- en veiligheidseisen, brengen de fabrikanten bovendien onmiddellijk de bevoegde nationale autoriteiten van de lidstaten waar zij de niet voltooide machine op de markt hebben aangeboden hiervan op de hoogte, waarbij zij in het bijzonder de niet-conformiteit en alle genomen corrigerende maatregelen in detail beschrijven.
10.
Indien een bevoegde nationale autoriteit daar een met redenen omkleed verzoek toe doet, verstrekken de fabrikanten haar op papier of in digitale vorm alle informatie en documentatie die nodig is om de overeenstemming van de niet voltooide machine met deze verordening aan te tonen, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van die autoriteit verlenen zij medewerking aan alle maatregelen die worden genomen om de risico’s in verband met de relevante essentiële gezondheids- en veiligheidseisen van de niet voltooide machines die zij in de handel hebben gebracht, weg te nemen.
```

### eu-machinery-regulation-2023-1230 p-f0dc3b14c6d2a25cd24c4bb3 (context by lk-f8c2715a-cb0b-4326-95e3-7efa7088a57e)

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

### eu-machinery-regulation-2023-1230 p-c95e66708ef7f6d4b682fb15 (context by lk-f8cece80-0644-4298-a4c4-aab4f0335df1)

```text
De veiligheidsdoelstellingen van Richtlijn 2014/35/EU zijn van toepassing op machines of verwante producten. Evenwel vallen de verplichtingen betreffende de conformiteitsbeoordeling en het in de handel brengen of de inbedrijfstelling van machines of verwante producten, wat betreft risico’s in verband met elektriciteit, uitsluitend onder de bepalingen van deze verordening.
1.5.2. Statische elektriciteit
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat accumulatie van elektrostatische lading die een gevaar kan vormen, wordt voorkomen of beperkt, en/of zijn uitgerust met een ontladingssysteem.
1.5.3. Andere dan elektrische energievoorziening
Indien machines of verwante producten door een andere energiebron dan elektriciteit worden aangedreven, moeten zij zodanig zijn ontworpen, gebouwd en uitgerust dat alle potentiële risico’s in verband met het gebruik van deze energiebronnen worden voorkomen.
1.5.4. Montagefouten
Voor de hand liggende fouten bij het (opnieuw) monteren van bepaalde onderdelen, waardoor risico’s kunnen ontstaan, moeten door middel van het ontwerp en de bouw van deze onderdelen onmogelijk worden gemaakt, of anderszins door middel van aanwijzingen op de onderdelen zelf of op de behuizing daarvan. Dezelfde aanwijzingen moeten worden aangebracht op de bewegende delen of de behuizing daarvan indien men de richting van de beweging moet kennen om risico’s uit de weg te gaan.
In voorkomend geval moet de gebruiksaanwijzing aanvullende informatie over deze risico’s bevatten.
Indien incorrecte aansluiting risico’s met zich meebrengt, moeten incorrecte aansluitingen worden uitgesloten door middel van het ontwerp of, anderszins, door middel van aanwijzingen op de aan te sluiten elementen en, in voorkomend geval, op de aansluitingsmiddelen.
1.5.5. Extreme temperaturen
Er moeten voorzieningen worden getroffen om elk risico op verwonding door aanraking van of geringe afstand tot onderdelen of materialen van machines of verwante producten met een hoge of zeer lage temperatuur te voorkomen.
Tevens moeten de nodige voorzieningen worden getroffen om het risico op uitwerping van hete of zeer koude materialen te voorkomen of daartegen te beschermen.
1.5.6. Brand
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat elk potentieel risico op brand of oververhitting van de machines of verwante producten zelf of door gassen, vloeistoffen, stofdeeltjes, dampen en andere door de machines of verwante producten geproduceerde of gebruikte stoffen, wordt vermeden.
1.5.7. Ontploffing
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat de machines of verwante producten zelf en de gassen, vloeistoffen, stofdeeltjes, dampen en andere door de machines of verwante producten geproduceerde of gebruikte stoffen geen risico op ontploffing met zich meebrengen.
Machines en verwante producten moeten, wat betreft het risico op ontploffing door gebruik in een omgeving met ontploffingsgevaar, in overeenstemming zijn met de bepalingen van de specifieke harmonisatiewetgeving van de Unie.
1.5.8. Geluid
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat risico’s als gevolg van de emissie van luchtgeluid tot een minimum worden beperkt, rekening houdend met de technologische vooruitgang en de beschikbaarheid van middelen waarmee het geluid kan worden verminderd, in het bijzonder bij de bron.
Voor de beoordeling van de geluidsemissiewaarde kan worden uitgegaan van vergelijkbare emissiegegevens voor soortgelijke machines en verwante producten.
```

### eu-machinery-regulation-2023-1230 p-92a77505c3bca1aef3ad2568 (cited by lk-f8cece80-0644-4298-a4c4-aab4f0335df1)

```text
1.5.9. Trillingen
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat risico’s die voortvloeien uit door de machines of verwante producten veroorzaakte trillingen tot een minimum worden beperkt, rekening houdend met de technologische vooruitgang en de beschikbaarheid van middelen waarmee de trillingen kunnen worden verminderd, in het bijzonder bij de bron.
Voor de beoordeling van de waarde van de geproduceerde trillingen kan worden uitgegaan van vergelijkbare emissiegegevens voor soortgelijke machines en verwante producten.
1.5.10. Straling
De ongewenste emissie van straling van machines en verwante producten moet worden geëlimineerd of beperkt tot een niveau dat geen schadelijke gevolgen heeft voor personen.
De emissie van functionele ioniserende straling moet worden beperkt tot het laagste niveau dat toereikend is voor de goede werking van machines en verwante producten tijdens de installatie, de werking en de reiniging ervan. In geval van risico’s moeten de nodige beschermingsmaatregelen worden genomen.
De emissie van functionele niet-ioniserende straling die tijdens de installatie, werking of reiniging vrijkomt, moet worden beperkt tot een niveau dat geen schadelijke gevolgen heeft voor personen.
1.5.11. Uitwendige straling
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat uitwendige straling de werking ervan niet kan verstoren.
1.5.12. Laserstraling
Bij gebruik van laserapparatuur moeten de volgende voorschriften in acht worden genomen:
a)
laserapparatuur op machines en verwante producten moet zodanig zijn ontworpen en gebouwd dat geen onopzettelijke straling kan vrijkomen;
b)
laserapparatuur op machines en verwante producten moet zodanig zijn beveiligd dat noch nuttige straling, noch straling door reflectie of diffusie, noch secundaire straling schade aan de gezondheid toebrengt;
c)
optische apparatuur voor de waarneming of afstelling van laserapparatuur op machines en verwante producten moet van dien aard zijn dat de vrijkomende laserstraling geen risico voor de gezondheid oplevert.
1.5.13. Uitstoot van gevaarlijke materialen en stoffen
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat het risico op inademing, inslikken en contact met de huid, ogen en slijmvliezen van en doordringing van de huid door de gevaarlijke materialen en stoffen die zij produceren, wordt vermeden.
Indien dergelijke gevaren niet kunnen worden geëlimineerd, moeten machines en verwante producten zijn uitgerust met voorzieningen om gevaarlijke materialen en stoffen op te vangen, af te vangen, af te zuigen, neer te slaan door waterverneveling, te filteren of met een andere, even doeltreffende methode te behandelen.
```

### eu-machinery-regulation-2023-1230 p-946f9927cb84d95cde968eca (context by lk-f8cece80-0644-4298-a4c4-aab4f0335df1)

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

### eu-machinery-regulation-2023-1230 p-099f6435f87df3156bc8e3cc (context by lk-f8da3c43-b30d-4714-a14c-11c5745bf023)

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

### eu-machinery-regulation-2023-1230 p-acca3c8ff7457f5ab7b6d0d9 (cited by lk-f8da3c43-b30d-4714-a14c-11c5745bf023)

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

### eu-machinery-regulation-2023-1230 p-2eda5b90f3aaaa0ead5a7358 (context by lk-f8da3c43-b30d-4714-a14c-11c5745bf023)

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

### eu-machinery-regulation-2023-1230 p-5dea659b491805e54a9bd5e6 (context by lk-f91b8a81-87e2-43bb-91dd-b19b1ad8a9b5)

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

### eu-machinery-regulation-2023-1230 p-8b9974c3e97a8e10fb3e2470 (cited by lk-f91b8a81-87e2-43bb-91dd-b19b1ad8a9b5)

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

### eu-machinery-regulation-2023-1230 p-5e908a5bf994d29495c320cb (context by lk-f91b8a81-87e2-43bb-91dd-b19b1ad8a9b5)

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

### eu-machinery-regulation-2023-1230 p-c94b12455d63895e3c5dcb9d (context by lk-ff857ea0-834f-4d4a-9c7d-d8a2c6e939d4)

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

### eu-machinery-regulation-2023-1230 p-dc53fb9d1039870063b36657 (cited by lk-ff857ea0-834f-4d4a-9c7d-d8a2c6e939d4)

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

### eu-machinery-regulation-2023-1230 p-568d707fac43f00eb3ea2fca (context by lk-ff857ea0-834f-4d4a-9c7d-d8a2c6e939d4)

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

