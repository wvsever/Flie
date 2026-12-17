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
  "detail": "run by the remote factory executor at 4d27d9adcc6d791d4302cfae87693606235461ed"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 4d27d9adcc6d791d4302cfae87693606235461ed"
 }
]
```

## lk-8c72efbb-8322-4a04-a1e9-92b77194d04b

- inputSha256: `efe096422064c52ac8d823530c781475963caa39ebd417dc86e9f3f4e49140f8`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ad8261f934ec6cc278ea44e9 (context), flemish-energy-decree-2009/p-c6cf87c17d29888d8de1e246 (cited), flemish-energy-decree-2009/p-06a1aecf56c833c4b42cc6e3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c72efbb-8322-4a04-a1e9-92b77194d04b","kind":"reference","title":"VEKA grant database purposes and identifiers","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"§ 1. Het VEKA houdt een databank voor premies en subsidies bij. In die databank worden gegevens bewaard en verwerkt die noodzakelijk zijn voor de voorbereiding, ondersteuning, monitoring en evaluatie van het Vlaamse energie- en klimaatbeleid, voor de aanvraag, toekenning of weigering, uitbetaling en terugvordering van de door of krachtens dit decreet ingevoerde premies en subsidies, voor de correcte toepassing van de voorschriften die op die premies en subsidies van toepassing zijn, voor het voorkomen, detecteren en vaststellen van energiefraude, en om te voldoen aan de rapporteringsverplichtingen die op de diensten van de Vlaamse overheid rusten. Die gegevens omvatten persoons- en identificatiegegevens van natuurlijke personen en rechtspersonen die een dergelijke premie of subsidie aanvragen of hebben aangevraagd, en gegevens over de investeringen waarvoor een premie of subsidie werd aangevraagd en verkregen. De Vlaamse Regering bepaalt binnen die grenzen welke gegevens van welke natuurlijke personen en rechtspersonen in de databank worden bijgehouden, verwerkt, doorgestuurd en opgenomen. Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het BIS-nummer opgevraagd en verwerkt worden in het kader van de behandeling van premie- of subsidieaanvragen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"De databank, vermeld in het eerste lid, heeft de volgende doelstellingen:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"1° de voorbereiding en uitvoering van het Vlaamse energie- en klimaatbeleid ondersteunen, en dat beleid monitoren en evalueren;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"2° voldoen aan de rapporteringsvereisten voor energie en klimaat die in de federale, gewestelijke en Europese regelgeving zijn opgenomen;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"3° de Vlaamse en Europese doelstellingen voor energie- en klimaatbeleid monitoren;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"4° data over energie en klimaat voor communicatie en sensibilisering ter beschikking stellen;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"5° data aanleveren voor beleidsmatig wetenschappelijk onderzoek rond energie en klimaat;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"6° informatie ter beschikking stellen om informatievragen rond energie, klimaat, premies en subsidies te beantwoorden;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"7° aangevraagde en toegekende premies en subsidies controleren;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"8° informatie ter beschikking stellen om natuurlijke personen en rechtspersonen actief te kunnen informeren over premies en subsidies;"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"9° energiefraude opsporen en detecteren."}],"actor":{"text":"VEKA and Flemish Government","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"action":{"text":"Maintain grant and subsidy database for specified policy, administration, reporting, monitoring, research and anti-fraud purposes; process necessary applicant and investment data within delegated scope.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"limitations":["Article 12.4.1 §1. Unique identification may use enterprise, national register or BIS number for grant processing; not a general right for Flie to collect those identifiers.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-8dadbdbb-cb05-4d31-8e17-d3d24bed622a

- inputSha256: `d12bf6367ce16638edaa336e965da3dec074a2a8d452c9e0af5f8d0dab4fceaa`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-c6cf87c17d29888d8de1e246 (context), flemish-energy-decree-2009/p-06a1aecf56c833c4b42cc6e3 (cited), flemish-energy-decree-2009/p-ec3a77efd7707ea570e9674e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8dadbdbb-cb05-4d31-8e17-d3d24bed622a","kind":"reference","title":"Restricted access to VEKA grant database","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-06a1aecf56c833c4b42cc6e3","versionId":"1499898","versionStart":"2024-04-19","quote":"§ 2. De gegevens in de databank voor premies en subsidies zijn alleen toegankelijk voor het VEKA, het Departement Financiën en Begroting, Wonen in Vlaanderen, de netbeheerders of hun werkmaatschappij en de transmissienetbeheerder. De Vlaamse Regering kan nadere voorwaarden bepalen waaronder de gegevens aan die instanties kunnen worden vrijgegeven, en kan de voorwaarden voor de toegang, de verkrijging en het gebruik van de verwerkte gegevens vastleggen. Ze bepaalt ook de algemene organisatorische en technische maatregelen die genomen moeten worden om de kwaliteit, de vertrouwelijkheid en de veiligheid van de gegevens te garanderen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-06a1aecf56c833c4b42cc6e3","versionId":"1499898","versionStart":"2024-04-19","quote":"Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."}],"actor":{"text":"VEKA and specified authorised institutions","evidenceIds":["e1","e2"]},"action":{"text":"Restrict access to VEKA, Department of Finance and Budget, Wonen in Vlaanderen, network operators or their operating company and transmission operator; Government may specify disclosure, access and use conditions and security measures.","evidenceIds":["e1","e2"]},"limitations":["Article 12.4.1 §2. VEKA is GDPR controller; no access right for Flie inferred.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b8ef08a9-f45f-49b2-8078-4ed790be0c86

- inputSha256: `cc27ed329f4c1a0de71e4909b72ae804d920cf3be9cd2a4882a197b6b9369b0f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-419a68aa9df989519b63ec89 (context), flemish-energy-decree-2009/p-20dc8b58fbebd8f1a04494d3 (cited), flemish-energy-decree-2009/p-07f3b6f2a8c3fc3910564b75 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b8ef08a9-f45f-49b2-8078-4ed790be0c86","kind":"prohibition","title":"Restrictions on outsourcing strategic network data management","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-20dc8b58fbebd8f1a04494d3","versionId":"1424805","versionStart":"2021-06-07","quote":"De netbeheerder of zijn werkmaatschappij zorgt met eigen personeel en middelen voor de voorbereiding van de beslissingen over de volgende strategische en vertrouwelijke aangelegenheden voor het databeheer, vermeld in artikel 4.1.8/2:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-20dc8b58fbebd8f1a04494d3","versionId":"1424805","versionStart":"2021-06-07","quote":"1° het aflezen van de meters en tellers;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-20dc8b58fbebd8f1a04494d3","versionId":"1424805","versionStart":"2021-06-07","quote":"2° het beheer en de beveiliging van de technische, relationele en meetgegevens."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-20dc8b58fbebd8f1a04494d3","versionId":"1424805","versionStart":"2021-06-07","quote":"De netbeheerder of zijn werkmaatschappij kan geen beroep doen op producenten, invoerders van buitenlands aardgas, leveranciers, tussenpersonen, aanbieders van energiediensten, ESCO's, aggregatoren, dienstverleners van flexibiliteit, evenwichtsverantwoordelijken of ondernemingen die met die ondernemingen verbonden of geassocieerd zijn, voor de uitvoering van de beslissingen over de volgende strategische en vertrouwelijke aangelegenheden voor het databeheer, zoals vermeld in artikel 4.1.8/2:"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-20dc8b58fbebd8f1a04494d3","versionId":"1424805","versionStart":"2021-06-07","quote":"1° contacten met de afnemers over de toegang tot hun gegevens;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-20dc8b58fbebd8f1a04494d3","versionId":"1424805","versionStart":"2021-06-07","quote":"2° het aflezen van de meters en tellers;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-20dc8b58fbebd8f1a04494d3","versionId":"1424805","versionStart":"2021-06-07","quote":"3° het beheer en de beveiliging van de technische, de relationele en de meetgegevens."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-20dc8b58fbebd8f1a04494d3","versionId":"1424805","versionStart":"2021-06-07","quote":"De Vlaamse Regering kan bepalen welke aanvullende aangelegenheden als strategisch en vertrouwelijk worden beschouwd in de zin van het eerste of tweede lid."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-20dc8b58fbebd8f1a04494d3","versionId":"1424805","versionStart":"2021-06-07","quote":"De Vlaamse Regering kan de nadere voorwaarden bepalen waaronder de netbeheerder of zijn werkmaatschappij voor de uitvoering van deze taken een beroep kan doen op derden."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-20dc8b58fbebd8f1a04494d3","versionId":"1424805","versionStart":"2021-06-07","quote":"In afwijking van het eerste lid, kan de Vlaamse Regering de nadere voorwaarden bepalen waaronder de netbeheerder of zijn werkmaatschappij voor de uitoefening van zijn taken, vermeld in het eerste lid, toch een beroep kan doen op derden, met uitzondering van producenten, invoerders van buitenlands aardgas, leveranciers of tussenpersonen, bedrijven die als kerntaak het verwerken van data hebben of op ondernemingen die met die ondernemingen verbonden of geassocieerd zijn."}],"actor":{"text":"Network operator or operating company","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"action":{"text":"Prepare strategic and confidential meter-reading and data-management decisions with own personnel and resources; do not use specified market participants and affiliated enterprises to execute decisions concerning customer access to data, meter reading, management and security of technical, relational and measurement data.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"exceptions":[{"text":"Government may determine conditions for third-party execution and derogation for preparation tasks; derogation excludes specified suppliers, producers, intermediaries, core data-processing businesses and affiliated enterprises.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"limitations":["Article 4.1.8/3. Distinguish preparation and execution restrictions; verify role and delegated conditions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-ad8261f934ec6cc278ea44e9 (context by lk-8c72efbb-8322-4a04-a1e9-92b77194d04b)

```text
§ 3. Om rekening te houden met de heffingen die hem niet volledig gestort zouden worden door afnemers, mag elke toegangshouder een forfait van 0,5 procent afhouden van de heffingen die in rekening worden gebracht op de afrekeningsfacturen en slotfacturen.
Bij de jaarlijkse afsluiting van de rekeningen, uiterlijk zes maanden later, deelt de toegangshouder aan de Vlaamse Belastingdienst het bedrag van de boekhoudkundig geregistreerde niet-invorderbare schuldvorderingen van de heffing mee dat betrekking heeft op de leveringen onderworpen aan deze heffing.
Als het totaal bedrag van de niet-invorderbare schuldvorderingen hoger is dan het jaarlijks bedrag van het forfait bedoeld in het eerste lid, wordt het verschil door de toegangshouder in mindering gebracht van het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten.
Als het totaal bedrag van de niet-invorderbare schuldvorderingen lager is dan het jaarlijks bedrag van het forfait bedoeld in het eerste lid, wordt het verschil door de toegangshouder opgeteld bij het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten.
```

### flemish-energy-decree-2009 p-c6cf87c17d29888d8de1e246 (cited by lk-8c72efbb-8322-4a04-a1e9-92b77194d04b, lk-8dadbdbb-cb05-4d31-8e17-d3d24bed622a)

```text
§ 1. Het VEKA houdt een databank voor premies en subsidies bij. In die databank worden gegevens bewaard en verwerkt die noodzakelijk zijn voor de voorbereiding, ondersteuning, monitoring en evaluatie van het Vlaamse energie- en klimaatbeleid, voor de aanvraag, toekenning of weigering, uitbetaling en terugvordering van de door of krachtens dit decreet ingevoerde premies en subsidies, voor de correcte toepassing van de voorschriften die op die premies en subsidies van toepassing zijn, voor het voorkomen, detecteren en vaststellen van energiefraude, en om te voldoen aan de rapporteringsverplichtingen die op de diensten van de Vlaamse overheid rusten. Die gegevens omvatten persoons- en identificatiegegevens van natuurlijke personen en rechtspersonen die een dergelijke premie of subsidie aanvragen of hebben aangevraagd, en gegevens over de investeringen waarvoor een premie of subsidie werd aangevraagd en verkregen. De Vlaamse Regering bepaalt binnen die grenzen welke gegevens van welke natuurlijke personen en rechtspersonen in de databank worden bijgehouden, verwerkt, doorgestuurd en opgenomen. Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het BIS-nummer opgevraagd en verwerkt worden in het kader van de behandeling van premie- of subsidieaanvragen.
De databank, vermeld in het eerste lid, heeft de volgende doelstellingen:
1° de voorbereiding en uitvoering van het Vlaamse energie- en klimaatbeleid ondersteunen, en dat beleid monitoren en evalueren;
2° voldoen aan de rapporteringsvereisten voor energie en klimaat die in de federale, gewestelijke en Europese regelgeving zijn opgenomen;
3° de Vlaamse en Europese doelstellingen voor energie- en klimaatbeleid monitoren;
4° data over energie en klimaat voor communicatie en sensibilisering ter beschikking stellen;
5° data aanleveren voor beleidsmatig wetenschappelijk onderzoek rond energie en klimaat;
6° informatie ter beschikking stellen om informatievragen rond energie, klimaat, premies en subsidies te beantwoorden;
7° aangevraagde en toegekende premies en subsidies controleren;
8° informatie ter beschikking stellen om natuurlijke personen en rechtspersonen actief te kunnen informeren over premies en subsidies;
9° energiefraude opsporen en detecteren.
```

### flemish-energy-decree-2009 p-06a1aecf56c833c4b42cc6e3 (cited by lk-8c72efbb-8322-4a04-a1e9-92b77194d04b, lk-8dadbdbb-cb05-4d31-8e17-d3d24bed622a)

```text
§ 2. De gegevens in de databank voor premies en subsidies zijn alleen toegankelijk voor het VEKA, het Departement Financiën en Begroting, Wonen in Vlaanderen, de netbeheerders of hun werkmaatschappij en de transmissienetbeheerder. De Vlaamse Regering kan nadere voorwaarden bepalen waaronder de gegevens aan die instanties kunnen worden vrijgegeven, en kan de voorwaarden voor de toegang, de verkrijging en het gebruik van de verwerkte gegevens vastleggen. Ze bepaalt ook de algemene organisatorische en technische maatregelen die genomen moeten worden om de kwaliteit, de vertrouwelijkheid en de veiligheid van de gegevens te garanderen.
Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
```

### flemish-energy-decree-2009 p-ec3a77efd7707ea570e9674e (context by lk-8dadbdbb-cb05-4d31-8e17-d3d24bed622a)

```text
§ 3. Het VEKA kan voor statistische en wetenschappelijke doeleinden geanonimiseerde gegevens uit de databank voor premies en subsidies ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt onder welke voorwaarden die gegevens mogen worden gebruikt.
```

### flemish-energy-decree-2009 p-419a68aa9df989519b63ec89 (context by lk-b8ef08a9-f45f-49b2-8078-4ed790be0c86)

```text
Een netbeheerder en zijn werkmaatschappij mogen geen oplaadpunten voor elektrische voertuigen bezitten, ontwikkelen, beheren of exploiteren, behalve als ze zelf particuliere oplaadpunten bezitten die uitsluitend voor eigen gebruik bestemd zijn.
```

### flemish-energy-decree-2009 p-20dc8b58fbebd8f1a04494d3 (cited by lk-b8ef08a9-f45f-49b2-8078-4ed790be0c86)

```text
De netbeheerder of zijn werkmaatschappij zorgt met eigen personeel en middelen voor de voorbereiding van de beslissingen over de volgende strategische en vertrouwelijke aangelegenheden voor het databeheer, vermeld in artikel 4.1.8/2:
1° het aflezen van de meters en tellers;
2° het beheer en de beveiliging van de technische, relationele en meetgegevens.
De netbeheerder of zijn werkmaatschappij kan geen beroep doen op producenten, invoerders van buitenlands aardgas, leveranciers, tussenpersonen, aanbieders van energiediensten, ESCO's, aggregatoren, dienstverleners van flexibiliteit, evenwichtsverantwoordelijken of ondernemingen die met die ondernemingen verbonden of geassocieerd zijn, voor de uitvoering van de beslissingen over de volgende strategische en vertrouwelijke aangelegenheden voor het databeheer, zoals vermeld in artikel 4.1.8/2:
1° contacten met de afnemers over de toegang tot hun gegevens;
2° het aflezen van de meters en tellers;
3° het beheer en de beveiliging van de technische, de relationele en de meetgegevens.
De Vlaamse Regering kan bepalen welke aanvullende aangelegenheden als strategisch en vertrouwelijk worden beschouwd in de zin van het eerste of tweede lid.
De Vlaamse Regering kan de nadere voorwaarden bepalen waaronder de netbeheerder of zijn werkmaatschappij voor de uitvoering van deze taken een beroep kan doen op derden.
In afwijking van het eerste lid, kan de Vlaamse Regering de nadere voorwaarden bepalen waaronder de netbeheerder of zijn werkmaatschappij voor de uitoefening van zijn taken, vermeld in het eerste lid, toch een beroep kan doen op derden, met uitzondering van producenten, invoerders van buitenlands aardgas, leveranciers of tussenpersonen, bedrijven die als kerntaak het verwerken van data hebben of op ondernemingen die met die ondernemingen verbonden of geassocieerd zijn.
```

### flemish-energy-decree-2009 p-07f3b6f2a8c3fc3910564b75 (context by lk-b8ef08a9-f45f-49b2-8078-4ed790be0c86)

```text
Distributienetbeheerders, de beheerder van het plaatselijk vervoernet van elektriciteit en hun werkmaatschappij kunnen andere netten dan elektriciteits- en aardgasdistributienetten bezitten, ontwikkelen, beheren en exploiteren.
De Vlaamse Regering bepaalt welke netten distributienetbeheerders, de beheerder van het plaatselijk vervoernet van elektriciteit en hun werkmaatschappij kunnen bezitten, ontwikkelen, beheren en exploiteren.
```

