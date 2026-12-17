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
  "seconds": 12.5,
  "detail": "run by the remote factory executor at 29ef19a219b36e7d0295da97733a12b374e077b9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at 29ef19a219b36e7d0295da97733a12b374e077b9"
 }
]
```

## lk-5c7189d2-a39d-4c72-9b56-8e21d4f9a011

- inputSha256: `35448ef067377081ea4249e8eff8b5535d75e1c5c08d559958d5c5c4842ebc88`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-84e47be6a96f0374bd860480 (context), eu-f-gas-regulation-2024-573/p-7fe7a9b03eb815628f1e1989 (cited), eu-f-gas-regulation-2024-573/p-490fc77ea106711239c4d58f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5c7189d2-a39d-4c72-9b56-8e21d4f9a011","kind":"prohibition","title":"HFC production rights","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-7fe7a9b03eb815628f1e1989","quote":"Fluorkoolwaterstoffen mogen alleen worden geproduceerd voor zover de Commissie aan de producenten productierechten heeft toegewezen overeenkomstig dit artikel."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-7fe7a9b03eb815628f1e1989","quote":"Bij het ontbreken van een uitvoeringshandeling die van kracht is vóór 1 januari 2025 mogen producenten fluorkoolwaterstoffen blijven produceren zonder dat productierechten worden toegekend."}],"actor":{"text":"HFC producer","evidenceIds":["e1","e2"]},"action":{"text":"Produce HFCs only to extent of Commission-allocated production rights.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Article 14(5) interim exception if no implementing act in force before 1 January 2025; verify actual implementing acts.","evidenceIds":["e1","e2"]}],"limitations":["Check gas annex classification, equipment category, role, exemptions and implementing/national rules. https://eur-lex.europa.eu/eli/reg/2024/573/oj","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-ca912e46-a39d-4c72-9b56-8e21d4f9a012

- inputSha256: `69ae36495311a40a938580a771ea39ea5bec73b278c08c30caaa3dda5b82203d`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-d8ff2740fe06bb99e84d9799 (context), eu-f-gas-regulation-2024-573/p-84df05334944c8222ffacb65 (cited), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ca912e46-a39d-4c72-9b56-8e21d4f9a012","kind":"obligation","title":"Member State F-gas sanctions","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-84df05334944c8222ffacb65","quote":"voorzien de lidstaten in de regels inzake de sancties die van toepassing zijn bij inbreuken op deze verordening en nemen zij alle maatregelen die noodzakelijk zijn om ervoor te zorgen dat die sancties worden uitgevoerd."}],"actor":{"text":"Member States","evidenceIds":["e1"]},"action":{"text":"Provide penalty rules for infringements and take enforcement measures.","evidenceIds":["e1"]},"limitations":["Check gas annex classification, equipment category, role, exemptions and implementing/national rules. https://eur-lex.europa.eu/eli/reg/2024/573/oj","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-d1b3f8e6-a37b-4ce2-9d81-b6c21f3a000b

- inputSha256: `31660bf730673128f21cf7be3bea850d60a757e0daa09cb012e8fb63f47b25cc`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-49eaf6a2b7f0111a93f8a450 (context), eu-f-gas-regulation-2024-573/p-b7b0663cc67e7d822e70d450 (cited), eu-f-gas-regulation-2024-573/p-237e611b9d463dc96980cbf6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d1b3f8e6-a37b-4ce2-9d81-b6c21f3a000b","kind":"definition","title":"HFC quota CO2-equivalent rounding","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b7b0663cc67e7d822e70d450","quote":"De referentiewaarden en quota voor het in de handel brengen van fluorkoolwaterstoffen zoals bedoeld in de artikelen 16 en 17 worden berekend als de gecumuleerde hoeveelheden van alle fluorkoolwaterstoffen, uitgedrukt in ton CO2-equivalent, afgerond op de meest nabije ton."}],"actor":{"text":"Person calculating reference values and quotas","evidenceIds":["e1"]},"action":{"text":"Calculate cumulative HFC amounts in tonnes CO2-equivalent, rounded to nearest tonne.","evidenceIds":["e1"]},"limitations":["Verify Annex IV category, Article 11 scope and exceptions, Article 13(19) commissioning restrictions separately, and subsequent amendments.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-d1c7a2b9-a71c-4bd3-9e82-c8d2a7f10007

- inputSha256: `8e170843a84b7818ac74419567545879b6d39038b2a5722ec141c0bd2fe8bac4`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-65d6b850107ef57f44327a77 (context), eu-f-gas-regulation-2024-573/p-b93db57dd2ca19dbe021020f (cited), eu-f-gas-regulation-2024-573/p-b6e5b0e8e5e0f709e197b295 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d1c7a2b9-a71c-4bd3-9e82-c8d2a7f10007","kind":"obligation","title":"HFC quota allocation payment","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b93db57dd2ca19dbe021020f","quote":"De quotatoewijzingen worden pas toegewezen na betaling van het verschuldigde bedrag, dat gelijk is aan drie euro per ton CO2-equivalent van het toe te wijzen quotum."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b93db57dd2ca19dbe021020f","quote":"Het is producenten en importeurs toegestaan om slechts te betalen voor een deel van de berekende maximale quotumtoewijzing die hun wordt aangeboden."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b93db57dd2ca19dbe021020f","quote":"In dat geval wordt aan die producenten en importeurs het quotum toegewezen dat overeenkomt met de betaling die zij binnen de in de eerste alinea bedoelde termijn hebben verricht."}],"actor":{"text":"Producer or importer","evidenceIds":["e1","e2","e3"]},"action":{"text":"Allocation follows payment of EUR 3 per tonne CO2-equivalent of allocated quota; partial payment within deadline results in corresponding partial allocation.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Check Article 17(6) delegated adjustments for current amount.","evidenceIds":["e1","e2","e3"]}],"limitations":["Verify applicable gas category, role, later delegated and implementing acts and any exemptions; Commission powers do not themselves create new operator obligations.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-de7b9f30-e16a-4db8-9ac3-d0a3b7c10004

- inputSha256: `4eda7155c490167ba2dc75fe08db8da85d2d1e9f51c3b975952517fa0f67c951`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-b6e5b0e8e5e0f709e197b295 (context), eu-f-gas-regulation-2024-573/p-85384a4d0134cd79db2920c0 (cited), eu-f-gas-regulation-2024-573/p-d02b3ed320151f62d82ea898 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-de7b9f30-e16a-4db8-9ac3-d0a3b7c10004","kind":"obligation","title":"HFC quota applicant prior experience","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-85384a4d0134cd79db2920c0","quote":"Alleen producenten en importeurs die gedurende drie opeenvolgende jaren voorafgaand aan de toewijzingsperiode ervaring hebben opgedaan in de handel met chemische stoffen, of met de service van koeling-, klimaatregelings-, of brandbeveiligingsapparatuur of van warmtepompen, kunnen een in artikel 17, lid 3, bedoelde verklaring indienen of op die basis een quotum op grond van artikel 17, lid 4, toegewezen krijgen."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-85384a4d0134cd79db2920c0","quote":"De producenten en importeurs leggen de Commissie daartoe desgevraagd bewijsstukken voor."}],"actor":{"text":"Producer or importer seeking Article 17(4) allocation","evidenceIds":["e1","e2"]},"action":{"text":"Have three consecutive years of experience before allocation period in chemical trading or servicing refrigeration, air conditioning, fire protection equipment or heat pumps; provide evidence on Commission request.","evidenceIds":["e1","e2"]},"limitations":["Check product classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-e71f2c9b-a71c-4bd3-9e82-c8d2a7f10006

- inputSha256: `cf97bdf079726c5a67725ab19af9cd81f0722f50384595bacc7b86b99e0bae95`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-65d6b850107ef57f44327a77 (context), eu-f-gas-regulation-2024-573/p-b93db57dd2ca19dbe021020f (cited), eu-f-gas-regulation-2024-573/p-b6e5b0e8e5e0f709e197b295 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e71f2c9b-a71c-4bd3-9e82-c8d2a7f10006","kind":"deadline","title":"HFC quota reserve declaration cycle","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b93db57dd2ca19dbe021020f","quote":"Uiterlijk op 1 juni 2024 en uiterlijk op 1 april 2027 en vervolgens ten minste om de drie jaar kunnen producenten en importeurs een verklaring afleggen om quota uit de in bijlage VIII bedoelde reserve te ontvangen via het F-gasportaal."}],"actor":{"text":"Producer or importer","evidenceIds":["e1"]},"action":{"text":"May submit declaration in F-gas portal for reserve quotas by 1 April 2027 and thereafter at least every three years (initial 1 June 2024 deadline).","evidenceIds":["e1"]},"limitations":["Verify applicable gas category, role, later delegated and implementing acts and any exemptions; Commission powers do not themselves create new operator obligations.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-f-gas-regulation-2024-573 p-84e47be6a96f0374bd860480 (context by lk-5c7189d2-a39d-4c72-9b56-8e21d4f9a011)

```text
18.
Onderdelen van apparatuur mogen worden geïnstalleerd voor de reparatie of de service van bestaande elektrische schakelinrichtingen mits daarbij geen verandering in het gebruikte type gefluoreerde broeikasgassen plaatsvindt die leidt tot een toename van het aardopwarmingsvermogen van de gebruikte gefluoreerde broeikasgassen of van de hoeveelheid gefluoreerde broeikasgassen in de apparatuur.
▼C2
19.
Het is verboden in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 17, c), en punt 19, b), van bijlage IV vermelde apparatuur in bedrijf te stellen, of de daarin vermelde producten te gebruiken, na de respectieve verbodsdatum die in die punten is vermeld, tenzij de exploitant kan aantonen dat:
a)
het volgens de relevante veiligheidseisen op de specifieke locatie niet is toegestaan apparatuur te installeren of producten te gebruiken die gefluoreerde broeikasgassen gebruiken met een lager aardopwarmingsvermogen dan overeenkomstig de respectieve bepalingen verboden is, of
b)
de apparatuur of het product in de handel is gebracht vóór de relevante verbodsdatum als vermeld in bijlage IV.
▼B
20.
De exploitant bewaart gedurende ten minste vijf jaar de in lid 19 bedoelde documentatie ter staving en stelt die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
HOOFDSTUK IV
Productierechten en vermindering van de in handel gebrachte hoeveelheid fluorkoolwaterstoffen
```

### eu-f-gas-regulation-2024-573 p-7fe7a9b03eb815628f1e1989 (cited by lk-5c7189d2-a39d-4c72-9b56-8e21d4f9a011)

```text
Artikel 14
Productie van fluorkoolwaterstoffen
1.
Voor de toepassing van dit artikel, artikel 15 en bijlage V wordt onder productie van fluorkoolwaterstoffen verstaan de hoeveelheid geproduceerde fluorkoolwaterstoffen, verminderd met de hoeveelheid die is vernietigd met behulp van een door de partijen bij het protocol goedgekeurde technologie, en verminderd met de hoeveelheid die volledig als grondstof voor de vervaardiging van andere chemische stoffen is gebruikt, maar met inbegrip van de als bijproduct geproduceerde fluorkoolwaterstoffen, tenzij die niet worden afgevangen of tenzij dat bijproduct als onderdeel van of na het productieproces door de producent wordt vernietigd of ter vernietiging aan een andere onderneming wordt overgedragen. De hoeveelheid geregenereerde fluorkoolwaterstoffen wordt bij de berekening van de productie van fluorkoolwaterstoffen niet in aanmerking genomen.
2.
Fluorkoolwaterstoffen mogen alleen worden geproduceerd voor zover de Commissie aan de producenten productierechten heeft toegewezen overeenkomstig dit artikel.
3.
Vóór 1 januari 2025 wijst de Commissie, door middel van uitvoeringshandelingen, productierechten toe op basis van bijlage V bij deze verordening aan producenten die in 2022 fluorkoolwaterstoffen hebben geproduceerd, en baseert zich daarbij op de uit hoofde van artikel 19 van Verordening (EU) nr. 517/2014 gerapporteerde gegevens. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, van deze verordening bedoelde onderzoeksprocedure.
4.
De Commissie kan, door middel van uitvoeringshandelingen, op verzoek van de bevoegde autoriteit van een lidstaat de in lid 3 bedoelde uitvoeringshandelingen wijzigen teneinde aan de in lid 3 bedoelde producenten of aan andere in de Unie gevestigde ondernemingen extra productierechten toe te kennen, tenzij de productielimieten die uit hoofde van het protocol op de lidstaat van toepassing zijn, worden overschreden. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Bij het ontbreken van een uitvoeringshandeling die van kracht is vóór 1 januari 2025 mogen producenten fluorkoolwaterstoffen blijven produceren zonder dat productierechten worden toegekend. De fluorkoolwaterstoffen die in die periode worden geproduceerd, tellen mee in het kader van de toekenning van de productierechten zodra die zijn verleend overeenkomstig de in lid 3 bedoelde uitvoeringshandeling.
6.
Drie jaar na de vaststelling van de in lid 3 bedoelde uitvoeringshandelingen, en vervolgens om de drie jaar, evalueert de Commissie die uitvoeringshandelingen en wijzigt zij die zo nodig, rekening houdend met de wijzigingen van de productierechten op grond van artikel 15 tijdens de voorafgaande periode van drie jaar. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
```

### eu-f-gas-regulation-2024-573 p-490fc77ea106711239c4d58f (context by lk-5c7189d2-a39d-4c72-9b56-8e21d4f9a011)

```text
Artikel 15
Overdracht van en toestemming voor productierechten met het oog op industriële rationalisering
1.
Met het oog op de industriële rationalisering binnen een lidstaat kunnen de producenten hun productierechten geheel of gedeeltelijk overdragen aan elke andere onderneming in die lidstaat, op voorwaarde dat de berekende productieniveaus van de partijen bij het protocol in acht worden genomen. Overdrachten worden goedgekeurd door de Commissie en de relevante bevoegde autoriteiten en verwerkt via het F-gasportaal.
2.
Met het oog op de industriële rationalisering tussen de lidstaten onderling kan de Commissie, met instemming van zowel de bevoegde autoriteit van de lidstaat waar de betrokken productie van een producent plaatsvindt als de bevoegde autoriteit van de lidstaat waar een overmaat aan berekend productieniveau bestaat uit hoofde van het protocol, die producent via het F-gasportaal toestemming geven om zijn in artikel 14, lid 3, bedoelde productierechten met een bepaalde hoeveelheid te overschrijden, rekening houdend met de in het protocol vastgelegde voorwaarden.
3.
De Commissie kan een producent, met instemming van zowel de bevoegde autoriteit van de lidstaat waar de betrokken productie van die producent plaatsvindt als de bevoegde autoriteit van het betrokken derde land, toestemming geven om de in artikel 14 vastgestelde productierechten met het oog op industriële rationalisering met een derde land te combineren met de berekende productieniveaus die voor een producent in dat derde land zijn toegestaan uit hoofde van het protocol en het nationale recht, mits de combinatie van de productie van de twee producenten niet leidt tot een overschrijding van de berekende productieniveaus van de twee partijen bij het protocol, en het desbetreffende nationale recht wordt nageleefd.
```

### eu-f-gas-regulation-2024-573 p-d8ff2740fe06bb99e84d9799 (context by lk-ca912e46-a39d-4c72-9b56-8e21d4f9a012)

```text
Artikel 30
Melding van inbreuken en bescherming van personen die inbreuken melden
Richtlijn (EU) 2019/1937 is van toepassing op het melden van inbreuken op deze verordening en op de bescherming van personen die dergelijke inbreuken melden.
HOOFDSTUK VIII
Sancties, overlegforum, comitéprocedure en uitoefening van de bevoegdheidsdelegatie
```

### eu-f-gas-regulation-2024-573 p-84df05334944c8222ffacb65 (cited by lk-ca912e46-a39d-4c72-9b56-8e21d4f9a012)

```text
Artikel 31
Sancties
1.
Onverminderd de verplichtingen van de lidstaten uit hoofde van Richtlijn 2008/99/EG van het Europees Parlement en de Raad ( 6 ), voorzien de lidstaten in de regels inzake de sancties die van toepassing zijn bij inbreuken op deze verordening en nemen zij alle maatregelen die noodzakelijk zijn om ervoor te zorgen dat die sancties worden uitgevoerd. Vóór 1 januari 2026 stellen de lidstaten de Commissie in kennis van die regels en maatregelen, en stellen zij haar onverwijld in kennis van alle latere wijzigingen die gevolgen hebben voor die regels en maatregelen.
2.
De sancties zijn doeltreffend, evenredig en afschrikkend, en worden vastgesteld met inachtneming van het volgende, voor zover van toepassing:
a)
de aard en de ernst van de inbreuk;
b)
de menselijke bevolking die of het milieu dat door de inbreuk is getroffen, waarbij rekening wordt gehouden met de noodzaak van een hoog beschermingsniveau voor de gezondheid van de mens en het milieu;
c)
eventuele eerdere inbreuken op deze verordening door de verantwoordelijk gehouden onderneming;
d)
de financiële situatie van de verantwoordelijk gehouden onderneming.
3.
De sancties nemen onder meer de vorm aan van:
a)
administratieve financiële sancties overeenkomstig lid 4; de lidstaten mogen echter ook, of bij wijze van alternatief, strafrechtelijke sancties toepassen, op voorwaarde dat die even doeltreffend, evenredig en afschrikkend als de administratieve financiële sancties zijn;
b)
verbeurdverklaring of inbeslagname, of het uit de handel nemen, dan wel het in bezit nemen van illegaal verkregen goederen door de bevoegde autoriteiten van de lidstaten;
```

### eu-f-gas-regulation-2024-573 p-2403ea37ed29be57553878f1 (context by lk-ca912e46-a39d-4c72-9b56-8e21d4f9a012)

```text
c)
tijdelijk verbod op het gebruik, de productie, de invoer, de uitvoer of het in de handel brengen van de gefluoreerde broeikasgassen of producten en apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, in geval van een ernstige inbreuk of van herhaalde inbreuken.
4.
De in lid 3, punt a), bedoelde administratieve financiële sancties staan in verhouding tot de milieuschade, indien van toepassing, en ontnemen de verantwoordelijken daadwerkelijk de economische voordelen die uit hun inbreuken voortvloeien. De administratieve financiële sancties worden zwaarder naarmate de inbreuken herhaald worden.
In geval van het illegaal produceren, invoeren, uitvoeren, in de handel brengen of gebruiken van gefluoreerde broeikasgassen of van producten en apparatuur die die gassen bevatten of nodig hebben voor hun werking, bedraagt de maximale administratieve financiële sanctie ten minste vijf keer de marktwaarde van de betrokken gassen of producten en apparatuur. Indien dergelijke inbreuken binnen een periode van vijf jaar worden herhaald, bedraagt de maximale administratieve financiële sanctie ten minste acht keer de marktwaarde van de betrokken gassen of producten en apparatuur.
5.
Afgezien van de in lid 1 bedoelde sancties mag aan ondernemingen die zich schuldig hebben gemaakt aan een overschrijding van het quotum voor het in de handel brengen van fluorkoolwaterstoffen dat hun overeenkomstig artikel 17, lid 4, is toegewezen of dat overeenkomstig artikel 21, lid 1, aan hen is overgedragen, slechts een gereduceerd quotum worden toegewezen voor de toewijzingsperiode die volgt na de ontdekking van de overschrijding.
De omvang van de reductie wordt bepaald op 200 % van de hoeveelheid waarmee het quotum is overschreden. Indien de omvang van de reductie groter is dan de overeenkomstig artikel 17, lid 4, toe te wijzen omvang als een quotum voor de toewijzingsperiode die volgt na de ontdekking van de overschrijding, wordt voor die toewijzingsperiode geen quotum toegewezen en wordt het quotum voor de volgende toewijzingsperioden op dezelfde manier gereduceerd totdat de volledige omvang in mindering is gebracht. De reducties worden geregistreerd in het F-gasportaal.
```

### eu-f-gas-regulation-2024-573 p-49eaf6a2b7f0111a93f8a450 (context by lk-d1b3f8e6-a37b-4ce2-9d81-b6c21f3a000b)

```text
Maximale hoeveelheid in ton CO2-equivalent
2025-2026
42 874 410
2027-2029
21 665 691
2030-2032
9 132 097
2033-2035
8 445 713
2036-2038
6 782 265
2039-2041
6 136 732
2042-2044
5 491 199
2045-2047
4 845 666
2048-2049
4 200 133
vanaf 2050
```

### eu-f-gas-regulation-2024-573 p-b7b0663cc67e7d822e70d450 (cited by lk-d1b3f8e6-a37b-4ce2-9d81-b6c21f3a000b)

```text
0
2) De 2015-basiswaarde voor de maximale hoeveelheid is vastgesteld op: 176 700 479 ton CO2-equivalent.
3) De referentiewaarden en quota voor het in de handel brengen van fluorkoolwaterstoffen zoals bedoeld in de artikelen 16 en 17 worden berekend als de gecumuleerde hoeveelheden van alle fluorkoolwaterstoffen, uitgedrukt in ton CO2-equivalent, afgerond op de meest nabije ton.
4) Elke producent en importeur ontvangt referentiewaarden zoals bedoeld in artikel 17, lid 1, die als volgt worden berekend:
a)
een referentiewaarde voor het in de handel brengen van fluorkoolwaterstoffen, gebaseerd op het jaargemiddelde van de hoeveelheden fluorkoolwaterstoffen die vanaf 1 januari 2015 rechtmatig in de handel zijn gebracht, zoals gerapporteerd uit hoofde van artikel 19 van Verordening (EU) nr. 517/2014 en uit hoofde van artikel 26 van deze verordening voor de beschikbare jaren, waarbij ontvangen overdrachten in overweging worden genomen, met uitzondering van de hoeveelheden fluorkoolwaterstoffen voor de in artikel 26, lid 5, van deze verordening bedoelde toepassingen in dezelfde periode, op basis van de beschikbare gegevens;
b)
daarnaast, voor producenten en importeurs die het in de handel brengen van fluorkoolwaterstoffen voor de in artikel 26, lid 5, tweede alinea, van deze verordening bedoelde toepassing hebben gerapporteerd, een referentiewaarde gebaseerd op het jaargemiddelde van de hoeveelheden van die fluorkoolwaterstoffen voor een dergelijke toepassing die vanaf 1 januari 2020 rechtmatig in de handel zijn gebracht, zoals gerapporteerd uit hoofde van artikel 19 van Verordening (EU) nr. 517/2014 en artikel 26 van deze verordening voor de beschikbare jaren, op basis van de beschikbare gegevens.
BIJLAGE VIII
Toewijzingsmechanisme zoals bedoeld in artikel 17
1) Bepaling van de hoeveelheid die wordt toegewezen aan ondernemingen waarvoor uit hoofde van artikel 17, lid 1, referentiewaarden zijn vastgesteld.
Elke onderneming waarvoor referentiewaarden zijn vastgesteld, krijgt een quotum dat als volgt wordt berekend:
a)
een quotum dat overeenkomt met 89 % van de in bijlage VII, punt 4, a), bedoelde referentiewaarde, vermenigvuldigd met de maximale hoeveelheid voor het jaar waarvoor het quotum wordt toegewezen, gedeeld door de basiswaarde van 176 700 479 ton CO2-equivalent ( 11 ), en
b)
waar relevant, een quotum dat overeenkomt met de in bijlage VII, punt 4, b), bedoelde referentiewaarde. Vanaf 2027 wordt een dergelijk quotum bereikt door de referentiewaarde te vermenigvuldigen met een factor 0,85. Vanaf 2030 stemt een dergelijk quotum overeen met de referentiewaarde vermenigvuldigd met de maximale hoeveelheid voor het jaar waarvoor het quotum wordt toegewezen, gedeeld door de maximale hoeveelheid voor het jaar 2025.
Indien na de toewijzing van het volledige in de tweede alinea bedoelde quotum de maximale hoeveelheid wordt overschreden, worden alle quota proportioneel verlaagd.
2) Bepaling van het quotum dat wordt toegewezen aan ondernemingen die een verklaring op grond van artikel 17, lid 3, hebben ingediend.
De totale som van de uit hoofde van punt 1 toegewezen quota wordt afgetrokken van de maximale hoeveelheid voor het betrokken jaar als vastgesteld in bijlage VII om de reserve te bepalen die wordt toegewezen aan de ondernemingen die een verklaring uit hoofde van artikel 17, lid 3, hebben ingediend.
Elke onderneming ontvangt een toewijzing die overeenkomt met een proportioneel aandeel van de reserve.
```

### eu-f-gas-regulation-2024-573 p-237e611b9d463dc96980cbf6 (context by lk-d1b3f8e6-a37b-4ce2-9d81-b6c21f3a000b)

```text
Het proportionele aandeel wordt berekend door 100 te delen door het aantal ondernemingen dat een verklaring heeft ingediend.
3) De overeenkomstig artikel 31 vastgestelde sancties worden bij de bovengenoemde berekeningen in aanmerking genomen.
BIJLAGE IX
Op grond van artikel 26 te rapporteren gegevens
1) Elke in artikel 26, lid 1, eerste alinea, bedoelde producent brengt verslag uit over:
a)
de totale hoeveelheid van elke in de bijlagen I, II en III genoemde stof die hij in de Unie heeft geproduceerd, met inbegrip van de bijproductie, waarbij onderscheid wordt gemaakt tussen de opgevangen en niet opgevangen hoeveelheden, en wordt aangegeven welke hoeveelheden van de niet opgevangen hoeveelheden van die productie of bijproductie zijn vernietigd, of, indien opgevangen, de hoeveelheden die zijn vernietigd voordat zij in de handel werden gebracht, hetzij in de inrichtingen van de producent, hetzij ter vernietiging aan een andere onderneming overgedragen, alsook welke onderneming de vernietiging heeft uitgevoerd:
b)
de belangrijkste toepassingscategorieën waarin de stof wordt gebruikt;
c)
de hoeveelheden van elke in de bijlagen I, II en III genoemde stof die hij in de Unie in de handel heeft gebracht, met afzonderlijke vermelding van:
i)
de hoeveelheden die in de handel worden gebracht voor gebruik als grondstof, met inbegrip, uitsluitend voor HFK-23, na voorafgaande opvanging of zonder voorafgaande opvanging;
ii)
rechtstreekse uitvoer;
iii)
de productie van doseerinhalatoren voor de toediening van farmaceutische ingrediënten;
iv)
gebruik in militaire apparatuur;
v)
```

### eu-f-gas-regulation-2024-573 p-65d6b850107ef57f44327a77 (context by lk-d1c7a2b9-a71c-4bd3-9e82-c8d2a7f10007, lk-e71f2c9b-a71c-4bd3-9e82-c8d2a7f10006)

```text
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening, en in het licht van de door het Europees Geneesmiddelenbureau verstrekte gegevens, kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een in de tijd beperkte vrijstelling van maximaal vier jaar verlenen om fluorkoolwaterstoffen voor gebruik in specifieke toepassingen, of specifieke categorieën producten of apparatuur, van de in lid 1 vastgelegde quotumvereiste uit te sluiten, indien in het verzoek is aangetoond dat:
a)
voor die specifieke toepassingen, producten of apparatuur, geen alternatieven beschikbaar zijn of om technische of veiligheidsredenen of wegens risico’s voor de volksgezondheid niet gebruikt kunnen worden, en
b)
een toereikend aanbod van fluorkoolwaterstoffen niet kan worden gewaarborgd zonder dat zulks buitensporige kosten met zich meebrengt.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
De emissie van fluorkoolwaterstoffen tijdens de productie wordt beschouwd als zijnde in de handel gebracht in het jaar waarin de emissie plaatsvindt.
6.
Dit artikel en de artikelen 17, 20, 29 en 31 zijn ook van toepassing op fluorkoolwaterstoffen in vooraf gemengde polyolen.
```

### eu-f-gas-regulation-2024-573 p-b93db57dd2ca19dbe021020f (cited by lk-d1c7a2b9-a71c-4bd3-9e82-c8d2a7f10007, lk-e71f2c9b-a71c-4bd3-9e82-c8d2a7f10006)

```text
Artikel 17
Vaststelling van referentiewaarden en quotumtoewijzingen voor het in de handel brengen van fluorkoolwaterstoffen
1.
Uiterlijk op 31 oktober 2024 en vervolgens ten minste om de drie jaar bepaalt de Commissie overeenkomstig bijlage VII referentiewaarden voor producenten en importeurs voor het in de handel brengen van fluorkoolwaterstoffen.
De Commissie bepaalt die referentiewaarden voor alle producenten en importeurs die in de voorbije drie jaar fluorkoolwaterstoffen in de handel hebben gebracht door middel van een uitvoeringshandeling waarbij voor alle producenten en importeurs referentiewaarden worden vastgesteld. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
2.
Een producent of importeur kan de Commissie in kennis stellen van een permanente opvolging of overname van het deel van zijn bedrijf dat voor dit artikel relevant is, met als gevolg een wijziging van zijn referentiewaarden en die van zijn rechtsopvolger.
De Commissie kan daarover relevante documentatie opvragen. De aangepaste referentiewaarden worden beschikbaar gesteld in het F-gasportaal.
3.
Uiterlijk op 1 juni 2024 en uiterlijk op 1 april 2027 en vervolgens ten minste om de drie jaar kunnen producenten en importeurs een verklaring afleggen om quota uit de in bijlage VIII bedoelde reserve te ontvangen via het F-gasportaal.
4.
Uiterlijk op 31 december 2024 en vervolgens elk jaar wijst de Commissie op grond van bijlage VIII quota toe aan iedere producent en importeur om fluorkoolwaterstoffen in de handel te brengen. De quota worden via het F-gasportaal aan de producenten en importeurs meegedeeld.
5.
De quotatoewijzingen worden pas toegewezen na betaling van het verschuldigde bedrag, dat gelijk is aan drie euro per ton CO2-equivalent van het toe te wijzen quotum. Producenten en importeurs worden via het F-gasportaal in kennis gesteld van het totale bedrag dat zij verschuldigd zijn voor hun berekende maximale quotumtoewijzing voor het volgende kalenderjaar en van de uiterste datum van betaling. De Commissie kan door middel van uitvoeringshandelingen in detail vaststellen hoe het verschuldigde bedrag moet worden betaald. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
Het is producenten en importeurs toegestaan om slechts te betalen voor een deel van de berekende maximale quotumtoewijzing die hun wordt aangeboden. In dat geval wordt aan die producenten en importeurs het quotum toegewezen dat overeenkomt met de betaling die zij binnen de in de eerste alinea bedoelde termijn hebben verricht.
Tot en met 31 december 2027 herverdeelt de Commissie de quota waarvoor binnen de gestelde termijn geen betaling is verricht kosteloos onder uitsluitend die producenten en importeurs die het totale verschuldigde bedrag voor hun berekende maximale quotumtoewijzing zoals bedoeld in de eerste alinea hebben betaald, en die een verklaring zoals bedoeld in lid 3 hebben ingediend. Die herverdeling gebeurt op basis van het aandeel dat elke producent of importeur heeft in de som van alle berekende maximumquota die aan producenten en importeurs zijn aangeboden en volledig door hen zijn betaald. Vanaf 1 januari 2028 wordt het quotum waarvoor binnen de gestelde termijn geen betaling is verricht, afgeschaft.
De Commissie is gemachtigd de in bijlage VII vermelde maximumhoeveelheid niet volledig toe te wijzen of extra quota toe te wijzen als noodmaatregel voor uitvoeringsproblemen tijdens de toewijzingsperiode.
6.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen tot wijziging van lid 5 van dit artikel met betrekking tot de voor de toewijzing van quota verschuldigde bedragen en het mechanisme voor de toewijzing van resterende quota, ter compensatie van de inflatie.
7.
```

### eu-f-gas-regulation-2024-573 p-b6e5b0e8e5e0f709e197b295 (context by lk-d1c7a2b9-a71c-4bd3-9e82-c8d2a7f10007, lk-de7b9f30-e16a-4db8-9ac3-d0a3b7c10004, lk-e71f2c9b-a71c-4bd3-9e82-c8d2a7f10006)

```text
Elk jaar, of vaker naar aanleiding van een met redenen omkleed verzoek van een bevoegde autoriteit van een lidstaat, beoordeelt de Commissie, na raadpleging van relevante belanghebbenden, het effect van het in bijlage VII vastgestelde systeem voor de uitfasering van quota op de warmtepompmarkt van de Unie, waarbij zij rekening houdt met relevante factoren, met name de ontwikkeling van de prijzen van de in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen, de snelheid van de groei van het aantal warmtepompen waarvoor dergelijke gassen nog nodig zijn, de marktintroductie van alternatieve technologieën en de status met betrekking tot het uit hoofde van het REPowerEU-plan vastgestelde streefcijfer voor de uitrol van warmtepompen. De Commissie neemt de conclusies van die beoordelingen op in het desbetreffende jaarlijkse activiteitenverslag over klimaatactie.
Wanneer uit de beoordeling blijkt dat er een ernstig tekort is aan gefluoreerde broeikasgassen die zijn opgenomen in deel 1 van bijlage I voor de uitrol van warmtepompen, waardoor de verwezenlijking van de REPowerEU-doelstellingen voor de uitrol van warmtepompen in gevaar kan komen, stelt de Commissie overeenkomstig artikel 32 gedelegeerde handelingen vast om bijlage VII te wijzigen teneinde het in de handel brengen van een in bijlage I vermelde hoeveelheid gefluoreerde broeikasgassen mogelijk te maken, naast de quota in bijlage VII, respectievelijk tot 4 410 247 ton CO2-equivalent per jaar voor de periode 2025-2026 en tot 1 425 536 ton CO2-equivalent per jaar voor de periode 2027-2029.
Wanneer de Commissie een gedelegeerde handeling zoals bedoeld in de tweede alinea van dit artikel vaststelt, worden de extra quota verdeeld onder producenten en importeurs die in het voorgaande jaar uit hoofde van artikel 26 verslag hebben uitgebracht over warmtepompgebruik als een van de belangrijkste toepassingscategorieën waarin de stof wordt gebruikt, naar aanleiding van hun verzoek dat zij bij het F-gasportaal hebben ingediend.
8.
De ontvangsten uit de quotumtoewijzingen vormen externe bestemmingsontvangsten in de zin van artikel 21, lid 5, van Verordening (EU, Euratom) 2018/1046 van het Europees Parlement en de Raad ( 2 ). Die ontvangsten worden geboekt onder het LIFE-programma en onder rubriek 7 van het meerjarig financieel kader (Europees openbaar bestuur) om de kosten te dekken van extern personeel dat zich bezighoudt met het beheer van de quotumtoewijzingen, IT-diensten en vergunningensystemen voor de uitvoering van deze verordening en het toezicht op de naleving van het protocol. De inkomsten die worden gebruikt om die kosten te dekken, mogen het jaarlijkse maximumbedrag van 3 miljoen EUR niet overschrijden. Resterende ontvangsten na aftrek van die kosten worden opgenomen in de begroting van de Unie.
```

### eu-f-gas-regulation-2024-573 p-85384a4d0134cd79db2920c0 (cited by lk-de7b9f30-e16a-4db8-9ac3-d0a3b7c10004)

```text
Artikel 18
Voorwaarden voor registratie en ontvangst van quota
1.
Quota worden uitsluitend toegewezen aan producenten of importeurs die een vestiging hebben binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening en van de vereisten van titel II van Verordening (EG) nr. 1907/2006 op zich neemt. De enige vertegenwoordiger kan dezelfde zijn als die welke is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
2.
Alleen producenten en importeurs die gedurende drie opeenvolgende jaren voorafgaand aan de toewijzingsperiode ervaring hebben opgedaan in de handel met chemische stoffen, of met de service van koeling-, klimaatregelings-, of brandbeveiligingsapparatuur of van warmtepompen, kunnen een in artikel 17, lid 3, bedoelde verklaring indienen of op die basis een quotum op grond van artikel 17, lid 4, toegewezen krijgen. De producenten en importeurs leggen de Commissie daartoe desgevraagd bewijsstukken voor.
3.
Met het oog op de registratie in het F-gasportaal moeten producenten en importeurs een fysiek adres opgeven waar de onderneming is gevestigd en van waaruit zij haar activiteiten uitoefent. Per fysiek adres mag slechts één onderneming zijn geregistreerd.
Voor de indiening van een quotaverklaring op grond van artikel 17, lid 3, en voor de ontvangst van de quotumtoewijzing op grond van artikel 17, lid 4, alsook voor de vaststelling van de referentiewaarden op grond van artikel 17, lid 1, worden alle ondernemingen met dezelfde uiteindelijke begunstigde als een onderneming beschouwd. Tenzij anders aangegeven door de uiteindelijke begunstigde, heeft alleen de onderneming die als eerste in het F-gasportaal is ingeschreven recht op een referentiewaarde op grond van artikel 17, lid 1, en op een quotumtoewijzing op grond van artikel 17, lid 4.
```

### eu-f-gas-regulation-2024-573 p-d02b3ed320151f62d82ea898 (context by lk-de7b9f30-e16a-4db8-9ac3-d0a3b7c10004)

```text
Artikel 19
Met fluorkoolwaterstoffen voorgevulde producten of apparatuur
1.
Met in deel 1 van bijlage I vermelde stoffen voorgevulde koeling- en klimaatregelingsapparatuur, warmtepompen en doseerinhalatoren worden niet in de handel gebracht, tenzij die stoffen waarmee die producten of apparatuur zijn (is) voorgevuld, zijn opgenomen in de in dit hoofdstuk bedoelde quotumregeling.
Het in de eerste alinea vastgestelde verbod is met ingang van 1 januari 2025 van toepassing op dergelijke doseerinhalatoren.
2.
Bij het in de handel brengen van de in lid 1 bedoelde voorgevulde producten of apparatuur moeten fabrikanten en importeurs van producten of apparatuur ervoor zorgen dat de naleving van lid 1 volledig gedocumenteerd is en stellen zij in dat verband een conformiteitsverklaring op.
Door de opstelling van de conformiteitsverklaring nemen de fabrikanten en importeurs van producten of apparatuur de verantwoordelijkheid op zich voor de naleving van dit lid en lid 1.
Fabrikanten en importeurs van producten of apparatuur bewaren de documentatie en de conformiteitsverklaring gedurende een periode van minstens vijf jaar nadat die producten of apparatuur in de handel zijn (is) gebracht en zij stellen die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
3.
Indien fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur niet vóór het vullen van de producten of apparatuur in de handel zijn gebracht, zorgen de importeurs van die producten of apparatuur er met ingang van 30 april 2025 en vervolgens elk jaar voor dat de nauwkeurigheid van de documentatie, de conformiteitsverklaring en de waarheidsgetrouwheid van hun verslag op grond van artikel 26, lid 7, voor het voorafgaande kalenderjaar, met een redelijke mate van zekerheid, door een onafhankelijke, in het F-gasportaal geregistreerde auditor wordt bevestigd.
De onafhankelijke auditor is:
a)
ofwel erkend op grond van Richtlijn 2003/87/EG van het Europees Parlement en de Raad ( 3 ), ofwel
b)
overeenkomstig de wetgeving van de betrokken lidstaat geaccrediteerd om financiële staten te verifiëren.
4.
De Commissie bepaalt, door middel van uitvoeringshandelingen, de nadere regelingen met betrekking tot de in lid 2 bedoelde conformiteitsverklaring, de verificatie door de onafhankelijke auditor en de accreditatie van auditors. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Een importeur van de in lid 1 bedoelde producten of apparatuur die geen vestiging binnen de Unie heeft, wijst een enige vertegenwoordiger met een vestiging binnen de Unie aan die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt. De enige vertegenwoordiger kan dezelfde zijn als die welke is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

