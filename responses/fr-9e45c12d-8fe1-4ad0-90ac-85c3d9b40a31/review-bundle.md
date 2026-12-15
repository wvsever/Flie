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
  "seconds": 11.3,
  "detail": "run by the remote factory executor at fd8a46e1a6791ef7e2f00dc4037d9fb1a73ee5a8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.6,
  "detail": "run by the remote factory executor at fd8a46e1a6791ef7e2f00dc4037d9fb1a73ee5a8"
 }
]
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

## lk-1ec33937-3aae-4fac-9572-6c731d53ea80

- inputSha256: `fbb1cff42c67f19a384c444fd5938c38fc8031c6ce6eb45ce89d5b006a09f138`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-1ec33937-3aae-4fac-9572-6c731d53ea80",
 "kind": "obligation",
 "title": "VLAREM II art. 6.12.7 and annex 6.12: the executor of the works makes procedures and instructions available to its own staff and third parties' staff for transporting, loading and unloading dusty materials and for demolition, crushing, sandblasting, polishing, grinding, drilling, milling and sawing; they contain at least the relevant elements of annex 6.12 (regular clearing of rubble, wetting, enclosing the dust source, extra care in dry or windy weather, rules for grabs, wheel loaders and trucks, dust hoods, extraction and water for tools)",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-70c0024b3babbd976ae52dc5",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "De uitvoerder van de werken stelt voor het eigen personeel en het personeel van derden procedures en instructies ter beschikking voor het transport, laden en lossen van stuivende stoffen en voor sloopwerken, breekwerken, zandstralen, polijsten, slijpen, boren, frezen en zagen. Die procedures en instructies bevatten minstens de relevante elementen die worden vermeld in bijlage 6.12."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-8c3bc4961222336ccb1fb5e0",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "In overweging te nemen elementen bij het opstellen van procedures en instructies voor de reductie van stofemissies tijdens bouw-, sloop- en infrastructuurwerken die plaats vinden in open lucht en die worden uitgevoerd door een aannemer"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-8c3bc4961222336ccb1fb5e0",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "1° Puin, afkomstig van het breken, zandstralen, polijsten, slijpen, boren, frezen, zagen en slopen, wordt regelmatig opgeruimd. De voorkeur wordt gegeven aan werkmethodes waarbij het produceren, het vrijkomen en het verspreiden van stof wordt beperkt (stofafzuiging, water ...).\n2° Bewerkte delen (voor het breken, zandstralen, polijsten, slijpen, boren, frezen, zagen, slopen ...) worden bevochtigd met een brandslang of met een nevelkanon.\n3° De bron van de stofvorming wordt afgesloten om de verspreiding van stof te beperken.\n4° Tijdens droog weer of bij wind die tot visueel waarneembare stofverspreiding aanleiding geeft, worden handelingen extra omzichtig uitgevoerd om het opwaaien van stof te vermijden."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-851406d9466061975007eb50",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "a) de laadschep wordt niet overladen; er wordt niet boven de zijwanden geladen;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-851406d9466061975007eb50",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "d) wielladers worden zo laag mogelijk en op maximaal 1 meter boven de opslaghoop gelost;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-851406d9466061975007eb50",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "3° Laden en lossen van vrachtwagens :\na) het overladen van de laadbak wordt vermeden;\nb) de belading kan gebeuren onder continue verneveling."
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-030fe5f1abc5bcd896afc365",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "a) de slijpschijf wordt voorzien van een stofkap en stofafzuiging."
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-030fe5f1abc5bcd896afc365",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "stofproductie wordt beperkt door de materialen te zagen onder toevoer van water, waardoor het gevormde stof neerslaat."
  },
  {
   "id": "e9",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-030fe5f1abc5bcd896afc365",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "a) de sloopwerken worden uitgevoerd met een breekhamer die voorzien is van een stofafzuiging;"
  },
  {
   "id": "e10",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-7994c675b60f28b2be8bcd8a",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "De uitvoerder van de werken moet vanaf 1 januari 2017 voldoen aan de verplichtingen, vermeld in artikel 6.12.2. tot en met artikel 6.12.7."
  },
  {
   "id": "e11",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-851406d9466061975007eb50",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "2. de schalen van de grijper worden gesloten bij het hijsen, zwenken en vieren;"
  },
  {
   "id": "e12",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-851406d9466061975007eb50",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "2. boven een storthoop wordt de grijper zo laag mogelijk (< 1-2m) geopend;"
  },
  {
   "id": "e13",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-ba0b0de9b2f5ff9755e3678c",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer."
  }
 ],
 "actor": {
  "text": "The executor of the works.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Make procedures and instructions available to its own staff and to third parties' staff for transporting, loading and unloading dusty materials and for demolition, crushing, sandblasting, polishing, grinding, drilling, milling and sawing.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Chapter 6.12 applies to all outdoor building, demolition and infrastructure works carried out by a contractor (art. 6.12.1).",
   "evidenceIds": [
    "e13"
   ]
  },
  {
   "text": "The procedures and instructions contain at least the relevant elements of annex 6.12, which lists elements 'to be considered' when drawing them up.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  },
  {
   "text": "General elements of the annex: clear rubble regularly and prefer low-dust methods; wet worked parts with a fire hose or mist cannon; enclose the dust source; work with extra care in dry or windy weather.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "Loading elements of the annex: close a grab's shells when hoisting, slewing and lowering and open it as low as possible above a heap (< 1-2 m); do not overload a wheel loader's bucket, unload it as low as possible and at most 1 m above the heap; avoid overloading a truck's body, possibly load under continuous misting.",
   "evidenceIds": [
    "e11",
    "e12",
    "e4",
    "e5",
    "e6"
   ]
  },
  {
   "text": "Tool elements of the annex: dust hood and extraction on grinding discs, sawing with water supply, breakers with dust extraction for demolition.",
   "evidenceIds": [
    "e7",
    "e8",
    "e9"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Applies to the executor from 1 January 2017.",
   "evidenceIds": [
    "e10"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Wheel loaders unload at most 1 metre above the storage heap.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "limitations": [
  "Annex 6.12 elements are to be 'considered'; which are 'relevant' for a given site is the executor's judgement. The form (written, language, how they are made available) is not prescribed in these passages. The annex holds more detail than is quoted here (other rules for grabs and wheel loaders, grinding and milling, drilling, polishing, wetting during demolition).",
  "Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarem-ii-1995 p-5216def3cde0038e31859ab6 (context)

```text
ART 6.12.6. (vanaf 2016-09-05)
Op bouwwerven rijden voertuigen niet sneller dan 20 kilometer per uur, zodat het opwaaien van stof wordt beperkt. Bij wegwerkzaamheden rijden voertuigen met een brutogewicht van 3500 kg of meer niet sneller dan 30 kilometer per uur en voertuigen met een brutogewicht van minder dan 3500 kg niet sneller dan 40 kilometer per uur, zodat het opwaaien van stof wordt beperkt.
```

### flemish-vlarem-ii-1995 p-70c0024b3babbd976ae52dc5 (cited)

```text
ART 6.12.7. (vanaf 2016-09-05)
De uitvoerder van de werken stelt voor het eigen personeel en het personeel van derden procedures en instructies ter beschikking voor het transport, laden en lossen van stuivende stoffen en voor sloopwerken, breekwerken, zandstralen, polijsten, slijpen, boren, frezen en zagen. Die procedures en instructies bevatten minstens de relevante elementen die worden vermeld in bijlage 6.12.
```

### flemish-vlarem-ii-1995 p-7994c675b60f28b2be8bcd8a (context)

```text
ART 6.12.8. (vanaf 2016-09-05)
De uitvoerder van de werken moet vanaf 1 januari 2017 voldoen aan de verplichtingen, vermeld in artikel 6.12.2. tot en met artikel 6.12.7.
BIJLAGE 4.4.3. (vanaf 2016-09-05)
Bijlage 4.4.3 Lucht : meetfrequenties
Parameter | meetfrequentie
algemeen (artikel 4.4.4.1.) | SOx, NOx, totaal stof | zie artikel 4.4.4.1.
de volgende stoffen, bij een massastroom van 0,5g/h of meer : | - benzo(a)pyreen - dibenzo(a,h)antraceen - 2-naftylamine - beryllium en zijn verbindingen - chroom VI-verbindingen, - ethyleenimine | maandelijks
de volgende anorganische stoffen, bij een massastroom van 1 g/h of meer : | - cadmium en zijn verbindingen - kwik en zijn verbindingen - thallium en zijn verbindingen | maandelijks
de volgende stoffen, bij een massastroom per stof van 5 g/h of meer : | - arseentrioxide en arseenpentoxide - arseenzuren en hun zouten - 3,3'-dichloorbenzidine - dimethylsulfaat - nikkel (nikkelmetaal, nikkelsulfide en sulfidische ertsen, nikkeloxide en nikkelcarbonaat, nikkeltetracarbonyl) | maandelijks
de volgende anorganische stoffen, bij een massastroom per stof van 5 g/h of meer : | - arseen en zijn verbindingen, met uitzondering van arseenwaterstof - nikkel en zijn verbindingen - seleen en zijn verbindingen | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 10 g/h of meer : | - arseenwaterstof -chloorcyaan - fosgeen - fosforwaterstof | maandelijks
de volgende stoffen, bij een massastroom per stof van 25 g/h of meer : | - acrylonitril - benzeen - 1,3-butadieen - 1-chloor-2,3-epoxypropaan (epichloorhydrine) - 1,2- dibroomethaan - 1,2-epoxypropaan - ethyleenoxide - hydrazine - vinylchloride | maandelijks
de volgende anorganische stoffen, bij een massastroom per stof van 25 g/h of meer : | - antimoon en zijn verbindingen - lood en zijn verbindingen - chroom en zijn verbindingen - kobalt en zijn verbindingen - gemakkelijk oplosbare cyaniden - gemakkelijk oplosbare fluoriden - koper en zijn verbindingen - mangaan en zijn verbindingen - platina en zijn verbindingen - vanadium en zijn verbindingen - tin en zijn verbindingen | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 50 g/h of meer : | - broom en zijn gasvormige verbindingen - chloorgas - cyaanwaterstof - fluor en zijn gasvormige verbindingen - zwavelwaterstof | maandelijks
de volgende organische stoffen, bij een massastroom per stof van 100 g/h of meer : | - acetaldehyde - acrylzuur - alkylloodverbindingen - aniline - bifenyl - chlooraceetaldehyde - chloorazijnzuur - chloormethaan - a -chloortolueen - 1,2-dichloorbenzeen - 1,2-dichloorethaan - 1,1-dichloorethyleen - dichloorfenolen - di-ethylamine - dimethylamine - 1,4-dioxaan - ethylacrylaat - ethylamine - fenol - formaldehyde - 2-furaldehyde - cresolen - maleïnezuuranhydride - methylacrylaat - 2,4-tolueendi-isocyanaat - mierenzuur - nitrobenzeen -nitrocresolen - nitrofenolen - nitrotoluenen - 2-propenal - pyridine - 1,1,2,2-tetrachloorethaan - tetrachloormethaan - thioalcoholen (mercaptanen) - thio-ethers - o-toluïdine - 1,1,2-trichloorethaan - trichloormethaan - trichloorfenolen - tri-ethylamine - xylenolen (behalve 2,4-xylenol) | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom van 300 g/h of meer : | - gasvormige anorganische chloorverbindingen (met uitzondering van chloorcyanide en chloorgas) | driemaandelijks
de volgende organische stoffen, bij een massastroom per stof van 2000 g/h of meer : | - azijnzuur - 2-butoxyethanol - butyraldehyde - chloorbenzeen - 2-chloor-1,3-butadieen - 2-chloorpropaan - cyclohexanon - 1,4-dichloorbenzeen - 1,1-dichloorethaan - bis(2-ethylhexyl)ftalaat - N,N-dimethylformamide - 2,6-dimethylheptaan-4-on - 2-ethoxyethanol - ethylbenzeen - furfurylalcohol - 2,2'-iminodiethanol - isopropenylbenzeen - isopropylbenzeen - 2-methoxyethanol - methylacetaat - methylcyclohexanon - methylformiaat - methylmethacrylaat - naftaleen - propionaldehyde - propionzuur - styreen - tetrachloorethyleen - tetrahydrofuraan - tolueen - 1,1,1-trichloorethaan - trichloorethyleen - trimethylbenzeen - vinylacetaat - 2,4-xylenol - xylenen - zwavelkoolstof | driemaandelijks
de volgende organische stoffen, bij een massastroom per stof van 3000 g/h of meer : | - aceton - alkylalcohol - butanon - butylacetaat - chloorethaan - dibutylether - dichloordifluormethaan - 1,2-dichloorethyleen - dichloormethaan - di-ethylether - di-isopropylether - dimethylether - ethylacetaat - ethyleenglycol - 4-hydroxy-4-methyl-2-pentanon - methylbenzoaat - 4-methyl-2-pentanon - N-methylpyrrolidon - olefinische koolwaterstoffen (behalve 1,3-butadieen) - paraffinische koolwaterstoffen (behalve methaan) - pinenen - trichloorfluormethaan | halfjaarlijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 5000 g/h of meer : | - koolstofmonoxide | maandelijks
de volgende vezelachtige silicaten, bij een afgasstroom van 5000 m3/uur of meer : | de volgende vezelachtige silicaten (asbest) : - actinoliet - amosiet (bruin asbest) - anthofylliet - chrysotiel (wit asbest) - crocidoliet (blauw asbest) - tremoliet | maandelijks
```

### flemish-vlarem-ii-1995 p-f31bf73fdc503018778accd1 (context)

```text
| | afstand (m) tot
| jaarlijkse doorzet | 10-6 | 10-7
verdeelzuil | 50 m³ | 0 | 8
250 m³ | 5 | 12
750 m³ | 10 | 17
1000 m³ | 11 | 18
2500 m³ | 15 | 20
4° risicoafstanden individuele onderdelen alleen toe te passen als de opslaghouder verder dan 15 m van de tankwagen en het vulpunt is gesitueerd:
a) Vulpunt en opstelplaats tankwagen
| | Afstand (m)
| | Met periodiek geteste terugslagklep | Zonder periodiek geteste terugslagklep
| jaarlijkse doorzet | 10-6 | 10-7 | 10-6 | 10-7
vulpunt en opstelplaats tankwagen | 50 m³ | 4 | 23 | 4 | 24
250 m³ | 20 | 42 | 20 | 48
750 m³ | 25 | 46 | 28 | 54
1000 m³ | 32 | 47 | 36 | 56
2500 m³ | 42 | 50 | 48 | 58
b) opslagzone
| | afstand (m) tot
| Inhoud tank | 10-6 | 10-7
```

### flemish-vlarem-ii-1995 p-8c3bc4961222336ccb1fb5e0 (cited)

```text
Bovengrondse lpg-houder | 3 m³ | 19 | 50
5 m³ | 19 | 56
10 m³ | 23 | 85
20 m³ | 31 | 118
40 m³ | 48 | 176
Ondergrondse lpg-houder | 3 m³ | 6 | 34
5 m³ | 6 | 40
10 m³ | 7 | 50
20 m³ | 11 | 63
40 m³ | 13 | 101
BIJLAGE 5.17.13. (vanaf 2016-09-05)
...
BIJLAGE 6.12 (vanaf 2016-09-05)
In overweging te nemen elementen bij het opstellen van procedures en instructies voor de reductie van stofemissies tijdens bouw-, sloop- en infrastructuurwerken die plaats vinden in open lucht en die worden uitgevoerd door een aannemer
Algemeen
1° Puin, afkomstig van het breken, zandstralen, polijsten, slijpen, boren, frezen, zagen en slopen, wordt regelmatig opgeruimd. De voorkeur wordt gegeven aan werkmethodes waarbij het produceren, het vrijkomen en het verspreiden van stof wordt beperkt (stofafzuiging, water ...).
2° Bewerkte delen (voor het breken, zandstralen, polijsten, slijpen, boren, frezen, zagen, slopen ...) worden bevochtigd met een brandslang of met een nevelkanon.
3° De bron van de stofvorming wordt afgesloten om de verspreiding van stof te beperken.
4° Tijdens droog weer of bij wind die tot visueel waarneembare stofverspreiding aanleiding geeft, worden handelingen extra omzichtig uitgevoerd om het opwaaien van stof te vermijden.
Maatregelen ter beperking van stofverspreiding bij het transport, het laden en het lossen van stuivende stoffen
```

### flemish-vlarem-ii-1995 p-851406d9466061975007eb50 (context)

```text
1° Grijpers :
a) hijsen, zwenken en vieren :
1. grijpers die bovenaan geopend zijn, worden niet overladen zodat morsen vermeden wordt;
2. de schalen van de grijper worden gesloten bij het hijsen, zwenken en vieren;
3. bij het zwenken worden bruuske bewegingen vermeden zodat stofverspreiding wordt beperken;
b) openen :
1. de grijper wordt traag geopend;
2. boven een storthoop wordt de grijper zo laag mogelijk (< 1-2m) geopend;
3. bij een storttrechter (hopper) wordt de grijper pas geopend als hij tot onder de bovenwand van de storttrechter is gezakt;
4. na het ontladen wordt de grijper voldoende lang in de recipiënt gelaten om een stofarme ontlading te garanderen.
2° Wielladers :
a) de laadschep wordt niet overladen; er wordt niet boven de zijwanden geladen;
b) bruuske bewegingen met geladen wielladers worden vermeden;
c) geladen wielladers rijden met een aangepaste snelheid;
d) wielladers worden zo laag mogelijk en op maximaal 1 meter boven de opslaghoop gelost;
e) wielladers worden tijdig gereinigd zodat het stof verwijderd is.
3° Laden en lossen van vrachtwagens :
a) het overladen van de laadbak wordt vermeden;
b) de belading kan gebeuren onder continue verneveling.
Maatregelen ter beperking van stofverspreiding bij sloopwerken, breekwerken, zandstralen, polijsten, slijpen, boren, frezen en zagen
```

### flemish-vlarem-ii-1995 p-030fe5f1abc5bcd896afc365 (context)

```text
1° Slijpen en frezen :
a) de slijpschijf wordt voorzien van een stofkap en stofafzuiging. De stofkap wordt zo aangebracht dat de zuigmond van de afzuigapparatuur dicht aansluit bij de slijpschijf;
b) de opening tussen de afzuiging en de zaagsnede wordt klein gehouden zodat het stof optimaal wordt afgezogen;
c) de afzuiging wordt voorzien van een stoffilter;
d) de slijpschijf wordt gekoeld met water, waardoor de ontwikkeling van stof wordt beperkt;
e) er wordt gewerkt in dezelfde richting als de draairichting van de schijf, zodat het stof niet via de gefreesde of geslepen sleuf naar buiten wordt gedreven;
f) door de te slijpen of te frezen delen te bevochtigen wordt de stofontwikkeling tijdens de werken beperkt indien het materiaal dit toelaat.
2° Boren :
a) boorwerken worden uitgevoerd met gereedschappen die voorzien zijn van een stofafzuiging;
b) door de te boren delen te bevochtigen wordt de stofontwikkeling tijdens de boorwerken beperkt indien het materiaal dit toelaat.
3° Zagen :
stofproductie wordt beperkt door de materialen te zagen onder toevoer van water, waardoor het gevormde stof neerslaat.
4° Polijsten :
bij het instrooien van de slijtlaag worden voorgemengde zand-cementmengsels toegepast. Zo wordt vermeden dat die mengsels op de werf aangemaakt moeten worden.
5° Sloopwerken :
a) de sloopwerken worden uitgevoerd met een breekhamer die voorzien is van een stofafzuiging;
b) door de te slopen delen te bevochtigen wordt de stofontwikkeling tijdens de sloopwerken beperkt.
```

### flemish-vlarem-ii-1995 p-70e86f6c159526a5ea369499 (context)

```text
ART. 2.2.0.1. (vanaf 2017-02-27)
De milieukwaliteitsnormen voor geluid en beleidstaken ter zake worden vastgesteld in uitvoering van de wet van 18 juli 1973 op de geluidshinder.
```

### flemish-vlarem-ii-1995 p-880f808d7ad283d5f0e9d0ad (context)

```text
BIJLAGE 4.5.7.1. (vanaf 2016-09-05)
Grenswaarden voor het gemiddelde niveau van de kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen
GRENSWAARDEN UITGEDRUKT ALS LA05,T in dB(A)
overdag (7 uur - 19 uur) | 's avonds (19 uur - 22 uur) | 's nachts (22 uur - 23 uur en 6 uur - 7 uur)
toepasselijke waarde + 10 | toepasselijke waarde + 5 | toepasselijke waarde + 5
toepasselijke waarde : richtwaarde in bijlage 4.5.4
BIJLAGE 4.5.7.2. (vanaf 2016-09-05)
Grenswaarden voor het niveau van de hoogste kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen
GRENSWAARDEN UITGEDRUKT ALS LA01,T in dB(A)
overdag (7 uur - 19 uur) | 's avonds (19 uur - 22 uur) | 's nachts (22 uur - 23 uur en 6 uur - 7 uur)
toepasselijke waarde + 15 | toepasselijke waarde + 10 | toepasselijke waarde + 10
toepasselijke waarde : richtwaarde in bijlage 4.5.4
BIJLAGE 4.5.7.3. (vanaf 2016-09-05)
Code van goede praktijk inzake laad- en losverrichtingen in de dagrand
1. Factoren inzake het menselijke handelen
In wat hierna volgt, wordt een niet-limitatieve lijst van maatregelen weergegeven voor de bestuurder van de vrachtwagen en andere personen.
1° De bestuurder van de vrachtwagen :
a) is op de hoogte van de opbouw van de inrichting als die een invloed heeft op de belevering (toegangswegen, ligging van de laad- en losplaats ...);
b) is op de hoogte van de wettelijke vereisten die op de inrichting en de directe omgeving van toepassing zijn en die een invloed kunnen hebben op de belevering;
c) volgt de vooraf overeengekomen route van en naar de inrichting, alsook op het terrein van de inrichting;
```

### flemish-vlarem-ii-1995 p-5c55f993247e4c3872de6dee (context)

```text
ART. 6.11.1. (vanaf 2016-09-05)
Met behoud van de toepassing van het Veldwetboek, het Bosdecreet van 13 juni 1990 en het decreet Natuurbehoud van 21 oktober 1997, is de verbranding in open lucht van welke stoffen ook verboden, behalve als het gaat om :
1° het maken van vuur in open lucht in bos- en natuurgebieden, als beheermaatregel wanneer afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven of als die activiteit als beheermaatregel is opgenomen in een goedgekeurd beheerplan of vergund door het Agentschap voor Natuur en Bos zoals voorzien in het Bosdecreet en het decreet Natuurbehoud;
2° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
3° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van het onderhoud van landschapselementen, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
4° de verbranding in open lucht van plantaardige afvalstoffen als dat vanuit fytosanitair oogpunt noodzakelijk is;
5° het verbranden van droog onbehandeld hout bij het maken van een kampvuur;
6° het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;
7° het verbranden van dierlijk afval, in overeenstemming met de bepalingen, vermeld in artikel 6 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten. Die activiteit mag pas plaatsvinden met schriftelijke toestemming van de toezichthouder;
8° het verbranden van droog brandbaar materiaal, met uitzondering van afvalstoffen, droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven en de activiteit op een afstand van meer dan 100 meter van bewoning plaatsvindt;
9° de verbranding in open lucht, met uitzondering van afvalstoffen, in het kader van blusoefeningen, uitgevoerd door de brandweer van een gemeente, regio of bedrijf of door de civiele bescherming.
```

### flemish-vlarem-ii-1995 p-ba0b0de9b2f5ff9755e3678c (cited)

```text
ART 6.12.1. (vanaf 2016-09-05)
Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer.
```

### flemish-vlarem-ii-1995 p-1feb00f985dafda0c2b9a34d (context)

```text
ART 6.12.2. (vanaf 2016-09-05)
De uitvoerder van de werken neemt de nodige maatregelen om stofemissies tijdens bouw-, sloop- en infrastructuurwerken zo laag mogelijk te houden.
```

## lk-b41805ad-658b-48e7-9833-2a7f554db564

- inputSha256: `834456b3c85902a56879123a79224114847153189518636419eead81e78d42f2`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b41805ad-658b-48e7-9833-2a7f554db564",
 "kind": "prohibition",
 "title": "VLAREM II art. 6.4.0.1, § 5: high-speed mechanical tools (sanding discs, grinders, drills and the like), high-pressure water cleaners and air compressors may not be used to work, cut or clean objects or surfaces of or coated with asbestos-containing material, or to remove asbestos",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740",
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-cd4d0620b084098af773fd9c",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "§ 5. Het gebruik van mechanische werktuigen met grote snelheid (schuurschijven, slijpmachines, boormachines, e.d.), hogewaterdrukreinigers en luchtcompressoren, voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal, objecten of ondergronden bekleed met asbesthoudend materiaal of voor het verwijderen van asbest is verboden."
  }
 ],
 "actor": {
  "text": "Anyone working on asbestos-containing material (no specific actor named).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Do not use high-speed mechanical tools, high-pressure water cleaners or air compressors on asbestos-containing objects or surfaces, or to remove asbestos.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Working, cutting or cleaning objects or surfaces made of or coated with asbestos-containing material, or removing asbestos.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "The prohibition is worded without exceptions in this passage; whether other rules (for example work in a hermetically sealed zone under the federal Codex) interact with it was not researched. Cleaning asbestos-cement roofs with high-pressure water is a known practical case but the passage was not checked against guidance.",
  "Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarem-ii-1995 p-f84dab34b15f00cb59817e5f (context)

```text
§ 4. De asbesthoudende toepassingen worden afzonderlijk opgeslagen en niet gemengd met het andere sloopafval;
```

### flemish-vlarem-ii-1995 p-cd4d0620b084098af773fd9c (cited)

```text
§ 5. Het gebruik van mechanische werktuigen met grote snelheid (schuurschijven, slijpmachines, boormachines, e.d.), hogewaterdrukreinigers en luchtcompressoren, voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal, objecten of ondergronden bekleed met asbesthoudend materiaal of voor het verwijderen van asbest is verboden.
```

### flemish-vlarem-ii-1995 p-a259ad0f5685d821a2f4d40b (context)

```text
ART. 6.5.4.3. (vanaf 2016-09-05)
Binnen de maand na de aanleg van de opslaginstallatie conform de bepalingen van dit hoofdstuk, brengt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen op de houder een duidelijk leesbare en onuitwisbare groene merkplaat aan waarop onuitwisbaar volgende gegevens dienen aangebracht :
- zijn erkenningsnummer;
- de datum van de plaatsing van de opslaginstallatie;
- de uiterste datum van de eerstvolgende controle ingeval van opslag in ondergrondse houder.
Als de merkplaat ontbreekt, is het verboden de houder te vullen of te laten vullen.
```

## lk-272079a2-7018-435d-83d3-c07b83c3affe

- inputSha256: `20e6dc288445735e86c3f0a4aad0d3747d6f6fb16313a30c25b2e6ff9c395ad1`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-272079a2-7018-435d-83d3-c07b83c3affe",
 "kind": "obligation",
 "title": "VLAREM II art. 6.4.0.1, §§ 2 to 4: undamaged bonded asbestos, damaged bonded asbestos in an outdoor application without third parties present, and asbestos cords, seals, gaskets and brake linings may be removed oneself if simple handling suffices; then fibre spread is prevented by wetting or fixing, removing elements one by one (preferably by hand), not throwing or breaking them and storing them in closed packaging, no minors may be present, a P3 or equivalent dust mask is used, and the asbestos is stored separately from other demolition waste; other applications only by specialised companies",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740",
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-753e7c0528b92092bdd12c7a",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "§ 2. De volgende asbesthoudende toepassingen kunnen zelf worden verwijderd voor zover deze via eenvoudige handelingen (bvb. vlot losschroeven) kunnen worden weggenomen :"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-753e7c0528b92092bdd12c7a",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "1° hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand;\n2° hechtgebonden asbest die beschadigd is of waarbij er vrije vezels zichtbaar zijn en die verwerkt is in een buitentoepassing waarbij geen derden aanwezig zijn, voor zover de verwijdering geen aanleiding geeft tot een wijziging van de toestand;\n3° asbesthoudende koorden, dichtingen of pakkingen, remvoeringen en analoge materialen."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-753e7c0528b92092bdd12c7a",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "Andere toepassingen mogen alleen verwijderd worden door gespecialiseerde bedrijven."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-85cdfed268a1e836b8e40f53",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "§ 3. Bij de sloop en verwijdering van asbesthoudend materiaal als vermeld in § 2, 1°, 2° en 3°, moet vezelverspreiding en blootstelling van personen aan asbestvezels verhinderd worden door de volgende maatregelen te nemen :\n1° bevochtigen of fixeren van het materiaal;\n2° de elementen één voor één verwijderen, bij voorkeur manueel, gebruik makend van handwerktuigen of in laatste instantie traagdraaiend gereedschap;\n3° de materialen niet gooien;\n4° de materialen niet breken;\n5° de materialen opslaan in gesloten verpakking."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-85cdfed268a1e836b8e40f53",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "Bij de werkzaamheden mogen geen minderjarigen aanwezig zijn."
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-85cdfed268a1e836b8e40f53",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "Voor persoonlijke bescherming tegen blootstelling wordt gebruik gemaakt van een stofmasker type P3 of gelijkwaardig stofmasker."
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-f84dab34b15f00cb59817e5f",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "§ 4. De asbesthoudende toepassingen worden afzonderlijk opgeslagen en niet gemengd met het andere sloopafval;"
  }
 ],
 "actor": {
  "text": "Whoever removes the listed asbestos applications themselves (the passages name no specific actor).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Prevent fibre spread and exposure by wetting or fixing the material, removing elements one by one (preferably by hand, at most with slow-turning tools), not throwing or breaking them, storing them in closed packaging, and storing asbestos applications separately from other demolition waste.",
  "evidenceIds": [
   "e4",
   "e7"
  ]
 },
 "conditions": [
  {
   "text": "Self-removal is allowed only if the application can be taken away by simple handling, such as unscrewing, and only for three types: (1) bonded asbestos that is undamaged or shows no free fibres, where removal does not change its state; (2) bonded asbestos that is damaged or shows free fibres, used outdoors where no third parties are present, where removal does not change its state; (3) asbestos-containing cords, seals or gaskets, brake linings and similar materials.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  },
  {
   "text": "No minors may be present during the works.",
   "evidenceIds": [
    "e5"
   ]
  },
  {
   "text": "A P3 or equivalent dust mask is used for personal protection.",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Other asbestos applications may be removed only by specialised companies.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "The federal Codex on well-being at work sets separate, partly stricter rules for employers whose workers remove asbestos (simple handling, training, notifications); those were proposed from other sources and were not compared here. 'Gespecialiseerde bedrijven' is not defined in these passages. §§ 2 and 4 are neighbouring passages outside batch P1-083, read as context. Art. 4.7.0.1, §§ 2 to 5 (classified installations) has the same wording; compared at the review of 10 December 2026.",
  "Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarem-ii-1995 p-8ea3a6976d956aa61866630c (context)

```text
§ 1. Overeenkomstig de EG-richtlijn 87/217/EEG van 19 maart 1987 dienen bij het gebruik van asbest en werken met asbesthoudende produkten de nodige maatregelen getroffen om ervoor te zorgen dat emissies van asbest in het milieu en afvalstoffen van asbest voor zover dat met redelijke middelen mogelijk is aan de bron worden verminderd en voorkomen. Bij gebruik van asbest impliceren deze maatregelen dat gebruik wordt gemaakt van de beste beschikbare technologieën, met inbegrip van recycling of behandeling waar zulks dienstig is.
Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat:
1° tijdens het vervoer, het laden en het lossen van afvalstoffen die asbestvezels of asbeststof bevatten, deze vezels en stof niet vrijkomen in de lucht en geen vloeistoffen worden verloren die asbestvezels kunnen bevatten;
2° afvalstoffen die asbestvezels of -stof bevatten, zodanig worden behandeld, verpakt zijn of afgedekt, met inachtneming van de plaatselijke omstandigheden, dat er geen asbestdeeltjes in het milieu terechtkomen;
3° activiteiten die verbonden zijn aan het werken met asbest bevattende produkten geen noemenswaardige milieuverontreiniging door asbestvezels of -stof veroorzaken;
4° bij de sloop van asbestbevattende gebouwen, constructies en installaties en het verwijderen van asbest of asbesthoudende materialen daaruit, waarbij asbestvezels of asbeststof kunnen vrijkomen geen asbest in het milieu terechtkomt. Tevens zijn hierop van toepassing de emissiegrenswaarden zoals vermeld in bijlage 4.4.2, 15°.
```

### flemish-vlarem-ii-1995 p-753e7c0528b92092bdd12c7a (cited)

```text
§ 2. De volgende asbesthoudende toepassingen kunnen zelf worden verwijderd voor zover deze via eenvoudige handelingen (bvb. vlot losschroeven) kunnen worden weggenomen :
1° hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand;
2° hechtgebonden asbest die beschadigd is of waarbij er vrije vezels zichtbaar zijn en die verwerkt is in een buitentoepassing waarbij geen derden aanwezig zijn, voor zover de verwijdering geen aanleiding geeft tot een wijziging van de toestand;
3° asbesthoudende koorden, dichtingen of pakkingen, remvoeringen en analoge materialen.
Andere toepassingen mogen alleen verwijderd worden door gespecialiseerde bedrijven.
```

### flemish-vlarem-ii-1995 p-85cdfed268a1e836b8e40f53 (context)

```text
§ 3. Bij de sloop en verwijdering van asbesthoudend materiaal als vermeld in § 2, 1°, 2° en 3°, moet vezelverspreiding en blootstelling van personen aan asbestvezels verhinderd worden door de volgende maatregelen te nemen :
1° bevochtigen of fixeren van het materiaal;
2° de elementen één voor één verwijderen, bij voorkeur manueel, gebruik makend van handwerktuigen of in laatste instantie traagdraaiend gereedschap;
3° de materialen niet gooien;
4° de materialen niet breken;
5° de materialen opslaan in gesloten verpakking.
Bij de werkzaamheden mogen geen minderjarigen aanwezig zijn.
Voor persoonlijke bescherming tegen blootstelling wordt gebruik gemaakt van een stofmasker type P3 of gelijkwaardig stofmasker.
```

### flemish-vlarem-ii-1995 p-f84dab34b15f00cb59817e5f (context)

```text
§ 4. De asbesthoudende toepassingen worden afzonderlijk opgeslagen en niet gemengd met het andere sloopafval;
```

### flemish-vlarem-ii-1995 p-cd4d0620b084098af773fd9c (context)

```text
§ 5. Het gebruik van mechanische werktuigen met grote snelheid (schuurschijven, slijpmachines, boormachines, e.d.), hogewaterdrukreinigers en luchtcompressoren, voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal, objecten of ondergronden bekleed met asbesthoudend materiaal of voor het verwijderen van asbest is verboden.
```

## lk-18865864-784f-4fad-b28b-00cc1b85655b

- inputSha256: `264f19bfe3045c12feef676e21a52e0dbee4033560119b7d2e1da1d382e82465`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-18865864-784f-4fad-b28b-00cc1b85655b",
 "kind": "definition",
 "title": "VLAREM II art. 1.1.2, definitions for asbestos control (chapters 2.6, 4.7 and 6.4; version from 3 November 2026 to 10 December 2026): bonded asbestos (hechtgebonden asbest) is asbestos cement, asbestos-containing floor tiles and floor coverings, asbestos-containing bitumen and roofing products and asbestos-containing gaskets and seals whose binder is cement, bitumen, plastic or glue; all other asbestos-containing materials are non-bonded; 'work with asbestos-containing products' is any activity other than 'use of asbestos' (more than 100 kg raw asbestos a year in production) through which asbestos can reach the environment",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-48da6d7684e6d9148a1ac489",
   "versionId": "",
   "versionStart": "2026-11-03",
   "versionEnd": "2026-12-10",
   "quote": "ART. 1.1.2. (vanaf 2026-11-03 tot 2026-12-10)"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-c34eb1405cad15a0390e5756",
   "versionId": "",
   "versionStart": "2026-11-03",
   "versionEnd": "2026-12-10",
   "quote": "(Hoofdstukken 2.6, 4.7 en 6.4)"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-c34eb1405cad15a0390e5756",
   "versionId": "",
   "versionStart": "2026-11-03",
   "versionEnd": "2026-12-10",
   "quote": "- « Hechtgebonden asbest » : asbestcement, asbesthoudende vloertegels en vloerbekledingen, asbesthoudende bitumen en roofingproducten en asbesthoudende pakkingen en dichtingen waarvan het bindmiddel bestaat uit cement, bitumen, kunststof of lijm;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-c34eb1405cad15a0390e5756",
   "versionId": "",
   "versionStart": "2026-11-03",
   "versionEnd": "2026-12-10",
   "quote": "- « Niet hechtgebonden asbest » : alle andere asbesthoudende materialen;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-bdebf8379e081b0523f4f113",
   "versionId": "",
   "versionStart": "2026-11-03",
   "versionEnd": "2026-12-10",
   "quote": "- \"gebruik van asbest\": werkzaamheden waarbij per jaar een hoeveelheid van meer dan 100 kg ruwe asbest wordt behandeld en die betrekking hebben op:\na) de produktie van ruw asbest uit asbest-houdend gesteente met uitzondering van alle procédé's die rechtstreeks verbonden zijn met het winnen van het gesteente; en/of\nb) de vervaardiging en industriële afwerking van produkten die ruwe asbest bevatten"
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-bdebf8379e081b0523f4f113",
   "versionId": "",
   "versionStart": "2026-11-03",
   "versionEnd": "2026-12-10",
   "quote": "- \"werken met asbesthoudende produkten\": andere werkzaamheden dan gebruik van asbest, ten gevolge waarvan asbest in het milieu terecht kan komen."
  }
 ],
 "actor": {
  "text": "Anyone applying the asbestos provisions of VLAREM II chapters 2.6, 4.7 and 6.4, including a contractor whose site work involves asbestos-containing products.",
  "evidenceIds": [
   "e2",
   "e6"
  ]
 },
 "action": {
  "text": "Classifies asbestos-containing material as bonded (asbestos cement, asbestos-containing floor tiles and coverings, bitumen and roofing products, gaskets and seals with a cement, bitumen, plastic or glue binder) or non-bonded (all other asbestos-containing materials), and distinguishes 'use of asbestos' from 'work with asbestos-containing products'.",
  "evidenceIds": [
   "e3",
   "e4",
   "e5",
   "e6"
  ]
 },
 "conditions": [
  {
   "text": "'Use of asbestos' covers only activities treating more than 100 kg of raw asbestos a year for producing raw asbestos from asbestos-bearing rock (excluding processes directly linked to extracting the rock) or for manufacturing and industrially finishing products containing raw asbestos; every other activity through which asbestos can reach the environment is 'work with asbestos-containing products'.",
   "evidenceIds": [
    "e5",
    "e6"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "The archived heading shows the definitions of art. 1.1.2 in the version applicable from 3 November 2026 to 10 December 2026.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Threshold of more than 100 kg raw asbestos per year for 'use of asbestos'.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "limitations": [
  "Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…). Art. 1.1.2 is shown in its version 'vanaf 2026-11-03 tot 2026-12-10', which ends on 10 December 2026. The archive holds no later version of the article's consolidated text: this copy was saved with the versions in force on 6 December 2026. It does hold the two decrees that amend art. 1.1.2 next. Art. 1 of the Flemish government decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026 under its art. 42) replaces only the air-quality definitions headed 'LUCHTVERONTREINIGING: MILIEUKWALITEITSNORMEN EN BELEIDSTAKEN (DEEL 2)'. Art. 2, 4° to 14°, of the decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, in force 12 December 2026 under its art. 100) changes only the definitions on fugitive VOC emissions. Neither touches the definition quoted here, so on the archived texts its wording is expected to stay the same from 11 December 2026. That later consolidated version was not read, so re-read the definition in it before any use; other amendments were not verified.",
  "Definitions only: the duties that use them are in VLAREM II arts. 4.7.x and 6.4.0.1 (see lk-66823804-3150-4460-9b0c-8e13b858e6f9 for art. 6.4.0.1 § 1) and in the classification list (asbestos waste in bonded form, rubrics 2.1.2 e) and 2.2.1 e)). Federal rules on asbestos work (Codex on well-being at work) and the Flemish asbestos inventory duty are separate and not covered.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarem-ii-1995 p-4a30d9fa6b37e3d2e557c4bb (context)

```text
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
45.16. | De bewerking en verwerking, behalve het uitsluitend verpakken, van de volgende grondstoffen, al dan niet eerder bewerkt of onbewerkt, voor de fabricage van levensmiddelen of voeder van :
1° | uitsluitend dierlijke grondstoffen (andere dan uitsluitend melk) met een productiecapaciteit van meer dan 75 ton per dag eindproducten | 1 | M,X | A | M1 | O,S
2° | uitsluitend plantaardige grondstoffen met een productiecapaciteit van meer dan:
a) 300 ton per dag eindproducten | 1 | M,X | A | M1 | O,S
b) 600 ton per dag eindproducten als de installatie gedurende een periode van niet meer dan 90 opeenvolgende dagen in om het even welk jaar in bedrijf is | 1 | M,X | A | M1 | O,S
3° | dierlijke en plantaardige grondstoffen, zowel in gecombineerde als in afzonderlijke producten. Deze rubriek is van toepassing indien de productiecapaciteit in ton per dag één van de volgende drempels overschrijdt: | 1 | X | A
- 75 als A gelijk is aan of hoger is dan 10,
- [300- (22,5 x A)] in alle andere gevallen, waarin "A" het aandeel dierlijk materiaal is (in gewichtspercentage) van de productiecapaciteit in eindproducten. De verpakking is niet inbegrepen in het eindgewicht van het product. Deze onderafdeling is niet van toepassing als de grondstof uitsluitend melk is. (voetnoot C zie achteraan bijlage 1)
45.17. | [...]
45.18. | dierlijke bijproducten als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen De bewerking en verwerking van dierlijke mest vallen onder de toepassing van rubriek 28.3. Voor de toepassing van deze subrubriek gelden de bepalingen conform de verordening dierlijke bijproducten en de uitvoerende verordening (EU) nr. 142/2011.
1° | op- en overslag van dierlijke bijproducten | 3
2° | opslag en activiteiten van:
| a) | categorie 3-materiaal | 2 | G,T
| b) | categorie 2-materiaal | 1 | G,M,T | B | M2
| c) | categorie 1-materiaal | 1 | G,M,T | A | M2
[RP1]Hoe verhoudt zich dit tot de installatie?
```

### flemish-vlarem-ii-1995 p-48da6d7684e6d9148a1ac489 (cited)

```text
ART. 1.1.2. (vanaf 2026-11-03 tot 2026-12-10)
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
```

### flemish-vlarem-ii-1995 p-1d26ed08da7f0a08e7467395 (context)

```text
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-1995 p-777020df381d12ddd1a46b58 (context)

```text
- interne afvalstortplaatsen (d.w.z. waar een afvalproduct zijn eigen afval op de plaats van de productie verwijdert, en
- een terrein dat permanent (d.w.z. meer dan een jaar lang) wordt gebruikt voor de tijdelijke opslag, maar met uitsluiting van:
- voorzieningen waar afvalstoffen worden uitgeladen ter voorbereiding van verder transport voor terugwinning, behandeling of verwijdering elders, en
- van opslag van afval voorafgaand aan terugwinning of behandeling voor een periode van in de regel minder dan drie jaar, of
- van opslag van afvalstoffen voorafgaand aan verwijdering, voor een periode van minder dan een jaar.
- "monostortplaats": elke stortplaats waar een bepaalde afvalstof die in grote hoeveelheden ontstaat afzonderlijk wordt gestort;
- "stortvak": genummerd onderdeel van het totale beschikbare stortvolume;
- "stortzone": zone van de stortplaats waar de stort- en verdichtingsactiviteiten geschieden en waar de afvalstoffen in de loop van de werkdag niet hoeven afgedekt te worden;
- "stortfront": breedte van de stortzone waar de aflaadactiviteiten van afvalstoffen geschieden;
- "afsluitlaag": laag op bodem en wanden van de stortplaats die het doorsijpelen van percolaat naar bodem en grondwater moet verhinderen;
- "afdichtlaag": laag aangebracht op een stortvak waar de stortactiviteiten definitief beëindigd zijn en die het binnen-dringen van water in de gestorte afvalstoffen moet beletten;
- "eindafdek": laag aangebracht op een stortvak boven op de afdichtlaag bij de definitieve beindiging van de stortactivi-teiten;
- "percolaat": iedere vloeistof die door de gestorte afvalstoffen sijpelt en afkomstig is uit de stortplaats of zich daarin bevindt;
- "steekvast" (inzake slibvormige afvalstoffen): voldoende ontwaterd zodat de betreedbaarheid en de stabiliteit van de stortplaats nooit in het gedrang komen;
- "solidificatie": fysico-chemische behandeling waarbij de in de afvalstof aanwezige gevaarlijke stoffen worden ge-mmobiliseerd via chemische of fysico-chemische omlegging;
- "openbare stortplaats": iedere stortplaats die krachtens het Afvalstoffenplan een openbare functie heeft;
- "stortdijken": dijken die de stortplaats begrenzen;
"dijkbelopen": schuine gedeelten (taluds) van de dijken;
binnenbeloop: talud aan de zijde waar gestort wordt;
buitenbeloop: talud aan de zijde van de omliggende percelen;
```

### flemish-vlarem-ii-1995 p-c34eb1405cad15a0390e5756 (cited)

```text
"dijkkruin": bovenste horizontale gedeelte van de dijk tussen binnen- en buitenbeloop;
- "exploitatiefase": periode gedurende de welke de stortplaats wordt uitgebaat met inbegrip van de definitieve afwerking van de stortplaats;
- "nazorgfase": periode volgend op de exploitatiefase.
DECONTAMINATIE VAN INFECTUEUS AFVAL(subafdeling 5.2.2.13)
1° "decontaminatie" : het proces waarbij de belading met micro-organismen op infectieuze afvalstoffen wordt teruggebracht tot een niveau waar de kans op besmetting voldoende klein wordt geacht. In het kader van decontaminatie van infectieuze afvalstoffen gaat het om de behandeling van dat afval met verzadigde vochtige hitte;
2° "vochtige hitte" : opwarming van afval met behulp van verzadigde stoom, een agens dat zijn warmte op een efficiëntere wijze afgeeft aan de afvalstoffen dan droge lucht;
3° "shredder" : toestel dat afvalstoffen verkleint tot ze een gewenste grootte hebben bereikt;
4° "verkleining" : proces waarbij afvalstoffen mechanisch worden verkleind;
5° "decontaminatieproces" : geheel van alle stappen die nodig zijn om afvalstoffen te decontamineren, vanaf de belading van het toestel tot en met de ontlading van het toestel, met inbegrip van de mechanische verkleining van de afvalstoffen;
6° "decontaminatiefase" : de fase van het decontaminatieproces waarin met behulp van verzadigde stoom de procestemperatuur minstens gelijk aan de doeltemperatuur wordt gehouden;
7° "decontaminatieprogramma" : set van procesparameters en vooropgestelde tijdsduur die de afvalstoffen moeten doorbrengen in de decontaminatiefase;
8° "decontaminatiecyclus" : één enkele uitvoering van het decontaminatieproces;
9° "decontaminatie-installatie" : het volledige toestel dat instaat voor het decontaminatieproces, inclusief toebehoren dat noodzakelijk is om risico's voor mens en milieu toe te beperken, zoals shredders, filters, en dergelijke;
10° "infectieus" : de stoffen en preparaten die levensvatbare micro-organismen of hun toxinen bevatten, waarvan bekend is of waarvan sterk wordt vermoed dat ze ziekten bij de mens of bij andere levende organismen veroorzaken.
DEFINITIES ASBESTBEHEERSING
(Hoofdstukken 2.6, 4.7 en 6.4)
- "asbest": de vezelachtige silicaten actinoliet, amosiet (bruin asbest), anthofylliet, chrysotiel (wit asbest), crocidoliet (blauw asbest) en tremoliet;
- "ruw asbest": het produkt verkregen bij een eerste verbrijzeling van asbesthoudend gesteente;
- « Hechtgebonden asbest » : asbestcement, asbesthoudende vloertegels en vloerbekledingen, asbesthoudende bitumen en roofingproducten en asbesthoudende pakkingen en dichtingen waarvan het bindmiddel bestaat uit cement, bitumen, kunststof of lijm;
- « Niet hechtgebonden asbest » : alle andere asbesthoudende materialen;
```

### flemish-vlarem-ii-1995 p-bdebf8379e081b0523f4f113 (context)

```text
- "gebruik van asbest": werkzaamheden waarbij per jaar een hoeveelheid van meer dan 100 kg ruwe asbest wordt behandeld en die betrekking hebben op:
a) de produktie van ruw asbest uit asbest-houdend gesteente met uitzondering van alle procédé's die rechtstreeks verbonden zijn met het winnen van het gesteente; en/of
b) de vervaardiging en industriële afwerking van produkten die ruwe asbest bevatten, zoals asbestfrictiemateriaal, asbestfilters, asbestweefsels, asbestpapier en -karton, koppelings-, dichtings-, verpakkings- en verstevigingsmateriaal van asbest, vloerbedekkingen van asbest en asbesthoudende vulmiddelen;
- "werken met asbesthoudende produkten": andere werkzaamheden dan gebruik van asbest, ten gevolge waarvan asbest in het milieu terecht kan komen.
DEFINITIES BEDEKKINGSMIDDELEN
(Hoofdstuk 5.4.)
- "verf of lak": bereidingen met inbegrip van alle componenten nodig voor het aanbrengen ervan, die in een continue laag op een voorwerp worden aangebracht om daaraan een decoratief, beschermend of ander functioneel effect te verlenen;
- "organische oplosmiddelen": iedere organische stof die bij een temperatuur van 293,15 °K een dampdruk heeft van 0,133 kPa of hoger, of die onder de specifieke gebruiksomstandigheden een overeenkomstige vluchtigheid heeft, en die:
- ofwel afzonderlijk of in combinatie met andere agentia gebruikt wordt om grondstoffen, produkten, of afvalstoffen op te lossen;
- ofwel als een reinigingsprodukt gebruikt wordt om verontreinigende stoffen op te lossen of als een oplossend pro-dukt of als een dispersiemedium of als een viscositeitsregelend produkt, of als een weekmaker of als een bewaarmiddel;
- "voorbehandeling": het verwijderen van vuil, olie en vet, hamerslag, gloei-, wals- of lashuid, roest of andere corrosie-produkten, oude laklagen, enz. van voorwerpen die moeten worden geverfd, gelakt of vernist;
- "mechanische voorbehandeling": voorbehandeling op mechanische wijze zoals bikken, borstelen, schuren en (pneumatisch, werp- of nat)stralen;
- "thermische voorbehandeling": voorbehandeling door het afbranden of het vlamstralen;
- "chemische voorbehandeling":
a) het chemisch reinigen met:
- een alkalisch ontvettingsmiddel in ontvettingsbaden, in sproeitunnels of met een stoomstraal;
- organische oplosmiddelen in dompelbakken, sproeitunnels, met de hand of in dampontvettingstoestellen;
- emulsies of met produkten die tijdens het reinigen emulsies vormen;
b) het beitsen om oxyden of een walshuid te verwijderen;
c) het aanbrengen van anorganische conversielagen gevormd door inwerking van chemische stoffen waarbij het metaal zelf aan de deklaag meewerkt;
```

### flemish-vlarem-ii-1995 p-555e9159b1312deca84ce858 (context)

```text
- "pneumatisch spuiten": het verstuiven van verf door een snelle luchtstroom;
- "warm spuiten": het spuiten van verf waarvan de viscositeit van de verf is verlaagd door het verhogen van de tempera-tuur van de verf;
- "airless spuiten": het verstuiven van de verf zonder luchtstroom door deze onder zeer hoge druk van circa 4.000 tot circa 20.000 kPa door een nauwe hardmetalen sproeier te spuiten;
- "elektrostatisch spuiten": het verstuiven van verf door middel van een elektrische hoogspanning van circa 90 tot circa 175 kV;
- "elektroforetisch lakken": het aanbrengen van lak door middel van een dompeltank waarin zich de met water verdunbare lak bevindt en waarbij tussen het voorwerp en de wand van de tank een elektrische gelijkspanning wordt aangelegd.
- "emailleren": het op voorwerpen tot smelten brengen van een glasachtige massa die vervolgens in een emailleeroven op hoge temperatuur (circa 800 tot circa 900° C) wordt gebrand met email als resultaat;
- "moffelen": het versneld laten drogen en doorharden van laklagen op voorwerpen door toepassing van objecttempera-turen boven 100 °C.
DEFINITIES BODEM
1° bodem : de bovenste laag van de aardkorst die begrensd is door het vaste gesteente en het aardoppervlak. De bodem bestaat uit minerale deeltjes, organisch materiaal, water, lucht en levende organismen;
2° ondergrond : het gedeelte van de aardkorst dat onder de bodem ligt;
3° bodemmaterialen : de bodemmaterialen, vermeld in artikel 2, 33°, van het Bodemdecreet van 27 oktober 2006.
DEFINITIES PESTICIDEN (hoofdstuk 5.5.)
1° « pesticide » :
a) een gewasbeschermingsmiddel : een gewasbeschermingsmiddel als vermeld in artikel 2 van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
b) een biocide : een biocide als vermeld in artikel 1, § 1, 1°, van het koninklijk besluit van 22 mei 2003 betreffende het op de markt brengen en het gebruiken van biociden;
2° « restvloeistoffen » :
met gewasbeschermingsmiddelen gecontamineerde vloeistoffen, namelijk :
a) de sterk verdunde tankmengsels die overblijven, na doeltreffende reiniging op het veld, van de apparatuur, voor de toepassing van gewasbeschermingsmiddelen;
b) vloeistoffen van het morsen tijdens het vullen van de apparatuur voor de toepassing van gewasbeschermingsmiddelen;
c) vloeistoffen, afkomstig van een inrichting voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, horende bij een inrichting voor de opslag en het behandelen van restvloeistoffen;
```

