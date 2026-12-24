# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written. Digest-bearing claims and limitations remain intact and may contain prior reviewer commentary; never attest blindness after seeing such conclusions.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 13.5,
  "detail": "run by the remote factory executor at 53460f639680da9e84d6d81d45dc589f2e31ae83"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.9,
  "detail": "run by the remote factory executor at 53460f639680da9e84d6d81d45dc589f2e31ae83"
 }
]
```

## lk-40607c35-6cd6-4774-9450-860dff434c8e

- inputSha256: `de231ec776f3e74df4a283fd1711929a830ab9ec675a8d39a8f7b6d5d50337b0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-567b2133b12a2204ce04e989 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b6421ecf9b4749c9fd9549ba (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-320cfcfa2d92a60e752a3688 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-1e784e4c92e42ce37f2befa9 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8e4e9c2364a21f1ef45e9a50 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-851fce94a7bf3246faa99108 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-34ff4f1999c948f908f13343 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-cbe3e41d64ed0c33404d98da (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-40607c35-6cd6-4774-9450-860dff434c8e","kind":"threshold","title":"Ambient air limit values for particulate matter (VLAREM II annex 2.5.3.1, as replaced by art. 28 and annex 1 of the decree of 1 October 2026, from 11 December 2026): to be attained by 11 December 2026, PM10 50 µg/m3 daily (at most 35 exceedances a calendar year) and 40 µg/m3 annual, PM2.5 25 µg/m3 annual; to be attained by 1 January 2030, PM10 45 µg/m3 daily (at most 18 exceedances) and 20 µg/m3 annual, PM2.5 25 µg/m3 daily (at most 18 exceedances) and 10 µg/m3 annual; these are ambient standards for zones, not emission or site limits","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-b6421ecf9b4749c9fd9549ba","versionStart":"2026-12-11","quote":"Bijlage 2.5.3.1 van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 december 2016, wordt vervangen door de bijlage die als bijlage 1 bij dit besluit is gevoegd."},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8e4e9c2364a21f1ef45e9a50","versionStart":"2026-12-11","quote":"Tabel 1. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 1 januari 2030 moeten zijn bereikt"},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8e4e9c2364a21f1ef45e9a50","versionStart":"2026-12-11","quote":"PM2,5\n1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 25 μg/m3 overschreden\nkalenderjaar | 10 µg/m³\nPM10\n1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 45 μg/m3 overschreden\nkalenderjaar | 20 μg/m3"},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-851fce94a7bf3246faa99108","versionStart":"2026-12-11","quote":"Tabel 2. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 11 december 2026 moeten zijn bereikt"},{"id":"e5","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-34ff4f1999c948f908f13343","versionStart":"2026-12-11","quote":"PM2,5\nkalenderjaar | 25 µg/m³\nPM10\n1 dag | 50 μg/m3 | mag niet vaker dan 35 keer per kalenderjaar worden overschreden\nkalenderjaar | 40 μg/m3"},{"id":"e6","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-b6421ecf9b4749c9fd9549ba","versionStart":"2026-12-11","quote":"ART 28. (vanaf 2026-12-11)"},{"id":"e7","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"Environmental quality standard for ambient air in the Flemish Region; addressed to the environment and the authorities that assess and manage air quality, not directly to a company.","evidenceIds":["e1"]},"action":{"text":"Sets limit values for the protection of human health for PM10 and PM2.5, in two tables with attainment dates of 11 December 2026 and 1 January 2030.","evidenceIds":["e1","e2","e4"]},"timing":[{"text":"Annex 2.5.3.1 is replaced from 11 December 2026 (arts. 28 and 42).","evidenceIds":["e6","e7"]},{"text":"Table 2 values are to be attained by 11 December 2026; table 1 values by 1 January 2030.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"By 1 January 2030: PM2.5 25 µg/m3 as a daily value not to be exceeded more than 18 times a calendar year and 10 µg/m3 as calendar-year value; PM10 45 µg/m3 daily (at most 18 exceedances) and 20 µg/m3 calendar-year.","evidenceIds":["e2","e3"]},{"text":"By 11 December 2026: PM2.5 25 µg/m3 calendar-year; PM10 50 µg/m3 daily (at most 35 exceedances a calendar year) and 40 µg/m3 calendar-year.","evidenceIds":["e4","e5"]}],"limitations":["These are ambient-air limit values assessed by the Flemish Environment Agency (VMM) at sampling points representative of zones; they are not emission limits for a construction site, yard or crusher and not workplace exposure limits (see the definition of air in lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e). Flie must not compare a site's own dust measurement with them or claim compliance.","The extracted table is flattened (the 2030 daily rows read 'mag niet vaker dan 18 keer per kalenderjaar worden 25 μg/m3 overschreden'); the reading above follows the obvious order of the table. Read the official annex before using any value. Other pollutants in the tables (NO2, SO2, benzene, CO, lead, arsenic, cadmium, nickel, benzo(a)pyrene) and the ozone, critical-level and average-exposure sections were read but not proposed.","The dust-deposition standards of annex 2.5.2 (lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c) and the asbestos standard of annex 2.5.1 (lk-b6d9ee0b-f63f-439e-898a-57c7c49076de) are not replaced by this decree.","Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-6733a4fd-805b-458e-82de-a9de4349f4d0

- inputSha256: `b778ed79991a4b647816b98d834cb7309206ca97a18971fd889554100915b83b`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-7424b8cb0225f1f5d562c4dd (context), arei-amendment-royal-decree-2026-07-20/p-b6db403200fb7de955e2c989 (cited), arei-amendment-royal-decree-2026-07-20/p-7da455f2ad6172d83b58a7a5 (context), arei-amendment-royal-decree-2026-07-20/p-c6150b9715ee7f61d4ea7bac (context), arei-amendment-royal-decree-2026-07-20/p-023941382c71827971e97f83 (cited), arei-amendment-royal-decree-2026-07-20/p-43a419b99cb925f7dee013ed (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6733a4fd-805b-458e-82de-a9de4349f4d0","kind":"amendment","title":"AREI Book 3 amendment of overturning-moment criterion","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-b6db403200fb7de955e2c989","quote":"In de veronderstelling van het grootste kipmoment is hij ten minste gelijk aan 1,25 wanneer de windbelasting berekend is voor zijn normale maximumkracht of zijn herleide kracht."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-023941382c71827971e97f83","quote":"De voorschriften hieronder vermeldt in de punten d.1. tot en met d.10. zijn van toepassing op steunen van luchtlijnen op laagspanning en van hoogspanningsluchtlijnen van de 1e categorie."}],"actor":{"text":"Technical stability provisions for overhead line supports in subsection 7.1.6.3(d.10).","evidenceIds":["e1"]},"action":{"text":"Article 28 replaces the fourth paragraph with the stated minimum criterion for the greatest overturning moment when wind load is calculated for normal maximum or reduced force.","evidenceIds":["e1","e2"]},"quantities":[{"text":"The replacement paragraph specifies a minimum of 1.25 under its stated conditions.","evidenceIds":["e1"]}],"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. Book 3 chapter 7.1 concerns electricity transmission and distribution installations; not general building wiring. Independent verification required.","The pronoun hij refers to a quantity defined by the surrounding consolidated text; its exact definition and calculation must be verified before interpretation. This is not a standalone calculation.","No executable rule. Empty collections do not imply absence. Commencement must be verified against article 36 and authentic publication."]}
```

## lk-e4215f9a-a030-433d-8be8-2c9c4aa3c66a

- inputSha256: `00eb6fffe0fd8122de9629b033dff9a987942ecc5e027311e04aeebec6b0b1e6`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-72b2eb98162eedd6fa3af3ca (context), flemish-energy-decree-2009/p-3bd50d4cd71b20e17f90d157 (cited), flemish-energy-decree-2009/p-f9defd775221b5d354d2f9b2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e4215f9a-a030-433d-8be8-2c9c4aa3c66a","kind":"reference","title":"Authorised thermal network expropriation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3bd50d4cd71b20e17f90d157","versionId":"1313775","versionStart":"2019-04-01","quote":"§ 1. Warmte- of koudenetbeheerders die daartoe gemachtigd zijn door de Vlaamse Regering, kunnen overeenkomstig de reglementering over de onteigening ten algemenen nutte in eigen naam en voor eigen rekening onroerende goederen onteigenen die voor de rechtstreekse verwezenlijking van hun doel nodig zijn, met uitzondering van het gewestelijk openbaar domein."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3bd50d4cd71b20e17f90d157","versionId":"1313775","versionStart":"2019-04-01","quote":"De onteigeningen, vermeld in het eerste lid, zullen worden gevorderd met toepassing van de gemeenrechtelijke onteigeningsprocedure of van de rechtspleging in urgente omstandigheden."}],"actor":{"text":"Heat or cooling network operator authorised by Flemish Government","evidenceIds":["e1","e2"]},"action":{"text":"May expropriate real property in own name and at own expense when necessary for direct achievement of its purpose, using the specified expropriation procedure.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Government authorisation and public-purpose expropriation requirements.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Regional public domain excluded.","evidenceIds":["e1","e2"]}],"limitations":["Article 4/1.1.10 §1. Verify operative expropriation procedure and authorisation.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-567b2133b12a2204ce04e989 (context by lk-40607c35-6cd6-4774-9450-860dff434c8e)

```text
ART 27. (vanaf 2026-12-11)
In hetzelfde besluit, het laatst gewijzigd bij het ministerieel besluit van 29 april 2025, wordt afdeling 2.5.7, die bestaat uit artikel 2.5.7.1 tot en met 2.5.7.4, opgeheven.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-b6421ecf9b4749c9fd9549ba (cited by lk-40607c35-6cd6-4774-9450-860dff434c8e)

```text
ART 28. (vanaf 2026-12-11)
Bijlage 2.5.3.1 van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 december 2016, wordt vervangen door de bijlage die als bijlage 1 bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-320cfcfa2d92a60e752a3688 (context by lk-40607c35-6cd6-4774-9450-860dff434c8e)

```text
ART 29. (vanaf 2026-12-11)
Bijlage 2.5.3.2 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door de bijlage die als bijlage 2 bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-1e784e4c92e42ce37f2befa9 (context by lk-40607c35-6cd6-4774-9450-860dff434c8e)

```text
ART 40. (vanaf 2026-12-11)
In artikel 6, punt 5°, b) van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, gewijzigd bij de besluiten van de Vlaamse Regering van 1 maart 2013, 18 maart 2016 en 3 mei 2019, wordt de zinsnede “de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door “titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8e4e9c2364a21f1ef45e9a50 (cited by lk-40607c35-6cd6-4774-9450-860dff434c8e)

```text
ART 41. (vanaf 2026-12-11)
In artikel 1, 1° van Bijlage 3 bij het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving wordt tussen de zinsnede “titel III” en de zinsnede “van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid” de zinsnede “titel IX” ingevoegd.
BIJLAGE 1 (vanaf 2026-12-11)
Vervanging van bijlage 2.5.3.1 bij het besluit van de Vlaamse Regering tot wijziging van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 2.5.3.1. Luchtkwaliteitsnormen
Afdeling 1. Grenswaarden voor de bescherming van de gezondheid van de mens
Tabel 1. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 1 januari 2030 moeten zijn bereikt
middelingstijd | grenswaarde
PM2,5
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 25 μg/m3 overschreden
kalenderjaar | 10 µg/m³
PM10
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 45 μg/m3 overschreden
kalenderjaar | 20 μg/m3
stikstofdioxide (NO2)
1 uur | mag niet vaker dan 3 keer per kalenderjaar worden 200 μg/m3 overschreden
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 50 µg/m3 overschreden
kalenderjaar | 20 μg/m3
zwaveldioxide (SO2)
1 uur | mag niet vaker dan 3 keer per kalenderjaar worden 350 μg/m3 overschreden
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-851fce94a7bf3246faa99108 (cited by lk-40607c35-6cd6-4774-9450-860dff434c8e)

```text
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 50 μg/m3 overschreden
kalenderjaar | 20 μg/m3
benzeen
kalenderjaar | 3,4 μg/m3
koolmonoxide (CO)
hoogste 8uurgemiddelde van een dag (1) | 10 mg/m3
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 4 mg/m3 overschreden
lood (Pb)
kalenderjaar | 0,5 μg/m3
arseen (As)
kalenderjaar | 6,0 ng/m³
cadmium (Cd)
kalenderjaar | 5,0 ng/m³
nikkel (Ni)
kalenderjaar | 20 ng/m³
benzo(a)pyreen
kalenderjaar | 1,0 ng/m³
(1) De hoogste 8-uurgemiddelde concentratie per dag wordt bepaald door analyse van de voortschrijdende gemiddelden over perioden van 8 uur, die ieder uur worden berekend op basis van de uurwaarden. Elk gemiddelde over 8 uur dat zo wordt berekend, telt voor de dag waarop de periode van 8 uur eindigt. Dat wil zeggen dat de eerste berekeningsperiode voor een bepaalde dag loopt van 17 uur op de dag daarvoor tot 1 uur op die dag. De laatste berekeningsperiode loopt van 16 uur tot 24 uur op die dag.
Tabel 2. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 11 december 2026 moeten zijn bereikt
middelingstijd | grenswaarde
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-34ff4f1999c948f908f13343 (cited by lk-40607c35-6cd6-4774-9450-860dff434c8e)

```text
PM2,5
kalenderjaar | 25 µg/m³
PM10
1 dag | 50 μg/m3 | mag niet vaker dan 35 keer per kalenderjaar worden overschreden
kalenderjaar | 40 μg/m3
stikstofdioxide (NO2)
1 uur | 200 μg/m3 | mag niet vaker dan 18 keer per kalenderjaar worden overschreden
kalenderjaar | 40 μg/m3
zwaveldioxide (SO2)
1 uur | 350 μg/m3 | mag niet vaker dan 24 keer per kalenderjaar worden overschreden
1 dag | 125 μg/m3 | mag niet vaker dan 3 keer per kalenderjaar worden overschreden
benzeen
kalenderjaar | 5 μg/m3
koolmonoxide (CO)
hoogste 8uurgemiddelde van een dag (1) | 10 mg/m3
lood (Pb)
kalenderjaar | 0,5 μg/m3
(1) De hoogste 8-uurgemiddelde concentratie per dag wordt bepaald door analyse van de voortschrijdende gemiddelden over perioden van 8 uur, die ieder uur worden berekend op basis van de uurwaarden. Elk gemiddelde over 8 uur dat zo wordt berekend, telt voor de dag waarop de periode van 8 uur eindigt. Dat wil zeggen dat de eerste berekeningsperiode voor een bepaalde dag loopt van 17 uur op de dag daarvoor tot 1 uur op die dag. De laatste berekeningsperiode loopt van 16 uur tot 24 uur op die dag.
Tabel 3. Streefwaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 11 december 2026 moeten zijn bereikt
arseen (As)
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-cbe3e41d64ed0c33404d98da (context by lk-40607c35-6cd6-4774-9450-860dff434c8e)

```text
kalenderjaar | 6,0 ng/m³
cadmium (Cd)
kalenderjaar | 5,0 ng/m³
nikkel (Ni)
kalenderjaar | 20 ng/m³
benzo(a)pyreen
kalenderjaar | 1,0 ng/m³
Afdeling 2. Streefwaarden en langetermijndoelstellingen voor ozon
A. Definities en criteria
De geaccumuleerde blootstelling aan ozon boven een drempel van 40 deeltjes per miljard (AOT40), uitgedrukt in (μg/m3) × uur, staat voor het gesommeerde verschil tussen de uurconcentraties boven 80 μg/m³ (= 40 deeltjes per miljard) en 80 μg/m³ over een bepaalde periode, waarbij uitsluitend de uurwaarden worden gebruikt die elke dag tussen 8 uur en 20 uur Midden-Europese tijd worden gemeten.
B. Streefwaarden voor ozon
doelstelling | middelingstijd | streefwaarde
bescherming van de gezondheid van de mens | hoogste 8uurgemiddelde van een dag(1) | mag, gemiddeld over drie jaar, niet vaker dan 18 dagen per 120 μg/m3 kalenderjaar worden overschreden(2) (3)
bescherming van de vegetatie | mei tot en met juli | AOT40 (berekend op 18 000 μg/m3 × u gemiddeld over basis van 5 jaar(2) uurwaarden)
(1) De hoogste 8-uurgemiddelde concentratie per dag wordt bepaald door analyse van de voortschrijdende gemiddelden over perioden van 8 uur, die ieder uur worden berekend op basis van de uurwaarden. Elk gemiddelde over 8 uur dat zo wordt berekend, telt voor de dag waarop de periode van 8 uur eindigt. Dat wil zeggen dat de eerste berekeningsperiode voor een bepaalde dag loopt van 17 uur op de dag daarvoor tot 1 uur op die dag. De laatste berekeningsperiode loopt van 16 uur tot 24 uur op die dag. (2) Als de 3- of 5-jaargemiddelden niet op basis van een volledige en ononderbroken reeks jaargegevens kunnen worden vastgesteld, is het vereiste minimumaantal jaargegevens voor de controle op de naleving van de streefwaarden voor ozon als volgt: - voor de streefwaarde voor de bescherming van de gezondheid van de mens: geldige gegevens over één jaar; - voor de streefwaarde voor bescherming van de vegetatie: geldige gegevens over drie jaar. (3) Tot en met 1 januari 2030 mag 120 μg/m3, gemiddeld over drie jaar, niet vaker dan 25 dagen per kalenderjaar worden overschreden.
C. Langetermijndoelstellingen voor ozon (O3) die uiterlijk op 1 januari 2050 moeten zijn bereikt
doelstelling | middelingstijd | langetermijndoelstelling
bescherming van de gezondheid van de mens | hoogste 8-uurgemiddelde van een dag gedurende een kalenderjaar | 100 μg/m3, mag niet vaker dan op 3 dagen per kalenderjaar worden overschreden (99e percentiel)
bescherming van de vegetatie | mei tot en met juli | AOT40 (berekend op basis van uurwaarden)
Afdeling 3. Kritieke niveaus voor de bescherming van de vegetatie en de natuurlijke ecosystemen
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c90ed5593e03d4c2b486bac3 (context by lk-40607c35-6cd6-4774-9450-860dff434c8e)

```text
Artikel 10
10. Artikel 10, lid 1, tweede alinea, van richtlijn (EU) 2024/2881 schrijft voor dat lidstaten waarvan het grondgebied groter is dan 10.000 km² maar niet groter dan 100.000 km², ten minste één monitoringsupersite op een ruraleachtergrondlocatie instellen. Deze verplichting wordt niet hernomen in het ontworpen besluit.
In omzetting van artikel 10, lid 4, van richtlijn (EU) 2024/2881, bepaalt het ontworpen artikel 2.5.2.2.4, § 1, tweede lid, van titel II van het VLAREM:
“De Vlaamse Milieumaatschappij mag met de andere gewesten en/of met een of meer aangrenzende lidstaten van de Europese Unie samenwerken om een of meer bijkomende, gezamenlijke monitoringsupersites op stedelijkeachtergrondlocaties of rurale achtergrondlocaties in te stellen.”
Teneinde in een correcte omzetting van richtlijn (EU) 2024/2881 te voorzien, dient er daarbij over te worden gewaakt dat op het grondgebied van het Koninkrijk België minstens één monitoringsupersite op een ruraleachtergrondlocatie wordt ingesteld, al dan niet in samenwerking met andere bevoegde overheden.
Artikelen 43 tot 46
11. De artikelen 43 tot 46 dienen te worden vernummerd tot de artikelen 40 tot 43.
Bijlage 6
12. Verscheidene bepalingen van richtlijn (EU) 2024/2881 bevatten machtigingen aan de Europese Commissie. Dergelijke bepalingen behoeven, omwille van hun aard zelf, geen omzetting in de interne rechtsorde. Bovendien kan het omzetten van dergelijke bepalingen ten onrechte de indruk wekken dat de bevoegdheden van de Commissie worden ingeperkt door de ontworpen bepalingen, wat de rechtszekerheid niet ten goede komt.
In dit verband dient te worden gewezen op de hiernavolgende passage onder punt B van de ontworpen bijlage 2.5.3.6 bij titel II van het VLAREM (bijlage 6 bij het ontwerp):
“De Europese Commissie kan vereisen dat er een verslag wordt opgesteld en wordt ingediend dat de gelijkwaardigheid van de methode, overeenkomstig het eerste lid van dit punt aantoont.
Bij de beoordeling van de aanvaardbaarheid van het in het tweede lid van dit punt bedoelde verslag, verwijst de Europese Commissie naar haar richtsnoeren inzake het aantonen van gelijkwaardigheid. Als de Vlaamse Milieumaatschappij tussentijdse factoren heeft gebruikt om bij benadering tot gelijkwaardigheid te komen, wordt het feit dat er bij benadering sprake is van gelijkwaardigheid bevestigd of gewijzigd aan de hand van die richtsnoeren.”
Het verdient aanbeveling deze passage om te werken, zodat ze wordt benaderd vanuit het perspectief van de Vlaamse Milieumaatschappij.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-045547985e3d7e305a6b281d (cited by lk-40607c35-6cd6-4774-9450-860dff434c8e)

```text
ART 42. (vanaf 2026-12-11)
Dit besluit treedt in werking op 11 december 2026.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7639db3215d3d9d6563feb16 (context by lk-40607c35-6cd6-4774-9450-860dff434c8e)

```text
ART 43. (vanaf 2026-12-11)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### arei-amendment-royal-decree-2026-07-20 p-7424b8cb0225f1f5d562c4dd (context by lk-6733a4fd-805b-458e-82de-a9de4349f4d0)

```text
Art. 27. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.9., van hetzelfde besluit, worden in de Nederlandse tekst de woorden "Houten palen moeten voldoen aan" vervangen door de woorden "Houten palen voldoen aan" en worden de woorden "moeten houten palen berekend worden" vervangen door de woorden "worden houten palen berekend".
```

### arei-amendment-royal-decree-2026-07-20 p-b6db403200fb7de955e2c989 (cited by lk-6733a4fd-805b-458e-82de-a9de4349f4d0)

```text
Art. 28. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.10., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° in de Nederlandse tekst, eerste alinea, worden de woorden "moet berekend worden" vervangen door de woorden "wordt berekend";
2° de vierde alinea wordt vervangen als volgt:
"In de veronderstelling van het grootste kipmoment is hij ten minste gelijk aan 1,25 wanneer de windbelasting berekend is voor zijn normale maximumkracht of zijn herleide kracht.".
```

### arei-amendment-royal-decree-2026-07-20 p-7da455f2ad6172d83b58a7a5 (context by lk-6733a4fd-805b-458e-82de-a9de4349f4d0)

```text
Art. 29. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., van hetzelfde besluit, wordt het punt d.11. opgeheven.
```

### arei-amendment-royal-decree-2026-07-20 p-c6150b9715ee7f61d4ea7bac (context by lk-6733a4fd-805b-458e-82de-a9de4349f4d0)

```text
Art. 16. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., van hetzelfde besluit, wordt het punt c.3. aangevuld met een derde streepje, luidende:
"- bij gebruik van tijdelijke hoogspanningsluchtlijnen.".
```

### arei-amendment-royal-decree-2026-07-20 p-023941382c71827971e97f83 (cited by lk-6733a4fd-805b-458e-82de-a9de4349f4d0)

```text
Art. 17. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., van hetzelfde besluit, worden vóór het punt d.1. drie alinea's ingevoegd, luidende:
"De voorschriften hieronder vermeldt in de punten d.1. tot en met d.10. zijn van toepassing op steunen van luchtlijnen op laagspanning en van hoogspanningsluchtlijnen van de 1e categorie.
De nieuwe steunen en aanpassingen van bestaande steunen van hoogspanningsluchtlijnen van de 2e categorie worden uitgevoerd volgens de regels van goed vakmanschap wat betreft hun mechanische stabiliteit.
In afwijking van het voorgaande alinea is het toegestaan om voor de bestaande steunen van hoogspanningsluchtlijnen van de 2e categorie te voldoen aan de regels van goed vakmanschap van toepassing op het ogenblik van hun installatie wat betreft hun mechanische stabiliteit.".
```

### arei-amendment-royal-decree-2026-07-20 p-43a419b99cb925f7dee013ed (context by lk-6733a4fd-805b-458e-82de-a9de4349f4d0)

```text
Art. 18. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.1., eerste alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten berekend worden" vervangen door de woorden "worden berekend".
```

### flemish-energy-decree-2009 p-72b2eb98162eedd6fa3af3ca (context by lk-e4215f9a-a030-433d-8be8-2c9c4aa3c66a)

```text
De uitoefening door de warmte- of koudenetbeheerder van het recht, vermeld in artikel 4/1.1.7, kan de eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed niet hinderen in zijn recht van omheinen, afbreken, verbouwen, herstellen of bouwen.
Als de eigenaar, pachter, domeinbeheerder of houder van een zakelijk recht een dergelijk recht als vermeld in het eerste lid, wil uitoefenen, moet de warmte- of koudenetbeheerder de ondergrondse leidingen en de bovengrondse leidingen die geplaatst zijn op de onbebouwde grond, wegnemen, verplaatsen of aanpassen als ze de uitvoering van de rechten, vermeld in het eerste lid, hinderen. De eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed bezorgt de betrokken warmte- of koudenetbeheerder dat verzoek minstens zes maanden voor de geplande start van de werken.
De kosten voor het wegnemen, verplaatsen of aanpassen zijn ten laste van de warmte- of koudenetbeheerder in kwestie.
De betrokken warmte- of koudenetbeheerder kan die kosten terugvorderen van respectievelijk de eigenaar, pachter, domeinbeheerder of van de houder van een zakelijk recht als die nog niet gestart is met de werken binnen een termijn van drie jaar na het verzoek tot wegneming, verplaatsing of aanpassing.
```

### flemish-energy-decree-2009 p-3bd50d4cd71b20e17f90d157 (cited by lk-e4215f9a-a030-433d-8be8-2c9c4aa3c66a)

```text
§ 1. Warmte- of koudenetbeheerders die daartoe gemachtigd zijn door de Vlaamse Regering, kunnen overeenkomstig de reglementering over de onteigening ten algemenen nutte in eigen naam en voor eigen rekening onroerende goederen onteigenen die voor de rechtstreekse verwezenlijking van hun doel nodig zijn, met uitzondering van het gewestelijk openbaar domein.
De onteigeningen, vermeld in het eerste lid, zullen worden gevorderd met toepassing van de gemeenrechtelijke onteigeningsprocedure of van de rechtspleging in urgente omstandigheden.
```

### flemish-energy-decree-2009 p-f9defd775221b5d354d2f9b2 (context by lk-e4215f9a-a030-433d-8be8-2c9c4aa3c66a)

```text
§ 2. In afwijking van paragraaf 1 kan de Vlaamse Regering aan de warmte- of koudenetbeheerder op het gewestelijk openbaar domein domeintoelatingen, vergunningen voor privatief gebruik of domeinconcessies verlenen via het gelasten van de door haar of bij decreet aangestelde domeinbeheerder.
```

