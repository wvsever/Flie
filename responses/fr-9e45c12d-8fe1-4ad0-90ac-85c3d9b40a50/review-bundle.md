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
  "seconds": 7.9,
  "detail": "run by the remote factory executor at c3ef8492d896fb86e801b0d5cce7b18e4cace495"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.4,
  "detail": "run by the remote factory executor at c3ef8492d896fb86e801b0d5cce7b18e4cace495"
 }
]
```

## lk-ba0dc8f6-02e3-48ee-8baf-78594d8b6b1c

- inputSha256: `5c3931c3de0afb0e14678c094ec835ed06f7e5e747d07088695046ef20ae7b08`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ba0dc8f6-02e3-48ee-8baf-78594d8b6b1c",
 "kind": "obligation",
 "title": "VLAREM II art. 5.53.6.1.6 (construction dewatering): unless the permit states otherwise, the dewatering water is sampled and analysed by a VLAREL-recognised water laboratory after installing and clearing filters or extraction points on or within 20 m of a parcel that is risk land, had a decree soil investigation, had a damage incident or is under groundwater-use restrictions; sampling is at the outlet of the installation and the installation may only be put into use once the results are available; the minimum parameters are pH, conductivity, temperature, eight heavy metals, BTEX, mineral oil, listed chlorinated solvents and vinyl chloride; exempt if representative piezometer analyses of at most three years exist",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-284b0a5087c1acc8ee9a0d63",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-2f054f2a5d17fb7103ac511b",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "ART 5.53.6.1.6. (vanaf 2025-04-08)"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-2f054f2a5d17fb7103ac511b",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt het bemalingswater bemonsterd en geanalyseerd na de aanleg en het schoonpompen van de bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:\n1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;\n2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;\n3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;\n4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-2f054f2a5d17fb7103ac511b",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "Het bemonsteren en analyseren, vermeld in het eerste lid, wordt uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010. Het bemonsteren gebeurt op het punt waar het bemalingswater de bemalingsinstallatie (met inbegrip van een zandfilter, beluchtings- of bezinkingsbak) verlaat.\nDe bemalingsinstallatie mag pas in gebruik genomen worden als de analyseresultaten beschikbaar zijn."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-2f054f2a5d17fb7103ac511b",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "Bij het inschakelen van een extra bemalingsfilter die of een onttrekkingspunt dat voldoet aan een van de voorwaarden uit het eerste lid, en die op een afstand van meer dan 20 meter van een reeds geanalyseerde bemalingsfilter of een onttrekkingspunt liggen, worden een nieuwe bemonstering en analyse uitgevoerd. Stillegging van de extra bemalingsfilter of het extra onttrekkingspunt in afwachting van het analyseresultaat is niet vereist."
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-2f054f2a5d17fb7103ac511b",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "De te analyseren parameters bij bemalingswater waarop de voorwaarden, vermeld in het eerste lid, 1°, 2° en 3° , betrekking hebben, zijn minstens:\n1° pH, geleidbaarheid en temperatuur;\n2° zware metalen: lood (Pb), zink (Zn), cadmium (Cd), koper (Cu), nikkel (Ni), arseen (As), kwik (Hg), chroom 3+ (Cr3+);\n3° BTEX: benzeen, tolueen, ethylbenzeen en xyleen;\n4° minerale olie;\n5° VOCl: 1,2-dichloorethaan, dichloormethaan, tetrachloormethaan, tetrachlooretheen, trichloormethaan, trichlooretheen, 1,1,1-trichloorethaan, 1,1,2-trichloorethaan, 1,1- dichloorethaan, cis-1,2-dichlooretheen en trans-1,2-dichlooretheen;\n6° vinylchloride."
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-2f054f2a5d17fb7103ac511b",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "De bepalingen van dit artikel zijn niet van toepassing als maximaal drie jaar vóór de start van de aanleg van de bemaling op representatieve peilbuizen analyses zijn uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010, op de parameters zoals vereist volgens het vijfde en zesde lid. Een peilbuis is representatief als ze binnen een afstand van 20 meter van de bemalingsinstallatie ligt, en als ze een filterstelling heeft die op een vergelijkbare diepte grondwater onttrekt als de bemalingsinstallatie."
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-2f054f2a5d17fb7103ac511b",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "De bepalingen van het eerste tot en met derde lid zijn niet van toepassing op bemalingsinstallaties die opgestart zijn voor 1 juli 2025. De bepalingen van de overige leden zijn niet van toepassing op bemalingsfilters of onttrekkingspunten die ingeschakeld zijn voor 1 juli 2025."
  },
  {
   "id": "e9",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-2f054f2a5d17fb7103ac511b",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "De te analyseren parameters bij bemalingswater waarop de voorwaarde, vermeld in het eerste lid, 4°, betrekking heeft, zijn de verontreinigende stoffen waarvoor de gebruiksbeperkingen zijn afgekondigd."
  }
 ],
 "actor": {
  "text": "Operator of a construction dewatering (subrubric 53.2) near a parcel with a known or suspected soil or groundwater problem.",
  "evidenceIds": [
   "e1",
   "e3"
  ]
 },
 "action": {
  "text": "Has the dewatering water sampled and analysed by a recognised laboratory and does not start the installation before the results are available.",
  "evidenceIds": [
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Filters or extraction points lie wholly or partly on, or less than 20 m from, a parcel that is risk land under the Soil Decree (unless the soil investigation for that activity was done), had a decree soil investigation, had a damage incident, or is under government restrictions on groundwater use for pollution.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "Sampling at the point where the water leaves the installation, including sand filter, aeration or settling tank.",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "A new sampling is needed when an extra qualifying filter more than 20 m from an already analysed one is switched on; it need not wait for the result.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Not applicable if, at most three years before the start, a recognised laboratory analysed the required parameters on representative piezometers (within 20 m and comparable filter depth).",
   "evidenceIds": [
    "e7"
   ]
  },
  {
   "text": "Not applicable to installations started (first to third subparagraphs) or filters switched on (other subparagraphs) before 1 July 2025.",
   "evidenceIds": [
    "e8"
   ]
  }
 ],
 "timing": [
  {
   "text": "Before putting the installation into use; analyses older than three years do not qualify for the exemption.",
   "evidenceIds": [
    "e4",
    "e7"
   ]
  },
  {
   "text": "Article version from 8 April 2025.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Minimum parameters: pH, conductivity and temperature; lead, zinc, cadmium, copper, nickel, arsenic, mercury, chromium 3+; benzene, toluene, ethylbenzene, xylene; mineral oil; eleven listed volatile chlorinated hydrocarbons; vinyl chloride (for restricted parcels, the pollutants of the restriction).",
   "evidenceIds": [
    "e6",
    "e9"
   ]
  }
 ],
 "limitations": [
  "Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.1.6 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.",
  "Subsection 5.53.6.1 applies to activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1); the text of rubric 53.2 (understood as dewatering for construction works) is in VLAREM I and was not checked, nor were the permit or notification conditions that may override these rules.",
  "The 'damage incident' criterion cites a 'VLAREBO-besluit van 27 oktober 2006', which appears to be the Soil Decree date; the reference is reproduced as written.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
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

### flemish-vlarem-ii-1995 p-79a42471fc7c487230ef0303 (context)

```text
ART 5.53.6.1.5. (vanaf 2025-04-08)
De vereiste verlaging van het grondwaterpeil wordt niet langer aangehouden dan nodig is voor de fase waarin het project, waarvoor de bemaling is aangelegd, zich bevindt.
Als het project waarvoor de bemaling nodig is, door onvoorziene omstandigheden langer dan vier weken stilligt, wordt de bemaling oordeelkundig bijgesteld op basis van een plan van aanpak dat is goedgekeurd door een deskundige. Dat plan van aanpak wordt ter beschikking gehouden van de toezichthouder. Dit lid doet geen afbreuk aan de verplichtingen van artikel 6 van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-2f054f2a5d17fb7103ac511b (cited)

```text
ART 5.53.6.1.6. (vanaf 2025-04-08)
Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt het bemalingswater bemonsterd en geanalyseerd na de aanleg en het schoonpompen van de bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Het bemonsteren en analyseren, vermeld in het eerste lid, wordt uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010. Het bemonsteren gebeurt op het punt waar het bemalingswater de bemalingsinstallatie (met inbegrip van een zandfilter, beluchtings- of bezinkingsbak) verlaat.
De bemalingsinstallatie mag pas in gebruik genomen worden als de analyseresultaten beschikbaar zijn.
Bij het inschakelen van een extra bemalingsfilter die of een onttrekkingspunt dat voldoet aan een van de voorwaarden uit het eerste lid, en die op een afstand van meer dan 20 meter van een reeds geanalyseerde bemalingsfilter of een onttrekkingspunt liggen, worden een nieuwe bemonstering en analyse uitgevoerd. Stillegging van de extra bemalingsfilter of het extra onttrekkingspunt in afwachting van het analyseresultaat is niet vereist.
De te analyseren parameters bij bemalingswater waarop de voorwaarden, vermeld in het eerste lid, 1°, 2° en 3° , betrekking hebben, zijn minstens:
1° pH, geleidbaarheid en temperatuur;
2° zware metalen: lood (Pb), zink (Zn), cadmium (Cd), koper (Cu), nikkel (Ni), arseen (As), kwik (Hg), chroom 3+ (Cr3+);
3° BTEX: benzeen, tolueen, ethylbenzeen en xyleen;
4° minerale olie;
5° VOCl: 1,2-dichloorethaan, dichloormethaan, tetrachloormethaan, tetrachlooretheen, trichloormethaan, trichlooretheen, 1,1,1-trichloorethaan, 1,1,2-trichloorethaan, 1,1- dichloorethaan, cis-1,2-dichlooretheen en trans-1,2-dichlooretheen;
6° vinylchloride.
De te analyseren parameters bij bemalingswater waarop de voorwaarde, vermeld in het eerste lid, 4°, betrekking heeft, zijn de verontreinigende stoffen waarvoor de gebruiksbeperkingen zijn afgekondigd.
De analyse van de parameters, vermeld in het vijfde en zesde lid, kan aangevuld worden met de analyse van andere parameters die als relevant worden beoordeeld op basis van het vooronderzoek.
De bepalingen van dit artikel zijn niet van toepassing als maximaal drie jaar vóór de start van de aanleg van de bemaling op representatieve peilbuizen analyses zijn uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010, op de parameters zoals vereist volgens het vijfde en zesde lid. Een peilbuis is representatief als ze binnen een afstand van 20 meter van de bemalingsinstallatie ligt, en als ze een filterstelling heeft die op een vergelijkbare diepte grondwater onttrekt als de bemalingsinstallatie.
De bepalingen van het eerste tot en met derde lid zijn niet van toepassing op bemalingsinstallaties die opgestart zijn voor 1 juli 2025. De bepalingen van de overige leden zijn niet van toepassing op bemalingsfilters of onttrekkingspunten die ingeschakeld zijn voor 1 juli 2025.
```

### flemish-vlarem-ii-1995 p-6f3ef1699b4485562e99b58f (context)

```text
ART 5.53.6.1/1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.5 van de indelingslijst.
```

## lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d

- inputSha256: `c5d83a757f5bce3dff3540dfddb526773708d7398fc53e49546415e1678103e1`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d",
 "kind": "obligation",
 "title": "VLAREM II art. 5.53.6.1/1.2 (permanent dewatering of existing constructions, subrubric 53.5, version from 8 April 2025): by derogation from art. 5.53.4.1, a dewatering subject to a permit has at least one observation well with a filter in the aquifer to be lowered, representative and usable for control, unless water drains by gravity to a collection sump; the pumps are automatically controlled on the level in the pump or collection well or in separate observation wells so that the groundwater is not lowered further than necessary, the necessary lowering being set per construction; for activities permitted (or acknowledged) before 1 July 2025 these apply from 1 July 2026",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-6f3ef1699b4485562e99b58f",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.5 van de indelingslijst."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-26c8c6a1be363269fae2242a",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "ART 5.53.6.1/1.2. (vanaf 2025-04-08)"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-81bb6e926d1d09d16a7d015e",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "§1. In afwijking van artikel 5.53.4.1 wordt er bij een vergunningsplichtige bemaling minimaal één peilput geplaatst met een filter in de watervoerende laag waarin de verlaging beoogd wordt. Die peilput wordt op een zodanige locatie geplaatst dat de peilput representatief is voor het opvolgen van de gewenste grondwaterpeilverlaging en gebruikt kan worden voor de sturing, vermeld in paragraaf 2."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-81bb6e926d1d09d16a7d015e",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "Voor activiteiten die voor 1 juli 2025 zijn vergund, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.\nDe bepalingen van deze paragraaf gelden niet als het bemalingswater gravitair afwatert naar een verzamelput en het bemalingswater vanuit de verzamelput verpompt wordt."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-726cf1a7afb0579acacec5e1",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "§2. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan noodzakelijk is.\nEr wordt gestuurd op het waterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten. De noodzakelijke verlaging wordt per constructie bepaald.\nVoor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte is genomen, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026."
  }
 ],
 "actor": {
  "text": "Operator of a dewatering of subrubric 53.5 (permit-requiring for the observation well rule).",
  "evidenceIds": [
   "e1",
   "e3"
  ]
 },
 "action": {
  "text": "Places at least one representative observation well and controls the pumps automatically so the groundwater is not lowered further than necessary.",
  "evidenceIds": [
   "e3",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "Observation well rule applies to a permit-requiring dewatering; the necessary lowering is determined per construction.",
   "evidenceIds": [
    "e3",
    "e5"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Observation well not required when the water drains by gravity to a collection sump pumped from there.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "timing": [
  {
   "text": "For activities permitted before 1 July 2025 the well rule applies from 1 July 2026; for activities permitted or acknowledged before 1 July 2025 the control rule applies from 1 July 2026.",
   "evidenceIds": [
    "e4",
    "e5"
   ]
  },
  {
   "text": "Article version from 8 April 2025.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.1/1.2 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.",
  "Subsection 5.53.6.1/1 applies to subrubric 53.5 (art. 5.53.6.1/1.1); art. 4.2.1.2 describes such dewatering as needed to make or keep possible the use of constructions or sites already built (for example basements or underground car parks). The VLAREM I rubric text and any permit conditions were not checked.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarem-ii-1995 p-2f054f2a5d17fb7103ac511b (context)

```text
ART 5.53.6.1.6. (vanaf 2025-04-08)
Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt het bemalingswater bemonsterd en geanalyseerd na de aanleg en het schoonpompen van de bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Het bemonsteren en analyseren, vermeld in het eerste lid, wordt uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010. Het bemonsteren gebeurt op het punt waar het bemalingswater de bemalingsinstallatie (met inbegrip van een zandfilter, beluchtings- of bezinkingsbak) verlaat.
De bemalingsinstallatie mag pas in gebruik genomen worden als de analyseresultaten beschikbaar zijn.
Bij het inschakelen van een extra bemalingsfilter die of een onttrekkingspunt dat voldoet aan een van de voorwaarden uit het eerste lid, en die op een afstand van meer dan 20 meter van een reeds geanalyseerde bemalingsfilter of een onttrekkingspunt liggen, worden een nieuwe bemonstering en analyse uitgevoerd. Stillegging van de extra bemalingsfilter of het extra onttrekkingspunt in afwachting van het analyseresultaat is niet vereist.
De te analyseren parameters bij bemalingswater waarop de voorwaarden, vermeld in het eerste lid, 1°, 2° en 3° , betrekking hebben, zijn minstens:
1° pH, geleidbaarheid en temperatuur;
2° zware metalen: lood (Pb), zink (Zn), cadmium (Cd), koper (Cu), nikkel (Ni), arseen (As), kwik (Hg), chroom 3+ (Cr3+);
3° BTEX: benzeen, tolueen, ethylbenzeen en xyleen;
4° minerale olie;
5° VOCl: 1,2-dichloorethaan, dichloormethaan, tetrachloormethaan, tetrachlooretheen, trichloormethaan, trichlooretheen, 1,1,1-trichloorethaan, 1,1,2-trichloorethaan, 1,1- dichloorethaan, cis-1,2-dichlooretheen en trans-1,2-dichlooretheen;
6° vinylchloride.
De te analyseren parameters bij bemalingswater waarop de voorwaarde, vermeld in het eerste lid, 4°, betrekking heeft, zijn de verontreinigende stoffen waarvoor de gebruiksbeperkingen zijn afgekondigd.
De analyse van de parameters, vermeld in het vijfde en zesde lid, kan aangevuld worden met de analyse van andere parameters die als relevant worden beoordeeld op basis van het vooronderzoek.
De bepalingen van dit artikel zijn niet van toepassing als maximaal drie jaar vóór de start van de aanleg van de bemaling op representatieve peilbuizen analyses zijn uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010, op de parameters zoals vereist volgens het vijfde en zesde lid. Een peilbuis is representatief als ze binnen een afstand van 20 meter van de bemalingsinstallatie ligt, en als ze een filterstelling heeft die op een vergelijkbare diepte grondwater onttrekt als de bemalingsinstallatie.
De bepalingen van het eerste tot en met derde lid zijn niet van toepassing op bemalingsinstallaties die opgestart zijn voor 1 juli 2025. De bepalingen van de overige leden zijn niet van toepassing op bemalingsfilters of onttrekkingspunten die ingeschakeld zijn voor 1 juli 2025.
```

### flemish-vlarem-ii-1995 p-6f3ef1699b4485562e99b58f (cited)

```text
ART 5.53.6.1/1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.5 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-26c8c6a1be363269fae2242a (context)

```text
ART 5.53.6.1/1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-81bb6e926d1d09d16a7d015e (context)

```text
§1. In afwijking van artikel 5.53.4.1 wordt er bij een vergunningsplichtige bemaling minimaal één peilput geplaatst met een filter in de watervoerende laag waarin de verlaging beoogd wordt. Die peilput wordt op een zodanige locatie geplaatst dat de peilput representatief is voor het opvolgen van de gewenste grondwaterpeilverlaging en gebruikt kan worden voor de sturing, vermeld in paragraaf 2.
Voor activiteiten die voor 1 juli 2025 zijn vergund, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
De bepalingen van deze paragraaf gelden niet als het bemalingswater gravitair afwatert naar een verzamelput en het bemalingswater vanuit de verzamelput verpompt wordt.
```

### flemish-vlarem-ii-1995 p-726cf1a7afb0579acacec5e1 (context)

```text
§2. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan noodzakelijk is.
Er wordt gestuurd op het waterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten. De noodzakelijke verlaging wordt per constructie bepaald.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte is genomen, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
```

### flemish-vlarem-ii-1995 p-4ee05c09a86dcdb09e92a84c (context)

```text
ART 5.53.6.1/1.3. (vanaf 2025-04-08)
```

## lk-864c8646-c0df-43cf-a00f-48977a8401b6

- inputSha256: `952b756b08f8d1287b41b8a2ef6739cec07849db39063e5875f29cf19cc56d7a`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-864c8646-c0df-43cf-a00f-48977a8401b6",
 "kind": "obligation",
 "title": "VLAREM II art. 5.53.6.1/1.3 §§ 3-5 and art. 5.53.6.1/1.4 (dewatering of existing constructions, subrubric 53.5): water still pumped is preferably returned underground if it meets the groundwater quality requirements (same norms, 1600 µS/cm and 250 mg/l chloride as construction dewatering); otherwise it may be used usefully except from filters on or within 20 m of polluted or restricted parcels (permit duties of art. 6 of the Environmental Permit Decree remain above 5000 m³ per year), with the same signage and 7:00-19:00 tanker tapping rule; the rest goes to surface water or rainwater drains and to the public sewer only as a last resort, above 10 m³ per hour only with the treatment plant operator's consent; volumes not returned and used are metered per aquifer",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-6f3ef1699b4485562e99b58f",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.5 van de indelingslijst."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-79924a1a50601d346c0838ac",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "§1. De bepalingen van dit artikel zijn van toepassing op de activiteiten, vermeld in subrubriek 53.5.1, 53.5.2 en 53.5.3 van de indelingslijst, met uitzondering van de bepalingen van paragraaf 2 die alleen van toepassing zijn op de activiteiten, vermeld in subrubriek 53.5.1 en 53.5.3 van de indelingslijst."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-3bdcc50dda005d462ea79c6e",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "§3. Het bemalingswater dat ondanks eventuele beperkende maatregelen nog opgepompt wordt, wordt bij voorkeur en als het voldoet aan de kwaliteitsvereisten van het tweede en derde lid, weer in de ondergrond gebracht. Het weer in de ondergrond brengen van het bemalingswater kan door het te retourneren via retourputten in de watervoerende laag waaruit het is onttrokken, of door het bemalingswater te infiltreren via een infiltratievoorziening zoals een infiltratieput, een infiltratiebekken of een infiltratiegracht."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-3bdcc50dda005d462ea79c6e",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "1° bemalingswater met een geleidbaarheid bij 20 °C hoger dan 1600 μS/cm alleen opnieuw in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere geleidbaarheid heeft;\n2° bemalingswater met een chlorideconcentratie hoger dan 250 mg/l alleen opnieuw in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere chlorideconcentratie heeft."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-4d0ef12bc95e0a21d0a32a0a",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "§4. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het deel van het bemalingswater dat niet opnieuw in de ondergrond gebracht kan worden, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:"
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-4d0ef12bc95e0a21d0a32a0a",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "Het eerste lid doet geen afbreuk aan de verplichtingen van artikel 6 van het decreet van 25 april 2014 betreffende de omgevingsvergunning als het nuttige gebruik meer dan 5000 m³ per jaar bedraagt."
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-4d0ef12bc95e0a21d0a32a0a",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-f88329a30b7cdfc6c9bd56e3",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "§5. Het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt of nuttig hergebruikt wordt, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn.\nLozing van het bemalingswater op een openbare riolering is alleen toegestaan als het conform de beste beschikbare technieken niet mogelijk is om zich op een andere manier van dat water te ontdoen.\nVolumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.\nDe lozing of het weer in de ondergrond brengen van het bemalingswater veroorzaakt geen wateroverlast voor derden."
  },
  {
   "id": "e9",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-f88329a30b7cdfc6c9bd56e3",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte is genomen, gelden de bepalingen van lid 1 en lid 2 van deze paragraaf vanaf 1 juli 2026."
  },
  {
   "id": "e10",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e7710e3981b3572eca59ec52",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, bestaat de meetinrichting uit een meetinrichting als vermeld in artikel 5.53.3.2."
  },
  {
   "id": "e11",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-4ee05c09a86dcdb09e92a84c",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "ART 5.53.6.1/1.3. (vanaf 2025-04-08)"
  }
 ],
 "actor": {
  "text": "Operator of a dewatering of subrubrics 53.5.1, 53.5.2 or 53.5.3.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Applies the order: return underground where quality allows, useful use, discharge to surface water or rainwater drains, public sewer only as a last resort; meters the volumes not returned and used per aquifer.",
  "evidenceIds": [
   "e3",
   "e5",
   "e8",
   "e10"
  ]
 },
 "conditions": [
  {
   "text": "Return only if the water meets the quality requirements; conductivity above 1600 µS/cm or chloride above 250 mg/l only into groundwater with the same or a higher value.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  },
  {
   "text": "No useful use of water from filters or extraction points on or within 20 m of a risk parcel, a parcel with a decree soil investigation or damage incident, or a parcel under groundwater-use restrictions.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Useful use above 5000 m³ per year does not affect the duties of art. 6 of the Environmental Permit Decree.",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "timing": [
  {
   "text": "Tanker tapping not before 7:00, after 19:00 or on Sundays and public holidays unless the permit states otherwise.",
   "evidenceIds": [
    "e7"
   ]
  },
  {
   "text": "For activities permitted or acknowledged before 1 July 2025, the first two subparagraphs of § 5 apply from 1 July 2026.",
   "evidenceIds": [
    "e9"
   ]
  },
  {
   "text": "Article version shown in the archived heading: ART 5.53.6.1/1.3. (vanaf 2025-04-08).",
   "evidenceIds": [
    "e11"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Public sewer: volumes above 10 m³ per hour only into a sewer connected to a treatment plant with the operator's express consent.",
   "evidenceIds": [
    "e8"
   ]
  }
 ],
 "limitations": [
  "Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.1/1.3 and 5.53.6.1/1.4 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.",
  "Subsection 5.53.6.1/1 applies to subrubric 53.5 (art. 5.53.6.1/1.1); art. 4.2.1.2 describes such dewatering as needed to make or keep possible the use of constructions or sites already built (for example basements or underground car parks). The VLAREM I rubric text and any permit conditions were not checked.",
  "§ 2 of art. 5.53.6.1/1.3 (limiting measures for subrubrics 53.5.1 and 53.5.3) is outside the batch and was not read; the quality norms of § 3 second subparagraph are summarised by reference to the construction-dewatering proposition of this batch.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarem-ii-1995 p-2f054f2a5d17fb7103ac511b (context)

```text
ART 5.53.6.1.6. (vanaf 2025-04-08)
Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt het bemalingswater bemonsterd en geanalyseerd na de aanleg en het schoonpompen van de bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Het bemonsteren en analyseren, vermeld in het eerste lid, wordt uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010. Het bemonsteren gebeurt op het punt waar het bemalingswater de bemalingsinstallatie (met inbegrip van een zandfilter, beluchtings- of bezinkingsbak) verlaat.
De bemalingsinstallatie mag pas in gebruik genomen worden als de analyseresultaten beschikbaar zijn.
Bij het inschakelen van een extra bemalingsfilter die of een onttrekkingspunt dat voldoet aan een van de voorwaarden uit het eerste lid, en die op een afstand van meer dan 20 meter van een reeds geanalyseerde bemalingsfilter of een onttrekkingspunt liggen, worden een nieuwe bemonstering en analyse uitgevoerd. Stillegging van de extra bemalingsfilter of het extra onttrekkingspunt in afwachting van het analyseresultaat is niet vereist.
De te analyseren parameters bij bemalingswater waarop de voorwaarden, vermeld in het eerste lid, 1°, 2° en 3° , betrekking hebben, zijn minstens:
1° pH, geleidbaarheid en temperatuur;
2° zware metalen: lood (Pb), zink (Zn), cadmium (Cd), koper (Cu), nikkel (Ni), arseen (As), kwik (Hg), chroom 3+ (Cr3+);
3° BTEX: benzeen, tolueen, ethylbenzeen en xyleen;
4° minerale olie;
5° VOCl: 1,2-dichloorethaan, dichloormethaan, tetrachloormethaan, tetrachlooretheen, trichloormethaan, trichlooretheen, 1,1,1-trichloorethaan, 1,1,2-trichloorethaan, 1,1- dichloorethaan, cis-1,2-dichlooretheen en trans-1,2-dichlooretheen;
6° vinylchloride.
De te analyseren parameters bij bemalingswater waarop de voorwaarde, vermeld in het eerste lid, 4°, betrekking heeft, zijn de verontreinigende stoffen waarvoor de gebruiksbeperkingen zijn afgekondigd.
De analyse van de parameters, vermeld in het vijfde en zesde lid, kan aangevuld worden met de analyse van andere parameters die als relevant worden beoordeeld op basis van het vooronderzoek.
De bepalingen van dit artikel zijn niet van toepassing als maximaal drie jaar vóór de start van de aanleg van de bemaling op representatieve peilbuizen analyses zijn uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010, op de parameters zoals vereist volgens het vijfde en zesde lid. Een peilbuis is representatief als ze binnen een afstand van 20 meter van de bemalingsinstallatie ligt, en als ze een filterstelling heeft die op een vergelijkbare diepte grondwater onttrekt als de bemalingsinstallatie.
De bepalingen van het eerste tot en met derde lid zijn niet van toepassing op bemalingsinstallaties die opgestart zijn voor 1 juli 2025. De bepalingen van de overige leden zijn niet van toepassing op bemalingsfilters of onttrekkingspunten die ingeschakeld zijn voor 1 juli 2025.
```

### flemish-vlarem-ii-1995 p-6f3ef1699b4485562e99b58f (cited)

```text
ART 5.53.6.1/1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.5 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-26c8c6a1be363269fae2242a (context)

```text
ART 5.53.6.1/1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-4ee05c09a86dcdb09e92a84c (context)

```text
ART 5.53.6.1/1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-79924a1a50601d346c0838ac (cited)

```text
§1. De bepalingen van dit artikel zijn van toepassing op de activiteiten, vermeld in subrubriek 53.5.1, 53.5.2 en 53.5.3 van de indelingslijst, met uitzondering van de bepalingen van paragraaf 2 die alleen van toepassing zijn op de activiteiten, vermeld in subrubriek 53.5.1 en 53.5.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-c803daf108b0f0d465b8aa8e (context)

```text
§2. Bij bemalingen mag alleen het lekdebiet verpompt worden. Het netto onttrokken volume bemalingswater wordt maximaal beperkt of maximaal weer in de ondergrond gebracht, telkens door gebruik te maken van de beste beschikbare technieken. Het weer in de ondergrond brengen van het bemalingswater is mogelijk door te retourneren via retourputten, of door te infiltreren via een infiltratievoorziening zoals een infiltratieput, infiltratiebekken of infiltratiegracht. Het weer in de ondergrond brengen veroorzaakt geen wateroverlast voor derden.
Voor constructies die al voor 1 juli 2025 stedenbouwkundig zijn vergund of waarvan akte genomen is, of zijn aangelegd, geldt deze paragraaf niet, maar worden bij elke wijziging aan de constructieve elementen zo veel mogelijk maatregelen genomen om de bemalingsdebieten te beperken.
```

### flemish-vlarem-ii-1995 p-3bdcc50dda005d462ea79c6e (cited)

```text
§3. Het bemalingswater dat ondanks eventuele beperkende maatregelen nog opgepompt wordt, wordt bij voorkeur en als het voldoet aan de kwaliteitsvereisten van het tweede en derde lid, weer in de ondergrond gebracht. Het weer in de ondergrond brengen van het bemalingswater kan door het te retourneren via retourputten in de watervoerende laag waaruit het is onttrokken, of door het bemalingswater te infiltreren via een infiltratievoorziening zoals een infiltratieput, een infiltratiebekken of een infiltratiegracht.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoet het bemalingswater dat weer in de ondergrond wordt gebracht, aan:
1° de milieukwaliteitsnormen voor grondwater voor ongewenste stoffen, voor toxische stoffen en voor de pH, vermeld in artikel 2.4.1.1, §2, eerste lid, van dit besluit;
2° de richtwaarde voor grondwater, vermeld in bijlage II van het VLAREBO-besluit van 14 december 2007, als er voor de stof geen milieukwaliteitsnorm gedefinieerd is conform artikel 2.4.1.1, §2, eerste lid, van dit besluit;
3° voor gevaarlijke stoffen als een waarde voor de stof ontbreekt als vermeld in punt 1° en 2°: de rapportagegrens voor grondwater volgens de referentiemeetmethode.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag:
1° bemalingswater met een geleidbaarheid bij 20 °C hoger dan 1600 μS/cm alleen opnieuw in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere geleidbaarheid heeft;
2° bemalingswater met een chlorideconcentratie hoger dan 250 mg/l alleen opnieuw in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere chlorideconcentratie heeft.
Voor bestaande ingedeelde inrichtingen of activiteiten geldt een nieuwe, strengere waarde als vermeld in het tweede lid, na achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van de nieuwe waarden. Onder bestaande ingedeelde inrichtingen of activiteiten worden de ingedeelde inrichtingen of activiteiten verstaan die zijn vergund, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is ingediend voor de publicatie van de nieuwe waarde.
```

### flemish-vlarem-ii-1995 p-4d0ef12bc95e0a21d0a32a0a (context)

```text
§4. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het deel van het bemalingswater dat niet opnieuw in de ondergrond gebracht kan worden, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Het eerste lid doet geen afbreuk aan de verplichtingen van artikel 6 van het decreet van 25 april 2014 betreffende de omgevingsvergunning als het nuttige gebruik meer dan 5000 m³ per jaar bedraagt.
Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie.
De exploitant neemt bij het beschikbaar stellen van bemalingswater alle mogelijke maatregelen om bijkomende hinder te voorkomen. Er wordt in aftappunten voorzien op veilig bereikbare plaatsen. Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. De uren waarop bemalingswater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt.
```

### flemish-vlarem-ii-1995 p-f88329a30b7cdfc6c9bd56e3 (context)

```text
§5. Het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt of nuttig hergebruikt wordt, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn.
Lozing van het bemalingswater op een openbare riolering is alleen toegestaan als het conform de beste beschikbare technieken niet mogelijk is om zich op een andere manier van dat water te ontdoen.
Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
De lozing of het weer in de ondergrond brengen van het bemalingswater veroorzaakt geen wateroverlast voor derden.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte is genomen, gelden de bepalingen van lid 1 en lid 2 van deze paragraaf vanaf 1 juli 2026.
```

### flemish-vlarem-ii-1995 p-e7710e3981b3572eca59ec52 (context)

```text
ART 5.53.6.1/1.4. (vanaf 2025-04-08)
Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, bestaat de meetinrichting uit een meetinrichting als vermeld in artikel 5.53.3.2.
In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt.
```

### flemish-vlarem-ii-1995 p-4026e9f42b4fc21cec648144 (context)

```text
ART 5.53.6.1/2.1. (vanaf 2024-10-06)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-726cf1a7afb0579acacec5e1 (context)

```text
§2. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan noodzakelijk is.
Er wordt gestuurd op het waterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten. De noodzakelijke verlaging wordt per constructie bepaald.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte is genomen, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
```

## lk-83cf2a32-0685-4892-9cd4-8eb64e50403d

- inputSha256: `b2709a68eee803a0224867183b5bc0ec45b8515cb4f277cae5a6e9269621cb62`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-83cf2a32-0685-4892-9cd4-8eb64e50403d",
 "kind": "deadline",
 "title": "VLAREM II art. 5.53.6.5.2 §§ 2-3 (pumping tests, subrubric 53.1, version from 8 April 2025): from the test results at least the permeability of the pumped aquifer is determined and reported, with the pumping, measuring and interpretation methods, in digital form to the VMM groundwater entity within 90 days of the test unless a notification or permit application containing the report is filed within that period; during the test the extracted water is returned underground as far as possible with best available techniques, otherwise used usefully where quality allows, otherwise discharged to surface water or rainwater drains and only as a last resort to the public sewer (above 10 m³ per hour with the plant operator's consent); the test causes no flooding for third parties",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-446822ea3115292d6fbfd0e5",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.1 van de indelingslijst."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-d76ca72ac549228deb8f040b",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "ART 5.53.6.5.2. (vanaf 2025-04-08)"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-2018607181bca1f09fcde37a",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "§2. Op basis van de resultaten van de proef, vermeld in paragraaf 1, wordt minimaal de doorlatendheid van de watervoerende laag waarin gepompt wordt, bepaald.\nDe resultaten van de proef, vermeld in paragraaf 1, worden verwerkt in een verslag waarin de gebruikte pomp-, meet-, en interpretatiemethode worden beschreven. Dat verslag wordt binnen negentig dagen na de uitvoering van de proef in digitaal formaat bezorgd aan de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor de grondwateradvisering, tenzij binnen negentig dagen na de uitvoering van de proef een melding of vergunningsaanvraag wordt ingediend waarin dat verslag is opgenomen."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-4e9ba7307a32d99ada29c0e4",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "§3. Tijdens de proef, vermeld in pararaaf 1, wordt het onttrokken grondwater met de beste beschikbare technieken zo veel mogelijk weer in de ondergrond gebracht. Als het technisch of in functie van de parameters die tijdens de proef bepaald worden, niet mogelijk is om het onttrokken grondwater weer in de ondergrond te brengen, wordt het opgepompte grondwater waar mogelijk en als de kwaliteit ervan het toelaat, nuttig gebruikt."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-4e9ba7307a32d99ada29c0e4",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "Het eerste lid doet geen afbreuk aan de verplichtingen van artikel 6 van het decreet van 25 april 2014 betreffende de omgevingsvergunning als het nuttige gebruik meer dan 5000 m³ per jaar bedraagt."
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-4e9ba7307a32d99ada29c0e4",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "Het grondwater dat niet opnieuw in de ondergrond gebracht wordt of dat niet nuttig hergebruikt kan worden, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn.\nLozing van het grondwater op een openbare riolering is alleen toegestaan als het conform de beste beschikbare technieken niet mogelijk is om zich op een andere manier van dat water te ontdoen. Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.\nDe proef, vermeld in paragraaf 1, veroorzaakt geen wateroverlast voor derden."
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-4e9ba7307a32d99ada29c0e4",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie, worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie.\nDe exploitant neemt bij het beschikbaar stellen van grondwater alle mogelijke maatregelen om bijkomende hinder te voorkomen. Er wordt in aftappunten voorzien op veilig bereikbare plaatsen. Als een motorvoertuig wordt gebruikt om grondwater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie voor de ingedeelde inrichting of activiteit. De uren waarop grondwater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt."
  }
 ],
 "actor": {
  "text": "Operator of a pumping test of subrubric 53.1.",
  "evidenceIds": [
   "e1",
   "e3"
  ]
 },
 "action": {
  "text": "Determines at least the permeability of the pumped aquifer, reports the test, and handles the extracted water in the order return underground, useful use, surface water or rainwater drain, public sewer.",
  "evidenceIds": [
   "e3",
   "e4",
   "e6"
  ]
 },
 "conditions": [
  {
   "text": "Useful use only where possible and if the water quality allows; non-potable signage at taps unless the drinking-water decree is complied with; tapping points safely reachable with displayed hours.",
   "evidenceIds": [
    "e4",
    "e7"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "No separate report if a notification or permit application including the report is filed within 90 days of the test.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "Useful use above 5000 m³ per year does not affect the duties of art. 6 of the Environmental Permit Decree.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "timing": [
  {
   "text": "Report within ninety days after the test.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "Tanker tapping not before 7:00, after 19:00 or on Sundays and public holidays, unless the permit states otherwise.",
   "evidenceIds": [
    "e7"
   ]
  },
  {
   "text": "Article version from 8 April 2025.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Public sewer: above 10 m³ per hour only into a sewer connected to a treatment plant, after that operator's express consent.",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "limitations": [
  "Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.5.2 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.",
  "Paragraph 1 (minimum registration of flow and water level during the test, p-b4cf3b1b01d722156ae895cd) and art. 5.53.6.5.3 (including § 2: no excavations below the natural groundwater level during a trial dewatering, p-31a3d9a5f8de656e1954d3e2) are outside the batch and were read as context only.",
  "The VLAREM I text of subrubric 53.1 was not checked.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarem-ii-1995 p-05083acc619310cdc321c2d7 (context)

```text
ART. 5.53.6.3.3. (vanaf 2024-10-06)
In afwijking van artikel 5.53.2.3 is het herboren van grondwaterwinningsputten en het boren van reservegrondwaterwinningsputten toegelaten mits:
1° deze worden aangelegd volgens de voorwaarden bepaald in de verleende vergunning;
2° dit geen weerslag heeft op het totale vergunde debiet;
3° geen andere watervoerende laag wordt aangeboord;
4° alle nieuwe inrichtingen gelegen zijn op de in het vergunningsbesluit opgenomen kadastrale percelen en binnen het afgebakend waterwingebied;
4/1° alle nieuwe putten binnen het afgebakende waterwingebied of binnen beschermingszone type I liggen. Als er geen waterwingebied of beschermingszone type I afgebakend is, is het toegestaan als de nieuwe grondwaterwinningsputten op een afstand van minder dan tien meter liggen van de putten die al zijn aangelegd;
5° de oude putten worden, van zodra ze niet meer in gebruik zijn, ofwel afgedekt en opgevuld volgens de bepalingen van artikel 5.53.5.1, ofwel ingericht en gebruikt als peilput.
```

### flemish-vlarem-ii-1995 p-446822ea3115292d6fbfd0e5 (cited)

```text
ART 5.53.6.5.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.1 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-d76ca72ac549228deb8f040b (context)

```text
ART 5.53.6.5.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-b4cf3b1b01d722156ae895cd (context)

```text
§1. Tijdens een proef worden minimaal het debiet en het grondwaterpeil in de pompput(ten) geregistreerd. Het meetinterval is voldoende klein om de veranderingen nauwkeurig op te volgen en het meetinterval van debiet en peil zijn op elkaar afgestemd.
```

### flemish-vlarem-ii-1995 p-2018607181bca1f09fcde37a (cited)

```text
§2. Op basis van de resultaten van de proef, vermeld in paragraaf 1, wordt minimaal de doorlatendheid van de watervoerende laag waarin gepompt wordt, bepaald.
De resultaten van de proef, vermeld in paragraaf 1, worden verwerkt in een verslag waarin de gebruikte pomp-, meet-, en interpretatiemethode worden beschreven. Dat verslag wordt binnen negentig dagen na de uitvoering van de proef in digitaal formaat bezorgd aan de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor de grondwateradvisering, tenzij binnen negentig dagen na de uitvoering van de proef een melding of vergunningsaanvraag wordt ingediend waarin dat verslag is opgenomen.
```

### flemish-vlarem-ii-1995 p-4e9ba7307a32d99ada29c0e4 (context)

```text
§3. Tijdens de proef, vermeld in pararaaf 1, wordt het onttrokken grondwater met de beste beschikbare technieken zo veel mogelijk weer in de ondergrond gebracht. Als het technisch of in functie van de parameters die tijdens de proef bepaald worden, niet mogelijk is om het onttrokken grondwater weer in de ondergrond te brengen, wordt het opgepompte grondwater waar mogelijk en als de kwaliteit ervan het toelaat, nuttig gebruikt.
Het eerste lid doet geen afbreuk aan de verplichtingen van artikel 6 van het decreet van 25 april 2014 betreffende de omgevingsvergunning als het nuttige gebruik meer dan 5000 m³ per jaar bedraagt.
Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie, worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie.
De exploitant neemt bij het beschikbaar stellen van grondwater alle mogelijke maatregelen om bijkomende hinder te voorkomen. Er wordt in aftappunten voorzien op veilig bereikbare plaatsen. Als een motorvoertuig wordt gebruikt om grondwater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie voor de ingedeelde inrichting of activiteit. De uren waarop grondwater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt.
Het grondwater dat niet opnieuw in de ondergrond gebracht wordt of dat niet nuttig hergebruikt kan worden, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn.
Lozing van het grondwater op een openbare riolering is alleen toegestaan als het conform de beste beschikbare technieken niet mogelijk is om zich op een andere manier van dat water te ontdoen. Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
De proef, vermeld in paragraaf 1, veroorzaakt geen wateroverlast voor derden.
```

### flemish-vlarem-ii-1995 p-6e224deef8984b8970f7319b (context)

```text
ART 5.53.6.5.3. (vanaf 2025-04-08)
```

## lk-ec4a8a8a-9b68-46b4-964a-097304c5c578

- inputSha256: `ddfb801bf928d53d8101bfe2b0f40c50c854f5b0a4eddc2d45d2e9d663a58e17`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ec4a8a8a-9b68-46b4-964a-097304c5c578",
 "kind": "threshold",
 "title": "VLAREM II art. 4.2.9.1 § 3, 1° and 2° (version from 8 April 2025): dewatering water that the dewatering cascade allows to be discharged may, unless the permit states otherwise, be discharged directly or indirectly into ordinary surface water only with pH between 6.5 and 9 (or the natural groundwater pH), BOD5 at most 25 mg/l, settleable matter at most 0.5 ml/l, suspended solids at most 60 mg/l, perchloroethylene-extractable apolar substances at most 5 mg/l and surfactants at most 3 mg/l; discharge of annex 2C hazardous substances is avoided as far as possible with best available techniques",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-8a3063657d44c3313626995d",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "ART 4.2.9.1. (vanaf 2025-04-08)"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-9594fc4aefe84d6c98cbbaec",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "§1. De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, artikel 5.53.6.1/1.3 en artikel 5.53.6.5.2, geloosd mag worden.\nDe bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater als vermeld in rubriek 3.8 van de indelingslijst."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-2d3453c245856b65012f9482",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "1° onverminderd de emissiegrenswaarden die in dit besluit zijn vastgesteld, wordt de lozing van de gevaarlijke stoffen die zijn opgenomen in bijlage 2C, die bij dit besluit is gevoegd, zo veel mogelijk voorkomen door de beste beschikbare technieken toe te passen;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-2d3453c245856b65012f9482",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "2° voor andere lozingen dan de lozingen, vermeld in punt 3°, gelden de volgende voorwaarden om bemalingswater rechtstreeks of onrechtstreeks in de gewone oppervlaktewateren te lozen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:\na) de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;\nb) het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;\nc) in het geloosde bemalingswater worden de volgende gehalten niet overschreden:\n1) 0,5 milliliter per liter voor de bezinkbare stoffen (tijdens een statische bezinking van twee uur);\n2) 60 milligram per liter voor de zwevende stoffen;\n3) 5 milligram per liter voor de perchloorethyleenextraheerbare apolaire stoffen;\n4) 3 milligram per liter voor de som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen;"
  }
 ],
 "actor": {
  "text": "Operator discharging dewatering water (rubric 3.8) into ordinary surface water.",
  "evidenceIds": [
   "e2",
   "e4"
  ]
 },
 "action": {
  "text": "Meets the listed discharge limits unless the environmental permit states otherwise, and prevents discharge of annex 2C hazardous substances as far as possible by best available techniques.",
  "evidenceIds": [
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Applies to dewatering water that may be discharged under the steps of the dewatering cascade of arts. 5.53.6.1.3, 5.53.6.1/1.3 and 5.53.6.5.2.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Where the natural groundwater pH (annex 2.4.1, art. 2) is above 9 or below 6.5, that natural pH may be used to set the pH limits.",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "The environmental permit may state other conditions.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "timing": [
  {
   "text": "Article version applicable from 8 April 2025.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "pH not above 9 and not below 6.5; BOD (5 days, 20 °C) at most 25 mg O2/l; settleable matter 0.5 ml/l (two-hour static settling); suspended solids 60 mg/l; perchloroethylene-extractable apolar substances 5 mg/l; sum of anionic, non-ionic and cationic surfactants 3 mg/l.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "limitations": [
  "Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 4.2.9.1 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.",
  "Volume and quality of discharged dewatering water are measured under section 5.53.3 and subsections 5.53.6.1 and 5.53.6.1/1 (§ 2, p-98e485dc9a4e8e263c9b4f4a, read as context). Annex 2C limits for hazardous substances (§ 3, 4°) and the 18-month transition of § 4 were not restated.",
  "Values must not be shown to users as a verified compliance check: measurement method, sampling and the permit's own conditions decide compliance.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarem-ii-1995 p-b40eeb92da65d11056e702dd (context)

```text
§ 6. Voor de beoordeling van verhoudingen van parameters worden de concentraties in het debietproportioneel 24 uur-mengmonster gebruikt. Indien de daarmee berekende waarde meer dan 50% afwijkt van de grenswaarde, wordt de grenswaarde geacht te zijn overtreden.
```

### flemish-vlarem-ii-1995 p-8a3063657d44c3313626995d (cited)

```text
ART 4.2.9.1. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-9594fc4aefe84d6c98cbbaec (context)

```text
§1. De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, artikel 5.53.6.1/1.3 en artikel 5.53.6.5.2, geloosd mag worden.
De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater als vermeld in rubriek 3.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-98e485dc9a4e8e263c9b4f4a (context)

```text
§2. Het volume en de kwaliteit van het geloosde bemalingswater worden gecontroleerd met een meetmethode conform afdeling 5.53.3 en onderafdeling 5.53.6.1 en 5.53.6.1/1.
```

### flemish-vlarem-ii-1995 p-2d3453c245856b65012f9482 (cited)

```text
§3. Voor het lozen van bemalingswater gelden de volgende lozingsvoorwaarden:
1° onverminderd de emissiegrenswaarden die in dit besluit zijn vastgesteld, wordt de lozing van de gevaarlijke stoffen die zijn opgenomen in bijlage 2C, die bij dit besluit is gevoegd, zo veel mogelijk voorkomen door de beste beschikbare technieken toe te passen;
2° voor andere lozingen dan de lozingen, vermeld in punt 3°, gelden de volgende voorwaarden om bemalingswater rechtstreeks of onrechtstreeks in de gewone oppervlaktewateren te lozen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:
a) de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
b) het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
c) in het geloosde bemalingswater worden de volgende gehalten niet overschreden:
1) 0,5 milliliter per liter voor de bezinkbare stoffen (tijdens een statische bezinking van twee uur);
2) 60 milligram per liter voor de zwevende stoffen;
3) 5 milligram per liter voor de perchloorethyleenextraheerbare apolaire stoffen;
4) 3 milligram per liter voor de som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen;
3° om bemalingswater te lozen in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, gelden de volgende voorwaarden, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:
a) de pH van het geloosde bemalingswater ligt tussen 6 en 9,5;
b) in het geloosde bemalingswater worden de volgende gehaltes niet overschreden:
1) 1 g/l zwevende stoffen;
2) 0,5 g/l stoffen, extraheerbaar met petroleumether;
c) het geloosde bemalingswater bevat zonder uitdrukkelijke vergunning geen stoffen die aan een van de volgende voorwaarden voldoen:
1) ze betekenen een gevaar voor het onderhoudspersoneel van de riolering en de zuiveringsinstallaties;
2) ze kunnen de leidingen beschadigen of verstoppen;
3) ze vormen een beletsel voor de goede werking van de pomp- en zuiveringsinstallaties;
4) ze kunnen een verontreiniging van het ontvangende oppervlaktewater veroorzaken of ze kunnen het ontvangende oppervlaktewater waarin het water van de openbare riool wordt geloosd, verontreinigen;
```

### flemish-vlarem-ii-1995 p-ec7d9c56113851331edd2d20 (context)

```text
d) om het lozen van bemalingswater op een rioolwaterzuiveringsinstallatie te beoordelen, gelden de criteria, vermeld in artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie;
e) volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie;
4° gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, worden alleen geloosd als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit emissiegrenswaarden zijn vastgesteld conform artikel 2.3.6.1 van dit besluit, of als de concentratie lager is dan het indelingscriterium, vermeld in de kolom «indelingscriterium GS (gevaarlijke stoffen)» van artikel 3 van bijlage 2.3.1, die bij dit besluit is gevoegd.
```

## lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd

- inputSha256: `763bc340c7c7963a36f558df064569144ebe597f001c91e9ea5c222227a4bdd2`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd",
 "kind": "threshold",
 "title": "VLAREM II art. 4.2.9.1 § 3, 3° (version from 8 April 2025): dewatering water discharged into a public sewer connected to a sewage treatment plant must, unless the permit states otherwise, have pH between 6 and 9.5, at most 1 g/l suspended solids and 0.5 g/l petroleum-ether-extractable substances, must not without express permit contain substances that endanger sewer staff, damage or block pipes, disturb pumps and treatment or pollute the receiving water, and volumes above 10 m³ per hour need the express consent of the treatment plant operator",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-2d3453c245856b65012f9482",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "3° om bemalingswater te lozen in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, gelden de volgende voorwaarden, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:\na) de pH van het geloosde bemalingswater ligt tussen 6 en 9,5;\nb) in het geloosde bemalingswater worden de volgende gehaltes niet overschreden:\n1) 1 g/l zwevende stoffen;\n2) 0,5 g/l stoffen, extraheerbaar met petroleumether;\nc) het geloosde bemalingswater bevat zonder uitdrukkelijke vergunning geen stoffen die aan een van de volgende voorwaarden voldoen:\n1) ze betekenen een gevaar voor het onderhoudspersoneel van de riolering en de zuiveringsinstallaties;\n2) ze kunnen de leidingen beschadigen of verstoppen;\n3) ze vormen een beletsel voor de goede werking van de pomp- en zuiveringsinstallaties;\n4) ze kunnen een verontreiniging van het ontvangende oppervlaktewater veroorzaken of ze kunnen het ontvangende oppervlaktewater waarin het water van de openbare riool wordt geloosd, verontreinigen;"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-ec7d9c56113851331edd2d20",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "e) volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-8a3063657d44c3313626995d",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "ART 4.2.9.1. (vanaf 2025-04-08)"
  }
 ],
 "actor": {
  "text": "Operator discharging dewatering water into a public sewer connected to a sewage treatment plant.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Meets the sewer discharge conditions unless the environmental permit states otherwise.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Without express permit the water contains no substances that endanger sewer and treatment staff, can damage or block pipes, hinder pumping and treatment, or can pollute the receiving surface water.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Article version applicable from 8 April 2025.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "quantities": [
  {
   "text": "pH between 6 and 9.5; suspended solids at most 1 g/l; petroleum-ether-extractable substances at most 0.5 g/l.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "Volumes above 10 m³ per hour only after express consent of the operator of the sewage treatment plant.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "limitations": [
  "Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 4.2.9.1 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.",
  "Point e) (p-ec7d9c56113851331edd2d20) is outside the assigned batch and was cited for context; point d) refers to the criteria of the Flemish Government decree of 21 February 2014 on discharges to public treatment plants, not read.",
  "Whether the sewer may be used at all is decided first by the dewatering cascade (arts. 5.53.6.1.3 § 5 and 6.2.2.1.2 § 5); see the related propositions of this batch.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarem-ii-1995 p-98e485dc9a4e8e263c9b4f4a (context)

```text
§2. Het volume en de kwaliteit van het geloosde bemalingswater worden gecontroleerd met een meetmethode conform afdeling 5.53.3 en onderafdeling 5.53.6.1 en 5.53.6.1/1.
```

### flemish-vlarem-ii-1995 p-2d3453c245856b65012f9482 (cited)

```text
§3. Voor het lozen van bemalingswater gelden de volgende lozingsvoorwaarden:
1° onverminderd de emissiegrenswaarden die in dit besluit zijn vastgesteld, wordt de lozing van de gevaarlijke stoffen die zijn opgenomen in bijlage 2C, die bij dit besluit is gevoegd, zo veel mogelijk voorkomen door de beste beschikbare technieken toe te passen;
2° voor andere lozingen dan de lozingen, vermeld in punt 3°, gelden de volgende voorwaarden om bemalingswater rechtstreeks of onrechtstreeks in de gewone oppervlaktewateren te lozen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:
a) de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
b) het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
c) in het geloosde bemalingswater worden de volgende gehalten niet overschreden:
1) 0,5 milliliter per liter voor de bezinkbare stoffen (tijdens een statische bezinking van twee uur);
2) 60 milligram per liter voor de zwevende stoffen;
3) 5 milligram per liter voor de perchloorethyleenextraheerbare apolaire stoffen;
4) 3 milligram per liter voor de som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen;
3° om bemalingswater te lozen in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, gelden de volgende voorwaarden, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:
a) de pH van het geloosde bemalingswater ligt tussen 6 en 9,5;
b) in het geloosde bemalingswater worden de volgende gehaltes niet overschreden:
1) 1 g/l zwevende stoffen;
2) 0,5 g/l stoffen, extraheerbaar met petroleumether;
c) het geloosde bemalingswater bevat zonder uitdrukkelijke vergunning geen stoffen die aan een van de volgende voorwaarden voldoen:
1) ze betekenen een gevaar voor het onderhoudspersoneel van de riolering en de zuiveringsinstallaties;
2) ze kunnen de leidingen beschadigen of verstoppen;
3) ze vormen een beletsel voor de goede werking van de pomp- en zuiveringsinstallaties;
4) ze kunnen een verontreiniging van het ontvangende oppervlaktewater veroorzaken of ze kunnen het ontvangende oppervlaktewater waarin het water van de openbare riool wordt geloosd, verontreinigen;
```

### flemish-vlarem-ii-1995 p-ec7d9c56113851331edd2d20 (context)

```text
d) om het lozen van bemalingswater op een rioolwaterzuiveringsinstallatie te beoordelen, gelden de criteria, vermeld in artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie;
e) volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie;
4° gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, worden alleen geloosd als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit emissiegrenswaarden zijn vastgesteld conform artikel 2.3.6.1 van dit besluit, of als de concentratie lager is dan het indelingscriterium, vermeld in de kolom «indelingscriterium GS (gevaarlijke stoffen)» van artikel 3 van bijlage 2.3.1, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-f5f2a076f03a6212de1d3216 (context)

```text
§4. Voor bestaande lozingen van bemalingswater gelden nieuwe of geactualiseerde toetsingswaarden als vermeld in paragraaf 3, 4°, binnen een termijn van achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van het besluit van de nieuwe of geactualiseerde toetsingswaarden.
In deze paragraaf wordt verstaan onder bestaande lozingen van bemalingswater: de lozingen van bemalingswater die zijn vergund, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit is ingediend voor de datum van de publicatie van het besluit van de nieuwe of geactualiseerde toetsingswaarden.
In afwachting gelden de toetsingswaarden, vermeld in paragraaf 3, 4°, als richtwaarde.
```

### flemish-vlarem-ii-1995 p-b40eeb92da65d11056e702dd (context)

```text
§ 6. Voor de beoordeling van verhoudingen van parameters worden de concentraties in het debietproportioneel 24 uur-mengmonster gebruikt. Indien de daarmee berekende waarde meer dan 50% afwijkt van de grenswaarde, wordt de grenswaarde geacht te zijn overtreden.
```

### flemish-vlarem-ii-1995 p-8a3063657d44c3313626995d (cited)

```text
ART 4.2.9.1. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-9594fc4aefe84d6c98cbbaec (context)

```text
§1. De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, artikel 5.53.6.1/1.3 en artikel 5.53.6.5.2, geloosd mag worden.
De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater als vermeld in rubriek 3.8 van de indelingslijst.
```

## lk-7b940a3b-d70e-4225-92d9-29eb66c0892e

- inputSha256: `45ef672dc0222bdc4afa2be510c7ce127be0a8fa571994511b7f9131099cc9aa`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-7b940a3b-d70e-4225-92d9-29eb66c0892e",
 "kind": "threshold",
 "title": "VLAREM II art. 6.2.2.1.2 § 5 (part 6, version from 8 April 2025): dewatering water may only be discharged when the dewatering cascade of arts. 5.53.6.1.3, 5.53.6.1/1.3 and 5.53.6.5.2 allows it; dewatering water not classified for its discharge must have a pH between 6.5 and 9 (or the natural groundwater pH), BOD5 at most 25 mg/l and suspended solids at most 60 mg/l; volumes above 10 m³ per hour go only to a public sewer connected to a treatment plant with that operator's express consent",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-27ddae99831f2ceaf0d166c7",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "ART. 6.2.2.1.2. (vanaf 2025-04-08)"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-070110455d009df6ac93da7e",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-070110455d009df6ac93da7e",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:\n1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;\n2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;\n3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-070110455d009df6ac93da7e",
   "versionId": "",
   "versionStart": "2025-04-08",
   "versionEnd": "",
   "quote": "Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie."
  }
 ],
 "actor": {
  "text": "Party discharging dewatering water whose discharge is not itself a classified activity (typically small construction dewatering).",
  "evidenceIds": [
   "e3"
  ]
 },
 "action": {
  "text": "Discharges dewatering water only as far as the dewatering cascade allows and within the listed limits.",
  "evidenceIds": [
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Where the natural groundwater pH (annex 2.4.1, art. 2) is above 9 or below 6.5, that pH may be used to set the limits.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [
  {
   "text": "Article version from 8 April 2025.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "pH not above 9 and not below 6.5; BOD (5 days, 20 °C) at most 25 mg O2/l; suspended solids at most 60 mg/l.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "Above 10 m³ per hour only into a public sewer connected to a treatment plant, after the plant operator's express consent.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "limitations": [
  "Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 6.2.2.1.2 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.",
  "Part 6 of VLAREM II holds the general conditions for non-classified installations; that this paragraph applies only to non-classified dewatering is read from its wording ('dat voor de lozing niet ingedeeld is') and the part it sits in, and was not verified against the authentic text.",
  "The non-classified dewatering rules of art. 6.9.1.4 (recognised drilling company, cascade, 14-day maximum) are outside this batch (only its heading p-f401d51052aba3bdf5c5faac is assigned) and were read as context only.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarem-ii-1995 p-e97fbcab68be4500a9040df6 (context)

```text
ART 5.65.1. (vanaf 2025-04-08)
Voor inrichtingen als vermeld in rubriek 65 van de indelingslijst, worden geen sectorale voorschriften bepaald. De algemene bepalingen en eventuele bijzondere voorwaarden zijn onverminderd van toepassing.
```

### flemish-vlarem-ii-1995 p-27ddae99831f2ceaf0d166c7 (cited)

```text
ART. 6.2.2.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-9fa488ce669974468b0ae124 (context)

```text
§1. De lozing van huishoudelijk afvalwater in de gewone oppervlaktewateren of in een kunstmatige afvoerweg voor hemelwater is verboden wanneer de openbare weg van openbare riolering is voorzien met uitzondering van lozingen gelegen in het individueel te optimaliseren buitengebied. Voor woningen gelegen in het centrale gebied, collectief geoptimaliseerd buitengebied of collectief te optimaliseren buitengebied kan hiervan worden afgeweken als de afstand tussen de woongelegenheid of het lozingspunt en de openbare riolering meer dan 250 meter bedraagt, of als de aansluiting moet uitgevoerd worden via een of meerdere percelen van derden. Bij afwijking worden de lozingsvoorwaarden voor lozingen in het individueel te optimaliseren buitengebied, vermeld in subafdeling 6.2.2.4, nageleefd.
```

### flemish-vlarem-ii-1995 p-09787f3f20b4f9d28d51b5c5 (context)

```text
§4. Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :
1° opvang voor hergebruik;
2° infiltratie op eigen terrein;
3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;
4° lozing in de regenwaterafvoerleiding (RWA) in de straat.
Slechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering.
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (cited)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (context)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

## lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f

- inputSha256: `fdadbf81d4824c87b5d6bf453a411e382bd541bb144986d113faa7b72131f9f6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f",
 "kind": "deadline",
 "title": "VLAREM II art. 6.9.1.1 (part 6, non-classified groundwater extractions and boreholes, version from 6 October 2024): they are built and operated under the annex 5.53.1 code of good practice; since 1 January 2015 drilling, building or changing the well or borehole construction and taking it out of service may only be done by a VLAREL-recognised drilling company unless excluded from that discipline; the supervisor is notified at least two days before drilling for such extractions starts, for hand-pump extractions from 1 July 2025",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-a4f719620cb1b8ebb3676a11",
   "versionId": "",
   "versionStart": "2024-10-06",
   "versionEnd": "",
   "quote": "ART. 6.9.1.1. (vanaf 2024-10-06)"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-a4f719620cb1b8ebb3676a11",
   "versionId": "",
   "versionStart": "2024-10-06",
   "versionEnd": "",
   "quote": "Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-a4f719620cb1b8ebb3676a11",
   "versionId": "",
   "versionStart": "2024-10-06",
   "versionEnd": "",
   "quote": "Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-a4f719620cb1b8ebb3676a11",
   "versionId": "",
   "versionStart": "2024-10-06",
   "versionEnd": "",
   "quote": "De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.\nDe bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen."
  }
 ],
 "actor": {
  "text": "Owner of a non-classified groundwater extraction or borehole and the drilling company.",
  "evidenceIds": [
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Builds and operates under the code of good practice, uses a recognised drilling company and notifies the supervisor before drilling.",
  "evidenceIds": [
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Activities excluded from the drilling-company discipline of VLAREL art. 6, 7°, a).",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [
  {
   "text": "Notification at least two days before the work starts; for hand-pump extractions from 1 July 2025; recognised-driller requirement from 1 January 2015.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  },
  {
   "text": "Article version from 6 October 2024.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 6.9.1.1 is shown in its version 'vanaf 2024-10-06'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.",
  "Part 6 covers non-classified installations; who the 'toezichthouder' is and how the notification is made are not stated in this passage.",
  "The metering rules for non-classified extractions (art. 6.9.1.1quater §§ 1-9) are outside the batch; only its § 10 (from 1 July 2035 for installations installed before 1 July 2025) was assigned and is not made a separate proposition.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (context)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (cited)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

### flemish-vlarem-ii-1995 p-b98214dd7a96cf00315ddee4 (context)

```text
ART 6.9.1.1quater. (vanaf 2024-10-06)
```

## lk-5023e19c-639d-49f0-9051-89ff3c3ce65b

- inputSha256: `76bdef99810f699be78c849508d92a2a4f8ca3251f0887bf5970c3f3dabf60be`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5023e19c-639d-49f0-9051-89ff3c3ce65b",
 "kind": "obligation",
 "title": "Groundwater extraction, damage to nearby buildings (VLAREM II art. 6.9.1.1bis, from 1 October 2019): the user of a groundwater extraction takes all precautions to avoid damage to immovable property within the extraction's radius of influence",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c",
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-7031adb5640329e6c78901f1",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "De gebruiker van de grondwaterwinning neemt alle voorzorgen teneinde schade aan onroerende goederen binnen de invloedstraal van een grondwaterwinning te vermijden."
  }
 ],
 "actor": {
  "text": "The user ('gebruiker') of a groundwater extraction.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Take all precautions to avoid damage to immovable property (buildings, structures) within the radius of influence of the groundwater extraction.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Applies within the radius of influence ('invloedstraal') of the extraction; the provision gives no distance or method to determine that radius.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Chapter 6.9 sits in the part of VLAREM II on activities not classified as such; whether construction dewatering ('bemaling') of a given site is covered by chapter 6.9, by rubric 53 conditions (chapter 5.53) or by both depends on the VLAREM I classification and was not checked.",
  "The provision states a duty of care but no specific measure (monitoring of settlement, condition surveys, recharge); what counts as 'all precautions' is not defined here.",
  "Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."
 ]
}
```

### flemish-vlarem-ii-1995 p-88ac6cdbf5634a15a1417559 (context)

```text
Artikel 6.3.0.2, 6.3.0.3 en 6.3.0.4 zijn niet van toepassing bij muziekactiviteiten in openlucht als een toelating is verkregen van het college van burgemeester en schepenen voor die muziekactiviteit als vermeld in artikel 6.7.3, § 3. Die uitzondering geldt alleen voor lichtbronnen die worden gebruikt voor het optreden en, als dat nodig is, voor de testperiodes die nodig zijn om de lichtbronnen voorafgaand aan de muziekactiviteit af te stellen.
De lichtbronnen worden zo afgesteld dat ze maximaal de doelzone voor het podium verlichten en naburige percelen en panden niet aanstralen. Het is verboden het luchtruim met sky-tracers, zoeklichten of vergelijkbare armaturen te verlichten.
```

### flemish-vlarem-ii-1995 p-7031adb5640329e6c78901f1 (cited)

```text
ART 6.9.1.1bis. (vanaf 2019-10-01)
De gebruiker van de grondwaterwinning neemt alle voorzorgen teneinde schade aan onroerende goederen binnen de invloedstraal van een grondwaterwinning te vermijden.
```

### flemish-vlarem-ii-1995 p-c67e0db8ea46bb7d9310854e (context)

```text
ART 6.9.1.1ter. (vanaf 2019-10-01)
Het is verboden grondwaterwinningen en boringen, met uitzondering van peilputten, aan te leggen of te gebruiken als deze zich dieper dan 2,5 m onder het maaiveld bevinden en geheel of gedeeltelijk liggen in een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones.
```

## lk-1e6df3ba-811c-4a32-b432-e45cfde73ec7

- inputSha256: `d2d6495c06ca9a332b53a2546d92280f893e46d0f1bbc3d6c579c9f127df430d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-1e6df3ba-811c-4a32-b432-e45cfde73ec7",
 "kind": "obligation",
 "title": "VLAREM II arts. 5.53.6.1/2.2 and 5.53.6.1/2.3 (drainage, subrubric 53.3, version from 6 October 2024): unless the permit states otherwise, a drainage built from 1 July 2025, or whose underground construction is completely renewed from that date, is built so that the discharge of soil and groundwater can be controlled according to the use of the land and completely stopped, and no more and no longer than necessary is drained; this applies only in areas designated by the Flemish minister on slope, permeability and groundwater supply; drainages of subrubric 53.3 need no flow meter",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-4026e9f42b4fc21cec648144",
   "versionId": "",
   "versionStart": "2024-10-06",
   "versionEnd": "",
   "quote": "De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.3 van de indelingslijst."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-ea4f02aaa79d9a12b535ce6c",
   "versionId": "",
   "versionStart": "2024-10-06",
   "versionEnd": "",
   "quote": "ART 5.53.6.1/2.2. (vanaf 2024-10-06)"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-ea4f02aaa79d9a12b535ce6c",
   "versionId": "",
   "versionStart": "2024-10-06",
   "versionEnd": "",
   "quote": "Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt een drainering, als die wordt aangelegd vanaf 1 juli 2025, of wanneer de ondergrondse constructie volledig vernieuwd wordt vanaf 1 juli 2025, zo aangelegd dat de afvoer van bodem- en grondwater gestuurd en volledig stopgezet kan worden. De sturing houdt in dat de hoeveelheid bodem- en grondwater die afgevoerd wordt, geregeld wordt op basis van het gebruik van de grond of het terrein. Er mag niet meer en niet langer bodem- en grondwater afgevoerd worden dan noodzakelijk is voor het beoogde gebruik."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-ea4f02aaa79d9a12b535ce6c",
   "versionId": "",
   "versionStart": "2024-10-06",
   "versionEnd": "",
   "quote": "Het eerste lid is alleen van toepassing binnen de gebieden die de Vlaamse minister aanduidt op advies van de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering. De gebieden worden aangeduid op basis van de volgende criteria:\n1° hellingsgraad;\n2° doorlatendheid;\n3° grondwateraanvoer."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-64c0d467e1dd4c0c24f6dcdb",
   "versionId": "",
   "versionStart": "2024-10-06",
   "versionEnd": "",
   "quote": "In afwijking van artikel 5.53.3.1 geldt de opgelegde verplichting om te voorzien in een meetinrichting, niet voor draineringen als vermeld in subrubriek 53.3 van de indelingslijst."
  }
 ],
 "actor": {
  "text": "Operator (and, in practice, the installer) of a drainage classified under subrubric 53.3.",
  "evidenceIds": [
   "e1",
   "e3"
  ]
 },
 "action": {
  "text": "Builds the drainage so that the discharge of soil and groundwater can be controlled and completely stopped, and drains no more and no longer than necessary for the intended use.",
  "evidenceIds": [
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Only within areas the Flemish minister designates, on advice of the VMM groundwater entity, on the criteria slope, permeability and groundwater supply.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The permit may provide otherwise.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "By derogation from art. 5.53.3.1, no measuring device is required for subrubric 53.3 drainages.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "timing": [
  {
   "text": "Drainages built, or whose underground construction is completely renewed, from 1 July 2025.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "Article versions from 6 October 2024.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.1/2.2 and 5.53.6.1/2.3 is shown in its version 'vanaf 2024-10-06'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.",
  "Whether the minister has designated any areas, and where, was not checked; without a designation the first subparagraph does not apply. The rubric 53.3 text is in VLAREM I and was not checked.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarem-ii-1995 p-e7710e3981b3572eca59ec52 (context)

```text
ART 5.53.6.1/1.4. (vanaf 2025-04-08)
Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, bestaat de meetinrichting uit een meetinrichting als vermeld in artikel 5.53.3.2.
In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt.
```

### flemish-vlarem-ii-1995 p-4026e9f42b4fc21cec648144 (cited)

```text
ART 5.53.6.1/2.1. (vanaf 2024-10-06)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-ea4f02aaa79d9a12b535ce6c (context)

```text
ART 5.53.6.1/2.2. (vanaf 2024-10-06)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt een drainering, als die wordt aangelegd vanaf 1 juli 2025, of wanneer de ondergrondse constructie volledig vernieuwd wordt vanaf 1 juli 2025, zo aangelegd dat de afvoer van bodem- en grondwater gestuurd en volledig stopgezet kan worden. De sturing houdt in dat de hoeveelheid bodem- en grondwater die afgevoerd wordt, geregeld wordt op basis van het gebruik van de grond of het terrein. Er mag niet meer en niet langer bodem- en grondwater afgevoerd worden dan noodzakelijk is voor het beoogde gebruik.
Het eerste lid is alleen van toepassing binnen de gebieden die de Vlaamse minister aanduidt op advies van de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering. De gebieden worden aangeduid op basis van de volgende criteria:
1° hellingsgraad;
2° doorlatendheid;
3° grondwateraanvoer.
```

### flemish-vlarem-ii-1995 p-64c0d467e1dd4c0c24f6dcdb (context)

```text
ART 5.53.6.1/2.3. (vanaf 2024-10-06)
In afwijking van artikel 5.53.3.1 geldt de opgelegde verplichting om te voorzien in een meetinrichting, niet voor draineringen als vermeld in subrubriek 53.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-c8eb700680193220d0870d35 (context)

```text
ART. 5.53.6.2.1. (vanaf 2025-04-08)
Elke grondwaterwinning wordt gedimensioneerd, ontworpen en onderhouden volgens een code van goede praktijk.
De inrichtingen, vermeld in rubriek 53.6, 1°, en rubriek 53.6, 2°, van de indelingslijst en gelegen buiten een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones worden minimaal vijfjaarlijks nagekeken en onderhouden door een deskundige ter zake. De overige inrichtingen, vermeld in rubriek 53.6 van de indelingslijst, worden minimaal tweejaarlijks nagekeken en onderhouden door een deskundige ter zake. Hierbij worden het systeem, de putten en de beveiliging op hun correcte werking nagekeken, alsook de registers van de debieten en indien van toepassing ook de peilen en grondwateranalyses. Eveneens worden alle uitgevoerde of nog uit te voeren werkzaamheden beschreven.
De exploitant houdt hiervan een verslag ter inzage van de toezichthouders.
```

