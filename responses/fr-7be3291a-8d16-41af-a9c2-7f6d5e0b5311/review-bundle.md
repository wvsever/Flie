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
  "seconds": 13.6,
  "detail": "run by the remote factory executor at 7fd49b180bba7b7beddfaad5361583064383b295"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.5,
  "detail": "run by the remote factory executor at 7fd49b180bba7b7beddfaad5361583064383b295"
 }
]
```

## lk-17e89d2c-949a-442a-87e8-bd46f07a93a0

- inputSha256: `874b516f9eb05505612c7155dc9e4f5135a56dc531e9092ff25cc60c021a14d1`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-ab43fd43555fe8f7b0e3a9bf (context), eu-machinery-directive-2006-42/p-6e01967bb1a7c01ea9cb11ff (cited), eu-machinery-directive-2006-42/p-02d6bc769327c8c4a8ac2767 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-17e89d2c-949a-442a-87e8-bd46f07a93a0","kind":"obligation","title":"Directive: stop market placement if EC type-examination not renewed","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-6e01967bb1a7c01ea9cb11ff","quote":"9.4. Indien de geldigheid van een verklaring van EG-typeonderzoek niet wordt verlengd, stopt de fabrikant het in de handel brengen van de betrokken machine."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Stop placing the machinery concerned on the market if EC type-examination certificate validity is not extended.","evidenceIds":["e1"]},"conditions":[{"text":"EC type-examination validity not extended.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule."]}
```

## lk-35cc89af-af6c-4c1f-928f-434952a06587

- inputSha256: `d21b9addcad19446f59a7a8ef9138e7b45dfd61d3f699cf44be91361533443f8`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-6e01967bb1a7c01ea9cb11ff (context), eu-machinery-directive-2006-42/p-02d6bc769327c8c4a8ac2767 (cited), eu-machinery-directive-2006-42/p-a2b5050195980d2ad1e7507b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-35cc89af-af6c-4c1f-928f-434952a06587","kind":"obligation","title":"Directive: application for full quality assurance assessment","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-02d6bc769327c8c4a8ac2767","quote":"De fabrikant of zijn gemachtigde vraagt bij een aangemelde instantie van zijn keuze een evaluatie van zijn kwaliteitssysteem aan."}],"actor":{"text":"Manufacturer or authorised representative using full quality assurance","evidenceIds":["e1"]},"action":{"text":"Apply to a notified body of choice for evaluation of the quality system.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-496dd14b-c212-4673-bf55-097430b2bf25

- inputSha256: `feaec94543ac8e6f25ee5c61b5f3add35d21d4f6184979b2ebbed3c4b6ecb4c8`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-241683d68744746965522f25 (context), eu-machinery-directive-2006-42/p-4d4234b5a2521172750695ef (cited), eu-machinery-directive-2006-42/p-682550577e12b75390a5819a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-496dd14b-c212-4673-bf55-097430b2bf25","kind":"obligation","title":"Directive: incorporation declaration authority undertaking","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-4d4234b5a2521172750695ef","quote":"een verbintenis om op met redenen omkleed verzoek van de nationale autoriteiten de relevante informatie over deze niet voltooide machine door te geven. Deze verbintenis bevat ook een vermelding van de wijze van doorgifte en laat de intellectuele-eigendomsrechten van de fabrikant van de niet voltooide machine onverlet;"}],"actor":{"text":"Manufacturer of partly completed machinery.","evidenceIds":["e1"]},"action":{"text":"Include an undertaking to provide relevant information to national authorities on reasoned request, specifying transmission method without prejudice to intellectual property rights.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-aae3493f-de40-4110-95dc-2a34796fd10b

- inputSha256: `ff933030a23c21fc7979b1aad4e260cdfba0317e3ec939b78752bf59ec8c0706`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cc26a72ec76df1a44e5dd6e6 (context), eu-machinery-directive-2006-42/p-7363ea3b486eefc7ab840cc3 (cited), eu-machinery-directive-2006-42/p-99340c5c71b046da9c50a10e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aae3493f-de40-4110-95dc-2a34796fd10b","kind":"obligation","title":"Directive: inspection body liability insurance","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7363ea3b486eefc7ab840cc3","quote":"De keuringsinstantie moet een aansprakelijkheidsverzekering afsluiten, tenzij de wettelijke aansprakelijkheid op basis van het nationale recht door de staat wordt gedekt of de keuringen rechtstreeks door de lidstaat worden verricht."}],"actor":{"text":"Inspection body","evidenceIds":["e1"]},"action":{"text":"Obtain liability insurance unless legal liability is covered by the State under national law or inspections are performed directly by the Member State.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-b60c85bd-bf67-4bdb-b9c3-4f66464b0635

- inputSha256: `bacda383a63f5f637923365b70f00b6ab83fd80a685c75252e644445498cf310`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-ab43fd43555fe8f7b0e3a9bf (context), eu-machinery-directive-2006-42/p-6e01967bb1a7c01ea9cb11ff (cited), eu-machinery-directive-2006-42/p-02d6bc769327c8c4a8ac2767 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b60c85bd-bf67-4bdb-b9c3-4f66464b0635","kind":"obligation","title":"Directive: notification of changes to approved type","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-6e01967bb1a7c01ea9cb11ff","quote":"6. De aanvrager stelt de aangemelde instantie die het technische dossier betreffende de verklaring van EG-typeonderzoek in bezit heeft, in kennis van alle aan het goedgekeurde type aangebrachte wijzigingen. De aangemelde instantie onderzoekt deze wijzigingen en bevestigt dan de geldigheid van de bestaande verklaring van EG-typeonderzoek, of stelt een nieuwe verklaring op indien de overeenstemming met de essentiële gezondheids- en veiligheidseisen of met de bedoelde gebruiksvoorwaarden van het type door deze wijzigingen in het geding kan komen."}],"actor":{"text":"EC type-examination applicant and notified body","evidenceIds":["e1"]},"action":{"text":"Notify notified body holding technical file of all changes to approved type; notified body examines changes and confirms existing certificate or issues a new one if changes may jeopardise conformity with essential requirements or intended use conditions.","evidenceIds":["e1"]},"conditions":[{"text":"Any changes to approved type; new certificate if conformity or use conditions may be jeopardised.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule."]}
```

## lk-bd08d9ce-4b9d-4c8f-a2ef-ad45cbe395ce

- inputSha256: `6ffdc6c759751452f24bd59697ffb3ab08c52d1eda2cf3e4aee6fff4bbdd0f57`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-ab43fd43555fe8f7b0e3a9bf (context), eu-machinery-directive-2006-42/p-6e01967bb1a7c01ea9cb11ff (cited), eu-machinery-directive-2006-42/p-02d6bc769327c8c4a8ac2767 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bd08d9ce-4b9d-4c8f-a2ef-ad45cbe395ce","kind":"deadline","title":"Directive: EC type-examination five-year review","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-6e01967bb1a7c01ea9cb11ff","quote":"De fabrikant verzoekt de aangemelde instantie om de geldigheid van de verklaring van EG-typeonderzoek elke vijf jaar te evalueren."}],"actor":{"text":"Manufacturer holding EC type-examination certificate","evidenceIds":["e1"]},"action":{"text":"Request the notified body to review certificate validity every five years.","evidenceIds":["e1"]},"timing":[{"text":"Every five years.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-c6c171d3-4f4a-4748-bb6d-32369566c409

- inputSha256: `b3e3ee88786d1c0704c5d1e0bd51fc0d5eaac1ac1a48931c537fbb6636cd6416`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-ab43fd43555fe8f7b0e3a9bf (context), eu-machinery-directive-2006-42/p-6e01967bb1a7c01ea9cb11ff (cited), eu-machinery-directive-2006-42/p-02d6bc769327c8c4a8ac2767 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c6c171d3-4f4a-4748-bb6d-32369566c409","kind":"deadline","title":"Directive: EC type-examination document retention","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-6e01967bb1a7c01ea9cb11ff","quote":"De fabrikant en de aangemelde instantie bewaren gedurende 15 jaar, te rekenen vanaf de datum van afgifte van de verklaring, een afschrift van deze verklaring, het technische dossier, alsmede alle hierop betrekking hebbende documenten."}],"actor":{"text":"Manufacturer and notified body","evidenceIds":["e1"]},"action":{"text":"Manufacturer and notified body retain copy of EC type-examination certificate, technical file and related documents for fifteen years from certificate issuance.","evidenceIds":["e1"]},"conditions":[{"text":"EC type-examination certificate issued.","evidenceIds":["e1"]}],"timing":[{"text":"15 years from issuance.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule."]}
```

## lk-fce67f7f-e3ec-445a-93da-0a37a64fc7c9

- inputSha256: `b53e67d42083d732c70a8afebeb41c064646b58583a15e9d543db1425d2da517`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-4d4234b5a2521172750695ef (context), eu-machinery-directive-2006-42/p-682550577e12b75390a5819a (cited), eu-machinery-directive-2006-42/p-9013f8c77a19a98c1a4d2aba (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fce67f7f-e3ec-445a-93da-0a37a64fc7c9","kind":"deadline","title":"Directive: original incorporation declaration retention","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-682550577e12b75390a5819a","quote":"De fabrikant van de niet voltooide machine of diens gemachtigde bewaart de originele EG-inbouwverklaring tot ten minste tien jaar na de laatste fabricagedatum van de niet voltooide machine."}],"actor":{"text":"Manufacturer or authorised representative of partly completed machinery.","evidenceIds":["e1"]},"action":{"text":"Retain the original EC declaration of incorporation for at least ten years after the last manufacturing date.","evidenceIds":["e1"]},"timing":[{"text":"At least ten years after the last manufacturing date.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-directive-2006-42 p-ab43fd43555fe8f7b0e3a9bf (context by lk-17e89d2c-949a-442a-87e8-bd46f07a93a0, lk-b60c85bd-bf67-4bdb-b9c3-4f66464b0635, lk-bd08d9ce-4b9d-4c8f-a2ef-ad45cbe395ce, lk-c6c171d3-4f4a-4748-bb6d-32369566c409)

```text
3. De fabrikant moet alle nodige maatregelen nemen opdat het fabricageproces waarborgt dat de gebouwde machines in overeenstemming zijn met het technische dossier als bedoeld in bijlage VII, onder a en met de eisen van deze richtlijn.
BIJLAGE IX
EG-typeonderzoek
EG-typeonderzoek: de handeling waarbij een aangemelde instantie vaststelt en verklaart dat een representatief model van de in bijlage IV bedoelde machine (hierna „het type” genoemd) aan de bepalingen van deze richtlijn voldoet.
1. Voor ieder type stelt de fabrikant of diens gemachtigde een technisch dossier als bedoeld in bijlage VII, onder A, samen.
2. Voor ieder type vraagt de fabrikant of diens gemachtigde bij een aangemelde instantie van zijn keuze een EG-typeonderzoek aan.
De aanvraag omvat:
—
naam en adres van de fabrikant en, in voorkomend geval, van diens gemachtigde,
—
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend,
—
het technische dossier.
Bovendien stelt de aanvrager een exemplaar van het type ter beschikking van de aangemelde instantie. De aangemelde instantie kan om meer exemplaren verzoeken indien dit nodig is voor het keuringsprogramma.
3. De aangemelde instantie verricht de volgende handelingen:
3.1.
onderzoekt het technische dossier, controleert of het type in overeenstemming hiermee is vervaardigd en identificeert de onderdelen die zijn ontworpen overeenkomstig de toepasselijke bepalingen van de in artikel 7, lid 2, bedoelde normen, alsook de onderdelen die zijn ontworpen zonder dat de desbetreffende bepalingen van die normen in acht werden genomen;
3.2.
verricht of geeft opdracht tot het verrichten van passende controles, metingen en proeven om na te gaan of de door de fabrikant gekozen oplossingen aan de essentiële gezondheids- en veiligheidseisen van de richtlijn voldoen ingeval de in artikel 7, lid 2, bedoelde normen niet zijn toegepast;
3.3.
```

### eu-machinery-directive-2006-42 p-6e01967bb1a7c01ea9cb11ff (cited by lk-17e89d2c-949a-442a-87e8-bd46f07a93a0, lk-35cc89af-af6c-4c1f-928f-434952a06587, lk-b60c85bd-bf67-4bdb-b9c3-4f66464b0635, lk-bd08d9ce-4b9d-4c8f-a2ef-ad45cbe395ce, lk-c6c171d3-4f4a-4748-bb6d-32369566c409)

```text
verricht of geeft opdracht tot het verrichten van passende controles, metingen en proeven om, indien de in artikel 7, lid 2, bedoelde geharmoniseerde normen zijn gehanteerd, na te gaan of deze ook daadwerkelijk zijn toegepast;
3.4.
stelt in overleg met de aanvrager de plaats vast waar wordt gecontroleerd of het type gebouwd is in overeenstemming met het betrokken technische dossier en waar de noodzakelijke onderzoeken, metingen en proeven zullen worden verricht.
4. Indien het type aan de bepalingen van deze richtlijn voldoet, verstrekt de aangemelde instantie een verklaring van EG-typeonderzoek aan de aanvrager. Op de verklaring staan de naam en het adres van de fabrikant en diens gemachtigde, de nodige gegevens ter identificatie van het goedgekeurde type, de controlebevindingen en de eventuele voorwaarden waaronder de verklaring geldig is.
De fabrikant en de aangemelde instantie bewaren gedurende 15 jaar, te rekenen vanaf de datum van afgifte van de verklaring, een afschrift van deze verklaring, het technische dossier, alsmede alle hierop betrekking hebbende documenten.
5. Indien het type niet aan de bepalingen van deze richtlijn voldoet, weigert de aangemelde instantie de aanvrager een verklaring van EG-typeonderzoek te verstrekken en motiveert zij de weigering uitvoerig. Zij stelt de aanvrager, de overige aangemelde instanties en de lidstaat die haar heeft aangemeld in kennis. Er moet in een beroepsprocedure worden voorzien.
6. De aanvrager stelt de aangemelde instantie die het technische dossier betreffende de verklaring van EG-typeonderzoek in bezit heeft, in kennis van alle aan het goedgekeurde type aangebrachte wijzigingen. De aangemelde instantie onderzoekt deze wijzigingen en bevestigt dan de geldigheid van de bestaande verklaring van EG-typeonderzoek, of stelt een nieuwe verklaring op indien de overeenstemming met de essentiële gezondheids- en veiligheidseisen of met de bedoelde gebruiksvoorwaarden van het type door deze wijzigingen in het geding kan komen.
7. De Commissie, de lidstaten en de overige aangemelde instanties kunnen desgewenst een afschrift van de verklaringen van EG-typeonderzoek krijgen. Als zij hiertoe een met redenen omkleed verzoek indienen, kunnen de Commissie en de lidstaten ook een afschrift van het technische dossier en van de resultaten van door de aangemelde instantie uitgevoerde onderzoeken krijgen.
8. De dossiers en de briefwisseling betreffende de EG-typeonderzoeksprocedures worden opgesteld in de officiële Gemeenschapstaal/talen van de lidstaat waar de aangemelde instantie gevestigd is, dan wel in een door deze instantie geaccepteerde officiële Gemeenschapstaal.
9. Geldigheid van de verklaring van EG-typeonderzoek
9.1. De aangemelde instantie draagt de permanente verantwoordelijkheid om ervoor te zorgen dat de verklaring van EG-typeonderzoek geldig blijft. Zij brengt de fabrikant op de hoogte van elke belangrijke wijziging die gevolgen kan hebben voor de geldigheid van de verklaring. De aangemelde instantie trekt verklaringen die niet meer geldig zijn in.
9.2. De fabrikant van de machine in kwestie draagt de permanente verantwoordelijkheid om ervoor te zorgen dat de betrokken machine aan de desbetreffende stand van de techniek voldoet.
9.3. De fabrikant verzoekt de aangemelde instantie om de geldigheid van de verklaring van EG-typeonderzoek elke vijf jaar te evalueren.
Indien de aangemelde instantie oordeelt dat, rekening houdend met de stand van de techniek, de verklaring geldig blijft, verlengt zij de geldigheidsduur van de verklaring voor een nieuwe periode van vijf jaar.
De fabrikant en de aangemelde instantie bewaren een afschrift van deze verklaring, van het technische dossier en van alle desbetreffende documenten voor een periode van 15 jaar na de datum waarop de verklaring is afgegeven.
9.4. Indien de geldigheid van een verklaring van EG-typeonderzoek niet wordt verlengd, stopt de fabrikant het in de handel brengen van de betrokken machine.
BIJLAGE X
Volledige kwaliteitsborging
Deze bijlage beschrijft de beoordeling van de overeenstemming van de in bijlage IV bedoelde machines door middel van een systeem voor volledige kwaliteitsborging. Het beschrijft de procedure op grond waarvan een aangemelde instantie het kwaliteitssysteem evalueert en goedkeurt, en toeziet op de toepassing ervan.
1. De fabrikant hanteert een goedgekeurd kwaliteitssysteem voor ontwerp, fabricage, eindcontrole en testen als omschreven in punt 2 en is onderworpen aan het in punt 3 omschreven toezicht.
```

### eu-machinery-directive-2006-42 p-02d6bc769327c8c4a8ac2767 (cited by lk-17e89d2c-949a-442a-87e8-bd46f07a93a0, lk-35cc89af-af6c-4c1f-928f-434952a06587, lk-b60c85bd-bf67-4bdb-b9c3-4f66464b0635, lk-bd08d9ce-4b9d-4c8f-a2ef-ad45cbe395ce, lk-c6c171d3-4f4a-4748-bb6d-32369566c409)

```text
2. Kwaliteitssysteem
2.1. De fabrikant of zijn gemachtigde vraagt bij een aangemelde instantie van zijn keuze een evaluatie van zijn kwaliteitssysteem aan.
Deze aanvraag bevat de volgende gegevens:
—
naam en adres van de fabrikant en, in voorkomend geval, diens gemachtigde,
—
de plaatsen van ontwerp, fabricage, inspectie, testen en opslag van de machines,
—
het in bijlage VII, onder A, beschreven technisch dossier voor één model van elke van de in bijlage IV opgesomde categorieën machines die hij wil gaan fabriceren,
—
de documentatie over het kwaliteitssysteem,
—
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend.
2.2. Het kwaliteitssysteem moet waarborgen dat de machines in overeenstemming zijn met de bepalingen van deze richtlijn. Alle door de fabrikant gevolgde beginselen, eisen en bepalingen moeten systematisch en ordelijk worden aangegeven in een documentatie van schriftelijk vastgelegde maatregelen, procedures en instructies. De documentatie over het kwaliteitssysteem moet ervoor zorgen dat de kwaliteits- en proceduremaatregelen, zoals kwaliteitsprogramma's, -plannen, -handleidingen en -rapporten, door iedereen op dezelfde manier kunnen worden geïnterpreteerd.
De documentatie bevat met name een deugdelijke beschrijving van:
—
de kwaliteitsdoelstellingen, het organisatieschema en de verantwoordelijkheden en bevoegdheden van de bedrijfsleiding met betrekking tot het ontwerp en de kwaliteit van de machines,
—
de technische specificaties van het ontwerp, met inbegrip van de normen die zullen worden toegepast en, indien de in artikel 7, lid 2, bedoelde normen niet volledig worden toegepast, de middelen die worden aangewend om te waarborgen dat aan de essentiële gezondheids- en veiligheidseisen van deze richtlijn wordt voldaan,
—
```

### eu-machinery-directive-2006-42 p-a2b5050195980d2ad1e7507b (context by lk-35cc89af-af6c-4c1f-928f-434952a06587)

```text
de controle- en keuringstechnieken voor het ontwerp, de procédés en systematische maatregelen die zullen worden toegepast bij het ontwerpen van de machines waarop deze richtlijn betrekking heeft,
—
de daarbij gebruikte fabricage-, kwaliteitsbeheersings- en kwaliteitsborgingstechnieken en -procédés, alsmede de in dat verband systematisch toe te passen maatregelen,
—
de onderzoeken en testen die voor, tijdens en na de fabricage zullen worden verricht en de frequentie waarmee dat gebeurt,
—
de kwaliteitsrapporten, zoals controleverslagen, testgegevens, ijkgegevens, rapporten betreffende de kwalificatie van het betrokken personeel enz.,
—
de middelen om controle uit te oefenen op het bereiken van de vereiste ontwerp- en productkwaliteit van de machine en de doeltreffende werking van het kwaliteitssysteem.
2.3. De aangemelde instantie evalueert het kwaliteitssysteem om na te gaan of dit aan de in punt 2.2 bedoelde eisen voldoet.
Onderdelen van het kwaliteitssysteem die overeenkomen met de desbetreffende geharmoniseerde norm, worden geacht te voldoen aan de desbetreffende in punt 2.2 bedoelde eisen.
Ten minste één lid van het beoordelingsteam moet ervaring hebben met het evalueren van de technologie van de machines. De evaluatieprocedure omvat een inspectiebezoek aan de installaties van de fabrikant. Bij de evaluatie verricht het beoordelingsteam een onderzoek naar de technische dossiers als bedoeld in punt 2.1, tweede alinea, derde streepje, waarbij wordt nagegaan of zij voldoen aan de relevante gezondheids- en veiligheidseisen.
De fabrikant of diens gemachtigde wordt van de beslissing in kennis gesteld. De kennisgeving bevat de conclusies van het onderzoek en het met redenen omklede evaluatiebesluit. Er moet in een beroepsprocedure worden voorzien.
2.4. De fabrikant verbindt zich ertoe de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem na te komen en te zorgen dat het passend en doeltreffend blijft.
De fabrikant of diens gemachtigde brengt de aangemelde instantie die het kwaliteitssysteem heeft goedgekeurd op de hoogte van elke voorgenomen wijziging van het kwaliteitssysteem.
De aangemelde instantie evalueert de voorgestelde wijzigingen en beslist of het gewijzigde kwaliteitssysteem nog steeds aan de in punt 2.2, bedoelde eisen voldoet dan wel of een nieuwe evaluatie noodzakelijk is.
Zij stelt de fabrikant van haar besluit in kennis. De kennisgeving bevat de conclusies van het onderzoek en het met redenen omklede evaluatiebesluit.
3. Toezicht onder verantwoordelijkheid van de aangemelde instantie
3.1. Het toezicht heeft tot doel ervoor te zorgen dat de fabrikant naar behoren voldoet aan de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem.
3.2. De fabrikant verleent de aangemelde instantie voor inspectiedoeleinden toegang tot de ontwerp-, fabricage-, controle-, test- en opslagruimten en verstrekt haar alle nodige informatie, met name:
```

### eu-machinery-directive-2006-42 p-241683d68744746965522f25 (context by lk-496dd14b-c212-4673-bf55-097430b2bf25)

```text
Deze verklaring betreft uitsluitend de machine in de toestand waarin zij in de handel is gebracht, met uitsluiting van de later door de eindgebruiker toegevoegde componenten en/of verrichte bewerkingen.
De EG-verklaring van overeenstemming moet de volgende gegevens bevatten:
1.
firmanaam en volledig adres van de fabrikant en, in voorkomend geval, diens gemachtigde;
2.
naam en adres van degene die gemachtigd is het technisch dossier samen te stellen; deze persoon moet in de Gemeenschap gevestigd zijn;
3.
beschrijving en identificatie van de machine, waaronder de generieke benaming, de functie, het model, het type, het serienummer en de handelsbenaming;
4.
een zin waarbij uitdrukkelijk wordt verklaard dat de machine voldoet aan alle toepasselijke bepalingen van deze richtlijn en in voorkomend geval een soortgelijke zin om te verklaren dat de machine in overeenstemming is met andere richtlijnen van de Gemeenschap en/of toepasselijke bepalingen. Verwezen moet worden naar de in het Publicatieblad van de Europese Unie bekendgemaakte teksten;
5.
in voorkomend geval naam, adres en identificatienummer van de aangemelde instantie die het EG-type-onderzoek als bedoeld in bijlage IX heeft uitgevoerd en het nummer van de verklaring van EG-type-onderzoek;
6.
in voorkomend geval naam, adres en identificatienummer van de aangemelde instantie die het in bijlage X bedoelde systeem van volledige kwaliteitsborging heeft goedgekeurd;
7.
in voorkomend geval een verwijzing naar de gehanteerde geharmoniseerde normen als bedoeld in artikel 7, lid 2;
8.
in voorkomend geval de verwijzing naar andere gehanteerde technische normen en specificaties;
9.
plaats en datum van opstelling van de verklaring;
```

### eu-machinery-directive-2006-42 p-4d4234b5a2521172750695ef (cited by lk-496dd14b-c212-4673-bf55-097430b2bf25, lk-fce67f7f-e3ec-445a-93da-0a37a64fc7c9)

```text
10.
identiteit en handtekening van degene die gemachtigd is om namens de fabrikant of diens gemachtigde de verklaring op te stellen.
B. INBOUWVERKLARING BETREFFENDE NIET VOLTOOIDE MACHINES
Deze verklaring en de vertalingen daarvan moeten worden opgesteld volgens dezelfde voorwaarden als de gebruiksaanwijzing (zie bijlage I, punt 1.7.4.1, onder a) en b)); zij moeten beschikbaar zijn in machineschrift of in handgeschreven hoofdletters
De inbouwverklaring moet de volgende gegevens bevatten:
1.
firmanaam en volledig adres van de fabrikant van de niet voltooide machine en, in voorkomend geval, diens gemachtigde;
2.
naam en adres van degene die gemachtigd is de relevante technische documenten samen te stellen; deze persoon moet in de Gemeenschap gevestigd zijn;
3.
beschrijving en identificatie van de niet voltooide machine, waaronder: de generieke benaming, de functie, het model, het type, het serienummer en de handelsbenaming;
4.
een zin om te verklaren welke essentiële eisen van deze richtlijn toegepast en vervuld zijn, waarin wordt vermeld dat de relevante technische documenten overeenkomstig bijlage VII, onder B, zijn opgesteld, alsmede in voorkomend geval een verklaring van overeenstemming van de niet voltooide machine met andere toepasselijke Europese richtlijnen. Verwezen moet worden naar de in het Publicatieblad van de Europese Unie bekendgemaakte teksten;
5.
een verbintenis om op met redenen omkleed verzoek van de nationale autoriteiten de relevante informatie over deze niet voltooide machine door te geven. Deze verbintenis bevat ook een vermelding van de wijze van doorgifte en laat de intellectuele-eigendomsrechten van de fabrikant van de niet voltooide machine onverlet;
6.
in voorkomend geval een verklaring dat de niet voltooide machine niet in bedrijf mag worden genomen voordat voor de afgewerkte machine waarin zij zal worden ingebouwd, een verklaring van overeenstemming met de bepalingen van deze richtlijn voorhanden is;
7.
plaats en datum van opstelling van de verklaring;
8.
```

### eu-machinery-directive-2006-42 p-682550577e12b75390a5819a (cited by lk-496dd14b-c212-4673-bf55-097430b2bf25, lk-fce67f7f-e3ec-445a-93da-0a37a64fc7c9)

```text
identiteit en handtekening van degene die gemachtigd is om namens de fabrikant of diens gemachtigde de verklaring op te stellen.
2. BEWARING
De fabrikant van de machine of diens gemachtigde bewaart de originele EG-verklaring van overeenstemming tot ten minste tien jaar na de laatste fabricagedatum van de machine.
De fabrikant van de niet voltooide machine of diens gemachtigde bewaart de originele EG-inbouwverklaring tot ten minste tien jaar na de laatste fabricagedatum van de niet voltooide machine.
BIJLAGE III
CE-markering
De CE-markering van overeenstemming bestaat uit de letters „CE” in de volgende grafische vorm:
Bij vergroting of verkleining van de CE-markering moeten de verhoudingen van de bovenstaande afbeelding behouden blijven.
De onderdelen van de CE-markering moeten ongeveer dezelfde hoogte hebben, namelijk minimaal 5 mm. Bij machines van geringe grootte mag van deze minimumafmeting worden afgeweken.
De CE-markering moet worden aangebracht in de onmiddellijke nabijheid van de naam van de fabrikant of diens gemachtigde, met gebruikmaking van dezelfde techniek.
Wanneer de volledige kwaliteitsborgingsprocedure als bedoeld in artikel 12, lid 3, onder c), en lid 4, onder b), is toegepast, wordt de CE-markering gevolgd door het identificatienummer van de aangemelde instantie.
BIJLAGE IV
Categorieën machines waarvoor een van de in artikel 12, leden 3 en 4, bedoelde procedures moet worden gevolgd
1. Cirkelzagen (eenbladig en meerbladig), voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen of voor de bewerking van vlees en materiaal met gelijkaardige fysieke eigenschappen:
1.1.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een vast tafelblad of vaste werkstukdrager en met manuele toevoer van het werkstuk of met verwijderbare meenemer;
1.2.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een tafelzaagbok of een heen en weer gaande slede die met de hand wordt verplaatst;
1.3.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden) en die bij de constructie zijn uitgerust met een geïntegreerde voedingsinrichting voor de te zagen werkstukken, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd;
```

### eu-machinery-directive-2006-42 p-cc26a72ec76df1a44e5dd6e6 (context by lk-aae3493f-de40-4110-95dc-2a34796fd10b)

```text
—
de documentatie over het kwaliteitssysteem,
—
kwaliteitsrapporten die volgens het aan ontwerpen gewijde gedeelte van het kwaliteitssysteem moeten worden opgemaakt, zoals resultaten van analysen, berekeningen, testen enz.,
—
kwaliteitsrapporten die volgens het aan de fabricage gewijde gedeelte van het kwaliteitssysteem moeten worden opgemaakt, zoals controleverslagen, testgegevens, ijkgegevens, rapporten betreffende de kwalificatie van het betrokken personeel enz.
3.3. De aangemelde instantie verricht periodieke controles om erop toe te zien dat de fabrikant het kwaliteitssysteem handhaaft en toepast; hij verstrekt een controleverslag aan de fabrikant. De periodieke controles moeten zodanig worden gepland dat na elke periode van drie jaar alle onderdelen zijn gecontroleerd.
3.4. De aangemelde instantie kan bovendien onaangekondigde bezoeken brengen aan de fabrikant. Over de noodzaak en frequentie van dergelijke extra bezoeken beslist de aangemelde instantie op basis van een door haar gehanteerd bezoekcontrolesysteem. Hierbij wordt in het bijzonder gelet op:
—
de resultaten van vorige controlebezoeken,
—
de noodzaak erop toe te zien dat corrigerende maatregelen ook daadwerkelijk worden uitgevoerd,
—
in voorkomend geval, aan de goedkeuring van het systeem verbonden speciale voorwaarden,
—
belangrijke wijzigingen in de productieorganisatie, -maatregelen of -technieken.
Bij die bezoeken kan de aangemelde instantie zo nodig testen verrichten of laten verrichten om zich van de goede werking van het kwaliteitssysteem te vergewissen. Zij verstrekt de fabrikant een verslag van het bezoek en, voorzover van toepassing, een testrapport.
4. De fabrikant of zijn gemachtigde houdt gedurende een periode van tien jaar na de laatste fabricagedatum de volgende gegevens ter beschikking van de nationale autoriteiten:
—
de in punt 2.1 bedoelde documentatie,
```

### eu-machinery-directive-2006-42 p-7363ea3b486eefc7ab840cc3 (cited by lk-aae3493f-de40-4110-95dc-2a34796fd10b)

```text
—
de in punt 2.4, derde en vierde alinea, en in de punten 3.3 en 3.4 bedoelde beslissingen en verslagen van de aangemelde instantie.
BIJLAGE XI
Door de lidstaten in acht te nemen minimumcriteria voor de aanmelding van instanties
1. De keuringsinstantie, de directeur ervan en het met de keuring belaste personeel mogen niet de ontwerper, de fabrikant, de leverancier of de installateur zijn van de machines die zij keuren, noch de gemachtigde van een der genoemde personen. Zij mogen bij het ontwerp, de bouw, de verkoop of het onderhoud van deze machines noch rechtstreeks, noch als gemachtigden van de betrokken partijen optreden. Een eventuele uitwisseling van technische informatie tussen fabrikant en keuringsinstantie wordt door deze bepaling niet uitgesloten.
2. De keuringsinstantie en het personeel voeren de keuring met de grootste mate van beroepsintegriteit en technische bekwaamheid uit; zij moeten vrij zijn van elke pressie en beïnvloeding, met name van financiële aard, die hun beoordeling of de uitslagen van hun keuring kan beïnvloeden, inzonderheid van personen of groepen van personen die belang hebben bij de resultaten van de keuring.
3. De keuringsinstantie moet voor iedere categorie machines waarvoor zij is aangemeld, over personeel met toereikende en relevante technische kennis en ervaring beschikken om de beoordeling van de overstemming te kunnen verrichten. Zij moet de nodige middelen hebben om de met de uitvoering van de keuringen verbonden technische en administratieve taken op passende wijze te vervullen; tevens moet zij toegang hebben tot het nodige materieel voor bijzondere keuringen.
4. Het met keuringen belaste personeel moet:
—
een goede technische en beroepsopleiding hebben genoten,
—
een behoorlijke kennis bezitten van de voorschriften betreffende de keuringen die het verricht en voldoende ervaring met deze keuringen hebben,
—
de vereiste bekwaamheid bezitten om op grond van de verrichte keuringen verklaringen, processen-verbaal en rapporten op te stellen.
5. De onafhankelijkheid van het personeel dat met de keuringen is belast, moet zijn gewaarborgd. De bezoldiging van een functionaris mag niet afhangen van het aantal keuringen dat hij verricht, noch van de uitslag van deze keuringen.
6. De keuringsinstantie moet een aansprakelijkheidsverzekering afsluiten, tenzij de wettelijke aansprakelijkheid op basis van het nationale recht door de staat wordt gedekt of de keuringen rechtstreeks door de lidstaat worden verricht.
7. Het personeel van de keuringsinstantie is gebonden aan het beroepsgeheim ten aanzien van al hetgeen het bij de uitoefening van zijn taak in het kader van de richtlijn of van de bepalingen van nationaal recht die daaraan uitvoering geven, ter kennis is gekomen (behalve tegenover de ter zake bevoegde overheidsinstanties van de staat waarin de keuringsinstantie haar werkzaamheden uitoefent).
8. De aangemelde instanties nemen deel aan de coördinerende werkzaamheden. Zij nemen ook rechtstreeks deel aan of zijn vertegenwoordigd in het overleg betreffende de Europese normalisatie, of zorgen ervoor dat zij van de toepasselijke normen op de hoogte zijn.
9. De lidstaten kunnen alle maatregelen treffen die zij noodzakelijk achten om ervoor te zorgen dat, wanneer de activiteiten van een aangemelde instantie worden beëindigd, de dossiers van de cliënten van die instantie aan een andere instantie worden overgedragen of ter beschikking worden gesteld van de lidstaat die de instantie heeft aangemeld.
BIJLAGE XII
```

### eu-machinery-directive-2006-42 p-99340c5c71b046da9c50a10e (context by lk-aae3493f-de40-4110-95dc-2a34796fd10b)

```text
Concordantietabel ( 12 )
Richtlijn 98/37/EG
Deze richtlijn
```

### eu-machinery-directive-2006-42 p-9013f8c77a19a98c1a4d2aba (context by lk-fce67f7f-e3ec-445a-93da-0a37a64fc7c9)

```text
1.4.
zaagmachines waarvan het zaagblad (de zaagbladen) tijdens het zagen beweegbaar is (zijn), uitgerust met een mechanisch beweegbaar blad, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd.
2. Vlakschaafmachines met handmatige toevoer voor houtbewerking.
3. Eenzijdige schaafmachines met geïntegreerde voeding, met handmatige toevoer en/of afvoer voor houtbewerking.
4. Lintzagen van het volgende type, met handmatige toevoer en/of afvoer voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen of voor de bewerking van vlees en materialen met gelijkaardige fysieke eigenschappen:
4.1.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een vast(e) of heen en weer gaand(e) tafelblad of werkstukdrager;
4.2.
zaagmachines waarvan het zaagblad op een heen en weer gaande slede is gemonteerd.
5. Gecombineerde machines van de in de punten 1 tot en met 4 en 7 bedoelde typen voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen.
6. Pennenbanken met verschillende spillen met handmatige toevoer voor houtbewerking.
7. Freesmachines met verticale as, met handmatige toevoer, voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen.
8. Draagbare kettingzaagmachines voor houtbewerking.
9. Persen, met inbegrip van buigmachines, voor koude metaalbewerking, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd en de beweegbare werktuigen een slaglengte kunnen hebben van meer dan 6 mm en een snelheid van meer dan 30 mm/s.
10. Machines voor het spuitgieten en persen van kunststoffen met handmatige toevoer of afvoer van het materiaal.
11. Machines voor het spuitgieten en persen van rubber met handmatige toevoer of afvoer van het materiaal.
12. Machines voor ondergrondse werkzaamheden van de volgende typen:
12.1.
locomotieven en remwagens;
12.2.
```

