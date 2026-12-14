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
  "seconds": 7.7,
  "detail": "run by the remote factory executor at 0a18e46e886925aaea29efdfad387af7dbdee122"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.1,
  "detail": "run by the remote factory executor at 0a18e46e886925aaea29efdfad387af7dbdee122"
 }
]
```

## lk-81b839c1-d1da-4099-aa50-0fe9a7c49b05

- inputSha256: `58cef80c1fd7365c3a749d51f53a6147bda8db8b6f1cabfbf5555fbf0e2cb9e6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-81b839c1-d1da-4099-aa50-0fe9a7c49b05",
 "kind": "threshold",
 "title": "Archived organic solvent washprimer restrictions",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-81b839c1d1da40997a500fe9",
   "versionId": "",
   "versionStart": "2006-08-01",
   "versionEnd": "",
   "quote": "§ 5. Washprimers op basis van organische oplosmid­de­len mogen enkel worden gebruikt als ze noodzake­lijk zijn voor de aanhechting van opeenvolgende lagen op blote metalen, op aluminium, zinkplaat of gegalvani­seerde metalen. Het gebruik van zulke washprimers moet worden be­perkt tot ten hoogste 5 volumepercent van alle bedekkingsmiddelen, uitge­zon­derd wanneer beitsprimer wordt aangebracht als eerste laag op alu­minium en uitgezon­derd voor voer­tuigen met een massa die groter is dan 3,5 ton."
  }
 ],
 "actor": {
  "text": "Operator using organic-solvent-based washprimers",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Use washprimers only when necessary for adhesion of successive coats on the listed bare metals, aluminium, zinc sheet or galvanized metals.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Restricted to necessary adhesion.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Etch primer as first layer on aluminium; vehicles with mass greater than 3.5 tonnes.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "Maximum 5 volume percent of all coating materials.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."
 ]
}
```

### flemish-vlarem-ii-1995 p-9901f32affe21d748a0012f5 (context)

```text
§ 4. Recipiënten die oplosmiddelhoudende producten of afval bevatten, moeten goed gesloten worden be­waard. Schoonmaak­doeken die doordrenkt zijn met organische oplosmiddelen moeten na gebruik in ge­slo­ten containers worden bewaard.
```

### flemish-vlarem-ii-1995 p-81b839c1d1da40997a500fe9 (cited)

```text
§ 5. Washprimers op basis van organische oplosmid­de­len mogen enkel worden gebruikt als ze noodzake­lijk zijn voor de aanhechting van opeenvolgende lagen op blote metalen, op aluminium, zinkplaat of gegalvani­seerde metalen. Het gebruik van zulke washprimers moet worden be­perkt tot ten hoogste 5 volumepercent van alle bedekkingsmiddelen, uitge­zon­derd wanneer beitsprimer wordt aangebracht als eerste laag op alu­minium en uitgezon­derd voor voer­tuigen met een massa die groter is dan 3,5 ton.
```

### flemish-vlarem-ii-1995 p-b31c1f705e8d840ec5d0accc (context)

```text
ART. 5.51.2.2. (vanaf 2006-08-01)
De gebruiker moet een bioveilig­heidsco­ördinator aanwijzen. De bioveiligheidsco­­­­­­­­­­­­­­­­­­­­­­­­­rdi­nator moet over de nodige bekwaamheden be­schikken om zijn taak uit te voeren en in het bijzon­der moet hij ervaring opgedaan hebben op het gebied van ingeperkt gebruik van GGO's en/of pathogene orga­nismen. De bioveilig­heidscoördinator moet over de nodige tijd en middelen beschikken om zijn taak uit te voeren.
De bioveiligheidscoördinator heeft de supervisie over de risico-evaluatie van het ingeperkt gebruik dat door de gebruikers uit­gevoerd wordt en hij coördineert de kennisgevingen of toelatingsaanvragen die in dit hoofd­stuk zijn omschreven.
Daarnaast heeft de bioveiligheidscoördinator nog als taak:
1° de opleiding te verzorgen van de personeelsleden die betrokken zijn bij het ingeperkt gebruik;
2° voor het afvalbeheer te zorgen;
3° erop toe te zien dat alle nodige maatregelen wor­den genomen als er zich een ongeval voordoet;
4° te waken over een kwaliteitsvolle registratie van de gegevens m.b.t. de gebruikte ggo's en of patho­genen;
5° toezicht te houden op de wijze van opslag van GGO's en/of pathogene organismen, het intern trans­port en de ontsmetting van de lokalen;
6° bedrijfsinspecties te organiseren en eraan deel te nemen;
7° te waken over het onderhoud en de controle van de apparatuur;
8° in het algemeen de bioveiligheid van de inrichting te verzekeren;
9° aan de gebruikers de nodige ondersteuning te bie­den;
10° supervisie te houden over het samenstellen van de
bioveiligheidsdossiers.
```

## lk-6dceb359-6d94-45eb-be46-82adb8d51c00

- inputSha256: `7d1e62aba25b007022b0f86cb0ebca6bb51a736f9f472c3bfb93354962268494`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-6dceb359-6d94-45eb-be46-82adb8d51c00",
 "kind": "exception",
 "title": "Archived installation distance rules and permit exception",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-6dceb3596d9425eb3e4682ad",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "[De afstandsregels vermeld in artikel 5.30.0.2, § 1, 2°, zijn van toepassing, tenzij anders bepaald in de vergunning. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003)]"
  }
 ],
 "actor": {
  "text": "Operator of installation within article 5.30.1.2 scope",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Apply the distances in article 5.30.0.2 §1 2°.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Permit may provide otherwise.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."
 ]
}
```

### flemish-vlarem-ii-1995 p-c05e259734733020e3ca5643 (context)

```text
ART. 5.29.0.2. (vanaf )
Bij de behandeling van stuivende stof­fen, die door hun aard, korrel­grootte of specifie­ke eigen­schappen aanleiding zouden kunnen geven tot stofex­plosies dienen de nodige voor­zieningen getrof­fen om het ontstaan van stofexplosies te verhinderen of de even­tuele gevolgen ervan te beperken tot de bedrijfs­grens, en de voortplanting ervan naar andere delen van de installatie te beletten.
```

### flemish-vlarem-ii-1995 p-6dceb3596d9425eb3e4682ad (cited)

```text
ART. 5.30.1.2. (vanaf )
[De afstandsregels vermeld in artikel 5.30.0.2, § 1, 2°, zijn van toepassing, tenzij anders bepaald in de vergunning. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003)]
```

### flemish-vlarem-ii-1995 p-6f11dbeca1cf713857882727 (context)

```text
ART. 5.32.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtin­gen bedoeld in rubriek 32 van de inde­lingslijst.
```

## lk-77af8bae-1566-44b4-b304-d689b8d51c01

- inputSha256: `5483048774cf22199d6c936a6e7864ab23d9fd47b77e8b0546945d2014b085b0`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-77af8bae-1566-44b4-b304-d689b8d51c01",
 "kind": "obligation",
 "title": "Noise prevention for halls",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-77af8bae1566e4b42304d689",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Onvermin­derd de bepalingen van hoofdstuk 4.5. dienen de nodige maatre­gelen getroffen om te belet­ten dat het gerucht dat uit de zaal voortkomt de buren kan hin­deren."
  }
 ],
 "actor": {
  "text": "Operator of hall within article 5.32.3.9 scope",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Take measures to prevent noise from the hall disturbing neighbours.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Without prejudice to chapter 4.5.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."
 ]
}
```

### flemish-vlarem-ii-1995 p-6f11dbeca1cf713857882727 (context)

```text
ART. 5.32.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtin­gen bedoeld in rubriek 32 van de inde­lingslijst.
```

### flemish-vlarem-ii-1995 p-77af8bae1566e4b42304d689 (cited)

```text
ART. 5.32.3.9. (vanaf )
Maatregelen tegen lawaai
Onvermin­derd de bepalingen van hoofdstuk 4.5. dienen de nodige maatre­gelen getroffen om te belet­ten dat het gerucht dat uit de zaal voortkomt de buren kan hin­deren.
```

### flemish-vlarem-ii-1995 p-53fc571570c220c1f8f84a0f (context)

```text
ART. 5.32.6.1. (vanaf )
De bepalingen van deze afdeling zijn van toepas­sing op de inrich­tin­gen bedoeld in subru­briek 32.6 van de indelingslijst.
```

## lk-220ba3ed-d12c-4a32-bfa0-17a2b8d51c02

- inputSha256: `412d3eca7865d50dd50ce65e0413b72e22e9c80a86bbcb453d9775149ad175bb`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-220ba3ed-d12c-4a32-bfa0-17a2b8d51c02",
 "kind": "prohibition",
 "title": "Archived model aircraft ban in designated nature and forest areas",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-220ba3edd12c3a323fa017a2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Alle activiteiten met modelvlieg­tuigen zijn ­verboden in na­tuur- en bosgebieden zoals be­doeld in het ko­ninklijk besluit van 28 december 1972 betreffen­de de inrichting en de toepas­sing van de ontwerp-ge­west­plannen en gewestplannen, in het bosdecreet van 13 juli 1990 en in de wet van 12 juli 1973 op het na­tuur­behoud."
  }
 ],
 "actor": {
  "text": "Party operating model aircraft",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Do not operate model aircraft in the nature and forest areas defined in the cited instruments.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."
 ]
}
```

### flemish-vlarem-ii-1995 p-53fc571570c220c1f8f84a0f (context)

```text
ART. 5.32.6.1. (vanaf )
De bepalingen van deze afdeling zijn van toepas­sing op de inrich­tin­gen bedoeld in subru­briek 32.6 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-220ba3edd12c3a323fa017a2 (cited)

```text
ART. 5.32.6.3. (vanaf )
Alle activiteiten met modelvlieg­tuigen zijn ­verboden in na­tuur- en bosgebieden zoals be­doeld in het ko­ninklijk besluit van 28 december 1972 betreffen­de de inrichting en de toepas­sing van de ontwerp-ge­west­plannen en gewestplannen, in het bosdecreet van 13 juli 1990 en in de wet van 12 juli 1973 op het na­tuur­behoud.
```

### flemish-vlarem-ii-1995 p-31a049f4069572aeab43f106 (context)

```text
ART. 5.33.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtin­gen bedoeld in rubriek 33 van de inde­lingslijst.
```

## lk-12bff5a6-3d0f-468c-b815-4a56b8d51c03

- inputSha256: `3d36e3bb8a7c491431debdc02c6f5dcd1eb9a5955e8c3aeab788998a1f8ad8ac`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-12bff5a6-3d0f-468c-b815-4a56b8d51c03",
 "kind": "deadline",
 "title": "OVAM landfill derogation permits reporting",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-12bff5a63d0fd68cf8154a56",
   "versionId": "",
   "versionStart": "2006-08-01",
   "versionEnd": "",
   "quote": "Overeenkomstig de Beschikking van de Raad 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen, en meer bepaald punt 2 van de bijlage ervan, stelt de OVAM jaarlijks een verslag op over het aantal vergunningen die krachtens de bepalingen van artikel 5.2.4.1.6, § 2, zijn afgegeven."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-12bff5a63d0fd68cf8154a56",
   "versionId": "",
   "versionStart": "2006-08-01",
   "versionEnd": "",
   "quote": "Die verslagen worden om de drie jaar door de OVAM via de geëigende kanalen aan de Europese Commissie toegezonden als onderdeel van de rapportage bedoeld in artikel 2.7.1.1."
  }
 ],
 "actor": {
  "text": "OVAM",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Prepare a report on permits issued under article 5.2.4.1.6 §2 and transmit reports to the European Commission through the appropriate channels.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Report annually; transmit every three years.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."
 ]
}
```

### flemish-vlarem-ii-1995 p-e8341ff4854a270e65b9cc72 (context)

```text
ART. 7.3.0.4. (vanaf )
De Vlaamse minister is belast met de uit­voe­ring van dit be­sluit.
```

### flemish-vlarem-ii-1995 p-12bff5a63d0fd68cf8154a56 (cited)

```text
ART. 2.7.1.2. (vanaf 2006-08-01)
Overeenkomstig de Beschikking van de Raad 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen, en meer bepaald punt 2 van de bijlage ervan, stelt de OVAM jaarlijks een verslag op over het aantal vergunningen die krachtens de bepalingen van artikel 5.2.4.1.6, § 2, zijn afgegeven.
Die verslagen worden om de drie jaar door de OVAM via de geëigende kanalen aan de Europese Commissie toegezonden als onderdeel van de rapportage bedoeld in artikel 2.7.1.1.
```

### flemish-vlarem-ii-1995 p-06108d05439a19ec28b4557b (context)

```text
ART. 5.2.2.4.3. (vanaf 2006-08-01)
Het ingezamelde asbestcementafval of andere asbesthoudende afval waarin asbest in gebonden vorm aanwezig is, dient gescheiden van de rest van het bouw- en sloopafval te worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen.
```

