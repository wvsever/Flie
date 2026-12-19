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
  "seconds": 9.5,
  "detail": "run by the remote factory executor at 4b89d8f3c2379fa9935da9d22e6579fbe86b1717"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.9,
  "detail": "run by the remote factory executor at 4b89d8f3c2379fa9935da9d22e6579fbe86b1717"
 }
]
```

## lk-7a2c9e1d-e5a1-4bd7-9c32-a9c7d1b20008

- inputSha256: `802baa6226df3b015cabd5fc0642b97757f57f60052cc8142e214944215bad9c`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-6b1fd6ad44b2d4c889616bde (context), eu-machinery-directive-2006-42/p-fdab5a15d9427fe6aed3af34 (cited), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7a2c9e1d-e5a1-4bd7-9c32-a9c7d1b20008","kind":"obligation","title":"Machinery directive national penalties","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-fdab5a15d9427fe6aed3af34","quote":"De lidstaten stellen de regels vast inzake de sancties die van toepassing zijn op overtredingen van de ter uitvoering van deze richtlijn vastgestelde nationale bepalingen en nemen de nodige maatregelen om de toepassing van die sancties te verzekeren."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-fdab5a15d9427fe6aed3af34","quote":"De sancties moeten doeltreffend, evenredig en afschrikkend zijn."}],"actor":{"text":"Member State","evidenceIds":["e1","e2"]},"action":{"text":"Establish and enforce effective, proportionate and dissuasive penalties for breaches of national implementing provisions.","evidenceIds":["e1","e2"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-7b9d1e4c-e8d2-4c71-9a3b-f1e7a9c20006

- inputSha256: `4570e6ccfa8ded97c78ae1c93fcb6841fbb2c5ba0bce002459ad40abc94d17a3`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-925b58c9a4f5ec55f4490f7b (context), eu-machinery-directive-2006-42/p-61f2a2abc637af9fc2439721 (cited), eu-machinery-directive-2006-42/p-5285050b25db7f94cdeaee0d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7b9d1e4c-e8d2-4c71-9a3b-f1e7a9c20006","kind":"definition","title":"Machinery delegated act objection period","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-61f2a2abc637af9fc2439721","quote":"Een overeenkomstig artikel 8, lid 1, vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van drie maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben medegedeeld dat zij daartegen geen bezwaar zullen maken."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-61f2a2abc637af9fc2439721","quote":"Deze termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd."}],"actor":{"text":"European Parliament and Council","evidenceIds":["e1","e2"]},"action":{"text":"Article 8(1) delegated act enters into force only in absence of objection within three months after notification or earlier agreement by both institutions not to object; period extends by two months on initiative of either.","evidenceIds":["e1","e2"]},"limitations":["Verify Belgian implementation, transition to Regulation 2023/1230 and actual activation of crisis procedures under Regulation 2024/2747.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-a7c3d9b2-e5a1-4bd7-9c32-a9c7d1b20002

- inputSha256: `6620bc051639b06661b1cae5d87f881296df49fba7b1bacb096a9e5fd3815757`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-d5f0a35611b6aad363fac146 (context), eu-machinery-directive-2006-42/p-03a902515415f41c171e2c06 (cited), eu-machinery-directive-2006-42/p-0fdce880c5fcfa0a7dfd9682 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a7c3d9b2-e5a1-4bd7-9c32-a9c7d1b20002","kind":"exception","title":"Machinery temporary laboratory research exclusion","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-03a902515415f41c171e2c06","quote":"machines die specifiek zijn ontworpen en gebouwd voor onderzoeksdoeleinden voor tijdelijk gebruik in laboratoria;"}],"actor":{"text":"Manufacturer or user of research machinery","evidenceIds":["e1"]},"action":{"text":"Article 1(2)(h) excludes machinery specifically designed and constructed for research purposes for temporary laboratory use.","evidenceIds":["e1"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-d1b3c7e9-e5a1-4bd7-9c32-a9c7d1b20007

- inputSha256: `dc9fa15056ada9c3867c8c4c9acf4e0251409e2d69866c7364e0e7ec0de52147`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-375855448035a9765232865d (context), eu-machinery-directive-2006-42/p-7fe620f9391f7db728309a22 (cited), eu-machinery-directive-2006-42/p-64850fc8a99dccfefedcfcde (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d1b3c7e9-e5a1-4bd7-9c32-a9c7d1b20007","kind":"obligation","title":"Machinery directive confidentiality","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7fe620f9391f7db728309a22","quote":"Onverminderd de bestaande nationale bepalingen en gebruiken op het gebied van geheimhouding, waarborgen de lidstaten dat alle bij de toepassing van deze richtlijn betrokken partijen en personen verplicht worden het vertrouwelijke karakter in acht te nemen van de bij de uitvoering van hun taak verkregen informatie."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7fe620f9391f7db728309a22","quote":"Met name industriële, beroeps- en bedrijfsgeheimen worden vertrouwelijk behandeld, behalve indien de bekendmaking ervan noodzakelijk is om de veiligheid en gezondheid van personen te beschermen."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7fe620f9391f7db728309a22","quote":"Het in de eerste alinea bepaalde laat de verplichtingen van de lidstaten en de aangemelde instanties ten aanzien van de onderlinge uitwisseling van informatie en de verspreiding van waarschuwingen onverlet."}],"actor":{"text":"Member State and persons involved in applying directive","evidenceIds":["e1","e2","e3"]},"action":{"text":"Protect confidential information obtained during duties, including industrial, professional and business secrets, except disclosure necessary to protect health and safety; preserve required information exchanges and warnings.","evidenceIds":["e1","e2","e3"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-directive-2006-42 p-6b1fd6ad44b2d4c889616bde (context by lk-7a2c9e1d-e5a1-4bd7-9c32-a9c7d1b20008)

```text
Artikel 22
Comité
1.
De Commissie wordt bijgestaan door een comité, hierna „het comité” genoemd.
2.
Wanneer naar dit lid wordt verwezen, zijn de artikelen 3 en 7 van Besluit 1999/468/EG van toepassing, met inachtneming van artikel 8 van dat besluit.
▼M5
3.
Indien naar dit lid wordt verwezen, is artikel 5 van Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad ( 9 ) van toepassing.
▼M6
4.
Wanneer naar dit lid wordt verwezen, is artikel 8 van Verordening (EU) nr. 182/2011, in samenhang met artikel 5 daarvan, van toepassing.
▼M1 —————
▼B
```

### eu-machinery-directive-2006-42 p-fdab5a15d9427fe6aed3af34 (cited by lk-7a2c9e1d-e5a1-4bd7-9c32-a9c7d1b20008)

```text
Artikel 23
Sancties
De lidstaten stellen de regels vast inzake de sancties die van toepassing zijn op overtredingen van de ter uitvoering van deze richtlijn vastgestelde nationale bepalingen en nemen de nodige maatregelen om de toepassing van die sancties te verzekeren. De sancties moeten doeltreffend, evenredig en afschrikkend zijn. De lidstaten delen deze bepalingen uiterlijk op 29 juni 2008 en latere wijzigingen zo spoedig mogelijk aan de Commissie mee.
▼M4 —————
▼B
```

### eu-machinery-directive-2006-42 p-c5d9aa3c950b8ca397067b2a (context by lk-7a2c9e1d-e5a1-4bd7-9c32-a9c7d1b20008)

```text
Artikel 25
Intrekking
▼C1
Richtlijn 98/37/EG wordt ingetrokken met ingang van 29 december 2009.
▼B
Verwijzingen naar de ingetrokken richtlijn gelden als verwijzingen naar deze richtlijn en worden gelezen volgens de concordantietabel in bijlage XII.
```

### eu-machinery-directive-2006-42 p-925b58c9a4f5ec55f4490f7b (context by lk-7b9d1e4c-e8d2-4c71-9a3b-f1e7a9c20006)

```text
Artikel 21
Verspreiding van informatie
De Commissie treft de nodige maatregelen om de nuttige gegevens die op de uitvoering van deze richtlijn betrekking hebben, beschikbaar te stellen.
▼M5
```

### eu-machinery-directive-2006-42 p-61f2a2abc637af9fc2439721 (cited by lk-7b9d1e4c-e8d2-4c71-9a3b-f1e7a9c20006)

```text
Artikel 21 bis
Uitoefening van de bevoegdheidsdelegatie
1.
De bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend onder de in dit artikel neergelegde voorwaarden.
2.
De in artikel 8, lid 1, bedoelde bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend voor een termijn van vijf jaar met ingang van 26 juli 2019. De Commissie stelt uiterlijk negen maanden voor het einde van de termijn van vijf jaar een verslag op over de bevoegdheidsdelegatie. De bevoegdheidsdelegatie wordt stilzwijgend met termijnen van dezelfde duur verlengd, tenzij het Europees Parlement of de Raad zich uiterlijk drie maanden voor het einde van elke termijn tegen deze verlenging verzet.
3.
Het Europees Parlement of de Raad kan de in artikel 8, lid 1, bedoelde bevoegdheidsdelegatie te allen tijde intrekken. Het besluit tot intrekking beëindigt de delegatie van de in dat besluit genoemde bevoegdheid. Het wordt van kracht op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie of op een daarin genoemde latere datum. Het laat de geldigheid van de reeds van kracht zijnde gedelegeerde handelingen onverlet.
4.
Vóór de vaststelling van een gedelegeerde handeling raadpleegt de Commissie de door elke lidstaat aangewezen deskundigen overeenkomstig de beginselen die zijn neergelegd in het Interinstitutioneel Akkoord van 13 april 2016 over beter wetgeven ( 6 ).
5.
Zodra de Commissie een gedelegeerde handeling heeft vastgesteld, doet zij daarvan gelijktijdig kennisgeving aan het Europees Parlement en de Raad.
6.
Een overeenkomstig artikel 8, lid 1, vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van drie maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben medegedeeld dat zij daartegen geen bezwaar zullen maken. Deze termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd.
▼M6
```

### eu-machinery-directive-2006-42 p-5285050b25db7f94cdeaee0d (context by lk-7b9d1e4c-e8d2-4c71-9a3b-f1e7a9c20006)

```text
Artikel 21 ter
Toepassing van noodprocedures
1.
De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn wanneer de Commissie op grond van artikel 28 van Verordening (EU) 2024/2747 een uitvoeringshandeling met betrekking tot onder deze richtlijn vallende machines heeft vastgesteld.
2.
De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn op machines die op grond van artikel 18, lid 4, van Verordening (EU) 2024/2747 als crisisrelevante goederen zijn aangemerkt.
3.
De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd.
```

### eu-machinery-directive-2006-42 p-d5f0a35611b6aad363fac146 (context by lk-a7c3d9b2-e5a1-4bd7-9c32-a9c7d1b20002)

```text
a)
veiligheidscomponenten die bestemd zijn om identieke componenten te vervangen en die geleverd zijn door de fabrikant van de oorspronkelijke machine;
b)
specifiek voor kermissen en/of amusementsparken bestemd materieel;
c)
machines die speciaal zijn ontworpen of in bedrijf zijn gesteld voor nucleaire doeleinden en waarvan een defect uitstoot van radioactiviteit tot gevolg kan hebben;
d)
wapens, met inbegrip van vuurwapens;
e)
de volgende vervoermiddelen:
▼M3
—
landbouw- en bosbouwtrekkers, met uitzondering van uitrustingsstukken die op deze voertuigen zijn aangebracht,
▼B
—
motorvoertuigen en hun aanhangwagens die vallen onder Richtlijn 70/156/EEG van de Raad van 6 februari 1970 inzake de onderlinge aanpassing van de wetgevingen van de lidstaten betreffende de goedkeuring van motorvoertuigen en aanhangwagens daarvan ( 1 ), met uitzondering van machines die op deze voertuigen zijn aangebracht,
—
voertuigen die vallen onder Richtlijn 2002/24/EG van het Europees Parlement en de Raad van 18 maart 2002 betreffende de goedkeuring van twee- of driewielige motorvoertuigen ( 2 ), met uitzondering van machines die op deze voertuigen zijn aangebracht,
—
motorvoertuigen die uitsluitend bestemd zijn voor wedstrijden, en
```

### eu-machinery-directive-2006-42 p-03a902515415f41c171e2c06 (cited by lk-a7c3d9b2-e5a1-4bd7-9c32-a9c7d1b20002)

```text
—
vervoermiddelen voor het vervoer door de lucht, over het water en over spoornetten met uitzondering van daarop aangebrachte machines;
f)
zeeschepen en mobiele offshore-eenheden, alsmede machines die aan boord van dergelijke schepen en/of eenheden zijn geïnstalleerd;
g)
machines die specifiek voor militaire of politiële doeleinden zijn ontworpen en geproduceerd;
h)
machines die specifiek zijn ontworpen en gebouwd voor onderzoeksdoeleinden voor tijdelijk gebruik in laboratoria;
i)
mijnliften;
j)
machines voor het verplaatsen van kunstenaars tijdens een optreden;
k)
elektrische en elektronische apparatuur binnen volgende gebieden, voorzover deze vallen onder Richtlijn 73/23/EEG van de Raad van 19 februari 1973 betreffende de onderlinge aanpassing van de wettelijke voorschriften der lidstaten inzake elektrisch materiaal bestemd voor gebruik binnen bepaalde spanningsgrenzen ( 3 ):
—
huishoudelijke apparaten die voor privégebruik zijn bestemd,
—
audio- en videoapparatuur,
—
apparatuur die wordt gebruikt in de informatietechnologie,
```

### eu-machinery-directive-2006-42 p-0fdce880c5fcfa0a7dfd9682 (context by lk-a7c3d9b2-e5a1-4bd7-9c32-a9c7d1b20002)

```text
—
gewone kantoormachines,
—
schakelmaterieel en besturingsapparatuur voor laagspanning,
—
elektromotoren;
l)
de volgende hoogspanningsinstallaties:
—
schakelmaterieel en besturingsapparatuur,
—
transformators.
```

### eu-machinery-directive-2006-42 p-375855448035a9765232865d (context by lk-d1b3c7e9-e5a1-4bd7-9c32-a9c7d1b20007)

```text
Artikel 17
Niet-conforme markering
1.
De lidstaten beschouwen als een niet-conforme markering:
a)
het aanbrengen van de CE-markering uit hoofde van deze richtlijn op producten waarop deze richtlijn geen betrekking heeft,
b)
het ontbreken van de CE-markering en/of het ontbreken van de EG-verklaring van overeenstemming bij een machine,
c)
het aanbrengen op een machine van een ander merkteken dan de CE-markering dat krachtens artikel 16, lid 3, verboden is.
2.
Wanneer een lidstaat een niet-conforme markering vaststelt, is de fabrikant of diens gemachtigde verplicht het product weer met de betreffende bepalingen van deze richtlijn in overeenstemming te brengen en de inbreuk overeenkomstig de door de lidstaat vastgestelde voorwaarden te doen beëindigen.
3.
Indien het gebrek aan overeenstemming blijft bestaan, treft de lidstaat de nodige maatregelen om het in de handel brengen van het betrokken product te beperken of te verbieden dan wel zeker te stellen dat dit uit de handel wordt genomen, volgens de procedure van artikel 11.
```

### eu-machinery-directive-2006-42 p-7fe620f9391f7db728309a22 (cited by lk-d1b3c7e9-e5a1-4bd7-9c32-a9c7d1b20007)

```text
Artikel 18
Vertrouwelijkheid
1.
Onverminderd de bestaande nationale bepalingen en gebruiken op het gebied van geheimhouding, waarborgen de lidstaten dat alle bij de toepassing van deze richtlijn betrokken partijen en personen verplicht worden het vertrouwelijke karakter in acht te nemen van de bij de uitvoering van hun taak verkregen informatie. Met name industriële, beroeps- en bedrijfsgeheimen worden vertrouwelijk behandeld, behalve indien de bekendmaking ervan noodzakelijk is om de veiligheid en gezondheid van personen te beschermen.
2.
Het in de eerste alinea bepaalde laat de verplichtingen van de lidstaten en de aangemelde instanties ten aanzien van de onderlinge uitwisseling van informatie en de verspreiding van waarschuwingen onverlet.
3.
De beslissingen die de lidstaten en de Commissie overeenkomstig de artikelen 9 en 11 nemen, moeten openbaar worden gemaakt.
```

### eu-machinery-directive-2006-42 p-64850fc8a99dccfefedcfcde (context by lk-d1b3c7e9-e5a1-4bd7-9c32-a9c7d1b20007)

```text
Artikel 19
Samenwerking tussen de lidstaten
1.
De lidstaten nemen passende maatregelen om te waarborgen dat de in artikel 4, lid 3, bedoelde bevoegde autoriteiten met elkaar en met de Commissie samenwerken en de informatie uitwisselen die nodig is voor de eenvormige toepassing van deze richtlijn.
2.
De Commissie draagt zorg voor het organiseren van uitwisseling van ervaringen tussen de bevoegde instanties die verantwoordelijk zijn voor het markttoezicht teneinde ervoor te zorgen dat deze richtlijn op uniforme wijze wordt toegepast.
```

