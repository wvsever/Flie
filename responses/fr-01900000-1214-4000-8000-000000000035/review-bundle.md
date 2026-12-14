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
  "seconds": 9.5,
  "detail": "run by the remote factory executor at 9e49014a40d043372274f9664f10897b1a4b6374"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.9,
  "detail": "run by the remote factory executor at 9e49014a40d043372274f9664f10897b1a4b6374"
 }
]
```

## lk-06108d05-439a-49ec-a8b4-557ba7c49b00

- inputSha256: `86baab860b5a45303f592285caa4d9db4df10438d3d41d0db2e3a99a44d04ed8`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-06108d05-439a-49ec-a8b4-557ba7c49b00",
 "kind": "obligation",
 "title": "Separate storage and limited processing of collected bonded asbestos waste",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-06108d05439a19ec28b4557b",
   "versionId": "",
   "versionStart": "2006-08-01",
   "versionEnd": "",
   "quote": "Het ingezamelde asbestcementafval of andere asbesthoudende afval waarin asbest in gebonden vorm aanwezig is, dient gescheiden van de rest van het bouw- en sloopafval te worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen."
  }
 ],
 "actor": {
  "text": "Operator handling collected bonded asbestos-containing construction and demolition waste",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Store collected bonded asbestos waste separately; do not process it except sorting; prevent asbestos fibre dispersion.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Collected asbestos cement or other waste containing asbestos in bonded form.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule.",
  "Not authorisation to remove or handle asbestos: occupational health, waste transport, contractor certification and current rules must be verified separately."
 ]
}
```

### flemish-vlarem-ii-1995 p-12bff5a63d0fd68cf8154a56 (context)

```text
ART. 2.7.1.2. (vanaf 2006-08-01)
Overeenkomstig de Beschikking van de Raad 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen, en meer bepaald punt 2 van de bijlage ervan, stelt de OVAM jaarlijks een verslag op over het aantal vergunningen die krachtens de bepalingen van artikel 5.2.4.1.6, § 2, zijn afgegeven.
Die verslagen worden om de drie jaar door de OVAM via de geëigende kanalen aan de Europese Commissie toegezonden als onderdeel van de rapportage bedoeld in artikel 2.7.1.1.
```

### flemish-vlarem-ii-1995 p-06108d05439a19ec28b4557b (cited)

```text
ART. 5.2.2.4.3. (vanaf 2006-08-01)
Het ingezamelde asbestcementafval of andere asbesthoudende afval waarin asbest in gebonden vorm aanwezig is, dient gescheiden van de rest van het bouw- en sloopafval te worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen.
```

### flemish-vlarem-ii-1995 p-0526ab84272b6643dc045a96 (context)

```text
ART. 5.2.4.1.1. (vanaf 2006-08-01)
```

## lk-441cd0bf-1c71-48e3-a915-7777a7c49b01

- inputSha256: `24fc86b208c94c5f6706b60703e4a3df4d19d8908125839c533824b6beb6ff3d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-441cd0bf-1c71-48e3-a915-7777a7c49b01",
 "kind": "threshold",
 "title": "Archived spray application efficiency and pressure requirements",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-441cd0bf1c71e8e3f9157777",
   "versionId": "",
   "versionStart": "2006-08-01",
   "versionEnd": "",
   "quote": "§ 1. Alle spuitwerk moet worden uitge­voerd met toestellen die een aanbren­grendement hebben van ten minste 65 %. Tijdens het spuiten wordt de luchttoevoer inge­steld zodat een druk van 70 kPa aan de luchtkap van het spuitpistool niet overschreden wordt. Elke inrichting beschikt over een meettoestel om die druk te kunnen meten."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-441cd0bf1c71e8e3f9157777",
   "versionId": "",
   "versionStart": "2006-08-01",
   "versionEnd": "",
   "quote": "Andere spuitapparatuur mag gebruikt worden, als aan­getoond kan worden dat bedekkingsmiddelen kunnen worden aangebracht met een spuitrendement van ten minste 65 %."
  }
 ],
 "actor": {
  "text": "Installation performing spray work within the scope of article 5.4.3.2.4",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Use spray equipment meeting the prescribed application efficiency; provide a pressure measuring device and observe the prescribed air-cap pressure.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Applicable spray work; alternative equipment may be used if the specified efficiency can be demonstrated.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "At least 65% application efficiency; air-cap pressure no more than 70 kPa.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "limitations": [
  "Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."
 ]
}
```

### flemish-vlarem-ii-1995 p-93babcbeab799e994ba730f9 (context)

```text
ART. 5.4.3.2.4. (vanaf 2006-08-01)
```

### flemish-vlarem-ii-1995 p-441cd0bf1c71e8e3f9157777 (cited)

```text
§ 1. Alle spuitwerk moet worden uitge­voerd met toestellen die een aanbren­grendement hebben van ten minste 65 %. Tijdens het spuiten wordt de luchttoevoer inge­steld zodat een druk van 70 kPa aan de luchtkap van het spuitpistool niet overschreden wordt. Elke inrichting beschikt over een meettoestel om die druk te kunnen meten.
Andere spuitapparatuur mag gebruikt worden, als aan­getoond kan worden dat bedekkingsmiddelen kunnen worden aangebracht met een spuitrendement van ten minste 65 %.
```

### flemish-vlarem-ii-1995 p-467244ffe31f33893a22bbed (context)

```text
§ 2. Bij het reinigen van spuitpistolen en -installaties moet steeds een recipiënt aangebracht worden om de spoel­vloeistoffen op te vangen. Als hierbij organische oplosmiddelen gebruikt worden, moet de reiniging steeds in een volledig gesloten automatisch reini­gings­apparaat gebeuren, of in een andere schoon­maakma­chine met gelijke of lagere emis­sies.
```

## lk-467244ff-e31f-4389-aa22-bbeda7c49b02

- inputSha256: `48c82eb73d0c4048be90b1f97f219ef69dd48867034f3bed03f9a8209eff20c0`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-467244ff-e31f-4389-aa22-bbeda7c49b02",
 "kind": "obligation",
 "title": "Spray equipment cleaning and solvent capture",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-467244ffe31f33893a22bbed",
   "versionId": "",
   "versionStart": "2006-08-01",
   "versionEnd": "",
   "quote": "§ 2. Bij het reinigen van spuitpistolen en -installaties moet steeds een recipiënt aangebracht worden om de spoel­vloeistoffen op te vangen. Als hierbij organische oplosmiddelen gebruikt worden, moet de reiniging steeds in een volledig gesloten automatisch reini­gings­apparaat gebeuren, of in een andere schoon­maakma­chine met gelijke of lagere emis­sies."
  }
 ],
 "actor": {
  "text": "Operator cleaning spray guns or installations",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Provide a receptacle for rinsing liquids; use a closed automatic cleaner or a machine with equal or lower emissions when organic solvents are used.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Organic solvent condition applies to the cleaning equipment requirement.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."
 ]
}
```

### flemish-vlarem-ii-1995 p-441cd0bf1c71e8e3f9157777 (context)

```text
§ 1. Alle spuitwerk moet worden uitge­voerd met toestellen die een aanbren­grendement hebben van ten minste 65 %. Tijdens het spuiten wordt de luchttoevoer inge­steld zodat een druk van 70 kPa aan de luchtkap van het spuitpistool niet overschreden wordt. Elke inrichting beschikt over een meettoestel om die druk te kunnen meten.
Andere spuitapparatuur mag gebruikt worden, als aan­getoond kan worden dat bedekkingsmiddelen kunnen worden aangebracht met een spuitrendement van ten minste 65 %.
```

### flemish-vlarem-ii-1995 p-467244ffe31f33893a22bbed (cited)

```text
§ 2. Bij het reinigen van spuitpistolen en -installaties moet steeds een recipiënt aangebracht worden om de spoel­vloeistoffen op te vangen. Als hierbij organische oplosmiddelen gebruikt worden, moet de reiniging steeds in een volledig gesloten automatisch reini­gings­apparaat gebeuren, of in een andere schoon­maakma­chine met gelijke of lagere emis­sies.
```

### flemish-vlarem-ii-1995 p-e8fd0bb3bf80e4140e548aa2 (context)

```text
§ 3. Testen van het spuitpistool en proefspuiten na het schoonmaken moet worden uitgevoerd in de schoon­maakma­chine die een afzuiging bevat, of in een aparte ruimte die ook voorzien is van een afzui­ging.
Bovendien moet een recipiënt worden aangebracht om de verspoten bedekkings- of schoonmaakmiddelen op te vangen.
```

## lk-e8fd0bb3-bf80-4414-ae54-8aa2a7c49b03

- inputSha256: `4455c26a1fe8112b36894faff7320fc0f75b6eee9818df1c79bcf2cdbbfa446a`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-e8fd0bb3-bf80-4414-ae54-8aa2a7c49b03",
 "kind": "obligation",
 "title": "Post-cleaning spray tests and extraction",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e8fd0bb3bf80e4140e548aa2",
   "versionId": "",
   "versionStart": "2006-08-01",
   "versionEnd": "",
   "quote": "§ 3. Testen van het spuitpistool en proefspuiten na het schoonmaken moet worden uitgevoerd in de schoon­maakma­chine die een afzuiging bevat, of in een aparte ruimte die ook voorzien is van een afzui­ging."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e8fd0bb3bf80e4140e548aa2",
   "versionId": "",
   "versionStart": "2006-08-01",
   "versionEnd": "",
   "quote": "Bovendien moet een recipiënt worden aangebracht om de verspoten bedekkings- of schoonmaakmiddelen op te vangen."
  }
 ],
 "actor": {
  "text": "Operator performing spray-gun tests after cleaning",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Perform tests in an extraction-equipped cleaning machine or separate extraction-equipped room and capture sprayed coating or cleaning agents.",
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
  "Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."
 ]
}
```

### flemish-vlarem-ii-1995 p-467244ffe31f33893a22bbed (context)

```text
§ 2. Bij het reinigen van spuitpistolen en -installaties moet steeds een recipiënt aangebracht worden om de spoel­vloeistoffen op te vangen. Als hierbij organische oplosmiddelen gebruikt worden, moet de reiniging steeds in een volledig gesloten automatisch reini­gings­apparaat gebeuren, of in een andere schoon­maakma­chine met gelijke of lagere emis­sies.
```

### flemish-vlarem-ii-1995 p-e8fd0bb3bf80e4140e548aa2 (cited)

```text
§ 3. Testen van het spuitpistool en proefspuiten na het schoonmaken moet worden uitgevoerd in de schoon­maakma­chine die een afzuiging bevat, of in een aparte ruimte die ook voorzien is van een afzui­ging.
Bovendien moet een recipiënt worden aangebracht om de verspoten bedekkings- of schoonmaakmiddelen op te vangen.
```

### flemish-vlarem-ii-1995 p-9901f32affe21d748a0012f5 (context)

```text
§ 4. Recipiënten die oplosmiddelhoudende producten of afval bevatten, moeten goed gesloten worden be­waard. Schoonmaak­doeken die doordrenkt zijn met organische oplosmiddelen moeten na gebruik in ge­slo­ten containers worden bewaard.
```

## lk-9901f32a-ffe2-4d74-aa00-12f5a7c49b04

- inputSha256: `2fa572a9948741803898ae0c10cca4207652a75ef4f33e5d06f200fb48fb22c5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-9901f32a-ffe2-4d74-aa00-12f5a7c49b04",
 "kind": "obligation",
 "title": "Closed solvent product and waste containers",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-9901f32affe21d748a0012f5",
   "versionId": "",
   "versionStart": "2006-08-01",
   "versionEnd": "",
   "quote": "§ 4. Recipiënten die oplosmiddelhoudende producten of afval bevatten, moeten goed gesloten worden be­waard. Schoonmaak­doeken die doordrenkt zijn met organische oplosmiddelen moeten na gebruik in ge­slo­ten containers worden bewaard."
  }
 ],
 "actor": {
  "text": "Operator holding solvent-containing products, waste or used solvent-soaked cloths",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Keep product and waste receptacles tightly closed and used solvent-soaked cleaning cloths in closed containers.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."
 ]
}
```

### flemish-vlarem-ii-1995 p-e8fd0bb3bf80e4140e548aa2 (context)

```text
§ 3. Testen van het spuitpistool en proefspuiten na het schoonmaken moet worden uitgevoerd in de schoon­maakma­chine die een afzuiging bevat, of in een aparte ruimte die ook voorzien is van een afzui­ging.
Bovendien moet een recipiënt worden aangebracht om de verspoten bedekkings- of schoonmaakmiddelen op te vangen.
```

### flemish-vlarem-ii-1995 p-9901f32affe21d748a0012f5 (cited)

```text
§ 4. Recipiënten die oplosmiddelhoudende producten of afval bevatten, moeten goed gesloten worden be­waard. Schoonmaak­doeken die doordrenkt zijn met organische oplosmiddelen moeten na gebruik in ge­slo­ten containers worden bewaard.
```

### flemish-vlarem-ii-1995 p-81b839c1d1da40997a500fe9 (context)

```text
§ 5. Washprimers op basis van organische oplosmid­de­len mogen enkel worden gebruikt als ze noodzake­lijk zijn voor de aanhechting van opeenvolgende lagen op blote metalen, op aluminium, zinkplaat of gegalvani­seerde metalen. Het gebruik van zulke washprimers moet worden be­perkt tot ten hoogste 5 volumepercent van alle bedekkingsmiddelen, uitge­zon­derd wanneer beitsprimer wordt aangebracht als eerste laag op alu­minium en uitgezon­derd voor voer­tuigen met een massa die groter is dan 3,5 ton.
```

