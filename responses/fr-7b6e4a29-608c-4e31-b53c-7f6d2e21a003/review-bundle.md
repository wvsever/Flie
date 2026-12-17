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
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.4,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380005

- inputSha256: `a0ed8cbf03d9f741a84dcf585b4fcc2d7874865917c2a8097672966ee27598d0`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-a926786f8325bec131cafe8b (context), eu-tachograph-regulation-165-2014/p-867b8a6f4df417b780a7e239 (cited), eu-tachograph-regulation-165-2014/p-167903e1d69a36a3181d4aac (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380005","kind":"obligation","title":"Tachograph data reliability and integrity","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-867b8a6f4df417b780a7e239","quote":"precieze en betrouwbare gegevens registreren met betrekking tot de bestuurder, de bestuurdersactiviteiten en het voertuig;"},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-867b8a6f4df417b780a7e239","quote":"veilig zijn, zodat met name de integriteit en de herkomst van de bron van de gegevens die geregistreerd worden door en verkregen zijn van voertuigunits en bewegingssensoren, worden gewaarborgd;"}],"actor":{"text":"Tachograph and tachograph card designers","evidenceIds":["e1","e2"]},"action":{"text":"Record precise and reliable driver, activity and vehicle data and ensure security protecting integrity and origin of data recorded by and obtained from vehicle units and motion sensors.","evidenceIds":["e1","e2"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Definitions and manufacturer/authority requirements are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380006

- inputSha256: `fae01f19f25d9599fce577876ea3c700bf5acdaff8c8f43a07f2bb7bacdd706c`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-a926786f8325bec131cafe8b (context), eu-tachograph-regulation-165-2014/p-867b8a6f4df417b780a7e239 (cited), eu-tachograph-regulation-165-2014/p-167903e1d69a36a3181d4aac (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380006","kind":"obligation","title":"Tachograph storage and interoperability","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-867b8a6f4df417b780a7e239","quote":"interoperabel zijn zoals tussen de verschillende generaties van voertuigunits en tachograafkaarten;"},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-867b8a6f4df417b780a7e239","quote":"beschikken over voldoende geheugencapaciteit om alle gegevens op te slaan die krachtens deze verordening vereist zijn;"}],"actor":{"text":"Tachograph and tachograph card designers","evidenceIds":["e1","e2"]},"action":{"text":"Ensure interoperability across generations of vehicle units and cards and adequate memory capacity for all data required under the regulation.","evidenceIds":["e1","e2"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Definitions and manufacturer/authority requirements are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380008

- inputSha256: `bdaf04d8e61442d64726ce3509d305ed67183d68c7f6ea07bc4c1ddc8d2232fe`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-1bdee9ecbb511e02af69bfd2 (context), eu-tachograph-regulation-165-2014/p-94baddaa0727533b62f85bb8 (cited), eu-tachograph-regulation-165-2014/p-f8dd934d8f39f7ccd909d402 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380008","kind":"prohibition","title":"Smart tachograph implementing act additional data limitation","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-94baddaa0727533b62f85bb8","quote":"Om te waarborgen dat de slimme tachografen voldoen aan de beginselen en vereisten van deze verordening stelt de Commissie, via uitvoeringshandelingen, gedetailleerde bepalingen vast die nodig zijn voor de eenvormige uitvoering van de artikelen 8, 9 en 10, maar geen bepalingen die de registratie van aanvullende gegevens door de tachograaf mogelijk maken."}],"actor":{"text":"European Commission","evidenceIds":["e1"]},"action":{"text":"Adopt detailed implementing provisions for uniform application of Articles 8 to 10 without permitting recording of additional data by tachographs.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Definitions and manufacturer/authority requirements are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000d

- inputSha256: `2d7fe6fb793d686a0323e0dfe22afc5ca7be182401efdc2172d952005698888c`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-9fc0ba07788400debe2d6fb0 (context), eu-tachograph-regulation-165-2014/p-8ffa119d9a968ce37c238e3c (cited), eu-tachograph-regulation-165-2014/p-e8627aa1fc6d1f47fd89eb40 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000d","kind":"obligation","title":"Tachograph infringement penalty framework","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-8ffa119d9a968ce37c238e3c","quote":"De lidstaten stellen overeenkomstig hun nationale grondwettelijke bepalingen voorschriften vast betreffende de sancties die aan inbreuken op deze verordening worden verbonden, en nemen alle nodige maatregelen om te waarborgen dat deze sancties worden toegepast. De sancties moeten doeltreffend, evenredig, afschrikkend en niet-discriminerend zijn, en moeten beantwoorden aan de bij Richtlijn 2006/22/EG bepaalde classificatie van inbreuken."}],"actor":{"text":"Member States","evidenceIds":["e1"]},"action":{"text":"Establish and enforce penalties that are effective, proportionate, dissuasive, nondiscriminatory and conform to the infringement classification of Directive 2006/22/EC.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Definitions and manufacturer/authority requirements are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a90001

- inputSha256: `4c72aa2a34807f9e78f69170c5685b56235f2ea410b2098adc47257d3a0093e4`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-8ffa119d9a968ce37c238e3c (context), eu-tachograph-regulation-165-2014/p-e8627aa1fc6d1f47fd89eb40 (cited), eu-tachograph-regulation-165-2014/p-5dc3c391eb285135cc8fd057 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a90001","kind":"reference","title":"Tachograph implementing act examination procedure","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-e8627aa1fc6d1f47fd89eb40","quote":"Wanneer naar dit lid wordt verwezen, is artikel 5 van Verordening (EU) nr. 182/2011 van toepassing."}],"actor":{"text":"European Commission","evidenceIds":["e1"]},"action":{"text":"Where Article 42(3) is referenced, apply Article 5 of Regulation 182/2011.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, applicable equipment, vehicle scope, transitional provisions, national procedures and referenced sections. Technical equipment and authority duties are not automatically fleet-operator obligations.","Read Article 42(3) in context.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000e

- inputSha256: `6c1ca4dbec308c0862fefa64f024ca5001d10967d353ed33e1ab646c0cb4173a`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-ff2bc5dac5ce1c032df8a00d (context), eu-tachograph-regulation-165-2014/p-45522c1f0b3bde9c5fcead37 (cited), eu-tachograph-regulation-165-2014/p-90dd84d4cc11028c794cfc7b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000e","kind":"obligation","title":"Tachograph approval mark durability","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-45522c1f0b3bde9c5fcead37","quote":"2. Het goedkeuringsmerk wordt op de opschriftenplaat van elk apparaat, op elk registratieblad en op elke tachograafkaart aangebracht. Het moet onuitwisbaar zijn en steeds goed leesbaar blijven."}],"actor":{"text":"Tachograph and recording media manufacturer","evidenceIds":["e1"]},"action":{"text":"Apply an indelible and permanently legible approval mark to the device identification plate, each record sheet and each tachograph card.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, applicable equipment, vehicle scope, transitional provisions, national procedures and referenced sections. Technical equipment and authority duties are not automatically fleet-operator obligations.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890005

- inputSha256: `c3057f6c3f743e4c21f6bfb4302294e41b8e89ddb77daf4dcfa6ed5c86e2bf2f`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-d7d68972740e6f35d537b5ca (context), eu-tachograph-regulation-165-2014/p-be308ffb30f4cdad8ff852ce (cited), eu-tachograph-regulation-165-2014/p-8e08b05015801ad6f558a902 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890005","kind":"obligation","title":"Satellite positioning service for tachographs","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-be308ffb30f4cdad8ff852ce","quote":"De aansluiting van de tachograaf op een positioneringssysteem op basis van satellietnavigatie als bedoeld in lid 1, geschiedt alleen op systemen die kosteloos positionering aanbieden."}],"actor":{"text":"Tachograph equipment","evidenceIds":["e1"]},"action":{"text":"Connect only to satellite navigation positioning systems offering positioning free of charge.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Equipment/manufacturer/authority duties are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890006

- inputSha256: `af9e8efdfd830e89fe621221992d046a9a3abafcb388022b979b5a1273f2d9ea`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-d7d68972740e6f35d537b5ca (context), eu-tachograph-regulation-165-2014/p-be308ffb30f4cdad8ff852ce (cited), eu-tachograph-regulation-165-2014/p-8e08b05015801ad6f558a902 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890006","kind":"prohibition","title":"Tachograph permanent location data limitation","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-be308ffb30f4cdad8ff852ce","quote":"In de tachograaf worden geen andere positiegegevens permanent opgeslagen dan die, voor zover mogelijk, zijn uitgedrukt in de geografische coördinaten van de plaatsen zoals bedoeld in lid 1."}],"actor":{"text":"Tachograph equipment","evidenceIds":["e1"]},"action":{"text":"Do not permanently retain other position data than the positions specified in Article 8(1), expressed where possible as geographic coordinates.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Equipment/manufacturer/authority duties are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890008

- inputSha256: `b780060035f74f5c3385d46ec459923da2084cdc086a31a9a3ccb4c5fdcc5a17`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-f8dd934d8f39f7ccd909d402 (context), eu-tachograph-regulation-165-2014/p-4f16e419cb1c7ee76098a6f3 (cited), eu-tachograph-regulation-165-2014/p-dd3ebe1d6e86d9982aa0dfd3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890008","kind":"obligation","title":"Prior notice of tachograph product changes","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-4f16e419cb1c7ee76098a6f3","quote":"De autoriteit die de typegoedkeuring voor het apparaat heeft verleend, moet voorafgaande aan de toepassing daarvan op de hoogte worden gesteld van elke wijziging in de software of hardware van de tachograaf of in de aard van de voor de fabricage gebruikte materialen. Die autoriteit moet de verlenging van de typegoedkeuring aan de fabrikant bevestigen of kan een actualisering of een bevestiging van de relevante functie-, veiligheids- en/of interoperabiliteitscertificaten eisen."}],"actor":{"text":"Tachograph manufacturer","evidenceIds":["e1"]},"action":{"text":"Notify approving authority before applying any software, hardware or manufacturing material changes; authority confirms extension or may require renewed or confirmed relevant certificates.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Equipment/manufacturer/authority duties are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000a

- inputSha256: `c1bcea1e3e50f03867a6148b012c0da1a99a203e6fef424e1cd0b53507e52803`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-9b32640bb1a85ab643bd6d48 (context), eu-tachograph-regulation-165-2014/p-cd6fd9aa815113bafdbb4531 (cited), eu-tachograph-regulation-165-2014/p-bc3c3ecdbbd73986fa61c972 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000a","kind":"obligation","title":"Tachograph product lifecycle security testing","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-cd6fd9aa815113bafdbb4531","quote":"De fabrikant ontwerpt, test en controleert de geproduceerde voertuigunits, bewegingssensoren en tachograafkaarten dusdanig dat eventuele zwakke punten, in alle fasen van de levensduur van het product, worden opgespoord en mogelijk misbruik daarvan wordt voorkomen en bestreden. De frequentie van de testen, die ten minste eenmaal om de twee jaar worden uitgevoerd, wordt vastgesteld door de lidstaat die het goedkeuringscertificaat heeft verleend."}],"actor":{"text":"Manufacturer of vehicle units, motion sensors and tachograph cards","evidenceIds":["e1"]},"action":{"text":"Design, test and control products to identify vulnerabilities throughout their lifecycle and prevent misuse. The approving Member State sets testing frequency, at least once every two years.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Equipment/manufacturer/authority duties are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-tachograph-regulation-165-2014 p-a926786f8325bec131cafe8b (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380005, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380006)

```text
4 bis.
Uiterlijk vier jaar na de inwerkingtreding van de in artikel 11, tweede alinea, genoemde gedetailleerde bepalingen, worden voertuigen uitgerust met een slimme tachograaf die voldoet aan bijlage I C bij Uitvoeringsverordening (EU) 2016/799 van de Commissie ( 10 ), die in een andere lidstaat dan de lidstaat van inschrijving worden gebruikt, voorzien van een slimme tachograaf zoals bepaald in de artikelen 8, 9 en 10 van deze verordening.
▼B
5.
De lidstaten kunnen met betrekking tot binnenlands vervoer de installatie en het gebruik van tachografen in overeenstemming met deze verordening verplicht stellen in alle voertuigen waarvoor hun installatie en het gebruik daarvan niet op een andere wijze op grond van lid 1 verplicht is.
```

### eu-tachograph-regulation-165-2014 p-867b8a6f4df417b780a7e239 (cited by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380005, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380006)

```text
Artikel 4
Vereisten en te registreren gegevens
1.
Tachografen, inclusief externe componenten, tachograafkaarten en registratiebladen moeten, met het oog op de correcte toepassing van deze verordening, aan strenge technische en andere voorschriften voldoen.
2.
Tachografen en tachograafkaarten moeten aan de volgende vereisten voldoen:
—
precieze en betrouwbare gegevens registreren met betrekking tot de bestuurder, de bestuurdersactiviteiten en het voertuig;
—
veilig zijn, zodat met name de integriteit en de herkomst van de bron van de gegevens die geregistreerd worden door en verkregen zijn van voertuigunits en bewegingssensoren, worden gewaarborgd;
—
interoperabel zijn zoals tussen de verschillende generaties van voertuigunits en tachograafkaarten;
—
efficiënte verificatie mogelijk maken of deze verordening en andere toepasselijke rechtshandelingen worden nageleefd;
▼M1
—
beschikken over voldoende geheugencapaciteit om alle gegevens op te slaan die krachtens deze verordening vereist zijn;
▼B
—
gebruikersvriendelijk zijn.
```

### eu-tachograph-regulation-165-2014 p-167903e1d69a36a3181d4aac (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380005, lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380006)

```text
3.
Digitale tachografen registreren de volgende gegevens:
a)
de afgelegde afstand, en de snelheid van het voertuig;
b)
tijd;
c)
positioneringspunten zoals bedoeld in artikel 8, lid 1;
d)
de identiteit van de bestuurder;
e)
de activiteit van de bestuurder;
f)
gegevens over controle, kalibratie en reparatie van de tachograaf, onder meer de identiteit van de werkplaats;
g)
voorvallen en fouten.
4.
Analoge tachografen registreren ten minste de gegevens bedoeld in lid 3, punten a), b) en e).
5.
Toegang tot de op de tachograaf en de tachograaf opgeslagen gegevens mag te allen tijde worden verleend aan:
```

### eu-tachograph-regulation-165-2014 p-1bdee9ecbb511e02af69bfd2 (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380008)

```text
Artikel 10
Interface met intelligente vervoerssystemen
Tachografen van voertuigen die voor het eerst worden geregistreerd 36 maanden na de inwerkingtreding van de gedetailleerde bepalingen, bedoeld in artikel 11, mogen worden uitgerust met een gestandaardiseerde interface die gebruik in operationele modus van de door de tachograaf geregistreerde of verstrekte gegevens door een extern apparaat mogelijk maakt, mits aan de volgende voorwaarden is voldaan:
a)
de interface doet geen afbreuk aan de authenticiteit en de integriteit van de gegevens van de tachograaf;
b)
de interface voldoet aan de gedetailleerde bepalingen in artikel 11;
c)
het externe apparaat dat is aangesloten op de interface krijgt alleen toegang tot de persoonsgegevens, inclusief positioneringsgegevens, na verifieerbare toestemming van de bestuurder op wie de gegevens betrekking hebben.
▼M1
Tachografen van voertuigen die voor het eerst in een lidstaat worden ingeschreven meer dan twee jaar na de inwerkingtreding van de in artikel 11, tweede alinea, bedoelde gedetailleerde bepalingen, worden uitgerust met de in lid 1 bedoelde interface.
▼B
```

### eu-tachograph-regulation-165-2014 p-94baddaa0727533b62f85bb8 (cited by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380008)

```text
Artikel 11
Gedetailleerde bepalingen voor de slimme tachograaf
▼M1
Om te waarborgen dat de slimme tachografen voldoen aan de beginselen en vereisten van deze verordening stelt de Commissie, via uitvoeringshandelingen, gedetailleerde bepalingen vast die nodig zijn voor de eenvormige uitvoering van de artikelen 8, 9 en 10, maar geen bepalingen die de registratie van aanvullende gegevens door de tachograaf mogelijk maken.
Uiterlijk 21 augustus 2021 stelt de Commissie uitvoeringshandelingen vast met gedetailleerde bepalingen voor de eenvormige toepassing van de verplichting om te zorgen voor de registratie en de opslag van gegevens in verband met elke grensoverschrijding van het voertuig en activiteiten als bedoeld in artikel 8, lid 1, tweede en derde streepje, en in artikel 8, lid 1, tweede alinea.
Uiterlijk 21 februari 2022 stelt de Commissie uitvoeringshandelingen vast met gedetailleerde bepalingen die nodig zijn voor de eenvormige toepassing van voorschriften inzake gegevens en functies, met inbegrip van de artikelen 8, 9 en 10 van deze verordening, en de installatie van tachografen voor voertuigen als bedoeld in artikel 2, lid 1, onder a bis), van Verordening (EG) nr. 561/2006.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 42, lid 3, bedoelde onderzoeksprocedure.
Voor de gedetailleerde bepalingen als bedoeld in de eerste, tweede en derde alinea’s van dit artikel geldt:
▼B
a)
met betrekking tot de uitvoering van de in dit hoofdstuk genoemde functies van de slimme tachograaf, moeten zij de noodzakelijke vereisten bevatten om de veiligheid, nauwkeurigheid en betrouwbaarheid te waarborgen van de gegevens die aan de tachograaf worden geleverd door de satellietpositioneringsdienst en de technologie voor communicatie op afstand, bedoeld in de artikelen 8 en 9;
b)
zij moeten de verschillende voorwaarden en vereisten specificeren voor de satellietpositioneringsdienst en de technologie voor communicatie op afstand, bedoeld in de artikelen 8 en 9, die zich in of buiten de tachograaf moeten bevinden, en als ze zich buiten de tachograaf bevinden, moeten zij de voorwaarden voor het gebruik van het satellietpositioneringssignaal als tweede bewegingssensor specificeren;
c)
ze moeten de noodzakelijke normen specificeren voor de in artikel 10 bedoelde interface. Die normen kunnen een bepaling omvatten over de verdeling van toegangsrechten voor bestuurders, werkplaatsen en vervoersondernemingen, en controlerollen voor de door de tachograaf geregistreerde gegevens, welke controlerollen gebaseerd zijn op een authenticatie-/toestemmingsmechanisme voor de interface, zoals een certificaat voor ieder toegangsniveau, afhankelijk van de technische haalbaarheid daarvan.
HOOFDSTUK III
TYPEGOEDKEURING
```

### eu-tachograph-regulation-165-2014 p-f8dd934d8f39f7ccd909d402 (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380008, lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890008)

```text
Artikel 12
Verzoeken
1.
De fabrikant of zijn agent dient de aanvraag voor typegoedkeuring van een voertuigunit, bewegingssensor, modelregistratieblad of tachograafkaart in bij de typegoedkeuringsautoriteiten die elke lidstaat daartoe heeft ingesteld.
2.
De lidstaten delen de naam en de contactgegevens van de in lid 1 bedoelde aangewezen autoriteiten tegen 2 maart 2015 mee aan de Commissie, en stelt vervolgens indien nodig, aanpassingen, vast. De Commissie publiceert een lijst van de voor de typegoedkeuring aangewezen autoriteiten op haar website en houdt deze lijst bij.
3.
De aanvraag voor een typegoedkeuring gaat vergezeld van de gepaste specificaties, onder meer de noodzakelijke informatie over de verzegelingen, en het beveiligings-, het functionele en het interoperabiliteitscertificaat. Het beveiligingscertificaat wordt afgegeven door een door de Commissie aangewezen erkende certificeringsautoriteit.
Functionele certificaten worden aan de fabrikant uitgereikt door de autoriteit die de typegoedkeuring doet.
Het interoperabiliteitscertificaat wordt in opdracht en onder verantwoordelijkheid van de Commissie door een enkel laboratorium uitgereikt.
4.
Met betrekking tot tachografen, de relevante onderdelen ervan, en tachograafkaarten geldt het volgende:
a)
het veiligheidscertificaat certificeert voor de voertuigunit, tachograafkaarten, bewegingssensor en aansluiting op de GNSS-ontvanger wanneer de GNSS niet in de voertuigunits zit:
i)
naleving van de veiligheidsdoelstellingen;
ii)
uitvoering van onderstaande veiligheidsfuncties: identificatie en authenticatie, toestemming, vertrouwelijkheid, verantwoording, integriteit, audit, nauwkeurigheid en betrouwbaarheid van de dienst;
b)
het functionele certificaat certificeert dat het geteste apparaat voldoet aan de nodige vereisten op het gebied van verrichte functies, milieukenmerken, kenmerken inzake elektromagnetische compatibiliteit, naleving van fysieke vereisten en andere geldende normen;
```

### eu-tachograph-regulation-165-2014 p-9fc0ba07788400debe2d6fb0 (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000d)

```text
Artikel 40
Wederzijdse bijstand
De lidstaten verlenen elkaar medewerking bij de toepassing van deze verordening en bij de controle op de naleving ervan.
De bevoegde autoriteiten van de lidstaten sturen, in het bijzonder, elkaar regelmatig in het kader van die wederzijdse bijstand alle beschikbare informatie met betrekking tot inbreuken op deze verordening door installateurs en werkplaatsen, de soorten manipulatie en de sancties die voor dergelijke inbreuken worden opgelegd.
```

### eu-tachograph-regulation-165-2014 p-8ffa119d9a968ce37c238e3c (cited by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000d, lk-52d7f63b-13ac-49e2-b1e4-8cf053a90001)

```text
Artikel 41
Sancties
1.
De lidstaten stellen overeenkomstig hun nationale grondwettelijke bepalingen voorschriften vast betreffende de sancties die aan inbreuken op deze verordening worden verbonden, en nemen alle nodige maatregelen om te waarborgen dat deze sancties worden toegepast. De sancties moeten doeltreffend, evenredig, afschrikkend en niet-discriminerend zijn, en moeten beantwoorden aan de bij Richtlijn 2006/22/EG bepaalde classificatie van inbreuken.
2.
De lidstaten stellen de Commissie uiterlijk op 2 maart 2016 in kennis van deze maatregelen en de voorgeschreven sancties. Zij stellen de Commissie in kennis van alle daaropvolgende wijzigingen van die maatregelen.
HOOFDSTUK VIII
SLOTBEPALINGEN
```

### eu-tachograph-regulation-165-2014 p-e8627aa1fc6d1f47fd89eb40 (cited by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd38000d, lk-52d7f63b-13ac-49e2-b1e4-8cf053a90001)

```text
Artikel 42
Comité
1.
De Commissie wordt bijgestaan door een comité. Dit comité is een comité in de zin van Verordening (EU) nr. 182/2011.
2.
Wanneer naar dit lid wordt verwezen, is artikel 4 van Verordening (EU) nr. 182/2011 van toepassing.
3.
Wanneer naar dit lid wordt verwezen, is artikel 5 van Verordening (EU) nr. 182/2011 van toepassing.
Wanneer het comité geen advies uitbrengt, stelt de Commissie de ontwerpuitvoeringshandeling niet vast en is artikel 5, lid 4, derde alinea, van Verordening (EU) nr. 182/2011 van toepassing.
Wanneer het advies van het comité via een schriftelijke procedure dient te worden verkregen, wordt die procedure zonder gevolg beëindigd indien, binnen de termijn voor het uitbrengen van het advies, de voorzitter van het comité daartoe besluit of een gewone meerderheid van de leden van het comité daarom verzoekt.
```

### eu-tachograph-regulation-165-2014 p-5dc3c391eb285135cc8fd057 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90001)

```text
Artikel 43
Tachograafforum
1.
Ter ondersteuning van het overleg over de technische aspecten van tachografen wordt een tachograafforum opgezet tussen deskundigen van de lidstaten, leden van het Comité bedoeld in artikel 42 en deskundigen uit derde landen die de tachograaf gebruiken in het kader van de AETR-overeenkomst.
2.
De lidstaten vaardigen de deskundigen van het in artikel 42 bedoelde comité als deskundige naar het tachograafforum af.
3.
Het tachograafforum staat open voor deelname door deskundigen van belanghebbende derde landen die partijen bij de AETR-overeenkomst zijn.
4.
Belanghebbenden, vertegenwoordigers van voertuigfabrikanten, tachograaffabrikanten, sociale partners en de Europese toezichthouder voor gegevensbescherming worden uitgenodigd voor het tachograafforum.
5.
Het tachograafforum stelt zijn reglement van orde vast.
6.
Het tachograafforum komt ten minste eenmaal per jaar bijeen.
```

### eu-tachograph-regulation-165-2014 p-ff2bc5dac5ce1c032df8a00d (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000e)

```text
4,
Oostenrijk
12,
Polen
20,
Portugal
21,
Roemenië
19,
Slovenië
26,
Slowakije
27,
Finland
17,
Zweden
5,
Verenigd Koninkrijk
11,
en
```

### eu-tachograph-regulation-165-2014 p-45522c1f0b3bde9c5fcead37 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000e)

```text
b)
een goedkeuringsnummer, dat overeenstemt met het nummer op het goedkeuringscertificaat dat is opgesteld voor het model van het controleapparaat of van het registratieblad of van het nummer van een tachograafkaart, en aangebracht in een willekeurige stand in de nabijheid van die rechthoek.
2. Het goedkeuringsmerk wordt op de opschriftenplaat van elk apparaat, op elk registratieblad en op elke tachograafkaart aangebracht. Het moet onuitwisbaar zijn en steeds goed leesbaar blijven.
3. De afmetingen van het hierna weergegeven goedkeuringsmerk worden in millimeters uitgedrukt; deze afmetingen zijn minimumafmetingen. De verhoudingen tussen de afmetingen moeten in acht worden genomen ( 13 )
II. GOEDKEURINGSCERTIFICAAT VOOR ANALOGE TACHOGRAFEN
Een lidstaat die de goedkeuring heeft afgegeven, verleent de aanvrager een goedkeuringsformulier volgens onderstaand model. Voor de mededeling aan de overige lidstaten van afgegeven goedkeuringen of eventuele intrekkingen gebruikt elke lidstaat kopieën van dat certificaat.
GOEDKEURINGSCERTIFICAAT
Naam van de bevoegde instantie …
Kennisgeving inzake ( 14 )
—
goedkeuring van een type controleapparaat
—
intrekking van de goedkeuring van een type controleapparaat
—
goedkeuring van een modelregistratieblad
—
intrekking van de goedkeuring van een modelregistratieblad
…
Goedkeuringsnr. …
1. Fabrieks- of handelsmerk …
```

### eu-tachograph-regulation-165-2014 p-90dd84d4cc11028c794cfc7b (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000e)

```text
2. Benaming van een type of model …
3. Naam van de fabrikant …
4. Adres van de fabrikant …
5. Ter goedkeuring aangeboden op …
6. Getest in …
7. Datum en nummer van de test(en) …
8. Datum van de goedkeuring …
9. Datum van de intrekking der goedkeuring …
10. Types van het controleapparaat of de controleapparaten waarop het blad moet worden gebruikt …
11. Plaats …
12. Datum …
13. Bijgevoegde beschrijvende documenten …
14. Opmerkingen (inclusief de plaats van de verzegelingen indien van toepassing)
…
(Handtekening)
III. GOEDKEURINGSCERTIFICAAT VOOR DIGITALE TACHOGRAFEN
Een lidstaat die de goedkeuring heeft afgegeven, verleent de aanvrager een goedkeuringscertificaat volgens onderstaand model. Voor de mededeling aan de overige lidstaten van afgegeven goedkeuringen of eventuele intrekkingen gebruikt elke lidstaat kopieën van dat certificaat.
GOEDKEURINGSCERTIFICAAT VOOR DIGITALE TACHOGRAFEN
Naam van de bevoegde instantie …
Kennisgeving inzake ( 15 )
```

### eu-tachograph-regulation-165-2014 p-d7d68972740e6f35d537b5ca (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890005, lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890006)

```text
Artikel 8
Registratie van de positie van het voertuig op bepaalde momenten tijdens de dagelijkse werktijd
▼M1
1.
Ten behoeve van de controle op de naleving van de wetgeving in kwestie wordt de positie van het voertuig automatisch geregistreerd op onderstaande plaatsen of op de dichtstbijzijnde plaats waar er een satellietsignaal is:
—
de plaats van het begin van de dagelijkse werktijd;
—
telkens wanneer het voertuig de grens van een lidstaat overschrijdt;
—
telkens wanneer laad- of losactiviteiten met betrekking tot het voertuig worden verricht;
—
om de drie uur bij elkaar opgetelde rijtijd, en
—
de plaats van het einde van de dagelijkse werktijd.
Om de controle op de naleving door de controleautoriteiten te vergemakkelijken, registreert de slimme tachograaf ook of het voertuig voor goederen- of personenvervoer is gebruikt, overeenkomstig Verordening (EG) nr. 561/2006.
Daartoe worden voertuigen die voor het eerst worden geregistreerd 36 maanden na de inwerkingtreding van de gedetailleerde bepalingen als bedoeld in lid 1, uitgerust met een tachograaf die verbonden is met een positioneringsysteem op basis van satellietnavigatie.
De in de eerste alinea, tweede en derde streepje, en in de tweede alinea bedoelde registratie van de grensoverschrijding en extra activiteiten geldt echter voor voertuigen die in een lidstaat voor het eerst werden ingeschreven meer dan twee jaar na de inwerkingtreding van de in artikel 11, eerste alinea, tweede zin, bedoelde gedetailleerde bepalingen, onverminderd de verplichting bepaalde voertuigen overeenkomstig artikel 3, lid 4, achteraf van een tachograaf te voorzien.
▼B
2.
```

### eu-tachograph-regulation-165-2014 p-be308ffb30f4cdad8ff852ce (cited by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890005, lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890006)

```text
De aansluiting van de tachograaf op een positioneringssysteem op basis van satellietnavigatie als bedoeld in lid 1, geschiedt alleen op systemen die kosteloos positionering aanbieden. In de tachograaf worden geen andere positiegegevens permanent opgeslagen dan die, voor zover mogelijk, zijn uitgedrukt in de geografische coördinaten van de plaatsen zoals bedoeld in lid 1. Positiegegevens die tijdelijk moeten worden opgeslagen ten behoeve van de automatische registratie van de punten, bedoeld in lid 1, of die de informatie van de bewegingssensor moeten bevestigen, zijn voor geen enkele gebruiker toegankelijk en worden automatisch gewist zodra zijn niet meer voor die doelen nodig zijn.
```

### eu-tachograph-regulation-165-2014 p-8e08b05015801ad6f558a902 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890005, lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890006)

```text
Artikel 9
Vroegtijdige detectie op afstand van manipulatie of misbruik
1.
Met het oog op gerichte controles langs de weg door de bevoegde controleautoriteiten, kunnen tachografen die worden geïnstalleerd in voertuigen die voor het eerst worden geregistreerd 36 maanden na de inwerkingtreding van de gedetailleerde bepalingen, bedoeld in artikel 11, gegevens uitwisselen met die autoriteiten terwijl het voertuig aan het rijden is.
▼M1
2.
Drie jaar na de inwerkingtreding van de in artikel 11, eerste alinea, bedoelde gedetailleerde bepalingen, rusten de lidstaten hun controleautoriteiten in passende mate uit met apparatuur voor vroegtijdige detectie op afstand die noodzakelijk is om de in dit artikel bedoelde gegevensoverdracht mogelijk te maken, met inachtneming van hun specifieke handhavingsvoorschriften en -strategieën. Tot die tijd mogen de lidstaten beslissen of zij hun controleautoriteiten met dergelijke apparatuur voor vroegtijdige detectie op afstand uitrusten.
3.
De in lid 1 bedoelde communicatieverbinding met de tachograaf wordt uitsluitend tot stand gebracht door toedoen van het apparaat van de controleautoriteiten. Het apparaat wordt beveiligd om de gegevensintegriteit en de legitimatie van het registratie- en controleapparaat te garanderen. De toegang tot de uitgewisselde gegevens wordt beperkt tot controleautoriteiten die gemachtigd zijn inbreuken op de in artikel 7, lid 1, vermelde rechtshandelingen van de Unie en deze verordening te controleren, en tot werkplaatsen voor zover het noodzakelijk is te controleren of de tachograaf goed functioneert.
▼B
4.
Tijdens de communicatie worden uitsluitend gegevens uitgewisseld die nodig zijn voor gerichte wegcontrole van voertuigen met een tachograaf ten aanzien waarvan het vermoeden van manipulatie of misbruik bestaat. Die gegevens hebben betrekking op de volgende voorvallen of gegevens die door de tachograaf zijn geregistreerd:
—
de meest recente inbreuk op de beveiliging,
—
de langste stroomstoring,
—
fout in de sensor,
—
fout in de bewegingsgegevens,
```

### eu-tachograph-regulation-165-2014 p-4f16e419cb1c7ee76098a6f3 (cited by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890008)

```text
c)
het interoperabiliteitscertificaat certificeert dat het geteste apparaat volledig interoperabel is met de noodzakelijke modellen tachografen of tachograafkaarten.
5.
De autoriteit die de typegoedkeuring voor het apparaat heeft verleend, moet voorafgaande aan de toepassing daarvan op de hoogte worden gesteld van elke wijziging in de software of hardware van de tachograaf of in de aard van de voor de fabricage gebruikte materialen. Die autoriteit moet de verlenging van de typegoedkeuring aan de fabrikant bevestigen of kan een actualisering of een bevestiging van de relevante functie-, veiligheids- en/of interoperabiliteitscertificaten eisen.
6.
Voor een gegeven type van voertuigunit, bewegingssensor, modelregistratieblad of tachograafkaart kan slechts in één lidstaat een aanvraag worden ingediend.
7.
De Commissie stelt, via uitvoeringshandelingen, de gedetailleerde bepalingen voor de uniforme toepassing van dit artikel vast. Die uitvoeringshandelingen worden volgens de in artikel 42, lid 3, bedoelde onderzoeksprocedure vastgesteld.
```

### eu-tachograph-regulation-165-2014 p-dd3ebe1d6e86d9982aa0dfd3 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890008)

```text
Artikel 13
Verlenen van typegoedkeuring
Een lidstaat verleent de typegoedkeuring voor elk type voertuigunit, bewegingssensor, modelregistratieblad of tachograafkaart dat aan de voorschriften van de artikelen 4 en 11 voldoet, op voorwaarde dat de lidstaat in de gelegenheid is geweest om te controleren of de productie overeenkomt met het goedgekeurde type.
Wijzigingen van of toevoegingen aan een goedgekeurd model zijn onderworpen aan een aanvullende typegoedkeuring door de lidstaat die de eerste typegoedkeuring heeft verleend.
```

### eu-tachograph-regulation-165-2014 p-9b32640bb1a85ab643bd6d48 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000a)

```text
Artikel 19
Erkenning van tachografen waarvoor een typegoedkeuring is verleend
De lidstaten mogen de inschrijving niet weigeren en het in het verkeer brengen of het gebruik van voertuigen, voorzien van een tachograaf, niet verbieden om redenen die verband houden met het apparaat indien dit is voorzien van het typegoedkeuringsmerk, bedoeld in artikel 14, en van het installatieplaatje, bedoeld in artikel 22, lid 4.
```

### eu-tachograph-regulation-165-2014 p-cd6fd9aa815113bafdbb4531 (cited by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000a)

```text
Artikel 20
Veiligheid
1.
De fabrikant ontwerpt, test en controleert de geproduceerde voertuigunits, bewegingssensoren en tachograafkaarten dusdanig dat eventuele zwakke punten, in alle fasen van de levensduur van het product, worden opgespoord en mogelijk misbruik daarvan wordt voorkomen en bestreden. De frequentie van de testen, die ten minste eenmaal om de twee jaar worden uitgevoerd, wordt vastgesteld door de lidstaat die het goedkeuringscertificaat heeft verleend.
2.
Hiertoe dienen fabrikanten bij de in artikel 12, lid 3, bedoelde certificeringsautoriteit, de voor een kwetsbaarheidsanalyse benodigde documentatie in.
3.
Voor de toepassing van lid 1 voert de in artikel 12, lid 3, bedoelde certificeringsautoriteit testen uit op voertuigunits, bewegingssensoren en tachograafkaarten om te bevestigen dat bekende zwakke punten niet kunnen worden misbruikt door personen die over algemeen toegankelijke kennis beschikken.
4.
Indien bij de testen, bedoeld in lid 1, zwakke punten in systeemonderdelen (voertuigunits, bewegingssensoren en tachograafkaarten) aan het licht komen, worden die onderdelen niet in de handel gebracht. Indien er tijdens de in lid 3 bedoelde testen zwakke punten worden ontdekt bij reeds in de handel zijnde onderdelen, stellen de fabrikant of de certificeringsautoriteit de bevoegde autoriteiten van de lidstaat die de typegoedkeuring heeft afgegeven, op de hoogte. Die bevoegde autoriteiten nemen alle noodzakelijke maatregelen om ervoor te zorgen dat het probleem wordt aangepakt, met name door de fabrikant, en informeert de Commissie onverwijld over de opgespoorde zwakke punten en de beoogde of getroffen maatregelen, met inbegrip van, indien nodig, de intrekking van de typegoedkeuring overeenkomstig artikel 16, lid 2.
```

### eu-tachograph-regulation-165-2014 p-bc3c3ecdbbd73986fa61c972 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000a)

```text
Artikel 21
Praktijktests
1.
De lidstaten kunnen praktijktesten toestaan met betrekking tot tachografen waarvoor nog geen typegoedkeuring is verleend. De lidstaten moeten de door hen toegestane praktijktesten wederzijds erkennen.
2.
Bestuurders en vervoersondernemingen die aan een praktijktest deelnemen, moeten aan de eisen van Verordening (EG) nr. 561/2006 voldoen. Om aan te tonen dat zij aan deze eisen voldoen, volgen de bestuurders de in artikel 35, lid 2, van deze verordening bepaalde procedure.
3.
De Commissie kan door middel van uitvoeringshandelingen bepalen welke procedures bij het uitvoeren van die praktijktesten moeten worden gevolgd en welke formulieren voor het toezicht op deze testen moeten worden gebruikt. De uitvoeringshandelingen worden volgens de in artikel 42, lid 3, bedoelde onderzoeksprocedure vastgesteld.
HOOFDSTUK IV
INSTALLATIE EN CONTROLE
```

