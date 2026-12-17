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
  "seconds": 11.2,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.3,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-a7e3c9b2-e4b7-4a2d-9f31-c1b8d7a20003

- inputSha256: `35e02bc93524d2a01f3e638a59e8a2ed72032519e00e1b8848655df57c9e59ff`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-685f5c28b762c7bd882f0dbc (context), eu-construction-products-regulation-305-2011/p-d6779462b0102003a88c3b45 (cited), eu-construction-products-regulation-305-2011/p-53665f8ff0351c7bd7ddd748 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a7e3c9b2-e4b7-4a2d-9f31-c1b8d7a20003","kind":"obligation","title":"Construction product notifying authority responsibility","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-d6779462b0102003a88c3b45","quote":"De lidstaten wijzen een aanmeldende autoriteit aan die verantwoordelijk is voor de instelling en uitvoering van de nodige procedures voor de beoordeling en aanmelding van de instanties die zullen worden gemachtigd om taken van derden uit te voeren bij de beoordeling en verificatie van de bestendigheid van de prestaties voor de toepassing van deze verordening, en voor het toezicht op de aangemelde instanties, met inbegrip van het toezicht op de naleving van artikel 43."}],"actor":{"text":"Member State","evidenceIds":["e1"]},"action":{"text":"Designate notifying authority responsible for assessment and notification procedures for third-party AVCP bodies and surveillance of notified bodies.","evidenceIds":["e1"]},"limitations":["Verify product-specific transition under Regulation 2024/3110, current harmonised technical specifications and relevant national requirements.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-b17a9d3e-a71c-4bd3-9e82-c8d2a7f1000b

- inputSha256: `c35a3155f0061081902cad56b59f9eec94ac743e05315ae3132da3268d35bf3c`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-2f6e876cd30e6c1703a4a190 (context), eu-construction-products-regulation-305-2011/p-ee97f79e4b263c5b99bbf8d7 (cited), eu-construction-products-regulation-305-2011/p-e0e1b5e02ad5e191250e19cb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b17a9d3e-a71c-4bd3-9e82-c8d2a7f1000b","kind":"definition","title":"Construction products delegation renewal","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-ee97f79e4b263c5b99bbf8d7","quote":"De bevoegdheid tot vaststelling van de in artikel 60 bedoelde gedelegeerde handelingen, wordt aan de Commissie verleend voor een termijn van vijf jaar te rekenen vanaf 24 april 2011."},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-ee97f79e4b263c5b99bbf8d7","quote":"De bevoegdheidsdelegatie wordt automatisch verlengd met termijnen van dezelfde duur, tenzij het Europees Parlement of de Raad de bevoegdheid intrekt overeenkomstig artikel 62."}],"actor":{"text":"European Commission, Parliament and Council","evidenceIds":["e1","e2"]},"action":{"text":"Article 60 delegation was granted for five years from 24 April 2011 and automatically renews for equal periods unless Parliament or Council revokes under Article 62.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Historical delegation provision; check repeal and transitional status.","evidenceIds":["e1","e2"]}],"limitations":["Verify transition to Regulation 2024/3110 and actual delegated acts.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-b9d1f6c3-e4b7-4a2d-9f31-c1b8d7a20004

- inputSha256: `8c02943875332d27766df5a0eea365d63bc981b032c2d9d5ebf44d3832bb0156`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-d6779462b0102003a88c3b45 (context), eu-construction-products-regulation-305-2011/p-53665f8ff0351c7bd7ddd748 (cited), eu-construction-products-regulation-305-2011/p-06bbd710af201aa2c94788f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b9d1f6c3-e4b7-4a2d-9f31-c1b8d7a20004","kind":"obligation","title":"Construction product notification application without accreditation certificate","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-53665f8ff0351c7bd7ddd748","quote":"Indien de betrokken instantie geen accreditatiecertificaat kan overleggen, verstrekt zij de aanmeldende autoriteit alle bewijsstukken die nodig zijn om haar conformiteit met de eisen van artikel 43 te verifiëren, te erkennen en daar regelmatig toezicht op te houden."}],"actor":{"text":"Body seeking notification","evidenceIds":["e1"]},"action":{"text":"If unable to provide an accreditation certificate, submit all documentary evidence needed by notifying authority to verify, recognise and regularly monitor compliance with Article 43.","evidenceIds":["e1"]},"limitations":["Verify product-specific transition under Regulation 2024/3110, current harmonised technical specifications and relevant national requirements.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-be1c8a47-e4b7-4a2d-9f31-c1b8d7a20000

- inputSha256: `db541196ef3d2c6881918ed12cb62f3e7271ce436e6c33c047dd0532fe9e70f3`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-f75f403bf8766fdac31b6d2a (context), eu-construction-products-regulation-305-2011/p-7525164ddf25a8189a7df9b1 (cited), eu-construction-products-regulation-305-2011/p-82682cb35a04b6fa866b93c5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-be1c8a47-e4b7-4a2d-9f31-c1b8d7a20000","kind":"definition","title":"Construction product harmonised standard performance methods","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-7525164ddf25a8189a7df9b1","quote":"Geharmoniseerde normen voorzien in de methoden en criteria om de prestaties van bouwproducten met betrekking tot hun essentiële kenmerken te beoordelen."},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-7525164ddf25a8189a7df9b1","quote":"De Europese normalisatie-instellingen leggen in geharmoniseerde normen de toepasselijke productiecontrole in de fabriek vast, rekening houdend met de specifieke omstandigheden van het fabricageproces van het betrokken bouwproduct."}],"actor":{"text":"European standardisation organisation","evidenceIds":["e1","e2"]},"action":{"text":"Harmonised standards provide methods and criteria for assessing performance against essential characteristics and specify applicable factory production control taking account of the product manufacturing process.","evidenceIds":["e1","e2"]},"limitations":["Verify product-specific transition under Regulation 2024/3110, current harmonised technical specifications and relevant national requirements.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-d37b91e4-e4b7-4a2d-9f31-c1b8d7a20002

- inputSha256: `b18ad95cf9d072445cebd6132ddcd10d7b7d86e3896124e307860df35cad4a3d`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-fcba70975d1bbe4067e5d859 (context), eu-construction-products-regulation-305-2011/p-bb28bd9c6c22d854474604c8 (cited), eu-construction-products-regulation-305-2011/p-132c33e1951d9c7e51a577ba (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d37b91e4-e4b7-4a2d-9f31-c1b8d7a20002","kind":"obligation","title":"Construction product national performance classification limits","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-bb28bd9c6c22d854474604c8","quote":"Indien de Commissie classificatiesystemen heeft vastgesteld overeenkomstig lid 1, kunnen de lidstaten de prestatieniveaus of -klassen waaraan bouwproducten met betrekking tot hun essentiële kenmerken moeten voldoen, alleen overeenkomstig die classificatiesystemen vaststellen."}],"actor":{"text":"Member State","evidenceIds":["e1"]},"action":{"text":"Where Commission classification systems have been established, set required performance levels or classes for essential product characteristics only in accordance with those systems.","evidenceIds":["e1"]},"limitations":["Verify product-specific transition under Regulation 2024/3110, current harmonised technical specifications and relevant national requirements.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-f18e2a76-e4b7-4a2d-9f31-c1b8d7a20005

- inputSha256: `723f869a6bf5073e67d4be9fb8c2c5e4b863bb561f46be8926e985dc01ca8b26`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-db4ce79ad3f528fb66741cd1 (context), eu-construction-products-regulation-305-2011/p-fb5c7cd097c01a0abdc9390d (cited), eu-construction-products-regulation-305-2011/p-2f6e876cd30e6c1703a4a190 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f18e2a76-e4b7-4a2d-9f31-c1b8d7a20005","kind":"definition","title":"Construction product retention period delegated adjustment","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-fb5c7cd097c01a0abdc9390d","quote":"het wijzigen van de periode gedurende welke de fabrikant de technische documentatie en de prestatieverklaring overeenkomstig artikel 11 ter beschikking houdt nadat het bouwproduct in de handel is gebracht, zulks op grond van de verwachte levensduur of het aandeel van het bouwproduct in de bouwwerken;"}],"actor":{"text":"European Commission","evidenceIds":["e1"]},"action":{"text":"Article 60(c) delegates adjustment of the Article 11 period for making technical documentation and declarations available based on expected product lifetime or contribution to construction works.","evidenceIds":["e1"]},"conditions":[{"text":"This delegation alone does not change any retention period; identify actual delegated act.","evidenceIds":["e1"]}],"limitations":["Verify product-specific transition under Regulation 2024/3110, current harmonised technical specifications and relevant national requirements.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-construction-products-regulation-305-2011 p-685f5c28b762c7bd882f0dbc (context by lk-a7e3c9b2-e4b7-4a2d-9f31-c1b8d7a20003)

```text
Artikel 39
Aanmelding
De instanties die bevoegd zijn om taken van derden uit te voeren bij de beoordeling en verificatie van de prestatiebestendigheid in het kader van deze verordening (hierna „aangemelde instanties” genoemd), worden door de lidstaten bij de Commissie en de andere lidstaten aangemeld.
```

### eu-construction-products-regulation-305-2011 p-d6779462b0102003a88c3b45 (cited by lk-a7e3c9b2-e4b7-4a2d-9f31-c1b8d7a20003, lk-b9d1f6c3-e4b7-4a2d-9f31-c1b8d7a20004)

```text
Artikel 40
Aanmeldende autoriteiten
1.
De lidstaten wijzen een aanmeldende autoriteit aan die verantwoordelijk is voor de instelling en uitvoering van de nodige procedures voor de beoordeling en aanmelding van de instanties die zullen worden gemachtigd om taken van derden uit te voeren bij de beoordeling en verificatie van de bestendigheid van de prestaties voor de toepassing van deze verordening, en voor het toezicht op de aangemelde instanties, met inbegrip van het toezicht op de naleving van artikel 43.
2.
De lidstaten kunnen besluiten de beoordeling en het toezicht bedoeld in lid 1 te laten uitvoeren door hun nationale accreditatie-instantie, in de zin van en overeenkomstig Verordening (EG) nr. 765/2008.
3.
Indien de aanmeldende autoriteit de beoordeling, de aanmelding of het toezicht als bedoeld in lid 1 delegeert of op andere wijze toevertrouwt aan een instantie die geen overheidsinstantie is, is deze instantie een rechtspersoon en voldoet zij mutatis mutandis aan de eisen die zijn vastgesteld in artikel 41. Bovendien moet deze instantie maatregelen treffen om de aansprakelijkheid voor haar activiteiten te dekken.
4.
De aanmeldende autoriteit is volledig aansprakelijk voor de taken die de in lid 3 bedoelde instantie verricht.
▼M6 —————
▼B
```

### eu-construction-products-regulation-305-2011 p-53665f8ff0351c7bd7ddd748 (cited by lk-a7e3c9b2-e4b7-4a2d-9f31-c1b8d7a20003, lk-b9d1f6c3-e4b7-4a2d-9f31-c1b8d7a20004)

```text
Artikel 47
Aanvraag tot aanmelding
1.
Om te worden gemachtigd voor het uitvoeren van taken van derden bij de beoordeling en verificatie van de prestatiebestendigheid, dient een instantie een verzoek om aanmelding in bij de aanmeldende autoriteit van de lidstaat waar zij is gevestigd.
2.
Het verzoek gaat vergezeld van een beschrijving van de te verrichten activiteiten, van de beoordelings- en/of verificatieprocedures waarvoor de instantie verklaart bekwaam te zijn en, in voorkomend geval, van een accreditatiecertificaat dat is afgegeven door een nationale accreditatie-instantie in de zin van Verordening (EG) nr. 765/2008, waarin wordt verklaard dat de instantie voldoet aan de eisen van artikel 43.
3.
Indien de betrokken instantie geen accreditatiecertificaat kan overleggen, verstrekt zij de aanmeldende autoriteit alle bewijsstukken die nodig zijn om haar conformiteit met de eisen van artikel 43 te verifiëren, te erkennen en daar regelmatig toezicht op te houden.
```

### eu-construction-products-regulation-305-2011 p-2f6e876cd30e6c1703a4a190 (context by lk-b17a9d3e-a71c-4bd3-9e82-c8d2a7f1000b, lk-f18e2a76-e4b7-4a2d-9f31-c1b8d7a20005)

```text
het belang van het product of die essentiële kenmerken ten opzichte van de fundamentele eisen voor bouwwerken;
ii)
de aard van het product;
iii)
het effect van de veranderlijkheid van de essentiële kenmerken van het bouwproduct tijdens zijn verwachte levensduur; en
iv)
de mate waarin bij de fabricage van het product gebreken kunnen optreden.
```

### eu-construction-products-regulation-305-2011 p-ee97f79e4b263c5b99bbf8d7 (cited by lk-b17a9d3e-a71c-4bd3-9e82-c8d2a7f1000b)

```text
Artikel 61
Uitoefening van de bevoegdheidsdelegatie
1.
De bevoegdheid tot vaststelling van de in artikel 60 bedoelde gedelegeerde handelingen, wordt aan de Commissie verleend voor een termijn van vijf jaar te rekenen vanaf 24 april 2011. De Commissie stelt uiterlijk zes maanden voor het einde van de termijn van vijf jaar een verslag over de gedelegeerde bevoegdheid op. De bevoegdheidsdelegatie wordt automatisch verlengd met termijnen van dezelfde duur, tenzij het Europees Parlement of de Raad de bevoegdheid intrekt overeenkomstig artikel 62.
2.
Zodra de Commissie een gedelegeerde handeling heeft vastgesteld, stelt zij het Europees Parlement en de Raad daarvan gelijktijdig in kennis.
3.
De bevoegdheid tot vaststelling van gedelegeerde handelingen wordt de Commissie verleend onder de in de artikelen 62 en 63 gestelde voorwaarden.
```

### eu-construction-products-regulation-305-2011 p-e0e1b5e02ad5e191250e19cb (context by lk-b17a9d3e-a71c-4bd3-9e82-c8d2a7f1000b)

```text
Artikel 62
Intrekking van de bevoegdheidsdelegatie
1.
De bij artikel 60 verleende bevoegdheidsdelegatie kan te allen tijde door het Europees Parlement of de Raad worden ingetrokken.
2.
De instelling die een interne procedure is begonnen om te besluiten of zij de bevoegdheidsdelegatie wenst in te trekken, streeft ernaar de andere instelling en de Commissie hiervan op de hoogte te brengen binnen een redelijke termijn voordat een definitief besluit wordt genomen, en geeft daarbij aan welke gedelegeerde bevoegdheid mogelijk wordt ingetrokken en waarom.
3.
Het besluit tot intrekking maakt een einde aan de delegatie van de bevoegdheid die in het besluit wordt vermeld. Het besluit treedt onmiddellijk in werking of op een in dat besluit bepaalde latere datum. Het laat de geldigheid van de reeds van kracht zijnde gedelegeerde handelingen onverlet. Het besluit wordt bekendgemaakt in het Publicatieblad van de Europese Unie.
```

### eu-construction-products-regulation-305-2011 p-06bbd710af201aa2c94788f5 (context by lk-b9d1f6c3-e4b7-4a2d-9f31-c1b8d7a20004)

```text
Artikel 48
Aanmeldingsprocedure
1.
Aanmeldende autoriteiten mogen uitsluitend instanties aanmelden die voldoen aan de eisen van artikel 43.
2.
Zij verrichten de aanmelding bij de Commissie en de andere lidstaten met name door middel van het door de Commissie ontwikkelde en beheerde elektronische aanmeldingssysteem.
Voor de in punt 3 van bijlage V genoemde gevallen waarvoor het passende elektronische instrument niet beschikbaar is, wordt bij wijze van uitzondering een papieren versie van de aanmelding aanvaard.
3.
De aanmelding bevat de volledige gegevens over de uit te voeren functies, de verwijzing naar de relevante geharmoniseerde technische specificatie en, voor de toepassing van het in bijlage V beschreven systeem, de essentiële kenmerken waarvoor de instantie bekwaam is.
Verwijzing naar de relevante geharmoniseerde technische specificatie is echter niet vereist in de in bijlage V, punt 3, beschreven gevallen.
4.
Indien een aanmelding niet gebaseerd is op een accreditatiecertificaat als bedoeld in artikel 47, lid 2, verschaft de aanmeldende autoriteit de Commissie en de andere lidstaten alle bewijsstukken waaruit de bekwaamheid van de aangemelde instantie blijkt, evenals de regeling die waarborgt dat deze instantie regelmatig wordt gecontroleerd en zal blijven voldoen aan de eisen van artikel 43.
5.
De betrokken instantie mag de activiteiten van een aangemelde instantie alleen verrichten als de Commissie of de andere lidstaten geen bezwaren hebben ingediend, binnen twee weken na een aanmelding indien een accreditatiecertificaat wordt gebruikt, of binnen twee maanden na een aanmelding zonder accreditatiecertificaat.
Alleen een dergelijke instantie wordt voor de toepassing van deze verordening als aangemelde instantie beschouwd.
6.
De Commissie en de andere lidstaten worden in kennis gesteld van alle ter zake dienende latere wijzigingen in de aanmelding.
```

### eu-construction-products-regulation-305-2011 p-f75f403bf8766fdac31b6d2a (context by lk-be1c8a47-e4b7-4a2d-9f31-c1b8d7a20000)

```text
Artikel 16
Identificatie van marktdeelnemers
Gedurende de in artikel 11, lid 2, bedoelde termijn delen marktdeelnemers markttoezichtautoriteiten op verzoek het volgende mee:
a)
welke marktdeelnemer hun een product heeft verstrekt;
b)
aan welke marktdeelnemer zij een product hebben verstrekt.
HOOFDSTUK IV
GEHARMONISEERDE TECHNISCHE SPECIFICATIES
```

### eu-construction-products-regulation-305-2011 p-7525164ddf25a8189a7df9b1 (cited by lk-be1c8a47-e4b7-4a2d-9f31-c1b8d7a20000)

```text
Artikel 17
Geharmoniseerde normen
1.
Geharmoniseerde normen worden vastgesteld door de in bijlage I bij Richtlijn 98/34/EG genoemde Europese normalisatie-instellingen, op grond van verzoeken (hierna „mandaten” genoemd) die de Commissie overeenkomstig artikel 6 van die richtlijn afgeeft, na raadpleging van het permanent comité voor de bouw bedoeld in artikel 64 van deze verordening (hierna „permanent comité voor de bouw” genoemd).
2.
Indien belanghebbenden betrokken zijn bij de ontwikkeling van geharmoniseerde normen in overeenstemming met dit artikel, moeten de Europese normalisatie-instellingen ervoor zorgen dat de verschillende categorieën belanghebbenden in alle stadia op een eerlijke en evenwichtige manier vertegenwoordigd zijn.
3.
Geharmoniseerde normen voorzien in de methoden en criteria om de prestaties van bouwproducten met betrekking tot hun essentiële kenmerken te beoordelen.
Indien zulks in het desbetreffende mandaat is bepaald, wordt in een geharmoniseerde norm het beoogd gebruik vermeld van de producten die eronder vallen.
Geharmoniseerde normen voorzien in voorkomend geval in minder belastende methoden dan de tests om de prestaties van bouwproducten met betrekking tot hun essentiële kenmerken te beoordelen, zonder dat daarbij de nauwkeurigheid, betrouwbaarheid en bestendigheid van de testresultaten in het gedrang komen.
4.
De Europese normalisatie-instellingen leggen in geharmoniseerde normen de toepasselijke productiecontrole in de fabriek vast, rekening houdend met de specifieke omstandigheden van het fabricageproces van het betrokken bouwproduct.
De geharmoniseerde norm omvat de technische details die nodig zijn voor de toepassing van het systeem voor de beoordeling en verificatie van de prestatiebestendigheid.
5.
De Commissie beoordeelt de conformiteit van de door de Europese normalisatie-instellingen vastgestelde geharmoniseerde normen met de betrokken mandaten.
De Commissie maakt in het Publicatieblad van de Europese Unie de lijst bekend met de referentienummers van de geharmoniseerde normen die conform de betrokken mandaten zijn.
Voor elke geharmoniseerde norm in de lijst wordt het volgende vermeld:
a)
in voorkomend geval, referentienummers van achterhaalde geharmoniseerde technische specificaties;
b)
```

### eu-construction-products-regulation-305-2011 p-82682cb35a04b6fa866b93c5 (context by lk-be1c8a47-e4b7-4a2d-9f31-c1b8d7a20000)

```text
begindatum van de co-existentieperiode;
c)
einddatum van de co-existentieperiode.
De Commissie maakt alle bijwerkingen van die lijst bekend.
Vanaf de begindatum van de co-existentieperiode kan een geharmoniseerde norm worden gebruikt voor het opstellen van een prestatieverklaring voor een bouwproduct dat onder deze norm valt. Nationale normalisatie-instellingen zijn verplicht de geharmoniseerde normen om te zetten overeenkomstig Richtlijn 98/34/EG.
Onverminderd de artikelen 36 tot en met 38, is vanaf de einddatum van de co-existentieperiode de geharmoniseerde norm de enige wijze voor het opstellen van een prestatieverklaring voor een bouwproduct dat onder deze norm valt.
Na afloop van de co-existentieperiode worden met elkaar strijdige nationale normen ingetrokken en beëindigen de lidstaten de geldigheid van alle met elkaar strijdige nationale bepalingen.
```

### eu-construction-products-regulation-305-2011 p-fcba70975d1bbe4067e5d859 (context by lk-d37b91e4-e4b7-4a2d-9f31-c1b8d7a20002)

```text
Artikel 18
Formeel bezwaar tegen geharmoniseerde normen
1.
Indien een lidstaat of de Commissie van mening is dat een geharmoniseerde norm niet geheel voldoet aan de in het desbetreffende mandaat beschreven eisen, legt de betrokken lidstaat of de Commissie, na raadpleging van het permanent comité voor de bouw, de aangelegenheid met vermelding van argumenten voor aan het bij artikel 5 van Richtlijn 98/34/EG ingestelde comité. Dat comité brengt na overleg met de betrokken Europese normalisatie-instellingen onverwijld advies uit.
2.
Op basis van het advies van het bij artikel 5 van Richtlijn 98/34/EG ingestelde comité beslist de Commissie of zij de referentienummers van de betrokken geharmoniseerde norm in het Publicatieblad van de Europese Unie bekendmaakt, niet bekendmaakt, met beperkingen bekendmaakt, handhaaft, met beperkingen handhaaft of intrekt.
3.
De Commissie brengt de betrokken Europese normalisatie-instelling op de hoogte van haar beslissing en verzoekt zo nodig om herziening van de geharmoniseerde norm in kwestie.
▼M6 —————
▼B
```

### eu-construction-products-regulation-305-2011 p-bb28bd9c6c22d854474604c8 (cited by lk-d37b91e4-e4b7-4a2d-9f31-c1b8d7a20002)

```text
Artikel 27
Prestatieniveaus of -klassen
1.
De Commissie kan gedelegeerde handelingen overeenkomstig artikel 60 aannemen om prestatieklassen vast te stellen met betrekking tot de essentiële kenmerken van bouwproducten.
2.
Indien de Commissie prestatieklassen met betrekking tot de essentiële kenmerken van bouwproducten heeft vastgesteld, gebruiken de Europese normalisatie-instellingen deze klassen in geharmoniseerde normen. De organisatie van TBI’s gebruikt deze klassen waar relevant in de Europese beoordelingsdocumenten.
Indien de prestatieklassen met betrekking tot de essentiële kenmerken van bouwproducten niet door de Commissie worden vastgesteld, kunnen zij door de Europese normalisatie-instellingen op basis van een herzien mandaat in geharmoniseerde normen worden vastgesteld.
3.
Voor zover zulks in de betrokken mandaten is bepaald, stellen de Europese normalisatie-instellingen in geharmoniseerde normen drempelniveaus vast voor de essentiële kenmerken en, indien van toepassing, voor de beoogde gebruiken, waaraan bouwproducten in de lidstaten moeten voldoen.
4.
Indien de Europese normalisatie-instellingen in een geharmoniseerde norm prestatieklassen hebben vastgesteld, gebruikt de organisatie van TBI’s deze klassen in de Europese beoordelingsdocumenten, indien zij op het bouwproduct van toepassing zijn.
Indien dit passend wordt geacht, kan de organisatie van TBI’s met instemming van de Commissie en na raadpleging van het permanent comité voor de bouw, in het Europees beoordelingsdocument prestatieklassen en drempelniveaus vaststellen voor de essentiële kenmerken van het bouwproduct in het kader van het door de fabrikant bepaalde voorziene gebruik.
5.
De Commissie kan gedelegeerde handelingen overeenkomstig artikel 60 aannemen om vast te stellen onder welke voorwaarden een bouwproduct geacht wordt zonder tests of verdere tests aan een bepaald prestatieniveau of een bepaalde prestatieklasse te voldoen.
Indien de Commissie niet zulke voorwaarden vaststelt, kunnen zij op basis van een herzien mandaat in geharmoniseerde normen door de Europese normalisatie-instellingen worden vastgesteld.
6.
Indien de Commissie classificatiesystemen heeft vastgesteld overeenkomstig lid 1, kunnen de lidstaten de prestatieniveaus of -klassen waaraan bouwproducten met betrekking tot hun essentiële kenmerken moeten voldoen, alleen overeenkomstig die classificatiesystemen vaststellen.
7.
De Europese normalisatie-instellingen en de organisatie van TBI’s houden rekening met de regelgevingsbehoeften van de lidstaten wanneer zij drempelniveaus of prestatieklassen vaststellen.
```

### eu-construction-products-regulation-305-2011 p-132c33e1951d9c7e51a577ba (context by lk-d37b91e4-e4b7-4a2d-9f31-c1b8d7a20002)

```text
Artikel 28
Beoordeling en verificatie van de prestatiebestendigheid
1.
De beoordeling en verificatie van de bestendigheid van de prestaties van bouwproducten met betrekking tot hun essentiële kenmerken worden uitgevoerd volgens een van de in bijlage V beschreven systemen.
2.
De Commissie stelt bij gedelegeerde handelingen overeenkomstig artikel 60 en rekening houdend met in het bijzonder de gevolgen voor de gezondheid en de veiligheid van de mens en voor het milieu, vast welk systeem of welke systemen op een bepaald bouwproduct of bepaalde familie van bouwproducten, of op een bepaalde essentieel kenmerk van toepassing zijn, en kan deze herzien. De Commissie houdt daarbij ook rekening met de gedocumenteerde ervaring die de nationale markttoezichtautoriteiten doen toekomen.
De Commissie kiest het of de minst bezwarende systemen die verenigbaar zijn met de naleving van de fundamentele eisen voor bouwwerken.
3.
Het of de zo gekozen systemen worden vermeld in de mandaten voor geharmoniseerde normen en in de geharmoniseerde technische specificaties.
HOOFDSTUK V
TECHNISCHE BEOORDELINGSINSTANTIES
▼M6 —————
▼B
HOOFDSTUK VI
VEREENVOUDIGDE PROCEDURES
```

### eu-construction-products-regulation-305-2011 p-db4ce79ad3f528fb66741cd1 (context by lk-f18e2a76-e4b7-4a2d-9f31-c1b8d7a20005)

```text
Artikel 55
Coördinatie van aangemelde instanties
De Commissie zorgt ervoor dat tussen de uit hoofde van artikel 39 aangemelde instanties passende coördinatie en samenwerking tot stand komt en dat een en ander in de vorm van een groep van aangemelde instanties naar behoren functioneert.
De lidstaten zorgen ervoor dat de door hen aangemelde instanties rechtstreeks of via aangewezen vertegenwoordigers aan de werkzaamheden van die groep deelnemen, of zorgen ervoor dat de vertegenwoordigers van de aangemelde instanties daarvan op de hoogte worden gebracht.
HOOFDSTUK VIII
MARKTTOEZICHT- EN VRIJWARINGSPROCEDURES
▼M6 —————
▼B
HOOFDSTUK IX
SLOTBEPALINGEN
```

### eu-construction-products-regulation-305-2011 p-fb5c7cd097c01a0abdc9390d (cited by lk-f18e2a76-e4b7-4a2d-9f31-c1b8d7a20005)

```text
Artikel 60
Gedelegeerde handelingen
Teneinde de doelstellingen van deze verordening te verwezenlijken, met name het wegnemen en vermijden van beperkingen voor het op de markt aanbieden van bouwproducten, worden de volgende aangelegenheden aan de Commissie gedelegeerd overeenkomstig artikel 61, met inachtneming van de voorwaarden van de artikelen 62 en 63:
a)
de vaststelling, waar passend, van de essentiële kenmerken of drempelniveaus van specifieke families van bouwproducten waarvan de fabrikant, overeenkomstig de artikelen 3 tot en met 6, voor het product wanneer hij het in de handel brengt, een prestatie in niveaus of klassen, of in een beschrijving, voor het beoogde gebruik moet aangeven;
b)
de voorwaarden waaronder de prestatieverklaring elektronisch mag worden verwerkt, zodat zij overeenkomstig artikel 7 op een website ter beschikking wordt gesteld;
c)
het wijzigen van de periode gedurende welke de fabrikant de technische documentatie en de prestatieverklaring overeenkomstig artikel 11 ter beschikking houdt nadat het bouwproduct in de handel is gebracht, zulks op grond van de verwachte levensduur of het aandeel van het bouwproduct in de bouwwerken;
d)
het wijzigen van bijlage II en zo nodig het aannemen van aanvullende procedureregels overeenkomstig artikel 19, lid 3, teneinde de naleving van de beginselen van artikel 20, of de toepassing in de praktijk van de procedureregels van artikel 21 te garanderen;
e)
de aanpassing van bijlage III, van tabel 1 van bijlage IV en van bijlage V, aan de technische vooruitgang;
f)
het vaststellen en aanpassen aan de technische vooruitgang van prestatieklassen overeenkomstig artikel 27, lid 1;
g)
het vaststellen van de voorwaarden waaronder een bouwproduct geacht wordt zonder tests of verdere tests aan een bepaald prestatieniveau of een bepaalde prestatieklasse te voldoen, overeenkomstig artikel 27, lid 5, mits de naleving van de fundamentele eisen voor bouwwerken hierdoor niet in het gedrang komt;
h)
de aanpassing, vaststelling en herziening van de systemen voor de beoordeling en verificatie van de prestatiebestendigheid overeenkomstig artikel 28, met betrekking tot een bepaald product of bepaalde productfamilie of voor een bepaald essentieel kenmerk, en overeenkomstig:
i)
```

