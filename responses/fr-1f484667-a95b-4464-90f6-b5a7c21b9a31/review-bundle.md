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
  "seconds": 10.8,
  "detail": "run by the remote factory executor at 87440437ebc45137b68f45af152abcb114d8ea7c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.4,
  "detail": "run by the remote factory executor at 87440437ebc45137b68f45af152abcb114d8ea7c"
 }
]
```

## lk-0298d649-a71e-45c1-8863-64e02d4ba91d

- inputSha256: `ecc4e7b340f86039aa2afa1f4d3bb83c4347c2a6033ad540090d42d4d362f8e9`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0298d649-a71e-45c1-8863-64e02d4ba91d",
 "kind": "exception",
 "title": "CPR Article 83(6): disproportionate procurement cost",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-0cf4c9287c9d670db91a0564",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Aanbestedende diensten en aanbestedende instanties mogen ervan uitgaan dat geraamde verschillen in de waarde van de opdracht van meer dan 10 %, op basis van objectieve en transparante gegevens, onevenredig zijn."
  }
 ],
 "actor": {
  "text": "Contracting authority or entity",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May regard estimated differences in contract value above the specified threshold as disproportionate on objective and transparent evidence.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "This concerns the Article 83(6) derogation; it is not an automatic contractor entitlement.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.",
  "Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."
 ]
}
```

### eu-construction-products-regulation-2024-3110 p-90c05795edde4d1b9e2b0a17 (context)

```text
a)
de waarde en omvang van overheidsopdrachten die zijn gegund voor de betrokken productfamilie of -categorie;
b)
de milieuvoordelen die voortvloeien uit het gebruik van producten in de hoogste twee prestatieklassen;
c)
de noodzaak om te zorgen voor voldoende vraag naar ecologisch duurzamere producten;
d)
de economische haalbaarheid voor aanbestedende diensten of aanbestedende instanties om ecologisch duurzamere producten te kopen, zonder dat dat buitensporige kosten met zich meebrengt, en de beschikbaarheid van die producten op de markt;
e)
de marktsituatie op het niveau van de Unie van de desbetreffende productfamilie of -categorie;
f)
de gevolgen van de eisen voor de mededinging;
g)
de impact op en de behoeften van kleine en middelgrote ondernemingen;
h)
de regelgevingsbehoeften en de verschillende klimaatomstandigheden van de lidstaten.
De eerste effectbeoordeling wordt uiterlijk op 31 december 2026 door de Commissie gestart.
6. Aanbestedende diensten en aanbestedende instanties kunnen bij wijze van uitzondering besluiten lid 2 van dit artikel niet toe te passen wanneer na voorafgaande marktconsultatie overeenkomstig artikel 40 van Richtlijn 2014/24/EU en artikel 58 van Richtlijn 2014/25/EU is vastgesteld dat:
a)
het vereiste bouwproduct alleen kan worden geleverd door een specifieke marktdeelnemer en er geen redelijk alternatief of substituut bestaat;
```

### eu-construction-products-regulation-2024-3110 p-0cf4c9287c9d670db91a0564 (cited)

```text
b)
er geen geschikte inschrijvingen of verzoeken tot deelname zijn ingediend in antwoord op een eerdere openbare aanbestedingsprocedure, of
c)
de toepassing van lid 1 of de verwerking van het vereiste bouwproduct in bouwwerken die aanbestedende dienst of aanbestedende instantie ertoe zou verplichten onevenredige kosten te maken, of zou leiden tot onverenigbaarheid of technische moeilijkheden.
Aanbestedende diensten en aanbestedende instanties mogen ervan uitgaan dat geraamde verschillen in de waarde van de opdracht van meer dan 10 %, op basis van objectieve en transparante gegevens, onevenredig zijn.
Wanneer aanbestedende diensten en aanbestedende instanties gebruikmaken van de afwijking in dit lid, kan de aanbestedingsprocedure niet als ecologisch duurzaam worden beschouwd met betrekking tot de bouwproducten waarop de uitzonderingen zijn toegepast.
De lidstaten brengen om de drie jaar verslag uit aan de Commissie over het gebruik van dit lid, overeenkomstig artikel 83 van Richtlijn 2014/24/EU.
Dit lid doet geen afbreuk aan de mogelijkheid om abnormaal lage inschrijvingen uit te sluiten uit hoofde van artikel 69 van Richtlijn 2014/24/EU en artikel 84 van Richtlijn 2014/25/EU.
7. De EU-milieukeur en andere nationale of regionale EN ISO 14024 type I-milieukeurregelingen die officieel zijn erkend overeenkomstig artikel 11 van Verordening (EG) nr. 66/2010 van het Europees Parlement en de Raad (34), mogen worden gebruikt om aan te tonen dat aan de minimumeisen inzake ecologische duurzaamheid is voldaan indien die milieukeur voldoet aan de eisen van artikel 19 van deze verordening.
HOOFDSTUK XIII
REGELGEVINGSSTATUS VAN PRODUCTEN
```

### eu-construction-products-regulation-2024-3110 p-2e369488b6cd69e9a8ecdfb8 (context)

```text
Artikel 84
Regelgevingsstatus van producten
Op een naar behoren gemotiveerd verzoek van een lidstaat of op eigen initiatief kan de Commissie uitvoeringshandelingen vaststellen om te bepalen of een specifiek item of een specifieke categorie items een product is in de zin van deze verordening.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 3, bedoelde onderzoeksprocedure.
HOOFDSTUK XIV
NOODPROCEDURES
```

## lk-0ab8ff96-ab94-479f-8ea8-a976d7290379

- inputSha256: `7aefab439811adf247dfb6a2f1bfc72ef8707e12a7d642d76192f672d51f122d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0ab8ff96-ab94-479f-8ea8-a976d7290379",
 "kind": "deadline",
 "title": "CPR Article 92: national penalties notification",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-382b163229d5d7197d89d29b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De lidstaten stellen voorschriften vast ten aanzien van de sancties die van toepassing zijn op gevallen van non-conformiteit met deze verordening en nemen alle nodige maatregelen om ervoor te zorgen dat die voorschriften worden uitgevoerd. De sancties moeten doeltreffend, evenredig en afschrikkend zijn. De lidstaten stellen de Commissie uiterlijk op 8 december 2026 in kennis van die voorschriften en maatregelen en stellen haar vervolgens onverwijld in kennis van alle latere wijzigingen daarvan."
  }
 ],
 "actor": {
  "text": "Member State",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Establish and implement effective, proportionate and dissuasive sanctions and notify the Commission of the provisions and measures.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Text specifies notification by 8 December 2026; Article 96 states Article 92 applies from 8 January 2027. Resolve this apparent timing tension independently.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.",
  "Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."
 ]
}
```

### eu-construction-products-regulation-2024-3110 p-1167034017daba6ff7f9da2e (context)

```text
Artikel 91
Elektronische aanvragen, besluiten, documentatie en informatie
1. Alle aanvragen van of bij aangemelde instanties of TBI’s en besluiten van die instanties die overeenkomstig deze verordening worden genomen, kunnen op papier of in een algemeen gebruikt elektronisch formaat worden ingediend, mits de handtekening voldoet aan de eisen van Verordening (EU) nr. 910/2014 en de ondertekenaar is belast met de taak van het vertegenwoordigen van de instantie of de marktdeelnemer, in overeenstemming met respectievelijk het recht van de lidstaten of het Unierecht.
2. Tenzij anders is vermeld, kan langs elektronische weg worden voldaan aan alle informatieverplichtingen uit hoofde van deze verordening. Indien de informatie langs elektronische weg wordt verstrekt, wordt die verstrekt in een algemeen leesbaar elektronisch formaat dat de ontvanger in staat stelt de informatie te downloaden en af te drukken.
Indien de verplichting overeenkomstig artikel 22, lid 7, wordt vastgesteld, komen marktdeelnemers de informatieverplichtingen met betrekking tot de in artikel 76, lid 2, bedoelde documenten na door het digitale productpaspoort te verstrekken.
De prestatie- en conformiteitsverklaring, alsook de algemene productinformatie, de gebruiksaanwijzingen en de veiligheidsinformatie worden kosteloos op papier verstrekt indien de eindgebruiker daarom op het moment van aankoop verzoekt.
```

### eu-construction-products-regulation-2024-3110 p-382b163229d5d7197d89d29b (cited)

```text
Artikel 92
Sancties
De lidstaten stellen voorschriften vast ten aanzien van de sancties die van toepassing zijn op gevallen van non-conformiteit met deze verordening en nemen alle nodige maatregelen om ervoor te zorgen dat die voorschriften worden uitgevoerd. De sancties moeten doeltreffend, evenredig en afschrikkend zijn. De lidstaten stellen de Commissie uiterlijk op 8 december 2026 in kennis van die voorschriften en maatregelen en stellen haar vervolgens onverwijld in kennis van alle latere wijzigingen daarvan.
```

### eu-construction-products-regulation-2024-3110 p-9e93fdff5ab50b23d24ec7d7 (context)

```text
Artikel 93
Evaluatie
Uiterlijk op 9 januari 2033, en vervolgens ten minste om de zes jaar, voert de Commissie een evaluatie uit van deze verordening en van de bijdrage ervan aan de werking van de interne markt en de verbetering van de ecologische duurzaamheid van producten en bouwwerken en de gebouwde omgeving. Bij die evaluatie wordt onder meer gekeken naar de samenhang tussen deze verordening en Verordening (EU) 2024/1781 en naar de potentiële ecologische en economische voordelen en het effect van uitgebreide producentenverantwoordelijkheid voor fabrikanten van bepaalde bouwproducten, alsook van de terugname van overtollige en onverkochte producten op het niveau van de Unie. De Commissie evalueert tevens het effect van de toepassing van deze verordening op de marktsituatie voor verschillende categorieën gebruikte producten. De Commissie gaat na of de door de lidstaten opgelegde sancties doeltreffend zijn en of zij leiden tot versnippering van de interne markt. Indien nodig stelt de Commissie voor hoe die sancties kunnen worden geharmoniseerd.
De Commissie legt een verslag over haar belangrijkste bevindingen voor aan het Europees Parlement, de Raad, het Europees Economisch en Sociaal Comité en het Comité van de Regio’s. De lidstaten verstrekken de Commissie de nodige gegevens voor de opstelling van dat verslag.
Indien nodig gaat het verslag vergezeld van een wetgevingsvoorstel tot wijziging van de desbetreffende bepalingen van deze verordening.
```

## lk-14df8a52-caa6-4f69-a9c2-51f99cba8551

- inputSha256: `55198bad3f9cb7595186632087e005effd0543c103884e323f8fe195bda664c7`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-14df8a52-caa6-4f69-a9c2-51f99cba8551",
 "kind": "threshold",
 "title": "CPR Article 82: sustainability incentive targeting",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-2deb3fad41a65b84e9afce89",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer de lidstaten stimulansen bieden voor een productcategorie waarvoor de prestaties worden uitgedrukt als een prestatieklasse bedoeld in artikel 5, lid 5, of als een klasse die is opgenomen in de in artikel 22, lid 9, bedoelde etikettering op het gebied van ecologische duurzaamheid, zijn die stimulansen gericht op de hoogste twee prestatieklassen."
  }
 ],
 "actor": {
  "text": "Member State",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Target incentives at the two highest performance classes for product categories covered by the specified performance or sustainability classifications.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Only where a Member State offers incentives and the specified classification exists; no individual subsidy entitlement is established.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.",
  "Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."
 ]
}
```

### eu-construction-products-regulation-2024-3110 p-c0b60c8766affffa7d414710 (context)

```text
2. De informatie-uitwisseling zoals bedoeld in lid 1 kan gebeuren in de vorm van:
a)
een niet-systematische uitwisseling in naar behoren gerechtvaardigde en specifieke gevallen, of
b)
een systematische uitwisseling op basis van een administratieve regeling waarin het type informatie dat moet worden uitgewisseld en de voorwaarden voor de uitwisseling zijn vastgesteld.
De Commissie informeert de lidstaten regelmatig over de samenwerkingsactiviteiten die zij op grond van de eerste alinea met derde landen of internationale organisaties verricht.
3. De Commissie kan uitvoeringshandelingen vaststellen om autoriteiten van geselecteerde derde landen die deze verordening op vrijwillige basis toepassen of die beschikken over regelgevingssystemen voor bouwproducten die vergelijkbaar zijn met deze verordening, toegang te verlenen tot of het recht toe te kennen om ten volle deel te nemen aan een of meer van de volgende onderdelen:
a)
het overeenkomstig artikel 71, lid 1, vastgestelde informatie- en communicatiesysteem;
b)
het overeenkomstig artikel 75 opgezette systeem van digitale productpaspoorten voor de bouw;
c)
de overeenkomstig artikel 73, lid 2, georganiseerde opleidingsevenementen.
Toegang tot de in de eerste alinea bedoelde systemen en evenementen wordt verleend op voorwaarde dat het betrokken derde land zich ertoe verbindt op te treden tegen marktdeelnemers die vanaf zijn grondgebied inbreuk maken op deze verordening, en de vertrouwelijkheid te waarborgen.
Volledige deelname aan de in de artikelen 71 en 75 bedoelde systemen kan alleen worden toegekend indien overeenkomsten tussen de Europese Unie en derde landen daarin voorzien. Een dergelijke deelname kan aan derde landen worden aangeboden, mits de wetgeving van het derde land in overeenstemming is met deze verordening en de bevoegde nationale autoriteiten van het derde land certificaten erkennen die zijn afgegeven door aangemelde instanties of Europese technische beoordelingen overeenkomstig deze verordening. Voor een dergelijke deelname gelden dezelfde verplichtingen als die welke van toepassing zijn op de lidstaten uit hoofde van deze verordening, met inbegrip van de verplichting tot kennisgeving en tot follow-up.
De in de eerste alinea van dit lid bedoelde uitvoeringshandelingen worden volgens de in artikel 90, lid 2, bedoelde raadplegingsprocedure vastgesteld.
4. Elke informatie-uitwisseling uit hoofde van dit artikel vindt, voor zover die betrekking heeft op persoonsgegevens, plaats in overeenstemming met de Unieregels inzake gegevensbescherming. Indien de Commissie ten aanzien van het betrokken derde land of de betrokken internationale organisatie geen adequaatheidsbesluit op grond van artikel 45 van Verordening (EU) 2016/679 heeft vastgesteld, worden persoonsgegevens uitgesloten van de informatie-uitwisseling. Wanneer een adequaatheidsbesluit voor het derde land of de internationale organisatie is vastgesteld, kan de informatie-uitwisseling met dat derde land of die internationale organisatie persoonsgegevens bevatten die binnen het toepassingsgebied van het adequaatheidsbesluit vallen, maar alleen voor zover die uitwisseling noodzakelijk is met het oog op de bescherming van de gezondheid en de veiligheid van personen of de bescherming van het milieu.
HOOFDSTUK XII
STIMULANSEN EN OVERHEIDSOPDRACHTEN
```

### eu-construction-products-regulation-2024-3110 p-2deb3fad41a65b84e9afce89 (cited)

```text
Artikel 82
Stimulansen van de lidstaten voor bouwproducten
Wanneer de lidstaten stimulansen bieden voor een productcategorie waarvoor de prestaties worden uitgedrukt als een prestatieklasse bedoeld in artikel 5, lid 5, of als een klasse die is opgenomen in de in artikel 22, lid 9, bedoelde etikettering op het gebied van ecologische duurzaamheid, zijn die stimulansen gericht op de hoogste twee prestatieklassen.
Wanneer prestatieklassen met betrekking tot meer dan één duurzaamheidsparameter worden gedefinieerd, wordt aangegeven met betrekking tot welke parameter dit artikel moet worden uitgevoerd.
Daarbij houdt de Commissie rekening met de volgende criteria:
a)
het aantal producten in elke prestatieklasse, en
b)
de noodzaak om te zorgen voor de betaalbaarheid van de producten die aan die vereisten voldoen, om aanzienlijke negatieve gevolgen voor de consumenten te voorkomen.
```

### eu-construction-products-regulation-2024-3110 p-6630a9b35fe1e5162cbbf4ed (context)

```text
Artikel 83
Groene overheidsopdrachten
1. De Commissie stelt overeenkomstig artikel 89 gedelegeerde handelingen vast ter aanvulling van deze verordening door de verplichte minimumeisen inzake ecologische duurzaamheid voor bouwproducten te specificeren.
2. Voor aanbestedingsprocedures die binnen het toepassingsgebied van de Richtlijnen 2014/24/EU (32) of 2014/25/EU (33) van het Europees Parlement en de Raad vallen en waarbij voor opdrachten minimale prestaties inzake ecologische duurzaamheid voor bouwproducten vereist zijn wat betreft hun essentiële kenmerken die onder geharmoniseerde technische specificaties vallen, passen aanbestedende diensten en aanbestedende instanties de verplichte minimumeisen inzake ecologische duurzaamheid toe die zijn vastgelegd in de in lid 1 bedoelde gedelegeerde handelingen.
Dat belet aanbestedende diensten en aanbestedende instanties niet het volgende vast te stellen:
a)
ambitieuzere eisen inzake ecologische duurzaamheid met betrekking tot de in de eerste alinea bedoelde essentiële kenmerken, of
b)
aanvullende eisen inzake ecologische duurzaamheid in verband met andere essentiële kenmerken dan die welke in de eerste alinea zijn bedoeld.
3. De lidstaten en de Commissie verlenen technische bijstand en advies aan de aanbestedende diensten en aanbestedende instanties die belast zijn met overheidsopdrachten over de wijze waarop moet worden voldaan aan de verplichte minimumeisen inzake ecologische duurzaamheid die zijn vastgelegd in de in lid 1 bedoelde gedelegeerde handelingen.
4. Verplichte minimumeisen inzake ecologische duurzaamheid die zijn vastgelegd in de in lid 1 bedoelde gedelegeerde handelingen voor overheidsopdrachten die worden geplaatst door aanbestedende diensten of door aanbestedende instanties, kunnen, al naargelang van de betrokken productfamilie of -categorie, de vorm aannemen van:
a)
“technische specificaties” in de zin van artikel 42 van Richtlijn 2014/24/EU en van artikel 60 van Richtlijn 2014/25/EU;
b)
“selectiecriteria” in de zin van artikel 58 van Richtlijn 2014/24/EU en van artikel 80 van Richtlijn 2014/25/EU;
c)
“voorwaarden waaronder de opdracht wordt uitgevoerd” in de zin van artikel 70 van Richtlijn 2014/24/EU en van artikel 87 van Richtlijn 2014/25/EU;
d)
“gunningscriteria” in de zin van artikel 67 van Richtlijn 2014/24/EU en van artikel 82 van Richtlijn 2014/25/EU.
5. Bij het vaststellen van verplichte minimumeisen inzake ecologische duurzaamheid op grond van lid 1 voor overheidsopdrachten raadpleegt de Commissie, overeenkomstig de punten 13 en 28 van het Interinstitutioneel Akkoord van 13 april 2016 over beter wetgeven, de door elke lidstaat aangewezen deskundigen en betrokken belanghebbenden, verricht zij een effectbeoordeling en houdt zij ten minste rekening met de volgende criteria:
```

