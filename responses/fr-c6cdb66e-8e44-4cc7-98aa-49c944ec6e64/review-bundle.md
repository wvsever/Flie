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
  "detail": "run by the remote factory executor at e552acefc0180fd016f28578832e5acfb60abab7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.6,
  "detail": "run by the remote factory executor at e552acefc0180fd016f28578832e5acfb60abab7"
 }
]
```

## lk-0e1ecbb6-e3a6-4f3d-b65b-1e760df277c8

- inputSha256: `6d7b235f29ddf09741647c11beb865d40e0bb2f17d1f8d807fa33f759062d28f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0e1ecbb6-e3a6-4f3d-b65b-1e760df277c8",
 "kind": "reference",
 "title": "REACH Annex XVII petroleum listing: heavy hydrocracked base oil CAS 64741-76-0",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-3f88be25e6ffe35ff092e1f2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Destillaten (aardolie), zwaar waterstofgekraakt; basisolie — niet gespecificeerd"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-3f88be25e6ffe35ff092e1f2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "64741-76-0"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-3f88be25e6ffe35ff092e1f2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "265-077-7"
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-3f88be25e6ffe35ff092e1f2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "649-453-00-1"
  }
 ],
 "actor": {
  "text": "Researcher or product compliance assessor matching an archived listed substance.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "Identify the listed petroleum distillate by name, CAS 64741-76-0, EC 265-077-7 and index 649-453-00-1.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Original HTML lines 45329–45349 form a table row with note L. This is identity evidence only, not a prohibition or finding of carcinogenicity. Resolve the appendix heading, applicable entry 28–30, CLP note L and SDS before any regulatory conclusion. Physical table alignment is not encoded by the passage text.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-fb65632594714534e954f261 (context)

```text
649-447-00-9
295-991-1
92201-60-0
Residuen (aardolie), stoomgekraakte uitputtend verhitte nafta; gekraakte gasolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen als residu uit de destillatie van stoomgekraakte uitputtend verhitte nafta, met een kooktraject van ongeveer 150 °C tot 350 °C.)
649-448-00-4
297-905-8
93763-85-0
Gasoliën (aardolie), lichte vacuüm-, thermisch gekraakt met waterstof ontzwaveld; gekraakte gasolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen door katalytische verwijdering van zwavelwaterstofgroepen uit thermisch gekraakte lichte vacuümaardoliefracties. Bestaat voornamelijk uit koolwaterstoffen, overwegend C14 tot en met C20, met een kooktraject van ongeveer 270 °C tot 370 °C.)
649-450-00-5
308-278-8
97926-59-5
Destillaten (aardolie), met waterstof ontzwaveld middelste verkookser-; gekraakte gasolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen door fractionering van met waterstof ontzwavelde verkookserdestillaatuitgangsstoffen. Bestaat voornamelijk uit koolwaterstoffen, overwegend C12 tot en met C21, met een kooktraject van ongeveer 200 °C tot 360 °C.)
649-451-00-0
309-865-1
101316-59-0
Destillaten (aardolie), zware stoomgekraakte, gekraakte gasolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen door destillatie van stoomgekraakte zware residuen. Bestaat voornamelijk uit in hoge mate gealkyleerde zware aromatische koolwaterstoffen, met een kooktraject van ongeveer 250 °C tot 400 °C.)
```

### eu-reach-regulation-1907-2006 p-3f88be25e6ffe35ff092e1f2 (cited)

```text
649-452-00-6
309-939-3
101631-14-5
Destillaten (aardolie), zwaar waterstofgekraakt; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen door destillatie van de producten van een waterstofkraakproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C15 tot en met C39, met een kooktraject van ongeveer 260 °C tot 600 °C.)
649-453-00-1
265-077-7
64741-76-0
L
Destillaten (aardolie), solventgeraffineerde zware paraffinische; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als het raffinaat van een solventextractieproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C.)
649-454-00-7
265-090-8
64741-88-4
L
Destillaten (aardolie), solventgeraffineerde lichte paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als het raffinaat uit een solventextractieproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C.)
649-455-00-2
265-091-3
64741-89-5
```

### eu-reach-regulation-1907-2006 p-de39ea0b83fb4ff53d85752c (context)

```text
L
Residuoliën (aardolie), solventgedeasfalteerd; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als de solventoplosbase fractie bij het C3-C4-solventdeasfalteren van een residu. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)
649-456-00-8
265-096-0
64741-95-3
L
Destillaten (aardolie), met solvent geraffineerde zware nafteenhoudende fractie; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als het raffinaat van een solventextractieproces. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en levert een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-457-00-3
265-097-6
64741-96-4
L
Destillaten (aardolie), solventgeraffineerde lichte nafteenhoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een solventextractieproces. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-458-00-9
265-098-1
64741-97-5
L
Residuoliën (aardolie), solventgeraffineerd; basisolie — niet gespecificeerd
```

## lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9

- inputSha256: `da9795ad3ca706bbaaea9cd9fdb6e64230fd057c99d677c2b48ab7c23dbd251b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9",
 "kind": "reference",
 "title": "REACH Annex XVII petroleum listing: solvent-deasphalted residual base oil CAS 64741-95-3",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-de39ea0b83fb4ff53d85752c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Residuoliën (aardolie), solventgedeasfalteerd; basisolie — niet gespecificeerd"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-de39ea0b83fb4ff53d85752c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "64741-95-3"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-de39ea0b83fb4ff53d85752c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "265-096-0"
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-de39ea0b83fb4ff53d85752c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "649-456-00-8"
  }
 ],
 "actor": {
  "text": "Researcher or product compliance assessor matching an archived listed substance.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "Identify the listed residual petroleum base oil by name, CAS 64741-95-3, EC 265-096-0 and index 649-456-00-8.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Original HTML lines 45385–45400 form a table row with note L. Identity evidence only; governing appendix and classification exception must be resolved. Do not infer a blanket restriction on petroleum lubricants.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-3f88be25e6ffe35ff092e1f2 (context)

```text
649-452-00-6
309-939-3
101631-14-5
Destillaten (aardolie), zwaar waterstofgekraakt; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen door destillatie van de producten van een waterstofkraakproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C15 tot en met C39, met een kooktraject van ongeveer 260 °C tot 600 °C.)
649-453-00-1
265-077-7
64741-76-0
L
Destillaten (aardolie), solventgeraffineerde zware paraffinische; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als het raffinaat van een solventextractieproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C.)
649-454-00-7
265-090-8
64741-88-4
L
Destillaten (aardolie), solventgeraffineerde lichte paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als het raffinaat uit een solventextractieproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C.)
649-455-00-2
265-091-3
64741-89-5
```

### eu-reach-regulation-1907-2006 p-de39ea0b83fb4ff53d85752c (cited)

```text
L
Residuoliën (aardolie), solventgedeasfalteerd; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als de solventoplosbase fractie bij het C3-C4-solventdeasfalteren van een residu. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)
649-456-00-8
265-096-0
64741-95-3
L
Destillaten (aardolie), met solvent geraffineerde zware nafteenhoudende fractie; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als het raffinaat van een solventextractieproces. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en levert een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-457-00-3
265-097-6
64741-96-4
L
Destillaten (aardolie), solventgeraffineerde lichte nafteenhoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een solventextractieproces. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-458-00-9
265-098-1
64741-97-5
L
Residuoliën (aardolie), solventgeraffineerd; basisolie — niet gespecificeerd
```

### eu-reach-regulation-1907-2006 p-844b6dc5e3cf6223ca5e45b9 (context)

```text
(Een complexe verzameling koolwaterstoffen, verkregen als de in solvent onoplosbare fractie van solventraffinering van een residu met behulp van een polair organisch solvent zoals fenol of furfural. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)
649-459-00-4
265-101-6
64742-01-4
L
Destillaten (aardolie), met klei behandelde zware paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een aardoliefractie met natuurlijke of gemodificeerde klei in een contact- of een filtratieproces waarbij sporen van polaire verbindingen en aanwezige onzuiverheden worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.)
649-460-00-X
265-137-2
64742-36-5
L
Destillaten (aardolie), met klei behandelde lichte paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een aardoliefractie met een natuurlijke of gemodificeerde klei in een contact- of een filtratieproces waarbij sporen van polaire verbindingen en aanwezige onzuiverheden worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.)
649-461-00-5
265-138-8
64742-37-6
L
Residuoliën (aardolie), met klei behandeld; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen door behandeling van een residu-olie met een natuurlijke of gemodificeerde klei in een contact- of een filtratieproces om sporen van polaire verbindingen en aanwezige onzuiverheden te verwijderen. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)
649-462-00-0
```

## lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd

- inputSha256: `8551a74a60a3b1febd85d02bd95c709b56e3a4698735b08774a71582730ff46a`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd",
 "kind": "reference",
 "title": "REACH Annex XVII petroleum listing: solvent-refined heavy paraffinic base oil CAS 64741-88-4",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-3f88be25e6ffe35ff092e1f2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Destillaten (aardolie), solventgeraffineerde zware paraffinische; basisolie — niet gespecificeerd"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-3f88be25e6ffe35ff092e1f2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "64741-88-4"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-3f88be25e6ffe35ff092e1f2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "265-090-8"
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-3f88be25e6ffe35ff092e1f2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "649-454-00-7"
  }
 ],
 "actor": {
  "text": "Researcher or product compliance assessor matching an archived listed substance.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "Identify the listed petroleum distillate by name, CAS 64741-88-4, EC 265-090-8 and index 649-454-00-7.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Original HTML table row bears note L. Identity evidence only; not a universal prohibition on lubricating oil. Resolve appendix heading, governing entry, classification exception, SDS and actual use. Other petroleum rows remain unexamined.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-fb65632594714534e954f261 (context)

```text
649-447-00-9
295-991-1
92201-60-0
Residuen (aardolie), stoomgekraakte uitputtend verhitte nafta; gekraakte gasolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen als residu uit de destillatie van stoomgekraakte uitputtend verhitte nafta, met een kooktraject van ongeveer 150 °C tot 350 °C.)
649-448-00-4
297-905-8
93763-85-0
Gasoliën (aardolie), lichte vacuüm-, thermisch gekraakt met waterstof ontzwaveld; gekraakte gasolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen door katalytische verwijdering van zwavelwaterstofgroepen uit thermisch gekraakte lichte vacuümaardoliefracties. Bestaat voornamelijk uit koolwaterstoffen, overwegend C14 tot en met C20, met een kooktraject van ongeveer 270 °C tot 370 °C.)
649-450-00-5
308-278-8
97926-59-5
Destillaten (aardolie), met waterstof ontzwaveld middelste verkookser-; gekraakte gasolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen door fractionering van met waterstof ontzwavelde verkookserdestillaatuitgangsstoffen. Bestaat voornamelijk uit koolwaterstoffen, overwegend C12 tot en met C21, met een kooktraject van ongeveer 200 °C tot 360 °C.)
649-451-00-0
309-865-1
101316-59-0
Destillaten (aardolie), zware stoomgekraakte, gekraakte gasolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen door destillatie van stoomgekraakte zware residuen. Bestaat voornamelijk uit in hoge mate gealkyleerde zware aromatische koolwaterstoffen, met een kooktraject van ongeveer 250 °C tot 400 °C.)
```

### eu-reach-regulation-1907-2006 p-3f88be25e6ffe35ff092e1f2 (cited)

```text
649-452-00-6
309-939-3
101631-14-5
Destillaten (aardolie), zwaar waterstofgekraakt; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen door destillatie van de producten van een waterstofkraakproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C15 tot en met C39, met een kooktraject van ongeveer 260 °C tot 600 °C.)
649-453-00-1
265-077-7
64741-76-0
L
Destillaten (aardolie), solventgeraffineerde zware paraffinische; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als het raffinaat van een solventextractieproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C.)
649-454-00-7
265-090-8
64741-88-4
L
Destillaten (aardolie), solventgeraffineerde lichte paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als het raffinaat uit een solventextractieproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C.)
649-455-00-2
265-091-3
64741-89-5
```

### eu-reach-regulation-1907-2006 p-de39ea0b83fb4ff53d85752c (context)

```text
L
Residuoliën (aardolie), solventgedeasfalteerd; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als de solventoplosbase fractie bij het C3-C4-solventdeasfalteren van een residu. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)
649-456-00-8
265-096-0
64741-95-3
L
Destillaten (aardolie), met solvent geraffineerde zware nafteenhoudende fractie; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als het raffinaat van een solventextractieproces. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en levert een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-457-00-3
265-097-6
64741-96-4
L
Destillaten (aardolie), solventgeraffineerde lichte nafteenhoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een solventextractieproces. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-458-00-9
265-098-1
64741-97-5
L
Residuoliën (aardolie), solventgeraffineerd; basisolie — niet gespecificeerd
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb07

- inputSha256: `b7e9b89ae024dd1acfff1301ef622f66521b07320fa812c731d75b6350e9c4fb`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f52c9128-6e8d-4c45-8847-1da915c0bb07",
 "kind": "reference",
 "title": "REACH Annex XVII substance identity: Acid-treated heavy paraffinic base oil",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-32d749ff62005a73ad427020",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Destillaten (aardolie), zuurbehandelde zware paraffinehoudende; niet of licht geraffineerde basisolie"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-32d749ff62005a73ad427020",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "649-056-00-3"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-32d749ff62005a73ad427020",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "265-119-4"
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-32d749ff62005a73ad427020",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "64742-20-7"
  }
 ],
 "actor": {
  "text": "Actor assessing chemical identity for procurement or classification.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Match the archived substance entry by name and identifiers: index 649-056-00-3, EC 265-119-4, CAS 64742-20-7.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Identity reference only. Confirm the governing appendix, classification, concentration limits, applicable notes and derogations before deriving a restriction. An identity match alone does not establish product composition, prohibition or permission for professional use.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-f1967d9ff5385049f5cbd53a (context)

```text
649-050-00-0
265-051-5
64741-50-0
Destillaten (aardolie), zware paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen verkregen door vacuümdestillatie van het residu van de atmosferische destillatie van ruwe olie. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C. Bevat een relatief grote hoeveelheid alifatische koolwaterstoffen.)
649-051-00-6
265-052-0
64741-51-1
Destillaten (aardolie), lichte nafteenhoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen verkregen door vacuümdestillatie van het residu van de atmosferische destillatie van ruwe olie. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die minder is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-052-00-1
265-053-6
64741-52-2
Destillaten (aardolie), zware nafteenhoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen verkregen door vacuümdestillatie van het residu van de atmosferische destillatie van ruwe olie. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-053-00-7
265-054-1
64741-53-3
Destillaten (aardolie), met zuur behandelde zware nafteenhoudende fractie; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen verkregen als het raffinaat uit een zwavelzuurbehandelingsproces. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
```

### eu-reach-regulation-1907-2006 p-32d749ff62005a73ad427020 (cited)

```text
649-054-00-2
265-117-3
64742-18-3
Destillaten (aardolie), zuurbehandelde lichte nafteenhoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een zwavelzuurbehandelingsproces. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-055-00-8
265-118-9
64742-19-4
Destillaten (aardolie), zuurbehandelde zware paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een zwavelzuurbehandelingsproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C.)
649-056-00-3
265-119-4
64742-20-7
Destillaten (aardolie), zuurbehandelde lichte paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een zwavelzuurbehandelingsproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C.)
649-057-00-9
265-121-5
64742-21-8
Destillaten (aardolie), chemisch geneutraliseerde zware paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een behandelingsproces waarbij zure materialen worden verwijderd. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat een relatief grote hoeveelheid alifatische koolwaterstoffen.)
```

### eu-reach-regulation-1907-2006 p-f29fffdd246ff3ce5bafc743 (context)

```text
649-058-00-4
265-127-8
64742-27-4
Destillaten (aardolie), chemisch geneutraliseerde lichte paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een behandelingsproces waarbij zure materialen worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C.)
649-059-00-X
265-128-3
64742-28-5
Destillaten (aardolie), chemisch geneutraliseerde zware nafteenhoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een behandelingsproces waarbij zure materialen worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-060-00-5
265-135-1
64742-34-3
Destillaten (aardolie), chemisch geneutraliseerde lichte nafteenhoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een behandelingsproces waarbij zure materialen worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-061-00-0
265-136-7
64742-35-4
Gassen (aardolie), katalytisch gekraakte nafta depropanisator-topproducten, C3-rijke zuurvrije; Petroleumgas
(Een complexe verzameling koolwaterstoffen, verkregen door fractionering van katalytisch gekraakte koolwaterstoffen en behandeld om zure onzuiverheden te verwijderen. Bestaat uit koolwaterstoffen, met carbonaatnummers tussen C2 tot en met C4, overwegend C3.)
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb04

- inputSha256: `53bde9c7aa7259455cd286cbbdae76cc37ca71bbd814b4cef434065312512a31`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f52c9128-6e8d-4c45-8847-1da915c0bb04",
 "kind": "reference",
 "title": "REACH Annex XVII substance identity: Arsenic trioxide",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-caa92ddd72c29d14b84a7047",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Diarseentrioxide; arseentrioxide"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-caa92ddd72c29d14b84a7047",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "033-003-00-0"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-caa92ddd72c29d14b84a7047",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "215-481-4"
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-caa92ddd72c29d14b84a7047",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1327-53-3"
  }
 ],
 "actor": {
  "text": "Actor assessing chemical identity for procurement or classification.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Match the archived substance entry by name and identifiers: index 033-003-00-0, EC 215-481-4, CAS 1327-53-3.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Identity reference only. Confirm the governing appendix, classification, concentration limits, applicable notes and derogations before deriving a restriction. An identity match alone does not establish product composition, prohibition or permission for professional use.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-f32a53269678cecaf5c0ecb8 (context)

```text
Kobaltdimolybdeennikkeloctaoxide; [5]
268-169-5 [5]
68016-03-5 [5]
Nikkelzirkoniumtrioxide; [6]
274-755-1 [6]
70692-93-2 [6]
Molybdeennikkeltetraoxide; [7]
238-034-5 [7]
14177-55-0 [7]
Nikkelwolfraamtetraoxide; [8]
238-032-4 [8]
14177-51-6 [8]
Olivijn, groene nikkel- [9]
271-112-7 [9]
68515-84-4 [9]
Lithiumnikkeldioxide; [10]
- [10]
12031-65-1 [10]
Molybdeennikkeloxide; [11]
- [11]
```

### eu-reach-regulation-1907-2006 p-caa92ddd72c29d14b84a7047 (cited)

```text
12673-58-4 [11]
Kobaltlithiumnikkeloxide
028-058-00-2
442-750-5
—
▼C1
Diarseentrioxide; arseentrioxide
033-003-00-0
215-481-4
1327-53-3
Diarseenpentaoxide
033-004-00-6
215-116-9
1303-28-2
▼M73
Arseenzuur en zouten daarvan, met uitzondering van stoffen die elders in bijlage VI bij Verordening (EG) nr. 1272/2008 zijn vermeld
033-005-00-1
—
—
A
```

### eu-reach-regulation-1907-2006 p-55a02e2e1febcf39b65a3824 (context)

```text
▼C1
Loodhydrogeenarsenaat
082-011-00-0
232-064-2
7784-40-9
Butaan met ≥ 0,1 % butadieen (203-450-8) [1]
601-004-01-8
203-448-7 [1]
106-97-8 [1]
C ►M5 — ◄
Isobutaan met ≥ 0,1 % butadieen (203-450-8) [2]
200-857-2 [2]
75-28-5 [2]
1,3-butadieen; buta-1,3-dieen
601-013-00-X
203-450-8
106-99-0
D
Benzeen
601-020-00-8
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb09

- inputSha256: `38cd0d89802380329d1d90cd59ab32f9978a86d729f73f0f1eea3e216a4ef65f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f52c9128-6e8d-4c45-8847-1da915c0bb09",
 "kind": "reference",
 "title": "REACH Annex XVII substance identity: Beryllium oxide",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-c7f2a5171df9677d542430ac",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Berylliumoxide"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-c7f2a5171df9677d542430ac",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "004-003-00-8"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-c7f2a5171df9677d542430ac",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "215-133-1"
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-c7f2a5171df9677d542430ac",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1304-56-9"
  }
 ],
 "actor": {
  "text": "Actor assessing chemical identity for procurement or classification.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Match the archived substance entry by name and identifiers: index 004-003-00-8, EC 215-133-1, CAS 1304-56-9.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Identity reference only. Confirm the governing appendix, classification, concentration limits, applicable notes and derogations before deriving a restriction. An identity match alone does not establish product composition, prohibition or permission for professional use.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-c36ff17f3850c8b3ed873315 (context)

```text
►M5 — ◄ K
Erioniet
650-012-00-0
12510-42-8
Asbest
650-013-00-6
12001-29-5
12001-28-4
132207-32-0
12172-73-5
77536-66-4
77536-68-6
77536-67-5
Aanhangsel 2
▼M61
Vermelding 28 — Kankerverwekkende stoffen: categorie 1B
▼C1
Stoffen
Catalogusnummer
EG-nummer
```

### eu-reach-regulation-1907-2006 p-c7f2a5171df9677d542430ac (cited)

```text
CAS-nummer
Nota’s
Beryllium
004-001-00-7
231-150-7
7440-41-7
Berylliumverbindingen met uitzondering van beryllium-aluminiumsilicaat
004-002-00-2
Berylliumoxide
004-003-00-8
215-133-1
1304-56-9
►M5 — ◄
▼M82
Diuron (ISO); 3-(3,4-Dichloorfenyl)-1,1-dimethylureum
006-015-00-9
206-354-4
330-54-1
▼C1
Sulfallaat (ISO); 2-chloorallyldiethyldithiocarbamaat
```

### eu-reach-regulation-1907-2006 p-259d41c2948c8db7450f4aa7 (context)

```text
006-038-00-4
202-388-9
95-06-7
Dimethylcarbamoylchloride
006-041-00-0
201-208-6
79-44-7
Diazomethaan
006-068-00-8
206-382-7
334-88-3
▼M14
O-Isobutyl-N-ethoxycarbonylthiocarbamaat
006-094-00-X
434-350-4
103122-66-3
O-hexyl-N-ethoxycarbonylthiocarbamaat
006-102-00-1
432-750-3
—
```

## lk-bc51185e-f36e-4e79-845f-7704a932bf09

- inputSha256: `3ace2cf74b984ee0346bc36fb2d27eb34c750c80e809a9705a9bd955d92ed34d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-bc51185e-f36e-4e79-845f-7704a932bf09",
 "kind": "reference",
 "title": "REACH Annex XVII substance identity: Bis(2-methoxyethyl) phthalate",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-3b193644abcf0ae1281f4f67",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bis(2-methoxyethyl)ftalaat"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-3b193644abcf0ae1281f4f67",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "607-228-00-5"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-3b193644abcf0ae1281f4f67",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "204-212-6"
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-3b193644abcf0ae1281f4f67",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "117-82-8"
  }
 ],
 "actor": {
  "text": "Actor assessing chemical identity for procurement or classification.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Match the archived substance entry by name and identifiers: index 607-228-00-5, EC 204-212-6, CAS 117-82-8.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Identity reference only. Confirm the governing appendix, classification, concentration limits, applicable notes and any derogations before deriving a restriction.",
  "An identity match does not establish that a specific product contains this substance, that public supply is prohibited, or that professional use is allowed. Check supplier safety data and relevant operative provisions.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-f69ac8f52005ad40a4cff74b (context)

```text
2-Methoxyethylacetaat; ethyleenglycolmonomethyletheracetaat; methylglycolacetaat
607-036-00-1
203-772-9
110-49-6
2-Ethoxyethylacetaat; ethyleenglycolmonoethyletheracetaat; ethylglycolacetaat
607-037-00-7
203-839-2
111-15-9
▼M45
Cumatetralyl (ISO); 3-(1,2,3,4-tetrahydro-1-naftyl)-4-hydroxycumarine
607-059-00-7
227-424-0
5836-29-3
▼M49
2,3-epoxypropylmethacrylaat;
Glycidylmethacrylaat
607-123-00-4
203-441-9
106-91-2
▼M45
```

### eu-reach-regulation-1907-2006 p-3b193644abcf0ae1281f4f67 (cited)

```text
Difenacum (ISO); 3-(3-bifenyl-4-yl-1,2,3,4-tetrahydro-1-naftyl)-4-hydroxycumarine
607-157-00-X
259-978-4
56073-07-5
▼C1
2-Ethylhexyl-3,5-bis(1,1-dimethylethyl)-4-hydroxyfenyl methyl thio acetaat
607-203-00-9
279-452-8
80387-97-9
Bis(2-methoxyethyl)ftalaat
607-228-00-5
204-212-6
117-82-8
▼M73
2-Ethylhexaanzuur en zouten daarvan, met uitzondering van stoffen die elders in bijlage VI bij Verordening (EG) nr. 1272/2008 zijn vermeld
607-230-00-6
—
—
▼C1
2-Methoxypropylacetaat
```

### eu-reach-regulation-1907-2006 p-d6c39727bde430f1a69fc6c6 (context)

```text
607-251-00-0
274-724-2
70657-70-4
Fluazifop-butyl (ISO); butyl (RS)-2-4-(5-trifluormethyl-2-pyridyloxy)fenoxypropionaat
607-304-00-8
274-125-6
69806-50-4
Vinclozolin (ISO); N-3,5-dichloorfenyl-5-methyl-5-vinyl-1,3-oxazolidine-2,4-dion
607-307-00-4
256-599-6
50471-44-8
Methoxyazijnzuur
607-312-00-1
210-894-6
625-45-6
►M5 — ◄
Bis(2-ethylhexyl)ftalaat; Di-(2-ethylhexyl)ftalaat; DEHP
607-317-00-9
204-211-0
117-81-7
```

## lk-bc51185e-f36e-4e79-845f-7704a932bf08

- inputSha256: `7283b6e6f2ca6e60c508e9d70d5cddcc78ab6c399a90d9b1abe9417407e10934`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-bc51185e-f36e-4e79-845f-7704a932bf08",
 "kind": "reference",
 "title": "REACH Annex XVII substance identity: Dibutyltin dichloride",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-0ffb5298da54bd2ad2f49d13",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dibutyltindichloride;"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-0ffb5298da54bd2ad2f49d13",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "050-022-00-X"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-0ffb5298da54bd2ad2f49d13",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "211-670-0"
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-0ffb5298da54bd2ad2f49d13",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "683-18-1"
  }
 ],
 "actor": {
  "text": "Actor assessing chemical identity for procurement or classification.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Match the archived substance entry by name and identifiers: index 050-022-00-X, EC 211-670-0, CAS 683-18-1.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Identity reference only. Confirm the governing appendix, classification, concentration limits, applicable notes and any derogations before deriving a restriction.",
  "An identity match does not establish that a specific product contains this substance, that public supply is prohibited, or that professional use is allowed. Check supplier safety data and relevant operative provisions.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-04009c1cf4ef0871aeee10e5 (context)

```text
031-001-00-4
215-114-8
1303-00-0
▼M73
Ammoniumbromide
035-005-00-7
235-183-8
12124-97-9
▼C1
Cadmiumfluoride
048-006-00-2
232-222-0
7790-79-6
►M5 — ◄
Cadmiumchloride
048-008-00-3
233-296-7
10108-64-2
►M5 — ◄
Cadmiumsulfaat
```

### eu-reach-regulation-1907-2006 p-0ffb5298da54bd2ad2f49d13 (cited)

```text
048-009-00-9
233-331-6
10124-36-4
►M5 — ◄
▼M73
Tributyltinverbindingen, met uitzondering van stoffen die elders in bijlage VI bij Verordening (EG) nr. 1272/2008 zijn vermeld
050-008-00-3
—
—
▼M69
Dichloordioctylstannaan
050-021-00-4
222-583-2
3542-36-7
▼M14
Dibutyltindichloride;
(DBTC)
050-022-00-X
211-670-0
683-18-1
```

### eu-reach-regulation-1907-2006 p-296f6f612b022b1d466e9773 (context)

```text
▼M26
2-ethylhexyl-10-ethyl-4,4-dioctyl-7-oxo-8-oxa-3,5-dithia-4-stannatetradecanoaat
050-027-00-7
239-622-4
15571-58-1
▼M49
Dibutyltindilauraat; ibutyl[bis(dodecanoyloxy)]stannaan
050-030-00-3
201-039-8
77-58-7
▼M69
Dioctyltindilauraat; [1]
stannaan, dioctyl-, bis(kokos-acyloxy)derivaten [2]
050-031-00-9
222-883-3 [1]
293-901-5 [2]
3648-18-8 [1]
91648-39-4 [2]
▼M73
Dibutyltinbis(2-ethylhexanoaat)
```

## lk-bc51185e-f36e-4e79-845f-7704a932bf07

- inputSha256: `41f0cff99a570b6ceabe21dd49522b95073036d72cd14b300a279e73ee15b03e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-bc51185e-f36e-4e79-845f-7704a932bf07",
 "kind": "reference",
 "title": "REACH Annex XVII substance identity: Lead chromate",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-d154d42372d77ea2bf98e940",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Loodchromaat"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-d154d42372d77ea2bf98e940",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "082-004-00-2"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-d154d42372d77ea2bf98e940",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "231-846-0"
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-d154d42372d77ea2bf98e940",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "7758-97-6"
  }
 ],
 "actor": {
  "text": "Actor assessing chemical identity for procurement or classification.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Match the archived substance entry by name and identifiers: index 082-004-00-2, EC 231-846-0, CAS 7758-97-6.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Identity reference only. Confirm the governing appendix, classification, concentration limits, applicable notes and any derogations before deriving a restriction.",
  "An identity match does not establish that a specific product contains this substance, that public supply is prohibited, or that professional use is allowed. Check supplier safety data and relevant operative provisions.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-46cfcccb7ea50f3bc41af7c1 (context)

```text
211-128-3
630-08-0
Loodhexafluorsilicaat
009-014-00-1
247-278-1
25808-74-6
▼M14
Afvalslik en bezinksel, elektrolytische koperzuivering, ontkoperd
028-015-00-8
305-433-1
94551-87-8
Kiezelzuur, loodnikkelzout
028-050-00-9
—
68130-19-8
▼M61
Methylkwikchloride
080-012-00-0
204-064-2
115-09-3
```

### eu-reach-regulation-1907-2006 p-d154d42372d77ea2bf98e940 (cited)

```text
▼M73
Loodverbindingen, met uitzondering van stoffen die elders in bijlage VI bij Verordening (EG) nr. 1272/2008 zijn vermeld
082-001-00-6
—
—
A
▼C1
Loodalkylen
082-002-00-1
A ►M5 — ◄
Loodazide
082-003-00-7
236-542-1
13424-46-9
Loodchromaat
082-004-00-2
231-846-0
7758-97-6
Looddi(acetaat)
082-005-00-8
```

### eu-reach-regulation-1907-2006 p-a4e243767ab1c2ddd3d0631a (context)

```text
206-104-4
301-04-2
Triloodbis(orthofosfaat)
082-006-00-3
231-205-5
7446-27-7
Loodacetaat, basisch
082-007-00-9
215-630-3
1335-32-6
Lood(II)methaansulfonaat
082-008-00-4
401-750-5
17570-76-2
Loodsulfochromaat geel
(Deze stof staat beschreven in de Colour Index onder het Colour Index Constitution Number C.I. 77603.)
082-009-00-X
215-693-7
1344-37-2
Loodchromaatmolybdaatsulfaat rood
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb10

- inputSha256: `c19f10daef69103f920d759f9def7eb24ec098f5e12fe70ebb3d85652acdc9d4`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f52c9128-6e8d-4c45-8847-1da915c0bb10",
 "kind": "reference",
 "title": "REACH Annex XVII substance identity: Strontium chromate",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-936677fa0105997b51203488",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Strontiumchromaat"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-936677fa0105997b51203488",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "024-009-00-4"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-936677fa0105997b51203488",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "232-142-6"
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-936677fa0105997b51203488",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "7789-06-2"
  }
 ],
 "actor": {
  "text": "Actor assessing chemical identity for procurement or classification.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Match the archived substance entry by name and identifiers: index 024-009-00-4, EC 232-142-6, CAS 7789-06-2.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Identity reference only. Confirm the governing appendix, classification, concentration limits, applicable notes and derogations before deriving a restriction. An identity match alone does not establish product composition, prohibition or permission for professional use.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-630908fe656cfc28f83af993 (context)

```text
Kaliumdichromaat
024-002-00-6
231-906-6
7778-50-9
►M5 — ◄
Ammoniumdichromaat
024-003-00-1
232-143-1
7789-09-5
►M5 — ◄
▼M14
Natriumdichromaat
024-004-00-7
234-190-3
10588-01-9
▼M14 —————
▼C1
Chromyldichloride
024-005-00-2
239-056-8
```

### eu-reach-regulation-1907-2006 p-936677fa0105997b51203488 (cited)

```text
14977-61-8
Kaliumchromaat
024-006-00-8
232-140-5
7789-00-6
Calciumchromaat
024-008-00-9
237-366-8
13765-19-0
Strontiumchromaat
024-009-00-4
232-142-6
7789-06-2
Chroom (III) chromaat; chromichromaat; chroom (III) zout van chroom (VI) zuur
024-010-00-X
246-356-2
24613-89-6
Chroom (VI) verbindingen, met uitzondering van bariumchromaat en die verbindingen die elders in ►M5 bijlage VI bij Verordening (EG) nr. 1272/2008 ◄ genoemd worden
024-017-00-8
—
```

### eu-reach-regulation-1907-2006 p-4a5d4412d336e7df78357fbe (context)

```text
—
Natriumchromaat
024-018-00-3
231-889-5
7775-11-3
►M5 — ◄
▼M61
Kobalt
027-001-00-9
231-158-0
7440-48-4
▼C1
Kobaltdichloride
027-004-00-5
231-589-4
7646-79-9
►M5 — ◄
Kobaltsulfaat
027-005-00-0
233-334-2
```

