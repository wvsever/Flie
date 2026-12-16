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
  "detail": "run by the remote factory executor at 665059c08a9a5c5a622239690a7ac6999d54580b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.8,
  "detail": "run by the remote factory executor at 665059c08a9a5c5a622239690a7ac6999d54580b"
 }
]
```

## lk-06218a2e-561e-4367-90d1-eaa3bea54e14

- inputSha256: `8eb3a16538195212f2f653ffe655f76d9fea27179e4baa2e5c87bb7784ea20f5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-06218a2e-561e-4367-90d1-eaa3bea54e14",
 "kind": "financial",
 "title": "Flemish Energiebesluit: Demolition and reconstruction premium budget constraint",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-e498a78de06da55cc2898827",
   "versionId": "1535852",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "Het VEKA verleent die premie aan natuurlijke personen binnen de perken van de middelen die daarvoor beschikbaar zijn op de algemene uitgavenbegroting van de Vlaamse Gemeenschap of de middelen die door de minister daartoe, na beslissing van de Vlaamse Regering, in het Energiefonds worden gereserveerd, en tot het budget is opgebruikt."
  }
 ],
 "actor": {
  "text": "VEKA",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Awards the described premium to natural persons only within available reserved funds until the budget is exhausted",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Publisher version 1535852, recorded period 2026-01-01T00:00:00 to ?; this is source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-17e0c2d9acb10bbe01e5f33c (context)

```text
§ 6. De bedragen, vermeld in paragraaf 2, worden vanaf 2024 jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar voor de aanpassing met als basisindexcijfer het cijfer van de gezondheidsindex van december 2022.
```

### flemish-energy-decree-2010 p-e498a78de06da55cc2898827 (cited)

```text
§ 1. Het Vlaamse Gewest verleent een premie voor een bouwproject betreffende de volledige afbraak van één of meer residentiële gebouwen, niet-residentiële gebouwen en industriële gebouwen gelegen in het Vlaamse Gewest en de herbouw van een of meer woningen of een appartementsgebouw die ermee gepaard gaat. Het VEKA verleent die premie aan natuurlijke personen binnen de perken van de middelen die daarvoor beschikbaar zijn op de algemene uitgavenbegroting van de Vlaamse Gemeenschap of de middelen die door de minister daartoe, na beslissing van de Vlaamse Regering, in het Energiefonds worden gereserveerd, en tot het budget is opgebruikt.
```

### flemish-energy-decree-2010 p-822ee0052485dd0dd0de5ec4 (context)

```text
§ 2. Om in aanmerking te komen voor de premie, vermeld in paragraaf 1, voldoet de aanvrager aan de volgende voorwaarden :
1° het af te breken residentiële gebouw, niet-residentiële gebouw of industriële gebouw of de af te breken residentiële gebouwen, niet-residentiële gebouwen of industriële gebouwen en de herop te richten woning of appartementsgebouw liggen op eenzelfde locatie in het Vlaamse Gewest;
2° de aanvraag houdende het verkrijgen van de omgevingsvergunning voor het bouwproject bevat zowel het aspect afbraak van een gebouw als het aspect herbouw van een woning of appartementsgebouw;
3° de aanvraag houdende het verkrijgen van de omgevingsvergunning is ingediend bij de vergunningverlenende overheid in de periode vanaf 1 oktober 2018;
4° de grond, het af te breken gebouw of de af te breken gebouwen, en het op te richten appartementsgebouw of de op te richten woning zijn op moment van de aanvraag van de omgevingsvergunning voor de geheelheid volle eigendom van één of meer natuurlijke personen;
5° er wordt voor het op te richten appartementsgebouw of de op te richten woning niet voorzien in een aansluiting op het aardgasdistributienet. Reeds bestaande aansluitingen op het aardgasdistributienet worden niet opnieuw geactiveerd;
6° de omgevingsvergunning voor stedenbouwkundige handelingen is uiterlijk op 31 december 2025 verleend en werd niet vernietigd.
Met behoud van toepassing van het eerste lid, wordt, indien het af te breken residentiële gebouw, niet-residentiële gebouw of industriële gebouw een bouwjaar ouder dan 2001 en een grondoppervlakte of een gecombineerde grondoppervlakte van minstens 20m² heeft of indien de af te breken residentiële gebouwen, niet-residentiële gebouwen of industriële gebouwen een bouwjaar ouder dan 2001 en een grondoppervlakte of een gecombineerde grondoppervlakte van minstens 20m² hebben, al het asbesthoudend materiaal voorafgaand geïnventariseerd via een asbestinventarisattest of een sloopopvolgingsplan dat conform is verklaard door een erkende sloopbeheerorganisatie, en op basis hiervan gescheiden ingezameld voor verwerking conform de regelgeving.
Aan de voorwaarde, vermeld in het eerste lid, 6°, is ook voldaan indien de omgevingsvergunning stedenbouwkundige handelingen uiterlijk op 31 december 2025 werd geweigerd, maar later in beroep wordt toegekend.
```

## lk-0fa615ac-b931-41b9-b05d-739c8d964992

- inputSha256: `1cdc795063e73966f6f8725d297dd45247672574b74e198743dfe0a197d782b1`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0fa615ac-b931-41b9-b05d-739c8d964992",
 "kind": "deadline",
 "title": "Flemish Energiebesluit: Renovation loan drawdown deadline",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-e12647bdc7177f90a6d9ee10",
   "versionId": "1535847",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "De uiterste opnamedatum van de verbouwlening bedraagt zesendertig maanden na de ondertekening."
  }
 ],
 "actor": {
  "text": "Renovation loan borrower",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Draw down by the final deadline measured from signing",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "36 months after signing",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived article 7.9.2/0/16., publisher version 1535847, recorded start 2026-01-01T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-9618b334e0927385f9876041 (context)

```text
De verbouwlening wordt toegekend op basis van offertes of meetstaten die de lener aan het energiehuis voorlegt op moment van de aanvraag van de lening.
In afwijking van het tweede lid, wordt, als er voor het gebouw waar de werken worden uitgevoerd, een vereniging van mede-eigenaars is opgericht, de verbouwlening aan de individuele leners, vermeld in artikel 7.9.2/0/8, eerste lid, 2° en 5°, toegekend op basis van offertes of meetstaten, zoals opgenomen in het verslag van de algemene vergadering van de vereniging van mede-eigenaars, die de financiering van de werken aan de gemene delen staven. Als er geen vereniging van mede-eigenaars is, wordt de verbouwlening toegekend op basis van offertes of meetstaten die door de lener aan het energiehuis voorlegt op moment van de aanvraag van de lening.
De offertes en meetstaten, vermeld in het eerste en het tweede lid, dateren, voor de particulieren, niet-commerciële instellingen en coöperatieve vennootschappen, vermeld in artikel 7.9.2/0/8, eerste lid, 1°, 2°, 3°, 4°, 5°, 6° en 7°, van maximaal zes maanden voor de indiening van de aanvraag van de verbouwlening en voor de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, eerste lid, 8°, van maximaal twaalf maanden voor de indiening van de aanvraag van de verbouwlening. De verbouwlening kan maximaal één keer op basis van dezelfde offerte of meetstaat worden toegekend.
De verbouwlening kan in maximaal drie verschillende schijven worden aangevraagd.
```

### flemish-energy-decree-2010 p-e12647bdc7177f90a6d9ee10 (cited)

```text
De uiterste opnamedatum van de verbouwlening bedraagt zesendertig maanden na de ondertekening.
De verbouwlening wordt uitbetaald op basis van facturen die dateren vanaf het moment van de aanvraag van de verbouwlening.
In afwijking van het tweede lid kan in de gevallen beschreven in artikel 7.9.2/0/8, 2° en 5°, de verbouwlening pas worden uitbetaald als er bewijs wordt voorgelegd van specifieke opvragingen van financiering door de vereniging van mede-eigenaars. Als er geen vereniging van mede-eigenaars is, wordt de verbouwlening uitbetaald op basis van facturen die dateren vanaf het moment van de aanvraag van de verbouwlening.
De leners van de verbouwlening gebruiken de premies, vermeld in artikel 6.4.1/1/1 tot en met 6.4.1/1/3 en artikel 6.4.1/4 tot en met 6.4.1/5/2, van dit besluit, en de tegemoetkomingen, die zijn berekend conform artikel 5.191 van het Besluit Vlaamse Codex Wonen van 2021, voor de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021, rechtstreeks als vervroegde terugbetaling van die lening, voor de werken, vermeld in artikel 6.4.1/1 tot en met 6.4.1/1/3 en artikel 6.4.1/4 tot en met 6.4.1/5/2, van dit besluit, en voor de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021. De lener vraagt in dat geval de premie zelf aan via het unieke loket, vermeld in artikel 12.6.1 van het Energiedecreet, en vermeldt hierbij dat zij voor dit onroerend goed een verbouwlening hebben lopen.
Indien de premies of tegemoetkomingen niet rechtstreeks worden aangewend als een vervroegde terugbetaling van de verbouwlening, zal het energiehuis deze premie of tegemoetkoming terugvorderen in overeenstemming met artikel 76, tweede lid, 2°, van de Vlaamse Codex Overheidsfinanciën van 29 maart 2019. De administratieve, invorderings- en gerechtskosten die hiermee gepaard gaan zijn ten laste van de kredietnemer en worden door het energiehuis bij de kredietnemer ingevorderd.
```

### flemish-energy-decree-2010 p-865aea62023f1ea43f94911e (context)

```text
De particulieren, vermeld in artikel 7.9.2/0/8, 1°, die op moment van de toekenning van de verbouwlening de woning niet zelf bewonen als hoofdverblijfplaats, bewijzen uiterlijk binnen zesendertig maanden nadat hun de lening is toegekend, aan het energiehuis, dat ze de woning ondertussen zelf bewonen als hoofdverblijfplaats als vermeld in artikel 7.9.2/0/8, 1°.
Als de particulieren de woning, waarvoor een verbouwlening is toegekend, uiterlijk na de werken en in elk geval binnen zesendertig maanden nadat de verbouwlening is toegekend, niet zelf bewonen als hoofdverblijfplaats, past het energiehuis onmiddellijk op de verbouwlening een rentevoet toe die gelijk is aan de wettelijke rentevoet die van toepassing was op het moment dat de kredietovereenkomst is gesloten.
```

## lk-14ea229e-f46e-4fc5-8ece-59fbf8d93da6

- inputSha256: `19e4d31160e4ec909bab2fcb66c92359c9af839e6177ec6df3b7aec914e9a2e0`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-14ea229e-f46e-4fc5-8ece-59fbf8d93da6",
 "kind": "deadline",
 "title": "Flemish Energiebesluit: Type A energy expert transition deadline",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-6464a968e1d11ec1cb144d6f",
   "versionId": "1495294",
   "versionStart": "2025-01-01",
   "versionEnd": "",
   "quote": "Energiedeskundigen type A die al erkend zijn vóór 1 januari 2025, voldoen aan de verplichting, vermeld in artikel 8.1.1/3, uiterlijk op een van de volgende data, namelijk de datum die het laatst verstrijkt:\n1° 1 juli 2026;\n2° vijf jaar vanaf de datum van hun laatst geslaagde examen."
  }
 ],
 "actor": {
  "text": "Type A energy experts already recognised before 1 January 2025",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Meet article 8.1.1/3 obligation by the later of 1 July 2026 or five years after last passed exam",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Publisher version 1495294, recorded period 2025-01-01T00:00:00 to ?; this is source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-e1e5ed09961e0f565f1d0601 (context)

```text
Om door het VEKA te worden erkend als exameninstelling voor een of meer types van opleidingen die aanleiding kunnen geven tot de erkenning als verslaggever, vermeld in artikel 8.6.1, moet een exameninstelling minstens aan de volgende voorwaarden voldoen:
1° erkend zijn als opleidingsinstelling voor verslaggevers, als vermeld in artikel 8.6.1;
2° een examen organiseren over de gedoceerde materie;
3° beschikken over de nodige faciliteiten en materialen om het examen te kunnen aanbieden.
De minister kan nadere regels bepalen voor de kwaliteitsvereisten waaraan een exameninstelling moet voldoen. De minister kan hiervoor gebruik maken van een verklaring op erewoord. Die verklaring op erewoord heeft minstens betrekking op de controle, op de wijze van toegang tot het examen, de uitvoering en het beheer van het examen en de medewerking met het VEKA.
De aanvraag tot erkenning als exameninstelling wordt ingediend bij het VEKA. De minister legt de inhoud van die aanvraag vast. Het VEKA stelt op zijn website een aanvraagformulier ter beschikking. De aanvrager is ertoe gehouden alle aanvullende inlichtingen en documenten die het VEKA in het kader van haar onderzoek vraagt, binnen de gestelde termijn te verstrekken.
Een erkende exameninstelling kan altijd vrijwillig afstand doen van haar erkenning. Het VEKA kan de vorm bepalen waaronder de voormelde afstand op straffe van nietigheid plaatsvindt. Als een exameninstelling die afstand gedaan heeft, opnieuw erkend wil worden als exameninstelling, moet ze opnieuw voldoen aan de voorwaarden, vermeld in dit artikel.
```

### flemish-energy-decree-2010 p-6464a968e1d11ec1cb144d6f (cited)

```text
Energiedeskundigen type A die al erkend zijn vóór 1 januari 2025, voldoen aan de verplichting, vermeld in artikel 8.1.1/3, uiterlijk op een van de volgende data, namelijk de datum die het laatst verstrijkt:
1° 1 juli 2026;
2° vijf jaar vanaf de datum van hun laatst geslaagde examen.
```

### flemish-energy-decree-2010 p-7128b396886d6d38b55f8c1a (context)

```text
Dit besluit voorziet, voor wat de bevoegdheden van het Vlaamse Gewest betreft, in de gehele of gedeeltelijke omzetting van:
1° richtlijn (EU) 2018/2001 van het Europees Parlement en de Raad van 11 december 2018 ter bevordering van het gebruik van energie uit hernieuwbare bronnen;
2° richtlijn (EU) 2023/1791 van het Europees Parlement en de Raad van 13 september 2023 betreffende energie-efficiëntie en tot wijziging van Verordening (EU) 2023/955;
3° de Richtlijn 2009/73/EG van 13 juli 2009 betreffende gemeenschappelijke regels voor de interne markt voor aardgas en tot intrekking van Richtlijn 2003/55/EG;
4° de Richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen, zoals gewijzigd door richtlijn (EU) 2018/844 van het Europees Parlement en de Raad van 30 mei 2018;
5° de Richtlijn 2012/27/EU van de Europese Unie van 25 oktober 2012 betreffende energie-efficiëntie, tot wijziging van Richtlijnen 2009/125/EG en 2010/30/EU en houdende intrekking van de Richtlijnen 2004/8/EG en 2006/32/EG, zoals gewijzigd door richtlijn (EU) 2018/2002 van het Europees Parlement en de Raad van 11 december 2018;
6° de Richtlijn 2014/94/EU van het Europees Parlement en de Raad van 22 oktober 2014 betreffende de uitrol van infrastructuur voor alternatieve brandstoffen;
7° de Richtlijn (EU) 2015/1513 van het Europees Parlement en de Raad van 9 september 2015 tot wijziging van Richtlijn 98/70/EG betreffende de kwaliteit van benzine en dieselbrandstof en tot wijziging van Richtlijn 2009/28/EG ter bevordering van het gebruik van energie uit hernieuwbare bronnen;
8° de richtlijn (EU) 2019/944 van het Europees Parlement en de Raad van 5 juni 2019 betreffende gemeenschappelijke regels voor de interne markt voor elektriciteit en tot wijziging van Richtlijn 2012/27/EU.
```

## lk-67828a13-eab7-4b39-b465-256614a2f86c

- inputSha256: `70324b1621edb5ed46e12aab2534741c01f9882552bfa8e189787c0ddb869f84`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-67828a13-eab7-4b39-b465-256614a2f86c",
 "kind": "threshold",
 "title": "Flemish Energiebesluit: Renovation loan maximum baseline maturity",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-b8964b8e3f7dc529049cf371",
   "versionId": "1535839",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "De verbouwlening heeft een looptijd van ten hoogste driehonderd maanden en wordt verstrekt voor:"
  }
 ],
 "actor": {
  "text": "Renovation loan",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "General maximum duration is 300 months",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Publisher version 1535839, recorded period 2026-01-01T00:00:00 to ?; this is source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-b3b72802621e5c71832fbe30 (context)

```text
Voor nieuwe aanvragen van de verbouwlening geldt de wettelijke rentevoet, verminderd met drie procent, vanaf de tweede werkdag na de bekendmaking van de wettelijke rentevoet in het Belgisch Staatsblad door de bevoegde federale instantie.
In afwijking van het eerste lid wordt voor de particulieren, vermeld in artikel 7.9.2/0/8, eerste lid, 1° en 2°, van dit besluit, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het besluit Vlaamse Codex Wonen van 2021, de rentevoet van de verbouwlening, vermeld in het eerste lid, bijkomend verminderd met één procent.
In afwijking van het eerste lid wordt voor de particulieren, vermeld in artikel 7.9.2/0/8, eerste lid, 1° en 2°, van dit besluit, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 4°, van het Besluit Vlaamse Codex Wonen van 2021, en de particulieren, niet commerciële instellingen en coöperatieve vennootschappen, vermeld in artikel 7.9.2/0/8, eerste lid, 3° en 4°, van dit besluit, de rentevoet van de verbouwlening, vermeld in het eerste lid, bijkomend verminderd met twee procent.
De rentevoet van de verbouwlening, vermeld in het eerste tot en met het derde lid, is nooit negatief. Als de rentevoet van de verbouwlening die wordt berekend conform het eerste tot en met het derde lid, negatief is, bedraagt de rentevoet nul procent.
Het VEKA brengt PMV/z-Leningen op de hoogte van de toepasselijke rentevoeten.
```

### flemish-energy-decree-2010 p-b8964b8e3f7dc529049cf371 (cited)

```text
De verbouwlening heeft een looptijd van ten hoogste driehonderd maanden en wordt verstrekt voor:
1° de investeringen in de categorieën van werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021;
2° de investeringen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 5°, en artikel 6.4.1/5/1, eerste lid, 2° en 3°, van dit besluit, inclusief de voorbereidende werken en de bijbehorende afgifte-elementen;
3° de investering in een nieuwe op een dak geplaatste fotovoltaïsche installatie, als die voldoet aan de voorwaarden, vermeld in het tweede lid, inclusief de voorbereidende werken;
4° de investering in de aansluiting van de woning of het gebouw op een warmtenet, inclusief de voorbereidende werken;
5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;
De investering, vermeld in het eerste lid, 3°, voldoet aan de volgende voorwaarden:
1° de omvormer heeft een maximaal AC-vermogen van 10 kVA;
2° als de fotovoltaïsche installatie geplaatst wordt op het dak van een gebouw dat wordt verwarmd, is het dak van dat gebouw geïsoleerd, zodat de totale isolatie van het dak en de zoldervloer een warmteweerstand Rd heeft van ten minste 4,5 m2K/W;
3° de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, §1, 1°;
4° per gebouw kan maar één verbouwlening voor een fotovoltaïsche installatie worden toegekend, op voorwaarde dat achter het aansluitingspunt in kwestie nog geen andere fotovoltaïsche installatie in dienst is gesteld, met uitzondering van het geval van een eigendomsoverdracht waarbij voorafgaand aan de eigendomsoverdracht de installatie is verwijderd. De fotovoltaïsche installatie wordt gedurende een periode van minstens vijftien jaar na de indienstname niet verplaatst naar een ander perceel.
In afwijking van het tweede lid, 1°, kan de verbouwlening ook worden verstrekt aan de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, 8°, voor een door een aannemer op het dak van het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is, nieuw te plaatsen fotovoltaïsche installatie met een maximaal AC-vermogen van de omvormer van meer dan 10 kVA, tenzij er voor de plaatsing van die fotovoltaïsche installatie reeds steun in de vorm van een investeringssubsidie werd toegekend conform het bepaalde in titel VII, hoofdstuk XI van dit besluit.
De woning of het gebouw, vermeld in artikel 7.9.2/0/8, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 1° en 5°, aan een van de volgende voorwaarden:
1° de woning of het gebouw is voor 1 januari 2006 aangesloten op het elektriciteitsdistributienetwerk;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
De woning of het gebouw, vermeld in artikel 7.9.2/0/8 van dit besluit, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 2° tot en met 4°, aan een van de volgende voorwaarden:
1° de woning of het gebouw is vóór 1 januari 2014 aangesloten op het elektriciteitsdistributienet;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar geleden verleend, de woning of het gebouw voldoet aan de op haar van toepassing zijnde EPB-eisen of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
De verbouwlening kan, in de gevallen vermeld in artikel 7.9.2/0/8, 1°, 3°, 4°, 6° en 8°, niet worden toegekend als er al een verbouwlening loopt voor hetzelfde onroerend goed, of voor een gedeelte ervan.
Met behoud van de toepassing van het eerste tot en met het vijfde lid kan voor de werkzaamheden, vermeld in artikel 5.189 van het Besluit Vlaamse Codex Wonen van 2021, alleen een verbouwlening worden toegekend als de volgende voorwaarden zijn vervuld:
```

### flemish-energy-decree-2010 p-f207a6a863ab948fe1dcd86f (context)

```text
1° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1°, b), tot en met g), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met het werk, vermeld in artikel 5.189, §2, eerste lid, 1°, a), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de premiewoning al voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 1°, van dit besluit;
2° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, e) en f), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, a), b), of c), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de buitenmuur waarop de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, e), tot en met g), van het Besluit Vlaamse Codex Wonen van 2021, betrekking hebben, voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° of 4°, van dit besluit;
3° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 3°, c), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 3°, a), of d) van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de lage ramen waarvoor de nieuwe borstwering of balustrade wordt geplaatst, voldoen aan het niveau van beglazing, vermeld in artikel 6.4.1/1, eerste lid, 6°, van dit besluit;
4° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, d), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, a), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, a), van het Besluit Vlaamse Codex Wonen van 2021, al zijn uitgevoerd volgens het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 5°, van het dit besluit.
```

## lk-6d7a8b33-640b-4b31-bcc4-da16813df858

- inputSha256: `e3c296ce87ed73277fc68c96ed1404bd6472dac7acaae56278ef9ba7817ee526`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-6d7a8b33-640b-4b31-bcc4-da16813df858",
 "kind": "obligation",
 "title": "Flemish Energiebesluit: Thermal network meter reading interval",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-beaff46fb0b47f01eb5207c2",
   "versionId": "1512716",
   "versionStart": "2025-01-01",
   "versionEnd": "",
   "quote": "Elke warmte- of koudenetbeheerder is ertoe gehouden :"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-beaff46fb0b47f01eb5207c2",
   "versionId": "1512716",
   "versionStart": "2025-01-01",
   "versionEnd": "",
   "quote": "2° de meteropname minstens tweejaarlijks ter plaatse te laten uitvoeren door een personeelslid of aangestelde van de warmte- of koudenetbeheerder, of via afstandsmeting;"
  }
 ],
 "actor": {
  "text": "Heat or cold network operator",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Arrange meter readings at least every two years on site by staff or a delegate, or by remote measurement",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Publisher version 1512716, recorded period 2025-01-01T00:00:00 to ?; this is source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-36de1efd8b5b281617929c96 (context)

```text
§ 4. De bepalingen, vermeld in paragraaf 1, 4° en paragraaf 2, 3°, zijn van overeenkomstige toepassing op niet-huishoudelijke afnemers van thermische energie.
```

### flemish-energy-decree-2010 p-beaff46fb0b47f01eb5207c2 (cited)

```text
Elke warmte- of koudenetbeheerder is ertoe gehouden :
1° speciale voorzieningen te treffen voor de ondubbelzinnige identificatie van personen die handelen in naam van de warmte- of koudenetbeheerder en die zich bij de huishoudelijke afnemer van thermische energie aanbieden;
2° de meteropname minstens tweejaarlijks ter plaatse te laten uitvoeren door een personeelslid of aangestelde van de warmte- of koudenetbeheerder, of via afstandsmeting;
3° te voorzien in een procedure van klachtenbehandeling waarover gerapporteerd wordt aan de Vlaamse Nutsregulator conform de methode bepaald door de Vlaamse Nutsregulator, in het kader van de uitvoering van zijn opdracht zoals bepaald in artikel 6, 2°, b), van het decreet van 19 april 2024 houdende de operationalisering van een Vlaamse Nutsregulator.
De huishoudelijke afnemer van thermische energie of de eigenaar is verplicht om het personeelslid van de warmte- of koudenetbeheerder of zijn aangestelde voor de meteropname, vermeld in het eerste lid, toegang te geven tot de ruimte waarin de meter, waarover de warmte- of koudenetbeheerder het gebruiks- of eigendomsrecht heeft, is opgesteld, op voorwaarde dat het personeelslid of zijn aangestelde zich voldoende kan legitimeren.
De huishoudelijke afnemer van thermische energie of de eigenaar is verplicht om het personeelslid van de warmte- of koudenetbeheerder of zijn aangestelde voor het afsluiten door middel van verzegeling en het heraansluiten van de toevoer van thermische energie toegang te verlenen tot de ruimte waarin de warmtewisselaar of satellietboiler is opgesteld, op voorwaarde dat het personeelslid of zijn aangestelde zich voldoende kan legitimeren.
```

### flemish-energy-decree-2010 p-0d37e490c40ba8087fb25da6 (context)

```text
Jaarlijks worden voor 31 maart minstens de volgende gegevens over het vorige kalenderjaar ter beschikking gesteld aan de Vlaamse Nutsregulator :
1° door de warmte- of koudeleverancier, als dat van toepassing is opgesplitst in beschermde en niet-beschermde afnemers van thermische energie:
a) het aantal huishoudelijke afnemers van thermische energie naar wie minstens één ingebrekestelling is gestuurd;
b) het aantal afbetalingsplannen en het gemiddelde betalingsbedrag per maand, opgesplitst naar :
1) afbetalingsplannen waarvoor in het betreffende kalenderjaar in een eerste aflossing is voorzien;
2) afbetalingsplannen waarvoor in het betreffende kalenderjaar minstens één aflossing gedaan moest worden, ongeacht in welk kalenderjaar het afbetalingsplan werd opgestart;
c) het aantal afbetalingsplannen dat minstens één keer niet of te laat betaald werd;
d) de gemiddelde uitstaande schuld bij het afsluiten van de afbetalingsplannen, van de afbetalingsplannen die in het betreffende kalenderjaar zijn opgestart;
e) het aantal dossiers dat is doorgestuurd naar een OCMW;
f) het aantal dossiers dat is doorgestuurd naar een erkende instelling voor schuldbemiddeling;
g) het aantal huishoudelijke afnemers van thermische energie van wie het leveringscontract is opgezegd;
h) het aantal huishoudelijke afnemers van thermische energie van wie het leveringscontract is opgezegd in het kader van wanbetaling;
i) het aantal huishoudelijke afnemers van thermische energie van wie de opzegging van het leveringscontract is geannuleerd;
j) het aantal huishoudelijke afnemers van thermische energie van wie de opzeg van het leveringscontract in het kader van wanbetaling is geannuleerd;
k) het aantal dossiers dat is doorgestuurd naar de lokale adviescommissie, opgesplitst in beschermde en niet-beschermde afnemers en telkens opgesplitst volgens de reden waarom het dossier is doorgestuurd, vermeld in artikel 6.2.2, § 1, 5°, 6° en 7°, van het Energiedecreet van 8 mei 2009;
l) het aantal dossiers dat behandeld is op de lokale adviescommissie, opgesplitst in beschermde en niet-beschermde afnemers en telkens opgesplitst volgens de reden van de behandeling, vermeld in artikel 6.2.2, § 1, 5°, 6° en 7°, van het Energiedecreet van 8 mei 2009;
m) het aantal huishoudelijke afnemers van thermische energie waarvoor een dossier tot afsluiting is behandeld op de lokale adviescommissie en dat aanwezig of vertegenwoordigd was;
n) het aantal beslissingen van de lokale adviescommissie, opgesplitst in beschermde en niet-beschermde afnemers en telkens opgesplitst per soort beslissing :
1) positief advies;
2) negatief advies;
```

## lk-72d84f2d-b507-409a-8ee5-9ab447146a3e

- inputSha256: `3f9a5ca7989a94645a43fbc4728b6c751d43398816faa5d6fbff9e2b3a3fd4a3`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-72d84f2d-b507-409a-8ee5-9ab447146a3e",
 "kind": "threshold",
 "title": "Flemish Energiebesluit: Central examination passing thresholds for energy experts",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-2457e84f5e27b1c705fd324d",
   "versionId": "1495281",
   "versionStart": "2025-01-01",
   "versionEnd": "",
   "quote": "Kandidaat-energiedeskundigen of geschorste energiedeskundigen die minstens 60% halen op het hele examen en minstens 50% voor elk onderdeel van het examen, zoals vastgelegd door de minister, slagen voor het centraal examen."
  }
 ],
 "actor": {
  "text": "Candidate or suspended energy expert",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Pass the central examination if both prescribed score thresholds are met",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "At least 60% overall and 50% per component",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Archived article 8.3.1., publisher version 1495281, recorded start 2025-01-01T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-402d364cd9b7121135c1a265 (context)

```text
§2. Deelnemers aan het centraal examen bewijzen hun identiteit aan de organisator van het examen. Wanneer zij hun identiteit niet bewijzen, kunnen zij niet deelnemen aan het centraal examen.
```

### flemish-energy-decree-2010 p-2457e84f5e27b1c705fd324d (cited)

```text
§3. Kandidaat-energiedeskundigen of geschorste energiedeskundigen die minstens 60% halen op het hele examen en minstens 50% voor elk onderdeel van het examen, zoals vastgelegd door de minister, slagen voor het centraal examen.
```

### flemish-energy-decree-2010 p-f5a705706bd2e8e714b6f3c7 (context)

```text
§4. Kandidaat-energiedeskundigen type A of geschorste energiedeskundigen type A die niet slagen voor het centraal examen, kunnen zich maar één keer opnieuw inschrijven om een nieuw examen af te leggen, op voorwaarde dat, als het een kandidaat-energiedeskundige type A betreft, die nog altijd voldoet aan de voorwaarden, vermeld in artikel 8.1.1, eerste lid, 1°. Als de kandidaat-energiedeskundigen type A of de geschorste energiedeskundigen type A niet slagen voor dat nieuwe examen, kunnen ze pas opnieuw deelnemen aan een volgend examen nadat ze de opleiding, vermeld in artikel 8.1.1, eerste lid, 1°, opnieuw gevolgd hebben.
Kandidaat-energiedeskundigen type D of geschorste energiedeskundigen type D die twee keer op rij inschrijven voor een centraal examen en niet slagen, respecteren een wachttermijn van zes maanden voor ze zich opnieuw inschrijven voor het centraal examen.
```

## lk-9571d95b-ee77-4973-8263-6fa991debb8e

- inputSha256: `09de050eccf19c4e469b831e7c4a1511f6f5919ddbd5218da15188fc0a2c5272`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-9571d95b-ee77-4973-8263-6fa991debb8e",
 "kind": "deadline",
 "title": "Flemish Energiebesluit: Renovation loan general application end date",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-d7afa8c9e794645a045f69bf",
   "versionId": "1535845",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "De verbouwlening kan uiterlijk tot en met 31 juli 2032 worden aangevraagd."
  }
 ],
 "actor": {
  "text": "Renovation loan applicant",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "The general application window ends on 31 July 2032; later restricted route must be assessed separately",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Through 31 July 2032",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived article 7.9.2/0/14., publisher version 1535845, recorded start 2026-01-01T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement.",
  "Subsequent wording provides a limited post-31 July 2032 route; not a universal cutoff."
 ]
}
```

### flemish-energy-decree-2010 p-a0e872d6c02bd59a51b7e71d (context)

```text
De verbouwlening bedraagt maximaal:
1° één keer het factuurbedrag voor de investeringen, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021, inclusief de toepasselijke btw;
2° één keer het factuurbedrag voor de investeringen, vermeld in artikel 7.9.2/0/12, eerste lid, 2° tot en met 5°, van dit besluit, inclusief de toepasselijke btw;
3° ...;
4° ...
Met behoud van de toepassing van het eerste lid mag het maximale bedrag dat bij een energiehuis kan worden geleend, gecumuleerd niet hoger zijn dan 60.000 euro per woning en niet lager dan 4000 euro per woning.
Het deel van de verbouwlening dat aangewend wordt door de individuele lener, vermeld in artikel 7.9.2/0/8, 2° en 5°, voor de financiering van werken aan de gemene delen in een gebouw waarvoor er een vereniging van mede-eigenaars opgericht is, mag in elk geval niet meer bedragen dan het bedrag dat is vermeld in de offertes, verminderd met de inzet uit het reservefonds van de vereniging van mede-eigenaars voor de voormelde werken, vermenigvuldigd naar rato van het aandeel in duizendsten in mede-eigendom. Als er geen vereniging van mede-eigenaars is, bedraagt het deel van de verbouwlening dat aangewend wordt door de individuele lener, vermeld in artikel 7.9.2/0/8, 2° en 5°, voor de financiering van werken aan de gemene delen in elk geval niet meer dan het bedrag dat is vermeld in de offertes vermenigvuldigd naar rato van het aandeel in duizendsten in mede-eigendom.
In de gevallen vermeld in artikel 7.9.2/0/8, 1° tot en met 5°, en met behoud van de toepassing van het derde lid kan de toegekende verbouwlening aangewend worden voor de financiering van werken aan de woning en voor de financiering van werken aan de gemene delen. In elk geval mag de verbouwlening gecumuleerd niet meer bedragen dan het bedrag, vermeld in het tweede lid.
In afwijking van het tweede lid is het bedrag van de lening aan een vereniging van mede-eigenaars niet hoger dan 60.000 euro vermeerderd met 25.000 euro per wooneenheid in het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is, en is het niet lager dan 5.000 euro. De voormelde regel is van toepassing per gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is.
In afwijking van het eerste lid en met behoud van de toepassing van het tweede tot en met het vijfde lid, kan aan een particulier, een niet-commerciële instelling of een coöperatieve vennootschap waaraan een energielening als vermeld in artikel 7.9.2, is toegekend, een verbouwlening worden toegestaan voor hetzelfde onroerend goed, of een gedeelte ervan, op voorwaarde dat het maximale leningsbedrag wordt verminderd met het bedrag van de eerder toegekende energielening.
```

### flemish-energy-decree-2010 p-d7afa8c9e794645a045f69bf (cited)

```text
De verbouwlening kan uiterlijk tot en met 31 juli 2032 worden aangevraagd.
In afwijking van het eerste lid kunnen vanaf 1 augustus 2032 verbouwleningen van maximaal 15.000 euro en minimaal 1250 euro met een looptijd van ten hoogste honderdtwintig maanden aangevraagd worden door:
1° particulieren die behoren tot de prioritaire doelgroep van de verbouwlening;
2° particulieren, niet-commerciële instellingen en coöperatieve vennootschappen die de woning verhuren aan een woonmaatschappij conform de voorwaarden, vermeld in artikel 5.162/1 van het Besluit Vlaamse Codex Wonen van 2021;
3° niet-commerciële instellingen en coöperatieve vennootschappen voor de gebouwen waarop ze een zakelijk recht gevestigd hebben en die bestemd zijn voor eigen gebruik;
4° de verenigingen van mede-eigenaars, voor de gemene delen van de gebouwen waarvoor ze verantwoordelijk zijn.
In afwijking van het tweede lid mag het bedrag van de lening aan een vereniging van mede-eigenaars niet lager dan 1250 euro en niet hoger dan 15.000 euro zijn, vermeerderd met 7.500 euro per wooneenheid in het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is. De voormelde regel is van toepassing per gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is.
```

### flemish-energy-decree-2010 p-9618b334e0927385f9876041 (context)

```text
De verbouwlening wordt toegekend op basis van offertes of meetstaten die de lener aan het energiehuis voorlegt op moment van de aanvraag van de lening.
In afwijking van het tweede lid, wordt, als er voor het gebouw waar de werken worden uitgevoerd, een vereniging van mede-eigenaars is opgericht, de verbouwlening aan de individuele leners, vermeld in artikel 7.9.2/0/8, eerste lid, 2° en 5°, toegekend op basis van offertes of meetstaten, zoals opgenomen in het verslag van de algemene vergadering van de vereniging van mede-eigenaars, die de financiering van de werken aan de gemene delen staven. Als er geen vereniging van mede-eigenaars is, wordt de verbouwlening toegekend op basis van offertes of meetstaten die door de lener aan het energiehuis voorlegt op moment van de aanvraag van de lening.
De offertes en meetstaten, vermeld in het eerste en het tweede lid, dateren, voor de particulieren, niet-commerciële instellingen en coöperatieve vennootschappen, vermeld in artikel 7.9.2/0/8, eerste lid, 1°, 2°, 3°, 4°, 5°, 6° en 7°, van maximaal zes maanden voor de indiening van de aanvraag van de verbouwlening en voor de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, eerste lid, 8°, van maximaal twaalf maanden voor de indiening van de aanvraag van de verbouwlening. De verbouwlening kan maximaal één keer op basis van dezelfde offerte of meetstaat worden toegekend.
De verbouwlening kan in maximaal drie verschillende schijven worden aangevraagd.
```

## lk-dedd4148-b177-461e-9a75-4565f64faa8e

- inputSha256: `7c351dacf0f23506b11465de155a69a29425dbb29a2e74a44b74498cbf80b38a`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-dedd4148-b177-461e-9a75-4565f64faa8e",
 "kind": "obligation",
 "title": "Flemish Energiebesluit: Public building EPC display",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-817b2f4ff9f0fcb02cfaf197",
   "versionId": "1483140",
   "versionStart": "2023-09-07",
   "versionEnd": "",
   "quote": "De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft."
  }
 ],
 "actor": {
  "text": "User of a public building with usable floor area of at least 250 m²",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Display the front page of a valid non-residential EPC where visible to the public in the relevant building or unit",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Public building",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "At least 250 m² usable floor area",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Archived article 9.2.10/2., publisher version 1483140, recorded start 2023-09-07T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-c9e3bb5ce5b8e3ce108c20fd (context)

```text
De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in artikel 9.2.8, § 1, eerste lid en artikel 9.2.8/1, §1, eerste lid.
```

### flemish-energy-decree-2010 p-817b2f4ff9f0fcb02cfaf197 (cited)

```text
De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft.
Als de gebruiker van het publieke gebouw, vermeld in het eerste lid, niet tegelijkertijd ook de eigenaar, of de houder van een zakelijk recht de erfpachter of de opstalhouder ervan is, dan wordt door de eigenaar, of de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het publieke gebouw bestaat door respectievelijk de erfpachter of de opstalhouder, een kopie van het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de gebruiker bezorgd.
In afwijking van het eerste en tweede lid, kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid.
```

### flemish-energy-decree-2010 p-fa106950edd35e135b228501 (context)

```text
In afwijking van artikel 9.2.1, § 5 en onverminderd artikel 9.2.5 komen vanaf 1 januari 2022 enkel nog energieprestatiecertificaten residentiële gebouwen die zijn opgemaakt vanaf 1 januari 2019 in aanmerking voor de verplichting, vermeld in artikel 9.2.3 en artikel 9.2.3/1.
```

## lk-e4be0f47-21c4-4290-917b-600f45b00a71

- inputSha256: `5a75d367403acc4499179e06f872f065cbc18fe0fe79f87252f37bbb9c963c26`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e4be0f47-21c4-4290-917b-600f45b00a71",
 "kind": "threshold",
 "title": "Flemish Energiebesluit: Banding factor maximum tied to project start",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-93ba974136420328e8e43373",
   "versionId": "1526505",
   "versionStart": "2025-05-20",
   "versionEnd": "",
   "quote": "Een bandingfactor kan nooit meer bedragen dan de maximaal toegelaten bandingfactor die voor die startdatum van toepassing was voor de betreffende installatie."
  }
 ],
 "actor": {
  "text": "Banding factor for the relevant installation",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Cannot exceed the maximum permitted factor applicable at its start date",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 6.2/1.1., publisher version 1526505, recorded start 2025-05-20T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-d9f1ea30878693ab752dea87 (context)

```text
De personeelsleden van de Vlaamse Nutsregulator worden aangesteld om betreffende de toekenning en het gebruik van groenestroomcertificaten, warmtekrachtcertificaten en garanties van oorsprong de nodige controles met betrekking tot overtredingen van de bepalingen van hoofdstuk I en I/1 van titel VII van het Energiedecreet van 8 mei 2009 en van titel VI van dit besluit op te sporen.
```

### flemish-energy-decree-2010 p-93ba974136420328e8e43373 (cited)

```text
Een bandingfactor kan nooit meer bedragen dan de maximaal toegelaten bandingfactor die voor die startdatum van toepassing was voor de betreffende installatie. De maximaal toegelaten bandingfactoren worden voor nieuwe projecten die geen groene stroom produceren uit windenergie met startdatum vanaf 1 januari 2026 vastgelegd door de minister voor installaties die behoren tot de representatieve projectcategorieën vermeld in artikel 6.2/1.2, eerste lid, of in artikel 6.2/1.4, eerste lid, en voor de niet-representatieve projectcategorieën vermeld in artikel 6.2/1.7, § 1, eerste lid. Een aldus bepaalde maximaal toegelaten bandingfactor of een maximale bandingfactor zoals vastgelegd in het vierde of vijfde lid, blijft voor installaties geldig gedurende de volledige periode waarbinnen de installatie certificaten ontvangt. Deze maximale bandingfactoren liggen nooit hoger dan de maximale bandingfactoren die gelden voor projecten met startdatum in 2025.
Voor installaties die niet behoren tot de representatieve projectcategorieën vermeld in artikel 6.2/1.2, eerste lid, of in artikel 6.2/1.4, eerste lid, of tot de niet-representatieve projectcategorieën vermeld in artikel 6.2/1.7, § 1, eerste lid, is de maximale bandingfactor gelijk aan 0.
Voor installaties met datum van indienstneming na 25 december 2021 of met een startdatum vanaf 1 juli 2019, die elektriciteit produceren uit biomassa of biogas, en waarbij de elektriciteit niet geproduceerd wordt door een kwalitatieve warmte-krachtinstallatie, is de maximale bandingfactor gelijk aan nul.
Voor productie-installaties die groene stroom produceren uit windenergie, biomassa of biogas met een datum van indienstneming vanaf 30 juni 2025, die worden geplaatst voor het voldoen aan de verplichting vermeld in Titel VI, Hoofdstuk VII van dit besluit, is de maximale bandingfactor gelijk aan nul.
Voor warmte-krachtinstallaties met een datum van indienstneming vanaf 30 juni 2025, die worden geplaatst voor het voldoen aan de verplichting vermeld in Titel VI, Hoofdstuk VII van dit besluit, is de maximale bandingfactor gelijk aan nul.
De volgende maximale bandingfactoren gelden voor groenestroomproductie-installaties die groene stroom produceren in functie van hun startdatum en de gebruikte hernieuwbare energiebron:
Startdatum 2021 2022 2023 2024 2025
Zon 0,8 0,6 0 0 0
Wind 0,56 0,42 0,28 0,14 0
Biogas 0,76 0,72 0,68 0,64 0,56
Voor groenestroomproductie-installaties die groene stroom produceren uit windenergie met een startdatum vanaf 1 januari 2026 tot en met 31 december 2029 is de maximale bandingfactor gelijk aan 0,4. Voor groenestroomproductie-installaties die groene stroom produceren uit windenergie met een startdatum vanaf 1 januari 2030 is de maximale bandingfactor gelijk aan 0.
Voor groenestroomprojecten op basis van zonne-energie uit niet-representatieve projectcategorieën met startdatum in 2020 en een afschrijvingstermijn van twaalf jaar, waarvoor vóór 1 september 2020 nog geen voorlopige of definitieve projectspecifieke bandingfactor is vastgelegd, bedraagt de maximaal toegelaten bandingfactor 1.
De volgende maximale bandingfactoren gelden voor warmte-krachtinstallaties in functie van hun startdatum:
Startdatum 2021 2022 2023 2024 2025
WKK op biogas of biomassa 1 1 1 1 1
Andere WKK 0,95 0,9 0 0 0
De minister kan per hernieuwbare energiebron ook een maximale bandingfactor vastleggen voor projecten die een bandingfactor aanvragen voor de periodes vermeld in artikel 7.1.1, § 1, vierde en vijfde lid, van het Energiedecreet van 8 mei 2009.
Het VEKA kan voor de berekening van een projectspecifieke onrendabele top vereisen dat de marktconformiteit van de gehanteerde parameters door de aanvrager wordt aangetoond. De aanvrager bezorgt deze gegevens binnen een door het VEKA vooropgestelde termijn en op de door haar gevraagde wijze. Indien de aangeleverde informatie onvolledig blijkt, of niet tijdig wordt bezorgd, beginnen de termijnen, vermeld in artikel 6.2/1.7 § 1, vijfde lid en artikel 6.2/1.7 § 2, vierde lid niet te lopen tot na ontvangst van de gevraagde informatie.
Het VEKA kan ook de gegevens die gebruikt worden voor de berekening van de onrendabele top, opvragen bij projecten die al een startdatum ontvingen uit de betreffende representatieve of niet-representatieve projectcategorie, of bij groenestroom- of WKK-projecten met een startdatum voor 1 januari 2013 die nog aanspraak kunnen maken op certificaten met toepassing van artikel 7.1.1, § 1, van het Energiedecreet van 8 mei 2009 of artikel 7.1.2, § 1, van het Energiedecreet van 8 mei 2009. De eigenaar of uitbater van de installatie bezorgt die gegevens binnen een door het VEKA vooropgestelde termijn, op straffe van schorsing van het recht op de berekening en uitkering van certificaten tot ontvangst van de bedoelde informatie. Als binnen voormelde termijn de gevraagde gegevens niet aan het VEKA worden bezorgd, kan het VEKA voor het geviseerde project de berekening van de certificaten, vermeld in artikel 6.1.7, tweede lid, en artikel 6.2.7, tweede lid, van dit besluit, schorsen tot de datum van ontvangst door het VEKA van de voormelde gegevens. Het VEKA brengt de Vlaamse Nutsregulator hiervan onverwijld op de hoogte.
Onder de gegevens, vermeld in het elfde en twaalfde lid, worden minstens verstaan:
```

### flemish-energy-decree-2010 p-14c7e39d7b73a372cd0044b7 (context)

```text
1° contracten, afgesloten ten behoeve van de bouw of uitbating van het betrokken project;
2° facturen, opgesteld of ontvangen in het kader van de bouw of uitbating van het betrokken project;
3° betalingsbewijzen voor onkosten, gemaakt bij de bouw of uitbating van het betrokken project;
4° technische gegevens van de installatie of het project;
5° productiegegevens van de installatie of het project;
6° interne en externe studies en analyses betreffende de bouw of uitbating van het betrokken project.
```

## lk-eaaef543-8fe8-4bbe-8522-4e51e16b22dd

- inputSha256: `90897c02a233418100622a666386978516e433e4c91933a2e97aa7013b92d8e7`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-eaaef543-8fe8-4bbe-8522-4e51e16b22dd",
 "kind": "financial",
 "title": "Flemish Energiebesluit: Renovation loan baseline interest reference",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-b3b72802621e5c71832fbe30",
   "versionId": "1535838",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "Voor nieuwe aanvragen van de verbouwlening geldt de wettelijke rentevoet, verminderd met drie procent, vanaf de tweede werkdag na de bekendmaking van de wettelijke rentevoet in het Belgisch Staatsblad door de bevoegde federale instantie."
  }
 ],
 "actor": {
  "text": "New renovation loan applications",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Use the statutory interest rate reduced by three percentage points from the second working day after official publication, subject to derogations",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "From the second working day after publication",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Statutory rate minus three percentage points",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Archived article 7.9.2/0/11., publisher version 1535838, recorded start 2026-01-01T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-e9e1025af070038fe3c98c2c (context)

```text
Het energiehuis verstrekt leningen aan:
1° particulieren die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021, voor werken aan de woning waarvan ze eigenaar zijn en die deze uiterlijk na de werken waarvoor de renteloze lening wordt aangevraagd, en in elk geval binnen 36 maanden nadat de renteloze lening is toegekend, zelf bewonen als hoofdverblijfplaats;
2° particulieren die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021, voor de financiering van werken aan de gemene delen van het gebouw waartoe hun woning, waarvan ze eigenaar zijn, behoort;
3° particulieren, niet commerciële instellingen en coöperatieve vennootschappen voor werken aan de woning waarvan ze eigenaar zijn en die deze verhuren aan een woonmaatschappij conform de voorwaarden, vermeld in artikel 5.162/1 van het Besluit Vlaamse Codex Wonen van 2021;
4° particulieren, niet commerciële instellingen en coöperatieve vennootschappen voor werken aan de woning waarvan ze eigenaar zijn en die deze verhuren conform de voorwaarden, vermeld in artikel 5.162/2 van het Besluit Vlaamse Codex Wonen van 2021;
5° particulieren, niet commerciële instellingen en coöperatieve vennootschappen voor de financiering van werken aan de gemene delen van het gebouw waartoe de verhuurde woning, vermeld in punt 3° en 4°, waarvan ze eigenaar zijn, behoort;
6° ...;
7° niet-commerciële instellingen en coöperatieve vennootschappen voor werken aan gebouwen waarop ze een zakelijk recht gevestigd hebben en die bestemd zijn voor eigen gebruik;
8° de verenigingen van mede-eigenaars, voor werken aan de gemene delen van gebouwen waarvoor ze verantwoordelijk zijn.
Aan de leners, vermeld in het eerste lid, 1° en 2°, kan de lening alleen worden toegekend als ze voldoen aan de voorwaarden, vermeld in artikel 5.188 van het Besluit Vlaamse Codex Wonen van 2021.
Met behoud van toepassing van het eerste lid, kan de lening enkel aan een vereniging van mede-eigenaars, vermeld in het eerste lid, 8°, worden toegekend als deze als waarborg voor de lening een kredietverzekering heeft afgesloten.
```

### flemish-energy-decree-2010 p-b3b72802621e5c71832fbe30 (cited)

```text
Voor nieuwe aanvragen van de verbouwlening geldt de wettelijke rentevoet, verminderd met drie procent, vanaf de tweede werkdag na de bekendmaking van de wettelijke rentevoet in het Belgisch Staatsblad door de bevoegde federale instantie.
In afwijking van het eerste lid wordt voor de particulieren, vermeld in artikel 7.9.2/0/8, eerste lid, 1° en 2°, van dit besluit, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het besluit Vlaamse Codex Wonen van 2021, de rentevoet van de verbouwlening, vermeld in het eerste lid, bijkomend verminderd met één procent.
In afwijking van het eerste lid wordt voor de particulieren, vermeld in artikel 7.9.2/0/8, eerste lid, 1° en 2°, van dit besluit, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 4°, van het Besluit Vlaamse Codex Wonen van 2021, en de particulieren, niet commerciële instellingen en coöperatieve vennootschappen, vermeld in artikel 7.9.2/0/8, eerste lid, 3° en 4°, van dit besluit, de rentevoet van de verbouwlening, vermeld in het eerste lid, bijkomend verminderd met twee procent.
De rentevoet van de verbouwlening, vermeld in het eerste tot en met het derde lid, is nooit negatief. Als de rentevoet van de verbouwlening die wordt berekend conform het eerste tot en met het derde lid, negatief is, bedraagt de rentevoet nul procent.
Het VEKA brengt PMV/z-Leningen op de hoogte van de toepasselijke rentevoeten.
```

### flemish-energy-decree-2010 p-b8964b8e3f7dc529049cf371 (context)

```text
De verbouwlening heeft een looptijd van ten hoogste driehonderd maanden en wordt verstrekt voor:
1° de investeringen in de categorieën van werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021;
2° de investeringen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 5°, en artikel 6.4.1/5/1, eerste lid, 2° en 3°, van dit besluit, inclusief de voorbereidende werken en de bijbehorende afgifte-elementen;
3° de investering in een nieuwe op een dak geplaatste fotovoltaïsche installatie, als die voldoet aan de voorwaarden, vermeld in het tweede lid, inclusief de voorbereidende werken;
4° de investering in de aansluiting van de woning of het gebouw op een warmtenet, inclusief de voorbereidende werken;
5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;
De investering, vermeld in het eerste lid, 3°, voldoet aan de volgende voorwaarden:
1° de omvormer heeft een maximaal AC-vermogen van 10 kVA;
2° als de fotovoltaïsche installatie geplaatst wordt op het dak van een gebouw dat wordt verwarmd, is het dak van dat gebouw geïsoleerd, zodat de totale isolatie van het dak en de zoldervloer een warmteweerstand Rd heeft van ten minste 4,5 m2K/W;
3° de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, §1, 1°;
4° per gebouw kan maar één verbouwlening voor een fotovoltaïsche installatie worden toegekend, op voorwaarde dat achter het aansluitingspunt in kwestie nog geen andere fotovoltaïsche installatie in dienst is gesteld, met uitzondering van het geval van een eigendomsoverdracht waarbij voorafgaand aan de eigendomsoverdracht de installatie is verwijderd. De fotovoltaïsche installatie wordt gedurende een periode van minstens vijftien jaar na de indienstname niet verplaatst naar een ander perceel.
In afwijking van het tweede lid, 1°, kan de verbouwlening ook worden verstrekt aan de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, 8°, voor een door een aannemer op het dak van het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is, nieuw te plaatsen fotovoltaïsche installatie met een maximaal AC-vermogen van de omvormer van meer dan 10 kVA, tenzij er voor de plaatsing van die fotovoltaïsche installatie reeds steun in de vorm van een investeringssubsidie werd toegekend conform het bepaalde in titel VII, hoofdstuk XI van dit besluit.
De woning of het gebouw, vermeld in artikel 7.9.2/0/8, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 1° en 5°, aan een van de volgende voorwaarden:
1° de woning of het gebouw is voor 1 januari 2006 aangesloten op het elektriciteitsdistributienetwerk;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
De woning of het gebouw, vermeld in artikel 7.9.2/0/8 van dit besluit, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 2° tot en met 4°, aan een van de volgende voorwaarden:
1° de woning of het gebouw is vóór 1 januari 2014 aangesloten op het elektriciteitsdistributienet;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar geleden verleend, de woning of het gebouw voldoet aan de op haar van toepassing zijnde EPB-eisen of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
De verbouwlening kan, in de gevallen vermeld in artikel 7.9.2/0/8, 1°, 3°, 4°, 6° en 8°, niet worden toegekend als er al een verbouwlening loopt voor hetzelfde onroerend goed, of voor een gedeelte ervan.
Met behoud van de toepassing van het eerste tot en met het vijfde lid kan voor de werkzaamheden, vermeld in artikel 5.189 van het Besluit Vlaamse Codex Wonen van 2021, alleen een verbouwlening worden toegekend als de volgende voorwaarden zijn vervuld:
```

