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
  "seconds": 12.5,
  "detail": "run by the remote factory executor at c031cb02ac34921980926c688a98245b195f5da9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.4,
  "detail": "run by the remote factory executor at c031cb02ac34921980926c688a98245b195f5da9"
 }
]
```

## lk-9b3b226d-d85f-4b82-b7c5-c31cb8d51c08

- inputSha256: `ed64852e13e17fe2e78b1d0c2326ac4b229011c9c3c1e5a93f6875b9a5d3d149`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-9b3b226d-d85f-4b82-b7c5-c31cb8d51c08",
 "kind": "obligation",
 "title": "Archived adequacy of combined air monitoring sources",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-9b3b226dd85f0b82e7c5c31c",
   "versionId": "",
   "versionStart": "2007-03-16",
   "versionEnd": "2026-12-10",
   "quote": "§ 11. In zones en agglomeraties waarin de informatie uit vaste meetstations wordt aangevuld met informatie uit andere bronnen, zoals emissie-inventarissen, indicatieve meetmethoden of luchtkwaliteitsmodellen, moet het aantal geïnstalleerde vaste meetstations en de ruimtelijke resolutie van andere technieken toereikend zijn om de concentraties van verontreinigende stoffen in de lucht overeenkomstig bijlage 2.5.8.3, deel I, en bijlage 2.5.8.4, deel I, te kunnen bepalen."
  }
 ],
 "actor": {
  "text": "Party responsible for ambient air monitoring",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Ensure sufficient fixed monitoring stations and spatial resolution of supplementary techniques to determine pollutant concentrations under the referenced annexes.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Where fixed-station information is supplemented by other sources.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.",
  "Archived article 2.5.7.2 version is labelled ending 2026-12-10; successor must be checked."
 ]
}
```

### flemish-vlarem-ii-1995 p-5643bdb8cbc6e065d9db0004 (context)

```text
§ 10. Waar regionale patronen van de invloed op ecosystemen worden beoordeeld, kan het gebruik van bio-indicatoren worden overwogen.
```

### flemish-vlarem-ii-1995 p-9b3b226dd85f0b82e7c5c31c (cited)

```text
§ 11. In zones en agglomeraties waarin de informatie uit vaste meetstations wordt aangevuld met informatie uit andere bronnen, zoals emissie-inventarissen, indicatieve meetmethoden of luchtkwaliteitsmodellen, moet het aantal geïnstalleerde vaste meetstations en de ruimtelijke resolutie van andere technieken toereikend zijn om de concentraties van verontreinigende stoffen in de lucht overeenkomstig bijlage 2.5.8.3, deel I, en bijlage 2.5.8.4, deel I, te kunnen bepalen.
```

### flemish-vlarem-ii-1995 p-7c204d485572d8af7d416b79 (context)

```text
§ 12. De kwaliteitsdoelstellingen voor de gegevens zijn vastgelegd in bijlage 2.5.8.4, deel I. Als voor de beoordeling gebruik wordt gemaakt van luchtkwaliteitsmodellen, is bijlage 2.5.8.4, deel II van toepassing.
```

## lk-34606cdb-b111-4e1d-be49-3f07b8d51c09

- inputSha256: `a935da87c12267d7035e6f1d62a140281eb74c88273504a71062da83a5455986`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-34606cdb-b111-4e1d-be49-3f07b8d51c09",
 "kind": "reference",
 "title": "Bathing water standards and assessment annex",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-34606cdbb1116e1d5e493f07",
   "versionId": "",
   "versionStart": "2008-05-15",
   "versionEnd": "",
   "quote": "De milieukwaliteitsnormen waaraan de zwemwateren moeten voldoen, zijn bepaald in artikel 1 van deel II van bijlage 2.3.3."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-34606cdbb1116e1d5e493f07",
   "versionId": "",
   "versionStart": "2008-05-15",
   "versionEnd": "",
   "quote": "De bemonstering, controle, kwaliteitsbeoordeling en de indeling en kwaliteitsstatus worden uitgevoerd conform artikel 1 tot en met 3 van deel II van bijlage 2.3.3."
  }
 ],
 "actor": {
  "text": "Party responsible for bathing water assessment",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Use annex 2.3.3 part II article 1 for quality standards and articles 1–3 for sampling, control, assessment and classification.",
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
  "Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."
 ]
}
```

### flemish-vlarem-ii-1995 p-c2293900996539bbe83f3d79 (context)

```text
§ 14. De Vlaamse Milieumaatschappij brengt via de geëigende kanalen de Europese Commissie uiterlijk op 15 februari 2007 op de hoogte van de methoden voor de voorafgaande beoordeling van de luchtkwaliteit volgens artikel 2.5.3.10, 5°, van titel II van het VLAREM.
```

### flemish-vlarem-ii-1995 p-34606cdbb1116e1d5e493f07 (cited)

```text
ART. 2.3.3.1. (vanaf 2008-05-15)
De milieukwaliteitsnormen waaraan de zwemwateren moeten voldoen, zijn bepaald in artikel 1 van deel II van bijlage 2.3.3.
De bemonstering, controle, kwaliteitsbeoordeling en de indeling en kwaliteitsstatus worden uitgevoerd conform artikel 1 tot en met 3 van deel II van bijlage 2.3.3.
```

### flemish-vlarem-ii-1995 p-bc0c5469cbe9103666b05df8 (context)

```text
ART. 2.3.7.2.1. (vanaf 2008-05-15)
De Vlaamse ministers bevoegd voor leefmilieu en waterbeleid, en de Vlaamse minster bevoegd voor gezondheidsbeleid wijzen gezamenlijk, uiterlijk op 31 maart van elk kalenderjaar, alle zwemwateren aan. Bij de aanwijzingen worden de aanvang en de duur van het badseizoen bepaald.
```

## lk-93f6a434-e3a8-41cc-b4f8-290cb8d51c0a

- inputSha256: `b4c122e4f08fdaadd0dbee4171c745f3bc28358f7b6da5d0991689e27219ae44`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-93f6a434-e3a8-41cc-b4f8-290cb8d51c0a",
 "kind": "deadline",
 "title": "Bathing water designation publication and notice",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-93f6a434e3a851ccb4f8290c",
   "versionId": "",
   "versionStart": "2008-05-15",
   "versionEnd": "",
   "quote": "Het besluit vermeld in artikel 2.3.7.2.1 wordt bekendgemaakt in het Belgisch Staatsblad. De vaststelling als zwemwater in de zin van dit besluit wordt ook uiterlijk de dag voor de aanvang van het badseizoen ter plaatse kenbaar gemaakt overeenkomstig artikel 2.3.7.2.1. De Commissie wordt onverwijld in kennis gesteld van het besluit en, in voorkomend geval, van de redenen van een wijziging in de lijst van zwemwateren."
  }
 ],
 "actor": {
  "text": "Authority responsible for bathing water designation",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Publish the designation decision in the Belgian Official Gazette, communicate designation on site and notify the Commission including reasons for list changes where applicable.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "On-site notice by the day before bathing season; Commission notification without delay.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."
 ]
}
```

### flemish-vlarem-ii-1995 p-bc0c5469cbe9103666b05df8 (context)

```text
ART. 2.3.7.2.1. (vanaf 2008-05-15)
De Vlaamse ministers bevoegd voor leefmilieu en waterbeleid, en de Vlaamse minster bevoegd voor gezondheidsbeleid wijzen gezamenlijk, uiterlijk op 31 maart van elk kalenderjaar, alle zwemwateren aan. Bij de aanwijzingen worden de aanvang en de duur van het badseizoen bepaald.
```

### flemish-vlarem-ii-1995 p-93f6a434e3a851ccb4f8290c (cited)

```text
ART. 2.3.7.2.3. (vanaf 2008-05-15)
Het besluit vermeld in artikel 2.3.7.2.1 wordt bekendgemaakt in het Belgisch Staatsblad. De vaststelling als zwemwater in de zin van dit besluit wordt ook uiterlijk de dag voor de aanvang van het badseizoen ter plaatse kenbaar gemaakt overeenkomstig artikel 2.3.7.2.1. De Commissie wordt onverwijld in kennis gesteld van het besluit en, in voorkomend geval, van de redenen van een wijziging in de lijst van zwemwateren.
```

### flemish-vlarem-ii-1995 p-9f25b060a2ff10d0a28390bc (context)

```text
ART. 2.3.7.3.1. (vanaf 2008-05-15)
Op basis van de resultaten van de zwemwaterkwaliteitsbeoordeling, uitgevoerd overeenkomstig artikel 3 van deel II van bijlage 2.3.3, deelt de Vlaamse Milieumaatschappij het zwemwater, overeenkomstig de criteria, vermeld in artikel 4 van deel II van de bijlage 2.3.3., als volgt in :
1° slecht;
2° aanvaardbaar;
3° goed, of
4° uitstekend.
```

## lk-9f25b060-a2ff-40d0-b283-90bcb8d51c0b

- inputSha256: `16e5f5d0b761a86a08a8c09541c10ec8f8f7dfe1a17f0b626d4ca008cf424845`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-9f25b060-a2ff-40d0-b283-90bcb8d51c0b",
 "kind": "definition",
 "title": "Bathing water quality classification",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-9f25b060a2ff10d0a28390bc",
   "versionId": "",
   "versionStart": "2008-05-15",
   "versionEnd": "",
   "quote": "Op basis van de resultaten van de zwemwaterkwaliteitsbeoordeling, uitgevoerd overeenkomstig artikel 3 van deel II van bijlage 2.3.3, deelt de Vlaamse Milieumaatschappij het zwemwater, overeenkomstig de criteria, vermeld in artikel 4 van deel II van de bijlage 2.3.3., als volgt in :"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-9f25b060a2ff10d0a28390bc",
   "versionId": "",
   "versionStart": "2008-05-15",
   "versionEnd": "",
   "quote": "1° slecht;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-9f25b060a2ff10d0a28390bc",
   "versionId": "",
   "versionStart": "2008-05-15",
   "versionEnd": "",
   "quote": "2° aanvaardbaar;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-9f25b060a2ff10d0a28390bc",
   "versionId": "",
   "versionStart": "2008-05-15",
   "versionEnd": "",
   "quote": "3° goed, of"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-9f25b060a2ff10d0a28390bc",
   "versionId": "",
   "versionStart": "2008-05-15",
   "versionEnd": "",
   "quote": "4° uitstekend."
  }
 ],
 "actor": {
  "text": "VMM",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "action": {
  "text": "Classify bathing water using the assessment and annex criteria into poor, sufficient, good or excellent.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5"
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

### flemish-vlarem-ii-1995 p-93f6a434e3a851ccb4f8290c (context)

```text
ART. 2.3.7.2.3. (vanaf 2008-05-15)
Het besluit vermeld in artikel 2.3.7.2.1 wordt bekendgemaakt in het Belgisch Staatsblad. De vaststelling als zwemwater in de zin van dit besluit wordt ook uiterlijk de dag voor de aanvang van het badseizoen ter plaatse kenbaar gemaakt overeenkomstig artikel 2.3.7.2.1. De Commissie wordt onverwijld in kennis gesteld van het besluit en, in voorkomend geval, van de redenen van een wijziging in de lijst van zwemwateren.
```

### flemish-vlarem-ii-1995 p-9f25b060a2ff10d0a28390bc (cited)

```text
ART. 2.3.7.3.1. (vanaf 2008-05-15)
Op basis van de resultaten van de zwemwaterkwaliteitsbeoordeling, uitgevoerd overeenkomstig artikel 3 van deel II van bijlage 2.3.3, deelt de Vlaamse Milieumaatschappij het zwemwater, overeenkomstig de criteria, vermeld in artikel 4 van deel II van de bijlage 2.3.3., als volgt in :
1° slecht;
2° aanvaardbaar;
3° goed, of
4° uitstekend.
```

### flemish-vlarem-ii-1995 p-e5f6f53b998938b8706f8122 (context)

```text
ART. 2.3.7.3.2. (vanaf 2008-05-15)
De eerste indeling overeenkomstig de voorschriften van deze onderafdeling wordt uiterlijk op het einde van het badseizoen van 2015 voltooid.
```

## lk-e5f6f53b-9989-48b8-b06f-8122b8d51c0c

- inputSha256: `e450f6bd210baa2b24563d91a59e80bbe4a271640debf3ee95d31b28614d5a2e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-e5f6f53b-9989-48b8-b06f-8122b8d51c0c",
 "kind": "deadline",
 "title": "Historical initial bathing water classification deadline",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e5f6f53b998938b8706f8122",
   "versionId": "",
   "versionStart": "2008-05-15",
   "versionEnd": "",
   "quote": "De eerste indeling overeenkomstig de voorschriften van deze onderafdeling wordt uiterlijk op het einde van het badseizoen van 2015 voltooid."
  }
 ],
 "actor": {
  "text": "Party responsible for initial bathing water classification",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Complete initial classification under the subdepartment.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "By the end of the 2015 bathing season.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.",
  "Historical date or transition, not a new future compliance deadline."
 ]
}
```

### flemish-vlarem-ii-1995 p-9f25b060a2ff10d0a28390bc (context)

```text
ART. 2.3.7.3.1. (vanaf 2008-05-15)
Op basis van de resultaten van de zwemwaterkwaliteitsbeoordeling, uitgevoerd overeenkomstig artikel 3 van deel II van bijlage 2.3.3, deelt de Vlaamse Milieumaatschappij het zwemwater, overeenkomstig de criteria, vermeld in artikel 4 van deel II van de bijlage 2.3.3., als volgt in :
1° slecht;
2° aanvaardbaar;
3° goed, of
4° uitstekend.
```

### flemish-vlarem-ii-1995 p-e5f6f53b998938b8706f8122 (cited)

```text
ART. 2.3.7.3.2. (vanaf 2008-05-15)
De eerste indeling overeenkomstig de voorschriften van deze onderafdeling wordt uiterlijk op het einde van het badseizoen van 2015 voltooid.
```

### flemish-vlarem-ii-1995 p-1e581bf262950539f4b08be0 (context)

```text
ART. 2.3.7.3.3. (vanaf 2008-05-15)
De bevoegde instanties nemen realistische en evenredige maatregelen die naar hun oordeel passend zijn om het aantal als "uitstekend" of "goed" ingedeelde zwemwateren te doen toenemen. Op het einde van het badseizoen van 2015 moeten alle zwemwateren ten minste "aanvaardbaar" zijn. De Vlaamse Milieumaatschappij ziet erop toe dat die maatregelen tijdig worden genomen, neemt daartoe zo nodig zelf initiatieven of formuleert voorstellen aan de bevoegde instanties.
```

## lk-1e581bf2-6295-4539-b4b0-8be0b8d51c0d

- inputSha256: `4138163345048c8f06b0463d2eee20f522555d52bf84a911c06365dfa28da1a3`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-1e581bf2-6295-4539-b4b0-8be0b8d51c0d",
 "kind": "obligation",
 "title": "Bathing water improvement measures",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-1e581bf262950539f4b08be0",
   "versionId": "",
   "versionStart": "2008-05-15",
   "versionEnd": "",
   "quote": "De bevoegde instanties nemen realistische en evenredige maatregelen die naar hun oordeel passend zijn om het aantal als \"uitstekend\" of \"goed\" ingedeelde zwemwateren te doen toenemen. Op het einde van het badseizoen van 2015 moeten alle zwemwateren ten minste \"aanvaardbaar\" zijn. De Vlaamse Milieumaatschappij ziet erop toe dat die maatregelen tijdig worden genomen, neemt daartoe zo nodig zelf initiatieven of formuleert voorstellen aan de bevoegde instanties."
  }
 ],
 "actor": {
  "text": "Competent authorities and VMM",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Take realistic and proportionate appropriate measures to increase good and excellent bathing waters; VMM oversees timely action and may initiate or propose measures.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Historical target: all bathing waters at least sufficient at end of 2015.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.",
  "Historical date or transition, not a new future compliance deadline."
 ]
}
```

### flemish-vlarem-ii-1995 p-e5f6f53b998938b8706f8122 (context)

```text
ART. 2.3.7.3.2. (vanaf 2008-05-15)
De eerste indeling overeenkomstig de voorschriften van deze onderafdeling wordt uiterlijk op het einde van het badseizoen van 2015 voltooid.
```

### flemish-vlarem-ii-1995 p-1e581bf262950539f4b08be0 (cited)

```text
ART. 2.3.7.3.3. (vanaf 2008-05-15)
De bevoegde instanties nemen realistische en evenredige maatregelen die naar hun oordeel passend zijn om het aantal als "uitstekend" of "goed" ingedeelde zwemwateren te doen toenemen. Op het einde van het badseizoen van 2015 moeten alle zwemwateren ten minste "aanvaardbaar" zijn. De Vlaamse Milieumaatschappij ziet erop toe dat die maatregelen tijdig worden genomen, neemt daartoe zo nodig zelf initiatieven of formuleert voorstellen aan de bevoegde instanties.
```

### flemish-vlarem-ii-1995 p-5aed7b51b6bc0391ee11c99b (context)

```text
ART. 2.3.7.4.1. (vanaf 2008-05-15)
```

## lk-6e25512e-09a6-47ef-bcbf-6ef2b8d51c0e

- inputSha256: `6cdd627f398af2fb9be83cd5712b5cfed261523d068e03bd2b3a603d55952dc0`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-6e25512e-09a6-47ef-bcbf-6ef2b8d51c0e",
 "kind": "obligation",
 "title": "Cross-border bathing water cooperation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-6e25512e09a647ef3cbf6ef2",
   "versionId": "",
   "versionStart": "2008-05-15",
   "versionEnd": "",
   "quote": "Als de situatie in een stroomgebied grensoverschrijdende effecten heeft op de zwemwaterkwaliteit, werken de bevoegde instanties naar behoren samen, onder meer door passende informatie-uitwisseling en gezamenlijk optreden om die effecten te beheersen. De Vlaamse Milieumaatschappij] neemt daartoe in voorkomend geval de nodige initiatieven in relatie tot de samenwerkingsorganen die werden belast met taken inzake het waterkwaliteitsbeheer van de internationale stroomgebieden ingevolge internationale verdragen waarbij het Vlaamse Gewest partij is."
  }
 ],
 "actor": {
  "text": "Competent authorities and VMM",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Cooperate through information exchange and joint action; VMM takes appropriate initiatives with international river basin cooperation bodies.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "River basin situation has cross-border effects on bathing water quality.",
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

### flemish-vlarem-ii-1995 p-7cbfd33fa9bc79295ae7154c (context)

```text
§ 3. Zwemwaterprofielen worden voor het eerst vastgesteld uiterlijk op 24 maart 2011.
```

### flemish-vlarem-ii-1995 p-6e25512e09a647ef3cbf6ef2 (cited)

```text
ART. 2.3.7.6.1. (vanaf 2008-05-15)
Als de situatie in een stroomgebied grensoverschrijdende effecten heeft op de zwemwaterkwaliteit, werken de bevoegde instanties naar behoren samen, onder meer door passende informatie-uitwisseling en gezamenlijk optreden om die effecten te beheersen. De Vlaamse Milieumaatschappij] neemt daartoe in voorkomend geval de nodige initiatieven in relatie tot de samenwerkingsorganen die werden belast met taken inzake het waterkwaliteitsbeheer van de internationale stroomgebieden ingevolge internationale verdragen waarbij het Vlaamse Gewest partij is.
```

### flemish-vlarem-ii-1995 p-09caff0e076eecc56ebe028c (context)

```text
ART. 2.3.7.8.1. (vanaf 2008-05-15)
Met behoud van de toepassing van de procedure vermeld in artikel 2.3.7.2.2, richt de Vlaamse Milieumaatschappij een permanent meldpunt op. Via dat meldpunt kan het publiek met alle mogelijke communicatiemiddelen voorstellen, opmerkingen of klachten formuleren over de toestand van de zwemwaterkwaliteit.
```

## lk-839439c3-52c2-4865-a907-d9cac9e62d02

- inputSha256: `cbe7b13e8ff5d9d6c8f29001e516806d19cc88a73ef82f40c3735795c2d398b9`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-839439c3-52c2-4865-a907-d9cac9e62d02",
 "kind": "reference",
 "title": "Archived tank inspection trigger from sediment finding",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-839439c352c2f865e907d9ca",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "a) indien geen water en geen bezinksel in de houder wordt aangetroffen is verdere inwendige inspectie niet noodzakelijk;"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-839439c352c2f865e907d9ca",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "b) indien bezinksel in de houder wordt aangetroffen is inwendige inspectie noodzakelijk;"
  }
 ],
 "actor": {
  "text": "Party conducting the referenced tank inspection",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Under the described sampling procedure, no further internal inspection is necessary when neither water nor sediment is found; sediment requires internal inspection.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "The separate water-only criterion and applicable inspection scope require verification; no general exemption established.",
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
  "Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.",
  "Technical annex passage with inherited article label; exact annex and scope require original-source verification."
 ]
}
```

### flemish-vlarem-ii-1995 p-2d933bc60009bab031c911f6 (context)

```text
Aard van het geluid | Richtwaarden uitgedrukt als LAeq,1s in dB(A)
overdag | ‘s avonds | ‘s nachts
- fluctuerend | toepasselijke waarde | toepasselijke waarde | toepasselijke waarde
- incidenteel | +15 | +10 | +10
- impulsachtig | toepasselijke waarde | toepasselijke waarde | toepasselijke waarde
- intermitterend | +20 | +15 | +15
Toepasselijke waarde:
voor nieuwe inrichtingen: richtwaarde in bijlage 4.5.4 verminderd met 5;
voor bestaande inrichtingen: richtwaarde in bijlage 4.5.4.
Deze richtwaarden zijn niet van toepassing op het in- en uitgaande weg- en luchtverkeer.
(verv. B.V.R. 19 januari 1999, art. 289, I: 1 mei 1999)]
BIJLAGE 5.17.4. (vanaf )
[1. Toepassingsgebied
Deze regels van goed vakmanschap regelen de uitvoering van de bepaling van de aanwezigheid van water en slib in de houder en van verontreinging buiten de houder in het kader van de periodieke onderzoeken die op de vergunningsplichtige en meldingsplichtige houders dienen uitgevoerd te worden.
2. Doel
De bepaling van de aanwezigheid van water en slib heeft tot doel de aanwezigheid van een agressief milieu in de houder te controleren. De aanwezigheid van het slib wijst per definitie op een agressief milieu. De aanwezigheid van water wijst op een agressief milieu indien de pH lager is dan 6 of indien de elektrische geleidbaarheid hoger is dan 300 µS/cm.
De bepaling van de verontreiniging buiten de houder heeft tot doel vast te stellen of vuloperaties geen aanleiding hebben gegeven tot morsingen die bodempollutie teweeg hebben gebracht.
3. Omstandigheden van uitvoering
Het eventueel aanwezig water en/of slib bevindt zich in principe op de bodem van de houder. Om een goede bemonstering te kunnen uitvoeren is het noodzakelijk dat de houder goed op afschot ligt, zodanig dat het eventueel aanwezige water en/of slib kan worden bemonsterd. De bemonstering en/of verwijdering van het slib wordt vergemakkelijkt door de aanwezigheid van een mangat.
De bepaling van de verontreiniging buiten de houder gebeurt in de nabijheid van het mangat.
```

### flemish-vlarem-ii-1995 p-839439c352c2f865e907d9ca (cited)

```text
De vaststelling van de bodemverontreiniging buiten de houder gebeurt door de deskundige op organoleptische basis.
De gebruikte toestellen en/of apparaten zin deskundig gereinigd en gespoeld zodanig dat kruiscontaminatie uitgesloten is.
4. Wijze van uitvoering
4.1. Water- en slibbemonstering en analyse
Water- en slibbemonstering gebeurt door middel van een in messing uitgevoerde sonde. Via de onderopening van de sonde kan het eventueel aanwezige water en/of slib worden bemonsterd. De onderopening sluit automatisch bij het aar boven halen van de sonde; hierdoor wordt het aanwezige slib/water gevangen in de sonde. Bij het bovenhalen laat men de sonde leeglopen boven een filter, die boven een scheitrechter in aangebracht. Het eventueel aanwezige slib wordt in de filter opgevangen. De vloeistof loopt doorheen de filter in de scheitrechter, waar de waterige fase zich ontmengt van de olieachtige fase. De waterfase wordt afgelaten uit de scheitrechter in een beker. Met behulp van een geijkte geleidbaarheidsmeter en een geijkte pHmeter worden respectievelijk de elektrische geleidbaarheid en de pH gemeten. De beoordeling gebeurt op volgende basis:
a) indien geen water en geen bezinksel in de houder wordt aangetroffen is verdere inwendige inspectie niet noodzakelijk;
b) indien bezinksel in de houder wordt aangetroffen is inwendige inspectie noodzakelijk;
c) indien alleen water in de houder wordt aangetroffen is inwendige inspectie noodzakelijk indien:
- de specifieke elektrische geleidbaarheid meer is dan 300 [mS/cm (verv. B.V.R. 28 november 2003, art. 55, I: 1 apri 2004)]
- de zuurtegraad lager is dan pH 6.
4.2. Vaststelling van bodemverontreiniging buiten de houder
De vaststelling van de bodemverontreiniging buiten de houder gebeurt door de deskundige op organoleptische basis. Hierbij wordt in de vulput (mangat) nagekeken of er zich geen morsingen hebben voorgedaa. Verder kunnen met behulp van een handboor op verschillende visuele plaatsen rond het vulpunt oppervlakkige monsters worden genomen. Op basis van geurwaarnemingen kan vastgesteld worden of er zich bodemverontreiniging heeft voorgedaan.
Indien uit de organoleptische waarnemingen bodemverontreinging blijkt, is nader bodemonderzoek noodzakelijk door een erkend deskundige (laboratorium). (verv. B.V.R. 19 januari 1999, art. 299, I: 1 mei 1999)]
BIJLAGE 5.17.5. (vanaf )
[1. CORROSIE VAN ONDERGRONDSE STRUCTUREN
1.1. INLEIDING
Van ondergrondse opslagtanks verwacht men een lange levensduur. Vele halen dit echter niet en falen door corrosie. Het gevolg is o.m. het verlies van de inhoud van de tank en een vervuiling van het milieu, met als resultaten een vernietiging van de lokale plantengroei, vervuiling van het grondwater en mogelijk zelfs veiligheids- of gezondheidsrisico's.
Het tijdig detecteren van corrosie bij ingegraven opslagtanks is niet eenvoudig en de kosten voor het herstellen van de corrosieschade liggen zeer hoog. Daarom moet men vooraf de risico's op corrosie onderzoeken en, op basis hiervan, een efficiënte bescherming tegen corrosie voorzien.
In deze tekst zullen de verschillende specifieke factoren, die het ondergronds corrosieproces beïnvloeden, behandeld worden en zal worden aangegeven hoe de corrosiviteit van een bepaalde bodem kan worden geschat. Tevens wordt beschreven hoe kan worden voorzien in een adequate corrosiebescherming, bijvoorbeeld d.m.v. een zgn. kathodische bescherming (KB).
1.2. CORROSIE: OMSCHRIJVING
```

### flemish-vlarem-ii-1995 p-861cf63ea76c5741742b0917 (context)

```text
Corrosie. is de fysische en chemische verandering van een metaal onder de invloed van een vochtig agressief milieu, waarbij zijn functionele eigenschappen degenereren. Metalen constructies in water of in een vochtige bodem kunnen ernstig worden aangetast. Vooral staal is erg gevoelig voor corrosie, maar ook zink (incl. gegalvaniseerd ijzer of staal), aluminium, lood en koper kunnen onder bepaalde omstandigheden corroderen.
Allerlei factoren spelen een rol in het corrosieproces van een metaal: de aard van het metaal, de aard van de bodem of het milieu (incl. de aanwezigheid en de samenstelling van het grondwater, de temperatuur, enz...), evenals uitwendige elektrische invloeden waaraan het materiaal mogelijk is blootgesteld (bv. zwerfstromen), of de doeltreffendheid van eventueel aanwezige beschermingen.
1.3. INVLOEDSFACTOREN EN BIJZONDERE CORROSIEPROBLEMEN BIJ ONDERGRONDSE STRUCTUREN
1.3.1. Het zuurstofgehalte
Corrosie betekent in vele gevallen het vormen van metaaloxides. Hiervoor is de aanwezigheid van zuurstof in de grond noodzakelijk (tenzij bij aantasting door sommige zuren en bij bacteriologische corrosie). Het totaal zuurstofgehalte is afhankelijk van de grond, en in het bijzonder van de porositeit. Het zuurstofgehalte varieert eveneens als functie van de temperatuur en de druk van de externe atmosfeer. Zo zal - in principe - in goed verluchte gronden de corrosiereactie vlugger kunnen verlopen dan in gronden waar de zuurstoftoevoer belemmerd wordt. Dit is in praktijk echter vaak net niet het geval, door een veelheid van andere secundaire factoren, waaronder het optreden van differentiële beluchting, of door bacteriologische activiteit in anaërobe gronden.
De samenstelling van de lucht in de grond is gelijkaardig aan die boven de grond, maar de C02-concentratie ligt iets hoger tengevolge van de biologische processen in de grond.
Tenslotte is de zuurstoftoevoer boven het grondwaterniveau groter dan eronder.
1.3.2. Differentiële beluchting
Wanneer de zuurstoftoevoer verschilt tussen twee zones van een opslagtank, kan dit tot significante corrosieproblemen leiden. Immers, het gevolg hiervan is het ontstaan van een galvanische zuurstofcel. Zo' n situatie kan bv. ontstaan wanneer een gedeelte van de tank onder het grondwaterniveau ligt, of wanneer verschillende zijden van de tank zij n blootgesteld aan sterk ongelijksoortige bodemsoorten. Dit laatste kan bijvoorbeeld gebeuren wanneer een nieuwe tank op de ongeroerde bodem van een kuil wordt geplaatst en (slechts gedeeltelijk) met een verschillende grondsoort wordt omstort.
1.3.3. Het watergehalte
De aanwezigheid van water is een noodzaak voor de goede werking van de corrosiecellen. Grote verschillen in watergehalte zijn te vinden boven het grondwaterniveau {eronder is de grond immers verzadigd aan water). Het water is hier gevangen in de poriën tussen de grondkorrels, terwijl er eveneens waterdoorsijpeling aanwezig is tengevolge van regen, het smelten van sneeuw, enz...
Het is dus dit water, afhankelijk van de lokale klimaatsomstandigheden, dat samen met de elektrische geleidbaarheid (zie verder), het zuurstof- en het C02-gehalte de belangrijkste parameters voor de ondergrondse corrosie vormt. Water dat C02 bevat zal bij voorkeur basische carbonaten oplossen, waardoor de buffercapaciteit verminderd wordt en mogelijk de pH van de bodem gaat dalen.
Ook organische stoffen in het grondwater zijn in dit opzicht belangrijk. Deze organische stoffen zijn voornamelijk afkomstig van rottende planten en van de bacteriologische activiteit. Ze worden door het water in de bovenste humusrijke . grondzones geabsorbeerd en degraderen voor het grootste deel tijdens de doorsijpeling. De zuren vormen de belangrijkste fractie. Zo kan het grondwater in veengronden pH-waarden tot 3 bereiken; Over het algemeen moet het grondwater onder humusrijke grond als corrosief beschouwd worden.
De organische zuren die in sommige gronden door microbiologische processen gevormd worden (bv. melk-, wijnsteen-, citroen-, boter- en salicylzuur) zijn niet stabiel in de grond. Maar, zoals de anorganische zuren (bv. koolzuur) zorgen ze wel voor een versnelde 'oplossing van de minerale bestanddelen in het grondwater.
1.3.4. Chemische eigenschappen van de grond
De pH-waarde - De pH-waarde van een bodem wordt bepaald door het koolzuurgehalte, 'de mineralen, de organische en anorganische zuren geproduceerd door de micro-organismen en, meer recentelijk, door de vervuilingen tengevolge van de menselijke activiteiten (bv. zure regen, bemesting, strooizouten, ...).
Meestal zal men een pH tussen 5 en 8 vinden. Bij deze pH-condities zal de corrosiviteit door andere factoren dan de pH bepaald worden. In ontkalkte gronden, turfgronden, vervuilde gronden en gronden gelegen onder zuur plantaardig materiaal (bv. onder naaldbomen) kan de pH tot 4,5 - 3,5 dalen. Onder deze omstandigheden kan er bv. op staal geen sprake meer zijn van een passiverende roestlaag.
Oplosbare zouten - Deze ontstaan door de actie van het grondwater op de grondmineralen. De zoutconcentratie is relatief laag (tussen 8O.en 1500 ppm) in gebieden met weinig regenval. In regio's met hevige neerslag stijgt de zoutconcentratie in de diepere ondergronden, en dit tengevolge van de beduidende uitloging.
In droge gebieden ligt het zoutgehalte meestal hoog. Deze zouten blijven immers bij het verdampen van het water achter in de bovenste grondlagen. Zo vindt men ook hoge zoutconcentraties in gebieden waar vroeger zeebeddingen waren. Verdamping beïnvloedt vooral de natriumsulfaat- en de natriumchlorideconcentraties.
Het natuurlijk zoutgehalte kan plaatselijk verstoord worden door bemesting, industrieel afval of strooizouten.
```

## lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a

- inputSha256: `d0f101d03c44b6ccda05ace64df50c429296f06c7f5a2da1eec45e2afd0e3b27`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a",
 "kind": "obligation",
 "title": "Archived corrosion measurement equipment verification log",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-ebc1cedfe7ddf4cf4647fb0e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De instrumenten en bij horende uitrusting moeten in een goede conditie worden gehouden en regelmatig op hun nauwkeurigheid worden onderzocht. Hierbij zal door de bevoegde corrosiedeskundige of het bevoegde corrosiebureau een logboek van de verrichte verificaties worden bijgehouden."
  }
 ],
 "actor": {
  "text": "Competent corrosion expert or bureau",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Maintain instruments and associated equipment in good condition, check accuracy regularly and keep a log of verifications.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule.",
  "Technical annex passage with inherited, unreliable article label; confirm annex identity and applicability in the original before use."
 ]
}
```

### flemish-vlarem-ii-1995 p-ac07e306df4ffd434a0a0d0e (context)

```text
- H. Steinrath, "Untersuchungsmethoden zur Beurteilung der Aggressivität von Böden" (Methoden voor de beoordeling van bodemagressiviteit) , 1966, DVGW, Eschborn;
- A.W. Peabody, "Control of pipeline corrosion", NACE, Houston;
- J.H. Morgan, "Cathodie Protection", NACE, Houston.
Bij twijfel of betwisting, zal de textuur van de bodem (zie corrosiviteitsfactor 2.1.) vastgesteld worden aan de hand van de 'elutreerbare fractie'. Geëigende bepalingstechnieken zijn beschreven in de hierboven geciteerde bronnen (DIN 50 929 en H. Steinrath, "Untersuchungsmethoden zur Beurteilung der Aggressivität von Böden"), alsmede in ASTM 0422.
M.b.t. het gebruik van apparatuur, zal het bevoegde corrosiebureau of de bevoegde corrosiedeskundige zorg dragen voor een regelmatige ijking of controle van de goede werking (in principe minstens maandelijks). Een logboek van deze controles zal worden bijgehouden.
2.2.1 Bepaling van de specifieke weerstand van de bodem (bodemresistiviteit)
Voor- de bepaling van de resistiviteit van de bodem mag een van de drie volgende technieken worden aangewend:
1° In-situ 4 punts Wenner methode;
2° In-situ Sensor Tube methode;
3° On-site bepaling van de resistiviteit van een grondmonster ('soil box' methode): Hierbij worden de grondmonsters veelal genomen door middel van een grondboring (typische diameter = 70 mm). Van de genomen monsters wordt direct de specifieke elektrische bodemweerstand bepaald.
Voor geëigende bepalingstechnieken wordt verwezen naar de normen ASTM G57, NP A 05-250/251 (Annexe A), of BS CP 1013.
2.2.2. Bepaling van de pH waarde en waterinhoud (vochtgehalte)
De pH-waarde van de bodem wordt in-situ bepaald, door het rechtstreeks plaatsen van de pHelektrode in de grond. Indien de bodem te droog is om een stabiele en betrouwbare aflezing te krijgen, of op het ogenblik van de meting te droog is in vergelijking met normale seizoensomstandigheden, wordt hij bevochtigd met gedestilleerd water tot een representatief vochtgehalte. Vóór elke test, of minstens tijdens de dag van de meting, zal de pH meter en -elektrode zijn gecalibreerd geworden met geschikte ijkvloeistoffen. Na de test wordt de pH-elektrode grondig met water gespoeld, teneinde eventuele grondresten te verwijderen en beschadiging van het elektrode-membraan te voorkomen.
Geëigende pH-bepalingstechnieken zijn verder beschreven in de normen ASTM G5l en BS-1377. Waterinhoud (vochtgehalte) kan worden bepaald als beschreven in BS 1377.
2.2.3. Potentiaalmeting van de ondergrondse structuur en bepaling van de redoxpotentiaal van de bodem
De meting van de elektrochemische potentiaal van de ondergrondse structuur (opslagtank, met eventueel verbindingsleidingen) gebeurt met behulp van een regelmatig gecalibreerde referentieelektrode en meetapparatuur zoals beschreven onder 3.4.2. (cfr.infra). Bij moeilijke stabilisatie (mogelijk het gevolg van zwerfstromen) wordt met de meest ongunstige waarde (d.w.z. de minst negatieve) rekening gehouden. Ter detectie van zwerfstromen kan eventueel een continue potentiaalmeting en -registratie gedurende een aantal uren (of dagen) worden uitgevoerd. Hiertoe bestaan in de handel speciale dataloggers of recorders.
De bepaling van de redoxpotentiaal van de bodem gebeurt aan de hand van een meting van de evenwichtspotentiaal van een geplatineerde. platinumelektrode, die (tijdelijk) in de bodem wordt geplaatst in de buurt van de opslagtank. De potentiaalmeting gebeurt analoog aan de hierboven beschreven potentiaalmeting van de ondergrondse structuur en wordt slechts uitgevoerd nadat de potentiaal van de platinumelektrode voldoende gestabiliseerd is. Bij moeilijke stabilisatie wordt de - meest ongunstige waarde (d.w.z. de laagste waarde: minst positieve of meest negatieve) genomen.
Overige details van een geëigende bepalingstechniek zijn beschreven in de norm BS CP 1021.
2.3. ALGEMENE BEMERKINGEN
Bij de tijdelijke aanwezigheid van een bronbemalings- of draineringsinstallatie op het ogenblik van het bodemonderzoek, zal het grondmonster op representatieve wijze worden bevochtigd met het opgepompte grondwater.
```

### flemish-vlarem-ii-1995 p-ebc1cedfe7ddf4cf4647fb0e (cited)

```text
De instrumenten en bij horende uitrusting moeten in een goede conditie worden gehouden en regelmatig op hun nauwkeurigheid worden onderzocht. Hierbij zal door de bevoegde corrosiedeskundige of het bevoegde corrosiebureau een logboek van de verrichte verificaties worden bijgehouden.
[2.4. CODES VAN GOEDE PRAKTIJK
De bepaling van de corrosiviteit van de bodem dient te gebeuren overeenkomstig deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline bodemcorrosie. (ing. BVR 19 januari 1999, art. 299, I: 1 mei 1999)]
3. KATHODISCHE BESCHERMING
3.1. ALGEMEEN
Diverse internationale standaarden of codes van goede praktijk kunnen als leiddraad dienen voor een
correcte uitvoering van een kathodische bescherming (KB) van een ondergrondse structuur.
Voorbeelden zijn:
- Ontwerptekst voor Belgische Norm (‘Protection Cathodique’) - NBN Document 207 CR/23, dd. 1989-12-07;
- Nederlandse Praktijkrichtlijn NPR 6912: "Kathodische Bescherming";
- British Standard: Code of Practice C.P. 1021: "Cathodic protection";
- NACE International: Recommended Practice RP0285: "Control of external corrosion on metallic buried, partially buried, or submerged liquid storage systems;
- NACE International: Recommended practice RP0169: "Control of external corrosion on underground or submerged metallic piping systems".
Deze, of gelijkwaardige richtlijnen, zijn aanvaardbaar in het kader van de huidige VLAREM bepalingen als code van goede praktijk voor het ontwerp, installatie en onderhoud van een KB installatie. Een aantal concrete richtlijnen en vereisten worden hieronder samengevat.
De verplichte controles en hun periodiciteit zijn vermeld in de VLAREM hoofdtekst.
Diverse internationale standaarden (o.m. NACE Recommended practices) bevatten tevens interessante technische aanwijzingen voor de correcte uitvoering van elektrische isolaties of het aanbrengen of de controle van bekledingen (zie verder).
3.2. ONTWERP VAN DE TE BESCHERMEN CONSTRUCTIE (OPSLAGHOUDER EN LEIDINGEN)
3.2.1. Bekleding van de ondergrondse opslaghouder (en leidingen in contact met de grond)
Toepassing van kathodische bescherming vereist een hiertoe geschikte uitwendige bekleding van de metalen tankwand . Deze bekleding moet inert zijn, voldoende elektrisch isoleren en bovendien goed op het metaal hechten teneinde indringen van water tussen bekleding en tankwand te voorkomen. Bij het aanvullen van de tanksleuf moeten stenen en andere materialen die de tankbekleding kunnen beschadigen, worden verwijderd.
Een aantal veel gebruikte bekledingsmaterialen zijn beschreven onder 1.4.2 hierboven. Bekledingen met verzeepbare verven mogen niet onder de grond in combinatie met kathodische bescherming worden toegepast, aangezien deze vlug zullen beschadigd worden.
```

### flemish-vlarem-ii-1995 p-71ab20279cc1ddbee380faa6 (context)

```text
3.2.2. Elektrische isolatie
Het te beschermen object moet normaliter elektrisch worden gescheiden van niet in de bescherming op te nemen elektrisch geleidende constructies, zoals aansluitende leidingen, mantelbuizen, pijpondersteuningen, constructies van gewapend beton en bovengrondse constructies.
(NOTA: aansluitende ondergrondse leidingen zijn vaak de eerste bron van lekken tengevolge van corrosie; het verdient dan ook aanbeveling deze leidingen -waar mogelijk- in de KB installatie op te nemen.)
De elektrische scheiding kan worden verkregen door het inbouwen van isolatiestukken zoals koppelingen, afstandhouders, enz.
Deze isolatiestukken kunnen onder andere worden toegepast :
- bij aansluitingen op transportleidingen zowel in toevoer- als in distributieleidingen, evenals op de overgang naar bovengrondse apparatuur;
- bij de verbinding van twee verschillende metalen, waarbij galvanische corrosie zou kunnen ontstaan;
- op daartoe noodzakelijke plaatsen in zwerfstroomgebieden;
- bij metalen mantelbuisconstructies, doorvoeringen in gewapend beton of in andere geleidende constructies (afstandhouders).
Anderzijds moet men er zich van verzekeren dat er een elektrische continuïteit bestaat van de verschillende delen van de te beschermen ondergrondse constructie.
Op plaatsen waar een ontvlambaar gasmengsel kan voorkomen, moeten tevens maatregelen worden genomen die vonkvorming uitsluiten. Het volledige KB systeem dient bovendien te voldoen aan alle wettelijke bepalingen terzake m.b.t. elektrische installaties (AREI).
Het verdient verder aanbeveling de te beschermen tank op voldoen de afstand van andere geleidende objecten te plaatsen. De aanbevolen minimumafstanden zijn:
- tussen twee ondergrondse houders: 0,5 m
- tot ondergrondse hoogspanningsleidingen of mastfunderingen van bovengrondse hoogspanningsleidingen: 5 m
- tot bovengrondse hoogspanningsleidingen, gerekend vanaf de verticale projectie tot leidingen:
25 m.
3.2.3. Meetpunten en aansluiting meetdraden
Meetpunten voor potentiaal-, spannings-, stroom- en/of isolatiemetingen moeten op een voldoend aantal plaatsen zijn aangebracht teneinde de werking van de kathodische bescherming te kunnen beoordelen.
Alle (elektrische) aansluitingen moeten zorgvuldig en vakkundig worden uitgevoerd, zodat een goede hechting en een goede elektrische geleiding ook in de toekomst zijn verzekerd. Voor een blijvend goede verbinding kunnen meetdraden bij voorkeur worden aangesloten m.b.v. thermietlassen. Mechanische verbindingen mogen eveneens worden toegepast mits een blijvend elektrisch contact is verzekerd.
Het einde van de meetdraad moet zodanig (in een aansluitkast) zijn gemonteerd dat potentiaalmetingen makkelijk uitvoerbaar zijn. Meetaansluitingen moeten bij voorkeur tot boven het maaiveld reiken en eindigen in een beschermde ruimte, meestal een aansluitpot of een holle paal. De meetdraden moeten bovendien lang en sterk genoeg zijn om breuk te vermijden. Een doorsnede van 10 mm2 is gebruikelijk.
```

## lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b

- inputSha256: `2f62d53b9f8b437882151e33f5e92b8f73fea514f26741e7d3339e83dbcfa333`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b",
 "kind": "obligation",
 "title": "Archived cathodic protection coating requirements",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-ebc1cedfe7ddf4cf4647fb0e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Toepassing van kathodische bescherming vereist een hiertoe geschikte uitwendige bekleding van de metalen tankwand . Deze bekleding moet inert zijn, voldoende elektrisch isoleren en bovendien goed op het metaal hechten teneinde indringen van water tussen bekleding en tankwand te voorkomen. Bij het aanvullen van de tanksleuf moeten stenen en andere materialen die de tankbekleding kunnen beschadigen, worden verwijderd."
  }
 ],
 "actor": {
  "text": "Party applying cathodic protection to a metal tank",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Use suitable external coating that is inert, electrically insulating and adheres to metal; remove stones and materials that may damage it when backfilling the tank trench.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Cathodically protected metal tank.",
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
  "Technical annex passage with inherited, unreliable article label; confirm annex identity and applicability in the original before use."
 ]
}
```

### flemish-vlarem-ii-1995 p-ac07e306df4ffd434a0a0d0e (context)

```text
- H. Steinrath, "Untersuchungsmethoden zur Beurteilung der Aggressivität von Böden" (Methoden voor de beoordeling van bodemagressiviteit) , 1966, DVGW, Eschborn;
- A.W. Peabody, "Control of pipeline corrosion", NACE, Houston;
- J.H. Morgan, "Cathodie Protection", NACE, Houston.
Bij twijfel of betwisting, zal de textuur van de bodem (zie corrosiviteitsfactor 2.1.) vastgesteld worden aan de hand van de 'elutreerbare fractie'. Geëigende bepalingstechnieken zijn beschreven in de hierboven geciteerde bronnen (DIN 50 929 en H. Steinrath, "Untersuchungsmethoden zur Beurteilung der Aggressivität von Böden"), alsmede in ASTM 0422.
M.b.t. het gebruik van apparatuur, zal het bevoegde corrosiebureau of de bevoegde corrosiedeskundige zorg dragen voor een regelmatige ijking of controle van de goede werking (in principe minstens maandelijks). Een logboek van deze controles zal worden bijgehouden.
2.2.1 Bepaling van de specifieke weerstand van de bodem (bodemresistiviteit)
Voor- de bepaling van de resistiviteit van de bodem mag een van de drie volgende technieken worden aangewend:
1° In-situ 4 punts Wenner methode;
2° In-situ Sensor Tube methode;
3° On-site bepaling van de resistiviteit van een grondmonster ('soil box' methode): Hierbij worden de grondmonsters veelal genomen door middel van een grondboring (typische diameter = 70 mm). Van de genomen monsters wordt direct de specifieke elektrische bodemweerstand bepaald.
Voor geëigende bepalingstechnieken wordt verwezen naar de normen ASTM G57, NP A 05-250/251 (Annexe A), of BS CP 1013.
2.2.2. Bepaling van de pH waarde en waterinhoud (vochtgehalte)
De pH-waarde van de bodem wordt in-situ bepaald, door het rechtstreeks plaatsen van de pHelektrode in de grond. Indien de bodem te droog is om een stabiele en betrouwbare aflezing te krijgen, of op het ogenblik van de meting te droog is in vergelijking met normale seizoensomstandigheden, wordt hij bevochtigd met gedestilleerd water tot een representatief vochtgehalte. Vóór elke test, of minstens tijdens de dag van de meting, zal de pH meter en -elektrode zijn gecalibreerd geworden met geschikte ijkvloeistoffen. Na de test wordt de pH-elektrode grondig met water gespoeld, teneinde eventuele grondresten te verwijderen en beschadiging van het elektrode-membraan te voorkomen.
Geëigende pH-bepalingstechnieken zijn verder beschreven in de normen ASTM G5l en BS-1377. Waterinhoud (vochtgehalte) kan worden bepaald als beschreven in BS 1377.
2.2.3. Potentiaalmeting van de ondergrondse structuur en bepaling van de redoxpotentiaal van de bodem
De meting van de elektrochemische potentiaal van de ondergrondse structuur (opslagtank, met eventueel verbindingsleidingen) gebeurt met behulp van een regelmatig gecalibreerde referentieelektrode en meetapparatuur zoals beschreven onder 3.4.2. (cfr.infra). Bij moeilijke stabilisatie (mogelijk het gevolg van zwerfstromen) wordt met de meest ongunstige waarde (d.w.z. de minst negatieve) rekening gehouden. Ter detectie van zwerfstromen kan eventueel een continue potentiaalmeting en -registratie gedurende een aantal uren (of dagen) worden uitgevoerd. Hiertoe bestaan in de handel speciale dataloggers of recorders.
De bepaling van de redoxpotentiaal van de bodem gebeurt aan de hand van een meting van de evenwichtspotentiaal van een geplatineerde. platinumelektrode, die (tijdelijk) in de bodem wordt geplaatst in de buurt van de opslagtank. De potentiaalmeting gebeurt analoog aan de hierboven beschreven potentiaalmeting van de ondergrondse structuur en wordt slechts uitgevoerd nadat de potentiaal van de platinumelektrode voldoende gestabiliseerd is. Bij moeilijke stabilisatie wordt de - meest ongunstige waarde (d.w.z. de laagste waarde: minst positieve of meest negatieve) genomen.
Overige details van een geëigende bepalingstechniek zijn beschreven in de norm BS CP 1021.
2.3. ALGEMENE BEMERKINGEN
Bij de tijdelijke aanwezigheid van een bronbemalings- of draineringsinstallatie op het ogenblik van het bodemonderzoek, zal het grondmonster op representatieve wijze worden bevochtigd met het opgepompte grondwater.
```

### flemish-vlarem-ii-1995 p-ebc1cedfe7ddf4cf4647fb0e (cited)

```text
De instrumenten en bij horende uitrusting moeten in een goede conditie worden gehouden en regelmatig op hun nauwkeurigheid worden onderzocht. Hierbij zal door de bevoegde corrosiedeskundige of het bevoegde corrosiebureau een logboek van de verrichte verificaties worden bijgehouden.
[2.4. CODES VAN GOEDE PRAKTIJK
De bepaling van de corrosiviteit van de bodem dient te gebeuren overeenkomstig deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline bodemcorrosie. (ing. BVR 19 januari 1999, art. 299, I: 1 mei 1999)]
3. KATHODISCHE BESCHERMING
3.1. ALGEMEEN
Diverse internationale standaarden of codes van goede praktijk kunnen als leiddraad dienen voor een
correcte uitvoering van een kathodische bescherming (KB) van een ondergrondse structuur.
Voorbeelden zijn:
- Ontwerptekst voor Belgische Norm (‘Protection Cathodique’) - NBN Document 207 CR/23, dd. 1989-12-07;
- Nederlandse Praktijkrichtlijn NPR 6912: "Kathodische Bescherming";
- British Standard: Code of Practice C.P. 1021: "Cathodic protection";
- NACE International: Recommended Practice RP0285: "Control of external corrosion on metallic buried, partially buried, or submerged liquid storage systems;
- NACE International: Recommended practice RP0169: "Control of external corrosion on underground or submerged metallic piping systems".
Deze, of gelijkwaardige richtlijnen, zijn aanvaardbaar in het kader van de huidige VLAREM bepalingen als code van goede praktijk voor het ontwerp, installatie en onderhoud van een KB installatie. Een aantal concrete richtlijnen en vereisten worden hieronder samengevat.
De verplichte controles en hun periodiciteit zijn vermeld in de VLAREM hoofdtekst.
Diverse internationale standaarden (o.m. NACE Recommended practices) bevatten tevens interessante technische aanwijzingen voor de correcte uitvoering van elektrische isolaties of het aanbrengen of de controle van bekledingen (zie verder).
3.2. ONTWERP VAN DE TE BESCHERMEN CONSTRUCTIE (OPSLAGHOUDER EN LEIDINGEN)
3.2.1. Bekleding van de ondergrondse opslaghouder (en leidingen in contact met de grond)
Toepassing van kathodische bescherming vereist een hiertoe geschikte uitwendige bekleding van de metalen tankwand . Deze bekleding moet inert zijn, voldoende elektrisch isoleren en bovendien goed op het metaal hechten teneinde indringen van water tussen bekleding en tankwand te voorkomen. Bij het aanvullen van de tanksleuf moeten stenen en andere materialen die de tankbekleding kunnen beschadigen, worden verwijderd.
Een aantal veel gebruikte bekledingsmaterialen zijn beschreven onder 1.4.2 hierboven. Bekledingen met verzeepbare verven mogen niet onder de grond in combinatie met kathodische bescherming worden toegepast, aangezien deze vlug zullen beschadigd worden.
```

### flemish-vlarem-ii-1995 p-71ab20279cc1ddbee380faa6 (context)

```text
3.2.2. Elektrische isolatie
Het te beschermen object moet normaliter elektrisch worden gescheiden van niet in de bescherming op te nemen elektrisch geleidende constructies, zoals aansluitende leidingen, mantelbuizen, pijpondersteuningen, constructies van gewapend beton en bovengrondse constructies.
(NOTA: aansluitende ondergrondse leidingen zijn vaak de eerste bron van lekken tengevolge van corrosie; het verdient dan ook aanbeveling deze leidingen -waar mogelijk- in de KB installatie op te nemen.)
De elektrische scheiding kan worden verkregen door het inbouwen van isolatiestukken zoals koppelingen, afstandhouders, enz.
Deze isolatiestukken kunnen onder andere worden toegepast :
- bij aansluitingen op transportleidingen zowel in toevoer- als in distributieleidingen, evenals op de overgang naar bovengrondse apparatuur;
- bij de verbinding van twee verschillende metalen, waarbij galvanische corrosie zou kunnen ontstaan;
- op daartoe noodzakelijke plaatsen in zwerfstroomgebieden;
- bij metalen mantelbuisconstructies, doorvoeringen in gewapend beton of in andere geleidende constructies (afstandhouders).
Anderzijds moet men er zich van verzekeren dat er een elektrische continuïteit bestaat van de verschillende delen van de te beschermen ondergrondse constructie.
Op plaatsen waar een ontvlambaar gasmengsel kan voorkomen, moeten tevens maatregelen worden genomen die vonkvorming uitsluiten. Het volledige KB systeem dient bovendien te voldoen aan alle wettelijke bepalingen terzake m.b.t. elektrische installaties (AREI).
Het verdient verder aanbeveling de te beschermen tank op voldoen de afstand van andere geleidende objecten te plaatsen. De aanbevolen minimumafstanden zijn:
- tussen twee ondergrondse houders: 0,5 m
- tot ondergrondse hoogspanningsleidingen of mastfunderingen van bovengrondse hoogspanningsleidingen: 5 m
- tot bovengrondse hoogspanningsleidingen, gerekend vanaf de verticale projectie tot leidingen:
25 m.
3.2.3. Meetpunten en aansluiting meetdraden
Meetpunten voor potentiaal-, spannings-, stroom- en/of isolatiemetingen moeten op een voldoend aantal plaatsen zijn aangebracht teneinde de werking van de kathodische bescherming te kunnen beoordelen.
Alle (elektrische) aansluitingen moeten zorgvuldig en vakkundig worden uitgevoerd, zodat een goede hechting en een goede elektrische geleiding ook in de toekomst zijn verzekerd. Voor een blijvend goede verbinding kunnen meetdraden bij voorkeur worden aangesloten m.b.v. thermietlassen. Mechanische verbindingen mogen eveneens worden toegepast mits een blijvend elektrisch contact is verzekerd.
Het einde van de meetdraad moet zodanig (in een aansluitkast) zijn gemonteerd dat potentiaalmetingen makkelijk uitvoerbaar zijn. Meetaansluitingen moeten bij voorkeur tot boven het maaiveld reiken en eindigen in een beschermde ruimte, meestal een aansluitpot of een holle paal. De meetdraden moeten bovendien lang en sterk genoeg zijn om breuk te vermijden. Een doorsnede van 10 mm2 is gebruikelijk.
```

