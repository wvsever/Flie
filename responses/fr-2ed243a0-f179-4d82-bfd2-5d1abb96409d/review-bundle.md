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
  "detail": "run by the remote factory executor at 987ad5b2897aca43aa2312251104ed932557e71b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.4,
  "detail": "run by the remote factory executor at 987ad5b2897aca43aa2312251104ed932557e71b"
 }
]
```

## lk-91c3a7d2-8b64-4e51-9a72-3f6b2d8c105e

- inputSha256: `158da273e77e0e7118d1d68661d682d94165b9c17780e7025ae6a0d187cf3fbf`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-91c3a7d2-8b64-4e51-9a72-3f6b2d8c105e",
 "kind": "obligation",
 "title": "Historical VLAREM II art. 2.5.2.3.8: VMM public notification of exceeded air-quality thresholds (repealed 11 December 2026)",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-bd2bda677717f700e44e5191",
   "versionId": "",
   "versionStart": "2011-02-24",
   "versionEnd": "2026-12-10",
   "quote": "Als de informatiedrempel, vermeld in bijlage 2.5.3.12, of een van de alarmdrempels, vermeld in bijlage 2.5.3.12, overschreden worden, neemt de Vlaamse Milieumaatschappij de nodige stappen om de bevolking via de radio, televisie, kranten of het internet daarover in te lichten."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01",
   "sourceSha256": "2e85b545ac33a24b4d6c681ba9a01021047b8abdcf256e86823bb11d1c76594c",
   "passageId": "p-b84883c749fbaf0495b9bd11",
   "versionId": "",
   "versionStart": "2026-12-11",
   "versionEnd": "",
   "quote": "De artikelen 2.5.2.3.7, 2.5.2.3.8, 2.5.2.3.9, 2.5.2.3.10 en 2.5.2.3.11 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, worden opgeheven."
  }
 ],
 "actor": {
  "text": "Vlaamse Milieumaatschappij",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Take the necessary steps to inform the population via radio, television, newspapers or internet.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Information threshold or an alarm threshold in annex 2.5.3.12 is exceeded.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "This former obligation ceased to apply on 11 December 2026, following repeal by article 19 of the decree of 1 October 2026.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Historical article 2.5.2.3.8 in the archive, publisher version 24 February 2011 to 10 December 2026. Article 19 of the decree of 1 October 2026 repeals it from 11 December 2026. Article 16 replaces article 2.5.2.3.4 with current notification provisions, including applicable forecasts and changed annex references. The successor is not part of this historical claim.",
  "Public authority duty, not a contractor obligation. The thresholds, annexes and Commission reporting were not independently assessed here. No executable rule; retain for historical retrieval only."
 ],
 "authorityType": "LEGISLATION",
 "lifecycle": {
  "state": "HISTORICAL",
  "reason": "Article 2.5.2.3.8 repealed from 11 December 2026 by article 19 of the decree of 1 October 2026. Preserve historical evidence; current public notification is addressed by article 2.5.2.3.4."
 },
 "legalValidity": {
  "applicationUntil": {
   "status": "KNOWN",
   "value": "2026-12-11",
   "evidenceIds": [
    "e2"
   ],
   "note": "Exclusive end; repeal confirmed by the amending decree, dated archive and publisher."
  },
  "repeal": {
   "status": "KNOWN",
   "value": "2026-12-11",
   "evidenceIds": [
    "e2"
   ]
  },
  "verifiedOn": "2026-12-14"
 },
 "applicability": {
  "status": "VERIFIED",
  "jurisdiction": "BE-VLG",
  "actors": [
   "Vlaamse Milieumaatschappij"
  ],
  "activities": [
   "Historical air-quality public notification"
  ],
  "evidenceIds": [
   "e1",
   "e2"
  ],
  "limits": "Historical public authority duty only; not a current construction company or contractor obligation."
 },
 "coverage": {
  "context": {
   "status": "PARTIAL",
   "justification": "Former wording and express repeal checked; successor article identified but no successor proposition or annex claim asserted.",
   "passageIds": [
    "p-bd2bda677717f700e44e5191",
    "p-b84883c749fbaf0495b9bd11",
    "p-bad8a3ae7c5c11de6a9bec25"
   ]
  }
 }
}
```

### flemish-vlarem-ii-1995 p-79995157335b3f45cfe0f06f (context)

```text
ART. 2.5.2.3.7. (vanaf 2011-02-24 tot 2026-12-10)
In zones en agglomeraties waar de ozonniveaus aan de langetermijndoelstellingen beantwoorden, worden de nodige maatregelen genomen om die niveaus beneden de langetermijndoelstellingen te houden, voor zover factoren zoals de grensoverschrijdende aard van ozonverontreiniging en de meteorologische omstandigheden dat toelaten, en wordt door het nemen van evenredige maatregelen de best mogelijke luchtkwaliteit in stand gehouden die verenigbaar is met duurzame ontwikkeling, en een hoog niveau van bescherming van de menselijke gezondheid en van het milieu.
```

### flemish-vlarem-ii-1995 p-bd2bda677717f700e44e5191 (cited)

```text
ART. 2.5.2.3.8. (vanaf 2011-02-24 tot 2026-12-10)
Als de informatiedrempel, vermeld in bijlage 2.5.3.12, of een van de alarmdrempels, vermeld in bijlage 2.5.3.12, overschreden worden, neemt de Vlaamse Milieumaatschappij de nodige stappen om de bevolking via de radio, televisie, kranten of het internet daarover in te lichten.
Aan de Europese Commissie worden door de Vlaamse Milieumaatschappij, via de geëigende kanalen, op voorlopige basis gegevens meegedeeld over de geregistreerde niveaus en de duur van de periodes waarin de alarmdrempel of de informatiedrempel is overschreden.
```

### flemish-vlarem-ii-1995 p-88cad14498eff7aeeee62c24 (context)

```text
ART. 2.5.2.3.9. (vanaf 2011-02-24 tot 2026-12-10)
De Vlaamse Milieumaatschappij verstrekt, via de geëigende kanalen, aan de Europese Commissie voor een bepaald jaar een lijst van zones en agglomeraties waar overschrijdingen van grenswaarden voor een bepaalde verontreinigende stof toe te schrijven zijn aan natuurlijke bronnen. Daarbij worden gegevens verstrekt over de concentraties en bronnen en het bewijsmateriaal dat aantoont dat de overschrijdingen aan natuurlijke bronnen zijn toe te schrijven.
Als de Europese Commissie overeenkomstig lid 1 in kennis is gesteld van een aan natuurlijke bronnen toe te schrijven overschrijding, wordt die overschrijding niet beschouwd als een overschrijding in de zin van deze afdeling.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-fd32e1b8adcf9b0c9c06a273 (context)

```text
Artikel 2.5.2.3.6 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:
“Art. 2.5.2.3.6. De Vlaamse Milieumaatschappij mag voor een bepaald jaar zones aangeven waar de grenswaarden worden overschreden door concentraties van PM10 in de lucht die toe te schrijven zijn aan de opwerveling van deeltjes door zand en zout op de wegen te strooien in de winter.
De Vlaamse Milieumaatschappij bezorgt de Europese Commissie een lijst van de zones, vermeld in het eerste lid, samen met informatie over de PM10concentraties en -bronnen, die in die zones aanwezig zijn.
De Vlaamse Milieumaatschappij levert ook de bewijzen dat die overschrijdingen veroorzaakt zijn door dergelijke opgewervelde deeltjes, en dat in redelijke mate is geprobeerd om die concentraties te verlagen.
Met behoud van de toepassing van artikel 2.5.2.3.5, wordt voor de zones, vermeld in het eerste lid, het luchtkwaliteitsplan, vermeld in artikel 2.5.2.4.1, alleen vastgesteld als de overschrijdingen zijn toe te schrijven aan andere PM10bronnen dan het strooien van zand en zout op de wegen in de winter.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-b84883c749fbaf0495b9bd11 (cited)

```text
ART 19. (vanaf 2026-12-11)
De artikelen 2.5.2.3.7, 2.5.2.3.8, 2.5.2.3.9, 2.5.2.3.10 en 2.5.2.3.11 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, worden opgeheven.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-454b7cd961405f4b8447c912 (context)

```text
ART 20. (vanaf 2026-12-11)
```

## lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a001

- inputSha256: `261db2a1e8ed165dfb21b3aeed52cd16edca4a64d9e5948266d8db9a43460b84`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a001",
 "kind": "obligation",
 "title": "VLAREM II art. 5.15.0.3: ventilation of garages and repair workshops within rubric 15",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-666de531f7cab816edf1e7c0",
   "versionId": "",
   "versionStart": "2012-03-31",
   "versionEnd": "",
   "quote": "De garages en herstellingswerkplaatsen worden doeltreffend verlucht zodat de atmosfeer er nooit giftig of ontplofbaar kan worden."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-f6be92769453c9643f4fb0e2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst."
  }
 ],
 "actor": {
  "text": "Operator of a covered garage or repair workshop.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Ensure effective ventilation so the atmosphere cannot become toxic or explosive.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "The establishment falls within rubric 15 of the classification list (article 5.15.0.1).",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Article 5.15.0.3 and chapter scope in article 5.15.0.1 are unchanged between the original archive and the dated 10 December 2026 consolidation. Publisher date of article 5.15.0.3: 31 March 2012; scope heading undated. The complete classification list, permit conditions and possible derogations still need establishment for individual installations.",
  "Negative scenario: a construction business that merely owns vehicles but does not operate a garage or repair workshop covered by rubric 15 is not shown to fall under this specific claim. Do not infer a general site duty or an executable compliance rule."
 ],
 "authorityType": "LEGISLATION",
 "applicability": {
  "status": "PARTIAL",
  "jurisdiction": "BE-VLG",
  "actors": [
   "Operator of a covered garage or repair workshop"
  ],
  "activities": [
   "Garage or repair workshop within rubric 15"
  ],
  "evidenceIds": [
   "e1",
   "e2"
  ],
  "limits": "Classification must be established separately under annex 1 and actual activities; merely owning vehicles or parking at a construction site does not by itself establish the specific garage/repair workshop trigger."
 },
 "coverage": {
  "context": {
   "status": "PARTIAL",
   "justification": "Both versions of article 5.15.0.3 and article 5.15.0.1 read; annex classification and permits not fully verified.",
   "passageIds": [
    "p-666de531f7cab816edf1e7c0",
    "p-f6be92769453c9643f4fb0e2",
    "p-df10ace3c783eea94cefbbb0",
    "p-8bda3d9fd61447cc79ca1c18"
   ]
  },
  "annexes": {
   "status": "PARTIAL",
   "justification": "Rubric 15 is the scope reference; classification rows and installation facts must be checked."
  }
 }
}
```

### flemish-vlarem-ii-1995 p-9f8b6dc7f0493ad91ad1f613 (context)

```text
ART. 5.2.7.3. (vanaf 2012-03-31)
Krengen die een implantaat dragen dat werkt op een batterij, worden niet begraven voor de batterij verwijderd is.
Krengen die gebalsemd zijn of het voorwerp hebben uitgemaakt van thanatopraxie, worden niet begraven.
Als krengen worden begraven in een krengomhulsel, voldoet dat krengomhulsel aan de voorwaarden, vermeld in het besluit van de Vlaamse Regering van 21 oktober 2005 tot bepaling van de voorwaarden waaraan een doodskist of een ander lijkomhulsel moet beantwoorden.
Bij het begraven van krengen worden geen toxische of niet biologisch afbreekbare stoffen mee begraven.
Krengen worden niet dichter dan op 60 cm afstand naast elkaar begraven.
Er worden ten hoogste drie krengen boven elkaar begraven op voorwaarde dat boven ieder kreng minstens een laag grond van ten minste 30 cm dikte wordt aangebracht. Boven het bovenste kreng bevindt zich een laag grond van ten minste 65 cm.
Een kreng wordt begraven voor minstens tien jaar. De exploitant is verantwoordelijk voor de verwijdering of verwerking van de opgegraven en onverteerde resten.
Dierenbegraafplaatsen waar niet langer dieren begraven worden, worden in de staat gelaten waarin ze zich bevinden, gedurende ten minste tien jaar na de laatste begraving.
De stopzetting van de activiteit wordt door de exploitant meegedeeld aan de vergunningverlenende overheid.
```

### flemish-vlarem-ii-1995 p-666de531f7cab816edf1e7c0 (cited)

```text
ART. 5.15.0.3. (vanaf 2012-03-31)
De garages en herstellingswerkplaatsen worden doeltreffend verlucht zodat de atmosfeer er nooit giftig of ontplofbaar kan worden. De nodige maatregelen worden getroffen als er brandstofdampen kunnen vrijkomen.
```

### flemish-vlarem-ii-1995 p-518f4b550d537e941241c166 (context)

```text
ART. 5.16.4.1.2. (vanaf 2012-03-31)
```

### flemish-vlarem-ii-1995 p-f9fa26506596a8e69f35bbed (context)

```text
§ 3. De verbodsbepalingen van § 2 gelden niet voor bestaande inrichtingen of gedeelten ervan.
```

### flemish-vlarem-ii-1995 p-f6be92769453c9643f4fb0e2 (cited)

```text
ART. 5.15.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

## lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a002

- inputSha256: `3a416d35aa9cdefa7f4c22d0eb1c8d6c4f3133c420cc3e35260155c3fdfbc2c0`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a002",
 "kind": "obligation",
 "title": "VLAREM II art. 5.15.0.3: precautions where fuel vapours may be released in garages and repair workshops within rubric 15",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-666de531f7cab816edf1e7c0",
   "versionId": "",
   "versionStart": "2012-03-31",
   "versionEnd": "",
   "quote": "De nodige maatregelen worden getroffen als er brandstofdampen kunnen vrijkomen."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-f6be92769453c9643f4fb0e2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst."
  }
 ],
 "actor": {
  "text": "Operator of a covered garage or repair workshop.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Take necessary precautions.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "The establishment falls within rubric 15 of the classification list (article 5.15.0.1).",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Fuel vapours may be released.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Article 5.15.0.3 and chapter scope in article 5.15.0.1 are unchanged between the original archive and the dated 10 December 2026 consolidation. Publisher date of article 5.15.0.3: 31 March 2012; scope heading undated. The complete classification list, permit conditions and possible derogations still need establishment for individual installations.",
  "Negative scenario: a construction business that merely owns vehicles but does not operate a garage or repair workshop covered by rubric 15 is not shown to fall under this specific claim. Do not infer a general site duty or an executable compliance rule."
 ],
 "authorityType": "LEGISLATION",
 "applicability": {
  "status": "PARTIAL",
  "jurisdiction": "BE-VLG",
  "actors": [
   "Operator of a covered garage or repair workshop"
  ],
  "activities": [
   "Garage or repair workshop within rubric 15"
  ],
  "evidenceIds": [
   "e1",
   "e2"
  ],
  "limits": "Classification must be established separately under annex 1 and actual activities; merely owning vehicles or parking at a construction site does not by itself establish the specific garage/repair workshop trigger."
 },
 "coverage": {
  "context": {
   "status": "PARTIAL",
   "justification": "Both versions of article 5.15.0.3 and article 5.15.0.1 read; annex classification and permits not fully verified.",
   "passageIds": [
    "p-666de531f7cab816edf1e7c0",
    "p-f6be92769453c9643f4fb0e2",
    "p-df10ace3c783eea94cefbbb0",
    "p-8bda3d9fd61447cc79ca1c18"
   ]
  },
  "annexes": {
   "status": "PARTIAL",
   "justification": "Rubric 15 is the scope reference; classification rows and installation facts must be checked."
  }
 }
}
```

### flemish-vlarem-ii-1995 p-9f8b6dc7f0493ad91ad1f613 (context)

```text
ART. 5.2.7.3. (vanaf 2012-03-31)
Krengen die een implantaat dragen dat werkt op een batterij, worden niet begraven voor de batterij verwijderd is.
Krengen die gebalsemd zijn of het voorwerp hebben uitgemaakt van thanatopraxie, worden niet begraven.
Als krengen worden begraven in een krengomhulsel, voldoet dat krengomhulsel aan de voorwaarden, vermeld in het besluit van de Vlaamse Regering van 21 oktober 2005 tot bepaling van de voorwaarden waaraan een doodskist of een ander lijkomhulsel moet beantwoorden.
Bij het begraven van krengen worden geen toxische of niet biologisch afbreekbare stoffen mee begraven.
Krengen worden niet dichter dan op 60 cm afstand naast elkaar begraven.
Er worden ten hoogste drie krengen boven elkaar begraven op voorwaarde dat boven ieder kreng minstens een laag grond van ten minste 30 cm dikte wordt aangebracht. Boven het bovenste kreng bevindt zich een laag grond van ten minste 65 cm.
Een kreng wordt begraven voor minstens tien jaar. De exploitant is verantwoordelijk voor de verwijdering of verwerking van de opgegraven en onverteerde resten.
Dierenbegraafplaatsen waar niet langer dieren begraven worden, worden in de staat gelaten waarin ze zich bevinden, gedurende ten minste tien jaar na de laatste begraving.
De stopzetting van de activiteit wordt door de exploitant meegedeeld aan de vergunningverlenende overheid.
```

### flemish-vlarem-ii-1995 p-666de531f7cab816edf1e7c0 (cited)

```text
ART. 5.15.0.3. (vanaf 2012-03-31)
De garages en herstellingswerkplaatsen worden doeltreffend verlucht zodat de atmosfeer er nooit giftig of ontplofbaar kan worden. De nodige maatregelen worden getroffen als er brandstofdampen kunnen vrijkomen.
```

### flemish-vlarem-ii-1995 p-518f4b550d537e941241c166 (context)

```text
ART. 5.16.4.1.2. (vanaf 2012-03-31)
```

### flemish-vlarem-ii-1995 p-f9fa26506596a8e69f35bbed (context)

```text
§ 3. De verbodsbepalingen van § 2 gelden niet voor bestaande inrichtingen of gedeelten ervan.
```

### flemish-vlarem-ii-1995 p-f6be92769453c9643f4fb0e2 (cited)

```text
ART. 5.15.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

## lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a003

- inputSha256: `12696b13ac239f62bff460af8ab032e4dfdea60ea941c6d4bbaa374077a7b106`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a003",
 "kind": "prohibition",
 "title": "VLAREM II art. 5.29.0.10: hexachloroethane prohibition in covered non-ferrous metal production or treatment",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-73511c0151f7843b3dcfd0b1",
   "versionId": "",
   "versionStart": "2012-03-31",
   "versionEnd": "",
   "quote": "Het gebruik van hexachloorethaan (HCE) is verboden bij de productie of de behandeling van non-ferrometalen."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-6f775a7b1c80c98cd68b276e",
   "versionId": "",
   "versionStart": "2013-09-20",
   "versionEnd": "",
   "quote": "De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in subru-briek 20.2 en rubriek 29 van de indelingslijst."
  }
 ],
 "actor": {
  "text": "Operator of a covered non-ferrous metal production or treatment activity.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Do not use hexachloroethane.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Chapter 5.29 applies to establishments in subrubric 20.2 or rubric 29; the specific prohibition concerns production or treatment of non-ferrous metals.",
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
  "Article 5.29.0.10 (publisher version from 31 March 2012) and chapter scope in article 5.29.0.1 §1 (version from 20 September 2013) match the dated 10 December 2026 consolidation. Do not extrapolate the combined scope to earlier periods. The annex classification and individual permits still require verification.",
  "Negative scenario: installation of prefabricated metal components without non-ferrous metal production or treatment is not shown to trigger this specific provision. No executable rule."
 ],
 "authorityType": "LEGISLATION",
 "applicability": {
  "status": "PARTIAL",
  "jurisdiction": "BE-VLG",
  "actors": [
   "Operator of covered non-ferrous metal production or treatment"
  ],
  "activities": [
   "Non-ferrous metal production or treatment within subrubric 20.2 or rubric 29"
  ],
  "evidenceIds": [
   "e1",
   "e2"
  ],
  "limits": "Not a general prohibition on use by every construction business; classification and the precise activity are essential."
 },
 "coverage": {
  "context": {
   "status": "PARTIAL",
   "justification": "Specific prohibition and chapter scope compared to dated consolidation; complete annex classification not checked.",
   "passageIds": [
    "p-73511c0151f7843b3dcfd0b1",
    "p-6f775a7b1c80c98cd68b276e",
    "p-73de05a18ac24456060da7fe",
    "p-a7b6b20794d724da4022dbfa"
   ]
  }
 }
}
```

### flemish-vlarem-ii-1995 p-a6e75c48388c77d26a7cede4 (context)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-73511c0151f7843b3dcfd0b1 (cited)

```text
ART. 5.29.0.10. (vanaf 2012-03-31)
Gebruik van hexachloorethaan
Het gebruik van hexachloorethaan (HCE) is verboden bij de productie of de behandeling van non-ferrometalen.
```

### flemish-vlarem-ii-1995 p-5ab25b265ec9f7e7ffe9d0f5 (context)

```text
ART. 5.30.0.8. (vanaf 2012-03-31)
Overeenkomstig het koninklijk besluit van 23 oktober 2001 tot beperking van het op de markt brengen en van het gebruik van bepaalde gevaarlijke stoffen en preparaten (asbest) is het gebruik en de productie van asbesthoudende materialen verboden.
```

### flemish-vlarem-ii-1995 p-167dd16973c32b1952423b53 (context)

```text
ART. 5.29.0.1. (vanaf 2013-09-20)
```

### flemish-vlarem-ii-1995 p-6f775a7b1c80c98cd68b276e (cited)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in subru-briek 20.2 en rubriek 29 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f310dbebf20a37d195126ee6 (context)

```text
§ 2. ...
```

## lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a004

- inputSha256: `a1974aaff1c1e03f5d4b2489d3cb45d85c15cb468cf0b4e49d4a7d37fb860f27`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a004",
 "kind": "prohibition",
 "title": "VLAREM II art. 5.30.0.8: use and production of asbestos-containing materials in rubric 30 establishments, subject to chapter scope",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-5ab25b265ec9f7e7ffe9d0f5",
   "versionId": "",
   "versionStart": "2012-03-31",
   "versionEnd": "",
   "quote": "Overeenkomstig het koninklijk besluit van 23 oktober 2001 tot beperking van het op de markt brengen en van het gebruik van bepaalde gevaarlijke stoffen en preparaten (asbest) is het gebruik en de productie van asbesthoudende materialen verboden."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-8dc654b5a70d1805a3779db4",
   "versionId": "",
   "versionStart": "2017-02-23",
   "versionEnd": "",
   "quote": "De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-ffc6fab444f0ddab28846390",
   "versionId": "",
   "versionStart": "2017-02-23",
   "versionEnd": "",
   "quote": "De bepalingen van dit hoofdstuk zijn niet van toepassing op:"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-ffc6fab444f0ddab28846390",
   "versionId": "",
   "versionStart": "2017-02-23",
   "versionEnd": "",
   "quote": "het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-ffc6fab444f0ddab28846390",
   "versionId": "",
   "versionStart": "2017-02-23",
   "versionEnd": "",
   "quote": "het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-ffc6fab444f0ddab28846390",
   "versionId": "",
   "versionStart": "2017-02-23",
   "versionEnd": "",
   "quote": "beton- en mortelmolens."
  },
  {
   "id": "e7",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-57d42c3879418cbfc643f090",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De vervaardiging, het in de handel brengen en het gebruik van deze vezels en van voorwerpen en mengsels waaraan deze vezels opzettelijk zijn toegevoegd, zijn verboden."
  },
  {
   "id": "e8",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-57d42c3879418cbfc643f090",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het gebruik van voorwerpen die de in punt 1 genoemde asbestvezels bevatten en die al vóór 1 januari 2005 geïnstalleerd en/of in bedrijf waren, blijft toegestaan totdat zij worden verwijderd of aan vervanging toe zijn."
  }
 ],
 "actor": {
  "text": "Operator of an establishment covered by rubric 30, subject to chapter exclusions.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Do not use or produce asbestos-containing materials under the sectoral provision, which expressly refers to the royal decree of 23 October 2001.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Rubric 30 establishment under article 5.30.0.1 §1.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Chapter excludes unclassified on-site mechanical mineral-product treatment linked to actual construction, demolition or road works.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  },
  {
   "text": "Chapter excludes unclassified on-site working of marble, natural or artificial stone linked to those works.",
   "evidenceIds": [
    "e3",
    "e5"
   ]
  },
  {
   "text": "Chapter excludes concrete and mortar mixers.",
   "evidenceIds": [
    "e3",
    "e6"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Article 5.30.0.8 and art. 5.30.0.1 §§1–2 are unchanged in the dated 10 December 2026 archive; publisher versions from 31 March 2012 and 23 February 2017 respectively. The combined chapter scope is not extrapolated to earlier dates.",
  "REACH Annex XVII entry 6, points 1 and 2, read in the archived consolidated text; see existing proposition lk-06b6920e-1d54-498f-8bd4-0333c112ab1f. Legacy use before 1 January 2005 is a distinct EU provision, subject to national restrictions; it is not an exception asserted to the regional prohibition. Federal occupational safety, removal and waste rules are separate. The 2001 decree original publication is identified but a digest-bound consolidated source and full cross-reference review remain outstanding.",
  "Negative scenario: unclassified on-site mechanical mineral-product treatment linked to construction, demolition or road works is excluded from chapter 5.30, not from other asbestos legislation. No executable rule."
 ],
 "authorityType": "LEGISLATION",
 "applicability": {
  "status": "PARTIAL",
  "jurisdiction": "BE-VLG",
  "actors": [
   "Operator of an establishment covered by rubric 30"
  ],
  "activities": [
   "Mineral-product establishments within chapter 5.30"
  ],
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8"
  ],
  "limits": "Sectoral prohibition is not the independent EU or federal asbestos regime. REACH entry 6 covers intentionally added fibres and a legacy-use provision; it does not authorize removal or new use. Belgian national restrictions and worker-protection requirements must be assessed separately."
 },
 "unresolvedReferences": [
  {
   "type": "DEPENDS_ON",
   "citation": "Royal decree of 23 October 2001 on asbestos (numac 2001022848)",
   "evidenceIds": [
    "e1"
   ],
   "note": "Article 5.30.0.8 expressly refers to this decree. Original publication identified, but an indexed archived consolidated text and full current applicability were not established in this review; do not infer exemptions or general permission."
  }
 ],
 "coverage": {
  "context": {
   "status": "PARTIAL",
   "justification": "Regional wording, chapter exclusions and REACH entry 6 read; federal cross-reference not closed.",
   "passageIds": [
    "p-5ab25b265ec9f7e7ffe9d0f5",
    "p-8dc654b5a70d1805a3779db4",
    "p-ffc6fab444f0ddab28846390",
    "p-57d42c3879418cbfc643f090"
   ]
  },
  "dependencies": {
   "status": "PARTIAL",
   "justification": "Federal decree and occupational asbestos rules need full archived cross-reference verification."
  }
 }
}
```

### flemish-vlarem-ii-1995 p-73511c0151f7843b3dcfd0b1 (context)

```text
ART. 5.29.0.10. (vanaf 2012-03-31)
Gebruik van hexachloorethaan
Het gebruik van hexachloorethaan (HCE) is verboden bij de productie of de behandeling van non-ferrometalen.
```

### flemish-vlarem-ii-1995 p-5ab25b265ec9f7e7ffe9d0f5 (cited)

```text
ART. 5.30.0.8. (vanaf 2012-03-31)
Overeenkomstig het koninklijk besluit van 23 oktober 2001 tot beperking van het op de markt brengen en van het gebruik van bepaalde gevaarlijke stoffen en preparaten (asbest) is het gebruik en de productie van asbesthoudende materialen verboden.
```

### flemish-vlarem-ii-1995 p-8477da2d232599334686bc95 (context)

```text
ART. 5.30.1.4. (vanaf 2012-03-31)
...
```

### flemish-vlarem-ii-1995 p-50ff4804ab6b4750bdcecfb1 (context)

```text
ART. 5.30.0.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-8dc654b5a70d1805a3779db4 (cited)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-ffc6fab444f0ddab28846390 (context)

```text
§ 2. De bepalingen van dit hoofdstuk zijn niet van toepassing op:
1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;
2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;
3° beton- en mortelmolens.
```

### flemish-vlarem-ii-1995 p-b9242c87a8c046d2b1ec924e (context)

```text
ART. 5.30.2.6. (vanaf 2017-02-23)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is het verwerken van nieuw natuurasfalt Trinidad verboden.
```

### eu-reach-regulation-1907-2006 p-f0bbf8f74fd1c0b2606ad83a (context)

```text
CAS-nr. 126-72-7
1. Mag niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
5. Benzeen
CAS-nr. 71-43-2
EG-nr. 200-753-7
1. Mag niet worden gebruikt in speelgoed of onderdelen van speelgoed indien de concentratie aan vrij benzeen groter is dan 5 mg/kg (0,0005 %) van het gewicht van het stuk speelgoed of onderdeel van het speelgoed.
2. Speelgoed en onderdelen van speelgoed die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
3. Mag niet in de handel worden gebracht of worden gebruikt:
— als stof,
— als bestanddeel van andere stoffen of van mengsels, in een concentratie van 0,1 gewichtsprocent of meer.
4. Punt 3 is echter niet van toepassing op:
a) brandstoffen die onder Richtlijn 98/70/EG vallen;
b) stoffen en mengsels die bestemd zijn om te worden gebruikt in industriële procedés waarbij geen grotere benzeenemissie kan plaatsvinden dan is voorzien in de bestaande wetgeving; ►M33
c) aardgas dat voor consumenten in de handel wordt gebracht, voor zover de concentratie aan benzeen lager blijft dan 0,1 volumeprocent. ◄
6. Asbestvezels
a) Crocidoliet
CAS-nr. 12001-28-4
b) Amosiet
CAS-nr. 12172-73-5
```

### eu-reach-regulation-1907-2006 p-57d42c3879418cbfc643f090 (cited)

```text
c) Anthofylliet
CAS-nr. 77536-67-5
d) Actinoliet
CAS-nr. 77536-66-4
e) Tremoliet
CAS-nr. 77536-68-6
f) Chrysotiel
CAS-nr. 12001-29-5
CAS-nr. 132207-32-0
►M37
1. De vervaardiging, het in de handel brengen en het gebruik van deze vezels en van voorwerpen en mengsels waaraan deze vezels opzettelijk zijn toegevoegd, zijn verboden.
Indien echter voor het gebruik van chrysotiel bevattende diafragma's voor elektrolyse-installaties die op 13 juli 2016 in gebruik waren, vrijstelling was verleend door een lidstaat overeenkomstig de versie van dit punt die tot die datum gold, is de eerste alinea tot 1 juli 2025 niet van toepassing op het gebruik in die installaties van dergelijke diafragma's of uitsluitend voor het onderhoud van dergelijke diafragma's gebruikt chrysotiel, mits dit gebruik plaatsvindt in overeenstemming met de overeenkomstig Richtlijn 2010/75/EU van het Europees Parlement en de Raad (*17) vastgestelde vergunningsvoorwaarden.
Elke downstreamgebruiker die van een dergelijke vrijstelling gebruikmaakt, moet uiterlijk op 31 januari van ieder kalenderjaar aan de lidstaat op het grondgebied waarvan de betrokken elektrolyse-installatie zich bevindt, een verslag toezenden waarin de hoeveelheid chrysotiel wordt vermeld die op grond van de vrijstelling in diafragma's wordt gebruikt. De lidstaat moet een afschrift daarvan aan de Europese Commissie toezenden.
Wanneer een lidstaat met het oog op de bescherming van de gezondheid en veiligheid van werknemers verlangt dat downstreamgebruikers chrysotiel in de lucht monitoren, moeten de resultaten daarvan in dat verslag worden opgenomen. ◄
2. Het gebruik van voorwerpen die de in punt 1 genoemde asbestvezels bevatten en die al vóór 1 januari 2005 geïnstalleerd en/of in bedrijf waren, blijft toegestaan totdat zij worden verwijderd of aan vervanging toe zijn. De lidstaten mogen echter om redenen van gezondheidsbescherming het gebruik van dergelijke voorwerpen beperken, verbieden of aan bepaalde voorwaarden onderwerpen voordat deze worden verwijderd of aan vervanging toe zijn.
De lidstaten mogen het in de handel brengen van voorwerpen in hun geheel die de in punt 1 genoemde asbestvezels bevatten en die al vóór 1 januari 2005 geïnstalleerd en/of in bedrijf waren, toestaan onder bepaalde voorwaarden waardoor een hoog beschermingsniveau voor de menselijke gezondheid gewaarborgd is. De lidstaten delen die nationale maatregelen uiterlijk op 1 juni 2011 aan de Commissie mee. De Commissie maakt deze informatie openbaar.
3. Onverminderd de toepassing van andere communautaire bepalingen betreffende de indeling, verpakking en etikettering van stoffen en mengsels mag het in de handel brengen en het gebruik van voorwerpen die deze vezels bevatten, voor de bovengenoemde uitzonderingen slechts worden toegestaan indien de leveranciers er vóór het in de handel brengen voor zorgen dat deze voorwerpen zijn geëtiketteerd overeenkomstig aanhangsel 7 van deze bijlage.
7. Tris(aziridinyl)fosfineoxide
CAS-nr. 545-55-1
EG-nr. 208-892-5
```

### eu-reach-regulation-1907-2006 p-72b6beb7119c954917e072f6 (context)

```text
1. Mag niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
8. Polybroombifenylen (pbb’s)
CAS-nr. 59536-65-1
1. Mogen niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
9.
a) Panamapoeder
(Quillaja saponaria) en derivaten daarvan die saponinen bevatten
CAS-nr. 68990-67-0
EG-nr. 273-620-4
b) Poeder van de wortels van Helleborus viridis en Helleborus niger
c) Poeder van de wortels van de witte nieswortel (Veratrum album) en de zwarte nieswortel (Veratrum nigrum)
d) Benzidine en/of derivaten daarvan
CAS-nr. 92-87-5
EG-nr. 202-199-1
e) o-Nitrobenzaldehyd
CAS-nr. 552-89-6
EG-nr. 209-025-3
f) Houtstof
```

## lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005

- inputSha256: `0d705500cdb587c82fc8c25f98be82d4914f7eec59939e6795d30fa46efb9f7f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005",
 "kind": "obligation",
 "title": "VLAREM II art. 5.53.6.2.8: stop groundwater extraction for aquifer thermal energy storage if reinjection is impossible",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-156ccb088070e1dec37d9399",
   "versionId": "",
   "versionStart": "2012-03-31",
   "versionEnd": "",
   "quote": "Als de herinjectie van het opgepompte grondwater, al dan niet tijdelijk, niet mogelijk is, wordt het oppompen van het grondwater stopgezet."
  },
  {
   "id": "e2",
   "sourceId": "flemish-environment-technical-update-decree-2011-12-23",
   "sourceSha256": "e7f68d998da0765a5378f6fffc2c0d73552966a639e4441e124a9d70cd1afcbc",
   "passageId": "p-d26e332471a13b3e609ea527",
   "versionId": "",
   "versionStart": "2012-03-31",
   "versionEnd": "",
   "quote": "Grondwaterwinningen voor thermische energieopslag in watervoerende lagen met inbegrip van terugpompingen"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-74a4d3aa84c8c915f402644f",
   "versionId": "",
   "versionStart": "2012-03-31",
   "versionEnd": "",
   "quote": "Voor inrichtingen die voor 1 januari 2012 vergund zijn, gelden de verplichtingen, vermeld in deze onderafdeling, vanaf 1 januari 2015."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-284b0a5087c1acc8ee9a0d63",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."
  }
 ],
 "actor": {
  "text": "Operator of groundwater extraction for thermal energy storage in aquifers, including reinjection, within subsection 5.53.6.2.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Stop pumping groundwater.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Extraction is within subsection 5.53.6.2 for thermal energy storage in aquifers, including reinjection.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Reinjection of the extracted groundwater is impossible, even temporarily.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "For installations permitted before 1 January 2012, the subsection's obligations applied from 1 January 2015.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Article 137 of the decree of 23 December 2011 explicitly gives subsection 5.53.6.2 the thermal-energy-storage scope. Article 5.53.6.2.8 and transitional article 5.53.6.2.10 are present in the dated 10 December 2026 consolidation. The decree of 21 June 2024 amends neighbouring articles 5.53.6.2.1–.3, .5–.7 and .9, not .8 or .10; its relevant changes apply from 8 April 2025.",
  "Negative scenario: ordinary construction dewatering under subrubric 53.2 is not this aquifer thermal energy storage duty. No assertion about its separate reinjection or discharge obligations. Specific permit terms must be checked; no executable rule."
 ],
 "authorityType": "LEGISLATION",
 "applicability": {
  "status": "VERIFIED",
  "jurisdiction": "BE-VLG",
  "actors": [
   "Operator of aquifer thermal energy storage groundwater extraction"
  ],
  "activities": [
   "Thermal energy storage in aquifers, including reinjection"
  ],
  "evidenceIds": [
   "e1",
   "e2",
   "e4"
  ],
  "limits": "Ordinary construction dewatering is regulated in separate subsection 5.53.6.1 under subrubric 53.2. Installation classification and individual permits still require verification."
 },
 "coverage": {
  "context": {
   "status": "PARTIAL",
   "justification": "Amending act scope, separate dewatering subsection, transitional article and dated consolidated text read; full annex classification and permit conditions not assessed.",
   "passageIds": [
    "p-d26e332471a13b3e609ea527",
    "p-156ccb088070e1dec37d9399",
    "p-74a4d3aa84c8c915f402644f",
    "p-284b0a5087c1acc8ee9a0d63",
    "p-254961fb413c4461ed2d8e4b",
    "p-63b61baedf5dbccb89b483dc"
   ]
  }
 }
}
```

### flemish-vlarem-ii-1995 p-c7c14940e11209a1d52d2c93 (context)

```text
ART. 5.53.1.4. (vanaf 2012-03-31)
Het is verboden de inrichtingen, vermeld in rubriek 53 van de indelingslijst, aan te leggen of te exploiteren als ze zich dieper dan 2,5 m onder het maaiveld bevinden en geheel of gedeeltelijk liggen in een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones, tenzij ze noodzakelijk zijn voor de productie van drinkwater.
```

### flemish-vlarem-ii-1995 p-156ccb088070e1dec37d9399 (cited)

```text
ART. 5.53.6.2.8. (vanaf 2012-03-31)
Als de herinjectie van het opgepompte grondwater, al dan niet tijdelijk, niet mogelijk is, wordt het oppompen van het grondwater stopgezet.
```

### flemish-vlarem-ii-1995 p-74a4d3aa84c8c915f402644f (context)

```text
ART. 5.53.6.2.10. (vanaf 2012-03-31)
Voor inrichtingen die voor 1 januari 2012 vergund zijn, gelden de verplichtingen, vermeld in deze onderafdeling, vanaf 1 januari 2015.
```

### flemish-environment-technical-update-decree-2011-12-23 p-7dbbf3ce0b9ecd5981b701fa (context)

```text
ART. 136. (vanaf 2012-03-31)
In artikel 5.53.6.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999, wordt paragraaf 1 opgeheven.
```

### flemish-environment-technical-update-decree-2011-12-23 p-d26e332471a13b3e609ea527 (cited)

```text
ART. 137. (vanaf 2012-03-31)
In hetzelfde besluit wordt onderafdeling 5.53.6.2, die bestaat uit artikel 5.53.6.2.1, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999, vervangen door wat volgt :
« Onderafdeling 5.53.6.2.
Grondwaterwinningen voor thermische energieopslag in watervoerende lagen met inbegrip van terugpompingen
```

### flemish-environment-technical-update-decree-2011-12-23 p-b9850c6b2f1505754dca29ac (context)

```text
Art. 5.53.6.2.1. Elke grondwaterwinning wordt gedimensioneerd, ontworpen en onderhouden volgens een code van goede praktijk.
De inrichtingen, vermeld in rubriek 53.6, 1°, van de indelingslijst en gelegen buiten een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones worden minimaal vijfjaarlijks nagekeken en onderhouden door een deskundige ter zake. De overige inrichtingen, vermeld in rubriek 53.6 van de indelingslijst, worden minimaal tweejaarlijks nagekeken en onderhouden door een deskundige ter zake. Hierbij worden het systeem, de putten en de beveiliging op hun correcte werking nagekeken, alsook de registers van de debieten en indien van toepassing ook de peilen en grondwateranalyses. Eveneens worden alle uitgevoerde of nog uit te voeren werkzaamheden beschreven.
De exploitant houdt hiervan een verslag ter inzage van de toezichthouders.
```

### flemish-vlarem-ii-1995 p-9712dddff44da31f9cc06d2d (context)

```text
ART. 5.55.1. (vanaf 2012-03-31)
...
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

