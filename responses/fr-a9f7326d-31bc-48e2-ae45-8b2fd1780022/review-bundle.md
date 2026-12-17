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
  "seconds": 13.0,
  "detail": "run by the remote factory executor at 564e5d980aad3d0ed8f105bf586156dbaf146573"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.6,
  "detail": "run by the remote factory executor at 564e5d980aad3d0ed8f105bf586156dbaf146573"
 }
]
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000001

- inputSha256: `447c55ecf92e64847ca5c84fedf62d4296a6cbdc4d73ec22c63a804cf9730973`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b89e8da3-c7f3-4f78-9ac8-000000000001",
 "kind": "prohibition",
 "title": "CPR Article 11(3)(c–f): national requirements in harmonised zone",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-8d457abf9cd25801e50e3abf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "er worden geen andere markeringen vereist om aan te tonen dat is voldaan aan de eisen of om de aangegeven prestaties met betrekking tot de essentiële kenmerken die onder de geharmoniseerde zone vallen te vermelden, dan de CE-markering, en alle bestaande bepalingen in nationale maatregelen die dergelijke markeringen voorschrijven, worden ingetrokken;"
  },
  {
   "id": "e2",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-8d457abf9cd25801e50e3abf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de nationale wettelijke en bestuursrechtelijke maatregelen nemen de overeenkomstig artikel 5, lid 5, vastgestelde drempelniveaus in acht;"
  },
  {
   "id": "e3",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-8d457abf9cd25801e50e3abf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de nationale wettelijke en bestuursrechtelijke maatregelen worden niet gebaseerd op andere klassen, subklassen of aanvullende klassen dan die welke overeenkomstig artikel 5 zijn vastgesteld;"
  },
  {
   "id": "e4",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-8d457abf9cd25801e50e3abf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de nationale wettelijke en bestuursrechtelijke maatregelen vereisen niet meer beoordelingen en verificaties dan die welke overeenkomstig artikel 10, lid 1, zijn vastgesteld."
  }
 ],
 "actor": {
  "text": "Member State",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "Do not require additional markings demonstrating covered requirements or declared performance other than CE marking; withdraw existing national provisions requiring them. Respect established threshold levels, classes and assessment and verification requirements.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Read with Article 11(2–3) and the scope of the applicable harmonised zone.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.",
  "Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."
 ]
}
```

### eu-construction-products-regulation-2024-3110 p-5a4a80a74904e25d677d44aa (context)

```text
Artikel 11
Geharmoniseerde zone en nationale maatregelen
1. Deze verordening en de overeenkomstig deze verordening vastgestelde geharmoniseerde technische specificaties vormen samen een “geharmoniseerde zone”.
De geharmoniseerde zone omvat alle producten waarvoor geharmoniseerde technische specificaties gelden.
Geharmoniseerde technische specificaties worden geacht alomvattend te zijn op de volgende punten:
a)
de vaststelling van alle essentiële kenmerken en beoordelingsmethoden ervan;
b)
het specificeren van alle productvereisten die niet onder ander Unierecht vallen; alsook
c)
de vaststelling van de toepasselijke beoordelings- en verificatiesystemen.
Geharmoniseerde technische specificaties voor nieuwe producten zijn van toepassing op gebruikte producten uit derde landen, tenzij de geharmoniseerde technische specificatie uitdrukkelijk voorziet in regels voor gebruikte producten.
2. De lidstaten nemen de geharmoniseerde zone in acht in hun nationale wettelijke en bestuursrechtelijke maatregelen en verbieden noch belemmeren het op de markt aanbieden van de onder die zone vallende producten wanneer die producten in overeenstemming zijn met deze verordening. De lidstaten stellen geen andere essentiële kenmerken en bijbehorende beoordelingsmethoden of productvereisten vast dan degene die zijn opgenomen in de geharmoniseerde technische specificaties.
De geharmoniseerde zone doet geen afbreuk aan het recht van de lidstaten om nationale voorschriften vast te stellen voor het gebruik van producten waarvoor geharmoniseerde technische specificaties gelden. Beoordelingsmethoden en systemen voor de beoordeling en verificatie die zijn opgenomen in dergelijke nationale vereisten moeten in overeenstemming zijn met de toepasselijke geharmoniseerde technische specificaties.
De lidstaten zorgen ervoor dat het op de markt aanbieden van onder de geharmoniseerde zone vallende producten die in overeenstemming zijn met deze verordening niet wordt belemmerd door regels of voorwaarden die zijn opgelegd door overheidsorganen of door particuliere instellingen die als overheidsbedrijf of particuliere instellingen die op grond van een monopoliepositie of overheidsmandaat als overheidsorgaan optreden.
3. Bij het nakomen van de in lid 2 bedoelde verplichtingen passen de lidstaten met name de volgende regels toe:
a)
er worden geen andere eisen inzake informatie of registratie in verband met het in de handel brengen van het product vastgesteld naast die welke in de geharmoniseerde zone zijn vastgelegd;
b)
er worden geen andere beoordelingen van het product verplicht gesteld dan die welke in de geharmoniseerde zone zijn vastgesteld;
```

### eu-construction-products-regulation-2024-3110 p-8d457abf9cd25801e50e3abf (cited)

```text
c)
er worden geen andere markeringen vereist om aan te tonen dat is voldaan aan de eisen of om de aangegeven prestaties met betrekking tot de essentiële kenmerken die onder de geharmoniseerde zone vallen te vermelden, dan de CE-markering, en alle bestaande bepalingen in nationale maatregelen die dergelijke markeringen voorschrijven, worden ingetrokken;
d)
de nationale wettelijke en bestuursrechtelijke maatregelen nemen de overeenkomstig artikel 5, lid 5, vastgestelde drempelniveaus in acht;
e)
de nationale wettelijke en bestuursrechtelijke maatregelen worden niet gebaseerd op andere klassen, subklassen of aanvullende klassen dan die welke overeenkomstig artikel 5 zijn vastgesteld;
f)
de nationale wettelijke en bestuursrechtelijke maatregelen vereisen niet meer beoordelingen en verificaties dan die welke overeenkomstig artikel 10, lid 1, zijn vastgesteld.
4. De lidstaten registreren in de bij Verordening (EU) 2018/1724 van het Europees Parlement en de Raad (25) ingestelde digitale toegangspoort alle nationale wettelijke en bestuursrechtelijke maatregelen met betrekking tot bouwproducten op hun grondgebied die onder de geharmoniseerde zone vallen.
5. Wanneer een lidstaat het om dwingende redenen van gezondheid en veiligheid van personen of om dwingende redenen van bescherming van het milieu en om onmiddellijke regelgevingsbehoeften aan te pakken noodzakelijk acht om maatregelen te nemen die van toepassing zijn op producten binnen de geharmoniseerde zone met betrekking tot kenmerken die niet in geharmoniseerde technische specificaties zijn vastgesteld, stelt hij de Commissie daarvan in kennis, waarbij hij de noodzaak van de genomen maatregelen motiveert en hij de regelgevingsbehoefte die hij beoogt aan te pakken toelicht.
Daartoe maken de lidstaten gebruik van de bij Richtlijn (EU) 2015/1535 van het Europees Parlement en de Raad (26) ingestelde procedure. Daarbij verwijzen de lidstaten naar dit lid en specificeren zij welke elementen deel uitmaken van de maatregel.
De Commissie antwoordt op de kennisgeving binnen de termijnen die zijn vastgesteld in de bij Richtlijn (EU) 2015/1535 ingestelde procedure. Binnen zes maanden na de kennisgeving dient de Commissie een voorstel tot machtiging in overeenkomstig lid 6 van dit artikel of deelt zij mee waarom zij de nationale maatregel afwijst.
Na ontvangst van een kennisgeving zoals bedoeld in de eerste alinea legt de Commissie, ongeacht of zij voornemens is de maatregel goed te keuren, de zaak onverwijld voor aan de deskundigengroep voor het acquis bouwproductenverordening voor overleg over de vraag of bij wijze van prioriteit bijwerkingen van bestaande geharmoniseerde prestatienormen moeten worden gevraagd.
6. De Commissie stelt een uitvoeringshandeling vast om voor de nationale maatregel waarvan uit hoofde van lid 5 kennis is gegeven toestemming te verlenen wanneer:
a)
de aangemelde maatregel naar behoren gerechtvaardigd lijkt in het licht van dwingende redenen van gezondheid en veiligheid van personen of dwingende redenen van bescherming van het milieu, met inbegrip van het klimaat;
b)
de regelgevingsbehoefte niet onder geharmoniseerde technische specificaties of ander Unierecht valt;
c)
de aangemelde maatregel geen marktdeelnemers uit andere lidstaten discrimineert;
```

### eu-construction-products-regulation-2024-3110 p-3c934baebb6e2d7c21bf3c36 (context)

```text
d)
de aangemelde maatregel in staat is in de desbetreffende regelgevingsbehoefte te voorzien;
e)
de aangemelde maatregel geen ernstige belemmering vormt voor de werking van de interne markt, en
f)
de aangemelde maatregel naar verwachting niet onder een geharmoniseerde norm zal vallen die binnen één jaar na de datum van de in lid 5 van dit artikel bedoelde kennisgeving moet worden ingediend naar aanleiding van een normalisatieverzoek op grond van artikel 5, lid 2, of er op het moment van die kennisgeving geen uitvoeringshandeling zoals bedoeld in artikel 6, lid 1, aan het in artikel 90, lid 1, bedoelde comité is voorgelegd.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 3, bedoelde onderzoeksprocedure. Zij worden ingetrokken zodra de regelgevingsbehoefte is gedekt door geharmoniseerde technische specificaties of ander Unierecht.
Om naar behoren gemotiveerde redenen van urgentie in verband met de gezondheid en veiligheid van personen of met de bescherming van het milieu stelt de Commissie onmiddellijk toepasselijke uitvoeringshandelingen vast overeenkomstig de in artikel 90, lid 4, bedoelde procedure.
7. Deze verordening doet geen afbreuk aan de mogelijkheid voor de lidstaten om verplichte statiegeldregelingen in te voeren of fabrikanten te verplichten om te aanvaarden dat zij rechtstreeks of via hun importeurs en distributeurs hun nieuwe, overtollige of onverkochte niet als maatwerk vervaardigde producten terugnemen die zich in een toestand bevinden die gelijkwaardig is aan die waarin zij in de handel zijn gebracht, mits de maatregel marktdeelnemers in andere lidstaten niet direct of indirect discrimineert.
8. Deze verordening doet geen afbreuk aan de mogelijkheid voor de lidstaten om de vernietiging van overtollige of onverkochte producten te verbieden of de vernietiging van die producten afhankelijk stellen van de voorwaarde dat zij vooraf op een nationaal tussenhandelplatform voor niet-commercieel gebruik van producten beschikbaar worden gesteld.
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000002

- inputSha256: `9b9243e02b132507be78f6e5ac37dbbb88cb4d403e051881f011a9a981aed3eb`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b89e8da3-c7f3-4f78-9ac8-000000000002",
 "kind": "deadline",
 "title": "CPR Article 11(5): exceptional national measures response",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-8d457abf9cd25801e50e3abf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Commissie antwoordt op de kennisgeving binnen de termijnen die zijn vastgesteld in de bij Richtlijn (EU) 2015/1535 ingestelde procedure. Binnen zes maanden na de kennisgeving dient de Commissie een voorstel tot machtiging in overeenkomstig lid 6 van dit artikel of deelt zij mee waarom zij de nationale maatregel afwijst."
  }
 ],
 "actor": {
  "text": "Commission",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Respond to notification of urgent national measures addressing characteristics not specified in harmonised technical specifications under the referenced notification procedure; submit an authorisation proposal under paragraph 6 or explain rejection.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "The measure is notified under Article 11(5); verify the separate notification procedure and substantive conditions.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Within six months of notification for the authorisation proposal or rejection explanation.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.",
  "Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."
 ]
}
```

### eu-construction-products-regulation-2024-3110 p-5a4a80a74904e25d677d44aa (context)

```text
Artikel 11
Geharmoniseerde zone en nationale maatregelen
1. Deze verordening en de overeenkomstig deze verordening vastgestelde geharmoniseerde technische specificaties vormen samen een “geharmoniseerde zone”.
De geharmoniseerde zone omvat alle producten waarvoor geharmoniseerde technische specificaties gelden.
Geharmoniseerde technische specificaties worden geacht alomvattend te zijn op de volgende punten:
a)
de vaststelling van alle essentiële kenmerken en beoordelingsmethoden ervan;
b)
het specificeren van alle productvereisten die niet onder ander Unierecht vallen; alsook
c)
de vaststelling van de toepasselijke beoordelings- en verificatiesystemen.
Geharmoniseerde technische specificaties voor nieuwe producten zijn van toepassing op gebruikte producten uit derde landen, tenzij de geharmoniseerde technische specificatie uitdrukkelijk voorziet in regels voor gebruikte producten.
2. De lidstaten nemen de geharmoniseerde zone in acht in hun nationale wettelijke en bestuursrechtelijke maatregelen en verbieden noch belemmeren het op de markt aanbieden van de onder die zone vallende producten wanneer die producten in overeenstemming zijn met deze verordening. De lidstaten stellen geen andere essentiële kenmerken en bijbehorende beoordelingsmethoden of productvereisten vast dan degene die zijn opgenomen in de geharmoniseerde technische specificaties.
De geharmoniseerde zone doet geen afbreuk aan het recht van de lidstaten om nationale voorschriften vast te stellen voor het gebruik van producten waarvoor geharmoniseerde technische specificaties gelden. Beoordelingsmethoden en systemen voor de beoordeling en verificatie die zijn opgenomen in dergelijke nationale vereisten moeten in overeenstemming zijn met de toepasselijke geharmoniseerde technische specificaties.
De lidstaten zorgen ervoor dat het op de markt aanbieden van onder de geharmoniseerde zone vallende producten die in overeenstemming zijn met deze verordening niet wordt belemmerd door regels of voorwaarden die zijn opgelegd door overheidsorganen of door particuliere instellingen die als overheidsbedrijf of particuliere instellingen die op grond van een monopoliepositie of overheidsmandaat als overheidsorgaan optreden.
3. Bij het nakomen van de in lid 2 bedoelde verplichtingen passen de lidstaten met name de volgende regels toe:
a)
er worden geen andere eisen inzake informatie of registratie in verband met het in de handel brengen van het product vastgesteld naast die welke in de geharmoniseerde zone zijn vastgelegd;
b)
er worden geen andere beoordelingen van het product verplicht gesteld dan die welke in de geharmoniseerde zone zijn vastgesteld;
```

### eu-construction-products-regulation-2024-3110 p-8d457abf9cd25801e50e3abf (cited)

```text
c)
er worden geen andere markeringen vereist om aan te tonen dat is voldaan aan de eisen of om de aangegeven prestaties met betrekking tot de essentiële kenmerken die onder de geharmoniseerde zone vallen te vermelden, dan de CE-markering, en alle bestaande bepalingen in nationale maatregelen die dergelijke markeringen voorschrijven, worden ingetrokken;
d)
de nationale wettelijke en bestuursrechtelijke maatregelen nemen de overeenkomstig artikel 5, lid 5, vastgestelde drempelniveaus in acht;
e)
de nationale wettelijke en bestuursrechtelijke maatregelen worden niet gebaseerd op andere klassen, subklassen of aanvullende klassen dan die welke overeenkomstig artikel 5 zijn vastgesteld;
f)
de nationale wettelijke en bestuursrechtelijke maatregelen vereisen niet meer beoordelingen en verificaties dan die welke overeenkomstig artikel 10, lid 1, zijn vastgesteld.
4. De lidstaten registreren in de bij Verordening (EU) 2018/1724 van het Europees Parlement en de Raad (25) ingestelde digitale toegangspoort alle nationale wettelijke en bestuursrechtelijke maatregelen met betrekking tot bouwproducten op hun grondgebied die onder de geharmoniseerde zone vallen.
5. Wanneer een lidstaat het om dwingende redenen van gezondheid en veiligheid van personen of om dwingende redenen van bescherming van het milieu en om onmiddellijke regelgevingsbehoeften aan te pakken noodzakelijk acht om maatregelen te nemen die van toepassing zijn op producten binnen de geharmoniseerde zone met betrekking tot kenmerken die niet in geharmoniseerde technische specificaties zijn vastgesteld, stelt hij de Commissie daarvan in kennis, waarbij hij de noodzaak van de genomen maatregelen motiveert en hij de regelgevingsbehoefte die hij beoogt aan te pakken toelicht.
Daartoe maken de lidstaten gebruik van de bij Richtlijn (EU) 2015/1535 van het Europees Parlement en de Raad (26) ingestelde procedure. Daarbij verwijzen de lidstaten naar dit lid en specificeren zij welke elementen deel uitmaken van de maatregel.
De Commissie antwoordt op de kennisgeving binnen de termijnen die zijn vastgesteld in de bij Richtlijn (EU) 2015/1535 ingestelde procedure. Binnen zes maanden na de kennisgeving dient de Commissie een voorstel tot machtiging in overeenkomstig lid 6 van dit artikel of deelt zij mee waarom zij de nationale maatregel afwijst.
Na ontvangst van een kennisgeving zoals bedoeld in de eerste alinea legt de Commissie, ongeacht of zij voornemens is de maatregel goed te keuren, de zaak onverwijld voor aan de deskundigengroep voor het acquis bouwproductenverordening voor overleg over de vraag of bij wijze van prioriteit bijwerkingen van bestaande geharmoniseerde prestatienormen moeten worden gevraagd.
6. De Commissie stelt een uitvoeringshandeling vast om voor de nationale maatregel waarvan uit hoofde van lid 5 kennis is gegeven toestemming te verlenen wanneer:
a)
de aangemelde maatregel naar behoren gerechtvaardigd lijkt in het licht van dwingende redenen van gezondheid en veiligheid van personen of dwingende redenen van bescherming van het milieu, met inbegrip van het klimaat;
b)
de regelgevingsbehoefte niet onder geharmoniseerde technische specificaties of ander Unierecht valt;
c)
de aangemelde maatregel geen marktdeelnemers uit andere lidstaten discrimineert;
```

### eu-construction-products-regulation-2024-3110 p-3c934baebb6e2d7c21bf3c36 (context)

```text
d)
de aangemelde maatregel in staat is in de desbetreffende regelgevingsbehoefte te voorzien;
e)
de aangemelde maatregel geen ernstige belemmering vormt voor de werking van de interne markt, en
f)
de aangemelde maatregel naar verwachting niet onder een geharmoniseerde norm zal vallen die binnen één jaar na de datum van de in lid 5 van dit artikel bedoelde kennisgeving moet worden ingediend naar aanleiding van een normalisatieverzoek op grond van artikel 5, lid 2, of er op het moment van die kennisgeving geen uitvoeringshandeling zoals bedoeld in artikel 6, lid 1, aan het in artikel 90, lid 1, bedoelde comité is voorgelegd.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 3, bedoelde onderzoeksprocedure. Zij worden ingetrokken zodra de regelgevingsbehoefte is gedekt door geharmoniseerde technische specificaties of ander Unierecht.
Om naar behoren gemotiveerde redenen van urgentie in verband met de gezondheid en veiligheid van personen of met de bescherming van het milieu stelt de Commissie onmiddellijk toepasselijke uitvoeringshandelingen vast overeenkomstig de in artikel 90, lid 4, bedoelde procedure.
7. Deze verordening doet geen afbreuk aan de mogelijkheid voor de lidstaten om verplichte statiegeldregelingen in te voeren of fabrikanten te verplichten om te aanvaarden dat zij rechtstreeks of via hun importeurs en distributeurs hun nieuwe, overtollige of onverkochte niet als maatwerk vervaardigde producten terugnemen die zich in een toestand bevinden die gelijkwaardig is aan die waarin zij in de handel zijn gebracht, mits de maatregel marktdeelnemers in andere lidstaten niet direct of indirect discrimineert.
8. Deze verordening doet geen afbreuk aan de mogelijkheid voor de lidstaten om de vernietiging van overtollige of onverkochte producten te verbieden of de vernietiging van die producten afhankelijk stellen van de voorwaarde dat zij vooraf op een nationaal tussenhandelplatform voor niet-commercieel gebruik van producten beschikbaar worden gesteld.
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000003

- inputSha256: `af2b51e5c282c3cc2baf39081c446153532c90514771ec5721060e587ce391ac`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b89e8da3-c7f3-4f78-9ac8-000000000003",
 "kind": "reference",
 "title": "CPR Article 11(6): authorisation conditions for national measures",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-8d457abf9cd25801e50e3abf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "6. De Commissie stelt een uitvoeringshandeling vast om voor de nationale maatregel waarvan uit hoofde van lid 5 kennis is gegeven toestemming te verlenen wanneer:"
  },
  {
   "id": "e2",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-8d457abf9cd25801e50e3abf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de aangemelde maatregel naar behoren gerechtvaardigd lijkt in het licht van dwingende redenen van gezondheid en veiligheid van personen of dwingende redenen van bescherming van het milieu, met inbegrip van het klimaat;"
  },
  {
   "id": "e3",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-8d457abf9cd25801e50e3abf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de regelgevingsbehoefte niet onder geharmoniseerde technische specificaties of ander Unierecht valt;"
  },
  {
   "id": "e4",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-8d457abf9cd25801e50e3abf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de aangemelde maatregel geen marktdeelnemers uit andere lidstaten discrimineert;"
  },
  {
   "id": "e5",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-3c934baebb6e2d7c21bf3c36",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de aangemelde maatregel in staat is in de desbetreffende regelgevingsbehoefte te voorzien;"
  },
  {
   "id": "e6",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-3c934baebb6e2d7c21bf3c36",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de aangemelde maatregel geen ernstige belemmering vormt voor de werking van de interne markt, en"
  },
  {
   "id": "e7",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-3c934baebb6e2d7c21bf3c36",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de aangemelde maatregel naar verwachting niet onder een geharmoniseerde norm zal vallen die binnen één jaar na de datum van de in lid 5 van dit artikel bedoelde kennisgeving moet worden ingediend naar aanleiding van een normalisatieverzoek op grond van artikel 5, lid 2, of er op het moment van die kennisgeving geen uitvoeringshandeling zoals bedoeld in artikel 6, lid 1, aan het in artikel 90, lid 1, bedoelde comité is voorgelegd."
  },
  {
   "id": "e8",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-3c934baebb6e2d7c21bf3c36",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 3, bedoelde onderzoeksprocedure. Zij worden ingetrokken zodra de regelgevingsbehoefte is gedekt door geharmoniseerde technische specificaties of ander Unierecht."
  }
 ],
 "actor": {
  "text": "Commission",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8"
  ]
 },
 "action": {
  "text": "Authorise a notified measure by implementing act only if the listed conditions are satisfied; repeal the act once the regulatory need is covered by harmonised technical specifications or other Union law.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.",
  "Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."
 ]
}
```

### eu-construction-products-regulation-2024-3110 p-5a4a80a74904e25d677d44aa (context)

```text
Artikel 11
Geharmoniseerde zone en nationale maatregelen
1. Deze verordening en de overeenkomstig deze verordening vastgestelde geharmoniseerde technische specificaties vormen samen een “geharmoniseerde zone”.
De geharmoniseerde zone omvat alle producten waarvoor geharmoniseerde technische specificaties gelden.
Geharmoniseerde technische specificaties worden geacht alomvattend te zijn op de volgende punten:
a)
de vaststelling van alle essentiële kenmerken en beoordelingsmethoden ervan;
b)
het specificeren van alle productvereisten die niet onder ander Unierecht vallen; alsook
c)
de vaststelling van de toepasselijke beoordelings- en verificatiesystemen.
Geharmoniseerde technische specificaties voor nieuwe producten zijn van toepassing op gebruikte producten uit derde landen, tenzij de geharmoniseerde technische specificatie uitdrukkelijk voorziet in regels voor gebruikte producten.
2. De lidstaten nemen de geharmoniseerde zone in acht in hun nationale wettelijke en bestuursrechtelijke maatregelen en verbieden noch belemmeren het op de markt aanbieden van de onder die zone vallende producten wanneer die producten in overeenstemming zijn met deze verordening. De lidstaten stellen geen andere essentiële kenmerken en bijbehorende beoordelingsmethoden of productvereisten vast dan degene die zijn opgenomen in de geharmoniseerde technische specificaties.
De geharmoniseerde zone doet geen afbreuk aan het recht van de lidstaten om nationale voorschriften vast te stellen voor het gebruik van producten waarvoor geharmoniseerde technische specificaties gelden. Beoordelingsmethoden en systemen voor de beoordeling en verificatie die zijn opgenomen in dergelijke nationale vereisten moeten in overeenstemming zijn met de toepasselijke geharmoniseerde technische specificaties.
De lidstaten zorgen ervoor dat het op de markt aanbieden van onder de geharmoniseerde zone vallende producten die in overeenstemming zijn met deze verordening niet wordt belemmerd door regels of voorwaarden die zijn opgelegd door overheidsorganen of door particuliere instellingen die als overheidsbedrijf of particuliere instellingen die op grond van een monopoliepositie of overheidsmandaat als overheidsorgaan optreden.
3. Bij het nakomen van de in lid 2 bedoelde verplichtingen passen de lidstaten met name de volgende regels toe:
a)
er worden geen andere eisen inzake informatie of registratie in verband met het in de handel brengen van het product vastgesteld naast die welke in de geharmoniseerde zone zijn vastgelegd;
b)
er worden geen andere beoordelingen van het product verplicht gesteld dan die welke in de geharmoniseerde zone zijn vastgesteld;
```

### eu-construction-products-regulation-2024-3110 p-8d457abf9cd25801e50e3abf (cited)

```text
c)
er worden geen andere markeringen vereist om aan te tonen dat is voldaan aan de eisen of om de aangegeven prestaties met betrekking tot de essentiële kenmerken die onder de geharmoniseerde zone vallen te vermelden, dan de CE-markering, en alle bestaande bepalingen in nationale maatregelen die dergelijke markeringen voorschrijven, worden ingetrokken;
d)
de nationale wettelijke en bestuursrechtelijke maatregelen nemen de overeenkomstig artikel 5, lid 5, vastgestelde drempelniveaus in acht;
e)
de nationale wettelijke en bestuursrechtelijke maatregelen worden niet gebaseerd op andere klassen, subklassen of aanvullende klassen dan die welke overeenkomstig artikel 5 zijn vastgesteld;
f)
de nationale wettelijke en bestuursrechtelijke maatregelen vereisen niet meer beoordelingen en verificaties dan die welke overeenkomstig artikel 10, lid 1, zijn vastgesteld.
4. De lidstaten registreren in de bij Verordening (EU) 2018/1724 van het Europees Parlement en de Raad (25) ingestelde digitale toegangspoort alle nationale wettelijke en bestuursrechtelijke maatregelen met betrekking tot bouwproducten op hun grondgebied die onder de geharmoniseerde zone vallen.
5. Wanneer een lidstaat het om dwingende redenen van gezondheid en veiligheid van personen of om dwingende redenen van bescherming van het milieu en om onmiddellijke regelgevingsbehoeften aan te pakken noodzakelijk acht om maatregelen te nemen die van toepassing zijn op producten binnen de geharmoniseerde zone met betrekking tot kenmerken die niet in geharmoniseerde technische specificaties zijn vastgesteld, stelt hij de Commissie daarvan in kennis, waarbij hij de noodzaak van de genomen maatregelen motiveert en hij de regelgevingsbehoefte die hij beoogt aan te pakken toelicht.
Daartoe maken de lidstaten gebruik van de bij Richtlijn (EU) 2015/1535 van het Europees Parlement en de Raad (26) ingestelde procedure. Daarbij verwijzen de lidstaten naar dit lid en specificeren zij welke elementen deel uitmaken van de maatregel.
De Commissie antwoordt op de kennisgeving binnen de termijnen die zijn vastgesteld in de bij Richtlijn (EU) 2015/1535 ingestelde procedure. Binnen zes maanden na de kennisgeving dient de Commissie een voorstel tot machtiging in overeenkomstig lid 6 van dit artikel of deelt zij mee waarom zij de nationale maatregel afwijst.
Na ontvangst van een kennisgeving zoals bedoeld in de eerste alinea legt de Commissie, ongeacht of zij voornemens is de maatregel goed te keuren, de zaak onverwijld voor aan de deskundigengroep voor het acquis bouwproductenverordening voor overleg over de vraag of bij wijze van prioriteit bijwerkingen van bestaande geharmoniseerde prestatienormen moeten worden gevraagd.
6. De Commissie stelt een uitvoeringshandeling vast om voor de nationale maatregel waarvan uit hoofde van lid 5 kennis is gegeven toestemming te verlenen wanneer:
a)
de aangemelde maatregel naar behoren gerechtvaardigd lijkt in het licht van dwingende redenen van gezondheid en veiligheid van personen of dwingende redenen van bescherming van het milieu, met inbegrip van het klimaat;
b)
de regelgevingsbehoefte niet onder geharmoniseerde technische specificaties of ander Unierecht valt;
c)
de aangemelde maatregel geen marktdeelnemers uit andere lidstaten discrimineert;
```

### eu-construction-products-regulation-2024-3110 p-3c934baebb6e2d7c21bf3c36 (context)

```text
d)
de aangemelde maatregel in staat is in de desbetreffende regelgevingsbehoefte te voorzien;
e)
de aangemelde maatregel geen ernstige belemmering vormt voor de werking van de interne markt, en
f)
de aangemelde maatregel naar verwachting niet onder een geharmoniseerde norm zal vallen die binnen één jaar na de datum van de in lid 5 van dit artikel bedoelde kennisgeving moet worden ingediend naar aanleiding van een normalisatieverzoek op grond van artikel 5, lid 2, of er op het moment van die kennisgeving geen uitvoeringshandeling zoals bedoeld in artikel 6, lid 1, aan het in artikel 90, lid 1, bedoelde comité is voorgelegd.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 3, bedoelde onderzoeksprocedure. Zij worden ingetrokken zodra de regelgevingsbehoefte is gedekt door geharmoniseerde technische specificaties of ander Unierecht.
Om naar behoren gemotiveerde redenen van urgentie in verband met de gezondheid en veiligheid van personen of met de bescherming van het milieu stelt de Commissie onmiddellijk toepasselijke uitvoeringshandelingen vast overeenkomstig de in artikel 90, lid 4, bedoelde procedure.
7. Deze verordening doet geen afbreuk aan de mogelijkheid voor de lidstaten om verplichte statiegeldregelingen in te voeren of fabrikanten te verplichten om te aanvaarden dat zij rechtstreeks of via hun importeurs en distributeurs hun nieuwe, overtollige of onverkochte niet als maatwerk vervaardigde producten terugnemen die zich in een toestand bevinden die gelijkwaardig is aan die waarin zij in de handel zijn gebracht, mits de maatregel marktdeelnemers in andere lidstaten niet direct of indirect discrimineert.
8. Deze verordening doet geen afbreuk aan de mogelijkheid voor de lidstaten om de vernietiging van overtollige of onverkochte producten te verbieden of de vernietiging van die producten afhankelijk stellen van de voorwaarde dat zij vooraf op een nationaal tussenhandelplatform voor niet-commercieel gebruik van producten beschikbaar worden gesteld.
```

### eu-construction-products-regulation-2024-3110 p-06b0e81a3f5c756883303ca1 (context)

```text
Artikel 12
Verband met ander Unierecht
1. Om dubbele beoordeling van dezelfde aspecten van de gezondheid en veiligheid van personen of de bescherming van het milieu met betrekking tot producten te voorkomen, is de Commissie bevoegd deze verordening aan te vullen door middel van overeenkomstig artikel 89 vastgestelde gedelegeerde handelingen door de voorwaarden vast te stellen waaronder de verplichtingen in verband met de beoordeling van de prestaties van een product of de naleving van bepaalde productvereisten, met inbegrip van de gelijkwaardigheid van de uit hoofde van deze verordening vereiste beoordelings- en verificatiesystemen en de verplichtingen met betrekking tot de algemene productinformatie, de gebruiksaanwijzingen en de eisen inzake veiligheidsinformatie, kunnen worden vervuld door te voldoen aan verplichtingen uit hoofde van ander Unierecht.
De in de eerste alinea bedoelde voorwaarden staan niet toe dat productveiligheidsniveaus worden vastgesteld die minder streng zijn dan die welke overeenkomstig deze verordening zijn vastgesteld.
2. In geval van strijdigheid tussen deze verordening en Verordening (EU) 2024/1781, alsook Verordening (EU) nr. 1025/2012, hebben de relevante bepalingen van deze verordening voorrang.
HOOFDSTUK II
PROCEDURE, VERKLARINGEN EN MARKERINGEN
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000004

- inputSha256: `a73d318d936777fc913a851e8be2e8c29d8e82a606cb0a0d8b4404ec13145296`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b89e8da3-c7f3-4f78-9ac8-000000000004",
 "kind": "reference",
 "title": "CPR Article 11(7): national deposit and take-back schemes",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-3c934baebb6e2d7c21bf3c36",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "7. Deze verordening doet geen afbreuk aan de mogelijkheid voor de lidstaten om verplichte statiegeldregelingen in te voeren of fabrikanten te verplichten om te aanvaarden dat zij rechtstreeks of via hun importeurs en distributeurs hun nieuwe, overtollige of onverkochte niet als maatwerk vervaardigde producten terugnemen die zich in een toestand bevinden die gelijkwaardig is aan die waarin zij in de handel zijn gebracht, mits de maatregel marktdeelnemers in andere lidstaten niet direct of indirect discrimineert."
  }
 ],
 "actor": {
  "text": "Member State",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Recognise that the CPR does not prevent mandatory deposit schemes or national requirements for manufacturers to take back new, surplus or unsold non-custom-made products directly or via importers and distributors.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Products must be in an equivalent condition to that in which they were placed on the market; the measure must not directly or indirectly discriminate against operators in other Member States. Verify whether Belgium has actually adopted a relevant measure.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.",
  "Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."
 ]
}
```

### eu-construction-products-regulation-2024-3110 p-8d457abf9cd25801e50e3abf (context)

```text
c)
er worden geen andere markeringen vereist om aan te tonen dat is voldaan aan de eisen of om de aangegeven prestaties met betrekking tot de essentiële kenmerken die onder de geharmoniseerde zone vallen te vermelden, dan de CE-markering, en alle bestaande bepalingen in nationale maatregelen die dergelijke markeringen voorschrijven, worden ingetrokken;
d)
de nationale wettelijke en bestuursrechtelijke maatregelen nemen de overeenkomstig artikel 5, lid 5, vastgestelde drempelniveaus in acht;
e)
de nationale wettelijke en bestuursrechtelijke maatregelen worden niet gebaseerd op andere klassen, subklassen of aanvullende klassen dan die welke overeenkomstig artikel 5 zijn vastgesteld;
f)
de nationale wettelijke en bestuursrechtelijke maatregelen vereisen niet meer beoordelingen en verificaties dan die welke overeenkomstig artikel 10, lid 1, zijn vastgesteld.
4. De lidstaten registreren in de bij Verordening (EU) 2018/1724 van het Europees Parlement en de Raad (25) ingestelde digitale toegangspoort alle nationale wettelijke en bestuursrechtelijke maatregelen met betrekking tot bouwproducten op hun grondgebied die onder de geharmoniseerde zone vallen.
5. Wanneer een lidstaat het om dwingende redenen van gezondheid en veiligheid van personen of om dwingende redenen van bescherming van het milieu en om onmiddellijke regelgevingsbehoeften aan te pakken noodzakelijk acht om maatregelen te nemen die van toepassing zijn op producten binnen de geharmoniseerde zone met betrekking tot kenmerken die niet in geharmoniseerde technische specificaties zijn vastgesteld, stelt hij de Commissie daarvan in kennis, waarbij hij de noodzaak van de genomen maatregelen motiveert en hij de regelgevingsbehoefte die hij beoogt aan te pakken toelicht.
Daartoe maken de lidstaten gebruik van de bij Richtlijn (EU) 2015/1535 van het Europees Parlement en de Raad (26) ingestelde procedure. Daarbij verwijzen de lidstaten naar dit lid en specificeren zij welke elementen deel uitmaken van de maatregel.
De Commissie antwoordt op de kennisgeving binnen de termijnen die zijn vastgesteld in de bij Richtlijn (EU) 2015/1535 ingestelde procedure. Binnen zes maanden na de kennisgeving dient de Commissie een voorstel tot machtiging in overeenkomstig lid 6 van dit artikel of deelt zij mee waarom zij de nationale maatregel afwijst.
Na ontvangst van een kennisgeving zoals bedoeld in de eerste alinea legt de Commissie, ongeacht of zij voornemens is de maatregel goed te keuren, de zaak onverwijld voor aan de deskundigengroep voor het acquis bouwproductenverordening voor overleg over de vraag of bij wijze van prioriteit bijwerkingen van bestaande geharmoniseerde prestatienormen moeten worden gevraagd.
6. De Commissie stelt een uitvoeringshandeling vast om voor de nationale maatregel waarvan uit hoofde van lid 5 kennis is gegeven toestemming te verlenen wanneer:
a)
de aangemelde maatregel naar behoren gerechtvaardigd lijkt in het licht van dwingende redenen van gezondheid en veiligheid van personen of dwingende redenen van bescherming van het milieu, met inbegrip van het klimaat;
b)
de regelgevingsbehoefte niet onder geharmoniseerde technische specificaties of ander Unierecht valt;
c)
de aangemelde maatregel geen marktdeelnemers uit andere lidstaten discrimineert;
```

### eu-construction-products-regulation-2024-3110 p-3c934baebb6e2d7c21bf3c36 (cited)

```text
d)
de aangemelde maatregel in staat is in de desbetreffende regelgevingsbehoefte te voorzien;
e)
de aangemelde maatregel geen ernstige belemmering vormt voor de werking van de interne markt, en
f)
de aangemelde maatregel naar verwachting niet onder een geharmoniseerde norm zal vallen die binnen één jaar na de datum van de in lid 5 van dit artikel bedoelde kennisgeving moet worden ingediend naar aanleiding van een normalisatieverzoek op grond van artikel 5, lid 2, of er op het moment van die kennisgeving geen uitvoeringshandeling zoals bedoeld in artikel 6, lid 1, aan het in artikel 90, lid 1, bedoelde comité is voorgelegd.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 3, bedoelde onderzoeksprocedure. Zij worden ingetrokken zodra de regelgevingsbehoefte is gedekt door geharmoniseerde technische specificaties of ander Unierecht.
Om naar behoren gemotiveerde redenen van urgentie in verband met de gezondheid en veiligheid van personen of met de bescherming van het milieu stelt de Commissie onmiddellijk toepasselijke uitvoeringshandelingen vast overeenkomstig de in artikel 90, lid 4, bedoelde procedure.
7. Deze verordening doet geen afbreuk aan de mogelijkheid voor de lidstaten om verplichte statiegeldregelingen in te voeren of fabrikanten te verplichten om te aanvaarden dat zij rechtstreeks of via hun importeurs en distributeurs hun nieuwe, overtollige of onverkochte niet als maatwerk vervaardigde producten terugnemen die zich in een toestand bevinden die gelijkwaardig is aan die waarin zij in de handel zijn gebracht, mits de maatregel marktdeelnemers in andere lidstaten niet direct of indirect discrimineert.
8. Deze verordening doet geen afbreuk aan de mogelijkheid voor de lidstaten om de vernietiging van overtollige of onverkochte producten te verbieden of de vernietiging van die producten afhankelijk stellen van de voorwaarde dat zij vooraf op een nationaal tussenhandelplatform voor niet-commercieel gebruik van producten beschikbaar worden gesteld.
```

### eu-construction-products-regulation-2024-3110 p-06b0e81a3f5c756883303ca1 (context)

```text
Artikel 12
Verband met ander Unierecht
1. Om dubbele beoordeling van dezelfde aspecten van de gezondheid en veiligheid van personen of de bescherming van het milieu met betrekking tot producten te voorkomen, is de Commissie bevoegd deze verordening aan te vullen door middel van overeenkomstig artikel 89 vastgestelde gedelegeerde handelingen door de voorwaarden vast te stellen waaronder de verplichtingen in verband met de beoordeling van de prestaties van een product of de naleving van bepaalde productvereisten, met inbegrip van de gelijkwaardigheid van de uit hoofde van deze verordening vereiste beoordelings- en verificatiesystemen en de verplichtingen met betrekking tot de algemene productinformatie, de gebruiksaanwijzingen en de eisen inzake veiligheidsinformatie, kunnen worden vervuld door te voldoen aan verplichtingen uit hoofde van ander Unierecht.
De in de eerste alinea bedoelde voorwaarden staan niet toe dat productveiligheidsniveaus worden vastgesteld die minder streng zijn dan die welke overeenkomstig deze verordening zijn vastgesteld.
2. In geval van strijdigheid tussen deze verordening en Verordening (EU) 2024/1781, alsook Verordening (EU) nr. 1025/2012, hebben de relevante bepalingen van deze verordening voorrang.
HOOFDSTUK II
PROCEDURE, VERKLARINGEN EN MARKERINGEN
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000005

- inputSha256: `25d7c7d9074c6e2ef76c56720f8b32ee6bb3e639d59ef2eabd1330d72e23d4c2`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b89e8da3-c7f3-4f78-9ac8-000000000005",
 "kind": "reference",
 "title": "CPR Article 11(8): national surplus product destruction restrictions",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-3c934baebb6e2d7c21bf3c36",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "8. Deze verordening doet geen afbreuk aan de mogelijkheid voor de lidstaten om de vernietiging van overtollige of onverkochte producten te verbieden of de vernietiging van die producten afhankelijk stellen van de voorwaarde dat zij vooraf op een nationaal tussenhandelplatform voor niet-commercieel gebruik van producten beschikbaar worden gesteld."
  }
 ],
 "actor": {
  "text": "Member State",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Recognise that the CPR does not preclude national prohibitions on destruction of surplus or unsold products or requirements to make them available first on a national intermediary platform for non-commercial use.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "This is a reserved national power, not a directly applicable general destruction ban. Verify actual national legislation.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.",
  "Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."
 ]
}
```

### eu-construction-products-regulation-2024-3110 p-8d457abf9cd25801e50e3abf (context)

```text
c)
er worden geen andere markeringen vereist om aan te tonen dat is voldaan aan de eisen of om de aangegeven prestaties met betrekking tot de essentiële kenmerken die onder de geharmoniseerde zone vallen te vermelden, dan de CE-markering, en alle bestaande bepalingen in nationale maatregelen die dergelijke markeringen voorschrijven, worden ingetrokken;
d)
de nationale wettelijke en bestuursrechtelijke maatregelen nemen de overeenkomstig artikel 5, lid 5, vastgestelde drempelniveaus in acht;
e)
de nationale wettelijke en bestuursrechtelijke maatregelen worden niet gebaseerd op andere klassen, subklassen of aanvullende klassen dan die welke overeenkomstig artikel 5 zijn vastgesteld;
f)
de nationale wettelijke en bestuursrechtelijke maatregelen vereisen niet meer beoordelingen en verificaties dan die welke overeenkomstig artikel 10, lid 1, zijn vastgesteld.
4. De lidstaten registreren in de bij Verordening (EU) 2018/1724 van het Europees Parlement en de Raad (25) ingestelde digitale toegangspoort alle nationale wettelijke en bestuursrechtelijke maatregelen met betrekking tot bouwproducten op hun grondgebied die onder de geharmoniseerde zone vallen.
5. Wanneer een lidstaat het om dwingende redenen van gezondheid en veiligheid van personen of om dwingende redenen van bescherming van het milieu en om onmiddellijke regelgevingsbehoeften aan te pakken noodzakelijk acht om maatregelen te nemen die van toepassing zijn op producten binnen de geharmoniseerde zone met betrekking tot kenmerken die niet in geharmoniseerde technische specificaties zijn vastgesteld, stelt hij de Commissie daarvan in kennis, waarbij hij de noodzaak van de genomen maatregelen motiveert en hij de regelgevingsbehoefte die hij beoogt aan te pakken toelicht.
Daartoe maken de lidstaten gebruik van de bij Richtlijn (EU) 2015/1535 van het Europees Parlement en de Raad (26) ingestelde procedure. Daarbij verwijzen de lidstaten naar dit lid en specificeren zij welke elementen deel uitmaken van de maatregel.
De Commissie antwoordt op de kennisgeving binnen de termijnen die zijn vastgesteld in de bij Richtlijn (EU) 2015/1535 ingestelde procedure. Binnen zes maanden na de kennisgeving dient de Commissie een voorstel tot machtiging in overeenkomstig lid 6 van dit artikel of deelt zij mee waarom zij de nationale maatregel afwijst.
Na ontvangst van een kennisgeving zoals bedoeld in de eerste alinea legt de Commissie, ongeacht of zij voornemens is de maatregel goed te keuren, de zaak onverwijld voor aan de deskundigengroep voor het acquis bouwproductenverordening voor overleg over de vraag of bij wijze van prioriteit bijwerkingen van bestaande geharmoniseerde prestatienormen moeten worden gevraagd.
6. De Commissie stelt een uitvoeringshandeling vast om voor de nationale maatregel waarvan uit hoofde van lid 5 kennis is gegeven toestemming te verlenen wanneer:
a)
de aangemelde maatregel naar behoren gerechtvaardigd lijkt in het licht van dwingende redenen van gezondheid en veiligheid van personen of dwingende redenen van bescherming van het milieu, met inbegrip van het klimaat;
b)
de regelgevingsbehoefte niet onder geharmoniseerde technische specificaties of ander Unierecht valt;
c)
de aangemelde maatregel geen marktdeelnemers uit andere lidstaten discrimineert;
```

### eu-construction-products-regulation-2024-3110 p-3c934baebb6e2d7c21bf3c36 (cited)

```text
d)
de aangemelde maatregel in staat is in de desbetreffende regelgevingsbehoefte te voorzien;
e)
de aangemelde maatregel geen ernstige belemmering vormt voor de werking van de interne markt, en
f)
de aangemelde maatregel naar verwachting niet onder een geharmoniseerde norm zal vallen die binnen één jaar na de datum van de in lid 5 van dit artikel bedoelde kennisgeving moet worden ingediend naar aanleiding van een normalisatieverzoek op grond van artikel 5, lid 2, of er op het moment van die kennisgeving geen uitvoeringshandeling zoals bedoeld in artikel 6, lid 1, aan het in artikel 90, lid 1, bedoelde comité is voorgelegd.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 3, bedoelde onderzoeksprocedure. Zij worden ingetrokken zodra de regelgevingsbehoefte is gedekt door geharmoniseerde technische specificaties of ander Unierecht.
Om naar behoren gemotiveerde redenen van urgentie in verband met de gezondheid en veiligheid van personen of met de bescherming van het milieu stelt de Commissie onmiddellijk toepasselijke uitvoeringshandelingen vast overeenkomstig de in artikel 90, lid 4, bedoelde procedure.
7. Deze verordening doet geen afbreuk aan de mogelijkheid voor de lidstaten om verplichte statiegeldregelingen in te voeren of fabrikanten te verplichten om te aanvaarden dat zij rechtstreeks of via hun importeurs en distributeurs hun nieuwe, overtollige of onverkochte niet als maatwerk vervaardigde producten terugnemen die zich in een toestand bevinden die gelijkwaardig is aan die waarin zij in de handel zijn gebracht, mits de maatregel marktdeelnemers in andere lidstaten niet direct of indirect discrimineert.
8. Deze verordening doet geen afbreuk aan de mogelijkheid voor de lidstaten om de vernietiging van overtollige of onverkochte producten te verbieden of de vernietiging van die producten afhankelijk stellen van de voorwaarde dat zij vooraf op een nationaal tussenhandelplatform voor niet-commercieel gebruik van producten beschikbaar worden gesteld.
```

### eu-construction-products-regulation-2024-3110 p-06b0e81a3f5c756883303ca1 (context)

```text
Artikel 12
Verband met ander Unierecht
1. Om dubbele beoordeling van dezelfde aspecten van de gezondheid en veiligheid van personen of de bescherming van het milieu met betrekking tot producten te voorkomen, is de Commissie bevoegd deze verordening aan te vullen door middel van overeenkomstig artikel 89 vastgestelde gedelegeerde handelingen door de voorwaarden vast te stellen waaronder de verplichtingen in verband met de beoordeling van de prestaties van een product of de naleving van bepaalde productvereisten, met inbegrip van de gelijkwaardigheid van de uit hoofde van deze verordening vereiste beoordelings- en verificatiesystemen en de verplichtingen met betrekking tot de algemene productinformatie, de gebruiksaanwijzingen en de eisen inzake veiligheidsinformatie, kunnen worden vervuld door te voldoen aan verplichtingen uit hoofde van ander Unierecht.
De in de eerste alinea bedoelde voorwaarden staan niet toe dat productveiligheidsniveaus worden vastgesteld die minder streng zijn dan die welke overeenkomstig deze verordening zijn vastgesteld.
2. In geval van strijdigheid tussen deze verordening en Verordening (EU) 2024/1781, alsook Verordening (EU) nr. 1025/2012, hebben de relevante bepalingen van deze verordening voorrang.
HOOFDSTUK II
PROCEDURE, VERKLARINGEN EN MARKERINGEN
```

## lk-dca058fa-ea29-42af-b339-3e79056ea4fa

- inputSha256: `ced9583f88806711f513e0d08279ad05a9f5ec3d48ff500f85b1d13487273b39`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-dca058fa-ea29-42af-b339-3e79056ea4fa",
 "kind": "obligation",
 "title": "CPR Article 22(4): continued conformity and reassessment",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-4a5f43c6d8d146dc04d6abe7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "4. De fabrikant zorgt ervoor dat er procedures worden ingesteld om ervoor te zorgen dat producten hun aangegeven prestaties leveren en blijven voldoen aan deze verordening. Het productontwerp, met inbegrip van 3D-datasets, de productieprocessen en de gebruikte materialen moeten passend zijn. Wanneer het product wordt vervaardigd in een seriematig productieproces, zorgt de fabrikant ervoor dat er procedures zijn ingesteld om ervoor te zorgen dat het zijn aangegeven prestaties behoudt en dat het blijft voldoen aan deze verordening. Wijzigingen in het productontwerp, met inbegrip van 3D-datasets, het productieproces en het gebruikte materiaal moeten passend zijn. Er wordt terdege rekening gehouden met wijzigingen in de toepasselijke geharmoniseerde technische specificaties en, indien die de prestaties of conformiteit van het product beïnvloeden, geven zij aanleiding tot een nieuwe beoordeling overeenkomstig de desbetreffende beoordelingsprocedure."
  }
 ],
 "actor": {
  "text": "Manufacturer",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Establish procedures to maintain declared performance and conformity; reassess when changes in harmonised specifications affect performance or conformity.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.",
  "Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."
 ]
}
```

### eu-construction-products-regulation-2024-3110 p-5067b230d2c4acb54322596e (context)

```text
Artikel 21
Rechten van fabrikanten
1. Een fabrikant heeft het recht om van zijn leveranciers en dienstverleners om de informatie te verzoeken die nodig is met betrekking tot hun producten om aan zijn verplichtingen uit hoofde van deze verordening te voldoen.
2. Indien de fabrikant onderworpen is aan taken van derden die door een aangemelde instantie worden uitgevoerd, heeft de fabrikant het recht zijn leveranciers of dienstverleners te verzoeken dat zij die aangemelde instantie toegang verlenen tot hun documentatie en tot hun bedrijfsruimten, voor zover de aangemelde instantie die toegang nodig heeft om haar taken uit te voeren.
3. De in lid 1 vastgestelde rechten zijn ook van toepassing op een fabrikant die een gebruikt of geherproduceerd product in de handel brengt ten aanzien van de leverancier van het gebruikte product, met inbegrip van de de-installateur, indien van toepassing. De vereiste informatie kan informatie omvatten over het eerdere gebruik van het product en over het proces van de de-installatie ervan, maar is daar niet toe beperkt.
4. Een fabrikant heeft het recht zijn leveranciers en dienstverleners te verzoeken om de uit hoofde van artikel 15, lid 2, vereiste gegevens en berekeningen met betrekking tot de gedane leveringen of geleverde diensten, met inbegrip van de nodige valideringsverslagen die door een aangemelde instantie zijn afgegeven.
```

### eu-construction-products-regulation-2024-3110 p-4a5f43c6d8d146dc04d6abe7 (cited)

```text
Artikel 22
Verplichtingen van fabrikanten
1. Wanneer de fabrikant een product in de handel brengt, bepaalt hij het producttype, met inachtneming van de grenzen die daarvoor door de definitie in artikel 3, punt 27, zijn vastgesteld. De fabrikant zorgt ervoor dat de prestaties van het product worden beoordeeld, zowel met betrekking tot de verplichte essentiële kenmerken als met betrekking tot de essentiële kenmerken die moeten worden aangegeven. Indien het product onder productvereisten valt die zijn vastgesteld in gedelegeerde handelingen zoals bedoeld in artikel 7, lid 1, zorgt de fabrikant ervoor dat het product ook overeenkomstig die vereisten is ontworpen en vervaardigd.
Een natuurlijke of rechtspersoon die een product vervaardigt met gebruikmaking van 3D-printen, moet, wanneer hij het in de handel brengt, voldoen aan de verplichtingen die rusten op fabrikanten. De verplichtingen omvatten, maar zijn niet beperkt tot, het gebruik van passende 3D-datasets, het gebruik van materialen die in overeenstemming zijn met de toepasselijke procedures uit hoofde van deze verordening, en de verificatie van de compatibiliteit van de 3D-datasets, het printmateriaal en de printtechnologie die worden gebruikt.
2. Wanneer de conformiteit van een product met de toepasselijke eisen en de prestaties ervan met betrekking tot de in lid 1 van dit artikel bedoelde essentiële kenmerken zijn aangetoond overeenkomstig het toepasselijke beoordelings- en verificatiesysteem of de toepasselijke beoordelings- en verificatiesystemen van bijlage IX, stelt de fabrikant een prestatie- en conformiteitsverklaring op overeenkomstig de artikelen 13 tot en met 15, brengt hij de CE-markering aan overeenkomstig de artikelen 17 en 18 en, indien van toepassing, zorgt hij voor de beschikbaarheid van reserveonderdelen die niet algemeen op de markt verkrijgbaar zijn, zoals bedoeld in lid 8 van dit artikel, en brengt hij de etikettering aan op grond van lid 9 van dit artikel.
3. De fabrikant stelt, als basis voor de prestatie- en conformiteitsverklaring, technische documentatie op waarin hij het volgende vermeldt:
a)
het aangegeven gebruik, dat binnen de reikwijdte van het toepasselijke beoogde gebruik valt;
b)
alle relevante elementen die nodig zijn om de prestaties en conformiteit aan te tonen;
c)
informatie over de procedures die ingesteld zijn zoals bedoeld in lid 4 van dit artikel;
d)
informatie over het toepasselijke systeem of de toepasselijke systemen zoals vermeld in bijlage IX;
e)
indien relevant, informatie over de toepassing van vereenvoudigde procedures die worden toegepast overeenkomstig de artikelen 59 tot en met 61, en
f)
de berekening van de prestaties inzake ecologische duurzaamheid met betrekking tot essentiële kenmerken zoals bedoeld in artikel 15, lid 2.
4. De fabrikant zorgt ervoor dat er procedures worden ingesteld om ervoor te zorgen dat producten hun aangegeven prestaties leveren en blijven voldoen aan deze verordening. Het productontwerp, met inbegrip van 3D-datasets, de productieprocessen en de gebruikte materialen moeten passend zijn. Wanneer het product wordt vervaardigd in een seriematig productieproces, zorgt de fabrikant ervoor dat er procedures zijn ingesteld om ervoor te zorgen dat het zijn aangegeven prestaties behoudt en dat het blijft voldoen aan deze verordening. Wijzigingen in het productontwerp, met inbegrip van 3D-datasets, het productieproces en het gebruikte materiaal moeten passend zijn. Er wordt terdege rekening gehouden met wijzigingen in de toepasselijke geharmoniseerde technische specificaties en, indien die de prestaties of conformiteit van het product beïnvloeden, geven zij aanleiding tot een nieuwe beoordeling overeenkomstig de desbetreffende beoordelingsprocedure.
Indien dat voor de nauwkeurigheid, betrouwbaarheid en bestendigheid van de aangegeven prestaties en van de conformiteit van een product passend wordt geacht, voert de fabrikant steekproeven uit op in de handel gebrachte of op de markt aangeboden producten en voert hij een onderzoek naar en houdt hij zo nodig een register bij van klachten, non-conforme producten en teruggeroepen producten, waarbij hij de importeurs en distributeurs daarvan op de hoogte houdt.
```

### eu-construction-products-regulation-2024-3110 p-7b6fac3248b1310607b1d59e (context)

```text
5. De fabrikant zorgt ervoor dat op zijn producten een fabrieksspecifieke unieke identificatiecode van het producttype en, indien beschikbaar, een partij- of serienummer worden aangebracht dat gemakkelijk zichtbaar en leesbaar is voor de gebruikers. Indien dat wegens de aard van het product onmogelijk is, wordt de vereiste informatie op een aangebracht etiket, op de verpakking of, indien ook dat niet mogelijk is, in een bij het product gevoegd document vermeld.
De fabrikant vermeldt op dezelfde wijze als beschreven in de eerste alinea op het product “Alleen voor professioneel gebruik” indien het gebruik ervan deskundigheid vereist, en toont het etiket aan klanten voordat zij door een verkoopovereenkomst gebonden zijn, ook in het geval van verkoop op afstand. Producten die niet zijn voorzien van de vermelding “Alleen voor professioneel gebruik” worden geacht ook bestemd te zijn voor niet-professionele gebruikers en consumenten in de zin van deze verordening en Verordening (EU) 2023/988.
De fabrikant toont klanten, voordat zij door een verkoopovereenkomst gebonden zijn, op zichtbare wijze de informatie die op grond van deze verordening moet worden vermeld, ook in het geval van verkoop op afstand.
6. Bij het op de markt aanbieden van een product zorgt de fabrikant ervoor dat het vergezeld gaat van algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie zoals bedoeld in bijlage IV in een door de betrokken lidstaat te bepalen taal of, bij ontstentenis daarvan, in een taal die de gebruikers gemakkelijk kunnen begrijpen.
7. Uiterlijk 18 maanden na de datum van inwerkingtreding van de in artikel 75, lid 1, bedoelde gedelegeerde handeling stelt de fabrikant een in artikel 76 bedoeld digitaal productpaspoort beschikbaar via het in artikel 75 bedoelde systeem voor een digitaal productpaspoort voor de bouw, verbonden met een gegevensdrager zoals bedoeld in artikel 18, lid 2, punt g).
8. Om voor de beschikbaarheid te zorgen van reserveonderdelen die niet algemeen op de markt verkrijgbaar zijn, is de Commissie bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen teneinde deze verordening aan te vullen door voor bepaalde productfamilies en -categorieën fabrikanten de verplichting op te leggen specifieke reserveonderdelen die niet algemeen beschikbaar zijn voor de producten die zij in de handel brengen, op de markt aan te bieden.
De verplichting die is vastgelegd in de in de eerste alinea van dit lid bedoelde gedelegeerde handelingen geldt voor een periode van tien jaar nadat het laatste product van het type in kwestie in de handel is gebracht, tenzij in de gedelegeerde handeling een andere periode is vastgesteld.
Fabrikanten op wie de in de eerste alinea vastgestelde verplichting van toepassing is, bieden de reserveonderdelen aan met een redelijk korte leveringsperiode, tegen een redelijke en niet-discriminerende prijs, en stellen het publiek daarvan in kennis.
9. Om transparantie voor gebruikers te waarborgen en duurzame producten te bevorderen, is de Commissie bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door specifieke etiketteringsvoorschriften inzake ecologische duurzaamheid vast te stellen voor bepaalde productfamilies en -categorieën wanneer aan de volgende voorwaarden is voldaan:
a)
het product wordt doorgaans door consumenten gekozen of gekocht, en
b)
het product heeft over zijn gehele levenscyclus geen significant verschillende algemene milieuprestaties afhankelijk van de installatie ervan.
De etikettering is gebaseerd op de prestaties van het product, zoals beoordeeld overeenkomstig artikel 5, lid 1, of artikel 6, lid 1, en bevat consumentvriendelijke informatie die voor niet-deskundigen begrijpelijk is.
10. In de in lid 9 bedoelde gedelegeerde handelingen wordt bepaald hoe de fabrikant het etiket moet aanbrengen, door het volgende te specificeren:
a)
de inhoud van het etiket;
b)
de opmaak van het etiket, rekening houdend met de zichtbaarheid en leesbaarheid ervan;
c)
```

## lk-a9986317-1b77-4c18-b7c1-26e5f90ae31d

- inputSha256: `58361dba91df4869e1b4540e827802aa751af1d9d2774f60964b0113de407ab2`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a9986317-1b77-4c18-b7c1-26e5f90ae31d",
 "kind": "exception",
 "title": "CPR Article 26(3–4): translation and repackaging",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-ea0fe084b3a4294199c4de02",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "3. Lid 1 is niet van toepassing wanneer de marktdeelnemer uitsluitend:"
  },
  {
   "id": "e2",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-ea0fe084b3a4294199c4de02",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "vertalingen van door de fabrikant verstrekte informatie toevoegt;"
  },
  {
   "id": "e3",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-ea0fe084b3a4294199c4de02",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de buitenverpakking vervangt van een reeds in de handel gebracht product, met inbegrip van het wijzigen van de grootte van de verpakking, indien het opnieuw verpakken zodanig plaatsvindt dat de oorspronkelijke toestand van het product daardoor niet kan worden beïnvloed en dat de bij deze verordening vereiste informatie nog steeds correct wordt verstrekt."
  },
  {
   "id": "e4",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-ea0fe084b3a4294199c4de02",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "4. Een marktdeelnemer die de in lid 3 vermelde activiteiten verricht, stelt de fabrikant of zijn gemachtigde daarvan in kennis, ongeacht of die marktdeelnemer eigenaar van de producten is of diensten verleent. De marktdeelnemer voert de herverpakking op dusdanige wijze uit dat noch de oorspronkelijke toestand van het product, noch de conformiteit van het product met deze verordening daardoor wordt beïnvloed en dat de bij deze verordening vereiste informatie nog steeds correct wordt verstrekt. De marktdeelnemer betracht de nodige zorgvuldigheid met betrekking tot de verplichtingen van deze verordening."
  }
 ],
 "actor": {
  "text": "Economic operator",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "For translation-only or qualifying repackaging activities, Article 26(1) does not apply; notify manufacturer or authorised representative and preserve product condition, conformity and required information.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Repackaging must not affect original product condition, and required information must remain correct.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.",
  "Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."
 ]
}
```

### eu-construction-products-regulation-2024-3110 p-d1512e4a32292b17e4d355bd (context)

```text
Artikel 26
Gevallen waarin de verplichtingen van fabrikanten van toepassing zijn op importeurs en distributeurs
1. Importeurs of distributeurs worden voor de toepassing van deze verordening beschouwd als een fabrikant en moeten voldoen aan de verplichtingen van de fabrikant op grond van artikel 22 wanneer:
a)
zij een product onder hun eigen naam of merknaam in de handel brengen;
b)
zij een product opzettelijk zodanig wijzigen of wanneer het product onopzettelijk zodanig wordt gewijzigd dat de conformiteit met de prestatie- en conformiteitsverklaring dan wel met de eisen van deze verordening of de eisen die overeenkomstig deze verordening zijn vastgesteld, in het gedrang kan komen;
c)
zij een product op de markt aanbieden met een aangegeven gebruik dat verschilt van het aangegeven gebruik dat de fabrikant in het beoordelings- en verificatieproces heeft aangegeven;
d)
zij voor het product kenmerken vermelden die afwijken van de door de fabrikant aangegeven kenmerken, of
e)
zij ervoor kiezen de rol van fabrikant op zich te nemen.
2. Lid 1 is ook van toepassing op een marktdeelnemer die de volgende producten in de handel brengt:
a)
een gebruikt product dat onder een geharmoniseerde technische specificatie valt die bepalingen betreffende gebruikte producten bevat;
b)
een gebruikt product dat niet onder een geharmoniseerde technische specificatie met bepalingen betreffende gebruikte producten valt en niet eerder in de Unie in de handel is gebracht;
c)
een geherproduceerd product.
```

### eu-construction-products-regulation-2024-3110 p-ea0fe084b3a4294199c4de02 (cited)

```text
3. Lid 1 is niet van toepassing wanneer de marktdeelnemer uitsluitend:
a)
vertalingen van door de fabrikant verstrekte informatie toevoegt;
b)
de buitenverpakking vervangt van een reeds in de handel gebracht product, met inbegrip van het wijzigen van de grootte van de verpakking, indien het opnieuw verpakken zodanig plaatsvindt dat de oorspronkelijke toestand van het product daardoor niet kan worden beïnvloed en dat de bij deze verordening vereiste informatie nog steeds correct wordt verstrekt.
4. Een marktdeelnemer die de in lid 3 vermelde activiteiten verricht, stelt de fabrikant of zijn gemachtigde daarvan in kennis, ongeacht of die marktdeelnemer eigenaar van de producten is of diensten verleent. De marktdeelnemer voert de herverpakking op dusdanige wijze uit dat noch de oorspronkelijke toestand van het product, noch de conformiteit van het product met deze verordening daardoor wordt beïnvloed en dat de bij deze verordening vereiste informatie nog steeds correct wordt verstrekt. De marktdeelnemer betracht de nodige zorgvuldigheid met betrekking tot de verplichtingen van deze verordening.
```

### eu-construction-products-regulation-2024-3110 p-83b8c5dd4bfa25640bccb3a8 (context)

```text
Artikel 27
Verplichtingen van fulfilmentdienstverleners
1. Wanneer fulfilmentdienstverleners bijdragen tot het op de markt aanbieden van een product, handelen zij met de nodige zorgvuldigheid in verband met de verplichtingen van deze verordening.
2. Een fulfilmentdienstverlener zorgt ervoor dat de door de fabrikant of de importeur verstrekte etikettering en documenten beschikbaar zijn of bij het product gevoegd zijn, in het bijzonder:
a)
de CE-markering en de etikettering zoals bedoeld in artikel 22, lid 9;
b)
de prestatie- en conformiteitsverklaring;
c)
de algemene productinformatie, de gebruiksaanwijzing en de veiligheidsinformatie zoals bedoeld in artikel 22, lid 6.
3. Een fulfilmentdienstverlener zorgt ervoor dat de omstandigheden tijdens opslag, verpakking, adressering of verzending de conformiteit van een product met zijn aangegeven prestaties en de naleving van andere toepasselijke voorschriften van deze verordening niet in het gedrang brengen. Fabrikanten of importeurs van bouwproducten verstrekken hun fulfilmentdienstverleners de gedetailleerde informatie die nodig is om de veilige opslag, verpakking, adressering of verzending en de verdere werking van het product te waarborgen.
4. Fulfilmentdienstverleners verlenen steun bij het uit de handel nemen of terugroepen van producten, ongeacht of dat door markttoezichtautoriteiten, fabrikanten, gemachtigden of importeurs op gang is gebracht.
5. Indien een fulfilmentdienstverlener van mening is of redenen heeft om aan te nemen dat het product niet conform de prestatie- en conformiteitsverklaring is of niet voldoet aan andere toepasselijke voorschriften van deze verordening, ondersteunt hij het op de markt aanbieden van het product niet zolang het product niet in overeenstemming is met de relevante prestatie- en conformiteitsverklaring of niet aan andere toepasselijke voorschriften van deze verordening voldoet, of zolang de prestatie- en conformiteitsverklaring niet is gecorrigeerd. Wanneer het product een risico vertoont, brengt de fulfilmentdienstverlener bovendien de fabrikant en de verantwoordelijke bevoegde nationale autoriteit daarvan op de hoogte.
```

## lk-a4377202-6829-4b01-88e8-d72b825afceb

- inputSha256: `c04b80970cbf1d20881eb5cfa366130c5235e9e726e266888cb213ca68a5c6a2`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a4377202-6829-4b01-88e8-d72b825afceb",
 "kind": "obligation",
 "title": "CPR Article 29: online offer product information",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-e1a5a77cc4db1253ebb57e35",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer een marktdeelnemer een product online of via een andere soort verkoop op afstand op de markt aanbiedt, worden daarbij, indien vereist, duidelijk en zichtbaar de CE-markering, de in artikel 18, lid 2, genoemde informatie, het etiket op grond van artikel 22, lid 9, en een gegevensdrager die verbonden is aan een digitaal productpaspoort overeenkomstig artikel 22, lid 7, getoond."
  }
 ],
 "actor": {
  "text": "Economic operator",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Clearly and visibly display CE marking, Article 18(2) information, Article 22(9) label and DPP-linked data carrier where required.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Product offered online or via other distance selling.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.",
  "Verify Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates before applying requirements. A contractor is not automatically an economic operator subject to every manufacturer duty. No verified product-specific effective period or executable rule."
 ]
}
```

### eu-construction-products-regulation-2024-3110 p-c41cb737e042debe23897285 (context)

```text
Artikel 28
Verplichtingen van onlinemarktplaatsen
1. Een onlinemarktplaats:
a)
ontwerpt en organiseert zijn online interface, met het oog op de naleving van artikel 31, lid 1, van Verordening (EU) 2022/2065 van het Europees Parlement en de Raad (28), op dusdanige wijze dat marktdeelnemers aan hun verplichtingen uit hoofde van artikel 29, lid 2, van deze verordening kunnen voldoen;
b)
stelt een centraal contactpunt vast voor rechtstreekse communicatie met de bevoegde nationale autoriteiten van de lidstaten in verband met de naleving van deze verordening, dat hetzelfde kan zijn als het contactpunt bedoeld in artikel 22, lid 1, van Verordening (EU) 2023/988 of artikel 11, lid 1, van Verordening (EU) 2022/2065;
c)
geeft een passend antwoord op kennisgevingen in verband met meldingen van ongevallen en andere incidenten met ontvangen producten overeenkomstig artikel 16 van Verordening (EU) 2022/2065;
d)
werkt samen om doeltreffende markttoezichtmaatregelen te waarborgen, onder meer door geen belemmeringen voor dergelijke maatregelen op te werpen;
e)
stelt de bevoegde nationale autoriteiten in kennis van alle genomen maatregelen met betrekking tot de non-conformiteit of vermoedelijke non-conformiteit van producten die onder deze verordening vallen;
f)
brengt een regelmatige en gestructureerde informatie-uitwisseling tot stand over inhoud die op verzoek van de bevoegde nationale autoriteiten is verwijderd door onlinemarktplaatsen;
2. Wat betreft de door de lidstaten overeenkomstig artikel 14 van Verordening (EU) 2019/1020 verleende bevoegdheden, verlenen de lidstaten hun markttoezichtautoriteiten met betrekking tot alle producten die worden bestreken door deze verordening, de bevoegdheid om een onlinemarktplaats te bevelen specifieke illegale inhoud die verwijst naar een non-conform product, van zijn online interface te verwijderen, de toegang daartoe uit te schakelen of een expliciete waarschuwing voor eindgebruikers weer te geven als zij die bezoeken. Dergelijke bevelen voldoen aan artikel 9 van Verordening (EU) 2022/2065.
3. Een onlinemarktplaats neemt de nodige maatregelen om de in lid 2 van dit artikel bedoelde bevelen te ontvangen en te verwerken overeenkomstig artikel 9 van Verordening (EU) 2022/2065.
4. Dit artikel is ook van toepassing op fabrikanten, importeurs of distributeurs die producten online aanbieden zonder de betrokkenheid van een onlinemarktplaats.
```

### eu-construction-products-regulation-2024-3110 p-e1a5a77cc4db1253ebb57e35 (cited)

```text
Artikel 29
Onlineverkoop en andere verkoop op afstand
1. Online of via andere vormen van verkoop op afstand aangeboden producten worden als op de markt aangeboden beschouwd indien het aanbod op klanten in de Unie is gericht. Een verkoopaanbod wordt geacht op klanten in de Unie te zijn gericht indien de betrokken marktdeelnemer zijn activiteiten op enigerlei wijze op een lidstaat richt. Een aanbod wordt onder meer geacht gericht te zijn op klanten in de Unie wanneer:
a)
de marktdeelnemer de valuta gebruikt van een lidstaat;
b)
de marktdeelnemer een internetdomeinnaam heeft gebruikt die in een van de lidstaten is geregistreerd, of een internetdomein gebruikt dat naar de Unie of een van de lidstaten verwijst, of
c)
de geografische gebieden waarvoor verzending beschikbaar is, een lidstaat omvatten.
De in de eerste alinea genoemde voorwaarden zijn niet van toepassing indien de marktdeelnemer de markt van de Unie uitdrukkelijk en daadwerkelijk uitsluit.
2. Wanneer een marktdeelnemer een product online of via een andere soort verkoop op afstand op de markt aanbiedt, worden daarbij, indien vereist, duidelijk en zichtbaar de CE-markering, de in artikel 18, lid 2, genoemde informatie, het etiket op grond van artikel 22, lid 9, en een gegevensdrager die verbonden is aan een digitaal productpaspoort overeenkomstig artikel 22, lid 7, getoond.
3. Elke natuurlijke of rechtspersoon die een tussenhandelsdienst voor het in de handel brengen van producten aanbiedt, voldoet met betrekking tot de verleende diensten aan de verplichtingen van een marktdeelnemer op grond van lid 2.
```

### eu-construction-products-regulation-2024-3110 p-442acc760bf4c59d6560bf4d (context)

```text
Artikel 30
Uitvoeringshandelingen betreffende de verplichtingen en rechten van marktdeelnemers
Wanneer dat noodzakelijk is om een geharmoniseerde toepassing van deze verordening te waarborgen en alleen voor zover nodig om te voorkomen dat uiteenlopende praktijken de interne markt voor marktdeelnemers fragmenteren, kan de Commissie uitvoeringshandelingen vaststellen met nadere bepalingen over de wijze waarop marktdeelnemers de in dit hoofdstuk vastgestelde verplichtingen moeten nakomen en de in dit hoofdstuk vastgestelde rechten moeten uitoefenen.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 3, bedoelde onderzoeksprocedure.
HOOFDSTUK IV
EUROPESE BEOORDELINGSDOCUMENTEN
```

## lk-b89e8da3-c7f3-4f78-9ac8-000000000006

- inputSha256: `1aa0018e3e7a6b01aa6098934516ec3fddc1c56c4132326173c7e9ea41cda391`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b89e8da3-c7f3-4f78-9ac8-000000000006",
 "kind": "reference",
 "title": "CPR Article 30: implementing measures on economic operator obligations",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-442acc760bf4c59d6560bf4d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer dat noodzakelijk is om een geharmoniseerde toepassing van deze verordening te waarborgen en alleen voor zover nodig om te voorkomen dat uiteenlopende praktijken de interne markt voor marktdeelnemers fragmenteren, kan de Commissie uitvoeringshandelingen vaststellen met nadere bepalingen over de wijze waarop marktdeelnemers de in dit hoofdstuk vastgestelde verplichtingen moeten nakomen en de in dit hoofdstuk vastgestelde rechten moeten uitoefenen."
  }
 ],
 "actor": {
  "text": "Commission",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May adopt implementing acts detailing how economic operators fulfil chapter obligations and exercise rights only where necessary for harmonised application and to prevent divergent practices fragmenting the internal market.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.",
  "Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."
 ]
}
```

### eu-construction-products-regulation-2024-3110 p-e1a5a77cc4db1253ebb57e35 (context)

```text
Artikel 29
Onlineverkoop en andere verkoop op afstand
1. Online of via andere vormen van verkoop op afstand aangeboden producten worden als op de markt aangeboden beschouwd indien het aanbod op klanten in de Unie is gericht. Een verkoopaanbod wordt geacht op klanten in de Unie te zijn gericht indien de betrokken marktdeelnemer zijn activiteiten op enigerlei wijze op een lidstaat richt. Een aanbod wordt onder meer geacht gericht te zijn op klanten in de Unie wanneer:
a)
de marktdeelnemer de valuta gebruikt van een lidstaat;
b)
de marktdeelnemer een internetdomeinnaam heeft gebruikt die in een van de lidstaten is geregistreerd, of een internetdomein gebruikt dat naar de Unie of een van de lidstaten verwijst, of
c)
de geografische gebieden waarvoor verzending beschikbaar is, een lidstaat omvatten.
De in de eerste alinea genoemde voorwaarden zijn niet van toepassing indien de marktdeelnemer de markt van de Unie uitdrukkelijk en daadwerkelijk uitsluit.
2. Wanneer een marktdeelnemer een product online of via een andere soort verkoop op afstand op de markt aanbiedt, worden daarbij, indien vereist, duidelijk en zichtbaar de CE-markering, de in artikel 18, lid 2, genoemde informatie, het etiket op grond van artikel 22, lid 9, en een gegevensdrager die verbonden is aan een digitaal productpaspoort overeenkomstig artikel 22, lid 7, getoond.
3. Elke natuurlijke of rechtspersoon die een tussenhandelsdienst voor het in de handel brengen van producten aanbiedt, voldoet met betrekking tot de verleende diensten aan de verplichtingen van een marktdeelnemer op grond van lid 2.
```

### eu-construction-products-regulation-2024-3110 p-442acc760bf4c59d6560bf4d (cited)

```text
Artikel 30
Uitvoeringshandelingen betreffende de verplichtingen en rechten van marktdeelnemers
Wanneer dat noodzakelijk is om een geharmoniseerde toepassing van deze verordening te waarborgen en alleen voor zover nodig om te voorkomen dat uiteenlopende praktijken de interne markt voor marktdeelnemers fragmenteren, kan de Commissie uitvoeringshandelingen vaststellen met nadere bepalingen over de wijze waarop marktdeelnemers de in dit hoofdstuk vastgestelde verplichtingen moeten nakomen en de in dit hoofdstuk vastgestelde rechten moeten uitoefenen.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 3, bedoelde onderzoeksprocedure.
HOOFDSTUK IV
EUROPESE BEOORDELINGSDOCUMENTEN
```

### eu-construction-products-regulation-2024-3110 p-b902eb635713bab7f7e5b562 (context)

```text
Artikel 31
Europese beoordelingsdocumenten
1. De methoden en criteria voor de beoordeling van de prestaties van producten, met inbegrip van gebruikte producten, met betrekking tot hun essentiële kenmerken kunnen worden vastgesteld in Europese beoordelingsdocumenten, mits de producten niet vallen onder:
a)
een geharmoniseerde norm die verplicht is gesteld bij een uitvoeringshandeling zoals bedoeld in artikel 5, lid 8;
b)
een uitvoeringshandeling zoals bedoeld in artikel 6, lid 1, of
c)
een geharmoniseerde norm die overeenkomstig een normalisatieverzoek zoals bedoeld in artikel 5, lid 2, binnen een termijn van minder dan één jaar moet worden geleverd.
2. Een product wordt niet geacht onder de in lid 1 bedoelde geharmoniseerde normen of uitvoeringshandelingen te vallen indien:
a)
het aangegeven gebruik van het product buiten het toepassingsgebied van het in de geharmoniseerde norm of de uitvoeringshandeling vastgestelde beoogde gebruik valt;
b)
de gebruikte materialen niet identiek zijn aan de materialen die overeenkomstig de geharmoniseerde norm of de uitvoeringshandeling moeten worden gebruikt, of
c)
de in de geharmoniseerde norm of uitvoeringshandeling beschreven beoordelingsmethode niet geschikt is voor dat product.
3. Na een verzoek om een Europese technische beoordeling door een fabrikant, een groep fabrikanten of een organisatie van fabrikanten, of op initiatief van de Commissie, kan de organisatie van TBI’s in overleg met de Commissie een Europees beoordelingsdocument opstellen en vaststellen.
De fundamentele eisen voor bouwwerken in bijlage I en de lijst van vooraf bepaalde essentiële milieukenmerken in bijlage II vormen de basis voor de opstelling van Europese beoordelingsdocumenten. Bij de ontwikkeling en vaststelling van een Europees beoordelingsdocument worden de beginselen en de procedure van artikel 32 gevolgd.
4. Er worden geen Europese beoordelingsdocumenten opgesteld met betrekking tot een essentieel kenmerk van, of een beoordelingsmethode voor, een product wanneer er voor dat specifieke product een ander Europees beoordelingsdocument bestaat dat hetzelfde essentiële kenmerk of dezelfde beoordelingsmethode bestrijkt en waarvan het referentienummer hetzij reeds in het Publicatieblad van de Europese Unie is bekendgemaakt, hetzij overeenkomstig artikel 34, lid 1, ter beoordeling aan de Commissie is voorgelegd.
5. De organisatie van TBI’s en de Commissie kunnen verzoeken tot ontwikkeling van een Europees beoordelingsdocument samenvoegen of afwijzen overeenkomstig punt 5 van bijlage VI.
```

## lk-90cb0737-23e4-4e76-9ae9-82bccafcc840

- inputSha256: `2941acd45694ba3670846067e44a32be295939971929fc891c9a15137e0f850a`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-90cb0737-23e4-4e76-9ae9-82bccafcc840",
 "kind": "definition",
 "title": "CPR Article 31(2): when product is outside harmonised coverage",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-b902eb635713bab7f7e5b562",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2. Een product wordt niet geacht onder de in lid 1 bedoelde geharmoniseerde normen of uitvoeringshandelingen te vallen indien:"
  },
  {
   "id": "e2",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-b902eb635713bab7f7e5b562",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het aangegeven gebruik van het product buiten het toepassingsgebied van het in de geharmoniseerde norm of de uitvoeringshandeling vastgestelde beoogde gebruik valt;"
  },
  {
   "id": "e3",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-b902eb635713bab7f7e5b562",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de gebruikte materialen niet identiek zijn aan de materialen die overeenkomstig de geharmoniseerde norm of de uitvoeringshandeling moeten worden gebruikt, of"
  },
  {
   "id": "e4",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-b902eb635713bab7f7e5b562",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de in de geharmoniseerde norm of uitvoeringshandeling beschreven beoordelingsmethode niet geschikt is voor dat product."
  }
 ],
 "actor": {
  "text": "Manufacturer or technical assessment body",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "Assess whether a product is considered outside the specified harmonised standard or implementing act for the EAD route.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Declared use outside intended-use scope, non-identical materials, or unsuitable assessment method.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.",
  "Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."
 ]
}
```

### eu-construction-products-regulation-2024-3110 p-442acc760bf4c59d6560bf4d (context)

```text
Artikel 30
Uitvoeringshandelingen betreffende de verplichtingen en rechten van marktdeelnemers
Wanneer dat noodzakelijk is om een geharmoniseerde toepassing van deze verordening te waarborgen en alleen voor zover nodig om te voorkomen dat uiteenlopende praktijken de interne markt voor marktdeelnemers fragmenteren, kan de Commissie uitvoeringshandelingen vaststellen met nadere bepalingen over de wijze waarop marktdeelnemers de in dit hoofdstuk vastgestelde verplichtingen moeten nakomen en de in dit hoofdstuk vastgestelde rechten moeten uitoefenen.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 3, bedoelde onderzoeksprocedure.
HOOFDSTUK IV
EUROPESE BEOORDELINGSDOCUMENTEN
```

### eu-construction-products-regulation-2024-3110 p-b902eb635713bab7f7e5b562 (cited)

```text
Artikel 31
Europese beoordelingsdocumenten
1. De methoden en criteria voor de beoordeling van de prestaties van producten, met inbegrip van gebruikte producten, met betrekking tot hun essentiële kenmerken kunnen worden vastgesteld in Europese beoordelingsdocumenten, mits de producten niet vallen onder:
a)
een geharmoniseerde norm die verplicht is gesteld bij een uitvoeringshandeling zoals bedoeld in artikel 5, lid 8;
b)
een uitvoeringshandeling zoals bedoeld in artikel 6, lid 1, of
c)
een geharmoniseerde norm die overeenkomstig een normalisatieverzoek zoals bedoeld in artikel 5, lid 2, binnen een termijn van minder dan één jaar moet worden geleverd.
2. Een product wordt niet geacht onder de in lid 1 bedoelde geharmoniseerde normen of uitvoeringshandelingen te vallen indien:
a)
het aangegeven gebruik van het product buiten het toepassingsgebied van het in de geharmoniseerde norm of de uitvoeringshandeling vastgestelde beoogde gebruik valt;
b)
de gebruikte materialen niet identiek zijn aan de materialen die overeenkomstig de geharmoniseerde norm of de uitvoeringshandeling moeten worden gebruikt, of
c)
de in de geharmoniseerde norm of uitvoeringshandeling beschreven beoordelingsmethode niet geschikt is voor dat product.
3. Na een verzoek om een Europese technische beoordeling door een fabrikant, een groep fabrikanten of een organisatie van fabrikanten, of op initiatief van de Commissie, kan de organisatie van TBI’s in overleg met de Commissie een Europees beoordelingsdocument opstellen en vaststellen.
De fundamentele eisen voor bouwwerken in bijlage I en de lijst van vooraf bepaalde essentiële milieukenmerken in bijlage II vormen de basis voor de opstelling van Europese beoordelingsdocumenten. Bij de ontwikkeling en vaststelling van een Europees beoordelingsdocument worden de beginselen en de procedure van artikel 32 gevolgd.
4. Er worden geen Europese beoordelingsdocumenten opgesteld met betrekking tot een essentieel kenmerk van, of een beoordelingsmethode voor, een product wanneer er voor dat specifieke product een ander Europees beoordelingsdocument bestaat dat hetzelfde essentiële kenmerk of dezelfde beoordelingsmethode bestrijkt en waarvan het referentienummer hetzij reeds in het Publicatieblad van de Europese Unie is bekendgemaakt, hetzij overeenkomstig artikel 34, lid 1, ter beoordeling aan de Commissie is voorgelegd.
5. De organisatie van TBI’s en de Commissie kunnen verzoeken tot ontwikkeling van een Europees beoordelingsdocument samenvoegen of afwijzen overeenkomstig punt 5 van bijlage VI.
```

### eu-construction-products-regulation-2024-3110 p-5afb8d1f2ddd39c471dbe48f (context)

```text
6. Vanaf de datum van verplichte toepassing van een overeenkomstig artikel 5, lid 8, of artikel 6, lid 1, vastgestelde geharmoniseerde technische specificatie van toepassing wordt voor hetzelfde product en hetzelfde beoogde gebruik als een Europees beoordelingsdocument, wordt het Europees beoordelingsdocument niet langer gebruikt voor de toepassing van deze verordening. In dat geval schrapt de Commissie het referentienummer van het Europees beoordelingsdocument uit het Publicatieblad van de Europese Unie.
7. Europese beoordelingsdocumenten vormen de basis voor de in artikel 37 bedoelde Europese technische beoordelingen.
```

