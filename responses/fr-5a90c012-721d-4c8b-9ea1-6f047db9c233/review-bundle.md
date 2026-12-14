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
  "seconds": 10.6,
  "detail": "run by the remote factory executor at de478217fe2249c2cc1655a47945070391194b2d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.3,
  "detail": "run by the remote factory executor at de478217fe2249c2cc1655a47945070391194b2d"
 }
]
```

## lk-306f98a9-b89c-489a-af38-de43d4e5f6a7

- inputSha256: `69e13eed1a451f8884c61559a62e2ed031f5f0791e63fc1ed2db597854381884`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-306f98a9-b89c-489a-af38-de43d4e5f6a7",
 "kind": "reference",
 "title": "EPB reporter quality requirements delegated power",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-306f98a9b89c289a9f38de43",
   "versionId": "1407461",
   "versionStart": "2020-11-07",
   "versionEnd": "",
   "quote": "De minister kan in het kader van de toepassing van de berekeningsmethode, vermeld in bijlage V tot en met bijlage XIII, kwaliteitseisen opleggen aan verslaggevers. De minister kan nadere regels bepalen betreffende hoe die eisen worden uitgevoerd. De minister kan tevens bepalen hoe de controles op die eisen worden uitgevoerd alsmede eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen."
  }
 ],
 "actor": {
  "text": "Minister",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May specify quality requirements for reporters, implementation and control procedures, and requirements for inspectors",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 9.1.32/2., publisher version 1407461; start metadata 2020-11-07T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.",
  "Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.",
  "Enabling provision, not itself a mandatory certification scheme."
 ]
}
```

### flemish-energy-decree-2010 p-b6510ac1d79bfd4a053b6b23 (context)

```text
De minister kan in het kader van de toepassing van de berekeningsmethode, vermeld in bijlage V tot en met bijlage XIII, kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers. De minister kan tevens bepalen hoe de controles op die eisen worden uitgevoerd alsmede eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
```

### flemish-energy-decree-2010 p-306f98a9b89c289a9f38de43 (cited)

```text
De minister kan in het kader van de toepassing van de berekeningsmethode, vermeld in bijlage V tot en met bijlage XIII, kwaliteitseisen opleggen aan verslaggevers. De minister kan nadere regels bepalen betreffende hoe die eisen worden uitgevoerd. De minister kan tevens bepalen hoe de controles op die eisen worden uitgevoerd alsmede eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
```

### flemish-energy-decree-2010 p-30d8f2b778771b519108a6e3 (context)

```text
Telkens wanneer een energieprestatiecertificaat gemeenschappelijke delen wordt opgemaakt, bezorgt de aanvrager van het energieprestatiecertificaat een kopie van dit energieprestatiecertificaat gemeenschappelijke delen aan de eigenaars van elke gebouweenheid binnen het appartementsgebouw waarop het voormelde energieprestatiecertificaat betrekking heeft.
```

## lk-69297d33-c7b2-4397-a554-7641c3d4e5f6

- inputSha256: `39e6552989eb54442812443899853d7bd8d67987b8885849c9c34bf216c31aeb`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-69297d33-c7b2-4397-a554-7641c3d4e5f6",
 "kind": "exception",
 "title": "Archived public office and school renewable energy early trigger",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-69297d33c7b22397b5547641",
   "versionId": "1454275",
   "versionStart": "2023-01-01",
   "versionEnd": "",
   "quote": "§ 2. In afwijking van § 1 geldt de verplichting voor nieuw op te richten kantoor- en schoolgebouwen van publieke organisaties waarvoor de melding gedaan wordt, of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2013."
  }
 ],
 "actor": {
  "text": "Public organisation constructing a new office or school building",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Apply the renewable energy requirement referred to in paragraph 1 from the earlier permit/notification date",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "From 1 January 2013.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived article 9.1.12/3., publisher version 1454275; start metadata 2023-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.",
  "Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.",
  "Historical early applicability provision only; read paragraph 1 and successor versions."
 ]
}
```

### flemish-energy-decree-2010 p-423535d35efda6188f7b01cc (context, excerpt; full text: grep docs/legal-knowledge/generated/sources/flemish-energy-decree-2010.md)

```text
§ 1. Nieuw op te richten kantoor- en schoolgebouwen waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2014, halen minimaal 10 kWh/jaar energie per m2 bruikbare vloeroppervlakte uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld in artikel 9.1.12/2. Systemen, geïnstalleerd in dergelijke gebouwen, moeten niet voldoen aan de voorwaarden vermeld in 9.1.12/2, 1°, b en c, 2°, b, 3°, a en 4°, a.
Nieuw op te richten EPN-eenheden halen door middel van een of meer van de systemen, vermeld in artikel 9.1.12/2, minimaal:
1° 10 kWh/jaar energie per m² bruikbare vloeroppervlakte uit hernieuwbare energiebronnen, als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017;
2° 15 kWh/jaar energie per m² bruikbare vloeroppervlakte uit hernieuwbare energiebronnen, als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2018.
Systemen die geïnstalleerd zijn in dergelijke gebouwen, hoeven niet te voldoen aan de voorwaarden vermeld in 9.1.12/2, eerste lid, 1°, b en c, 2°, b, 3°, a en 4°, a.
In afwijking van het tweede lid, behalen nieuw op te richten EPN-eenheden, waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2018 minimaal 15 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPN-eenheid uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld in het eerste lid of wordt de volledige bruto energiebehoefte voor ruimteverwarming gedekt door middel van een of meerdere van de systemen, vermeld in 9.1.12/2, eerste lid, 3° en 4° of vermeld in het eerste lid, 5°, waarvan de warmte minstens voor 100% uit hernieuwbare energiebronnen wordt geproduceerd. Systemen, geïnstalleerd in dergelijke gebouwen, moeten niet voldoen aan de voorwaarden vermeld in 9.1.12/2, eerste lid, 2°, b, 3°, a en 4°, a. Wat betreft EPN-eenheden, is artikel 9.1.12/2, zevende lid, 2° bij participatie echter van overeenkomstige toepassing.
In afwijking van het tweede lid, behalen nieuw op te richten EPN-eenheden, waarvoor de melding gedaan wordt of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023 minimaal 35 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPN-eenheid uit hernieuwbare energiebronnen door middel van een of meer van de systemen, vermeld in het eerste lid of wordt de volledige bruto energiebehoefte voor ruimteverwarming en warm tapwater voor baden en douches gedekt door middel van een of meer van de systemen, vermeld in artikel 9.1.12/2, eerste lid, 3° en 4° of een energie-efficiënte stadsverwarming, vermeld in artikel 1.1.1, § 2, 32° /1, a), b) of c). Systemen die in dergelijke gebouwen geïnstalleerd zijn, hoeven niet te voldoen aan de voorwaarden, vermeld in artikel 9.1.12/2, eerste lid, 1°, b), 2°, b), 3°, a) en 4°, a).
In afwijking van het tweede lid, behalen nieuw op te richten EPN-eenheden, waarvoor de melding gedaan wordt of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025 minimaal 20 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPN-eenheid uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld artikel 9.1.12/2, eerste lid, 1° en 2°. Systemen die in dergelijke gebouwen, hoeven niet te voldoen aan de voorwaarden, vermeld in artikel 9.1.12/2, eerste lid, 1°, b) en 2°, b).
In afwijking van het vijfde en het zesde lid, voldoet een participant, vermeld in artikel 9.1.12/2, eerste lid, 6°, aan de voorwaarden als hij door middel van een of meer van de systemen, vermeld in het eerste lid:
a) minimaal 45 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPN-eenheid uit hernieuwbare energiebronnen behaalt, en dit als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023;
b) minimaal 30 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPN-eenheid uit hernieuwbare energiebronnen behaalt, en dit als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025.
In afwijking van het tweede lid, behalen nieuw op te richten EPN-eenheden, waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2019 minimaal 20 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPN-eenheid uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld in het eerste lid of wordt de volledige bruto energiebehoefte voor ruimteverwarming gedekt door middel van een of meerdere van de systemen, vermeld in 9.1.12/2, eerste lid, 3° en 4° of vermeld in het eerste lid, 5°, waarvan de warmte voor 100 % uit hernieuwbare energiebronnen wordt geproduceerd. Systemen, geïnstalleerd in dergelijke gebouwen, moeten niet voldoen aan de voorwaarden vermeld in 9.1.12/2, eerste lid, 2°, b, 3°, a en 4°, a. Wat betreft EPN-eenheden, is artikel 9.1.12/2, zevende lid, 2° bij participatie echter van overeenkomstige toepassing.
In afwijking van het tweede lid tot en met het zesde lid gelden voor een nieuw op te richten EPN-eenheid geen eisen op het vlak van het aandeel hernieuwbare energie als ze aan al de volgende voorwaarden voldoet :
1° de EPN-eenheid heeft een beschermd volume dat kleiner is dan 800 m3;
2° de EPN-eenheid maakt deel uit van een industrieel gebouw of een niet voor bewoning bestemd landbouwgebouw;
3° alle EPN-eenheden samen omvatten ten hoogste 40 % van het totale beschermde volume.
De hoe
[... 556 more characters]
```

### flemish-energy-decree-2010 p-69297d33c7b22397b5547641 (cited)

```text
§ 2. In afwijking van § 1 geldt de verplichting voor nieuw op te richten kantoor- en schoolgebouwen van publieke organisaties waarvoor de melding gedaan wordt, of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2013.
```

### flemish-energy-decree-2010 p-4ec5adbee88f494fa282b8ec (context)

```text
§ 1. De minister bepaalt minstens welke gegevens van de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning of een omgevingsvergunning voor stedenbouwkundige handelingen en welke gegevens over de startdatum of -data of einddatum of -data van de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen of van de melding, door de gemeente in de energieprestatiedatabank moeten worden opgenomen. De minister bepaalt de minimale voorwaarden waaraan de energieprestatiedatabank moet voldoen. De minister legt ook vast in welke vorm die gegevens uitgewisseld worden en bepaalt de nadere regels voor de toekenning van het energieprestatiedossiernummer.
```

## lk-8c36bf70-d50a-4c91-b7e3-2a6f8c13d954

- inputSha256: `e1588f85191d3f401036ff59f83b6e3839f3eda85bc7a0e1e122a6bbaf037b90`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-8c36bf70-d50a-4c91-b7e3-2a6f8c13d954",
 "kind": "reference",
 "title": "EPB declaration supporting documents: ministerial specification",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-178946586d0394fad5f95734",
   "versionId": "1454279",
   "versionStart": "2022-09-10",
   "versionEnd": "",
   "quote": "§ 2. De minister bepaalt welke individuele stavingstukken de verslaggever bij de opmaak van de EPB-aangifte moet indienen en die in de energieprestatiedatabank worden bijgehouden.."
  }
 ],
 "actor": {
  "text": "Minister and EPB reporter",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Minister specifies individual supporting documents to submit and retain in energy performance database",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 9.1.32., publisher version 1454279; start metadata 2022-09-10T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.",
  "Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.",
  "Enabling provision; identify the implementing decision for an actual document checklist."
 ]
}
```

### flemish-energy-decree-2010 p-4ec5adbee88f494fa282b8ec (context)

```text
§ 1. De minister bepaalt minstens welke gegevens van de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning of een omgevingsvergunning voor stedenbouwkundige handelingen en welke gegevens over de startdatum of -data of einddatum of -data van de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen of van de melding, door de gemeente in de energieprestatiedatabank moeten worden opgenomen. De minister bepaalt de minimale voorwaarden waaraan de energieprestatiedatabank moet voldoen. De minister legt ook vast in welke vorm die gegevens uitgewisseld worden en bepaalt de nadere regels voor de toekenning van het energieprestatiedossiernummer.
```

### flemish-energy-decree-2010 p-178946586d0394fad5f95734 (cited)

```text
§ 2. De minister bepaalt welke individuele stavingstukken de verslaggever bij de opmaak van de EPB-aangifte moet indienen en die in de energieprestatiedatabank worden bijgehouden..
```

### flemish-energy-decree-2010 p-de7908203bfcd3cc5d4df1de (context)

```text
Een energiedeskundige type D heeft alleen toegang tot de energieprestatiecertificatendatabank voor de gebouwen en niet-residentiële gebouweenheden die hij zelf heeft gecertificeerd. Als de energiedeskundige type D een werknemer is van een rechtspersoon, heeft hij toegang tot alle gebouwen en niet-residentiële gebouweenheden waarvoor de rechtspersoon als energiedeskundige optreedt. De minister kan nadere regels vaststellen voor die toegang.
Het energieprestatiecertificaat niet-residentiële gebouwen, dat uit de energieprestatiecertificatendatabank kan worden afgedrukt, wordt door de energiedeskundige type D ondertekend en ter beschikking gesteld van de aanvrager van het energieprestatiecertificaat niet-residentiële gebouwen.
```

## lk-bd72e6f4-2c31-4d7b-b9f0-56a8e1c4d302

- inputSha256: `9e998095356e1597d0c2d1cd78719c1a0cc8c558abc7e8186d9bebcb1d926143`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-bd72e6f4-2c31-4d7b-b9f0-56a8e1c4d302",
 "kind": "exception",
 "title": "Archived E-level exemption for small office in mixed or industrial building",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-56cfa8ec98c47f0dfb4fad45",
   "versionId": "1465049",
   "versionStart": "2023-02-06",
   "versionEnd": "",
   "quote": "§ 3. In afwijking van de bepalingen van paragraaf 1 gelden voor een kantoorgebouw geen eisen op het vlak van het E-peil als het aan elk van de volgende voorwaarden voldoet :"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-56cfa8ec98c47f0dfb4fad45",
   "versionId": "1465049",
   "versionStart": "2023-02-06",
   "versionEnd": "",
   "quote": "1° het heeft een beschermd volume dat kleiner is dan 800 m3"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-56cfa8ec98c47f0dfb4fad45",
   "versionId": "1465049",
   "versionStart": "2023-02-06",
   "versionEnd": "",
   "quote": "2° het maakt deel uit van een gebouw met een andere specifieke bestemming of van een industrieel gebouw;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-56cfa8ec98c47f0dfb4fad45",
   "versionId": "1465049",
   "versionStart": "2023-02-06",
   "versionEnd": "",
   "quote": "3° alle kantoordelen samen omvatten ten hoogste 40 % van het totale beschermde volume van de delen kantoor en industrie samen of van de delen kantoor en andere specifieke bestemming samen."
  }
 ],
 "actor": {
  "text": "Office building subject to the archived provision",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "Apply the E-level exemption only if all three stated conditions hold",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Protected volume below 800 m³, part of industrial or other specific-purpose building, combined office volume no more than 40% of relevant combined protected volume.",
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
  "Archived article 9.1.11., publisher version 1465049; start metadata 2023-02-06T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.",
  "Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.",
  "The paragraph cross-reference and current applicability require independent review; do not implement an exemption yet."
 ]
}
```

### flemish-energy-decree-2010 p-21aeef9c97b6f61d83299a37 (context)

```text
Kantoor 50 50 50 50
Bijeenkomst hoge bezetting 80 65 65 65
Bijeenkomst cafetaria/refter 70 60 60 55
Keuken 70 55 55 55
Technische ruimten 50 45 45 35
Gemeenschappelijk 50 50 50 50
Het aldus te behalen E-peil wordt naar boven afgerond op de eenheid.
```

### flemish-energy-decree-2010 p-56cfa8ec98c47f0dfb4fad45 (cited)

```text
§ 3. In afwijking van de bepalingen van paragraaf 1 gelden voor een kantoorgebouw geen eisen op het vlak van het E-peil als het aan elk van de volgende voorwaarden voldoet :
1° het heeft een beschermd volume dat kleiner is dan 800 m3
2° het maakt deel uit van een gebouw met een andere specifieke bestemming of van een industrieel gebouw;
3° alle kantoordelen samen omvatten ten hoogste 40 % van het totale beschermde volume van de delen kantoor en industrie samen of van de delen kantoor en andere specifieke bestemming samen.
§ 3/1. In afwijking van paragraaf 2/1 gelden voor een nieuw op te richten EPN-eenheid waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017, geen eisen op het vlak van het E-peil als ze aan elk van de volgende voorwaarden voldoet :
1° ze heeft een beschermd volume dat kleiner is dan 800 m3;
2° ze maakt deel uit van een industrieel gebouw of een niet voor bewoning bestemd landbouwgebouw;
3° alle EPN-eenheden samen omvatten ten hoogste 40 % van het totale beschermde volume.
```

### flemish-energy-decree-2010 p-b86ba39bec7667f1b17f483d (context)

```text
§ 4. Als niet voldaan wordt aan de verplichting, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuw op te richten kantoor-, school- en woongebouwen waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2014, het E-peil, vermeld in paragraaf 1, verstrengd met 10 percent.
Als niet voldaan wordt aan de verplichtingen, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuwe EPW-eenheden waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2015, het E-peil, vermeld in paragraaf 1, verstrengd met 10 percent.
Als niet voldaan wordt aan de verplichtingen, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuwe EPN-eenheden waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017, het E-peil, vermeld in paragraaf 2/1, verstrengd met 10 percent.
Voor nieuwe EPW-eenheden of nieuwe EPN-eenheden waarvoor de melding gedaan wordt vanaf 1 januari 2023, of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023, geldt het volgende:
1° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 15% als de voorwaarden, vermeld in artikel 9.1.12/2 en 9.1.12/3, niet zijn vervuld;
2° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 15% als niet wordt voldaan aan de verplichting, vermeld in artikel 9.1.12/4, tweede lid;
3° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 30% als de voorwaarden vermeld in artikel 9.1.12/2 en 9.1.12/3 niet zijn vervuld en de verplichting, vermeld in artikel 9.1.12/4, tweede lid, niet is nageleefd.
Het aldus te behalen E-peil wordt naar boven afgerond op de eenheid.
In afwijking van het eerste lid geldt die verstrenging voor nieuw op te richten kantoor- en schoolgebouwen van publieke organisaties waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2013.
```

## lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b

- inputSha256: `1f727a63573c71eed61cc61a08d1c58b8962f8883be30c5d419be4ae8f646341`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b",
 "kind": "obligation",
 "title": "E-level calculation scope for building extensions",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-73851119b8901827a81f2cb6",
   "versionId": "1465049",
   "versionStart": "2023-02-06",
   "versionEnd": "",
   "quote": "§ 6. Als een gebouw uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een of meer wooneenheden of met een bijkomend beschermd volume dat groter is dan 800 m3, wordt het E-peil alleen berekend voor het door de uitbreiding toegevoegde deel van het gebouw."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-73851119b8901827a81f2cb6",
   "versionId": "1465049",
   "versionStart": "2023-02-06",
   "versionEnd": "",
   "quote": "In afwijking van het eerste lid wordt bij de ingrijpende energetische renovatie van een gebouw dat eveneens uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een bijkomend beschermd volume dat groter is dan 800 m3 en dat in totaal slechts 1 wooneenheid bevat, het E-peil enkel berekend voor de volledige wooneenheid."
  }
 ],
 "actor": {
  "text": "Party responsible for EPB calculation",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Calculate E-level for the extension alone when qualifying enlargement occurs",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Extension adds one or more dwellings or protected volume above 800 m³.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Major energy renovation with extension above 800 m³ and only one dwelling in total: calculate for entire dwelling.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 9.1.11., publisher version 1465049; start metadata 2023-02-06T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.",
  "Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule."
 ]
}
```

### flemish-energy-decree-2010 p-b86ba39bec7667f1b17f483d (context)

```text
§ 4. Als niet voldaan wordt aan de verplichting, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuw op te richten kantoor-, school- en woongebouwen waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2014, het E-peil, vermeld in paragraaf 1, verstrengd met 10 percent.
Als niet voldaan wordt aan de verplichtingen, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuwe EPW-eenheden waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2015, het E-peil, vermeld in paragraaf 1, verstrengd met 10 percent.
Als niet voldaan wordt aan de verplichtingen, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuwe EPN-eenheden waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017, het E-peil, vermeld in paragraaf 2/1, verstrengd met 10 percent.
Voor nieuwe EPW-eenheden of nieuwe EPN-eenheden waarvoor de melding gedaan wordt vanaf 1 januari 2023, of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023, geldt het volgende:
1° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 15% als de voorwaarden, vermeld in artikel 9.1.12/2 en 9.1.12/3, niet zijn vervuld;
2° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 15% als niet wordt voldaan aan de verplichting, vermeld in artikel 9.1.12/4, tweede lid;
3° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 30% als de voorwaarden vermeld in artikel 9.1.12/2 en 9.1.12/3 niet zijn vervuld en de verplichting, vermeld in artikel 9.1.12/4, tweede lid, niet is nageleefd.
Het aldus te behalen E-peil wordt naar boven afgerond op de eenheid.
In afwijking van het eerste lid geldt die verstrenging voor nieuw op te richten kantoor- en schoolgebouwen van publieke organisaties waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2013.
```

### flemish-energy-decree-2010 p-73851119b8901827a81f2cb6 (cited)

```text
§ 6. Als een gebouw uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een of meer wooneenheden of met een bijkomend beschermd volume dat groter is dan 800 m3, wordt het E-peil alleen berekend voor het door de uitbreiding toegevoegde deel van het gebouw.
In afwijking van het eerste lid wordt bij de ingrijpende energetische renovatie van een gebouw dat eveneens uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een bijkomend beschermd volume dat groter is dan 800 m3 en dat in totaal slechts 1 wooneenheid bevat, het E-peil enkel berekend voor de volledige wooneenheid.
```

### flemish-energy-decree-2010 p-237b3b389fd04c82cfec5ed2 (context)

```text
De databank voor energiegebruik en energieproductie kan de volgende gegevens of categorieën van gegevens bevatten:
1° ligging van gebouwen;
2° de jaarlijkse aardgas- en elektriciteitsafname in gebouwen, afgenomen van het distributienet;
3° de jaarlijkse elektriciteits- en warmteproductie ten gevolge van verwarmingsinstallaties en energieopwekkingsinstallaties die horen bij gebouwen;
4° de jaarlijkse elektriciteitsinjectie in het distributienet door verwarmingsinstallaties en energieopwekkingsinstallaties die horen bij gebouwen;
5° de jaarlijkse energieconsumptie in gebouwen;
6° de jaarlijkse emissies ten gevolge van het energiegebruik in gebouwen;
7° de energieprestatiegegevens van een gebouw;
8° het bouwjaar van een gebouw;
9° de beschermde volumes en de bruikbare vloeroppervlakte van een gebouw;
10° de aanwezige verwarmingsinstallatie(s) en energieopwekkingsinstallatie(s) in een gebouw;
11° de technische kenmerken van verwarmingsinstallaties of energieopwekkingsinstallaties, waaronder type installatie en energiedrager;
12° de technische kenmerken van verwarmingsinstallaties of energieopwekkingsinstallaties uit toegekende premies;
13° de attesten en meldingen van de plaatsing, de keuring en het onderhoud van verwarmingsinstallaties of energieopwekkingsinstallaties;
14° het vestigingsnummer van ondernemingen;
15° het ondernemingsnummer van ondernemingen;
16° de naam van ondernemingen;
17° de sectorgegevens en NACE-code van ondernemingen.
```

## lk-fd82c7a6-9b32-4e6a-a19c-df7258a0b461

- inputSha256: `ec36bf8d6230d80ff9e932852adbe7b06636191acc4dd103780038acfa521aff`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-fd82c7a6-9b32-4e6a-a19c-df7258a0b461",
 "kind": "obligation",
 "title": "Renovation EPB thermal performance of changed components",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-934b696d12b08179bd6f16da",
   "versionId": "1414528",
   "versionStart": "2021-01-01",
   "versionEnd": "",
   "quote": "Bij de renovatie van een gebouw gelden de volgende EPB-eisen:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-934b696d12b08179bd6f16da",
   "versionId": "1414528",
   "versionStart": "2021-01-01",
   "versionEnd": "",
   "quote": "1° de nieuwe, vernieuwde en na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt of aan de minimale warmteweerstand zoals vastgelegd in bijlage VII, die bij dit besluit is gevoegd;"
  }
 ],
 "actor": {
  "text": "Party responsible for building renovation",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Ensure new, renewed and newly insulated components satisfy maximum thermal transmittance or minimum thermal resistance in annex VII",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Renovation of a building.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 9.1.15., publisher version 1414528; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.",
  "Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.",
  "Other requirements and exceptions in the rest of the article and annex must be assessed separately."
 ]
}
```

### flemish-energy-decree-2010 p-66f868e1908a9c0c3965d05c (context)

```text
Bij nieuw op te richten gebouwen met een totale bruikbare vloeroppervlakte van meer dan 1000 m2, dient de bouwheer uiterlijk één maand na de indiening van de aanvraag voor een stedenbouwkundige vergunning of een omgevingsvergunning voor stedenbouwkundige handelingen of na de melding een EPB-haalbaarheidsstudie in bij het VEKA.
Voor nieuw op te richten gebouwen met een totale bruikbare vloeroppervlakte kleiner dan 1000 m2 geldt de algemene haalbaarheidsstudie die voor het hele Vlaamse Gewest wordt opgesteld. De minister legt die algemene haalbaarheidsstudie vast.
```

### flemish-energy-decree-2010 p-934b696d12b08179bd6f16da (cited)

```text
Bij de renovatie van een gebouw gelden de volgende EPB-eisen:
1° de nieuwe, vernieuwde en na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt of aan de minimale warmteweerstand zoals vastgelegd in bijlage VII, die bij dit besluit is gevoegd;
2° het nieuw gebouwde toegevoegde deel, voldoet aan de eisen voor nieuwe gebouwen met dezelfde bestemming, vermeld in artikel 9.1.6 en artikel 9.1.7. Als een nieuw gebouwde residentiële ruimte alleen met bestaande ruimten in verbinding staat via bestaande verticale scheidingsconstructies waaraan niets vervangen, vernieuwd of verbouwd wordt, dan hoeft in die ruimte niet voldaan te worden aan :
a) de luchtafvoereisen, als de nieuw gebouwde residentiële ruimte een woonkamer, slaapkamer, studeerkamer, speelkamer of analoge ruimte is;
b) de luchttoevoereisen, als de nieuw gebouwde residentiële ruimte een keuken, toilet, wasplaats, badkamer, droogplaats of analoge ruimte is; In geval van een uitbreiding in de hoogte wordt de oppervlakte van de verticale projectie onder deze uitbreiding als nieuw gebouwd toegevoegd deel beschouwd;
3° in de bestaande ruimten van EPW-eenheden waar vensters worden vervangen of toegevoegd, moet worden voldaan aan de luchttoevoereisen, vermeld in bijlage IX, die bij dit besluit is gevoegd. Die eis geldt niet voor keukens, toiletten, wasplaatsen, badkamers, droogplaatsen en analoge ruimten. In die bestaande ruimten van EPN-eenheden waar vensters worden vervangen of toegevoegd, moet worden voldaan aan de luchttoevoereisen, vermeld in bijlage X, die bij dit besluit is gevoegd. Voor de toepassing van deze eis worden dakkoepels en andere transparante openingen in een plat dak of in een dak met helling kleiner dan 30° niet als vensters beschouwd;
4° de nieuw geplaatste installaties of de vernieuwde installaties voldoen aan de eisen voor technische installaties vermeld in bijlage XII.
In afwijking van het eerste lid kan de administrateur-generaal van het VEKA na gemotiveerde vraag van een aangifteplichtige de eisen, vermeld in artikel 9.1.17, van toepassing maken op renovaties waarbij de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen maar waarbij minder dan 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving, worden geïsoleerd.
In afwijking van het eerste lid kan de administrateur-generaal van het VEKA na gemotiveerde vraag van een aangifteplichtige de eisen, vermeld in artikel 9.1.17, van toepassing maken op renovaties waarbij minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving, worden geïsoleerd maar waarbij de opwekkers om een specifiek binnenklimaat te realiseren maximaal 5 jaar geleden werd vervangen.
```

### flemish-energy-decree-2010 p-3c831183ca5d7ef40b54a881 (context)

```text
De warmte- of koudenetbeheerder meldt voor het eerst tegen uiterlijk 1 juli 2019 en vervolgens jaarlijks voor 31 maart per apart warmte- of koudenet de volgende gegevens over het voorgaande kalenderjaar aan het VEKA:
1° het netto geïnstalleerd thermisch vermogen, in MW, voor het warmte- of koudenet in totaliteit en opgesplitst volgens de technologie of opwekkingseenheid die de thermische energie aan het warmte- of koudenet levert;
2° de netto productie van thermische energie, in TJ, geleverd aan het warmte- of koudenet in totaliteit en opgesplitst enerzijds volgens de vloeistof in warm water, stoom en koudetransportmedium en anderzijds volgens de technologie of opwekkingseenheid die de thermische energie aan het warmte- of koudenet levert;
3° voor efficiënte warmte- of koudenetten de netto thermische energie geleverd aan de afnemers van thermische energie, in TJ, in totaliteit en opgesplitst enerzijds in warm water, stoom en koudetransportmedium en anderzijds volgens de sector waaraan wordt geleverd;
4° voor niet-efficiënte warmte- of koudenetten de netto thermische energie geleverd aan de afnemers van thermische energie, in TJ, in totaliteit en opgesplitst enerzijds in warm water, stoom en koudetransportmedium en anderzijds volgens de sector waaraan wordt geleverd;
5° de lengte van het warmte- of koudenet, in kilometer;
6° het aantal huishoudelijke en niet-huishoudelijke afnemers van thermische energie van het warmte of koudenet, zowel het totaal aantal als opgesplitst per warmte- of koudeleverancier.
De minister kan de lijst van te melden gegevens, vermeld in het eerste lid, verder specificeren en aanvullen.
```

