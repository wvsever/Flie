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
  "seconds": 19.0,
  "detail": "run by the remote factory executor at 86d2b3a20c7b1037adfa36c189209fa0634c0625"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.5,
  "detail": "run by the remote factory executor at 86d2b3a20c7b1037adfa36c189209fa0634c0625"
 }
]
```

## lk-be1c8a47-e4b7-4a2d-9f31-c1b8d7a20000

- inputSha256: `db541196ef3d2c6881918ed12cb62f3e7271ce436e6c33c047dd0532fe9e70f3`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-be1c8a47-e4b7-4a2d-9f31-c1b8d7a20000",
 "kind": "definition",
 "title": "Construction product harmonised standard performance methods",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-305-2011",
   "sourceSha256": "631c7d034dc9a7a9682d151818f1a502a451dbde5329e8efbc352a71095a1e97",
   "passageId": "p-7525164ddf25a8189a7df9b1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Geharmoniseerde normen voorzien in de methoden en criteria om de prestaties van bouwproducten met betrekking tot hun essentiële kenmerken te beoordelen."
  },
  {
   "id": "e2",
   "sourceId": "eu-construction-products-regulation-305-2011",
   "sourceSha256": "631c7d034dc9a7a9682d151818f1a502a451dbde5329e8efbc352a71095a1e97",
   "passageId": "p-7525164ddf25a8189a7df9b1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Europese normalisatie-instellingen leggen in geharmoniseerde normen de toepasselijke productiecontrole in de fabriek vast, rekening houdend met de specifieke omstandigheden van het fabricageproces van het betrokken bouwproduct."
  }
 ],
 "actor": {
  "text": "European standardisation organisation",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Harmonised standards provide methods and criteria for assessing performance against essential characteristics and specify applicable factory production control taking account of the product manufacturing process.",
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
  "Verify product-specific transition under Regulation 2024/3110, current harmonised technical specifications and relevant national requirements.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-construction-products-regulation-305-2011 p-f75f403bf8766fdac31b6d2a (context)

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

### eu-construction-products-regulation-305-2011 p-7525164ddf25a8189a7df9b1 (cited)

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

### eu-construction-products-regulation-305-2011 p-82682cb35a04b6fa866b93c5 (context)

```text
begindatum van de co-existentieperiode;
c)
einddatum van de co-existentieperiode.
De Commissie maakt alle bijwerkingen van die lijst bekend.
Vanaf de begindatum van de co-existentieperiode kan een geharmoniseerde norm worden gebruikt voor het opstellen van een prestatieverklaring voor een bouwproduct dat onder deze norm valt. Nationale normalisatie-instellingen zijn verplicht de geharmoniseerde normen om te zetten overeenkomstig Richtlijn 98/34/EG.
Onverminderd de artikelen 36 tot en met 38, is vanaf de einddatum van de co-existentieperiode de geharmoniseerde norm de enige wijze voor het opstellen van een prestatieverklaring voor een bouwproduct dat onder deze norm valt.
Na afloop van de co-existentieperiode worden met elkaar strijdige nationale normen ingetrokken en beëindigen de lidstaten de geldigheid van alle met elkaar strijdige nationale bepalingen.
```

## lk-d37b91e4-e4b7-4a2d-9f31-c1b8d7a20002

- inputSha256: `b18ad95cf9d072445cebd6132ddcd10d7b7d86e3896124e307860df35cad4a3d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d37b91e4-e4b7-4a2d-9f31-c1b8d7a20002",
 "kind": "obligation",
 "title": "Construction product national performance classification limits",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-305-2011",
   "sourceSha256": "631c7d034dc9a7a9682d151818f1a502a451dbde5329e8efbc352a71095a1e97",
   "passageId": "p-bb28bd9c6c22d854474604c8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien de Commissie classificatiesystemen heeft vastgesteld overeenkomstig lid 1, kunnen de lidstaten de prestatieniveaus of -klassen waaraan bouwproducten met betrekking tot hun essentiële kenmerken moeten voldoen, alleen overeenkomstig die classificatiesystemen vaststellen."
  }
 ],
 "actor": {
  "text": "Member State",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Where Commission classification systems have been established, set required performance levels or classes for essential product characteristics only in accordance with those systems.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Verify product-specific transition under Regulation 2024/3110, current harmonised technical specifications and relevant national requirements.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-construction-products-regulation-305-2011 p-fcba70975d1bbe4067e5d859 (context)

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

### eu-construction-products-regulation-305-2011 p-bb28bd9c6c22d854474604c8 (cited)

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

### eu-construction-products-regulation-305-2011 p-132c33e1951d9c7e51a577ba (context)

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

## lk-f18e2a76-e4b7-4a2d-9f31-c1b8d7a20005

- inputSha256: `723f869a6bf5073e67d4be9fb8c2c5e4b863bb561f46be8926e985dc01ca8b26`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f18e2a76-e4b7-4a2d-9f31-c1b8d7a20005",
 "kind": "definition",
 "title": "Construction product retention period delegated adjustment",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-305-2011",
   "sourceSha256": "631c7d034dc9a7a9682d151818f1a502a451dbde5329e8efbc352a71095a1e97",
   "passageId": "p-fb5c7cd097c01a0abdc9390d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het wijzigen van de periode gedurende welke de fabrikant de technische documentatie en de prestatieverklaring overeenkomstig artikel 11 ter beschikking houdt nadat het bouwproduct in de handel is gebracht, zulks op grond van de verwachte levensduur of het aandeel van het bouwproduct in de bouwwerken;"
  }
 ],
 "actor": {
  "text": "European Commission",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 60(c) delegates adjustment of the Article 11 period for making technical documentation and declarations available based on expected product lifetime or contribution to construction works.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "This delegation alone does not change any retention period; identify actual delegated act.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Verify product-specific transition under Regulation 2024/3110, current harmonised technical specifications and relevant national requirements.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-construction-products-regulation-305-2011 p-db4ce79ad3f528fb66741cd1 (context)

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

### eu-construction-products-regulation-305-2011 p-fb5c7cd097c01a0abdc9390d (cited)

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

### eu-construction-products-regulation-305-2011 p-2f6e876cd30e6c1703a4a190 (context)

```text
het belang van het product of die essentiële kenmerken ten opzichte van de fundamentele eisen voor bouwwerken;
ii)
de aard van het product;
iii)
het effect van de veranderlijkheid van de essentiële kenmerken van het bouwproduct tijdens zijn verwachte levensduur; en
iv)
de mate waarin bij de fabricage van het product gebreken kunnen optreden.
```

