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
  "seconds": 19.1,
  "detail": "run by the remote factory executor at 86d2b3a20c7b1037adfa36c189209fa0634c0625"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.6,
  "detail": "run by the remote factory executor at 86d2b3a20c7b1037adfa36c189209fa0634c0625"
 }
]
```

## lk-1b1b8c0b-fce1-43b0-a468-f07f264b2e95

- inputSha256: `b2ffc9d75f5677c432a0ad4368be4375be26c98481850c4873a4d5f961de63c2`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-1b1b8c0b-fce1-43b0-a468-f07f264b2e95",
 "kind": "deadline",
 "title": "Base dangerous-goods decree: vehicle inspection document issuance timing",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-dc47db23-f224-4393-98da-28d731891051"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "dangerous-goods-royal-decree-2009",
   "sourceSha256": "5060502071d74e4c5d29d6c93c941d3610270c8551f9657e5fe97282ad863eab",
   "passageId": "p-95b7f18e20819c5924a6e2f7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 25. Het keuringsdocument, voorgeschreven in paragraaf 9.1.3.1 van het ADR, wordt afgegeven door de erkende instellingen belast met de controle van de in het verkeer gebrachte voertuigen."
  },
  {
   "id": "e2",
   "sourceId": "dangerous-goods-royal-decree-2009",
   "sourceSha256": "5060502071d74e4c5d29d6c93c941d3610270c8551f9657e5fe97282ad863eab",
   "passageId": "p-95b7f18e20819c5924a6e2f7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien voor een voertuig een keuringsdocument kan afgegeven worden of de geldigheidsduur van dit document verlengd kan worden, dient zulks onmiddellijk na de controle van het voertuig te geschieden."
  }
 ],
 "actor": {
  "text": "Recognised vehicle inspection institutions.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Issue or extend the inspection document where eligible.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Immediately following vehicle inspection.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Base archived decree provision only; verify regional competence, territorial versions including Brussels repeal markers, current ADR/RID and successor legislation before applying.",
  "Replacement characters, where present, reflect canonical archive extraction; consult readable original.",
  "Research proposition rejected by Opus; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."
 ]
}
```

### dangerous-goods-royal-decree-2009 p-fe0a396468009bb39de215ff (context)

```text
Art. 24.[1 De in artikel 23, onder 1� en 2� genoemde personen kunnen bij de uitoefening van hun opdracht, inzonderheid een controle op de weg uitvoeren.
De in artikel 23, onder 3� genoemde personen kunnen, bij de uitoefening van hun opdracht, alle rollend of daartoe op de spoorweginfrastructuur bestemd materieel schouwen, zonder het spoorwegverkeer evenwel ernstig te storen.]1
----------
(1)<KB 2013-12-21/53, art. 17, 003; Inwerkingtreding : 01-02-2014>
Art. 24_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK VIII. - Documenten en vergoedingen
HOOFDSTUK VIII. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-95b7f18e20819c5924a6e2f7 (cited)

```text
Art. 25. Het keuringsdocument, voorgeschreven in paragraaf 9.1.3.1 van het ADR, wordt afgegeven door de erkende instellingen belast met de controle van de in het verkeer gebrachte voertuigen.
De keuringsdocumenten voorgeschreven in paragraaf 9.1.3.1 van het ADR stemmen overeen :
1� indien het uitsluitend binnenlands vervoer betreft, met het model dat in paragraaf 9.1.3.5 van het ADR gegeven wordt zonder de roze diagonaal;
2� indien het internationaal vervoer betreft, met het model dat in paragraaf 9.1.3.5 van het ADR gegeven wordt.
Indien voor een voertuig een keuringsdocument kan afgegeven worden of de geldigheidsduur van dit document verlengd kan worden, dient zulks onmiddellijk na de controle van het voertuig te geschieden.
Art. 25_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-7308e6b722532adde64902fc (context)

```text
Art. 26.Het getuigschrift van de typegoedkeuring voorgeschreven in paragraaf 9.1.2.2 van het ADR wordt afgegeven door het [1 Directoraat-generaal Wegvervoer en Verkeersveiligheid]1 van de Federale Overheidsdienst Mobiliteit en Vervoer.
De kosten verbonden aan de keuringen die uitgevoerd worden door ambtenaren van het Directoraat-generaal Mobiliteit en Verkeersveiligheid (Dienst Voertuigen) evenals de retributies die worden ge�nd bij de afgifte van het getuigschrift van typegoedkeuring vallen ten laste van de aanvrager.
De retributies die door het Directoraat-generaal Mobiliteit en Verkeersveiligheid moeten worden ge�nd zijn als volgt vastgesteld :
1� 50 euro voor elk getuigschrift van typegoedkeuring of voor een uitbreiding ervan;
2� 12,5 euro voor een afschrift van een getuigschrift van typegoedkeuring.
----------
(1)<KB 2013-12-21/53, art. 18, 003; Inwerkingtreding : 01-02-2014>
Art. 26_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
Art. 26_VLAAMS_GEWEST.
Het getuigschrift van de typegoedkeuring voorgeschreven in paragraaf 9.1.2.2 van het ADR wordt afgegeven door het [2 Departement, vermeld in artikel 28, � 1, van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse administratie]2.
De kosten verbonden aan de keuringen die uitgevoerd worden door ambtenaren van het Directoraat-generaal Mobiliteit en Verkeersveiligheid (Dienst Voertuigen) evenals de retributies die worden ge�nd bij de afgifte van het getuigschrift van typegoedkeuring vallen ten laste van de aanvrager.
De retributies die door het [2 het voormelde Departement]2 moeten worden ge�nd zijn als volgt vastgesteld :
1� 50 euro voor elk getuigschrift van typegoedkeuring of voor een uitbreiding ervan;
2� 12,5 euro voor een afschrift van een getuigschrift van typegoedkeuring.
----------
(1)<KB 2013-12-21/53, art. 18, 003; Inwerkingtreding : 01-02-2014>
(2)<BVR 2015-12-04/23, art. 45, 005; Inwerkingtreding : 23-01-2016>
HOOFDSTUK IX. - Overgangsbepalingen
```

## lk-30e0bb45-74ae-4ade-b87c-72aee7e4906d

- inputSha256: `ddd067c048dca07126bf048c21192cd4f274360f93e0759cd6d3e11813595462`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-30e0bb45-74ae-4ade-b87c-72aee7e4906d",
 "kind": "obligation",
 "title": "Public-sector high-risk AI deployer registration",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-ai-act-regulation-2024-1689",
   "sourceSha256": "f59650c113891edf41ae7073eae4e689780be4b71f90ac5e75a28656132492a0",
   "passageId": "p-4610159d3ebe1733394d90a7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Alvorens een in bijlage III vermeld AI-systeem met een hoog risico in gebruik te stellen of te gebruiken, met uitzondering van de in punt 2 van bijlage III vermelde AI-systemen met een hoog risico, registreren gebruiksverantwoordelijken die overheidsinstanties, instellingen, organen of instanties van de Unie, of personen die namens hen optreden, zichzelf en selecteren zij het systeem en registreren zij het gebruik ervan in de in artikel 71 bedoelde EU-databank."
  }
 ],
 "actor": {
  "text": "Deployers that are public authorities, EU institutions, bodies or agencies or persons acting on their behalf.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Register themselves, select the system and register its use in the EU database.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Annex III point 2 high-risk systems excluded from this paragraph.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "timing": [
  {
   "text": "Before putting into service or using the system.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived consolidated text; verify articles 2, 6, 113, relevant annexes, authentic amendments and role-specific applicability. No classification of Flie as high-risk is inferred.",
  "Research proposition rejected by Fable; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."
 ]
}
```

### eu-ai-act-regulation-2024-1689 p-7a4221d1523b449dd173904c (context)

```text
Artikel 48
CE-markering
1.
De CE-markering is onderworpen aan de algemene beginselen die zijn neergelegd in artikel 30 van Verordening (EG) nr. 765/2008.
2.
Voor digitaal aangeboden AI-systemen met een hoog risico wordt alleen een digitale CE-markering gebruikt als deze gemakkelijk toegankelijk is via de interface waarmee toegang wordt verkregen tot dat systeem of via een gemakkelijk toegankelijke machineleesbare code of andere elektronische middelen.
3.
De CE-markering wordt zichtbaar, leesbaar en onuitwisbaar op AI-systemen met een hoog risico aangebracht. Wanneer dit gezien de aard van het AI-systeem met een hoog risico niet mogelijk of niet gerechtvaardigd is, wordt de markering naargelang het geval op de verpakking of in de begeleidende documenten aangebracht.
4.
Indien van toepassing, wordt de CE-markering gevolgd door het identificatienummer van de aangemelde instantie die verantwoordelijk is voor de in artikel 43 beschreven conformiteitsbeoordelingsprocedures. Het identificatienummer van de aangemelde instantie wordt aangebracht door die instantie zelf dan wel overeenkomstig haar instructies door de aanbieder of door diens gemachtigde. Het identificatienummer wordt ook vermeld in reclamemateriaal waarin staat dat een AI-systeem met een hoog risico aan de eisen voor de CE-markering voldoet.
5.
Indien AI-systemen met een hoog risico onder andere Uniewetgeving vallen die ook betrekking heeft op het aanbrengen van de CE-markering, vermeldt de CE-markering dat de AI-systemen met een hoog risico tevens aan de voorschriften van die andere wetgeving voldoen.
```

### eu-ai-act-regulation-2024-1689 p-4610159d3ebe1733394d90a7 (cited)

```text
Artikel 49
Registratie
1.
Alvorens een in bijlage III vermeld AI-systeem met een hoog risico, met uitzondering van de in punt 2 van bijlage III vermelde AI-systemen met een hoog risico, in de handel te brengen of in gebruik te stellen, registreert de aanbieder of in voorkomend geval de gemachtigde zichzelf en zijn systeem in de in artikel 71 bedoelde EU-databank.
2.
Alvorens een AI-systeem in de handel te brengen of in gebruik te stellen dat naar oordeel van de aanbieder geen hoog risico inhoudt volgens artikel 6, lid 3, registreert die aanbieder of in voorkomend geval de gemachtigde zichzelf en dat systeem in de in artikel 71 bedoelde EU-databank.
3.
Alvorens een in bijlage III vermeld AI-systeem met een hoog risico in gebruik te stellen of te gebruiken, met uitzondering van de in punt 2 van bijlage III vermelde AI-systemen met een hoog risico, registreren gebruiksverantwoordelijken die overheidsinstanties, instellingen, organen of instanties van de Unie, of personen die namens hen optreden, zichzelf en selecteren zij het systeem en registreren zij het gebruik ervan in de in artikel 71 bedoelde EU-databank.
4.
Voor AI-systemen met een hoog risico als bedoeld in de punten 1, 6 en 7 van bijlage III, op het gebied van rechtshandhaving, migratie, asiel en grenstoezichtsbeheer, vindt de in de leden 1, 2 en 3 van dit artikel bedoelde registratie plaats in een beveiligd niet-openbaar gedeelte van de in artikel 71 bedoelde EU-databank en bevat deze alleen de volgende informatie, voor zover van toepassing, als bedoeld in:
a)
afdeling A, punten 1 tot en met 10, van bijlage VIII, met uitzondering van punten 6, 8 en 9;
b)
afdeling B, punten 1 tot en met 5, en punten 8 en 9 van bijlage VIII;
c)
afdeling C, punten 1, 2 en 3, van bijlage VIII;
d)
de punten 1, 2, 3 en 5 van bijlage IX.
Alleen de Commissie en de in artikel 74, lid 8, bedoelde nationale autoriteiten hebben toegang tot de respectieve in de eerste alinea van dit lid vermelde beperkt toegankelijke gedeelten van de EU-databank.
5.
```

### eu-ai-act-regulation-2024-1689 p-d1598328f41fd4dd23bbbe33 (context)

```text
AI-systemen met een hoog risico als bedoeld in punt 2 van bijlage III worden op nationaal niveau geregistreerd.
HOOFDSTUK IV
TRANSPARANTIEVERPLICHTINGEN VOOR AANBIEDERS EN GEBRUIKSVERANTWOORDELIJKEN VAN BEPAALDE AI-SYSTEMEN
```

## lk-4fbbdb83-e95a-4326-9873-ebf875114dda

- inputSha256: `f4e81d18cfb758de9ca116443955df89ff5d9c9a8437538959fe94e8ac234224`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-4fbbdb83-e95a-4326-9873-ebf875114dda",
 "kind": "obligation",
 "title": "Fundamental rights impact assessment notification to market surveillance",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-ai-act-regulation-2024-1689",
   "sourceSha256": "f59650c113891edf41ae7073eae4e689780be4b71f90ac5e75a28656132492a0",
   "passageId": "p-00337c731c9b9f7c110fa370",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Zodra de in lid 1 van dit artikel bedoelde beoordeling is uitgevoerd, stelt de gebruiksverantwoordelijke de markttoezichtautoriteit in kennis van de resultaten ervan, en dient hij als onderdeel van de kennisgeving het in lid 5 van dit artikel bedoelde ingevulde sjabloon in. In het in artikel 46, lid 1, bedoelde geval kunnen gebruiksverantwoordelijken van de verplichting tot kennisgeving worden vrijgesteld."
  }
 ],
 "actor": {
  "text": "Deployers subject to article 27(1).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Notify market surveillance authority of assessment results and submit completed article 27(5) template.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Article 46(1) case may qualify for exemption from notification.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "timing": [
  {
   "text": "Once assessment is completed.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions before applying.",
  "Research proposition rejected by Fable; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."
 ]
}
```

### eu-ai-act-regulation-2024-1689 p-b50d2def93e06e82b41964b0 (context)

```text
9.
Indien van toepassing, gebruiken gebruiksverantwoordelijken van AI-systemen met een hoog risico de informatie die op grond van artikel 13 van deze verordening wordt verstrekt om hun verplichting na te komen om een gegevensbeschermingseffectbeoordeling uit te voeren op grond van artikel 35 van Verordening (EU) 2016/679 of artikel 27 van Richtlijn (EU) 2016/680.
10.
Onverminderd Richtlijn (EU) 2016/680 verzoekt de gebruiksverantwoordelijke van een AI-systeem met een hoog risico voor biometrische identificatie op afstand achteraf in het kader van een onderzoek waarbij gericht wordt gezocht naar een persoon die wordt verdacht van of veroordeeld is voor het plegen van een strafbaar feit, vooraf of zonder onnodige vertraging en uiterlijk 48 uur na het feit, om toestemming van een gerechtelijke instantie of administratieve instantie, van wie de beslissing bindend is en onderworpen is aan rechterlijke toetsing, voor het gebruik van dat systeem, behalve wanneer het wordt gebruikt voor de initiële identificatie van een potentiële verdachte op basis van objectieve en verifieerbare feiten die rechtstreeks verband houden met het strafbare feit. Elk gebruik wordt beperkt tot hetgeen strikt noodzakelijk is voor het onderzoek naar een specifiek strafbaar feit.
Indien de op grond van de eerste alinea verzochte toestemming wordt geweigerd, wordt het gebruik van het systeem voor biometrische identificatie op afstand achteraf dat verband houdt met de verzochte toestemming met onmiddellijke ingang stopgezet en worden de persoonsgegevens die verband houden met het gebruik van het AI-systeem met een hoog risico waarvoor de toestemming is gevraagd, gewist.
Een dergelijk AI-systeem met een hoog risico voor biometrische identificatie op afstand achteraf mag in geen geval op niet-gerichte wijze worden gebruikt voor rechtshandhavingsdoeleinden, zonder enig verband met een strafbaar feit, een strafrechtelijke procedure, een werkelijke en actuele of werkelijke en te verwachten dreiging van een strafbaar feit, of zoektocht naar een specifieke vermiste persoon. Er moet voor worden gezorgd dat rechtshandhavingsinstanties geen enkel besluit met nadelige rechtsgevolgen voor een persoon mogen nemen op basis van uitsluitend de output van dergelijke systemen voor biometrische identificatie op afstand achteraf.
Deze alinea doet geen afbreuk aan artikel 9 van Verordening (EU) 2016/679 en artikel 10 van Richtlijn (EU) 2016/680 voor de verwerking van biometrische gegevens.
Ongeacht het doel of de gebruiksverantwoordelijke wordt elk gebruik van dergelijke AI-systemen met een hoog risico gedocumenteerd in het desbetreffende politiedossier en op verzoek ter beschikking gesteld van de relevante markttoezichtautoriteit en de nationale gegevensbeschermingsautoriteit, met uitzondering van gevoelige operationele gegevens in verband met rechtshandhaving. Deze alinea doet geen afbreuk aan de bij Richtlijn (EU) 2016/680 aan de toezichthoudende autoriteiten verleende bevoegdheden.
Gebruiksverantwoordelijken dienen bij de relevante markttoezichtautoriteiten en de nationale gegevensbeschermingsautoriteiten jaarverslagen in over hun gebruik van systemen voor biometrische identificatie op afstand achteraf, met uitzondering van gevoelige operationele gegevens in verband met rechtshandhaving. De verslagen kunnen worden samengevoegd, zodat ze informatie bevatten over meerdere soorten van inzetten.
De lidstaten kunnen, in overeenstemming met het Unierecht, beperkendere wetgeving invoeren inzake het gebruik van systemen voor biometrische identificatie op afstand achteraf.
11.
Onverminderd artikel 50 van deze verordening informeren gebruiksverantwoordelijken van in bijlage III bedoelde AI-systemen met een hoog risico die beslissingen met betrekking tot natuurlijke personen nemen of helpen nemen, de natuurlijke personen dat het AI-systeem met een hoog risico op hen wordt toegepast. Op AI-systemen met een hoog risico die voor rechtshandhavingsdoeleinden worden gebruikt, is artikel 13 van Richtlijn (EU) 2016/680 van toepassing.
12.
Gebruiksverantwoordelijken werken samen met de relevante bevoegde autoriteiten bij alle door deze autoriteiten genomen maatregelen met betrekking tot een AI-systeem met een hoog risico met het oog op de uitvoering van deze verordening.
```

### eu-ai-act-regulation-2024-1689 p-00337c731c9b9f7c110fa370 (cited)

```text
Artikel 27
Beoordeling van de gevolgen voor de grondrechten van AI-systemen met een hoog risico
1.
Voordat een AI-systeem met een hoog risico als bedoeld in artikel 6, lid 2, in gebruik wordt gesteld, met uitzondering van AI-systemen met een hoog risico die bedoeld zijn om te worden gebruikt op het in punt 2 van bijlage III vermelde gebied, voeren gebruiksverantwoordelijken die publiekrechtelijke organen zijn of particuliere entiteiten zijn die openbare diensten verlenen, en gebruiksverantwoordelijken van AI-systemen met een hoog risico als bedoeld in bijlage III, punt 5, b) en c), een beoordeling uit van de gevolgen voor de grondrechten die het gebruik van een dergelijk systeem kan opleveren. Daartoe voeren gebruiksverantwoordelijken een beoordeling uit die bestaat uit:
a)
een beschrijving van de processen van de gebruiksverantwoordelijke waarbij het AI-systeem met een hoog risico zal worden gebruikt in overeenstemming met het beoogde doel ervan;
b)
een beschrijving van de periode waarbinnen en de frequentie waarmee elk AI-systeem met een hoog risico zal worden gebruikt;
c)
categorieën van natuurlijke personen en groepen die naar verwachting gevolgen zullen ondervinden van het gebruik van het systeem in een specifieke context;
d)
de specifieke risico’s op schade die waarschijnlijk gevolgen zullen hebben voor de op grond van punt c) van dit lid geïdentificeerde categorieën natuurlijke personen of groepen personen, rekening houdend met de door de aanbieder op grond van artikel 13 verstrekte informatie;
e)
een beschrijving van de uitvoering van maatregelen voor menselijk toezicht, overeenkomstig de gebruiksaanwijzing;
f)
de maatregelen die moeten worden genomen wanneer die risico’s zich voordoen, met inbegrip van de regelingen voor interne governance en klachtenregelingen.
2.
De verplichting als neergelegd in lid 1 is van toepassing op het eerste gebruik van een AI-systeem met een hoog risico. De gebruiksverantwoordelijke kan in soortgelijke gevallen gebruik maken van eerder uitgevoerde effectbeoordelingen op het gebied van de grondrechten of bestaande effectbeoordelingen die door de aanbieder zijn uitgevoerd. Indien de gebruiksverantwoordelijke tijdens het gebruik van het AI-systeem met een hoog risico ziet dat een van de in lid 1 vermelde elementen is gewijzigd of niet langer actueel is, neemt de gebruiksverantwoordelijke de nodige maatregelen om de informatie te actualiseren.
3.
Zodra de in lid 1 van dit artikel bedoelde beoordeling is uitgevoerd, stelt de gebruiksverantwoordelijke de markttoezichtautoriteit in kennis van de resultaten ervan, en dient hij als onderdeel van de kennisgeving het in lid 5 van dit artikel bedoelde ingevulde sjabloon in. In het in artikel 46, lid 1, bedoelde geval kunnen gebruiksverantwoordelijken van de verplichting tot kennisgeving worden vrijgesteld.
```

### eu-ai-act-regulation-2024-1689 p-ae321e69025d5cc91ee3d826 (context)

```text
▼M1
4.
Indien een van de in dit artikel vastgelegde verplichtingen reeds is nagekomen door de gegevensbeschermingseffectbeoordeling die is uitgevoerd op grond van artikel 35 van Verordening (EU) 2016/679 of artikel 27 van Richtlijn (EU) 2016/680, kan de gebruiksverantwoordelijke, bij het uitvoeren van de in lid 1 van dit artikel bedoelde effectbeoordeling op het gebied van de grondrechten, kruisverwijzingen naar de desbetreffende delen van die gegevensbeschermingseffectbeoordeling, dan wel relevante delen daarvan opnemen in de effectbeoordeling op het gebied van de grondrechten.
5.
Het AI-bureau ontwikkelt een model voor een vragenlijst, onder meer via een geautomatiseerd instrument, om gebruiksverantwoordelijken te helpen hun verplichtingen uit hoofde van dit artikel op vereenvoudigde wijze na te komen. Dit model biedt gebruiksverantwoordelijken in voorkomend geval de mogelijkheid om kruisverwijzingen naar de desbetreffende delen van de gegevensbeschermingseffectbeoordeling, dan wel relevante delen daarvan, op te nemen in de effectbeoordeling op het gebied van de grondrechten op grond van lid 4.
▼B
AFDELING 4
Aanmeldende autoriteiten en aangemelde instanties
```

