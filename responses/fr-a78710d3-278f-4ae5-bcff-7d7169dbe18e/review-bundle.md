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
  "seconds": 7.6,
  "detail": "run by the remote factory executor at f7b1b8a638a2d1b8a585b7f83ff0e24306c16cf8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.3,
  "detail": "run by the remote factory executor at f7b1b8a638a2d1b8a585b7f83ff0e24306c16cf8"
 }
]
```

## lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213

- inputSha256: `23b6701a0d84f7fff32f0758afcb9208668b0ad3c77a5fa7acbcc1c11ac7a4a9`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213",
 "kind": "threshold",
 "title": "VLAREM II art. 4.4.7.2.3 (version from 23 February 2017): unless the environmental permit provides otherwise, arts. 4.4.7.2.4 to 4.4.7.2.9 (special dust provisions: maintenance records of dust-emitting and dust-abatement equipment, wetting and screening of open-air stockpiles, dust control during transport, loading and unloading, site traffic, supervision of transshipment, and their start dates) apply to installations with a storage capacity for dusty materials of more than 5,000 m2 of ground area, or an average transshipment of dusty materials over the three previous calendar years, or an expected transshipment in the coming calendar year, of more than 70,000 tonnes a year",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e88c1571299869c1bd31f039",
   "versionId": "",
   "versionStart": "2017-02-23",
   "versionEnd": "",
   "quote": "ART. 4.4.7.2.3. (vanaf 2017-02-23)"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-43a2c3799b69fe5f7930a825",
   "versionId": "",
   "versionStart": "2017-02-23",
   "versionEnd": "",
   "quote": "Artikel 4.4.7.2.4 tot en met 4.4.7.2.9 zijn, tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, van toepassing op inrichtingen die een van de volgende kenmerken vertonen :"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-43a2c3799b69fe5f7930a825",
   "versionId": "",
   "versionStart": "2017-02-23",
   "versionEnd": "",
   "quote": "1° een opslagcapaciteit voor stuivende stoffen van meer dan 5 000 m2 grondoppervlakte;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-43a2c3799b69fe5f7930a825",
   "versionId": "",
   "versionStart": "2017-02-23",
   "versionEnd": "",
   "quote": "2° een over de drie voorgaande kalenderjaren gemiddelde overslaghoeveelheid van stuivende stoffen van meer dan 70.000 ton per jaar;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-43a2c3799b69fe5f7930a825",
   "versionId": "",
   "versionStart": "2017-02-23",
   "versionEnd": "",
   "quote": "3° een in het komende kalenderjaar verwachte overslaghoeveelheid van stuivende stoffen van meer dan 70 000 ton per jaar."
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-2a81824dcea2fa57d8d5fe02",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "ART. 4.4.7.2.4. (vanaf 2019-10-01)"
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-2a81824dcea2fa57d8d5fe02",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "Informatie over onderhoudsbeurten voor de technische installaties, vermeld in artikel 4.4.7.1.1, § 2, wordt bijgehouden en wordt ter inzage gehouden van de toezichthouder."
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-63fd265cf3468851b75d0c71",
   "versionId": "",
   "versionStart": "2013-04-19",
   "versionEnd": "",
   "quote": "§ 2. De technische installaties die stofemissies kunnen veroorzaken, en de installaties voor de reductie van de stofemissies worden tijdig onderhouden en gecontroleerd om stofemissies te minimaliseren."
  },
  {
   "id": "e9",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-c657d9c0d8c740a6168f1367",
   "versionId": "",
   "versionStart": "2013-04-19",
   "versionEnd": "",
   "quote": "§ 1. Bij opslag in de open lucht van stuivende stoffen van stuifcategorie SC2 en SC3 wordt stofverspreiding maximaal beperkt door het bevochtigen van de stuivende stoffen."
  },
  {
   "id": "e10",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e7acb5a9e16abe4c3e30b65e",
   "versionId": "",
   "versionStart": "2013-04-19",
   "versionEnd": "",
   "quote": "Stofverspreiding bij het transport, het laden en het lossen van stuivende stoffen wordt maximaal voorkomen door :"
  },
  {
   "id": "e11",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-3d1a4097dbc1ed1ae059a948",
   "versionId": "",
   "versionStart": "2013-04-19",
   "versionEnd": "",
   "quote": "Stofverspreiding door verkeer op en rond het bedrijfsterrein wordt maximaal voorkomen door :"
  },
  {
   "id": "e12",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-471158214a3941d27f9801b2",
   "versionId": "",
   "versionStart": "2013-04-19",
   "versionEnd": "",
   "quote": "De exploitant zorgt minstens gedurende de periode dat overslagactiviteiten plaatsvinden voor toezicht op de op- en overslagactiviteiten om stofemissies snel waar te nemen en de oorzaak ervan te achterhalen, zodat de gepaste maatregelen getroffen kunnen worden."
  },
  {
   "id": "e13",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-983117cf1693d035635b77ba",
   "versionId": "",
   "versionStart": "2013-04-19",
   "versionEnd": "",
   "quote": "De exploitant moet vanaf 1 juli 2015 voldoen aan de verplichtingen, vermeld in artikel 4.4.7.2.2 tot en met artikel 4.4.7.2.8."
  },
  {
   "id": "e14",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-c657d9c0d8c740a6168f1367",
   "versionId": "",
   "versionStart": "2013-04-19",
   "versionEnd": "",
   "quote": "Punt 2° is niet van toepassing op bouw-, sloop- of wegeniswerken."
  }
 ],
 "actor": {
  "text": "The operator of an installation that stores or transships dusty materials (stuivende stoffen).",
  "evidenceIds": [
   "e2"
  ]
 },
 "action": {
  "text": "Is subject to arts. 4.4.7.2.4 to 4.4.7.2.9 when the installation meets one of the listed characteristics.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "The environmental permit may provide otherwise.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "The articles referred to still concern dust: art. 4.4.7.2.4 (version from 1 October 2019) requires records of maintenance of the equipment of art. 4.4.7.1.1 § 2, that is equipment that can emit dust and dust-abatement equipment; arts. 4.4.7.2.5 to 4.4.7.2.8 require wetting of open-air stockpiles of dust categories SC2 and SC3, measures during transport, loading and unloading, measures against dust from site traffic and supervision during transshipment; art. 4.4.7.2.9 sets their start dates.",
   "evidenceIds": [
    "e6",
    "e7",
    "e8",
    "e9",
    "e10",
    "e11",
    "e12",
    "e13"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Among the extra stockpile measures of art. 4.4.7.2.5 § 1, the wall or green screen (point 2°) does not apply to construction, demolition or road works.",
   "evidenceIds": [
    "e14"
   ]
  }
 ],
 "timing": [
  {
   "text": "Art. 4.4.7.2.9: the obligations of arts. 4.4.7.2.2 to 4.4.7.2.8 apply from 1 July 2015 (from 1 January 2014 for procedures and actions that need no change of infrastructure).",
   "evidenceIds": [
    "e13"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Storage capacity for dusty materials of more than 5,000 m2 of ground area.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "Average transshipment of dusty materials over the three previous calendar years of more than 70,000 tonnes a year, or expected transshipment in the coming calendar year of more than 70,000 tonnes a year.",
   "evidenceIds": [
    "e4",
    "e5"
   ]
  }
 ],
 "limitations": [
  "Research package rq-bf45260833a70bf6d2ea90f31b6c6a84 (flemish-vlarem-ii-1995). Assigned passages p-43a2c3799b69fe5f7930a825, p-e88c1571299869c1bd31f039.",
  "Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.4.7.2.3 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.4.7.2.3 (from 23 February 2017), art. 4.4.7.2.4 (from 1 October 2019) and arts. 4.4.7.1.1 and 4.4.7.2.5 to 4.4.7.2.9 (from 19 April 2013) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.4.7.1.1 or arts. 4.4.7.2.3 to 4.4.7.2.9. Art. 18 of the industrial-emissions decree amends art. 4.4.7.2.10 (dust report for more than 50,000 m2 of storage or more than 700,000 tonnes a year of transshipment: an adapted report after an increase of 50% or more, and a yearly quantitative estimate of diffuse dust kept for five years); its thresholds are far above those of art. 4.4.7.2.3 and it is not part of this proposition. The version from 23 February 2017 of art. 4.4.7.2.3 comes from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 237 (p-b221ffc3ecde4a378c6f1e7f) only replaces 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit', and states that the article was inserted by the decree of 18 January 2013 and amended by the decree of 16 May 2014. Those decrees and the decree behind the version of art. 4.4.7.2.4 from 1 October 2019 are not archived, so the wording of art. 4.4.7.2.3 apart from that replacement and the versions from 19 April 2013 and 1 October 2019 of the other articles still rest on Codex.",
  "Phase 2 (9 December 2026), cross-reference settled: the passage index labels this text 'Art. 4.4.7.2.4'; it is the body of art. 4.4.7.2.3, whose heading is in p-e88c1571299869c1bd31f039. Arts. 4.4.7.2.4 (version from 1 October 2019, p-2a81824dcea2fa57d8d5fe02) and 4.4.7.2.5 to 4.4.7.2.9 (versions from 19 April 2013, p-c657d9c0d8c740a6168f1367, p-e7acb5a9e16abe4c3e30b65e, p-3d1a4097dbc1ed1ae059a948, p-471158214a3941d27f9801b2, p-983117cf1693d035635b77ba) were read with art. 4.4.7.1.1 § 2 (p-63fd265cf3468851b75d0c71). The range 4.4.7.2.4 to 4.4.7.2.9 still points to dust measures: the 2019 version of art. 4.4.7.2.4 is a maintenance-record duty for the dust-emitting and dust-abatement equipment of art. 4.4.7.1.1 § 2, and the other articles are the stockpile, handling, traffic and supervision measures. The archive does not hold the version of art. 4.4.7.2.4 that applied before 1 October 2019, so whether the 2019 replacement changed its subject was not established. Arts. 4.4.7.2.1, 4.4.7.2.2 (closed or covered storage of SC1 materials) and 4.4.7.2.2bis are outside the range and so not limited by these thresholds. Art. 4.4.7.2.10 (version from 3 November 2026, p-05175897a6276987134173b7) adds a dust report above 50,000 m2 or 700,000 tonnes a year; it is not part of this proposition. Annex 4.4.7.1 (dust categories per material) is present in the archive (version from 1 October 2019) but its rows were not proposed here.",
  "For Flie: relevant only to large aggregate or soil depots; Flie could record a yard's area and tonnage as the office enters them but must not decide the threshold is met. Dust from construction, demolition and infrastructure works carried out by a contractor in the open air is governed by chapter 6.12 of VLAREM II (arts. 6.12.1 to 6.12.3, versions from 5 September 2016), not by this section; chapter 6.12 was seen while checking but not proposed here.",
  "Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### flemish-vlarem-ii-1995 p-e814ace53babf3ab080d300e (context)

```text
161 - 180 | 8
181 - 200 | 9
201 - 220 | 10
221 - 240 | 11
241 - 260 | 12
261 - 280 | 13
281 - 300 | 14
301 - 320 | 15
321 - 340 | 16
341 - 365 | 17
4° bij continue metingen wordt voldaan aan de emissiegrenswaarden als uit de evaluatie van alle beschikbare resultaten voor de bedrijfsduur tijdens een kalenderjaar, en rekening houdende met de meetonnauwkeurigheid, volgt dat:
a) geen daggemiddelde boven de emissiegrenswaarde ligt;
b) 97% van de uur- of halfuurgemiddelden niet hoger ligt dan 6/5 van de emissiegrenswaarde;
c) geen enkel uur- of halfuurgemiddelde hoger ligt dan het dubbele van de emissiegrenswaarde;
5° bij de berekening van de gemiddelde emissiewaarden worden de waarden die zijn gemeten in de periodes van opstarten en stilleggen buiten beschouwing gelaten.
Een dag waarvan meer dan drie uurgemiddelden of meer dan zes halfuurgemiddelden ongeldig zijn wegens storing of onderhoud van het geautomatiseerde meetsysteem, wordt ongeldig verklaard.
Als per jaar meer dan tien dagen ongeldig worden verklaard, treft de exploitant passende maatregelen om de betrouwbaarheid van het geautomatiseerde meetsysteem te verbeteren.
```

### flemish-vlarem-ii-1995 p-e88c1571299869c1bd31f039 (cited)

```text
ART. 4.4.7.2.3. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-43a2c3799b69fe5f7930a825 (context)

```text
Artikel 4.4.7.2.4 tot en met 4.4.7.2.9 zijn, tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, van toepassing op inrichtingen die een van de volgende kenmerken vertonen :
1° een opslagcapaciteit voor stuivende stoffen van meer dan 5 000 m2 grondoppervlakte;
2° een over de drie voorgaande kalenderjaren gemiddelde overslaghoeveelheid van stuivende stoffen van meer dan 70.000 ton per jaar;
3° een in het komende kalenderjaar verwachte overslaghoeveelheid van stuivende stoffen van meer dan 70 000 ton per jaar.
```

### flemish-vlarem-ii-1995 p-9394f3dcd2d465bc22b58fdc (context)

```text
ART. 4.5.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-4a670db8708e3fb17d08efb8 (context)

```text
ART. 4.4.7.2.1. (vanaf 2019-10-01)
Stuivende stoffen worden in bijlage 4.4.7.1 in stuifcategorieën ingedeeld op basis van de stuifgevoeligheid van de stof en de mogelijkheid om de verstuiving al dan niet door bevochtiging tegen te gaan. De verschillende stuifcategorieën zijn :
1° SC1 : stuifgevoelig, niet bevochtigbaar;
2° SC2 : stuifgevoelig, wel bevochtigbaar;
3° SC3 : nauwelijks stuifgevoelig;
De minister kan bijlage 4.4.7.1 aanvullen of wijzigen.
Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :
1° een stof ingedeeld is in de tabel van bijlage 4.4.7.1, maar de fysicochemische eigenschappen gedurende haar verblijftijd op het bedrijfsterrein voortdurend van die aard zijn dat ze in een andere stuifcategorie thuishoort. De exploitant houdt de stuifcategorie en de motivatie ervan ter beschikking van de toezichthoudende overheid;
2° de stof niet in de tabel van bijlage 4.4.7.1 is ingedeeld.De exploitant legt de stuifcategorie en de motivatie ervan vast en houdt de informatie ter beschikking van de toezichthouder. Bij ontvangst van goederen moet de stuifcategorie en de motivatie ervan vastgelegd zijn voor die goederen op het terrein worden ontvangen. Als bij de ontvangst van de goederen blijkt dat ze tot een andere stuifcategorie behoren dan wat was verwacht, neemt de exploitant onmiddellijk de nodige maatregelen om de stofemissie tot een minimum te beperken.
```

### flemish-vlarem-ii-1995 p-2a81824dcea2fa57d8d5fe02 (cited)

```text
ART. 4.4.7.2.4. (vanaf 2019-10-01)
Informatie over onderhoudsbeurten voor de technische installaties, vermeld in artikel 4.4.7.1.1, § 2, wordt bijgehouden en wordt ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-881f420ca36d5cf9967370da (context)

```text
ART 4.6.0.5. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-87fd1d1174fb9dab07442b57 (context)

```text
§ 1. De exploitant neemt maatregelen om de stofemissies die afkomstig zijn van de opslag van stuivende stoffen en van installaties waarbij stuivende stoffen worden getransporteerd of behandeld, zo laag mogelijk te houden.
De maatregelen houden rekening met het type en de eigenschappen van de stuivende stoffen of zijn componenten, de (ont)ladingsinstallatie en -methode, de massastroom, de meteorologische omstandigheden, storingen aan installaties en de locatie van de (ont)laadplaats. Ook veiligheidsaspecten worden in rekening gebracht.
```

### flemish-vlarem-ii-1995 p-63fd265cf3468851b75d0c71 (cited)

```text
§ 2. De technische installaties die stofemissies kunnen veroorzaken, en de installaties voor de reductie van de stofemissies worden tijdig onderhouden en gecontroleerd om stofemissies te minimaliseren. Stoffilters worden tijdig vervangen om de goede werking te verzekeren.
```

### flemish-vlarem-ii-1995 p-ec79adfa2d6eab029f540493 (context)

```text
§ 3. Vanaf 1 januari 2014 moet de exploitant procedures en instructies voor de beheersing van de niet-geleide stofemissies ter beschikking hebben voor het eigen personeel en voor het personeel van derden die op de inrichting activiteiten uitvoeren met een potentiële impact op de stofemissies.
```

### flemish-vlarem-ii-1995 p-11194d7727ae9ec89719b683 (context)

```text
ART. 4.4.7.2.5. (vanaf 2013-04-19)
```

### flemish-vlarem-ii-1995 p-c657d9c0d8c740a6168f1367 (cited)

```text
§ 1. Bij opslag in de open lucht van stuivende stoffen van stuifcategorie SC2 en SC3 wordt stofverspreiding maximaal beperkt door het bevochtigen van de stuivende stoffen. Voor zover de karakteristieken van het terrein en de vaste installaties dat toelaten, worden bijkomend de volgende maatregelen genomen :
1° het opslagterrein voorzien van windreductieschermen;
2° een ommuring of een groenscherm;
3° de opgeslagen hoeveelheid in zo weinig mogelijk hopen verzamelen;
4° de hellingsgraad van de hopen zo kiezen dat de toplaag niet afglijdt.
Punt 2° is niet van toepassing op bouw-, sloop- of wegeniswerken.
```

### flemish-vlarem-ii-1995 p-0fd57c8f1d03f7b510aec6c5 (context)

```text
§ 2. Als droog of winderig weer wordt voorspeld, worden de hopen extra besproeid met water of schuim.
Het besproeien kan worden vervangen door het bespuiten met een vastleggend middel als de goede werking van het middel is gegarandeerd. Kammen en beschadigingen van het vastleggende middel in de opslaghoop worden gecontroleerd en hersteld. De bespuiting wordt herhaald als dat uit het oogpunt van het voorkomen van stofverspreiding noodzakelijk blijkt.
```

### flemish-vlarem-ii-1995 p-2f72f30e48cc6f1d362c4c1a (context)

```text
ART. 4.4.7.2.6. (vanaf 2013-04-19)
```

### flemish-vlarem-ii-1995 p-e7acb5a9e16abe4c3e30b65e (cited)

```text
§ 1. Stofverspreiding bij het transport, het laden en het lossen van stuivende stoffen wordt maximaal voorkomen door :
1° bevochtigbare stoffen van stuifcategorie SC2 afdoende te bevochtigen;
2° aan de operatoren procedures voor het gebruik van de transport- en overslagmiddelen ter beschikking te stellen die minstens de relevante elementen bevatten die worden vermeld in bijlage 4.4.7.2.
Bijlage 4.4.7.2 kan door de minister aangevuld of gewijzigd worden.
```

### flemish-vlarem-ii-1995 p-d9f99dc4b6340ad835caba28 (context)

```text
§ 2. Stofverspreiding bij het transport, het laden en het lossen van stuivende stoffen via grijpers wordt maximaal voorkomen door :
1° het gebruik van een grijper waarbij de grijperschalen goed aansluiten;
2° het gebruik van een bovenaan semigesloten of gesloten grijper voor stoffen uit stuifcategorie SC1 en SC2, voor zover de behandelde stof dat toelaat.
```

### flemish-vlarem-ii-1995 p-f92ac8ad73022ed2b3e6abe4 (context)

```text
§ 7. Stofverspreiding bij het laden en het lossen van vrachtwagens en treinwagons met stuivende stoffen wordt maximaal voorkomen door :
1° voor vrachtwagens die het bedrijfsterrein verlaten, een open laadbak, gevuld met stoffen van stuifcategorie SC1, af te dekken met een dekzeil. Dat geldt ook bij stoffen van stuifcategorie SC2 als het vochtgehalte ervan onvoldoende is om stofverspreiding te vermijden;
2° de valputten waarin stuivende stoffen worden gestort, te voorzien van keerschotten.
Als het laden van de laadbak of het transport dat het bedrijfsterrein verlaat, wordt uitgevoerd door derden, zullen aan het personeel van die derden instructies ter beschikking gesteld worden conform punt 1°.
```

### flemish-vlarem-ii-1995 p-3d1a4097dbc1ed1ae059a948 (cited)

```text
ART. 4.4.7.2.7. (vanaf 2013-04-19)
Stofverspreiding door verkeer op en rond het bedrijfsterrein wordt maximaal voorkomen door :
1° de wegen op het terrein regelmatig schoon te maken;
2° de voertuigsnelheid op het terrein te beperken;
3° de wegen van het terrein te besproeien als er kans op stofverspreiding is;
4° de plaatsen waar de op- en overslag plaatsvindt,regelmatig te reinigen;
5° maatregelen te nemen om stofverspreiding op de openbare weg maximaal te voorkomen.
```

### flemish-vlarem-ii-1995 p-471158214a3941d27f9801b2 (context)

```text
ART. 4.4.7.2.8. (vanaf 2013-04-19)
De exploitant zorgt minstens gedurende de periode dat overslagactiviteiten plaatsvinden voor toezicht op de op- en overslagactiviteiten om stofemissies snel waar te nemen en de oorzaak ervan te achterhalen, zodat de gepaste maatregelen getroffen kunnen worden.
```

### flemish-vlarem-ii-1995 p-983117cf1693d035635b77ba (context)

```text
ART. 4.4.7.2.9. (vanaf 2013-04-19)
De exploitant moet vanaf 1 juli 2015 voldoen aan de verplichtingen, vermeld in artikel 4.4.7.2.2 tot en met artikel 4.4.7.2.8.
In afwijking van het eerste lid moet de exploitant vanaf 1 januari 2014 voldoen aan de verplichtingen, vermeld in artikel 4.4.7.2.2 tot en met artikel 4.4.7.2.8, voor procedures en handelingen die niet leiden tot noodzakelijke wijzigingen van de infrastructuur.
```

### flemish-vlarem-ii-1995 p-0b5dfa668f1ce85dbc741742 (context)

```text
ART. 5.6.1.1. (vanaf 2013-04-19)
...
```

## lk-9f2bf62c-de9b-4ac3-9cab-ac167b283eb8

- inputSha256: `ec475da61284a8ec93cd6633b5a74d593e0eb5cde21721f3efd36f495214ab3b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-9f2bf62c-de9b-4ac3-9cab-ac167b283eb8",
 "kind": "obligation",
 "title": "VLAREM II arts. 4.1.3.2 and 4.1.3.3, nuisance: the operator of a classified installation takes, as a normally careful person, all necessary measures not to cause nuisance to the neighbourhood by odour, smoke, dust, noise, vibration, non-ionising radiation, light and the like, and when nuisance occurs takes the necessary measures immediately to remedy it",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-f4aec2381511715f1ff53368",
   "versionId": "",
   "versionStart": "2013-09-20",
   "versionEnd": "",
   "quote": "treft de exploitant als normaal zorgvuldig persoon alle nodige maatregelen om de buurt niet te hinderen door geur, rook, stof, geluid, trillingen, niet-ioniserende stralingen, licht en dergelijke meer."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-7e631734c5de845c07153c18",
   "versionId": "",
   "versionStart": "2013-09-20",
   "versionEnd": "",
   "quote": "Bij hinder moet de exploitant onmiddellijk de nodige maatregelen treffen om die toestand te verhelpen."
  }
 ],
 "actor": {
  "text": "The operator of a classified installation or activity in Flanders.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Prevents nuisance to the neighbourhood and, when nuisance occurs, immediately takes the measures needed to remedy it.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Immediately once nuisance occurs.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-080cf3e16f608c5f4bbdd97dd35b701f (flemish-vlarem-ii-1995). Assigned passages p-7e631734c5de845c07153c18; context passages p-f4aec2381511715f1ff53368.",
  "Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. The Codex consolidation on 9 December 2026 shows the cited versions (arts. 4.1.3.2 and 4.1.3.3, both from 20 September 2013) as current, with no later or announced version. A Codex consolidation is not the Belgian Official Gazette: the amending decrees published there were not read.",
  "Part 4 of VLAREM II sets general environmental conditions for classified installations or activities (ingedeelde inrichtingen) and applies to the whole environmental-technical unit (art. 4.1.0.1, not cited). The duty is the operator's (exploitant) under the environmental permit or notification; whether a company depot, workshop, fuel storage or a temporary site installation (for example dewatering) is a classified installation, and who its operator is, was not checked.",
  "Art. 4.1.3.2 (context passage p-f4aec2381511715f1ff53368, same version) applies without prejudice to art. 4.1.2.1 (best available techniques, not read). Art. 4.1.3.4 (assigned passage p-854f1cd9bdea3018ad6722f7) is shown as '...' (no text) in this version. Specific noise standards are in chapter 4.5 (now archived; art. 4.5.1.1 § 1, version from 26 November 2022, makes the operator limit noise at the source and its transfer using best available techniques; arts. 4.5.3.1 and 4.5.4.1 are proposed in lk-1e9b9015 and lk-6e554dd8) and in sectoral chapters.",
  "For Flie: a nuisance complaint about a depot or site installation could be recorded as an incident with the measures taken and their time; Flie must not judge whether a nuisance exists.",
  "Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### flemish-vlarem-ii-1995 p-fd25ec58702a07f81cbcd5ef (context)

```text
ART. 2.15.0.1. (vanaf 2013-09-20)
Overeenkomstig Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) wordt de Europese Commissie door de bevoegde overheidsorganen, ieder voor wat hun bevoegdheid betreft, via de geëigende kanalen op de hoogte gebracht over de gevraagde informatie conform artikel 72 van deze richtlijn, met behoud van de toepassing van hoofdstuk 2.11.
```

### flemish-vlarem-ii-1995 p-f4aec2381511715f1ff53368 (cited)

```text
ART. 4.1.3.2. (vanaf 2013-09-20)
Met behoud van de toepassing van artikel 4.1.2.1. treft de exploitant als normaal zorgvuldig persoon alle nodige maatregelen om de buurt niet te hinderen door geur, rook, stof, geluid, trillingen, niet-ioniserende stralingen, licht en dergelijke meer.
```

### flemish-vlarem-ii-1995 p-7e631734c5de845c07153c18 (context)

```text
ART. 4.1.3.3. (vanaf 2013-09-20)
Bij hinder moet de exploitant onmiddellijk de nodige maatregelen treffen om die toestand te verhelpen.
```

### flemish-vlarem-ii-1995 p-854f1cd9bdea3018ad6722f7 (context)

```text
ART. 4.1.3.4. (vanaf 2013-09-20)
...
```

## lk-a3edc23f-a238-48a3-b443-c1401d6b50d0

- inputSha256: `6530bf9c57e33faa510009e7e2e6623956fafff73f1fde55aa396db1f2f853d5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a3edc23f-a238-48a3-b443-c1401d6b50d0",
 "kind": "prohibition",
 "title": "VLAREM II art. 5.30.4.2: concrete plants and concrete-product installations of the first class (rubrics 30.2.1° c) and 30.3 c), above 200 kW) may not discharge wastewater from the production process, unless the environmental permit expressly allows it for a temporary installation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-12548694554a6a0203773dc2",
   "versionId": "",
   "versionStart": "2012-03-31",
   "versionEnd": "",
   "quote": "Deze afdeling is van toepassing op de inrichtingen, vermeld in rubrieken 30.2.1°, c), en 30.3, c), van de indelingslijst."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-fd7efc008c92269b43c83f4e",
   "versionId": "",
   "versionStart": "2017-02-23",
   "versionEnd": "",
   "quote": "Het is verboden om afvalwater, afkomstig van het productieproces, te lozen, tenzij dit voor tijdelijke inrichtingen uitdrukkelijk wordt vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-02f5f820a381c674a945dcb5",
   "versionId": "",
   "versionStart": "2026-11-03",
   "versionEnd": "",
   "quote": "30.3. | mortel en betonmortelcentrales met een geïnstalleerde totale drijfkracht van:\na) | 5 kW tot en met 10 kW | 3\nb) | meer dan 10 kW tot en met 200 kW | 2 | T | N\nc) | meer dan 200 kW | 1 | T | N"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-7fee16b7c346aa40fb9700a1",
   "versionId": "",
   "versionStart": "2026-11-03",
   "versionEnd": "",
   "quote": "1° | voorwerpen uit klei, gips, as enzovoort of keramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van de materialen, vermeld in rubriek 20.3.5, 30.2, 2°, en 30.9, met een geïnstalleerde totale drijfkracht van:"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-12548694554a6a0203773dc2",
   "versionId": "",
   "versionStart": "2012-03-31",
   "versionEnd": "",
   "quote": "Voor inrichtingen die voor 1 januari 2012 vergund zijn, gelden de verplichtingen van deze afdeling vanaf 1 januari 2015."
  },
  {
   "id": "e6",
   "sourceId": "flemish-industrial-emissions-decree-2026-10-01",
   "sourceSha256": "f930a0e89f286c2435ad67828b375137569c5ac5f058222d1bf2e87732bacb86",
   "passageId": "p-9332b6af6f9139321ec42519",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "rubriek 30.2 wordt vervangen door wat volgt:\n\"\n30.2. de productie van:\n1� voorwerpen uit klei, gips, as enzovoort of keramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van de materialen, vermeld in rubriek 20.3.5, 30.2, 2�, en 30.9, met een ge�nstalleerde totale drijfkracht van:\na)5 kW tot en met 10 kW 3\nb)meer dan 10 kW tot en met 200 kW 2 O\nc)meer dan 200 kW 1 B M2 O"
  }
 ],
 "actor": {
  "text": "Operator of a mortar or concrete plant or of an installation producing concrete or similar products, classified in rubric 30.3 c) or 30.2.1° c), including a temporary plant set up for a large construction or road project.",
  "evidenceIds": [
   "e1",
   "e3",
   "e4",
   "e6"
  ]
 },
 "action": {
  "text": "Do not discharge wastewater from the production process.",
  "evidenceIds": [
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "The installation falls under rubric 30.2.1° c) or 30.3 c) (first class, more than 200 kW installed total motive power).",
   "evidenceIds": [
    "e1",
    "e3",
    "e4",
    "e6"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "A discharge is allowed for a temporary installation only when the environmental permit expressly states it.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "timing": [
  {
   "text": "For installations permitted before 1 January 2012 the section applied from 1 January 2015.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Rubric 30.3: 5-10 kW class 3, more than 10 kW to 200 kW class 2, more than 200 kW class 1; only the class 1 band is in scope of this section.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "limitations": [
  "Archived VLAREM II text from Codex Vlaanderen open data, read on 9 December 2026. The Codex table of contents gives the cited article version as valid from 23 February 2017 with no end date; whether a later amendment, an annulment or a transitional rule changes it on 9 December 2026 was not verified against the Belgian Official Gazette.",
  "Concrete and mortar mixers on a construction site are outside chapter 5.30 under art. 5.30.0.1 § 2, 3°; the line between a 'mixer' and a 'plant' was not researched. Smaller plants (class 2 and 3) are not covered by this article; other discharge rules (chapter 4.2, annex 5.3.2) were not read.",
  "The rubric rows are quoted from the classification list as extracted (passages labelled mechanically 'Art. 5.59.1.2').",
  "Rubric 30.2 was replaced by the Flemish government decree of 1 October 2026 on industrial emissions (numac 2026008277, Gazette 20 November 2026, in force 3 November 2026), art. 41, 144°; evidence e6 quotes the replacement. Its 30.2, 1° wording and bands (class 1 above 200 kW) match the archived Codex rows quoted in e4 apart from table layout and a colon after 'de productie van'; the replacement adds 30.2, 4° (magnesium oxide), which the archive also shows. The decree does not amend rubric 30.3 or arts. 5.30.4.1-5.30.4.2. It also removed column 7 'jaarverslag', so the VLAREBO column is now column 7. Re-check of 9 December 2026: docs/legal-knowledge/research-results/p1-081-085-amending-acts.md.",
  "Research proposition only, not a legal conclusion and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines. The environmental permit of a specific installation can deviate where the article allows it."
 ]
}
```

### flemish-vlarem-ii-1995 p-061a0a8b3fd04ab5cbc503bd (context)

```text
ART. 5.30.3.3. (vanaf 2012-03-31)
Het is verboden om afvalwater, afkomstig van het productieproces, te lozen.
```

### flemish-vlarem-ii-1995 p-12548694554a6a0203773dc2 (cited)

```text
ART. 5.30.4.1. (vanaf 2012-03-31)
Deze afdeling is van toepassing op de inrichtingen, vermeld in rubrieken 30.2.1°, c), en 30.3, c), van de indelingslijst.
Voor inrichtingen die voor 1 januari 2012 vergund zijn, gelden de verplichtingen van deze afdeling vanaf 1 januari 2015.
```

### flemish-vlarem-ii-1995 p-23386106e0f0cc2853da3a09 (context)

```text
ART. 5.31.0.1. (vanaf 2012-03-31)
...
```

### flemish-vlarem-ii-1995 p-b9242c87a8c046d2b1ec924e (context)

```text
ART. 5.30.2.6. (vanaf 2017-02-23)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is het verwerken van nieuw natuurasfalt Trinidad verboden.
```

### flemish-vlarem-ii-1995 p-fd7efc008c92269b43c83f4e (cited)

```text
ART. 5.30.4.2. (vanaf 2017-02-23)
Het is verboden om afvalwater, afkomstig van het productieproces, te lozen, tenzij dit voor tijdelijke inrichtingen uitdrukkelijk wordt vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-2d1d945ea91b3d722920d6c6 (context)

```text
ART. 5.32.10.2. (vanaf 2017-02-23)
Verbods- en afstandsregels
```

### flemish-vlarem-ii-1995 p-7fee16b7c346aa40fb9700a1 (context)

```text
| a) | tot en met 0,2 MW, waarbij wel een of meer van de hierboven vermelde verwijderingsactiviteiten plaatsvinden | 2 | | | | O
| b) | meer dan 0,2 MW | 1 | M | B | M2 | A
29.6 | De opslag van meer dan 10.000 ton schroot dat voldoet aan de criteria van de Europese Verordening 333/2011 en niet ingedeeld is in rubriek 2 | 1
01/04/2019 Rubriek 30 tot 36.4. (vanaf 2026-11-03)
30. | Minerale industrie (niet-metaalachtige producten, bouwmaterialen en soortgelijke materialen) zie ook rubriek 20.3
30.1. | Inrichtingen voor het mechanisch behandelen van minerale producten: (De volgende activiteiten en inrichtingen vallen niet onder deze rubriek: beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vermeld in rubriek 60, 61 of 63; inrichtingen voor het mechanisch behandelen van inerte afvalstoffen die bij de uitvoering van wegen- of sloopwerken ontstaan (zie daarvoor rubrieken 2.2.2, a), b) of h))
1° | met een geïnstalleerde totale drijfkracht van:
a) 5 kW tot en met 10 kW | 3
b) meer dan 10 kW tot en met 200 kW | 2 | T | N
c) meer dan 200 kW | 1 | T | N
2° | met een breek- of zeefinstallatie, andere dan vermeld in punt 1° | 2 | T | N
30.2. | de productie van
1° | voorwerpen uit klei, gips, as enzovoort of keramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van de materialen, vermeld in rubriek 20.3.5, 30.2, 2°, en 30.9, met een geïnstalleerde totale drijfkracht van:
a) | 5 kW tot en met 10 kW | 3
b) | meer dan 10 kW tot en met 200 kW | 2 | | | | O
c) | meer dan 200 kW | 1 | | B | M2 | O
2° | cementklinkers
a) in draaiovens met een productiecapaciteit van meer dan 500 ton per dag | 1 | E,M,X, Yk | A | M1 | O,S
b) in andere ovens met een productiecapaciteit van meer dan 50 ton per dag | 1 | E,M, X, Yk | A | M1 | O,S
3° | kalk of het calcineren van dolomiet of magnesiet, in ovens met een productiecapaciteit van meer dan 50 ton per dag | 1 | E,M,X, Yk | A | M1 | O,S
```

### flemish-vlarem-ii-1995 p-02f5f820a381c674a945dcb5 (cited)

```text
4° | magnesiumoxide in ovens met een productiecapaciteit van meer dan 50 ton per dag | 1 | E,M,X | A | M1 | O,S
30.3. | mortel en betonmortelcentrales met een geïnstalleerde totale drijfkracht van:
a) | 5 kW tot en met 10 kW | 3
b) | meer dan 10 kW tot en met 200 kW | 2 | T | N
c) | meer dan 200 kW | 1 | T | N
30.4. | asfaltbetoncentrales opmerking: Koud-asfaltproductie valt onder rubriek 30.1. | 1 | M,T | B | M2 | A
30.5. | inrichtingen voor het verwerken van vrij asbest | 1 | G,M | A | M2 | B
30.6. | inrichtingen voor het mechanisch bewerken van voorwerpen die asbest bevatten met een totale drijfkracht van:
1. | 5 kW tot en met 10 kW | 3
2. | meer dan 10 kW tot en met 200 kW | 2 | G | | | A
3. | meer dan 200 kW | 1 | G,M | B | M2 | B
30.7. | inrichtingen voor het bewerken van marmer, natuur- of kunststeen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | N
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | N
30.8. | inrichtingen voor het vervaardigen en behandelen van voorwerpen uit glas met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1.000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
```

### flemish-vlarem-ii-1995 p-95e7c74af17d16f6cf8717ee (context)

```text
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N
30.9. | steenbakkerijen opmerking: Zie ook rubriek 20.3.5. | 1 | N,M | B | M2 | O
30.10. | inrichtingen voor de opslag of overslag van ertsen of andere minerale producten, met uitzondering van de producten, vermeld in rubriek 48, met een oppervlakte van:
1° | 1 tot en met 10 ha | 2 | T
2° | meer dan 10 ha | 1 | | B | M2
31. | Motoren met inwendige verbranding (stationaire motoren en gasturbines) (Voor machines met elektriciteitsproductie, voor het gedeelte elektriciteitsproductie: zie rubriek 12.1.)
31.1. | stationaire motoren en gasturbines met een totaal nominaal thermisch ingangsvermogen van: uitzondering: Motoren met inwendige verbranding die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijn niet (in deze rubriek) ingedeeld. Vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven, zijn niet ingedeeld in deze rubriek. De exploitant van die installaties registreert de uren waarin ze in bedrijf zijn. opmerkingen: Voor de vast opgestelde motoren met minder dan 500 bedrijfsuren per kalenderjaar die noodgeneratoren of bluswaterpompen aandrijven, moet het nominaal thermisch ingangsvermogen maar voor 50% in rekening worden gebracht voor het bepalen van het totaal nominaal thermisch ingangsvermogen. Er kan overlapping zijn met rubriek 43.3.
1° | a) | 300 kW tot en met 2.000 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 300 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 2000 kW tot en met 5000 kW, als de inirchting volledig is gelegen in een industriegebied | 2 | T | N
b) | meer dan 500 kW tot en met 5000 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
3° | meer dan 5000 kW | 1 | T | N
31.2. | testbanken voor motoren, turbines of reactoren met een totaal nominaal thermisch ingangsvermogen van:
a) | meer dan 50 kW tot en met 20 MW | 2
b) | meer dan 20 MW | 1 | | B | M2
31.3. | testbanken voor motoren, turbines of reactoren als motoren met een stuwkracht van 500 kN of meer, of met een vermogen van 10 MW of meer opmerking: Er kan overlapping zijn met subrubriek 31.2. | 1 | | B | M2
32. | Ontspanningsinrichtingen en schietstanden
32.1. | inrichtingen met muziekactiviteiten:
```

### flemish-vlarem-ii-1995 p-7e1ca4313060913858131773 (context)

```text
3° | meer dan 5000 l | 1 | | | | B
Er kan overlapping zijn tussen a) en b).
29.5.7. | ontvetten van metalen of voorwerpen van metaal door middel van: opmerkingen:
1° | gehalogeneerde oplosmiddelen of oplosmiddelen met een vlampunt tot en met 55 °C met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a) | 1) | 10 l tot en met 1000 l, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
2) | 10 l tot en met 300 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
b) | 1) | meer dan 1000 l tot en met 5000 l, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | B
2) | meer dan 300 l tot en met 5000 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | B
c) | meer dan 5000 l | 1 | M | B | M2 | B
2° | andere organische oplosmiddelen met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a) | 1) | 10 l tot en met 1000 l, als de inrichting volledig is gelegen in een industriegebied | 3
2) | 10 l tot en met 300 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
b) | 1) | meer dan 1000 l tot en met 5000 l, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N | | B
2) | meer dan 300 l tot en met 5000 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N | | B
c) | meer dan 5000 l | 1 | T | B | M2 | B
29.5.8. | inrichting voor het uitstampen van metalen door middel van springstoffen | 1 | M | B | M2 | O
29.5.9. | [...]
29.5.10. | thermisch reinigen van metalen voorwerpen met het oog op onderhoud of reiniging voor gebruik in de oorspronkelijke functie door middel van pyrolyseovens, wervelbed of gelijkaardige installaties voor het verwijderen van bedekkingsmiddelen en voedingsresten, met een totaal thermisch vermogen van:
1° | tot en met 0,2 MW (vermogen zonder naverbrander of ontstoffing), waarbij: - geen verwijdering van halogeenhoudende stoffen, zoals vinyl, chloropreen, pvc, PVDC, gechloreerde polymeren, teflon, PVDF gebeurt - geen rubbers of viscosehoudende producten verwijderd worden - geen asbestcontaminanten verwijderd worden | 3
2° | Overige
```

### flemish-industrial-emissions-decree-2026-10-01 p-e2b25f379206eec8a326a4d8 (context)

```text
3� overige walserijen 1 M A M2 B
29.2.2. staaldraadtrekkerijen 1 M A M2 B
";
132� in rubriek 29.3.1, 3�, a) en b), wordt in kolom 6 de letter "P" vervangen door de code "M2";
133� in rubriek 29.4.1, b), en rubriek 29.4.3 wordt in kolom 6 de letter "P" vervangen door de code "M2";
134� rubriek 29.5.1 wordt vervangen door wat volgt:
"
29.5.1. smederijen:
1� smeden met hamers met een slagarbeid van meer dan 50 kilojoule per hamer 1 E,M,X A M1 B,S
2� smeden met een smeedpers met een kracht van meer dan 30 meganewton (MN) per pers 1 E,M,X A M1 B,S
";
135� in rubriek 29.5.3, 3�, a) en b), wordt aan kolom 6 de code "M2" toegevoegd;
136� in rubriek 29.5.4, 3�, a) en b), wordt aan kolom 6 de code "M2" toegevoegd;
137� in rubriek 29.5.5, 3�, wordt in kolom 6 de letter "P" vervangen door de code "M2";
138� in rubriek 29.5.5, 4�, wordt in kolom 6 de letter "P" vervangen door de code "M1";
139� in rubriek 29.5.6, a), wordt in kolom 6 de letter "P" vervangen door de code "M1";
140� in rubriek 29.5.7, 1�, c), en 2�, c), wordt in kolom 6 de letter "P" vervangen door de code "M2";
141� in rubriek 29.5.8 wordt in kolom 6 de letter "P" vervangen door de code "M2";
142� rubriek 29.5.9 wordt opgeheven;
143� in rubriek 29.5.10, 2�, b), wordt in kolom 6 de letter "P" vervangen door de code "M2";
```

### flemish-industrial-emissions-decree-2026-10-01 p-9332b6af6f9139321ec42519 (cited)

```text
144� rubriek 30.2 wordt vervangen door wat volgt:
"
30.2. de productie van:
1� voorwerpen uit klei, gips, as enzovoort of keramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van de materialen, vermeld in rubriek 20.3.5, 30.2, 2�, en 30.9, met een ge�nstalleerde totale drijfkracht van:
a)5 kW tot en met 10 kW 3
b)meer dan 10 kW tot en met 200 kW 2 O
c)meer dan 200 kW 1 B M2 O
2� cementklinkers:
a)in draaiovens met een productiecapaciteit van meer dan 500 ton per dag 1 E,M,X, Yk A M1 O,S
b)in andere ovens met een productiecapaciteit van meer dan 50 ton per dag 1 E,M,X, Yk A M1 O,S
3� kalk of het calcineren van dolomiet of magnesiet, in ovens met een productiecapaciteit van meer dan 50 ton per dag 1 E,M,X, Yk A M1 O,S
4� magnesiumoxide in ovens met een productiecapaciteit van meer dan 50 ton per dag 1 E,M,X A M1 O,S
";
145� in rubriek 30.4 wordt in kolom 6 de letter "E" vervangen door de code "M2";
146� in rubriek 30.5 wordt in kolom 6 de letter "P" vervangen door de code "M2";
147� in rubriek 30.6, 3 wordt in kolom 6 de letter "P" vervangen door de code "M2";
148� in rubriek 30.9 wordt in kolom 6 de letter "E" vervangen door de code "M2";
149� in rubriek 30.10, 2�, wordt aan kolom 6 de code "M2" toegevoegd;
150� in rubriek 31.2, b), wordt in kolom 6 de letter "P" vervangen door de code "M2";
151� in rubriek 31.3 wordt in kolom 6 de letter "P" vervangen door de code "M2";
```

### flemish-industrial-emissions-decree-2026-10-01 p-b3e936b5fc9f0f1828355e78 (context)

```text
152� in rubriek 33.1 wordt in kolom 6 de letter "P" vervangen door de code "M1";
153� rubriek 33.2 wordt vervangen door wat volgt:
"
33.2. papier- en kartonfabrieken:
a) vervaardigen van papier met minder dan 15% as van kraftliner en edele verpakkingen of van tissues met een ge�nstalleerde totale drijfkracht van:
1� a)5 kW tot en met 200 kW, als de inrichting volledig in een industriegebied ligt 3 O
b) 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt 3 O
2� a) meer dan 200 kW tot en met 1000 kW, als de inrichting volledig in een industriegebied ligt 2 A
b) meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt 2 A
3� a) meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt 1 M A M2 A
b) meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt 1 M A M2 A
b) vervaardigen van papier met 15% en meer as, van papier met meer dan 25% houtslijp of gestreken papier, met een ge�nstalleerde totale drijfkracht van:
1� a)5 kW tot en met 200 kW, als de inrichting volledig in een industriegebied ligt 3 O
b) 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt 3 O
2� a) meer dan 200 kW tot en met 1000 kW, als de inrichting volledig in een industriegebied ligt 2 A
b) meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt 2 A
3� a) meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt 1 M A M2 A
b) meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt 1 M A M2 A
c) vervaardigen van papier op basis van oud papier (meer dan 60%) met een ge�nstalleerde totale drijfkracht van:
1� a) 5 kW tot en met 200 kW, als de inrichting volledig in een industriegebied ligt 3 O
```

