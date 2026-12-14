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
  "seconds": 10.9,
  "detail": "run by the remote factory executor at 987ad5b2897aca43aa2312251104ed932557e71b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.4,
  "detail": "run by the remote factory executor at 987ad5b2897aca43aa2312251104ed932557e71b"
 }
]
```

## lk-f1d8a3c7-a71c-4bd3-9e82-c8d2a7f10004

- inputSha256: `62b1944c535d37a19a961532d8f27cda8b67dc0f7447c8f3b5e6a73992c7435b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f1d8a3c7-a71c-4bd3-9e82-c8d2a7f10004",
 "kind": "obligation",
 "title": "F-gas Article 7(5) records retention",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-650d8dfae9dcaf59c01ba7ad",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De ondernemingen houden de in de eerste alinea bedoelde registers bij gedurende ten minste vijf jaar na de productie, het in de handel brengen, de levering of de ontvangst, en stellen die op verzoek ter beschikking van de bevoegde autoriteiten van de betrokken lidstaat of van de Commissie."
  }
 ],
 "actor": {
  "text": "Undertakings covered by Article 7(5)",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Retain the records specified in the first subparagraph for at least five years after production, placing on market, supply or receipt and provide on request to competent Member State authorities or Commission.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Restricted to Article 7(5) undertaking and records scope; not a universal retention trigger for all F-gas logs.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Verify applicable gas category, role, later delegated and implementing acts and any exemptions; Commission powers do not themselves create new operator obligations.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-f-gas-regulation-2024-573 p-b74e06c07974f48e5ea039e4 (context)

```text
a)
de in lid 1 bedoelde exploitanten bewaren gedurende ten minste vijf jaar de in dat lid bedoelde gegevens;
b)
ondernemingen die de in lid 1, punt e), bedoelde activiteiten voor exploitanten uitvoeren, bewaren gedurende ten minste vijf jaar een kopie van de in lid 1 bedoelde gegevens.
De in lid 1 bedoelde gegevens worden op verzoek ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
3.
Voor de toepassing van artikel 11, lid 6, moeten ondernemingen die de in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen leveren, relevante informatie over de kopers van die gefluoreerde broeikasgassen registreren, met inbegrip van de volgende gegevens:
a)
het nummer van het certificaat van elke koper;
b)
de respectieve aangekochte hoeveelheden van die gassen.
De ondernemingen die de gassen leveren houden die gegevens ten minste vijf jaar bij en stellen die gegevens op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
4.
Voor de toepassing van artikel 11, lid 7, houden de ondernemingen die niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur verkopen een register bij van de verkochte apparatuur en van de gecertificeerde ondernemingen die de installatie zullen uitvoeren. De ondernemingen die de in artikel 11, lid 7, bedoelde apparatuur verkopen, houdt die gegevens gedurende ten minste vijf jaar bij en stelt die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat.
5.
Ondernemingen die in deel 1 van bijlage I opgenomen stoffen, die bestemd zijn voor vrijgestelde toepassingen als vermeld in artikel 16, lid 2, produceren, ook als bijproduct, in de handel brengen, leveren of ontvangen, houden regsisters bij die, naargelang het geval, ten minste de volgende informatie bevatten:
a)
de naam van de stof of van het mengsel dat een dergelijke stof bevat;
b)
de in het betreffende kalenderjaar geproduceerde, ingevoerde, uitgevoerde, geregenereerde of vernietigde hoeveelheid ervan;
```

### eu-f-gas-regulation-2024-573 p-650d8dfae9dcaf59c01ba7ad (cited)

```text
c)
de in het betreffende kalenderjaar geleverde en ontvangen hoeveelheid ervan, opgesplitst per individuele leverancier of ontvanger;
d)
de namen en contactgegevens van de leveranciers of ontvangers;
e)
de tijdens het betrokken kalenderjaar verbruikte hoeveelheid ervan, met precisering van het feitelijke gebruik, en
f)
de op 1 januari en 31 december van het betrokken kalenderjaar opgeslagen hoeveelheid.
De ondernemingen houden de in de eerste alinea bedoelde registers bij gedurende ten minste vijf jaar na de productie, het in de handel brengen, de levering of de ontvangst, en stellen die op verzoek ter beschikking van de bevoegde autoriteiten van de betrokken lidstaat of van de Commissie. Die bevoegde autoriteiten en de Commissie waarborgen de vertrouwelijkheid van de in die registers opgenomen informatie.
6.
De Commissie mag door middel van een uitvoeringshandeling de vorm van de in de leden 1, 3, 4 en 5 bedoelde gegevens bepalen en aangeven hoe die moeten worden opgesteld en bijgehouden. De uitvoeringshandeling wordt vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
```

### eu-f-gas-regulation-2024-573 p-dc213f520dbafc20b312bb1a (context)

```text
Artikel 8
Terugwinning en vernietiging
1.
De exploitanten van apparatuur die niet in schuimen opgenomen gefluoreerde broeikasgassen bevat, zorgen ervoor dat die stoffen worden teruggewonnen en, na buitengebruikstelling van de apparatuur, worden gerecycled, geregenereerd of vernietigd.
De terugwinning van die stoffen wordt uitgevoerd door natuurlijke personen die houder zijn van de relevante certificaten zoals bedoeld in artikel 10.
2.
De in lid 1 vastgestelde verplichting is van toepassing op exploitanten van alle volgende stationaire apparatuur:
a)
de koelcircuits van koeling- en klimaatregelingsapparatuur en van warmtepompen;
b)
apparatuur die oplosmiddelen op basis van gefluoreerde broeikasgassen bevat;
c)
brandbeveiligingsapparatuur;
d)
elektrische schakelinrichtingen.
3.
De in lid 1 vastgestelde verplichting is van toepassing op exploitanten van alle volgende mobiele apparatuur:
a)
de koelcircuits van koeleenheden op koelwagens en op koelaanhangwagens;
b)
```

## lk-d1b3f8e6-a37b-4ce2-9d81-b6c21f3a000b

- inputSha256: `31660bf730673128f21cf7be3bea850d60a757e0daa09cb012e8fb63f47b25cc`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d1b3f8e6-a37b-4ce2-9d81-b6c21f3a000b",
 "kind": "definition",
 "title": "HFC quota CO2-equivalent rounding",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-b7b0663cc67e7d822e70d450",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De referentiewaarden en quota voor het in de handel brengen van fluorkoolwaterstoffen zoals bedoeld in de artikelen 16 en 17 worden berekend als de gecumuleerde hoeveelheden van alle fluorkoolwaterstoffen, uitgedrukt in ton CO2-equivalent, afgerond op de meest nabije ton."
  }
 ],
 "actor": {
  "text": "Person calculating reference values and quotas",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Calculate cumulative HFC amounts in tonnes CO2-equivalent, rounded to nearest tonne.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Verify Annex IV category, Article 11 scope and exceptions, Article 13(19) commissioning restrictions separately, and subsequent amendments.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-f-gas-regulation-2024-573 p-49eaf6a2b7f0111a93f8a450 (context)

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

### eu-f-gas-regulation-2024-573 p-b7b0663cc67e7d822e70d450 (cited)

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

### eu-f-gas-regulation-2024-573 p-237e611b9d463dc96980cbf6 (context)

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

## lk-c81b7e29-c7b1-48d3-9a2e-b7c1d9a3000a

- inputSha256: `3e69a95dbaf44c93c0a889396e666d3d9c9d811033a0140c4e97d51439ace162`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-c81b7e29-c7b1-48d3-9a2e-b7c1d9a3000a",
 "kind": "deadline",
 "title": "F-gas extended producer responsibility financing",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-f3487d3d62031ab0afd03a52",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Onverminderd bestaande regelingen voor uitgebreide producentenverantwoordelijkheid zorgen de lidstaten ervoor dat de financieringsverplichtingen voor afgedankte elektrische en elektronische apparatuur zoals bedoeld in de artikelen 12 en 13 van Richtlijn 2012/19/EU uiterlijk op 31 december 2027 de financiering van de terugwinning omvatten, en de recycling, regeneratie of vernietiging, van de in de bijlagen I en II bij deze verordening vermelde gefluoreerde broeikasgassen uit producten en apparatuur die die gassen bevatten, die elektrische en elektronische apparatuur zijn in de zin van Richtlijn 2012/19/EU en die vanaf 11 maart 2024 in de handel zijn gebracht."
  }
 ],
 "actor": {
  "text": "Member State",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Ensure WEEE financing obligations include recovery and recycling, reclamation or destruction of Annex I and II gases from covered electrical and electronic equipment marketed from 11 March 2024 by 31 December 2027.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Duty addressed to Member States; check national implementation.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Check equipment classification, gas annex, role, exemptions, applicable implementing acts and subsequent amendments.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-f-gas-regulation-2024-573 p-68c90cf2a98151712327a058 (context)

```text
De terugwinning van de in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen uit klimaatregelingssystemen in motorvoertuigen die buiten het toepassingsgebied van Richtlijn 2006/40/EG van het Europees Parlement en de Raad vallen, wordt uitsluitend uitgevoerd door natuurlijke personen die ten minste houder zijn van een opleidingsattest overeenkomstig artikel 10, lid 1, tweede alinea, van deze verordening.
11.
In deel 1 van bijlage I opgenomen gefluoreerde broeikasgassen, en producten en apparatuur die dergelijke gassen bevatten, mogen alleen worden vernietigd met behulp van de door de partijen bij het protocol goedgekeurde vernietigingstechnologieën.
Andere gefluoreerde broeikasgassen waarvoor nog geen vernietigingstechnologie is goedgekeurd, mogen alleen worden vernietigd met behulp van een vernietigingstechnologie die in overeenstemming is met het Unierecht en het nationale recht inzake afvalstoffen en op voorwaarde dat is voldaan aan de aanvullende vereisten uit hoofde van dat recht.
12.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen ter aanvulling van deze verordening door een lijst op te stellen van producten en apparatuur waarvoor de terugwinning van de in de bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen dan wel de vernietiging van producten en apparatuur die dergelijke gassen bevatten zonder voorafgaande terugwinning van die gassen, technisch en economisch haalbaar wordt geacht, indien passend met specificatie van de toe te passen technologieën.
13.
De lidstaten bevorderen de terugwinning, recycling, regeneratie en vernietiging van de in de bijlagen I en II vermelde gefluoreerde broeikasgassen.
```

### eu-f-gas-regulation-2024-573 p-f3487d3d62031ab0afd03a52 (cited)

```text
Artikel 9
Regelingen voor uitgebreide producentenverantwoordelijkheid
Onverminderd bestaande regelingen voor uitgebreide producentenverantwoordelijkheid zorgen de lidstaten ervoor dat de financieringsverplichtingen voor afgedankte elektrische en elektronische apparatuur zoals bedoeld in de artikelen 12 en 13 van Richtlijn 2012/19/EU uiterlijk op 31 december 2027 de financiering van de terugwinning omvatten, en de recycling, regeneratie of vernietiging, van de in de bijlagen I en II bij deze verordening vermelde gefluoreerde broeikasgassen uit producten en apparatuur die die gassen bevatten, die elektrische en elektronische apparatuur zijn in de zin van Richtlijn 2012/19/EU en die vanaf 11 maart 2024 in de handel zijn gebracht.
De lidstaten informeren de Commissie over de genomen maatregelen.
```

### eu-f-gas-regulation-2024-573 p-e1bd7d07dba2dcd75fae0e50 (context)

```text
Artikel 10
Certificering en opleiding
1.
▼C2
Natuurlijke personen worden gecertificeerd voor het uitvoeren van de volgende activiteiten waarbij gefluoreerde broeikasgassen in de zin van artikel 4, lid 7, artikel 5, lid 1, en artikel 8, lid 1, die de daarin gespecificeerde gefluoreerde broeikasgassen bestrijken, of waarbij relevante alternatieven voor gefluoreerde broeikasgassen, met inbegrip van natuurlijke koelmiddelen, indien relevant, betrokken zijn:
▼B
a)
installatie, onderhoud of service, reparatie of buitengebruikstelling van de in artikel 5, lid 2, punten a) tot en met f), en in artikel 5, lid 3, punten a) en b), bedoelde apparatuur;
b)
controles op lekken van de apparatuur bedoeld in artikel 5, lid 2, punten a) tot en met e), en in artikel 5, lid 3, punten a) en b);
c)
terugwinning uit de in artikel 8, lid 2, en in Artikel 8, lid 3, punt a), vermelde apparatuur.
▼C2
Natuurlijke personen zijn ten minste houder van een opleidingsattest voor het uitvoeren van de volgende activiteiten waarbij gefluoreerde broeikasgassen in de zin van artikel 4, lid 7, artikel 5, lid 1, en artikel 8, leden 1 en 10, die de daarin gespecificeerde gefluoreerde broeikasgassen bestrijken, of waarbij relevante alternatieven voor gefluoreerde broeikasgassen, met inbegrip van natuurlijke koelmiddelen, indien relevant, betrokken zijn:
▼B
a)
onderhoud of service dan wel reparatie van klimaatregelingsapparatuur in motorvoertuigen die binnen het toepassingsgebied van Richtlijn 2006/40/EG valt, en terugwinning van gefluoreerde broeikasgassen uit dergelijke apparatuur;
b)
terugwinning van gefluoreerde broeikasgassen uit de in artikel 8, lid 3, punten b) en c), en in artikel 8, lid 10, tweede alinea, vermelde apparatuur;
c)
```

