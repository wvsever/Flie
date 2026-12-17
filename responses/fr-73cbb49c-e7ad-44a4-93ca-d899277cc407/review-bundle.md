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
  "detail": "run by the remote factory executor at 29ef19a219b36e7d0295da97733a12b374e077b9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at 29ef19a219b36e7d0295da97733a12b374e077b9"
 }
]
```

## lk-0ef33276-41d0-40ab-91b7-fd31debe5504

- inputSha256: `a19aec49ea2b8c36c92d66ecb504286e656fbce07e1b42b0ab4af0ed27f4ba31`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-1e784e4c92e42ce37f2befa9 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8e4e9c2364a21f1ef45e9a50 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-851fce94a7bf3246faa99108 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0ef33276-41d0-40ab-91b7-fd31debe5504","kind":"amendment","title":"Environmental enforcement decree of 23 May 2025 (Omgevingshandhavingsbesluit, annex 3, art. 1, 1°, as amended by art. 41 of the decree of 1 October 2026, from 11 December 2026): 'titel IX' of the decree of 5 April 1995 on general provisions of environmental policy (DABM) is inserted next to title III, so that the new air-quality title of the DABM is added to the regulation that provision lists","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8e4e9c2364a21f1ef45e9a50","versionStart":"2026-12-11","quote":"ART 41. (vanaf 2026-12-11)"},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8e4e9c2364a21f1ef45e9a50","versionStart":"2026-12-11","quote":"In artikel 1, 1° van Bijlage 3 bij het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving wordt tussen de zinsnede “titel III” en de zinsnede “van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid” de zinsnede “titel IX” ingevoegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"The Flemish Government, amending annex 3 to its decree of 23 May 2025 on environmental enforcement.","evidenceIds":["e2"]},"action":{"text":"Inserts 'titel IX' between 'titel III' and 'van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid' in art. 1, 1° of annex 3.","evidenceIds":["e2"]},"timing":[{"text":"The insertion applies from 11 December 2026 (arts. 41 and 42).","evidenceIds":["e1","e3"]}],"limitations":["The Omgevingshandhavingsbesluit of 23 May 2025 is not archived in the repository: what annex 3 regulates (for example which regulations, supervisors or sanctions it covers) and the full wording of its art. 1, 1° were not read, so the practical effect on a construction or field-service company (for example which breaches of air-quality rules can be enforced or fined, and by whom) is not established. The report to the Government (explanatory text, passage p-c3af29cf6dc2c24a108e7783, not law) says annex 3 entered into force on 1 April 2026.","Title IX of the DABM (inserted, according to the legal-basis section, by a decree of 13 May 2026) was not archived or read.","Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","The Omgevingshandhavingsbesluit is now archived (flemish-environmental-enforcement-government-decree-2025-05-23; proposition lk-a2bb7b4e): annex 3, art. 1 lists the rules for which municipal restoration authorities (municipal and intermunicipal staff, the mayor) are competent for class 2 and 3 installations, non-classified installations and offences in the open field; the Codex version from 11 December 2026 reads '1° titel III titel IX van het decreet van 5 april 1995', so title IX is added to that list.","Update, 9 December 2026: the DABM, including title IX, is now archived (`flemish-dabm-decree-1995`); the limitation above saying title IX was not archived or read is out of date. See lk-e9081024-305b-422d-8f49-63dfcd29dfc4 and the report flemish-dabm-decree-1995.md."]}
```

## lk-40607c35-6cd6-4774-9450-860dff434c8e

- inputSha256: `de231ec776f3e74df4a283fd1711929a830ab9ec675a8d39a8f7b6d5d50337b0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-567b2133b12a2204ce04e989 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b6421ecf9b4749c9fd9549ba (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-320cfcfa2d92a60e752a3688 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-1e784e4c92e42ce37f2befa9 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8e4e9c2364a21f1ef45e9a50 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-851fce94a7bf3246faa99108 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-34ff4f1999c948f908f13343 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-cbe3e41d64ed0c33404d98da (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-40607c35-6cd6-4774-9450-860dff434c8e","kind":"threshold","title":"Ambient air limit values for particulate matter (VLAREM II annex 2.5.3.1, as replaced by art. 28 and annex 1 of the decree of 1 October 2026, from 11 December 2026): to be attained by 11 December 2026, PM10 50 µg/m3 daily (at most 35 exceedances a calendar year) and 40 µg/m3 annual, PM2.5 25 µg/m3 annual; to be attained by 1 January 2030, PM10 45 µg/m3 daily (at most 18 exceedances) and 20 µg/m3 annual, PM2.5 25 µg/m3 daily (at most 18 exceedances) and 10 µg/m3 annual; these are ambient standards for zones, not emission or site limits","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-b6421ecf9b4749c9fd9549ba","versionStart":"2026-12-11","quote":"Bijlage 2.5.3.1 van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 december 2016, wordt vervangen door de bijlage die als bijlage 1 bij dit besluit is gevoegd."},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8e4e9c2364a21f1ef45e9a50","versionStart":"2026-12-11","quote":"Tabel 1. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 1 januari 2030 moeten zijn bereikt"},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8e4e9c2364a21f1ef45e9a50","versionStart":"2026-12-11","quote":"PM2,5\n1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 25 μg/m3 overschreden\nkalenderjaar | 10 µg/m³\nPM10\n1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 45 μg/m3 overschreden\nkalenderjaar | 20 μg/m3"},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-851fce94a7bf3246faa99108","versionStart":"2026-12-11","quote":"Tabel 2. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 11 december 2026 moeten zijn bereikt"},{"id":"e5","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-34ff4f1999c948f908f13343","versionStart":"2026-12-11","quote":"PM2,5\nkalenderjaar | 25 µg/m³\nPM10\n1 dag | 50 μg/m3 | mag niet vaker dan 35 keer per kalenderjaar worden overschreden\nkalenderjaar | 40 μg/m3"},{"id":"e6","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-b6421ecf9b4749c9fd9549ba","versionStart":"2026-12-11","quote":"ART 28. (vanaf 2026-12-11)"},{"id":"e7","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"Environmental quality standard for ambient air in the Flemish Region; addressed to the environment and the authorities that assess and manage air quality, not directly to a company.","evidenceIds":["e1"]},"action":{"text":"Sets limit values for the protection of human health for PM10 and PM2.5, in two tables with attainment dates of 11 December 2026 and 1 January 2030.","evidenceIds":["e1","e2","e4"]},"timing":[{"text":"Annex 2.5.3.1 is replaced from 11 December 2026 (arts. 28 and 42).","evidenceIds":["e6","e7"]},{"text":"Table 2 values are to be attained by 11 December 2026; table 1 values by 1 January 2030.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"By 1 January 2030: PM2.5 25 µg/m3 as a daily value not to be exceeded more than 18 times a calendar year and 10 µg/m3 as calendar-year value; PM10 45 µg/m3 daily (at most 18 exceedances) and 20 µg/m3 calendar-year.","evidenceIds":["e2","e3"]},{"text":"By 11 December 2026: PM2.5 25 µg/m3 calendar-year; PM10 50 µg/m3 daily (at most 35 exceedances a calendar year) and 40 µg/m3 calendar-year.","evidenceIds":["e4","e5"]}],"limitations":["These are ambient-air limit values assessed by the Flemish Environment Agency (VMM) at sampling points representative of zones; they are not emission limits for a construction site, yard or crusher and not workplace exposure limits (see the definition of air in lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e). Flie must not compare a site's own dust measurement with them or claim compliance.","The extracted table is flattened (the 2030 daily rows read 'mag niet vaker dan 18 keer per kalenderjaar worden 25 μg/m3 overschreden'); the reading above follows the obvious order of the table. Read the official annex before using any value. Other pollutants in the tables (NO2, SO2, benzene, CO, lead, arsenic, cadmium, nickel, benzo(a)pyrene) and the ozone, critical-level and average-exposure sections were read but not proposed.","The dust-deposition standards of annex 2.5.2 (lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c) and the asbestos standard of annex 2.5.1 (lk-b6d9ee0b-f63f-439e-898a-57c7c49076de) are not replaced by this decree.","Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-87b6d2f8-922e-425d-a848-492856161abf

- inputSha256: `f91c8d8149627df12696e822d65b173baeda32a0bf51e6cd9a4f079995b181cb`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-91db95012c8ec3f0330593ff (cited), flemish-vlarel-2010/p-b6f058103c3f2bbe9f2f64e5 (cited), flemish-vlarel-2010/p-b14491bafda3391d2d3bff9a (cited), flemish-vlarel-2010/p-8df62ed7174100cace2313f2 (cited), flemish-vlarel-2010/p-117649a370696673d14a956e (context), flemish-vlarel-2010/p-b3fa8c505d49f9c73182ea88 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-87b6d2f8-922e-425d-a848-492856161abf","kind":"obligation","title":"VLAREL art. 53/3, § 1, 1°-5° and 11°-13°, and § 2 (usage requirements of a recognised soil remediation expert, wording from 23 January 2025): the expert ensures that all samples taken under the Soil Decree are analysed under the CMA and WAC by a soil-remediation laboratory, carries out or supervises the fieldwork under the CMA and WAC, tells OVAM's soil management division immediately on simple request where Soil Decree fieldwork is planned in a given period, performs its tasks under the standard procedures or codes of good practice, keeps a complaints register open to the supervising authority, makes sure field staff are trained for sampling and field measurements and have suitable equipment for sampling soil and groundwater, and meets the Soil Decree audit duties; a type 2 expert also has a mathematical groundwater model accepted by OVAM","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-b6f058103c3f2bbe9f2f64e5","versionStart":"2025-01-23","quote":"1° ziet erop toe dat alle monsters die genomen zijn in het kader van het Bodemdecreet, geanalyseerd worden overeenkomstig het CMA en het WAC, door een laboratorium als vermeld in artikel 6, 5°, f);"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-b6f058103c3f2bbe9f2f64e5","versionStart":"2025-01-23","quote":"2° voert het veldwerk uit of ziet erop toe dat het veldwerk wordt uitgevoerd overeenkomstig het CMA en het WAC;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-b6f058103c3f2bbe9f2f64e5","versionStart":"2025-01-23","quote":"3° deelt op eenvoudig verzoek onmiddellijk aan de afdeling, bevoegd voor bodembeheer, mee waar veldwerk in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan wordt gepland in de periode die is aangegeven in het verzoek van de afdeling, bevoegd voor bodembeheer;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-b6f058103c3f2bbe9f2f64e5","versionStart":"2025-01-23","quote":"4° voert de taken, vermeld in artikel 6, 6°, uit in overeenstemming met de standaardprocedures of de codes van goede praktijk, vermeld in het Bodemdecreet en de uitvoeringsbesluiten ervan;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-b6f058103c3f2bbe9f2f64e5","versionStart":"2025-01-23","quote":"5° houdt een klachtenregister bij dat ter inzage ligt voor de toezichthoudende overheid;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-b14491bafda3391d2d3bff9a","versionStart":"2025-01-23","quote":"11° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, over het meest geschikte materiaal beschikt dat in goede staat is, voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de bemonstering van het vaste deel van de aarde en van het grondwater;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-b14491bafda3391d2d3bff9a","versionStart":"2025-01-23","quote":"12° zorgt ervoor dat het personeel dat het veldwerk in het kader van de erkenning uitvoert, opgeleid is om monsters te nemen en veldmetingen uit te voeren;"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-b14491bafda3391d2d3bff9a","versionStart":"2025-01-23","quote":"13° voert de auditverplichtingen, opgelegd bij of krachtens artikel 8bis van het Bodemdecreet, uit."},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-8df62ed7174100cace2313f2","versionStart":"2025-01-23","quote":"De erkende bodemsaneringsdeskundige van type 2 beschikt bovendien over een mathematisch grondwatermodel dat aanvaard wordt door de afdeling, bevoegd voor bodembeheer."},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-91db95012c8ec3f0330593ff","versionStart":"2025-01-23","quote":"ART. 53/3. (vanaf 2025-01-23)"}],"actor":{"text":"A recognised soil remediation expert (VLAREL art. 6, 6°).","evidenceIds":["e1"]},"action":{"text":"Ensures Soil Decree samples are analysed under the CMA and WAC by a soil-remediation laboratory, carries out or supervises fieldwork under the CMA and WAC, works under the standard procedures or codes of good practice, keeps a complaints register, equips and trains its field staff, and meets the Soil Decree audit duties.","evidenceIds":["e1","e2","e4","e5","e6","e7","e8"]},"conditions":[{"text":"A type 2 expert must also have a mathematical groundwater model accepted by OVAM's soil management division.","evidenceIds":["e9"]}],"timing":[{"text":"On simple request of OVAM's soil management division, the expert immediately reports where Soil Decree fieldwork is planned in the period named in the request.","evidenceIds":["e3"]},{"text":"Wording in force from 23 January 2025.","evidenceIds":["e10"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","Points 6° (risk-analysis model for type 2), 8° (quality manual and quality officer tasks), 9° (continuing training of at least 7.5 hours per signing person, with minimum totals) and 10° (signing persons, see lk-1d08c8ca-793d-4a58-ade5-2218425828df) were read; 6°, 8° and 9° are not restated because they concern the expert's internal organisation.","Fieldwork announcements are the expert's duty; a construction company hosting fieldwork on its site has no duty under this article. Laboratory packages for soil are in lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Research proposition rejected by Fable; not legal advice and not an executable rule. It does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-a0a759a6-0755-47bd-8239-9e98f5d5527b

- inputSha256: `954f761534fbc076d27b62508adb0a9e6c1eaaeccf368a255e3650338489b721`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-1af57f3051fc717d3181d90c (context), flemish-vlarel-2010/p-82bf3045af04f4191d993bec (cited), flemish-vlarel-2010/p-62e70ce8eec9ecdae4d5dcd8 (context), flemish-vlarel-2010/p-c2027af0c9b7a886dbcdf122 (cited), flemish-vlarel-2010/p-98d55ec38f3f2e31a3b01215 (context), flemish-vlarel-2010/p-f92605f6a45319d2a2a29260 (context), flemish-vlarel-2010/p-a2159a9688e74fe7b131d156 (cited), flemish-vlarel-2010/p-b836f64f4ab9dda3c95104f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a0a759a6-0755-47bd-8239-9e98f5d5527b","kind":"obligation","title":"VLAREL art. 50, § 2, art. 53 and art. 25, last subparagraph (content of a recognised laboratory's report and outsourcing, wording from 5 September 2016 and 10 July 2021): for every sampling, measurement, test and analysis the laboratory writes a report with at least the name and capacity of the person who took the samples, the full sample identification, the sampling date, the result, the method, the measurement and analysis conditions and any deviation from the method with its reason; a recognised laboratory does its assignments itself except in listed cases — temporary and unforeseen circumstances (to a laboratory recognised for the package), at most 10% of the parameters of a package of ten or more parameters for waste-material and soil-remediation laboratories, sampling by a non-recognised third party for water, soil-protection, manure and waste-material laboratories, and data processing with prior approval — and outsourcing is stated on the reports","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-82bf3045af04f4191d993bec","versionStart":"2016-09-05","quote":"Het erkende laboratorium stelt over de uitgevoerde monsternemingen, metingen, beproevingen en analyses telkens een verslag op dat op zijn minst de volgende gegevens bevat :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-82bf3045af04f4191d993bec","versionStart":"2016-09-05","quote":"1° de naam en hoedanigheid van de persoon die de monsters genomen heeft, de volledige identificatie van de monsters en de datum van de monsterneming;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-82bf3045af04f4191d993bec","versionStart":"2016-09-05","quote":"2° het resultaat van de uitgevoerde monsternemingen, metingen, beproevingen en analyses, met vermelding van de gebruikte methode, de meet- en analyseomstandigheden en, in voorkomend geval, de afwijkingen van de monsternemingsmethode, de meet- en analysemethode en de reden daarvoor."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-c2027af0c9b7a886dbcdf122","versionStart":"2016-09-05","quote":"Het erkende laboratorium voert de opdrachten met betrekking tot de erkenning zelf uit, tenzij in een van de volgende gevallen :"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-c2027af0c9b7a886dbcdf122","versionStart":"2016-09-05","quote":"1° bij tijdelijke en onvoorziene omstandigheden, waarbij de opdracht uitbesteed wordt aan een laboratorium dat erkend is voor het pakket inzake de uitvoering van de opdracht;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-c2027af0c9b7a886dbcdf122","versionStart":"2016-09-05","quote":"3° bij monsterneming inzake een erkend laboratorium als vermeld in artikel 6, 5°, a), c), d) en e) waarbij de opdracht uitbesteed wordt aan een derde die niet erkend is voor de betreffende monsterneming;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-c2027af0c9b7a886dbcdf122","versionStart":"2016-09-05","quote":"4° bij dataverwerking waarbij de opdracht uitbesteed wordt aan een derde die niet erkend is voor de betreffende meting, beproeving of analyse en mits voorafgaande goedkeuring door de bevoegde afdeling."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-c2027af0c9b7a886dbcdf122","versionStart":"2016-09-05","quote":"De uitbesteding moet vermeld worden op de verslagen en andere documenten die afgeleverd worden door het erkende laboratorium dat de opdracht uitbesteed heeft."},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-c2027af0c9b7a886dbcdf122","versionStart":"2016-09-05","quote":"Voor de gevallen, vermeld in punt 3° en 4°, is het erkende laboratorium verantwoordelijk voor de correcte uitvoering van de gehele opdracht."},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-a2159a9688e74fe7b131d156","versionStart":"2021-07-10","quote":"Een laboratorium als vermeld in artikel 6, 5°, e) en f), kan maximaal 10 % van de parameters van een pakket uitbesteden aan andere laboratoria, op voorwaarde dat het pakket tien of meer parameters bevat."}],"actor":{"text":"A laboratory recognised under VLAREL art. 6, 5°.","evidenceIds":["e1","e4"]},"action":{"text":"Writes a report for every sampling, measurement, test and analysis with at least the sampler's name and capacity, full sample identification, sampling date, results, method, measurement and analysis conditions and any deviations with reasons, and carries out its recognised assignments itself.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Any outsourcing is stated on the reports of the outsourcing laboratory; for outsourced sampling (3°) and data processing (4°) the recognised laboratory stays responsible for the whole assignment.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Outsourcing allowed in temporary and unforeseen circumstances to a laboratory recognised for the package; sampling by a non-recognised third party for laboratories under art. 6, 5°, a), c), d) and e); data processing by a non-recognised third party with prior approval of the competent division.","evidenceIds":["e5","e6","e7"]},{"text":"A waste-material or soil-remediation laboratory (art. 6, 5°, e) and f)) may outsource at most 10% of the parameters of a package with ten or more parameters to laboratories recognised for those parameters.","evidenceIds":["e10"]}],"quantities":[{"text":"At most 10% of the parameters, only for packages of ten or more parameters.","evidenceIds":["e10"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","The exception for sampling by a non-recognised third party (art. 53, 3°) does not list the air laboratory (b)) or the soil-remediation laboratory (f)); for soil under the Soil Decree, field work is the soil remediation expert's duty (lk-87b6d2f8-922e-425d-a848-492856161abf). Whether a construction company's own staff may take a sample that a recognised water laboratory then analyses for a VLAREM II duty (for example dewatering water) depends on VLAREM II, the WAC and the permit and was not resolved here.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e

- inputSha256: `bbca5dcb00d2f3d2dc7b95db8df696a3f6712214993f72150b094adf9b5e173d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-d94155f88de956bb924113cc (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7ee85cd1a6cdf5056db532c5 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-abe61b33f1ef1f0216e24513 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e","kind":"definition","title":"Definition of air for the air-quality standards and policy tasks of VLAREM II part 2 (art. 1.1.2, definition 21°, as replaced by art. 1 of the decree of 1 October 2026, from 11 December 2026): 'lucht' is outdoor air in the troposphere, excluding places defined in 'artikel III.1-1.2, eerste lid' of the Codex on well-being at work where health and safety provisions at the workplace apply and to which members of the public normally have no access","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-d94155f88de956bb924113cc","versionStart":"2026-12-11","quote":"worden de definities “LUCHTVERONTREINIGING: MILIEUKWALITEITSNORMEN EN BELEIDSTAKEN (DEEL 2)” vervangen door wat volgt:"},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-7ee85cd1a6cdf5056db532c5","versionStart":"2026-12-11","quote":"21° lucht: de buitenlucht in de troposfeer, met uitsluiting van plaatsen als gedefinieerd in artikel III.1-1.2, eerste lid van de Codex over het welzijn op het werk van 28 april 2017, waarop bepalingen over gezondheid en veiligheid op de arbeidsplaats van toepassing zijn en waartoe leden van het publiek gewoonlijk geen toegang hebben;"},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-d94155f88de956bb924113cc","versionStart":"2026-12-11","quote":"ART 1. (vanaf 2026-12-11)"},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"Definition in VLAREM II art. 1.1.2 for part 2 (environmental quality standards and policy tasks for air); it addresses no one directly and governs where the air-quality standards are assessed.","evidenceIds":["e1","e2"]},"action":{"text":"Defines 'lucht' (air) as outdoor air in the troposphere.","evidenceIds":["e2"]},"exceptions":[{"text":"Excluded are places defined in 'artikel III.1-1.2, eerste lid' of the Codex on well-being at work of 28 April 2017 where workplace health and safety provisions apply and to which members of the public normally have no access.","evidenceIds":["e2"]}],"timing":[{"text":"The new definitions block replaces the previous one from 11 December 2026 (arts. 1 and 42).","evidenceIds":["e3","e4"]}],"limitations":["The cited provision 'artikel III.1-1.2, eerste lid' does not appear in the archived Codex on well-being at work (`wellbeing-at-work-code-2017`); the workplace definition is in art. III.1-1, first paragraph, whose second paragraph excludes, among others, temporary or mobile construction sites from title III.1. Whether the exclusion in definition 21° covers a construction site, a yard or a depot therefore cannot be settled from the text; a human must check the reference and the authentic Gazette text.","The previous definition (VLAREM II art. 1.1.2, archived `flemish-vlarem-ii-1995`, definition 22°) already excluded workplaces in buildings of the undertaking or establishment and other places on its premises to which workers have access and the public normally has none; the change is mainly a new formulation by reference to the Codex.","The exclusion means the ambient-air standards of annex 2.5.3.1 are not assessed at such workplaces; it says nothing about occupational exposure limits for dust, asbestos or exhaust fumes, which follow the Codex on well-being at work. Flie must not present ambient-air values as workplace or worker-exposure limits.","Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-afd86643-f89b-4a36-8f54-a34be4d1d122

- inputSha256: `4516877b7a60e4e9971c0b7aa8d9f1b1977091caf01ff21b25a0e940f7ebadae`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-de2d4314ea4e844ae97d4496 (context), flemish-vlarel-2010/p-a4039eafd2c4dd2bc7214ccc (cited), flemish-vlarel-2010/p-54324d370469900f94c2148d (cited), flemish-vlarel-2010/p-d5774f53bcbc3a18e4e9cdb9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-afd86643-f89b-4a36-8f54-a34be4d1d122","kind":"obligation","title":"VLAREL art. 37 (usage requirements for a recognised noise and vibration expert, wording from 1 October 2019): the expert has at least the equipment of annex 8, keeps a quality manual with the content of annex 7 and the logbooks and procedures of annex 7/1 for at least five years, follows at least eight hours of continuing training a year, calibrates its measuring equipment before and after every measurement, yearly against an externally calibrated reference and every two years externally, keeps measurement data of its investigations for at least five years, has no direct interest in a firm making or selling acoustic products, and may not use the recognition where it holds a management mandate or function at the client, the client holds one at the expert, they are related up to the third degree in the direct line or the fourth degree collaterally, there are financial ties between them, or the expert is controlled or managed by the client","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-a4039eafd2c4dd2bc7214ccc","versionStart":"2019-10-01","quote":"De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-a4039eafd2c4dd2bc7214ccc","versionStart":"2019-10-01","quote":"1° beschikt minstens over de apparatuur, vermeld in bijlage 8, die bij dit besluit is gevoegd;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-a4039eafd2c4dd2bc7214ccc","versionStart":"2019-10-01","quote":"3° houdt een kwaliteitshandboek bij dat minstens de inhoud, vermeld in bijlage 7, die bij dit besluit is gevoegd, bevat;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-a4039eafd2c4dd2bc7214ccc","versionStart":"2019-10-01","quote":"5° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake de discipline geluid en trillingen door jaarlijks een bijscholing van minstens acht uur te volgen;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-a4039eafd2c4dd2bc7214ccc","versionStart":"2019-10-01","quote":"7° heeft geen rechtstreeks belang in een bedrijf dat apparaten, toestellen of andere akoestische producten die met geluidsmeting of lawaaibestrijding te maken hebben, fabriceert of verhandelt."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-a4039eafd2c4dd2bc7214ccc","versionStart":"2019-10-01","quote":"8° houdt de logboeken en de procedures, vermeld in bijlage 7/1, die bij dit besluit is gevoegd, ten minste vijf jaar bij;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-a4039eafd2c4dd2bc7214ccc","versionStart":"2019-10-01","quote":"a) eerstelijnskalibratie : ijking van meetapparatuur voor en na elke meting;\nb) tweedelijnskalibratie : jaarlijkse reciproque ijking van meetapparatuur met behulp van een extern gekalibreerd referentiemeetapparaat;\nc) derdelijnskalibratie : tweejaarlijkse externe ijking van een referentiemeetapparaat;"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-a4039eafd2c4dd2bc7214ccc","versionStart":"2019-10-01","quote":"10° houdt de meetgegevens van onderzoeken in het kader van de erkenning ten minste vijf jaar bij."},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-a4039eafd2c4dd2bc7214ccc","versionStart":"2019-10-01","quote":"11° mag zijn erkenning niet gebruiken als :\na) hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;\nb) de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;\nc) hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;\nd) er financiële banden zijn tussen hem en de opdrachtgever;"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-54324d370469900f94c2148d","versionStart":"2019-10-01","quote":"e) hij rechtstreeks of onrechtstreeks, geheel of gedeeltelijk, gecontroleerd of beheerd wordt door de opdrachtgever."},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-a4039eafd2c4dd2bc7214ccc","versionStart":"2019-10-01","quote":"ART 37. (vanaf 2019-10-01)"}],"actor":{"text":"A recognised environmental expert in the discipline noise and vibration (VLAREL art. 6, 1°, c), 1) and 2)).","evidenceIds":["e1"]},"action":{"text":"Keeps the minimum equipment of annex 8 and a quality manual, follows yearly continuing training, calibrates measuring equipment on the prescribed schedule, keeps logbooks, procedures and measurement data, and has no direct interest in a firm making or selling acoustic products.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"The expert may not use the recognition for a client where: it holds management mandates or functions at the client; the client holds them at the expert; they are related by blood or marriage up to the third degree in the direct line or fourth degree collaterally; there are financial ties between them; or the expert is wholly or partly, directly or indirectly controlled or managed by the client.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Calibration before and after every measurement, yearly reciprocal calibration against an externally calibrated reference instrument, and external calibration of the reference instrument every two years.","evidenceIds":["e7"]},{"text":"Wording in force from 1 October 2019.","evidenceIds":["e11"]}],"quantities":[{"text":"At least eight hours of continuing training a year; logbooks, procedures and measurement data kept for at least five years.","evidenceIds":["e4","e6","e8"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","For a construction company that commissions an acoustic investigation or vibration measurement, the conflict list means the company's own staff, directors, relatives or financially linked firms should not act as the recognised expert for it. 'Financial ties' (financiële banden) is not defined in the passage; whether the fee for the assignment itself counts was not resolved. Flie may record who did the measurement but must leave the independence judgement to a human.","The same five-point conflict list appears for other recognised persons: gas and dangerous-substance container experts (art. 35, 4°), EIA experts (art. 38, 4°), safety-report experts (art. 39, 4°), EIA coordinators (art. 39/2, 3°), flood-certificate experts (art. 39/3, 7°) and recognised environmental coordinators (art. 41, § 3, see lk-d504a903-dbd9-4052-98d0-78575e0a1e94); they were read but not restated separately. Art. 37, 2°, 4°, 6° and 9° (software, literature, testing authorities' sound level meters with a twelve-month certificate) were read but only partly restated.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-fc4c7a16-e632-465a-811e-55c66c68f8df

- inputSha256: `0ccd53417cb77567a8e80f0d4d0f2efd5ae5f64fb3701655f1d0d1c1aeb18248`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-0955143360f760990bc1eb6a (cited), flemish-vlarel-2010/p-e9cb2c9e6e7c2f622b1e1738 (cited), flemish-vlarel-2010/p-b3fa8c505d49f9c73182ea88 (cited), flemish-vlarel-2010/p-91db95012c8ec3f0330593ff (context), flemish-vlarel-2010/p-47c859b0032be308bbe03f05 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fc4c7a16-e632-465a-811e-55c66c68f8df","kind":"obligation","title":"VLAREL art. 45 (methods of recognised laboratories, wording from 23 January 2025): a recognised laboratory applies the compendium of its discipline — WAC for water laboratories, LUC for air laboratories, and CMA together with WAC for waste-material and soil-remediation laboratories — approved by ministerial decree; where a compendium has no method it applies, in this binding order, methods in Flemish legislation, NBN standards, CEN standards, ISO standards, or methods found suitable by the reference laboratory and the competent division","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-e9cb2c9e6e7c2f622b1e1738","versionStart":"2025-01-23","quote":"Het erkende laboratorium past voor de monsternemingen, beproevingen, metingen en analyses waarvoor het erkend is, de volgende methoden toe :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-e9cb2c9e6e7c2f622b1e1738","versionStart":"2025-01-23","quote":"1° een erkend laboratorium als vermeld in artikel 6, 5°, a) : het compendium voor de monsterneming, meting en analyse van water, afgekort WAC;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-e9cb2c9e6e7c2f622b1e1738","versionStart":"2025-01-23","quote":"2° een erkend laboratorium als vermeld in artikel 6, 5°, b) : het compendium voor de monsterneming, meting en analyse van lucht, afgekort LUC;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-e9cb2c9e6e7c2f622b1e1738","versionStart":"2025-01-23","quote":"5° een erkend laboratorium als vermeld in artikel 6, 5°, e) en f) : het compendium voor de monsterneming en analyse in het kader van het Materialendecreet en het Bodemdecreet, afgekort CMA, en het WAC."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-e9cb2c9e6e7c2f622b1e1738","versionStart":"2025-01-23","quote":"Het compendium wordt op voorstel van de bevoegde afdeling goedgekeurd bij ministerieel besluit en de inhoudstafel wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-b3fa8c505d49f9c73182ea88","versionStart":"2025-01-23","quote":"en waarvoor in de compendia, vermeld onder paragraaf 1, geen methoden opgenomen zijn, de volgende methoden toe :"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-b3fa8c505d49f9c73182ea88","versionStart":"2025-01-23","quote":"De volgorde, vermeld in het eerste lid, is bepalend."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-0955143360f760990bc1eb6a","versionStart":"2025-01-23","quote":"ART. 45. (vanaf 2025-01-23)"}],"actor":{"text":"A laboratory recognised under VLAREL art. 6, 5°, a), b), e) or f).","evidenceIds":["e1"]},"action":{"text":"Applies the compendium of its discipline: WAC (water), LUC (air), CMA and WAC (waste and other materials, soil remediation).","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Compendia are approved by ministerial decree on the competent division's proposal and their table of contents is published by extract in the Belgian Official Gazette.","evidenceIds":["e5"]},{"text":"Where a compendium contains no method, the laboratory applies other methods in a binding order of priority (Flemish legislation, NBN, CEN, ISO, then methods found suitable by the reference laboratory and the competent division).","evidenceIds":["e6","e7"]}],"timing":[{"text":"Wording in force from 23 January 2025.","evidenceIds":["e8"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","The compendia (WAC, LUC, CMA) are not archived in this repository; which compendium method or standard applies to a given measurement (for example EN 17628 for IR-camera leak checks in lk-c50f66c2-0170-47fc-af45-e9555aa98701) follows from VLAREM II or the compendium itself.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Research proposition rejected by Fable against the saved texts, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-1e784e4c92e42ce37f2befa9 (context by lk-0ef33276-41d0-40ab-91b7-fd31debe5504, lk-40607c35-6cd6-4774-9450-860dff434c8e)

```text
ART 40. (vanaf 2026-12-11)
In artikel 6, punt 5°, b) van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, gewijzigd bij de besluiten van de Vlaamse Regering van 1 maart 2013, 18 maart 2016 en 3 mei 2019, wordt de zinsnede “de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door “titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8e4e9c2364a21f1ef45e9a50 (cited by lk-0ef33276-41d0-40ab-91b7-fd31debe5504, lk-40607c35-6cd6-4774-9450-860dff434c8e)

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

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-851fce94a7bf3246faa99108 (cited by lk-0ef33276-41d0-40ab-91b7-fd31debe5504, lk-40607c35-6cd6-4774-9450-860dff434c8e)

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

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c90ed5593e03d4c2b486bac3 (context by lk-0ef33276-41d0-40ab-91b7-fd31debe5504, lk-40607c35-6cd6-4774-9450-860dff434c8e, lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e)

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

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-045547985e3d7e305a6b281d (cited by lk-0ef33276-41d0-40ab-91b7-fd31debe5504, lk-40607c35-6cd6-4774-9450-860dff434c8e, lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e)

```text
ART 42. (vanaf 2026-12-11)
Dit besluit treedt in werking op 11 december 2026.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7639db3215d3d9d6563feb16 (context by lk-0ef33276-41d0-40ab-91b7-fd31debe5504, lk-40607c35-6cd6-4774-9450-860dff434c8e, lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e)

```text
ART 43. (vanaf 2026-12-11)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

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

### flemish-vlarel-2010 p-91db95012c8ec3f0330593ff (cited by lk-87b6d2f8-922e-425d-a848-492856161abf, lk-fc4c7a16-e632-465a-811e-55c66c68f8df)

```text
ART. 53/3. (vanaf 2025-01-23)
```

### flemish-vlarel-2010 p-b6f058103c3f2bbe9f2f64e5 (cited by lk-87b6d2f8-922e-425d-a848-492856161abf)

```text
§ 1. De erkende bodemsaneringsdeskundige, vermeld in artikel 6, 6° :
1° ziet erop toe dat alle monsters die genomen zijn in het kader van het Bodemdecreet, geanalyseerd worden overeenkomstig het CMA en het WAC, door een laboratorium als vermeld in artikel 6, 5°, f);
2° voert het veldwerk uit of ziet erop toe dat het veldwerk wordt uitgevoerd overeenkomstig het CMA en het WAC;
3° deelt op eenvoudig verzoek onmiddellijk aan de afdeling, bevoegd voor bodembeheer, mee waar veldwerk in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan wordt gepland in de periode die is aangegeven in het verzoek van de afdeling, bevoegd voor bodembeheer;
4° voert de taken, vermeld in artikel 6, 6°, uit in overeenstemming met de standaardprocedures of de codes van goede praktijk, vermeld in het Bodemdecreet en de uitvoeringsbesluiten ervan;
5° houdt een klachtenregister bij dat ter inzage ligt voor de toezichthoudende overheid;
6° beschikt zelf over een model voor risicoanalyse van bodemverontreiniging dat aanvaard wordt door de afdeling, bevoegd voor bodembeheer, als het om een bodemsaneringsdeskundige van type 2 gaat;
7° ...
8° beschikt over een kwaliteitshandboek, en past de inhoud ervan toe bij de uitvoering van taken in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan. Het kwaliteitshandboek wordt opgesteld conform een code van goede praktijk. Het kwaliteitshandboek bevat ook de omschrijving van de taken van de kwaliteitsverantwoordelijke, vermeld in artikel 25/1, 5°, en artikel 25/2, 12°.
De kwaliteitsverantwoordelijke heeft minstens de volgende taken bij de bodemsaneringsdeskundige:
a) optreden als algemeen aanspreekpunt over de kwaliteit van de uitvoering van de taken van de bodemsaneringsdeskundige in het kader van het Bodemdecreet en de uitvoeringsbesluiten;
b) uitvoeren van interne kwaliteitscontroles;
c) opvolgen van relevante wetgeving;
d) opvolgen van audits;
e) opvolgen en inventariseren van klachten;
9° schoolt zich of de personen die bij hem in dienst zijn, permanent bij wat betreft het milieucompartiment bodem, inclusief milieutechnologie en milieuwetgeving in verband met bodem, door cursussen, seminaries, studiedagen en dergelijke te volgen. De duur van de bijscholing van de bodemsaneringsdeskundige per kalenderjaar is als volgt :
a) in geval van een bodemsaneringsdeskundige van type 1 : de duur van de bijscholing bedraagt minstens 7,5 uur per persoon die voor de bodemsaneringsdeskundige beschikt over een handtekeningsbevoegdheid module 1 of 2. Als er meer dan twee personen beschikken over de voormelde handtekeningsbevoegdheid voor de bodemsaneringsdeskundige, is voldaan aan de bijscholingsvereiste als de totale duur van de bijscholing minstens 15 uur bedraagt;
b) in geval van een bodemsaneringsdeskundige van type 2 : de duur van de bijscholing bedraagt minstens 7,5 uur per persoon die voor de bodemsaneringsdeskundige beschikt over een handtekeningsbevoegdheid module 1 of 2, met een minimum van 20 uur als de totale duur van de bijscholing. Als er meer dan acht personen beschikken over de voormelde handtekeningsbevoegdheid voor de bodemsaneringsdeskundige, is voldaan aan de bijscholingsvereiste als de totale duur van de bijscholing minstens 60 uur bedraagt.
10° beschikt over :
a) als het gaat om een bodemsaneringsdeskundige van type 1 : minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
```

### flemish-vlarel-2010 p-b14491bafda3391d2d3bff9a (cited by lk-87b6d2f8-922e-425d-a848-492856161abf)

```text
b) als het gaat om een bodemsaneringsdeskundige van type 2 : minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid;
11° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, over het meest geschikte materiaal beschikt dat in goede staat is, voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de bemonstering van het vaste deel van de aarde en van het grondwater;
12° zorgt ervoor dat het personeel dat het veldwerk in het kader van de erkenning uitvoert, opgeleid is om monsters te nemen en veldmetingen uit te voeren;
13° voert de auditverplichtingen, opgelegd bij of krachtens artikel 8bis van het Bodemdecreet, uit.
```

### flemish-vlarel-2010 p-8df62ed7174100cace2313f2 (cited by lk-87b6d2f8-922e-425d-a848-492856161abf)

```text
§ 2. De erkende bodemsaneringsdeskundige van type 2 beschikt bovendien over een mathematisch grondwatermodel dat aanvaard wordt door de afdeling, bevoegd voor bodembeheer.
```

### flemish-vlarel-2010 p-117649a370696673d14a956e (context by lk-87b6d2f8-922e-425d-a848-492856161abf)

```text
ART. 53/5. (vanaf 2025-01-23)
```

### flemish-vlarel-2010 p-b3fa8c505d49f9c73182ea88 (cited by lk-87b6d2f8-922e-425d-a848-492856161abf, lk-fc4c7a16-e632-465a-811e-55c66c68f8df)

```text
§ 2. Het erkende laboratorium past voor de monsternemingen, beproevingen, metingen en analyses waarvoor het erkend is, en waarvoor in de compendia, vermeld onder paragraaf 1, geen methoden opgenomen zijn, de volgende methoden toe :
1° de methoden, vermeld in de toepasselijke bepalingen in de wetten, decreten en besluiten die van toepassing zijn in het Vlaamse Gewest;
2° de methoden, vermeld in Belgische normen die uitgegeven zijn door het NBN;
3° de methoden, vermeld in normen die uitgegeven zijn door het Comité Européen de Normalisation (CEN);
4° de methoden, vermeld in normen die uitgegeven zijn door de International Organisation for Standardization (ISO);
5° de methoden van een in die materie onderlegde instelling of erkend laboratorium, die door het referentielaboratorium van het Vlaamse Gewest en de bevoegde afdeling geschikt bevonden zijn.
De volgorde, vermeld in het eerste lid, is bepalend. De minister kan de methoden als vermeld in punt 3° en 4° bepalen.
```

### flemish-vlarel-2010 p-1af57f3051fc717d3181d90c (context by lk-a0a759a6-0755-47bd-8239-9e98f5d5527b)

```text
§ 1. Alle gegevens van de monsternemingen, metingen, beproevingen en analyses die nuttig kunnen zijn, worden bijgehouden en blijven op dusdanige wijze bewaard dat een controle mogelijk is, zowel op het verloop van de verrichtingen als op de wijze waarop de resultaten verkregen zijn. Die gegevens blijven gedurende ten minste drie jaar bewaard en worden ter beschikking gehouden van de bevoegde afdeling en het referentielaboratorium van het Vlaamse Gewest.
```

### flemish-vlarel-2010 p-82bf3045af04f4191d993bec (cited by lk-a0a759a6-0755-47bd-8239-9e98f5d5527b)

```text
§ 2. Het erkende laboratorium stelt over de uitgevoerde monsternemingen, metingen, beproevingen en analyses telkens een verslag op dat op zijn minst de volgende gegevens bevat :
1° de naam en hoedanigheid van de persoon die de monsters genomen heeft, de volledige identificatie van de monsters en de datum van de monsterneming;
2° het resultaat van de uitgevoerde monsternemingen, metingen, beproevingen en analyses, met vermelding van de gebruikte methode, de meet- en analyseomstandigheden en, in voorkomend geval, de afwijkingen van de monsternemingsmethode, de meet- en analysemethode en de reden daarvoor.
Als een erkend laboratorium als vermeld in artikel 6, 5°, e) of f), analyses heeft uitbesteed aan andere erkende laboratoria, vermeldt het analyseverslag dat wordt opgesteld door het erkende laboratorium, waaraan de desbetreffende parameters zijn uitbesteed, de gebruikte methoden en de gedetailleerde verwijzing naar het monster. Dat analyseverslag wordt gevoegd bij het analyseverslag van de parameters die niet zijn uitbesteed.
```

### flemish-vlarel-2010 p-62e70ce8eec9ecdae4d5dcd8 (context by lk-a0a759a6-0755-47bd-8239-9e98f5d5527b)

```text
ART. 51. (vanaf 2016-09-05)
Het erkende laboratorium moet beschikken over :
1° procedures die garanderen dat directie en personeel gevrijwaard zijn van ongepaste interne en externe commerciële, financiële en andere verplichtingen en invloeden die de kwaliteit van hun werk nadelig kunnen beïnvloeden;
2° beleid en procedures die betrokkenheid uitsluiten bij activiteiten die het vertrouwen in zijn bekwaamheid, onpartijdigheid, oordeelkundigheid of operationele integriteit zouden kunnen schaden.
Indien de objectiviteit en onafhankelijkheid door het erkende laboratorium niet kunnen gegarandeerd worden, mag de erkenning niet gebruikt worden.
```

### flemish-vlarel-2010 p-c2027af0c9b7a886dbcdf122 (cited by lk-a0a759a6-0755-47bd-8239-9e98f5d5527b)

```text
ART. 53. (vanaf 2016-09-05)
Het erkende laboratorium voert de opdrachten met betrekking tot de erkenning zelf uit, tenzij in een van de volgende gevallen :
1° bij tijdelijke en onvoorziene omstandigheden, waarbij de opdracht uitbesteed wordt aan een laboratorium dat erkend is voor het pakket inzake de uitvoering van de opdracht;
2° als een erkend laboratorium als vermeld in artikel 6, 5°, e) of f), gebruikmaakt van de mogelijkheid, vermeld in artikel 25, vierde lid;
3° bij monsterneming inzake een erkend laboratorium als vermeld in artikel 6, 5°, a), c), d) en e) waarbij de opdracht uitbesteed wordt aan een derde die niet erkend is voor de betreffende monsterneming;
4° bij dataverwerking waarbij de opdracht uitbesteed wordt aan een derde die niet erkend is voor de betreffende meting, beproeving of analyse en mits voorafgaande goedkeuring door de bevoegde afdeling.
Voor de gevallen, vermeld in punt 1° en 2°, moet het erkende laboratorium dat de opdracht uitbesteedt, kunnen aantonen dat dit besluit voor de desbetreffende uitbesteding nageleefd wordt. Het erkende laboratorium dat de opdracht uitbesteedt, is verantwoordelijk voor de correcte overdracht van de monsters naar of vanuit het andere erkende laboratorium en voor de rapportage, inclusief de correcte vermelding in het verslag van de resultaten en gegevens, verstrekt door het andere erkende laboratorium. Het erkende laboratorium dat de opdracht uitvoert, is voor het overige deel van de opdracht verantwoordelijk. De uitbesteding moet vermeld worden op de verslagen en andere documenten die afgeleverd worden door het erkende laboratorium dat de opdracht uitbesteed heeft.
Voor de gevallen, vermeld in punt 3° en 4°, is het erkende laboratorium verantwoordelijk voor de correcte uitvoering van de gehele opdracht. Het erkende laboratorium moet kunnen aantonen dat dit besluit voor de desbetreffende uitbesteding nageleefd wordt.
```

### flemish-vlarel-2010 p-98d55ec38f3f2e31a3b01215 (context by lk-a0a759a6-0755-47bd-8239-9e98f5d5527b)

```text
ART 53/8. (vanaf 2016-09-05)
Het erkende bedrijf voor brandbeveiligingsapparatuur, vermeld in artikel 6, 7°, c) :
1° zorgt ervoor dat de erkenningsplichtige werkzaamheden aan stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uitgevoerd worden door personeel dat beschikt over een erkenning als technicus voor brandbeveiligingsapparatuur als vermeld in artikel 32, § 2, eerste lid, 8° ;
2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de brandbeveiligingsapparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat :
a) bij de initiële installatie of een aanpassing van de brandbeveiligingsapparatuur waardoor de nominale inhoud aan blusmiddel of het type blusmiddel wijzigt :
1) de nominale inhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;
2) het type blusmiddel;
3) indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden : de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de technicus voor brandbeveiligingsapparatuur die de initiële installatie of de aanpassing uitgevoerd heeft;
5) de naam en het erkenningsnummer van het bedrijf voor brandbeveiligingsapparatuur waar de technicus werkt;
b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :
1) het type blusmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de reden van bijvulling of aftapping;
5) de voor- en achternaam en het erkenningsnummer van de technicus voor brandbeveiligingsapparatuur die de bijvulling of aftapping uitgevoerd heeft;
6) als dat van toepassing is : de naam en het erkenningsnummer van het bedrijf voor brandbeveiligingsapparatuur waar de technicus werkt;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :
1) de datum van de lekkagecontrole;
2) een beschrijving en de resultaten van de uitgevoerde controles;
```

### flemish-vlarel-2010 p-f92605f6a45319d2a2a29260 (context by lk-a0a759a6-0755-47bd-8239-9e98f5d5527b)

```text
ART 53/9. (vanaf 2021-01-01)
De erkende keuringsinstelling, vermeld in artikel 6, 8° :
1° is geaccrediteerd als keuringsinstelling van het type A op basis van de criteria van de norm ISO/IEC 17020 voor de keuring, vermeld in artikel 25/4, 4°, of behaalt die accreditatie binnen een termijn van een jaar, te rekenen vanaf de dag nadat de erkenning verkregen is;
2° wijst een of meer keurders aan die beschikken over een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7°, van categorie I of die over minstens drie jaar praktijkervaring in de koelsector beschikken;
3° reikt binnen een maand nadat een bedrijf met goed gevolg gekeurd werd als vermeld in artikel 25/4, 4°, een certificaat uit. Het certificaat bevat minstens de gegevens, vermeld in bijlage 24, die bij dit besluit is gevoegd. Voor de opmaak van het certificaat volgt de keuringsinstelling de instructies van de bevoegde afdeling. Het model van het certificaat wordt ter goedkeuring voorgelegd aan de de bevoegde afdeling. Een kopie van het uitgereikte certificaat wordt bezorgd aan de bevoegde afdeling;
4° bezorgt maandelijks aan de bevoegde afdeling, een overzicht van de bedrijven die met gunstig gevolg gekeurd zijn. Dat overzicht bevat minstens de gegevens, vermeld in bijlage 22, die bij dit besluit is gevoegd;
5° behandelt en onderzoekt klachten, ingediend door de bevoegde afdeling;
6° moet, als daarom wordt verzocht door de bevoegde afdeling personeelsleden de mogelijkheid bieden om de keuring bij te wonen;
7° bewaart de keuringsrapporten minstens vijf jaar.
```

### flemish-vlarel-2010 p-a2159a9688e74fe7b131d156 (cited by lk-a0a759a6-0755-47bd-8239-9e98f5d5527b)

```text
ART. 25. (vanaf 2021-07-10)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een laboratorium als vermeld in artikel 6, 5° :
1° voor de aangevraagde pakketten over een gunstige beoordeling van het referentielaboratorium van het Vlaamse Gewest beschikken, gegeven op basis van de evaluatie van beproevingen, monsternemingen, metingen en analyses op typemonsters van referentiestalen of reële stalen die door een referentielaboratorium ter beschikking gesteld zijn en die door de aanvrager uitgevoerd zijn, of op basis van de evaluatie van een technische proef. De beproevingen, monsternemingen, metingen en analyses op typemonsters van referentiestalen of reële stalen of de technische proef zijn uitgevoerd volgens de methoden, vermeld in artikel 45. Een gedeelte van een pakket of een volledig pakket wordt beoordeeld :
a) in geval van een ringtest op basis van de evaluatie van de criteria, vermeld in bijlage 10, hoofdstuk 1, die bij dit besluit is gevoegd. Alleen de resultaten van ringtesten die georganiseerd zijn conform de voorwaarden, vermeld in bijlage 10/1, die bij dit besluit is gevoegd, komen in aanmerking voor evaluatie;
b) in geval van een technische proef op basis van de evaluatie van de criteria, vermeld in bijlage 10, hoofdstuk 2, die bij dit besluit is gevoegd;
2° voor ten minste één parameter per discipline waarvoor het laboratorium de erkenning aanvraagt, over een ISO/IEC 17025-accreditatie beschikken voor de te volgen methoden, vermeld in artikel 45. Als het laboratorium over een ISO/IEC 17025-accreditatie beschikt voor een parameter waarvoor het al een erkenning heeft verkregen en die deel uitmaakt van dezelfde discipline als de parameter waarvoor het de erkenning aanvraagt, wordt deze erkenningsvoorwaarde als vervuld beschouwd;
3° voor de overige parameters die het voorwerp uitmaken van de erkenningsaanvraag, beschikken over :
a) hetzij een ISO/IEC 17025-accreditatie voor de te volgen methoden, vermeld in artikel 45;
b) hetzij een gunstige beoordeling van het referentielaboratorium van het Vlaamse Gewest over de toepassing van ISO/IEC 17025 voor de te volgen methoden, vermeld in artikel 45.
In de volgende gevallen is het laboratorium vrijgesteld van de erkenningsvoorwaarde, vermeld in het eerste lid, 2° en 3°, a), op voorwaarde dat het beschikt over een gunstige beoordeling van het referentielaboratorium van het Vlaamse Gewest over de toepassing van ISO/IEC 17025 voor de te volgen methoden, vermeld in artikel 45 :
1° een laboratorium als vermeld in artikel 6, 5°, a), dat alleen erkend wil worden voor het pakket W.1, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd;
2° een laboratorium als vermeld in artikel 6, 5°, b), dat alleen erkend wil worden voor het pakket L.11.1, L.11.2, L.11.3 of L.18, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
3° een laboratorium als vermeld in artikel 6, 5°, d), dat alleen erkend wil worden voor het pakket M-M1, M-M3, M-M5 of M-M6, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
4° een laboratorium als vermeld in artikel 6, 5°, e), dat alleen erkend wil worden voor het pakket MA.1, MA.2, MA.3, MA.4, MA.5, MA.6, MA.7.1 of MA.7.2, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd.
De gunstige beoordeling, vermeld in het eerste lid, 1°, en 3°, b), en het tweede lid, mag niet ouder zijn dan één jaar, voorafgaand aan de datum van de indiening van de volledige erkenningsaanvraag.
Een laboratorium als vermeld in artikel 6, 5°, e) en f), kan maximaal 10 % van de parameters van een pakket uitbesteden aan andere laboratoria, op voorwaarde dat het pakket tien of meer parameters bevat. De laboratoria waaraan de parameters worden uitbesteed, moeten erkend zijn voor de analyse van de desbetreffende parameters en moeten de analyses zelf uitvoeren.
```

### flemish-vlarel-2010 p-b836f64f4ab9dda3c95104f4 (context by lk-a0a759a6-0755-47bd-8239-9e98f5d5527b)

```text
ART. 48. (vanaf 2021-07-10)
Het erkende laboratorium beschikt voor ten minste één parameter per discipline waarvoor het erkend is, over een ISO/IEC 17025-accreditatie met betrekking tot de te volgen methoden, vermeld in artikel 45. Voor de overige parameters waarvoor het laboratorium erkend is, wordt ISO/IEC 17025 met betrekking tot de te volgen methoden, vermeld in artikel 45, toegepast.
In de volgende gevallen is het laboratorium vrijgesteld van de gebruikseis, vermeld in het eerste lid, op voorwaarde dat het ISO/IEC 17025 met betrekking tot de te volgen methoden, vermeld in artikel 45, toepast :
1° een laboratorium als vermeld in artikel 6, 5°, a), dat alleen erkend is voor het pakket W.1, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd;
2° een laboratorium als vermeld in artikel 6, 5°, b), dat alleen erkend is voor het pakket L.11.1, L.11.2, L.11.3 of L.18, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
3° een laboratorium als vermeld in artikel 6, 5°, d), dat alleen erkend is voor het pakket M-M1, M-M3, M-M5 of M-M6, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
4° een laboratorium als vermeld in artikel 6, 5°, e), dat alleen erkend is voor het pakket MA.1, MA.2, MA.3, MA.4, MA.5, MA.6, MA.7.1 of MA.7.2, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-d94155f88de956bb924113cc (cited by lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e)

```text
ART 1. (vanaf 2026-12-11)
In artikel 1.1.2 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 september 2025, worden de definities “LUCHTVERONTREINIGING: MILIEUKWALITEITSNORMEN EN BELEIDSTAKEN (DEEL 2)” vervangen door wat volgt:
“DEFINITIES LUCHTVERONTREINIGING: MILIEUKWALITEITSNORMEN EN BELEIDSTAKEN (DEEL 2)
1° agglomeratie: een verstedelijkte zone met een bevolking van meer dan 250.000 inwoners of, in geval van een bevolking van 250.000 inwoners of minder, met een door de Vlaamse Milieumaatschappij vast te stellen bevolkingsdichtheid per km²;
2° alarmdrempel: een niveau waarboven een kortstondige blootstelling risico’s inhoudt voor de gezondheid van de bevolking als geheel;
3° antropogene emissie: emissie in de atmosfeer van verontreinigende stoffen door menselijke activiteiten;
4° AOT40: het gesommeerde verschil, uitgedrukt in (μg/m3).uur, tussen de uurconcentraties boven 80 μg/m3 (= 40 deeltjes per miljard) en 80 μg/m3 over een bepaalde periode. Alleen de uurwaarden worden gebruikt die elke dag tussen 8 en 20 uur Midden-Europese tijd worden gemeten;
5° arseen, cadmium, lood, nikkel en benzo(a)pyreen: het totale gehalte aan die elementen en verbindingen in de PM10-fractie;
6° beoordeling: een methode die wordt gebruikt om een niveau te meten, te berekenen, te voorspellen of te ramen;
7° beoordelingsdrempel: het niveau dat bepaalt welk beoordelingsregime moet worden gebruikt voor de beoordeling van de luchtkwaliteit;
8° bijdragen van natuurlijke bronnen: emissies van verontreinigende stoffen die niet direct of indirect zijn veroorzaakt door menselijke activiteiten, met inbegrip van natuurverschijnselen, zoals vulkanische uitbarstingen, seismische activiteiten, geothermische activiteiten, bosbranden, stormen, zeezout als gevolg van verstuivend zeewater of de atmosferische opwerveling of verplaatsing van natuurlijke deeltjes uit droge regio’s;
9° concentratiedoelstelling voor gemiddelde blootstelling: een niveau van de gemiddelde-blootstellingsindex dat moet worden bereikt met het doel de schadelijke gevolgen voor de gezondheid van de mens te verminderen;
10° gemiddelde-blootstellingsindex (GBI): een gemiddeld niveau dat wordt bepaald op basis van metingen op stedelijkeachtergrondlocaties, verspreid over de territoriale eenheid voor gemiddelde blootstelling, of, als die territoriale eenheid geen stedelijk gebied omvat, op ruraleachtergrondlocaties, en dat de blootstelling van de bevolking weergeeft en wordt gebruikt om te controleren of aan de verplichting om de gemiddelde blootstelling te verminderen en aan de concentratiedoelstelling voor de gemiddelde blootstelling voor die territoriale eenheid is voldaan;
11° grenswaarde: een niveau dat op basis van wetenschappelijke kennis wordt vastgesteld met als doel schadelijke gevolgen voor de gezondheid van de mens of het milieu te vermijden, te voorkomen of te verminderen, en dat binnen een bepaalde termijn moet worden bereikt en, als het eenmaal is bereikt, niet meer mag worden overschreden;
12° immissieniveau of immissieconcentratie: de concentratie van een bepaalde stof in de omgevingslucht op een bepaalde plaats, als resultante van verschillende bronnen, inclusief natuurlijke en meteorologische verspreidingskarakteristieken;
13° inadembaar stof: de inadembare fractie van stof, namelijk de deeltjes die tot in de alveolen van de longen doordringen. Die fractie wordt gedefinieerd als de cumulatieve lognormale verdeling met een aerodynamische mediane diameter van 4,25 μm en een geometrische standaardafwijking van 1,5;
14° indicatieve metingen: metingen die hetzij met regelmatige tussenpozen gedurende een kalenderjaar, hetzij door middel van aselecte bemonstering worden gedaan om de niveaus vast te stellen overeenkomstig gegevenskwaliteitsdoelstellingen die minder strikt zijn dan die waaraan vaste metingen moeten voldoen;
15° informatiedrempel: een niveau waarboven kortstondige blootstelling een gezondheidsrisico inhoudt voor bijzonder gevoelige bevolkingsgroepen en kwetsbare groepen en waarbij een onmiddellijke en toereikende informatievoorziening noodzakelijk is;
16° internationale zeevaart: reizen over zee en in de kustwateren door vaartuigen van alle vlaggen, uitgezonderd vissersvaartuigen, die vertrekken van het grondgebied van het ene land en aankomen op het grondgebied van een ander land;
17° kritiek niveau: een niveau waarboven directe ongunstige gevolgen kunnen optreden voor sommige receptoren, zoals bomen, andere planten of natuurlijke ecosystemen, maar niet voor de mens;
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7ee85cd1a6cdf5056db532c5 (cited by lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e)

```text
18° landings- en startcyclus: de cyclus die het taxiën na landing en voor vertrek, starten, opstijgen, aanvliegen en landen en alle andere manoeuvres van het vliegtuig die plaatsvinden onder een hoogte van 3000 voet, omvat;
19° langetermijndoelstelling: een niveau dat op lange termijn moet worden bereikt, behalve als dat door proportionele maatregelen niet kan worden bereikt, met het doel de gezondheid van de mens en het milieu een doeltreffende bescherming te bieden;
20° LRTAP-verdrag: het verdrag betreffende grensoverschrijdende luchtverontreiniging over lange afstand, gedaan te Genève op 13 november 1979;
21° lucht: de buitenlucht in de troposfeer, met uitsluiting van plaatsen als gedefinieerd in artikel III.1-1.2, eerste lid van de Codex over het welzijn op het werk van 28 april 2017, waarop bepalingen over gezondheid en veiligheid op de arbeidsplaats van toepassing zijn en waartoe leden van het publiek gewoonlijk geen toegang hebben;
22° luchtverontreinigingshotspots: locaties binnen een zone met de hoogste concentraties waaraan de bevolking waarschijnlijk direct of indirect wordt blootgesteld gedurende een periode die significant is in verhouding tot de middelingstijd van de grenswaarden of de streefwaarden, ook als het verontreinigingsniveau sterk wordt beïnvloed door de emissies uit bronnen van zware verontreiniging, zoals nabijgelegen drukke en overbelaste wegen, één industriële bron of een industriegebied met veel bronnen, havens, luchthavens, intensieve verwarming van woningen, of een combinatie daarvan;
23° modelleringstoepassing: toepassing van een modelleringssysteem, opgevat als een keten van modellen en submodellen, met inbegrip van alle noodzakelijke inputgegevens, en de eventuele naverwerking;
24° monitoringsupersite: een meetstation op een stedelijkeachtergrondlocatie of ruraleachtergrondlocatie dat meerdere bemonsteringspunten combineert om langetermijngegevens over verschillende verontreinigende stoffen te verzamelen;
25° niveau: de concentratie van een verontreinigende stof in de lucht of de depositie daarvan op oppervlakken binnen een bepaalde tijd;
26° objectieve raming: informatie over het concentratie- of depositieniveau van een specifieke verontreinigende stof die door een analyse van deskundigen is verkregen en die het gebruik van statistische instrumenten kan omvatten;
27° oxidatief potentieel van zwevende deeltjes: een maat voor het vermogen van zwevende deeltjes om potentiële doelmoleculen te oxideren;
28° ozonprecursoren: stoffen die bijdragen tot de vorming van ozon in de onderste luchtlagen;
29° percentielwaarde Xq: de waarde die op de volgende wijze wordt berekend uit de waarden die over het hele jaar worden gemeten: alle werkelijk gemeten waarden, afgerond op de eenheid van 1 μg/m³, behalve voor de parameters waarvoor een grenswaarde < 5 μg/m³ is voorgeschreven, in welk geval er wordt afgerond op 0,01 μg/m³, worden op een rij gezet en voor elk meetpunt in de volgorde van grootte: X1 ≤ X2 ≤ X3 ≤ .....≤ Xk ≤ ..... ≤ Xn-1 ≤ Xn. Het q-percentiel is de waarde van het element met volgnummer k, waarbij k berekend wordt met de volgende formule: k = q x n, waarbij:
a) q = 0,98 voor het 98ste percentiel, 0,50 voor het 50ste percentiel, enzovoort;
b) n = het aantal werkelijk gemeten waarden.
De berekende waarde van k wordt afgerond op het meest nabijgelegen gehele getal. De percentielwaarde wordt maar als geldig beschouwd als ten minste 75% van de mogelijke waarden beschikbaar zijn en voor het bewuste meetpunt zo veel mogelijk gelijk over de hele referentieperiode zijn verdeeld;
30° PM2,5: zwevende deeltjes die een op grootte selecterende inlaat, zoals gedefinieerd in de referentiemethode voor bemonsteren en meten van PM2,5 NBN EN 12341 passeren met een efficiëntiegrens van 50% bij een aerodynamische diameter van 2,5 μm;
31° PM10: zwevende deeltjes die een op grootte selecterende inlaat, zoals gedefinieerd in de referentiemethode voor bemonsteren en meten van PM10 NBN EN 12341, passeren met een efficiëntiegrens van 50% bij een aerodynamische diameter van 10 µm;
32° polycyclische aromatische koolwaterstoffen: organische verbindingen die bestaan uit ten minste twee versmolten aromatische ringen die volledig uit koolstof en waterstof bestaan;
33° ruimtelijke representativiteit: een beoordelingsbenadering waarbij de meetgegevens over de luchtkwaliteit die op een bemonsteringspunt waargenomen zijn, representatief zijn voor een duidelijk afgebakend geografisch gebied, voor zover het verschil tussen de meetgegevens binnen dat gebied en de meetgegevens die op het bemonsteringspunt waargenomen zijn, een vooraf bepaald tolerantieniveau niet overschrijdt;
34° ruraleachtergrondlocaties: plaatsen in landelijke gebieden met een lage bevolkingsdichtheid waar de niveaus representatief zijn voor de blootstelling van de rurale bevolking in het algemeen, de vegetatie en de natuurlijke ecosystemen;
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-abe61b33f1ef1f0216e24513 (context by lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e)

```text
35° stedelijkeachtergrondlocaties: plaatsen in stedelijke en voorstedelijke gebieden waar de niveaus representatief zijn voor de blootstelling van de stedelijke bevolking in het algemeen;
36° stikstofoxiden: de som van het totale aantal volumedelen per miljard (ppbv) van stikstofmonoxide (NO) en stikstofdioxide (NO2), uitgedrukt in massaconcentratie-eenheden van stikstofdioxide (µg/m³);
37° stof: deeltjes van om het even welke vorm, structuur of dichtheid die in de gasfase onder bemonsteringscondities verstrooid zijn en die kunnen worden opgevangen door filtering onder specifiek omschreven omstandigheden na representatieve bemonstering van het gas dat moet worden geanalyseerd, en die vóór de filter en op de filter achterblijven;
38° streefwaarde: een niveau dat op basis van wetenschappelijke kennis is vastgesteld met het doel schadelijke gevolgen voor de gezondheid van de mens of het milieu te vermijden, te voorkomen of te verminderen en dat voor zover mogelijk binnen een bepaalde termijn moet worden bereikt;
39° territoriale eenheid voor gemiddelde blootstelling: een deel van het grondgebied van het Vlaams Gewest dat door de Vlaamse Milieumaatschappij is aangewezen om de gemiddelde-blootstellingsindex te bepalen, en dat overeenkomt met een NUTS 1- of NUTS 2-regio als vermeld in Verordening (EG) nr. 1059/2003 van het Europees Parlement en de Raad of een combinatie van twee of meer aangrenzende NUTS 1- of NUTS 2-regio’s, op voorwaarde dat hun totale gecombineerde omvang kleiner is dan het gehele grondgebied van die lidstaat en niet groter dan 85.000 km²;
40° totaal gasvormig kwik: elementaire kwikdamp (HG°) en reactief gasvormig kwik, namelijk in water oplosbare kwikverbindingen met een voldoende hoge dampdruk om in de gasfase te bestaan;
41° totale depositie: de totale massa aan verontreinigende stoffen die binnen een gegeven gebied en gegeven tijdspanne van de atmosfeer wordt overgebracht naar oppervlakten zoals bodem, vegetatie, water of gebouwen;
42° ultrafijne deeltjes: deeltjes met een diameter van minder dan of gelijk aan 100 nm, waarbij ultrafijne deeltjes worden gemeten als deeltjesaantalconcentratie per kubieke centimeter voor een groottebereik met een ondergrens van 10 nm en voor een groottebereik zonder beperking voor de bovengrens;
43° vaste metingen: metingen die gedurende ten minste één kalenderjaar op vaste locaties worden uitgevoerd op bemonsteringspunten, hetzij continu, hetzij door aselecte bemonstering, om de niveaus te bepalen overeenkomstig de desbetreffende gegevenskwaliteitsdoelstellingen;
44° verplichtingen om de gemiddelde blootstelling te verminderen: een procentuele vermindering van de gemiddelde blootstelling van de bevolking, uitgedrukt als een gemiddelde-blootstellingsindex, van een territoriale eenheid voor gemiddelde blootstelling, die wordt vastgesteld met het doel de schadelijke gevolgen voor de gezondheid van de mens te verminderen, die binnen een bepaalde termijn moet worden bereikt en die niet meer mag worden overschreden als die eenmaal bereikt is;
45° vluchtige organische stoffen, afgekort VOS: organische stoffen van antropogene en biogene bronnen, uitgezonderd methaan, die onder invloed van zonlicht door reactie met stikstofoxiden fotochemische oxidanten kunnen produceren;
46° zone: een door de Vlaamse Milieumaatschappij afgebakend gedeelte van het grondgebied van het Vlaams Gewest met het oog op de beoordeling en het beheer van de luchtkwaliteit;
47° zwarte koolstof: koolstofhoudende aerosolen die door lichtabsorptie worden gemeten;
48° zwaveloxiden (SOX): alle zwavelverbindingen die worden uitgedrukt als zwaveldioxide, waaronder zwaveldioxide (SO2), zwaveltrioxide (SO3), zwavelzuur (H2SO4) en gereduceerde zwavelverbindingen, zoals waterstofsulfide (H2S), mercaptanen en dimethylsulfiden.”.
```

### flemish-vlarel-2010 p-de2d4314ea4e844ae97d4496 (context by lk-afd86643-f89b-4a36-8f54-a34be4d1d122)

```text
§ 6. De titel die gelijkwaardig wordt bevonden aan een erkenning als vermeld in artikel 6, wordt opgenomen in de lijst van gelijkwaardige titels die wordt gepubliceerd op de website van de bevoegde afdeling.
```

### flemish-vlarel-2010 p-a4039eafd2c4dd2bc7214ccc (cited by lk-afd86643-f89b-4a36-8f54-a34be4d1d122)

```text
ART 37. (vanaf 2019-10-01)
De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2) :
1° beschikt minstens over de apparatuur, vermeld in bijlage 8, die bij dit besluit is gevoegd;
2° kan de nodige software voor het uitvoeren van zijn taken hanteren en de resultaten ervan correct interpreteren;
3° houdt een kwaliteitshandboek bij dat minstens de inhoud, vermeld in bijlage 7, die bij dit besluit is gevoegd, bevat;
4° beschikt over de nodige vakliteratuur en gegevens over de uit te voeren taken met betrekking tot de erkenning;
5° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake de discipline geluid en trillingen door jaarlijks een bijscholing van minstens acht uur te volgen;
6° keurt de sonometers die door de overheden, belast met de controle op de toepassing van de wet Geluidshinder en de uitvoeringsbesluiten ervan, worden aangeboden, en levert daarvan een attest af dat de deugdelijkheid en de nauwkeurigheid van de apparatuur waarborgt voor een periode van twaalf maanden;
7° heeft geen rechtstreeks belang in een bedrijf dat apparaten, toestellen of andere akoestische producten die met geluidsmeting of lawaaibestrijding te maken hebben, fabriceert of verhandelt.
8° houdt de logboeken en de procedures, vermeld in bijlage 7/1, die bij dit besluit is gevoegd, ten minste vijf jaar bij;
9° kalibreert de meetapparatuur op de tijdstippen die hieronder aangegeven worden, en houdt de resultaten daarvan bij in een logboek :
a) eerstelijnskalibratie : ijking van meetapparatuur voor en na elke meting;
b) tweedelijnskalibratie : jaarlijkse reciproque ijking van meetapparatuur met behulp van een extern gekalibreerd referentiemeetapparaat;
c) derdelijnskalibratie : tweejaarlijkse externe ijking van een referentiemeetapparaat;
10° houdt de meetgegevens van onderzoeken in het kader van de erkenning ten minste vijf jaar bij.
11° mag zijn erkenning niet gebruiken als :
a) hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;
b) de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;
c) hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;
d) er financiële banden zijn tussen hem en de opdrachtgever;
```

### flemish-vlarel-2010 p-54324d370469900f94c2148d (cited by lk-afd86643-f89b-4a36-8f54-a34be4d1d122)

```text
e) hij rechtstreeks of onrechtstreeks, geheel of gedeeltelijk, gecontroleerd of beheerd wordt door de opdrachtgever.
```

### flemish-vlarel-2010 p-d5774f53bcbc3a18e4e9cdb9 (context by lk-afd86643-f89b-4a36-8f54-a34be4d1d122)

```text
ART. 44. (vanaf 2019-10-01)
Het erkende laboratorium neemt deel aan de door de bevoegde afdeling georganiseerde controle op de kwaliteit van de beproevingen en monsternemingen, metingen en analyses waarvoor het laboratorium erkend is. Die controle kan er in bestaan deel te nemen aan het maken van vergelijkingen tussen de laboratoria, proefmonsters te analyseren en gebruik te maken van standaarden of referentiemateriaal.
De bevoegde afdeling kan zich voor die controle laten bijstaan door het referentielaboratorium van het Vlaamse Gewest die het beoordelingsverslag opstelt. De kosten voor de controle worden voor de helft gedragen door het Vlaamse Gewest. De andere helft komt voor rekening van de deelnemende laboratoria. Het referentielaboratorium van het Vlaamse Gewest zorgt voor de facturatie en de inning van de kosten die niet door het Vlaamse Gewest worden gedragen.
Een gedeelte van een pakket of een volledig pakket wordt beoordeeld :
1° in geval van een ringtest op basis van de evaluatie van de criteria, vermeld in bijlage 10, hoofdstuk 1, die bij dit besluit is gevoegd;
2° in geval van een technische proef op basis van de evaluatie van de criteria, vermeld in bijlage 10, hoofdstuk 2, die bij dit besluit is gevoegd.
Het erkende laboratorium geeft op verzoek van de bevoegde afdeling het nodige gevolg aan het beoordelingsverslag en legt, in voorkomend geval, een plan van aanpak met corrigerende maatregelen en termijnen van uitvoering voor aan de bevoegde afdeling en het referentielaboratorium van het Vlaamse Gewest. Het plan van aanpak moet door de bevoegde afdeling goedgekeurd worden. Het erkende laboratorium voert de corrigerende maatregelen uit binnen de termijn die is opgenomen in het goedgekeurde plan van aanpak.
```

### flemish-vlarel-2010 p-0955143360f760990bc1eb6a (cited by lk-fc4c7a16-e632-465a-811e-55c66c68f8df)

```text
ART. 45. (vanaf 2025-01-23)
```

### flemish-vlarel-2010 p-e9cb2c9e6e7c2f622b1e1738 (cited by lk-fc4c7a16-e632-465a-811e-55c66c68f8df)

```text
§ 1. Het erkende laboratorium past voor de monsternemingen, beproevingen, metingen en analyses waarvoor het erkend is, de volgende methoden toe :
1° een erkend laboratorium als vermeld in artikel 6, 5°, a) : het compendium voor de monsterneming, meting en analyse van water, afgekort WAC;
2° een erkend laboratorium als vermeld in artikel 6, 5°, b) : het compendium voor de monsterneming, meting en analyse van lucht, afgekort LUC;
3° een erkend laboratorium als vermeld in artikel 6, 5°, c) : het compendium voor de monsterneming, meting en analyse in het kader van bodembescherming, afgekort BOC;
4° een erkend laboratorium als vermeld in artikel 6, 5°, d) : het compendium bemonsterings- en analysemethodes in het kader van het Mestdecreet, afgekort BAM;
5° een erkend laboratorium als vermeld in artikel 6, 5°, e) en f) : het compendium voor de monsterneming en analyse in het kader van het Materialendecreet en het Bodemdecreet, afgekort CMA, en het WAC.
Het compendium wordt op voorstel van de bevoegde afdeling goedgekeurd bij ministerieel besluit en de inhoudstafel wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.
```

### flemish-vlarel-2010 p-47c859b0032be308bbe03f05 (context by lk-fc4c7a16-e632-465a-811e-55c66c68f8df)

```text
9° beschikken over een getuigschrift van aanvullende vorming voor bodemsaneringsdeskundigen, module 2, dat door een erkend opleidingscentrum als vermeld in artikel 6, 4°, g), is uitgereikt met toepassing van de bepalingen van bijlage 17, die bij dit besluit is gevoegd;
10° beschikken over minstens één natuurlijk persoon die met gunstig gevolg een opleiding heeft genoten waarin minstens de volgende onderwerpen aan bod zijn gekomen : de Vlaamse reglementeringen inzake de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, het grondwaterbeheer en de stedenbouw en ruimtelijke ordening;
11° beschikken over minstens één natuurlijk persoon of minstens één natuurlijk persoon contractueel ter beschikking hebben met de nodige ervaring om een mathematisch grondwatermodel te hanteren en de resultaten ervan correct te interpreteren;
12° beschikken over een kwaliteitsverantwoordelijke met minstens drie jaar praktische ervaring in een milieusector die relevant is voor het onderzoek inzake bodemverontreiniging, verworven binnen zes jaar voorafgaand aan de aanvraag, die bij de bodemsaneringsdeskundige de taken, vermeld in artikel 53/3, § 1, 8°, uitvoert.
```

