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
  "seconds": 15.9,
  "detail": "run by the remote factory executor at 8e1a041fa8af0e06835e144277859054a5772ab8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.1,
  "detail": "run by the remote factory executor at 8e1a041fa8af0e06835e144277859054a5772ab8"
 }
]
```

## lk-348062cd-d180-41f7-9217-5d5bbbb6ff63

- inputSha256: `30e82a0593283f1a84affdb1d39018bc1f1f5d8c9a6cd9dfcf4a91f6ba3b24bb`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-348062cd-d180-41f7-9217-5d5bbbb6ff63",
 "kind": "exception",
 "title": "GDPR administrative fines (art. 83) do not apply to public authorities and their appointees, except public-law legal persons offering goods or services on a market (Privacy Act art. 221, § 2)",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "privacy-act-2018",
   "sourceSha256": "8d78c188cfab49accb7a800d35ea83b49b6d5ebb485603e92e9f26adc442f322",
   "passageId": "p-5c476ae8a8995b15d860c98e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het artikel 83 van de Verordening is niet van toepassing op de overheid en hun aangestelden of gemachtigden, tenzij het gaat om een publiekrechtelijke rechtspersoon die goederen of diensten aanbiedt op een markt."
  },
  {
   "id": "e2",
   "sourceId": "privacy-act-2018",
   "sourceSha256": "8d78c188cfab49accb7a800d35ea83b49b6d5ebb485603e92e9f26adc442f322",
   "passageId": "p-5c476ae8a8995b15d860c98e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De corrigerende bevoegdheden van de toezichthoudende autoriteit krachtens artikel 58.2 van de Verordening zijn tevens van toepassing op de artikelen 7 tot 10"
  },
  {
   "id": "e3",
   "sourceId": "privacy-act-2018",
   "sourceSha256": "8d78c188cfab49accb7a800d35ea83b49b6d5ebb485603e92e9f26adc442f322",
   "passageId": "p-b5d98621ecd749c2b646b1b0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de Federale Staat, de deelstaten en lokale overheden;"
  },
  {
   "id": "e4",
   "sourceId": "gdpr-2016-679",
   "sourceSha256": "6d6a0dd308f05ed0b4659d759e115d57bb20ae4cc0a4dff58863435921b3976f",
   "passageId": "p-3d3fa949d040e296a095c05e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "kan elke lidstaat regels vaststellen betreffende de vraag of en in hoeverre administratieve geldboeten kunnen worden opgelegd aan in die lidstaat gevestigde overheidsinstanties en overheidsorganen."
  }
 ],
 "actor": {
  "text": "Public authorities (as defined in art. 5) and their appointees or agents.",
  "evidenceIds": [
   "e1",
   "e3"
  ]
 },
 "action": {
  "text": "Are not subject to the administrative fines of art. 83 GDPR, unless they are public-law legal persons offering goods or services on a market.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "The supervisory authority's corrective powers under art. 58.2 GDPR also apply to arts. 7 to 10 of this Act (among others).",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "The exemption rests on art. 83(7) GDPR, which lets each Member State decide whether and to what extent administrative fines may be imposed on public authorities and bodies established there, without prejudice to the corrective powers of art. 58(2).",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-4e1bd6971fdfd5ff6168c979a0d5a72a (p-5c476ae8a8995b15d860c98e). Art. 5 (p-b5d98621ecd749c2b646b1b0) lies outside the batch and is cited as context.",
  "Archived Justel consolidated text of the Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data (privacy-act-2018, LEGISLATION; Justel header: published 5 September 2018, text updated to 2 April 2026). Regulation (EU) 2016/679 (GDPR), to which the Act refers, was not read for this proposition. The extraction replaces some characters with placeholders.",
  "For Flie: a private construction company is not an 'overheid' and remains subject to GDPR fines; a municipal works department using Flie might be, unless it offers services on a market. Not legal advice. Whether a particular Flie feature meets the GDPR and this Act is for the company as controller and its advisor to assess.",
  "9 December 2026 follow-up: art. 83(7) GDPR (gdpr-2016-679) was read and is quoted as the basis of the exemption.",
  "Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### privacy-act-2018 p-264ffe75aaa351d621def37b (context)

```text
Art. 220. � 1. De betrokkene heeft het recht om een orgaan, een organisatie, of een vereniging zonder winstoogmerk de opdracht te geven een klacht namens hem in te dienen en namens hem de administratieve of gerechtelijke beroepen uit te oefenen, hetzij aan de bevoegde toezichthoudende autoriteit, hetzij aan de rechterlijke macht als bepaald in de bijzondere wetten, het Gerechtelijk Wetboek en het Wetboek van strafvordering.
� 2. Bij de geschillen voorzien in paragraaf 1, moet een orgaan, een organisatie of een vereniging zonder winstoogmerk :
1� op geldige wijze zijn opgericht in overeenstemming met de Belgische wetgeving;
2� rechtspersoonlijkheid bezitten;
3� statutaire doelstellingen van openbaar belang hebben;
4� actief zijn op het gebied van de bescherming van de rechten en vrijheden van de betrokkenen in het kader van de bescherming van de persoonsgegevens en dit sedert ten minste drie jaar.
� 3. Het orgaan, de organisatie of vereniging zonder winstoogmerk bewijst door de voorlegging van haar activiteitenverslagen of van enig ander stuk, dat zijn activiteit minstens drie jaar effectief is geweest, dat het overeenstemt met haar maatschappelijk doel en dat deze activiteit betrekking heeft op de bescherming van persoonsgegevens.
TITEL 6. - Sancties
HOOFDSTUK I. - Administratieve sancties
```

### privacy-act-2018 p-5c476ae8a8995b15d860c98e (cited)

```text
Art. 221. � 1. De corrigerende bevoegdheden van de toezichthoudende autoriteit krachtens artikel 58.2 van de Verordening zijn tevens van toepassing op de artikelen 7 tot 10, 20 tot 24, 28 tot 70 van titel 2 en op titel 4 van deze wet.
Onverminderd bijzondere bepalingen, is het eerste lid niet van toepassing op de verwerkingen van door artikel 26, 7�, b), bedoelde bevoegde overheden in de uitoefening van hun rechterlijke taken.
� 2. Het artikel 83 van de Verordening is niet van toepassing op de overheid en hun aangestelden of gemachtigden, tenzij het gaat om een publiekrechtelijke rechtspersoon die goederen of diensten aanbiedt op een markt.
HOOFDSTUK II. - Strafsancties
```

### privacy-act-2018 p-d69a791731925672e87d4297 (context)

```text
Art. 222.De verwerkingsverantwoordelijke of de verwerker, zijn aangestelde of gemachtigde, de bevoegde overheid, zoals bedoeld in titels 1 en 2, wordt gestraft met een [1 straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 120.000 euro bedraagt]1 wanneer :
1� de persoonsgegevens verwerkt worden zonder wettelijke basis in overeenstemming met artikel 6 van de Verordening en de artikelen 29, � 1, en 33, � 1, van deze wet, inbegrepen de voorwaarden voor de toestemming en verdere verwerking;
2� de persoonsgegevens verwerkt worden in overtreding van de voorwaarden opgelegd door artikel 5 van de Verordening en artikel 28 van deze wet, met ernstige nalatigheid of kwaadwillig;
3� de verwerking waartegen ingevolge artikel 21.1 van de Verordening bezwaar is gemaakt, wordt gehandhaafd zonder dwingende wettige redenen;
4� de doorgifte van persoonsgegevens aan een ontvanger in een derde land of een internationale organisatie, gebeurt in overtreding van de waarborgen, voorwaarden of uitzonderingen voorzien in de artikelen 44 tot 49 van de Verordening of de artikelen 66 tot 70 van deze wet met ernstige nalatigheid of kwaadwillig;
5� de door de toezichthoudende autoriteit vastgestelde corrigerende maatregel voor de tijdelijke of definitieve beperking van stromen in overeenstemming met artikel 58.2.f) van de Verordening niet wordt gerespecteerd;
6� de door de toezichthoudende autoriteit vastgestelde corrigerende maatregel in de zin van artikel 58.2.d) van de Verordening niet wordt gerespecteerd;
7� de wettelijke verificatie- en controle-opdrachten van de bevoegde toezichthoudende overheid, haar leden of deskundigen werden belemmerd;
8� weerspannigheid, in de zin van artikel 269 van het Strafwetboek, werd gepleegd ten aanzien van de leden van de toezichthoudende autoriteit;
9� de certificering bedoeld in artikel 42 van de Verordening wordt opge�ist of certificeringszegels voor gegevensbescherming worden openbaar gebruikt, ook al zijn die certificeringen, zegels of merktekens niet afgeleverd door een geaccrediteerde entiteit of worden ze gebruikt nadat de geldigheid van de certificering, de zegel of het merkteken is verlopen;
10� de certificering bedoeld in artikel 42 van de Verordening is verkregen op basis van valse documenten of onjuiste documenten;
11� taken worden uitgevoerd als een certificeringsorgaan, ook al is deze niet geaccrediteerd door de bevoegde nationale accreditatie-instantie;
12� het certificeringsorgaan niet voldoet aan de beginselen en taken waaraan het onderworpen is, zoals bepaald in de artikelen 42 en 43 van de Verordening;
13� de taken van het in artikel 41 van de Verordening bedoelde orgaan worden uitgevoerd zonder accreditatie van de bevoegde toezichthoudende autoriteit;
14� het geaccrediteerde orgaan bedoeld in artikel 41 van de Verordening niet de passende maatregelen heeft genomen in geval van een inbreuk op de gedragscode zoals bedoeld in artikel 41.4 van de Verordening.
----------
(1)<W 2026-03-30/01, art. 194, 009; Inwerkingtreding : 01-09-2026>
```

### privacy-act-2018 p-8b8065743395230c54491edd (context)

```text
Art. 4. � 1. Deze wet is van toepassing op de verwerking van persoonsgegevens in het kader van de activiteiten van een vestiging van een verwerkingsverantwoordelijke of een verwerker op het Belgische grondgebied, ongeacht of de verwerking al dan niet op het Belgische grondgebied plaatsvindt.
� 2. Deze wet is van toepassing op de verwerking van persoonsgegevens van betrokkenen die zich op het Belgische grondgebied bevinden, door een niet in de Europese Unie gevestigde verwerkingsverantwoordelijke of verwerker, wanneer de verwerking verband houdt met :
1� het aanbieden van goederen of diensten aan deze betrokkenen op het Belgische grondgebied, ongeacht of een betaling door de betrokkenen is vereist; of
2� het monitoren van het gedrag van deze personen, voor zover dit gedrag op het Belgische grondgebied plaatsvindt.
� 3. In afwijking van paragraaf 1, wanneer de verwerkingsverantwoordelijke gevestigd is in een lidstaat van de Europese Unie en beroep doet op een verwerker met vestiging op het Belgische grondgebied is het recht van de lidstaat in kwestie van toepassing op de verwerker voor zover de verwerking plaatsvindt op het grondgebied van deze lidstaat.
� 4. Deze wet is van toepassing op de verwerking van persoonsgegevens door een verwerkingsverantwoordelijke die niet op het Belgische grondgebied is gevestigd, maar op een plaats waar krachtens het internationaal publiekrecht het Belgische recht van toepassing is.
```

### privacy-act-2018 p-b5d98621ecd749c2b646b1b0 (cited)

```text
Art. 5. De definities van de Verordening zijn van toepassing.
Voor de toepassing van deze wet wordt verstaan onder "overheid" :
1� de Federale Staat, de deelstaten en lokale overheden;
2� de rechtspersonen van publiek recht die van de Federale Staat, de deelstaten of lokale overheden afhangen;
3� de personen, ongeacht hun vorm en aard, die :
- opgericht zijn met het specifieke doel te voorzien in behoeften van algemeen belang die niet van industri�le of commerci�le aard zijn; en
- rechtspersoonlijkheid hebben; en
- waarvan hetzij de activiteiten in hoofdzaak door de overheden of instellingen vermeld in de bepalingen onder 1� of 2�, worden gefinancierd, hetzij het beheer onderworpen is aan toezicht door deze overheden of instellingen, hetzij de leden van het bestuursorgaan, leidinggevend orgaan of toezichthoudend orgaan voor meer dan de helft door deze overheden of instellingen zijn aangewezen;
4� de verenigingen bestaande uit ��n of meer overheden als bedoeld in de bepalingen onder 1�, 2� of 3�.
TITEL 1. - De bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens
HOOFDSTUK I. - Algemene bepaling
```

### privacy-act-2018 p-08d774e8e8b3e5707d4eff58 (context)

```text
Art. 6. Onverminderd bijzondere bepalingen, geeft deze titel uitvoering aan de Verordening.
HOOFDSTUK II. - Beginselen van verwerking
```

### gdpr-2016-679 p-e3bb239faac144216c22c0ff (context)

```text
i)
de naleving van de in artikel 58, lid 2, genoemde maatregelen, voor zover die eerder ten aanzien van de verwerkingsverantwoordelijke of de verwerker in kwestie met betrekking tot dezelfde aangelegenheid zijn genomen;
j)
het aansluiten bij goedgekeurde gedragscodes overeenkomstig artikel 40 of van goedgekeurde certificeringsmechanismen overeenkomstig artikel 42; en
k)
elke andere op de omstandigheden van de zaak toepasselijke verzwarende of verzachtende factor, zoals gemaakte financiële winsten, of vermeden verliezen, die al dan niet rechtstreeks uit de inbreuk voortvloeien.
3. Indien een verwerkingsverantwoordelijke of een verwerker opzettelijk of uit nalatigheid met betrekking tot dezelfde of daarmee verband houdende verwerkingsactiviteiten een inbreuk pleegt op meerdere bepalingen van deze verordening, is de totale geldboete niet hoger dan die voor de zwaarste inbreuk.
4. Inbreuken op onderstaande bepalingen zijn overeenkomstig lid 2 onderworpen aan administratieve geldboeten tot 10 000 000 EUR of, voor een onderneming, tot 2 % van de totale wereldwijde jaaromzet in het voorgaande boekjaar, indien dit cijfer hoger is:
a)
de verplichtingen van de verwerkingsverantwoordelijke en de verwerker overeenkomstig de artikelen 8, 11, 25 tot en met 39, en 42 en 43;
b)
de verplichtingen van het certificeringsorgaan overeenkomstig de artikelen 42 en 43;
c)
de verplichtingen van het toezichthoudend orgaan overeenkomstig artikel 41, lid 4.
5. Inbreuken op onderstaande bepalingen zijn overeenkomstig lid 2 onderworpen aan administratieve geldboeten tot 20 000 000 EUR of, voor een onderneming, tot 4 % van de totale wereldwijde jaaromzet in het voorgaande boekjaar, indien dit cijfer hoger is:
a)
de basisbeginselen inzake verwerking, met inbegrip van de voorwaarden voor toestemming, overeenkomstig de artikelen 5, 6, 7 en 9;
b)
de rechten van de betrokkenen overeenkomstig de artikelen 12 tot en met 22;
c)
```

### gdpr-2016-679 p-3d3fa949d040e296a095c05e (cited)

```text
de doorgiften van persoonsgegevens aan een ontvanger in een derde land of een internationale organisatie overeenkomstig de artikelen 44 tot en met 49;
d)
alle verplichtingen uit hoofde van krachtens hoofdstuk IX door de lidstaten vastgesteldrecht;
e)
niet-naleving van een bevel of een tijdelijke of definitieve verwerkingsbeperking of een opschorting van gegevensstromen door de toezichthoudende autoriteit overeenkomstig artikel 58, lid 2, of niet-verlening van toegang in strijd met artikel 58, lid 1.
6. Niet-naleving van een bevel van de toezichthoudende autoriteit als bedoeld in artikel 58, lid 2, is overeenkomstig lid 2 van dit artikel onderworpen aan administratieve geldboeten tot 20 000 000 EUR of, voor een onderneming, tot 4 % van de totale wereldwijde jaaromzet in het voorgaande boekjaar, indien dit cijfer hoger is.
7. Onverminderd de bevoegdheden tot het nemen van corrigerende maatregelen van de toezichthoudende autoriteiten overeenkomstig artikel 58, lid 2, kan elke lidstaat regels vaststellen betreffende de vraag of en in hoeverre administratieve geldboeten kunnen worden opgelegd aan in die lidstaat gevestigde overheidsinstanties en overheidsorganen.
8. De uitoefening door de toezichthoudende autoriteit van haar bevoegdheden uit hoofde van dit artikel is onderworpen aan passende procedurele waarborgen overeenkomstig het Unierecht en het lidstatelijke recht, waaronder een doeltreffende voorziening in rechte en eerlijke rechtsbedeling.
9. Wanneer het rechtsstelsel van de lidstaat niet voorziet in administratieve geldboeten, kan dit artikel aldus worden toegepast dat geldboeten worden geïnitieerd door de bevoegde toezichthoudende autoriteit en opgelegd door bevoegde nationale gerechten, waarbij wordt gewaarborgd dat deze rechtsmiddelen doeltreffend zijn en eenzelfde effect hebben als de door toezichthoudende autoriteiten opgelegde administratieve geldboeten. De boeten zijn in elk geval doeltreffend, evenredig en afschrikkend. Die lidstaten delen de Commissie uiterlijk op 25 mei 2018 de wetgevingsbepalingen mee die zij op grond van dit lid vaststellen, alsmede onverwijld alle latere wijzigingen daarvan en alle daarop van invloed zijnde wijzigingswetgeving.
```

### gdpr-2016-679 p-6a8d2ca0498f7dd225075d26 (context)

```text
Artikel 84
Sancties
1. De lidstaten stellen de regels inzake andere sancties vast die van toepassing zijn op inbreuken op deze verordening, in het bijzonder op inbreuken die niet aan administratieve geldboeten onderworpen zijn overeenkomstig artikel 83, en treffen alle nodige maatregelen om ervoor te zorgen dat zij worden toegepast. Die sancties zijn doeltreffend, evenredig en afschrikkend.
2. Elke lidstaat deelt de Commissie uiterlijk op 25 mei 2018 de overeenkomstig lid 1 vastgestelde wetgevingsbepalingen mee, alsook onverwijld alle latere wijzigingen daarvan.
HOOFDSTUK IX
Bepalingen in verband met specifieke situaties op het gebied van gegevensverwerking
```

## lk-51fb1c50-2f4e-43bd-a840-994e2016a668

- inputSha256: `2bbefd2c53f4e432d90a927e38ebb9f374faff17b95a77a762f78eb9313c2f4b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-51fb1c50-2f4e-43bd-a840-994e2016a668",
 "kind": "obligation",
 "title": "DPIA trigger: automated health data from active implantable medical device",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "dpa-dpia-list-2019",
   "sourceSha256": "e66a530513dc138e28dfdb83b53fc295bbf3a1a7900481cead810904b4da9af0",
   "passageId": "p-85e7f21af37880d130053f61",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De verwerkingsverantwoordelijke die een van de voormelde verwerkingen overweegt is vanaf de\ninwerkingtreding van deze beslissing verplicht een GEB uit te voeren alvorens de verwerking aan\nte vatten."
  },
  {
   "id": "e2",
   "sourceId": "dpa-dpia-list-2019",
   "sourceSha256": "e66a530513dc138e28dfdb83b53fc295bbf3a1a7900481cead810904b4da9af0",
   "passageId": "p-2bd2595cbfb4a8d325c24e23",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wanneer gezondheidsgegevens van een betrokkene op geautomatiseerde wijze worden\ningezameld aan de hand van een actieve inplantbare medische voorziening 2 ;"
  }
 ],
 "actor": {
  "text": "Controller considering one of the listed processing operations.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Carry out a data protection impact assessment.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Automated collection of health data using an active implantable medical device.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Before starting processing.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Read archived Belgian DPA Decision 01/2019, points 6 and 8–11, and GDPR article 35; verify current list and factual processing purpose, scale, necessity and role. No automatic application to Flie or executable rule.",
  "Original published text checked; screenshot rendering unavailable. Exact quotations reproduce archived Poppler extraction including line breaks and footnote markers. Empty exceptions does not establish absence of other rules."
 ]
}
```

### dpa-dpia-list-2019 p-e44a31f99e795318033d2914 (context)

```text
Artikel 4(14) van de AVG definieert “biometrische gegevens” als persoonsgegevens die het resultaat zijn van een specifieke
technische verwerking met betrekking tot de fysieke, fysiologische of gedragsgerelateerde kenmerken van een natuurlijke
persoon op grond waarvan eenduidige identificatie van die natuurlijke persoon mogelijk is of wordt bevestigd, zoals
gezichtsafbeeldingen of vingerafdrukgegevens.
2
Het gaat om elke actieve medische voorziening die is ontworpen om geheel of gedeeltelijk te worden ingeplant in het menselijk
lichaam of in een natuurlijke opening en bedoeld is om er te blijven na de interventie.
3
De bijzondere categorieën gegevens omvatten, overeenkomstig artikel 9 van de AVG, in het bijzonder persoonsgegevens over
ras of etnische afkomst, politieke opvattingen, religieuze of levensbeschouwelijke overtuigingen, lidmaatschap van een vakbond,
alsook de verwerking van genetische gegevens, biometrische gegevens met het oog op de unieke identificatie van een
natuurlijke persoon, gegevens over de gezondheid of gegevens met betrekking tot iemands seksueel gedrag of seksuele
gerichtheid.
Beslissing AS 01/2019 - 4/5
huishoudelijke apparaten, connected toys, smart cities, slimme energiemeters, enz.) en deze
verwerking dient om de economische situatie, de gezondheid, de persoonlijke voorkeuren of
interesses, betrouwbaarheid of gedrag, locatie of verplaatsingen van natuurlijke personen te
analyseren of te voorspellen;
7) wanneer er sprake is van een grootschalige en/of systematische verwerking van telefonie-,
internet- of andere communicatiegegevens, metagegevens of locatiegegevens van of
```

### dpa-dpia-list-2019 p-85e7f21af37880d130053f61 (cited)

```text
herleidbaar tot natuurlijke personen (bijvoorbeeld wifi-tracking of verwerking van
locatiegegevens van reizigers in het openbaar vervoer) wanneer de verwerking niet strikt
noodzakelijk is voor een door de betrokkene gevraagde dienst;
8) wanneer er sprake is van grootschalige verwerkingen van persoonsgegevens waarbij op
systematische wijze via geautomatiseerde verwerking gedrag 4 van natuurlijke personen
geobserveerd, verzameld, vastgelegd of beïnvloed wordt, inclusief voor
advertentiedoeleinden.
7. Deze lijst gaat als bijlage bij de Aanbeveling 01/2018 en vervangt de ontwerplijst die voorheen
was bijgevoegd.
8. De verwerkingsverantwoordelijke die een van de voormelde verwerkingen overweegt is vanaf de
inwerkingtreding van deze beslissing verplicht een GEB uit te voeren alvorens de verwerking aan
te vatten.
9. Het Algemeen secretariaat vestigt de aandacht van de verwerkingsverantwoordelijken op het feit
dat het ontbreken van een type verwerkingsactiviteit in de bovenstaande lijst, niet uitsluit dat een
GEB dient te worden uitgevoerd. Het gaat erom rekening te houden met de artikelen 35.1 en 35.3.
10. Het Algemeen secretariaat vestigt er nog de aandacht op dat deze lijsten evolutief zijn en
aangepast kunnen worden wanneer blijkt dat zij hun beoogde doel niet bereiken. Artikel 10 van
het RIO bepaalt immers « Zesmaandelijks wordt de lijst desgevallend geactualiseerd, o.m. in
functie van de evolutie van nieuwe technologieën ».
4
```

### dpa-dpia-list-2019 p-9dec58f51e4ce26b19c9112d (context)

```text
Bijv. kijk-, luister-, surf-, klik-, fysiek-, of aankoopgedrag.
Beslissing AS 01/2019 - 5/5
11. De huidige beslissing zal gepubliceerd worden op de website van de GBA en zal in
werking treden op 1 april 2019.
(get.) An Machtens (get.) Willem Debeuckelaere
Wnd. administrateur Voorzitter
Directeur van het algemeen secretariaat
```

### dpa-dpia-list-2019 p-2bbc310631ed9488a643713d (context)

```text
dienen die opnieuw werd herwerkt, rekening houdend met de verkregen feedback en met artikel
35 en de richtsnoeren van de Groep 29. Zodoende kon zij op 28 februari 2018 haar aanbeveling .
01/2018 goedkeuren waarbij onder meer een ontwerplijst was gevoegd met .
verwerkingsactiviteiten die de verplichte uitvoering van een GEB impliceren. .
3. De Autoriteit heeft dit ontwerp vervolgens geratificeerd teneinde het voor advies voor te leggen
aan het Comité, conform de procedure van artikel 64 van de AVG.
4. Op 25 september 2018 heeft het Comité een advies uitgebracht dat wijzigingen impliceert aan de
ontwerplijst die door de Commissie werd goedgekeurd en vervolgens door de Autoriteit
geratificeerd.
Beslissing AS 01/2019 - 3/5
5. Het Algemeen secretariaat, overeenkomstig artikel 20, §1, 2° van de WOG belast met het opstellen
van de lijst betreffende de GEB, heeft aldus rekening gehouden met de door het Comité in zijn
advies geformuleerde opmerkingen en bedenkingen, alsook met de door de Groep 29 in zijn
richtsnoeren weerhouden criteria en legde een aangepaste ontwerplijst voor aan het Comité.
6. Na validering door dit laatste en raadpleging van het Directiecomité van de Autoriteit, keurt het
Algemeen secretariaat met onderhavige beslissing de volgende lijst goed:
1) wanneer de verwerking gebruik maakt van biometrische gegevens1 met het oog op de unieke
identificatie van betrokkenen die zich in een openbare ruimte bevinden of in privéruimten die
toegankelijk zijn voor het publiek;
2) wanneer persoonsgegevens ingezameld worden bij derden om vervolgens in aanmerking te
```

### dpa-dpia-list-2019 p-2bd2595cbfb4a8d325c24e23 (cited)

```text
worden genomen bij de beslissing om een welbepaalde dienstverleningsovereenkomst met
een natuurlijke persoon te weigeren of stop te zetten;
3) wanneer gezondheidsgegevens van een betrokkene op geautomatiseerde wijze worden
ingezameld aan de hand van een actieve inplantbare medische voorziening 2 ;
4) wanneer er op grote schaal gegevens ingezameld worden bij derden teneinde de
economische situatie, gezondheid, persoonlijke voorkeuren of interesses, betrouwbaarheid
of gedrag, locatie of verplaatsingen van natuurlijke personen te analyseren of voorspellen;
5) wanneer er op systematische wijze bijzondere categorieën van persoonsgegevens in de zin
van artikel 9 van de AVG3 of gegevens van zeer persoonlijke aard (zoals gegevens over
armoede, werkloosheid, betrokkenheid van jeugdzorg of maatschappelijk werk, gegevens
omtrent huishoudelijke en privé-activiteiten, locatiegegevens) systematisch worden
uitgewisseld tussen meerdere verwerkingsverantwoordelijken;
6) wanneer er sprake is van een grootschalige verwerking van gegevens die gegeneerd worden
door middel van toestellen met sensoren die via het internet of via een ander medium
gegevens versturen (‘internet of things’- toepassingen, zoals slimme televisies, slimme
1
```

## lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b

- inputSha256: `9aba73bf5c3b34a2bb9b0bb7b8b0944ddf8e031e42f312ae7b4c767923cd5ca3`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b",
 "kind": "exception",
 "title": "Social Penal Code, articles 100/14 to 100/17: restriction of GDPR data-subject rights during inspection controls",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-35cc91203df1c3730eb7aa5e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "ingeroepen, kan het recht op informatie worden uitgesteld, beperkt of uitgesloten voor wat betreft verwerkingen"
  },
  {
   "id": "e2",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-fb94f78a464022bd32754c20",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zekerheid te waarborgen, kan het recht op inzage van de hem betreffende persoonsgegevens geheel of"
  },
  {
   "id": "e3",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-f09fd321a6eb0d18622cb78b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zekerheid te waarborgen, kan het recht op rectificatie worden uitgesteld, beperkt of uitgesloten voor wat betreft"
  },
  {
   "id": "e4",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-713da5a7a92f16fee0278c0a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zekerheid te waarborgen, kan het recht op beperking van de verwerking worden uitgesteld, beperkt of"
  },
  {
   "id": "e5",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-c5b65155fefc4b90e60de39b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 2. Deze afwijkingen gelden gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een"
  },
  {
   "id": "e6",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-c5b65155fefc4b90e60de39b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Deze afwijkingen gelden voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het"
  },
  {
   "id": "e7",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-c5b65155fefc4b90e60de39b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "dan één jaar vanaf de ontvangst van een verzoek betreffende het meedelen van de te verstrekken informatie"
  },
  {
   "id": "e8",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-c5b65155fefc4b90e60de39b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op gegevens die los staan van het voorwerp van"
  },
  {
   "id": "e9",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-fba491291268853f372377d1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere"
  },
  {
   "id": "e10",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-fba491291268853f372377d1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "van het aantal verzoeken kan die termijn indien nodig met nog eens twee maanden worden verlengd. De"
  },
  {
   "id": "e11",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-fba491291268853f372377d1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over"
  },
  {
   "id": "e12",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-a2ba7eb2253918492b933d0c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek. De functionaris"
  },
  {
   "id": "e13",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-2d7870e25fbe4b2dd60df952",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "vanaf de ontvangst van het verzoek dat is ingediend met toepassing van artikel 15."
  },
  {
   "id": "e14",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-cdd63c81e2a442560113aab4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "16 van de algemene verordening gegevensbescherming niet van toepassing is, mag niet meer bedragen dan één"
  },
  {
   "id": "e15",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-28a869820e5092b1495bd5f1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de algemene verordening gegevensbescherming niet van toepassing is, mag niet meer bedragen dan één jaar"
  },
  {
   "id": "e16",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-11a2dc6dbc9b1fd65e6ddeee",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "in kennis van deze verlenging en van de redenen voor het uitstel."
  },
  {
   "id": "e17",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-699213a143fc8b48af97ad9a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "persoonsgegevens alsook van de redenen voor deze weigering of beperking. Die informatie over de weigering of"
  },
  {
   "id": "e18",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-a2ba7eb2253918492b933d0c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wanneer de verstrekking daarvan één van de doelstellingen genoemd in § 1, tweede lid, zou ondermijnen."
  },
  {
   "id": "e19",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-4353836d43fedffa3eba085d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene"
  },
  {
   "id": "e20",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-4353836d43fedffa3eba085d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in"
  },
  {
   "id": "e21",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-4353836d43fedffa3eba085d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(1)<Ingevoegd bij W 2018-09-05/01, art. 63, 030; Inwerkingtreding : 10-09-2018>"
  },
  {
   "id": "e22",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-c5b65155fefc4b90e60de39b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De duur van de voorbereidende werkzaamheden, bedoeld in § 2, tweede lid, gedurende dewelke de artikelen 13"
  },
  {
   "id": "e23",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-fb94f78a464022bd32754c20",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "gedeeltelijk worden uitgesteld en beperkt voor wat betreft verwerkingen van persoonsgegevens waarvan hetzij"
  }
 ],
 "actor": {
  "text": "The inspection services acting as controller of personal data processed for controls, and data subjects under control or investigation.",
  "evidenceIds": [
   "e1",
   "e5"
  ]
 },
 "action": {
  "text": "The rights to information, rectification and restriction of processing under the GDPR may be postponed, limited or excluded, and the right of access wholly or partly postponed and limited, for processing of which the social inspection services or the other services listed in the articles are controller, to safeguard the general-interest objectives of social security.",
  "evidenceIds": [
   "e1",
   "e2",
   "e23",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "The derogations apply while the data subject is under control or investigation and only insofar as exercising the right would harm the control; they do not cover data unrelated to its subject.",
   "evidenceIds": [
    "e5",
    "e6",
    "e8"
   ]
  },
  {
   "text": "The data protection officer informs the data subject in writing, without delay and in any case within one month of receipt of the request, of any refusal or limitation and of the reasons. That term can be extended by two months where needed, and the information may be omitted where giving it would undermine one of the objectives named in § 1.",
   "evidenceIds": [
    "e9",
    "e10",
    "e11",
    "e17",
    "e18"
   ]
  },
  {
   "text": "The exception is lifted immediately after the control or investigation is closed. Where a file is passed to the judicial authorities, the rights are restored only after their authorisation or after the judicial phase has ended (quoted for article 100/15); where it is passed to the administration or institution that decides on the findings, only after that decision (read, not quoted).",
   "evidenceIds": [
    "e12",
    "e19",
    "e20"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "The one-year limit concerns the preparatory work: its duration, during which the right is not applied, may not exceed one year from receipt of the request (articles 100/14 to 100/17). The limit is stated for the preparatory work, not for the control or investigation as such. The controller informs the data subject of an extension of the reply term and of the reasons.",
   "evidenceIds": [
    "e7",
    "e22",
    "e13",
    "e14",
    "e15",
    "e16"
   ]
  },
  {
   "text": "Article 100/15 was inserted by the Act of 5 September 2018, in force 10 September 2018 (the parallel footnotes of articles 100/14, 100/16 and 100/17 were not quoted).",
   "evidenceIds": [
    "e21"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-d0510305b69673578cec356754f1222b (p-11a2dc6dbc9b1fd65e6ddeee, p-28a869820e5092b1495bd5f1, p-2d7870e25fbe4b2dd60df952, p-35cc91203df1c3730eb7aa5e, p-699213a143fc8b48af97ad9a, p-713da5a7a92f16fee0278c0a, p-a2ba7eb2253918492b933d0c, p-c5b65155fefc4b90e60de39b, p-cdd63c81e2a442560113aab4, p-f09fd321a6eb0d18622cb78b, p-fb94f78a464022bd32754c20, p-fba491291268853f372377d1). Context passages outside the package: p-4353836d43fedffa3eba085d.",
  "Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.",
  "These restrictions apply to the inspection services as controller, not to a company running Flie; they do not allow an employer to refuse a worker's access request. Flie relevance: background for the privacy register only. The exact article boundaries of each passage were not mapped.",
  "Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.",
  "Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### social-penal-code-2010 p-b9c7ba80daa455162db6f616 (context)

```text
§ 2. Alle personen die toegang hebben tot de databank epv, het eDossier-platform of de Ginaa-databank
moeten de nodige maatregelen nemen om het vertrouwelijk karakter te garanderen van de persoonsgegevens
die opgenomen zijn in deze databanken en om te garanderen dat deze gegevens enkel gebruikt zullen worden
met het oog op de in de artikelen 100/6, derde lid, 100/11, tweede lid en 100/12/3, § 2, bedoelde doeleinden.
Iedere inbreuk op de in het eerste lid bedoelde geheimhoudingsplicht wordt bestraft overeenkomstig [2 artikel
352]2 van het Strafwetboek.]1
----------
(1)<W 2023-05-13/17, art. 32, 060; Inwerkingtreding : 22-06-2023>
(2)<W 2026-03-16/16, art. 20, 073; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 5/1. [1 - Bepalingen betreffende de bescherming van natuurlijke personen in verband met de
verwerking van persoonsgegevens in het sociaal strafrecht.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 59, 030; Inwerkingtreding : 10-09-2018>
Pagina 53 van 130 Copyright Belgisch S taatsblad 10-09-2026
Afdeling 1. [1 - Het recht op informatie bij de verzameling van persoonsgegevens en op mededeling van
persoonsgegevens.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 60, 030; Inwerkingtreding : 10-09-2018>
```

### social-penal-code-2010 p-35cc91203df1c3730eb7aa5e (cited)

```text
Art. 100/14.[2 Het recht op informatie bij de verzameling van persoonsgegevens]2
[1 § 1. In afwijking van de artikelen 13 en 14 van verordening (EU) 2016/679 van 27 april 2016 van het
Europees Parlement en de Raad betreffende de bescherming van natuurlijke personen in verband met de
verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van
richtlijn 95/46/EG (algemene verordening gegevensbescherming), om de doelstellingen van algemeen belang van
de sociale zekerheid te waarborgen, en voor zover artikel 14, § 5, d), in het specifieke geval niet kan worden
ingeroepen, kan het recht op informatie worden uitgesteld, beperkt of uitgesloten voor wat betreft verwerkingen
van persoonsgegevens waarvan hetzij de sociale inspectiediensten bedoeld in het Sociaal Strafwetboek en in het
koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal
Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende
bepalingen van het sociaal strafrecht, hetzij [2 de Directie van de administratieve geldboeten of de Directie van
het epv en het eDos-sier van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2, hetzij
de Dienst administratieve geldboeten of de Directie eerlijke concurrentie van het Rijksinstituut voor sociale
verzekeringen der zelfstandigen, hetzij de inspectiedienst voor de controle van de sociale verzekeringsfondsen
voor zelfstandigen, hetzij de Dienst voor administratieve controle of de Dienst voor geneeskundige evaluatie en
controle van het Rijksinstituut voor ziekte- en invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en
Opsporingsdienst de verwerkingsverantwoordelijke zijn.
De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de
opvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de
procedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de
```

### social-penal-code-2010 p-b712e8e9e4a96f5b9cedcbad (context)

```text
bevoegde diensten, tot doel hebben.
Onverminderd de bewaring noodzakelijk voor de verwerking met het oog op archivering in het algemeen
belang, wetenschappelijk of historisch onderzoek of statistische doeleinden bedoeld in artikel 89 van verordening
(EU) 2016/679 van 27 april 2016 van het Europees Parlement en de Raad betreffende de bescherming van
natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van
die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming), worden de
persoonsgegevens die voortkomen uit de in het eerste lid bedoelde afwijking niet langer bewaard dan
noodzakelijk voor de doeleinden waarvoor zij worden verwerkt, met een maximale bewaartermijn die [2 vijf jaar]2
na de definitieve beëindiging van de rechterlijke, administratieve en buitengerechtelijke procedures en beroepen
die voortvloeien uit de beperking van de rechten van de betrokkene bedoeld in het eerste lid niet mag
overschrijden. [2 Deze gegevens kunnen bewaard blijven na anonimisering of minstens pseudonimisering indien
anonimisering niet voldoet voor de beoogde finaliteit van statistische doelstellingen en wetenschappelijk of
historisch onderzoek. De gepseudonimiseerde gegevens kunnen slechts bewaard blijven zolang doeleinden van
wetenschappelijk of historisch onderzoek of statistiek daartoe nopen.]2
```

### social-penal-code-2010 p-833bfbf2ee87a691ff9d4faf (context)

```text
uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek. De functionaris
voor gegevensbescherming van de verwerkingsverantwoordelijke brengt de betrokkene hiervan onverwijld op de
hoogte.
Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene
pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in
voorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de
bevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten van de
betrokkene pas hersteld nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het
onderzoek.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 61, 030; Inwerkingtreding : 10-09-2018>
(2)<W 2023-05-13/17, art. 33, 060; Inwerkingtreding : 22-06-2023>
Afdeling 2. [1 - Het recht op inzage van persoonsgegevens.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 62, 030; Inwerkingtreding : 10-09-2018>
```

### social-penal-code-2010 p-fb94f78a464022bd32754c20 (cited)

```text
Art. 100/15.[2 Het recht op inzage van persoonsgegevens]2
[1 § 1. In afwijking van artikel 15 van verordening (EU) 2016/679 van 27 april 2016 van het Europees Parlement
en de Raad betreffende de bescherming van natuurlijke personen in verband met de verwerking van
persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG
(algemene verordening gegevensbescherming), om de doelstellingen van algemeen belang van de sociale
zekerheid te waarborgen, kan het recht op inzage van de hem betreffende persoonsgegevens geheel of
gedeeltelijk worden uitgesteld en beperkt voor wat betreft verwerkingen van persoonsgegevens waarvan hetzij
de sociale inspectiediensten bedoeld in het Sociaal Strafwetboek en in het koninklijk besluit van 1 juli 2011 tot
uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de
datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht, hetzij [2
de Directie van de administratieve geldboeten of de Directie van het epv en het eDossier van de Federale
Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2, hetzij de Dienst administratieve geldboeten of de
Directie eerlijke concurrentie van het Rijksinstituut voor sociale verzekeringen der zelfstandigen, hetzij de
inspectiedienst voor de controle van de sociale verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor
administratieve controle of de Dienst voor geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte-
en invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en Opsporingsdienst de verwerkingsverantwoordelijke
zijn.
De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de
opvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de
procedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de
```

### social-penal-code-2010 p-f467f07497c2f726acfccbc4 (context)

```text
bevoegde diensten, tot doel hebben.
Onverminderd de bewaring noodzakelijk voor de verwerking met het oog op archivering in het algemeen
belang, wetenschappelijk of historisch onderzoek of statistische doeleinden bedoeld in artikel 89 van verordening
(EU) 2016/679 van 27 april 2016 van het Europees Parlement en de Raad betreffende de bescherming van
natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van
die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming), worden de
persoonsgegevens die voortkomen uit de in het eerste lid bedoelde afwijking niet langer bewaard dan
noodzakelijk voor de doeleinden waarvoor zij worden verwerkt, met een maximale bewaartermijn die [2 vijf jaar]2
na de definitieve beëindiging van de rechterlijke, administratieve en buitengerechtelijke procedures en beroepen
die voortvloeien uit de beperking van de rechten van de betrokkene bedoeld in het eerste lid niet mag
overschrijden. [2 Deze gegevens kunnen bewaard blijven na anonimisering of minstens pseudonimisering indien
anonimisering niet voldoet voor de beoogde finaliteit van statistische doelstellingen en wetenschappelijk of
historisch onderzoek. De gepseudonimiseerde gegevens kunnen slechts bewaard blijven zolang doeleinden van
wetenschappelijk of historisch onderzoek of statistiek daartoe nopen.]2
Pagina 55 van 130 Copyright Belgisch S taatsblad 10-09-2026
```

### social-penal-code-2010 p-4353836d43fedffa3eba085d (context)

```text
hoogte.
Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene
pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in
voorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de
bevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten van de
betrokkene pas hersteld nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het
onderzoek.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 63, 030; Inwerkingtreding : 10-09-2018>
(2)<W 2023-05-13/17, art. 34, 060; Inwerkingtreding : 22-06-2023>
Afdeling 3. [1 - Het recht op rectificatie.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 64, 030; Inwerkingtreding : 10-09-2018>
```

### social-penal-code-2010 p-f09fd321a6eb0d18622cb78b (cited)

```text
Art. 100/16.[2 Het recht op rectificatie]2
[1 § 1. In afwijking van artikel 16 van verordening (EU) 2016/679 van 27 april 2016 van het Europees Parlement
en de Raad betreffende de bescherming van natuurlijke personen in verband met de verwerking van
persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG
(algemene verordening gegevensbescherming), om de doelstellingen van algemeen belang van de sociale
zekerheid te waarborgen, kan het recht op rectificatie worden uitgesteld, beperkt of uitgesloten voor wat betreft
verwerkingen van persoonsgegevens waarvan hetzij de sociale inspectiediensten bedoeld in het Sociaal
Strafwetboek en in het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en
88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010
houdende bepalingen van het sociaal strafrecht, hetzij [2 de Directie van de administratieve geldboeten of de
Pagina 56 van 130 Copyright Belgisch S taatsblad 10-09-2026
Directie van het epv en het eDossier van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal
Overleg]2, hetzij de Dienst administratieve geldboeten of de Directie eerlijke concurrentie van het Rijksinstituut
voor sociale verzekeringen der zelfstandigen, hetzij de inspectiedienst voor de controle van de sociale
verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor administratieve controle of de Dienst voor
geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte- en invaliditeitsverzekeringen, hetzij de
Sociale Inlichtingen- en Opsporingsdienst de verwerkingsverantwoordelijke zijn.
De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de
opvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de
procedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de
```

### social-penal-code-2010 p-ca5c3a6c23dd9864bf223f67 (context)

```text
bevoegde diensten, tot doel hebben.
Onverminderd de bewaring noodzakelijk voor de verwerking met het oog op archivering in het algemeen
belang, wetenschappelijk of historisch onderzoek of statistische doeleinden bedoeld in artikel 89 van verordening
(EU) 2016/679 van 27 april 2016 van het Europees Parlement en de Raad betreffende de bescherming van
natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van
die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming), worden de
persoonsgegevens die voortkomen uit de in het eerste lid bedoelde afwijking niet langer bewaard dan
noodzakelijk voor de doeleinden waarvoor zij worden verwerkt, met een maximale bewaartermijn die [2 vijf jaar]2
na de definitieve beëindiging van de rechterlijke, administratieve en buitengerechtelijke procedures en beroepen
die voortvloeien uit de beperking van de rechten van de betrokkene bedoeld in het eerste lid niet mag
overschrijden. [2 Deze gegevens kunnen bewaard blijven na anonimisering of minstens pseudonimisering indien
anonimisering niet voldoet voor de beoogde finaliteit van statistische doelstellingen en wetenschappelijk of
historisch onderzoek. De gepseudonimiseerde gegevens kunnen slechts bewaard blijven zolang doeleinden van
wetenschappelijk of historisch onderzoek of statistiek daartoe nopen.]2
```

### social-penal-code-2010 p-625f20fd330ce7c43e7d963f (context)

```text
hoogte.
Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene
pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in
voorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Pagina 57 van 130 Copyright Belgisch S taatsblad 10-09-2026
Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de
bevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten van de
betrokkene pas hersteld nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het
onderzoek.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 65, 030; Inwerkingtreding : 10-09-2018>
(2)<W 2023-05-13/17, art. 35, 060; Inwerkingtreding : 22-06-2023>
Afdeling 4. [1 - Het recht op beperking van de verwerking.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 66, 030; Inwerkingtreding : 10-09-2018>
```

### social-penal-code-2010 p-713da5a7a92f16fee0278c0a (cited)

```text
Art. 100/17.[2 Uitstel, beperking of uitsluiting van het recht op beperking van de verwerking]2
[1 § 1. In afwijking van artikel 18 van verordening (EU) 2016/679 van 27 april 2016 van het Europees Parlement
en de Raad betreffende de bescherming van natuurlijke personen in verband met de verwerking van
persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG
(algemene verordening gegevensbescherming), om de doelstellingen van algemeen belang van de sociale
zekerheid te waarborgen, kan het recht op beperking van de verwerking worden uitgesteld, beperkt of
uitgesloten, voor wat betreft verwerkingen van persoonsgegevens waarvan hetzij de sociale inspectiediensten
bedoeld in het Sociaal Strafwetboek en in het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16,
13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van
de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht, hetzij [2 de Directie van de
administratieve geldboeten of de Directie van het epv en het eDossier van de Federale Overheidsdienst
Werkgelegenheid, Arbeid en Sociaal Overleg]2, hetzij de Dienst administratieve geldboeten of de Directie eerlijke
concurrentie van het Rijksinstituut voor sociale verzekeringen der zelfstandigen, hetzij de inspectiedienst voor de
controle van de sociale verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor administratieve controle of
de Dienst voor geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte- en
invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en Opsporingsdienst de verwerkingsverantwoordelijke
zijn.
De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de
opvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de
procedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de
```

### social-penal-code-2010 p-9a97a2a57c6689745849a4f9 (context)

```text
bevoegde diensten, tot doel hebben.
Onverminderd de bewaring noodzakelijk voor de verwerking met het oog op archivering in het algemeen
belang, wetenschappelijk of historisch onderzoek of statistische doeleinden bedoeld in artikel 89 van verordening
(EU) 2016/679 van 27 april 2016 van het Europees Parlement en de Raad betreffende de bescherming van
natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van
die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming), worden de
persoonsgegeven die voortkomen uit de in het eerste lid bedoelde afwijking niet langer bewaard dan noodzakelijk
voor de doeleinden waarvoor zij worden verwerkt, met een maximale bewaartermijn die [2 vijf jaar]2 na de
definitieve beëindiging van de rechterlijke, administratieve en buitengerechtelijke procedures en beroepen die
voortvloeien uit de beperking van de rechten van de betrokkene bedoeld in het eerste lid niet mag overschrijden.
[2 Deze gegevens kunnen bewaard blijven na anonimisering of minstens pseudonimisering indien anonimisering
niet voldoet voor de beoogde finaliteit van statistische doelstellingen en wetenschappelijk of historisch
onderzoek. De gepseudonimiseerde gegevens kunnen slechts bewaard blijven zolang doeleinden van
wetenschappelijk of historisch onderzoek of statistiek daartoe nopen.]2
```

### social-penal-code-2010 p-c5b65155fefc4b90e60de39b (cited)

```text
§ 2. Deze afwijkingen gelden gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een
controle of een onderzoek of de daarmee verband houdende voorbereidende werkzaamheden uitgevoerd door
de voormelde inspectiediensten in het kader van de uitvoering van hun wettelijke opdrachten, alsook gedurende
de periode waarin [2 de Directie van de administratieve geldboeten of de Directie van het epv en het eDos-sier
van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2, de Dienst administratieve
geldboeten of de Directie eerlijke concurrentie van het Rijksinstituut voor sociale verzekeringen der zelfstandigen,
de inspectiedienst voor de controle van de sociale verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor
administratieve controle of de Dienst voor geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte-
en invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en Opsporingsdienst de stukken afkomstig van de
sociale inspectiediensten behandelt om de vervolgingen hieromtrent in te stellen.
Deze afwijkingen gelden voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het
onderzoek of de voorbereidende werkzaamheden of het geheim van het strafonderzoek of de veiligheid van
personen dreigt te schenden.
De duur van de voorbereidende werkzaamheden, bedoeld in § 2, tweede lid, gedurende dewelke de artikelen 13
en 14 van de algemene verordening gegevensbescherming niet van toepassing zijn, mag niet meer bedragen
dan één jaar vanaf de ontvangst van een verzoek betreffende het meedelen van de te verstrekken informatie
met toepassing van deze artikelen 13 en 14.
De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op gegevens die los staan van het voorwerp van
het onderzoek dat of van de controle die de weigering of beperking van informatie rechtvaardigt.
```

### social-penal-code-2010 p-fba491291268853f372377d1 (context)

```text
§ 3. Bij ontvangst van een verzoek betreffende het meedelen van de te verstrekken informatie bedoeld in § 2,
derde lid, bevestigt de functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke de
ontvangst hiervan.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke informeert de betrokkene
schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere
weigering of beperking van informatie, alsook over de redenen voor deze weigering of beperking. Die informatie
over de weigering of beperking kan achterwege worden gelaten wanneer de verstrekking daarvan één van de
Pagina 54 van 130 Copyright Belgisch S taatsblad 10-09-2026
doelstellingen genoemd in § 1, tweede lid, zou ondermijnen. Afhankelijk van de complexiteit van de verzoeken en
van het aantal verzoeken kan die termijn indien nodig met nog eens twee maanden worden verlengd. De
verwerkingsverantwoordelijke stelt de betrokkene binnen één maand na ontvangst van het verzoek in kennis van
deze verlenging en van de redenen van het uitstel.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over
de mogelijkheid om klacht in te dienen bij de Gegevensbeschermingsautoriteit en om een beroep in rechte in te
stellen.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke vermeldt de feitelijke of
juridische redenen waarop zijn beslissing steunt. Deze inlichtingen worden ter beschikking gesteld van de
Gegevensbeschermingsautoriteit.
Wanneer één van de voormelde inspectiediensten gebruik heeft gemaakt van de uitzondering bepaald bij § 1,
eerste lid, en met uitzondering van de situaties bedoeld in het zesde en zevende lid van paragraaf 3, wordt de
```

### social-penal-code-2010 p-2d7870e25fbe4b2dd60df952 (context)

```text
§ 2. Deze afwijkingen gelden gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een
controle of een onderzoek of de daarmee verband houdende voorbereidende werkzaamheden uitgevoerd door
de voormelde inspectiediensten in het kader van de uitvoering van hun wettelijke opdrachten, alsook gedurende
de periode waarin [2 de Directie van de administratieve geldboeten of de Directie van het epv en het eDossier van
de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2, de Dienst administratieve geldboeten
of de Directie eerlijke concurrentie van het Rijksinstituut voor sociale verzekeringen der zelfstandigen, de
inspectiedienst voor de controle van de sociale verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor
administratieve controle of de Dienst voor geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte-
en invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en Opsporingsdienst de stukken afkomstig van de
sociale inspectiediensten behandelt om de vervolgingen hieromtrent in te stellen.
Deze afwijkingen gelden voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het
onderzoek of de voorbereidende werkzaamheden of het geheim van het strafonderzoek of de veiligheid van
personen dreigt te schenden.
De duur van de voorbereidende werkzaamheden, bedoeld in § 2, tweede lid, gedurende dewelke artikel 15 van
de algemene verordening gegevensbescherming niet van toepassing is, mag niet meer bedragen dan één jaar
vanaf de ontvangst van het verzoek dat is ingediend met toepassing van artikel 15.
De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op de gegevens die los staan van het voorwerp
van het onderzoek dat of van de controle die de weigering of beperking van inzage rechtvaardigt.
```

### social-penal-code-2010 p-a2ba7eb2253918492b933d0c (cited)

```text
§ 3. Bij ontvangst van een verzoek tot inzage bevestigt de functionaris voor de gegevensbescherming van de
verwerkingsverantwoordelijke de ontvangst hiervan.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke informeert de betrokkene
schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere
weigering of beperking van zijn recht op inzage van de hem betreffende gegevens alsook van de redenen voor
deze weigering of beperking. Die informatie over de weigering of beperking kan achterwege worden gelaten
wanneer de verstrekking daarvan één van de doelstellingen genoemd in § 1, tweede lid, zou ondermijnen.
Afhankelijk van de complexiteit van de verzoeken en van het aantal verzoeken kan die termijn indien nodig met
nog eens twee maanden worden verlengd. De verwerkingsverantwoordelijke stelt de betrokkene binnen één
maand na ontvangst van het verzoek in kennis van deze verlenging en van de redenen van het uitstel.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over
de mogelijkheid om klacht in te dienen bij de Gegevensbeschermingsautoriteit en om een beroep in rechte in te
stellen.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke vermeldt de feitelijke of
juridische redenen waarop zijn beslissing steunt. Deze inlichtingen worden ter beschikking gesteld van de
Gegevensbeschermingsautoriteit.
Wanneer één van de voormelde inspectiediensten gebruik heeft gemaakt van de uitzondering bepaald bij § 1,
eerste lid, en met uitzondering van de situaties bedoeld in het zesde en zevende lid van paragraaf 3, wordt de
uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek. De functionaris
voor gegevensbescherming van de verwerkingsverantwoordelijke brengt de betrokkene hiervan onverwijld op de
```

### social-penal-code-2010 p-cdd63c81e2a442560113aab4 (cited)

```text
§ 2. Deze afwijking geldt gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle
of een onderzoek of de daarmee verband houdende voorbereidende werkzaamheden uitgevoerd door de
voormelde inspectiediensten in het kader van de uitvoering van hun wettelijke opdrachten alsook gedurende de
periode waarin [2 de Directie van de administratieve geldboeten of de Directie van het epv en het eDossier van de
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2, de Dienst administratieve geldboeten of
de Directie eerlijke concurrentie van het Rijksinstituut voor sociale verzekeringen der zelfstandigen, de
inspectiedienst voor de controle van de sociale verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor
administratieve controle of de Dienst voor geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte-
en invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en Opsporingsdienst de stukken afkomstig van de
sociale inspectiediensten behandelt om de vervolgingen hieromtrent in te stellen.
Deze afwijking geldt voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het onderzoek,
de voorbereidende werkzaamheden of het geheim van het strafonderzoek of de veiligheid van personen dreigt te
schenden.
De duur van de voorbereidende werkzaamheden, bedoeld in paragraaf 2, tweede lid, gedurende dewelke artikel
16 van de algemene verordening gegevensbescherming niet van toepassing is, mag niet meer bedragen dan één
jaar vanaf de ontvangst van het verzoek dat is ingediend met toepassing van dit artikel 16.
De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op de gegevens die losstaan van het doel van het
onderzoek dat of van de controle die de weigering of beperking van rectificatie rechtvaardigt.
```

### social-penal-code-2010 p-11a2dc6dbc9b1fd65e6ddeee (context)

```text
§ 3. Bij ontvangst van een verzoek tot rectificatie bevestigt de functionaris voor de gegevensbescherming van
de verwerkingsverantwoordelijke de ontvangst hiervan.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke informeert de betrokkene
schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere
weigering of beperking van zijn recht op rectificatie alsook van de redenen voor deze weigering of beperking. Die
informatie over de weigering of beperking kan achterwege worden gelaten wanneer de verstrekking daarvan één
van de doelstellingen genoemd in § 1, tweede lid, zou ondermijnen. Afhankelijk van de complexiteit van de
verzoeken en van het aantal verzoeken kan die termijn indien nodig met nog eens twee maanden worden
verlengd. De verwerkingsverantwoordelijke stelt de betrokkene binnen één maand na ontvangst van het verzoek
in kennis van deze verlenging en van de redenen voor het uitstel.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over
de mogelijkheid om klacht in te dienen bij de Gegevensbeschermingsautoriteit en om een beroep in rechte in te
stellen.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke vermeldt de feitelijke of
juridische redenen waarop zijn beslissing steunt. Deze inlichtingen worden ter beschikking gesteld van de
Gegevensbeschermingsautoriteit.
Wanneer één van de voormelde inspectiediensten gebruik heeft gemaakt van de uitzondering bepaald bij § 1,
eerste lid, en met uitzondering van de situaties bedoeld in het zesde en zevende lid van paragraaf 3, wordt de
uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek. De functionaris
voor gegevensbescherming van de verwerkingsverantwoordelijke brengt de betrokkene hiervan onverwijld op de
```

### social-penal-code-2010 p-28a869820e5092b1495bd5f1 (cited)

```text
§ 2. Deze afwijking geldt gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle
of een onderzoek of de daarmee verband houdende voorbereidende werkzaamheden uitgevoerd door de
voormelde inspectiediensten in het kader van de uitvoering van hun wettelijke opdrachten alsook gedurende de
periode waarin [2 de Directie van de administratieve geldboeten of de Directie van het epv en het eDossier van de
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2, de Dienst administratieve geldboeten of
de Directie eerlijke concurrentie van het Rijksinstituut voor sociale verzekeringen der zelfstandigen, de
inspectiedienst voor de controle van de sociale verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor
administratieve controle of de Dienst voor geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte-
en invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en Opsporingsdienst de stukken afkomstig van de
sociale inspectiediensten behandelt om de vervolgingen hieromtrent in te stellen.
Deze afwijking geldt voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het onderzoek of
de voorbereidende werkzaamheden of het geheim van het strafonderzoek of de veiligheid van personen dreigt te
schenden.
De duur van de voorbereidende werkzaamheden, bedoeld in § 2, tweede lid, gedurende dewelke artikel 18 van
de algemene verordening gegevensbescherming niet van toepassing is, mag niet meer bedragen dan één jaar
vanaf de ontvangst van het verzoek dat is ingediend in toepassing van dit artikel 18.
De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op de gegevens die losstaan van het voorwerp
van het onderzoek dat of van de controle die de weigering van de beperking van de verwerking rechtvaardigt.
```

### social-penal-code-2010 p-699213a143fc8b48af97ad9a (context)

```text
§ 3. Bij ontvangst van een verzoek tot beperking van de verwerking bevestigt de functionaris voor de
gegevensbescherming van de verwerkingsverantwoordelijke de ontvangst hiervan.
Pagina 58 van 130 Copyright Belgisch S taatsblad 10-09-2026
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke informeert de betrokkene
schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere
weigering of beperking van zijn recht op beperking van de verwerking van de hem betreffende
persoonsgegevens alsook van de redenen voor deze weigering of beperking. Die informatie over de weigering of
beperking kan achterwege worden gelaten wanneer de verstrekking daarvan één van de doelstellingen genoemd
in § 1, tweede lid, zou ondermijnen. Afhankelijk van de complexiteit van de verzoeken en van het aantal
verzoeken kan die termijn indien nodig met nog eens twee maanden worden verlengd. De
verwerkingsverantwoordelijke stelt de betrokkene binnen één maand na ontvangst van het verzoek in kennis van
deze verlenging en van de redenen voor het uitstel.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over
de mogelijkheid om klacht in te dienen bij de Gegevensbeschermingsautoriteit en om een beroep in rechte in te
stellen.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke vermeldt de feitelijke of
juridische redenen waarop zijn beslissing steunt. Deze inlichtingen worden ter beschikking gesteld van de
Gegevensbeschermingsautoriteit.
Wanneer één van de voormelde inspectiediensten gebruik heeft gemaakt van de uitzondering bepaald bij § 1,
eerste lid, en met uitzondering van de situaties bedoeld in het zesde en zevende lid van paragraaf 3, wordt de
```

### social-penal-code-2010 p-2c9274340d5d4490480358f1 (context)

```text
uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek. De functionaris
voor gegevensbescherming van de verwerkingsverantwoordelijke brengt de betrokkene hiervan onverwijld op de
hoogte.
Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene
pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in
voorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de
bevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten pas hersteld
nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het onderzoek.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 67, 030; Inwerkingtreding : 10-09-2018>
(2)<W 2023-05-13/17, art. 36, 060; Inwerkingtreding : 22-06-2023>
TITEL 6. - Bestraffing van de inbreuken in het algemeen
HOOFDSTUK 1. - Algemeen
```

