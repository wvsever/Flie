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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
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

## lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5

- inputSha256: `c4fa35abf06c3b49f734aed5acf22454d3157e53618b6c40eca58515b03af738`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6c54e4370f60f4aaef96fcf0 (context), flemish-vlarem-ii-1995/p-3743e7c6c9bf6a91ad382c95 (cited), flemish-vlarem-ii-1995/p-1b06730cd694f940b59687e3 (cited), flemish-vlarem-ii-1995/p-dc5e1941140cc8f0a12fc568 (cited), flemish-vlarem-ii-1995/p-93c9b9b5b4471048e858da67 (context), flemish-vlarem-ii-1995/p-0fb78314a2090b65b7fb07c7 (context), flemish-vlarem-ii-1995/p-a9aad9aa4d7b3081fa194954 (cited), flemish-vlarem-ii-1995/p-5d35c7a7ffed7d836edd8b74 (context), flemish-vlarem-ii-1995/p-ae33748ceecb073025a3a684 (context), flemish-vlarem-ii-1995/p-8100751e23b259d4ece62bb9 (cited), flemish-vlarem-ii-1995/p-18a0470bfda29c51294863cd (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-3fa0e166a226a0e54c523dab (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-5a57bc352109346f6caef774 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-439a3a24bfd78b059fb5da0b (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5","kind":"obligation","title":"VLAREM II arts. 5.18.2.10.1, 5.18.2.10.2, 5.18.2.11.1 and 5.18.2.13.2, instability in surface mineral extraction: the operator of an extraction under chapter 5.18 reports immediately by fax, e-mail or telephone to the mayor and to the supervisors of the environmental enforcement and natural resources divisions every threatening instability that may endanger the surroundings and every serious accident or incident or actual instability affecting more than 10% of a protective strip's width or exceeding 250 m³ with a protective strip or imposed slope affected; above 500 m³ (or reaching past half a strip) it surveys the slopes within seven calendar days and sends the survey with a detailed instability report within ninety calendar days; affected strips, slopes and berms are repaired as soon as possible and each repair of at least 250 m³ is reported within 24 hours","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3743e7c6c9bf6a91ad382c95","versionStart":"2013-09-20","quote":"De exploitant meldt elke dreigende instabiliteit die een gevaar voor de omgeving kan vormen, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3743e7c6c9bf6a91ad382c95","versionStart":"2013-09-20","quote":"De exploitant meldt elk zwaar ongeval of incident en elke effectieve instabiliteit die meer dan 10 % van de breedte van een beschermingsstrook aantast of die een volume van meer dan 250 m3 heeft en waarbij een beschermingsstrook of een opgelegde helling werd aangetast"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1b06730cd694f940b59687e3","versionStart":"2013-09-20","quote":"In geval van een instabiliteit met een volume van meer dan 500 m3 waarbij een beschermingsstrook of een opgelegde helling werd aangetast, of in geval van een instabiliteit die tot voorbij de helft van een beschermingsstrook reikt, meet de exploitant binnen zeven kalenderdagen de geometrie van de hellingen op."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1b06730cd694f940b59687e3","versionStart":"2013-09-20","quote":"De exploitant bezorgt de opgemeten geometrie samen met een omstandig instabiliteitsrapport binnen negentig kalenderdagen aan de afdeling, bevoegd voor natuurlijke rijkdommen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1b06730cd694f940b59687e3","versionStart":"2013-09-20","quote":"een fotoreportage;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc5e1941140cc8f0a12fc568","versionStart":"2013-09-20","quote":"De exploitant herstelt beschermingsstroken en opgelegde hellingen die aangetast zijn, zo snel mogelijk."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc5e1941140cc8f0a12fc568","versionStart":"2013-09-20","quote":"De exploitant meldt elke herstelling met een volume van ten minste 250 m3 binnen 24 uur per fax, e-mail of brief aan de afdeling, bevoegd voor milieuhandhaving, en aan de afdeling, bevoegd voor natuurlijke rijkdommen."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9aad9aa4d7b3081fa194954","versionStart":"2013-09-20","quote":"De exploitant herstelt opgelegde hellingen en bermen die aangetast zijn, zo snel mogelijk."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8100751e23b259d4ece62bb9","versionStart":"2017-02-23","quote":"Dit hoofdstuk is van toepassing op de inrichtingen, vermeld in de rubrieken 18.1, 2°, 18.2, 2°, 18.5 en 18.7 van de indelingslijst."},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-5a57bc352109346f6caef774","versionId":"1553166","versionStart":"2026-11-03","quote":"18.1. | groeven en graverijen, uitgravingen van de industriële winning van steen, zand, grind, klei en dergelijke met een totale, voor winning bestemde oppervlakte:"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-5a57bc352109346f6caef774","versionId":"1553166","versionStart":"2026-11-03","quote":"18.1. | 2° | van 1 ha en meer | | | | | 1 | N,M,O,W | B | M2"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-439a3a24bfd78b059fb5da0b","versionId":"1553166","versionStart":"2026-11-03","quote":"18.2. | turfwinning met een terreinoppervlakte van:"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-439a3a24bfd78b059fb5da0b","versionId":"1553166","versionStart":"2026-11-03","quote":"18.5. | dagbouw in de minerale industrie en steenwinning bij een effectief productieareaal van 25 ha of meer"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-439a3a24bfd78b059fb5da0b","versionId":"1553166","versionStart":"2026-11-03","quote":"18.7. | afgraving van steenkoolterrils"}],"actor":{"text":"The operator of a surface mineral extraction (rubrics 18.1, 2°, 18.2, 2°, 18.5 and 18.7, VLAREM II chapter 5.18).","evidenceIds":["e1","e9"]},"action":{"text":"Reports instabilities immediately to the mayor and the supervisors, surveys and reports large instabilities, repairs affected protective strips, slopes and berms as soon as possible and reports large repairs.","evidenceIds":["e1","e2","e3","e4","e6","e7","e8"]},"conditions":[{"text":"Scope: rubric 18.1, 2° (quarries and pits, excavations for the industrial extraction of stone, sand, gravel, clay and the like with a total extraction area of 1 ha or more, class 1), rubric 18.2, 2° (peat extraction of 1 ha or more), rubric 18.5 (open-cast mining and stone extraction with an effective production area of 25 ha or more) and rubric 18.7 (excavation of coal spoil heaps).","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Immediate report: a threatening instability that may endanger the surroundings, a serious accident or incident, or an actual instability affecting more than 10% of a protective strip's width or exceeding 250 m³ where a strip or imposed slope was affected.","evidenceIds":["e1","e2"]},{"text":"Survey and report: an instability above 500 m³ affecting a strip or imposed slope, or reaching past half a protective strip; the report contains at least a photo report, a survey plan with three profiles, production data, groundwater data, a soil investigation, the estimated cause, a stability study and proposed measures with a timetable.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Immediately; slope survey within seven calendar days; report within ninety calendar days; repair as soon as possible and repair report within 24 hours.","evidenceIds":["e1","e3","e4","e6","e7"]}],"quantities":[{"text":"More than 10% of a strip's width or more than 250 m³; more than 500 m³; repairs of at least 250 m³.","evidenceIds":["e2","e3","e7"]}],"limitations":["Research package rq-259c441c50621c0a5d2816fe988c9b71, rq-909e52951776994073f655216f026d05 (flemish-vlarem-ii-1995). Assigned passages p-3743e7c6c9bf6a91ad382c95, p-1b06730cd694f940b59687e3, p-dc5e1941140cc8f0a12fc568, p-a9aad9aa4d7b3081fa194954; context passages p-8100751e23b259d4ece62bb9.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. The Codex consolidation on 9 December 2026 shows the cited versions (arts. 5.18.2.10.1, 5.18.2.10.2, 5.18.2.11.1 and 5.18.2.13.2, from 20 September 2013, and art. 5.18.1.1, from 23 February 2017) as current, with no later or announced version. A Codex consolidation is not the Belgian Official Gazette: the amending decrees published there were not read.","Scope from context passage p-8100751e23b259d4ece62bb9, art. 5.18.1.1 § 1 in the version from 23 February 2017; the rubrics are now quoted from annex 1 (flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03, Codex version from 3 November 2026, one row per table line with cells joined by ' | '; phase 1 found no later Codex version of this part of annex 1). Rubric 18.1 covers 'industriële winning'; an ordinary building excavation is not named in it, but whether a given excavation is classified was not checked. Chapter 5.18 concerns quarries and sand, gravel or clay pits, not ordinary building excavations; the operator is the holder of the extraction permit.","The other assigned 5.18 articles (signage, reference points, extraction method, stacking of topsoil, protective strips, slopes, groundwater, wet extraction near backfills, surface water in backfilled zones) are operating conditions of the extraction permit and were not proposed. Comparable duties for pit filling (chapter 5.60) are in lk-3b414e0a, lk-0d86dee8 and lk-1847805e.","For Flie: only for a company that operates an extraction; an incident record with the volume and the notification times could support the office. Flie must not send the notices or decide that a slip is below a threshold.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-2865ad83-b079-4dd2-a617-bdb2add1c791

- inputSha256: `f5ae213eb0d40d8ea2599ba4289995dca904068336c0675ac9ff39b7a029fd92`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-abe61b33f1ef1f0216e24513 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b941a2d4822eb027685c83ba (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-91ed91276f3e9445e55e6270 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-70db2c298bb113deb83f12f6 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-567b2133b12a2204ce04e989 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b6421ecf9b4749c9fd9549ba (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-a1aaf7f3be5e882467b40352 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-373cbabf766284d31a30f363 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8be5beafe9774b5a31875a07 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2865ad83-b079-4dd2-a617-bdb2add1c791","kind":"amendment","title":"Air environmental quality standards in VLAREM II (art. 2.5.1.1 § 1, as amended by art. 2 of the decree of 1 October 2026, with arts. 27 and 38, 5°, from 11 December 2026): the air standards are those of annexes 2.5.1 and 2.5.3, no longer also annex 2.5.8 (arsenic, cadmium, mercury, nickel and PAHs), which is repealed together with section 2.5.7; annex 2.5.1 (including the asbestos values) and annex 2.5.2 (dust deposition) are not replaced","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-b941a2d4822eb027685c83ba","versionStart":"2026-12-11","quote":"In artikel 2.5.1.1, §1, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, gewijzigd bij de besluiten van de Vlaamse Regering van 18 januari 2002 en 14 januari 2011, wordt de zinsnede “bijlage 2.5.1, 2.5.3 en 2.5.8” vervangen door de zinsnede “bijlage 2.5.1 en 2.5.3”."},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-567b2133b12a2204ce04e989","versionStart":"2026-12-11","quote":"wordt afdeling 2.5.7, die bestaat uit artikel 2.5.7.1 tot en met 2.5.7.4, opgeheven."},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-373cbabf766284d31a30f363","versionStart":"2026-12-11","quote":"In hetzelfde besluit worden de volgende bijlagen opgeheven:"},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-373cbabf766284d31a30f363","versionStart":"2026-12-11","quote":"5° bijlage 2.5.8, ingevoegd bij het besluit van de Vlaamse Regering van 22 december 2006"},{"id":"e5","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-b941a2d4822eb027685c83ba","versionStart":"2026-12-11","quote":"ART 2. (vanaf 2026-12-11)"},{"id":"e6","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"The Flemish Government, amending VLAREM II title II, chapter 2.5 (air).","evidenceIds":["e1"]},"action":{"text":"Replaces 'bijlage 2.5.1, 2.5.3 en 2.5.8' by 'bijlage 2.5.1 en 2.5.3' in art. 2.5.1.1 § 1, repeals section 2.5.7 (arts. 2.5.7.1 to 2.5.7.4) and repeals annex 2.5.8.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"The changes apply from 11 December 2026 (arts. 2 and 42).","evidenceIds":["e5","e6"]}],"limitations":["Annex 2.5.1 and annex 2.5.2 are not among the annexes the decree replaces or repeals (arts. 28 to 38 concern annexes 2.5.3.1 to 2.5.3.16 and 2.5.8 only), and art. 2.5.1.1 §§ 2 and 4 are not amended; this was checked against the whole archived decree, not against a later consolidation. According to the report to the Government (explanatory text, passage p-43bf98e6639f4f14e68e02c7, not law) the content of annex 2.5.8 is taken into annex 2.5.3.","The archived VLAREM II (`flemish-vlarem-ii-1995`) also refers to 'bijlage 2.5.1, 2.5.3 en 2.5.8' in annex 4.4.1 (reference concentrations for the minimum stack height); that reference is not amended by this decree and was not followed up.","Whether the asbestos values of annex 2.5.1 are used in permits or investigations near demolition or asbestos-removal sites was not researched; they are ambient standards, not site limits (see lk-b6d9ee0b-f63f-439e-898a-57c7c49076de).","Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-40607c35-6cd6-4774-9450-860dff434c8e

- inputSha256: `de231ec776f3e74df4a283fd1711929a830ab9ec675a8d39a8f7b6d5d50337b0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-567b2133b12a2204ce04e989 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b6421ecf9b4749c9fd9549ba (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-320cfcfa2d92a60e752a3688 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-1e784e4c92e42ce37f2befa9 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8e4e9c2364a21f1ef45e9a50 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-851fce94a7bf3246faa99108 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-34ff4f1999c948f908f13343 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-cbe3e41d64ed0c33404d98da (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-40607c35-6cd6-4774-9450-860dff434c8e","kind":"threshold","title":"Ambient air limit values for particulate matter (VLAREM II annex 2.5.3.1, as replaced by art. 28 and annex 1 of the decree of 1 October 2026, from 11 December 2026): to be attained by 11 December 2026, PM10 50 µg/m3 daily (at most 35 exceedances a calendar year) and 40 µg/m3 annual, PM2.5 25 µg/m3 annual; to be attained by 1 January 2030, PM10 45 µg/m3 daily (at most 18 exceedances) and 20 µg/m3 annual, PM2.5 25 µg/m3 daily (at most 18 exceedances) and 10 µg/m3 annual; these are ambient standards for zones, not emission or site limits","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-b6421ecf9b4749c9fd9549ba","versionStart":"2026-12-11","quote":"Bijlage 2.5.3.1 van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 december 2016, wordt vervangen door de bijlage die als bijlage 1 bij dit besluit is gevoegd."},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8e4e9c2364a21f1ef45e9a50","versionStart":"2026-12-11","quote":"Tabel 1. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 1 januari 2030 moeten zijn bereikt"},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8e4e9c2364a21f1ef45e9a50","versionStart":"2026-12-11","quote":"PM2,5\n1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 25 μg/m3 overschreden\nkalenderjaar | 10 µg/m³\nPM10\n1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 45 μg/m3 overschreden\nkalenderjaar | 20 μg/m3"},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-851fce94a7bf3246faa99108","versionStart":"2026-12-11","quote":"Tabel 2. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 11 december 2026 moeten zijn bereikt"},{"id":"e5","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-34ff4f1999c948f908f13343","versionStart":"2026-12-11","quote":"PM2,5\nkalenderjaar | 25 µg/m³\nPM10\n1 dag | 50 μg/m3 | mag niet vaker dan 35 keer per kalenderjaar worden overschreden\nkalenderjaar | 40 μg/m3"},{"id":"e6","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-b6421ecf9b4749c9fd9549ba","versionStart":"2026-12-11","quote":"ART 28. (vanaf 2026-12-11)"},{"id":"e7","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"Environmental quality standard for ambient air in the Flemish Region; addressed to the environment and the authorities that assess and manage air quality, not directly to a company.","evidenceIds":["e1"]},"action":{"text":"Sets limit values for the protection of human health for PM10 and PM2.5, in two tables with attainment dates of 11 December 2026 and 1 January 2030.","evidenceIds":["e1","e2","e4"]},"timing":[{"text":"Annex 2.5.3.1 is replaced from 11 December 2026 (arts. 28 and 42).","evidenceIds":["e6","e7"]},{"text":"Table 2 values are to be attained by 11 December 2026; table 1 values by 1 January 2030.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"By 1 January 2030: PM2.5 25 µg/m3 as a daily value not to be exceeded more than 18 times a calendar year and 10 µg/m3 as calendar-year value; PM10 45 µg/m3 daily (at most 18 exceedances) and 20 µg/m3 calendar-year.","evidenceIds":["e2","e3"]},{"text":"By 11 December 2026: PM2.5 25 µg/m3 calendar-year; PM10 50 µg/m3 daily (at most 35 exceedances a calendar year) and 40 µg/m3 calendar-year.","evidenceIds":["e4","e5"]}],"limitations":["These are ambient-air limit values assessed by the Flemish Environment Agency (VMM) at sampling points representative of zones; they are not emission limits for a construction site, yard or crusher and not workplace exposure limits (see the definition of air in lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e). Flie must not compare a site's own dust measurement with them or claim compliance.","The extracted table is flattened (the 2030 daily rows read 'mag niet vaker dan 18 keer per kalenderjaar worden 25 μg/m3 overschreden'); the reading above follows the obvious order of the table. Read the official annex before using any value. Other pollutants in the tables (NO2, SO2, benzene, CO, lead, arsenic, cadmium, nickel, benzo(a)pyrene) and the ozone, critical-level and average-exposure sections were read but not proposed.","The dust-deposition standards of annex 2.5.2 (lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c) and the asbestos standard of annex 2.5.1 (lk-b6d9ee0b-f63f-439e-898a-57c7c49076de) are not replaced by this decree.","Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141

- inputSha256: `dd81122c16893af29963b68aab63398fe8aceedf63ced32715e2ad21e8d5b40e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8be5beafe9774b5a31875a07 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-1e784e4c92e42ce37f2befa9 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8e4e9c2364a21f1ef45e9a50 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141","kind":"amendment","title":"Environmental recognitions (VLAREL, decree of the Flemish Government of 19 November 2010, art. 6, 5°, b), as amended by art. 40 of the decree of 1 October 2026, from 11 December 2026): the reference to the act of 28 December 1964 on combating air pollution is replaced by a reference to title V, chapter 6 and title IX of the decree of 5 April 1995 on general provisions of environmental policy (DABM); the decree changes no recognition category, condition or holder","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-1e784e4c92e42ce37f2befa9","versionStart":"2026-12-11","quote":"ART 40. (vanaf 2026-12-11)"},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-1e784e4c92e42ce37f2befa9","versionStart":"2026-12-11","quote":"In artikel 6, punt 5°, b) van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu"},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-1e784e4c92e42ce37f2befa9","versionStart":"2026-12-11","quote":"wordt de zinsnede “de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door “titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid”."},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"The Flemish Government, amending VLAREL (the Flemish regulation on environmental recognitions).","evidenceIds":["e2"]},"action":{"text":"Replaces, in VLAREL art. 6, 5°, b), the reference to the act of 28 December 1964 on combating air pollution by a reference to title V, chapter 6 and title IX of the DABM.","evidenceIds":["e2","e3"]},"timing":[{"text":"The amended wording applies from 11 December 2026 (arts. 40 and 42).","evidenceIds":["e1","e4"]}],"limitations":["VLAREL is not archived in the repository, so the content of art. 6, 5°, b) (which recognitions it lists, for example those of heating or air-measurement technicians) was not read; this proposition records only the change of the cited legal basis. The report to the Government (explanatory text, passage p-6cdb32b08286d448e887534f, not law) describes title V, chapter 6 of the DABM as the general rules on recognitions and title IX as new.","Title IX of the DABM, referred to in the legal-basis section of the decree as inserted by a decree of 13 May 2026, was not archived or read.","No change to the conditions, validity or holders of any existing recognition follows from this text; whether an existing recognition must be renewed or re-issued was not examined and should not be assumed.","Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","Update, 9 December 2026: VLAREL (`flemish-vlarel-2010`) and the DABM (`flemish-dabm-decree-1995`, including title IX) are now archived; the limitations above that say they were not archived or read are out of date. See the research reports flemish-vlarel-2010-part-a.md, flemish-vlarel-2010-part-b.md and flemish-dabm-decree-1995.md, and lk-e9081024-305b-422d-8f49-63dfcd29dfc4 on how quality standards bind."]}
```

## lk-631d9121-aeec-4d2e-9507-653e896cea07

- inputSha256: `ab5a72b8faf4ec62c93e01ef60e6c23fe889c92d54a5e623be8654b583557391`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-1f4fd8383f69e5caead85efd (context), flemish-vlarel-2010/p-1e03ca8c1abbf1919ae5aab1 (cited), flemish-vlarel-2010/p-1020ee5bc78e63a4e05c73a1 (context), flemish-vlarel-2010/p-21bd34ffd848242345771a15 (context), flemish-vlarel-2010/p-0ae2b8e0962989afd5062595 (cited), flemish-vlarel-2010/p-80346f13bf1ce086400c9e79 (cited), flemish-vlarel-2010/p-13888ca241ecc63a13fc4b9b (context), flemish-vlarel-2010/p-0fc42a4dd171f2650d31fd86 (context), flemish-vlarel-2010/p-b9822e81cd3467c3e96dd8c3 (cited), flemish-vlarel-2010/p-e9b632f7c44936b7caf39f8e (context), flemish-vlarel-2010/p-e00d196c29741582874d3a6e (context), flemish-vlarel-2010/p-83cc2f4d52fb3f634ae36861 (cited), flemish-vlarel-2010/p-d952434149ff1c8eae488079 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-631d9121-aeec-4d2e-9507-653e896cea07","kind":"reference","title":"VLAREL art. 58 and annex 11 (supervision and enforcement): supervision, administrative enforcement and safety measures for VLAREL follow chapters III, IV and VII of title XVI of the DABM, and failure to meet the VLAREL obligations listed in annex 11 (added as annex XXII to the decree of 12 December 2008 implementing DABM title XVI), such as the signing of certificates and reports by the recognised person and a laboratory's statement of which results are covered by its recognition, is an environmental infringement","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-1e03ca8c1abbf1919ae5aab1","versionStart":"2011-01-01","quote":"Voor dit besluit worden het toezicht en de bestuurlijke handhaving uitgeoefend en worden veiligheidsmaatregelen genomen volgens de regels, vermeld in de hoofdstukken III, IV en VII van titel XVI van het decreet Milieubeleid."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-0ae2b8e0962989afd5062595","versionStart":"2011-01-01","quote":"Het niet-voldoen aan de hiernavolgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, wordt beschouwd als een milieu-inbreuk."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-80346f13bf1ce086400c9e79","versionStart":"2011-01-01","quote":"Art. 34, § 4, tweede zin | Die attesten, vaststellingen, verslagen en andere documenten worden ondertekend door de erkende persoon."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-b9822e81cd3467c3e96dd8c3","versionStart":"2011-01-01","quote":"Art. 49 | Op de verslagen en andere documenten die afgeleverd worden door een erkend laboratorium, wordt duidelijk vermeld voor welke uitgevoerde monsternemingen, metingen, beproevingen en analyses het laboratorium erkend is en voor welke niet."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-83cc2f4d52fb3f634ae36861","versionStart":"2011-01-01","quote":"Aan hetzelfde besluit wordt een bijlage XXII toegevoegd, die als bijlage 11 bij dit besluit is gevoegd."}],"actor":{"text":"Supervisors and enforcement authorities under title XVI of the DABM, acting on recognised persons under VLAREL.","evidenceIds":["e1"]},"action":{"text":"Supervise and enforce VLAREL under chapters III, IV and VII of DABM title XVI; non-compliance with the obligations listed in annex 11 counts as an environmental infringement.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Examples of listed obligations: signing of certificates, findings and reports by the recognised person (art. 34, § 4, second sentence) and a recognised laboratory's clear statement on its reports of which samplings, measurements, tests and analyses it is recognised for (art. 49).","evidenceIds":["e3","e4"]}],"timing":[{"text":"Annex 11 was added to the enforcement decree of 12 December 2008 as its annex XXII by VLAREL art. 86, from 1 January 2011.","evidenceIds":["e5"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","Annex 11 reproduces the obligations in their 2011 wording (for example art. 49 without the recognition logo added later). The decree of 12 December 2008 that annex 11 amends has, according to other research in this repository, been followed by an enforcement decree of 23 May 2025; whether annex XXII still applies, or where the list now sits, was not checked and must be verified before relying on it.","The infringement concerns the recognised person, not the company that hires it. Fines and sanctions themselves are in DABM title XVI, which was not read for this proposition.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-7636de61-099b-4f52-96fb-3b1e24fe21b0

- inputSha256: `1c9ca9f264bb523a795d469525b9435e5754665e706a92f7f07ca62c44c4eee9`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-9ffe088b0dabe9653ee292c5 (context), flemish-vlarema-2012/p-129b68193179cc210cde146f (cited), flemish-vlarema-2012/p-68ae0901ea2ed391ada0963e (cited), flemish-vlarema-2012/p-d0a8f25ba6e25c19bc56cb69 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7636de61-099b-4f52-96fb-3b1e24fe21b0","kind":"obligation","title":"VLAREMA art. 5.2.16.2 §§ 1-2 (version from 1 August 2024): the collector, dealer, broker or permitted installation that accepts mixed construction and demolition waste directly from the producer informs each producer individually and demonstrably which fractions must be sorted and never go in a mixed container unless art. 4.3.2 § 5 is met, keeps proof for at least five years, and may not spread wrong information or encourage putting sorted fractions or residual business waste in a mixed construction waste container","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-129b68193179cc210cde146f","versionId":"1512910","versionStart":"2024-08-01","quote":"§1. De inzamelaar, afvalstoffenhandelaar of -makelaar of de vergunde inrichting die rechtstreeks van de afvalstoffenproducent gemengd bouw- en sloopafval aanvaardt informeert de afvalstoffenproducent individueel en aantoonbaar over de fracties die gesorteerd en selectief moeten worden aangeboden conform artikel 4.3.2, §1 en dat die nooit in een recipiënt voor gemengd bouw- en sloopafval mogen worden aangeboden, tenzij aan de voorwaarden van artikel 4.3.2, §5 is voldaan."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-129b68193179cc210cde146f","versionId":"1512910","versionStart":"2024-08-01","quote":"Bewijsstukken over de effectieve informatieverstrekking per afvalstoffenproducent en de inhoud van de informatieverstrekking worden minstens 5 jaar bijgehouden."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-68ae0901ea2ed391ada0963e","versionId":"1512910","versionStart":"2024-08-01","quote":"§2. Het verspreiden van foutieve informatie aan de afvalstoffenproducenten over de sorteerplicht en het aanzetten tot het aanbieden van verplicht selectief aan te bieden fracties of afvalstoffen, inclusief bedrijfsrestafval, die niet onder de definitie vallen van bouw- en sloopafval in overeenstemming met artikel 1.2.1.§2.11°/1 in een recipiënt voor gemengd bouw- en sloopafval is verboden."}],"actor":{"text":"The collector, waste dealer or broker, or the permitted installation, accepting mixed construction and demolition waste directly from the producer.","evidenceIds":["e1"]},"action":{"text":"Informs each producer individually and demonstrably about the fractions that must be sorted and offered separately under art. 4.3.2 § 1 and may never go in a mixed construction and demolition waste container unless art. 4.3.2 § 5 is met.","evidenceIds":["e1"]},"conditions":[{"text":"Giving wrong information on the sorting duty, or encouraging producers to put separately collected fractions or residual business waste that is not construction and demolition waste in a mixed container, is prohibited.","evidenceIds":["e3"]}],"timing":[{"text":"Proof of the information given to each producer, and its content, is kept for at least five years.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 5.2.16.2 is shown in its version 'vanaf 2024-08-01'. Later amendments were not verified.","Duty of the collector, not of the contractor; cited because the information a contractor receives is a source for its own site instructions.","For Flie: the office could keep the collector's sorting instructions as a document on the company or site record.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-7d67a560-96d0-4bf9-847d-2d2765587650

- inputSha256: `dd58f1ece48fb50bcbab3433714349d5e286683b77a2385e9269745cdf38d231`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-838bfd55a70c736453870119 (context), flemish-vlarel-2010/p-703c7f8145ff1a2b35f861e6 (cited), flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (cited), flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (cited), flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (cited), flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (cited), flemish-vlarel-2010/p-f6c6164ef053fcbf5348a2cc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7d67a560-96d0-4bf9-847d-2d2765587650","kind":"deadline","title":"VLAREL art. 55, §§ 1/1, 2/1, 3 and 4 (lapse by law for laboratories and environmental experts, version in force from 1 January 2025 to 31 December 2026): a water laboratory's recognition for a subdomain lapses when the minister no longer sets that subdomain; the recognition of a noise and vibration expert, EIA (MER) expert, safety-report (VR) expert, EIA coordinator or environmental coordinator lapses after two consecutive calendar years without the full continuing training unless the competent division accepts force majeure; a soil remediation expert's recognition lapses after ninety consecutive days without at least one person with the required individual signing authority","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-703c7f8145ff1a2b35f861e6","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"ART. 55. (vanaf 2025-01-01 tot 2026-12-31)"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-a2f55c5bc4aae5cbaf3e09c5","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid."},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-90bb5697c77a526a3d608f02","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning."}],"actor":{"text":"Water laboratories, noise and vibration experts, EIA and safety-report experts, EIA coordinators, environmental coordinators and soil remediation experts recognised under VLAREL.","evidenceIds":["e2","e3","e5","e6"]},"action":{"text":"The recognition lapses by law, without a decision, in the listed cases; the competent division informs the person of the lapse.","evidenceIds":["e2","e3","e5","e7"]},"conditions":[{"text":"A water laboratory's recognition for a subdomain of a package lapses when the minister no longer sets that subdomain.","evidenceIds":["e2"]},{"text":"Experts under art. 6, 1°, c) (noise and vibration), d) (EIA), e) (safety report) and g) (EIA coordinator), and environmental coordinators, lose the recognition after two consecutive calendar years without the total required continuing-training hours.","evidenceIds":["e3"]},{"text":"A soil remediation expert of type 1 or type 2 loses the recognition after ninety consecutive days without at least one person holding the individual signing authority for module 1 or module 2 respectively.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"The training-based lapse does not occur when the competent division decides, on the holder's evidence, that force majeure prevented the training or test; it then sets a new term.","evidenceIds":["e4"]}],"timing":[{"text":"The archived wording applies from 1 January 2025 to 31 December 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Two consecutive calendar years; ninety consecutive days.","evidenceIds":["e3","e5"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","Art. 55, § 1 (lapse on the day the holder reports that it stops using the recognition) and §§ 2, 3 and 3/0 for technicians and airco-energy experts are in lk-86fe1719-b458-4464-8664-3f41dd6c894b; the suspension and lapse for an unpaid supervision fee (§ 2/2) is in lk-47315b62-9bf3-4f48-9df3-9829e368f487 (both from the part A research on VLAREL). §§ 2/3 and 2/4 (refrigeration technicians, flood-certificate experts) and the re-recognition rules for environmental coordinators recognised before 2000 or 2016 were read but not restated.","The removal of the environmental coordinator from § 2/1 from 1 January 2027 matches the removal of the coordinator category by the decree of 1 October 2026 (lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde).","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Successor wording (checked 10 December 2026 in the same saved Codex copy): the art. 55 version from 1 January 2027 (passages p-79cff4229780f473ec515fbb, p-5e66257c3c50671a5a39ea76, p-40af349db8ce4902ccd16f5e, p-92c93f871f810ae9ca235d5a and p-ee65ef8e6b5eb45aab9672b2), whose only changes in the saved copy are that § 2/1 no longer names the environmental coordinator of art. 6, 3°, a) and that the two subparagraphs on re-recognition of environmental coordinators recognised on applications filed before 1 January 2016 or 2000 are no longer under § 2/1 but are still printed, after § 2/2 (corrected by Fable on 10 December 2026: an earlier note said they were gone). From 1 January 2027 the training-based lapse of § 2/1 names only experts under art. 6, 1°, c), d), e) and g) (passage p-40af349db8ce4902ccd16f5e: 'De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.'), so the claims about environmental coordinators end on 31 December 2026; §§ 1/1, 3 and 4 keep the same wording. No successor proposition was written because this proposition was rejected as concerning only laboratories, experts and coordinators a company hires; the removal of the coordinator is also recorded in lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde.","Research proposition rejected by Fable; not legal advice and not an executable rule. It does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-873c04e0-309e-46eb-b0a1-36c541135238

- inputSha256: `9dd3991d492d2520b7b997445b8d4ebdd363036bb32d3e85606756f78c9d8884`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-3be10d6cb087cf87e7b1fed6 (context), flemish-vlarema-2012/p-51e8e7a33a2704ef807559d7 (cited), flemish-vlarema-2012/p-260e8a93758cdd9994ba9218 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-873c04e0-309e-46eb-b0a1-36c541135238","kind":"exception","title":"VLAREMA art. 5.3.3.3 (version from 1 June 2012): rubble from selective construction and demolition work carried out by private individuals without the involvement of a company or contractor may be used as a raw material only in applications of less than 100 tonnes, and art. 2.2.3 then does not apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-51e8e7a33a2704ef807559d7","versionId":"1191455","versionStart":"2012-06-01","quote":"Puin, verkregen bij selectieve bouw- en sloopactiviteiten door particulieren zonder tussenkomst van een bedrijf of aannemer, kan alleen als grondstof in toepassingen van minder dan 100 ton worden gebruikt. Artikel 2.2.3. is in dat geval niet van toepassing."}],"actor":{"text":"Private individuals who carry out selective construction and demolition work themselves, without a company or contractor.","evidenceIds":["e1"]},"action":{"text":"May use the rubble as a raw material only in applications below 100 tonnes.","evidenceIds":["e1"]},"conditions":[{"text":"Only rubble obtained by private individuals without the involvement of a company or contractor; rubble from work involving a contractor is outside this provision.","evidenceIds":["e1"]}],"quantities":[{"text":"Applications of less than 100 tonnes.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.3.3.3 is shown in a single version (Codex version 1191455, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Art. 2.2.3, which the provision disapplies, is shown as '...' (repealed or emptied) in the archived consolidation; the effect of the cross-reference today was not verified.","For a construction company the relevance is negative: rubble from its own work does not benefit from this private-use provision and follows the general rules for raw materials and recycled granulates.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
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

## lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13

- inputSha256: `05655fd86c1cd27c7e23d58dbb326bfd97f521c89739437dff4936d07f1243b7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-373cbabf766284d31a30f363 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8be5beafe9774b5a31875a07 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-1e784e4c92e42ce37f2befa9 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13","kind":"amendment","title":"Maintenance and inspection of central heating appliances (decree of the Flemish Government of 8 December 2006, art. 2, 5°, as amended by art. 39 of the decree of 1 October 2026, from 11 December 2026): the reference to the 2008 environmental enforcement decree and the body supervising the 1964 air-pollution act is replaced by a reference to art. 2, 10° of the Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit); the decree changes no maintenance, inspection or technician duty of the 2006 decree","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8be5beafe9774b5a31875a07","versionStart":"2026-12-11","quote":"In artikel 2, punt 5° van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater"},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8be5beafe9774b5a31875a07","versionStart":"2026-12-11","quote":"wordt de zinsnede “het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die het toezicht uitoefent op de toepassing van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door de zinsnede “artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving”."},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8be5beafe9774b5a31875a07","versionStart":"2026-12-11","quote":"ART 39. (vanaf 2026-12-11)"},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"The Flemish Government, amending the decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water.","evidenceIds":["e1"]},"action":{"text":"Replaces, in art. 2, 5° of that decree, the reference to the decree of 12 December 2008 implementing title XVI of the DABM (the body supervising the act of 28 December 1964 on air pollution) by a reference to art. 2, 10° of the decree of 23 May 2025 on environmental enforcement.","evidenceIds":["e1","e2"]},"timing":[{"text":"The amended wording applies from 11 December 2026, the entry into force of the amending decree (art. 42).","evidenceIds":["e3","e4"]}],"limitations":["The 2006 decree on central heating appliances itself (in particular art. 2, 5°, which is not reproduced) is not archived in the repository: which body or official art. 2, 5° defines, and what art. 2, 10° of the Omgevingshandhavingsbesluit designates, were not verified. The report to the Government (explanatory text, passage p-127c1a9d509b4cecefd595ec, not law) says only that the reference to the Milieuhandhavingsbesluit is replaced because the Omgevingshandhavingsbesluit replaces it from 1 April 2026.","Nothing in the decree of 1 October 2026 changes who may maintain or inspect central heating appliances, the intervals, certificates or technician recognitions; those duties stay in the 2006 decree and VLAREL as they read before, and were not researched here.","Whether the reference was already dead between 1 April 2026 and 11 December 2026 (the period during which, according to the explanatory note, the Omgevingshandhavingsbesluit had replaced the Milieuhandhavingsbesluit) was not examined.","Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","Update after research on 9 December 2026: the 2006 decree is now archived as source flemish-central-heating-maintenance-decree-2006-12-08 (Codex consolidated text, SHA-256 33a9bae6…7b8ab3). Codex shows art. 2 in a version from 1 July 2024 to 10 December 2026 (passage p-106972f6665d7c325021f19f), where 5° defines 'de toezichthouder' by reference to the 2008 decree, and a future version from 11 December 2026 (passage p-d9bec3a37834d84cdc3003e3) where 5° reads 'de toezichthouder, vermeld in artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving'; the other definitions of art. 2 are the same in both versions. This confirms that 5° defines the supervisor to whom certificates and reports are shown; the maintenance, inspection and reporting duties of the decree are proposed in lk-00b63d79-caa6-485a-a2cf-d518d1bc842d, lk-b7107d8b-423a-4a88-afda-413f114f4967, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-4c47150d-5b2b-4beb-81f8-9bb92382c167 and lk-8241c809-f724-46f0-8a9a-80570440fb41. Art. 2, 10° of the Omgevingshandhavingsbesluit itself was not read.","Update, 9 December 2026: the Omgevingshandhavingsbesluit of 23 May 2025 is now archived (`flemish-environmental-enforcement-government-decree-2025-05-23`); see the report flemish-environmental-enforcement-government-decree-2025-05-23.md for its supervisors and annexes. Art. 2, 10° of that decree was not separately researched."]}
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

## lk-ca1577ba-0308-4d5c-8674-02d506ae263e

- inputSha256: `dc04ab70b803d7d74d58b36217791b23312d8b8c04ee6b117e8f46cc17b96059`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-ad351edd343f4f8e3fb97a01 (context), flemish-vlarema-2012/p-a48d98cd438f1abcfb22ec30 (cited), flemish-vlarema-2012/p-a33d2616303882d7ba2c85a6 (context), flemish-vlarema-2012/p-f1db50ba7883f675d626fc35 (context), flemish-vlarema-2012/p-36282197b9cda7561fcdf662 (cited), flemish-vlarema-2012/p-45f7203ee3d5593e383bc1b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ca1577ba-0308-4d5c-8674-02d506ae263e","kind":"obligation","title":"VLAREMA arts. 5.3.8.1 (version from 23 February 2017) and 5.3.8.2 (version from 22 September 2014): a cable or pipe manager that permanently takes a cable or pipe under, on or above the public domain out of service manages it in decreasing priority by reuse of the cable or pipe, reuse of its materials, removal of what is visible in an opened trench, leaving it in place after taking all measures against damage and pollution, or removal; measures follow best available techniques with attention to hazardous properties; the manager informs the public-domain manager of the measures and the term, which for removal may not exceed 36 months after decommissioning unless that manager asks for an extension","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-a48d98cd438f1abcfb22ec30","versionId":"1310328","versionStart":"2017-02-23","quote":"Deze onderafdeling is van toepassing op alle infrastructuur die bestemd is voor de transit, het transport, de transmissie of de distributie van vaste, vloeibare of gasvormige stoffen, energie of informatie, hierna genoemd kabels en leidingen, die zich bevinden onder, op of boven het openbaar domein."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-a48d98cd438f1abcfb22ec30","versionId":"1310328","versionStart":"2017-02-23","quote":"Ze geldt evenwel niet als de kabels of leidingen deel uitmaken van een ingedeelde inrichting of activiteit zoals vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze geldt eveneens niet voor vervoersinstallaties die vallen onder de wet van 12 april 1965 betreffende het vervoer van gasachtige producten en andere, door middel van leidingen."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-36282197b9cda7561fcdf662","versionId":"1249635","versionStart":"2014-09-22","quote":"Met behoud van de toepassing van andere wettelijke bepalingen neemt de kabel- en leidingbeheerder die een kabel of leiding definitief buiten dienst stelt volgens afnemende prioriteit, de volgende initiatieven voor het beheer van die kabel of leiding:\n1° ze hergebruikt de kabel of leiding of delen ervan voor het oorspronkelijke doel of voor een ander doel, eventueel op een andere locatie;\n2° ze hergebruikt de onderscheiden stoffen of materialen waaruit die kabel of leiding bestaat;\n3° ze neemt de kabel of leiding weg die zichtbaar is in de opgebroken sleuf en beheert ze vervolgens volgens de regels die gelden voor het beheer van afvalstoffen;\n4° ze laat de kabel of leiding ter plaatse nadat ze alle nodige maatregelen heeft genomen om schade en verontreiniging ten gevolge van de kabel of leiding of de aanwezigheid ervan te voorkomen;\n5° ze neemt de kabels en leidingen weg wanneer geen van de vorige initiatieven aangewezen is."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-36282197b9cda7561fcdf662","versionId":"1249635","versionStart":"2014-09-22","quote":"Het bepalen van de te nemen maatregelen en de uitvoering ervan gebeurt met toepassing van de best beschikbare technieken. Daarbij houdt men in het bijzonder rekening met de gevaarseigenschappen van de kabels en leidingen of van de stoffen of materialen waaruit ze bestaan, zowel in eigen beheer als in de onmiddellijke nabijheid."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-36282197b9cda7561fcdf662","versionId":"1249635","versionStart":"2014-09-22","quote":"De kabel- en leidingbeheerder informeert de beheerder van het openbaar domein over de initiatieven en maatregelen die overeenkomstig het eerste lid worden genomen en over de termijn waarbinnen die worden uitgevoerd. De termijn mag, als de kabels en leidingen overeenkomstig het eerste lid, 3° en 5° weggenomen worden, niet meer dan 36 maanden bedragen na het definitief buiten dienst stellen van de kabel of leiding, tenzij de openbaar domeinbeheerder verzoekt de termijn te verlengen."}],"actor":{"text":"The cable or pipe manager (kabel- en leidingbeheerder) that permanently takes a cable or pipe out of service.","evidenceIds":["e3"]},"action":{"text":"Choose and carry out the management of the decommissioned cable or pipe in the order of priority, with best available techniques, and inform the public-domain manager of the measures and the term.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Scope: infrastructure for the transit, transport, transmission or distribution of substances, energy or information under, on or above the public domain.","evidenceIds":["e1"]},{"text":"Removal of the cable or pipe visible in an opened trench (3°) is followed by management under the waste rules.","evidenceIds":["e3"]}],"exceptions":[{"text":"Not for cables or pipes that are part of a classified installation or activity, nor for transport installations under the law of 12 April 1965 on transport of gaseous products by pipeline.","evidenceIds":["e2"]}],"timing":[{"text":"Where the cables or pipes are removed under 3° or 5°, the term may not exceed 36 months after permanent decommissioning, unless the public-domain manager asks to extend it.","evidenceIds":["e5"]}],"quantities":[{"text":"36 months.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.3.8.2 is shown in a single version (Codex version 1249635, from 22 September 2014, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified. Art. 5.3.8.1 is shown in its version from 23 February 2017 (Codex version 1310328).","The duty lies with the cable or pipe manager, not with the contractor that opens the trench; a contractor working for a manager may carry out the removal, and the waste it produces then follows the general waste rules. The interplay with the KLIP decree and GIPOD coordination was not examined here.","Flie may record on a utility work order which option the manager chose and the communicated term as the company's own information; it must not decide the priority order itself.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e9081024-305b-422d-8f49-63dfcd29dfc4

- inputSha256: `307e06a96723be5446dd6b5c754d2c528c246e47542149804ee1a2cc2003b9ba`
- dependencyDigests: `{}`
- passages: flemish-dabm-decree-1995/p-593fc883191df73eb8fa9e73 (context), flemish-dabm-decree-1995/p-69a8b96153aa5dc7845964b1 (cited), flemish-dabm-decree-1995/p-5c99aa98c897ba16c4f53659 (context), flemish-dabm-decree-1995/p-bae0fcdf3ef16f734e8ffc04 (context), flemish-dabm-decree-1995/p-81dafd99be0255975f368b79 (cited), flemish-dabm-decree-1995/p-e68143a872cbf8ec79cb7720 (context), flemish-dabm-decree-1995/p-ac6710df1f9fa32ae0dc6373 (context), flemish-dabm-decree-1995/p-eed67b181b85fb55d2ad2501 (cited), flemish-dabm-decree-1995/p-67be1341ee3d5706939f1636 (context), flemish-dabm-decree-1995/p-3a49a2d9e5741f0b96f72a60 (context), flemish-dabm-decree-1995/p-962389b581952e79fff3a6cf (cited), flemish-dabm-decree-1995/p-38040630e4c3320c10889f11 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e9081024-305b-422d-8f49-63dfcd29dfc4","kind":"reference","title":"DABM arts. 2.2.1, 2.2.4 and 5.4.3 § 2 (environmental quality standards): the Flemish Government sets environmental quality standards for parts of the environment as limit values, which may not be exceeded except in force majeure, and guide values, to be reached as far as possible; they bind companies indirectly, because the Government must take them into account when setting general and sectoral environmental conditions, and the regulations setting them determine the measures to keep to them","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-69a8b96153aa5dc7845964b1","quote":"ART. 2.2.1. (vanaf )"},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-81dafd99be0255975f368b79","quote":"Grenswaarden mogen, behoudens in geval van overmacht, niet worden overschreden."},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-81dafd99be0255975f368b79","quote":"Richtwaarden bepalen het milieukwaliteitsniveau dat zoveel mogelijk moet worden bereikt of gehandhaafd."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-eed67b181b85fb55d2ad2501","versionStart":"2017-02-23","quote":"1° de geldende milieukwaliteitsnormen, met inbegrip van de bijzondere milieukwaliteitsnormen;"},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-81dafd99be0255975f368b79","quote":"De in artikel 2.2.1 bedoelde milieukwaliteitsnormen kunnen worden vastgesteld in de vorm van grenswaarden en richtwaarden."},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-eed67b181b85fb55d2ad2501","versionStart":"2017-02-23","quote":"§ 2. Bij de vaststelling van de algemene en sectorale milieuvoorwaarden houdt de Vlaamse Regering rekening met:"},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-962389b581952e79fff3a6cf","versionStart":"2026-12-11","quote":"7° luchtkwaliteitsnormen: de grenswaarden, de streefwaarden, de verplichting om de gemiddelde blootstelling te verminderen, de concentratiedoelstellingen voor gemiddelde blootstelling, de kritieke niveaus, de alarmdrempels, de informatiedrempels en de langetermijndoelstellingen;"}],"actor":{"text":"The Flemish Government, and indirectly operators of classified installations through the environmental conditions and permits that take the standards into account.","evidenceIds":["e1","e6"]},"action":{"text":"Sets environmental quality standards as limit values (not to be exceeded except in force majeure) and guide values (to be reached or maintained as far as possible), and takes the applicable standards into account when setting general and sectoral environmental conditions.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"For air, title IX (from 11 December 2026) defines air-quality standards as limit values, target values, the average-exposure reduction obligation and concentration objectives, critical levels, alert and information thresholds and long-term objectives.","evidenceIds":["e7"]}],"timing":[{"text":"Arts. 2.2.1 and 2.2.4 have no start date in the Codex heading; title IX applies from 11 December 2026.","evidenceIds":["e1","e7"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","The quoted text does not impose a quality standard directly on a company; it binds the Government and permit authorities. A company is bound by emission limits and conditions in VLAREM II and its permit. The air-quality values themselves are in VLAREM II part 2 as amended on 1 October 2026 (see lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e and lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141), not in the DABM.","Ambient-air quality standards are not workplace exposure limits; Flie must not present them as such.","Arts. 2.2.6 and 2.2.7 (measurement, investigation of exceedances and remediation programmes that may require emission reductions from identified sources) were read but not restated; they give duties to the Government, not directly to companies.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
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

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-1e784e4c92e42ce37f2befa9 (cited by lk-0ef33276-41d0-40ab-91b7-fd31debe5504, lk-40607c35-6cd6-4774-9450-860dff434c8e, lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141, lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
ART 40. (vanaf 2026-12-11)
In artikel 6, punt 5°, b) van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, gewijzigd bij de besluiten van de Vlaamse Regering van 1 maart 2013, 18 maart 2016 en 3 mei 2019, wordt de zinsnede “de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door “titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8e4e9c2364a21f1ef45e9a50 (cited by lk-0ef33276-41d0-40ab-91b7-fd31debe5504, lk-40607c35-6cd6-4774-9450-860dff434c8e, lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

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

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c90ed5593e03d4c2b486bac3 (context by lk-0ef33276-41d0-40ab-91b7-fd31debe5504, lk-2865ad83-b079-4dd2-a617-bdb2add1c791, lk-40607c35-6cd6-4774-9450-860dff434c8e, lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141, lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13, lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e)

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

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-045547985e3d7e305a6b281d (cited by lk-0ef33276-41d0-40ab-91b7-fd31debe5504, lk-2865ad83-b079-4dd2-a617-bdb2add1c791, lk-40607c35-6cd6-4774-9450-860dff434c8e, lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141, lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13, lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e)

```text
ART 42. (vanaf 2026-12-11)
Dit besluit treedt in werking op 11 december 2026.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7639db3215d3d9d6563feb16 (context by lk-0ef33276-41d0-40ab-91b7-fd31debe5504, lk-2865ad83-b079-4dd2-a617-bdb2add1c791, lk-40607c35-6cd6-4774-9450-860dff434c8e, lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141, lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13, lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e)

```text
ART 43. (vanaf 2026-12-11)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995 p-6c54e4370f60f4aaef96fcf0 (context by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
ART. 5.18.2.9.3. (vanaf 2013-09-20)
De afstand tussen de bodem van de ontginning en de bovenkant van een dieper gelegen watervoerende laag is minstens gelijk aan de stijghoogte van die watervoerende laag boven de bovenkant ervan, gedeeld door 1,6.
```

### flemish-vlarem-ii-1995 p-3743e7c6c9bf6a91ad382c95 (cited by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
ART. 5.18.2.10.1. (vanaf 2013-09-20)
De exploitant meldt elke dreigende instabiliteit die een gevaar voor de omgeving kan vormen, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen.
De exploitant meldt elk zwaar ongeval of incident en elke effectieve instabiliteit die meer dan 10 % van de breedte van een beschermingsstrook aantast of die een volume van meer dan 250 m3 heeft en waarbij een beschermingsstrook of een opgelegde helling werd aangetast, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen.
```

### flemish-vlarem-ii-1995 p-1b06730cd694f940b59687e3 (cited by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
ART. 5.18.2.10.2. (vanaf 2013-09-20)
In geval van een instabiliteit met een volume van meer dan 500 m3 waarbij een beschermingsstrook of een opgelegde helling werd aangetast, of in geval van een instabiliteit die tot voorbij de helft van een beschermingsstrook reikt, meet de exploitant binnen zeven kalenderdagen de geometrie van de hellingen op. De exploitant bezorgt de opgemeten geometrie samen met een omstandig instabiliteitsrapport binnen negentig kalenderdagen aan de afdeling, bevoegd voor natuurlijke rijkdommen.
Het instabiliteitsrapport vermeldt duidelijk waar er werkzaamheden zijn uitgevoerd op het ogenblik dat de instabiliteit zich voordeed, en bevat verder ten minste de volgende informatie :
1° een fotoreportage;
2° een opmetingsplan van de zone ter hoogte van de instabiliteit, met inbegrip van ten minste drie profielen waaronder de situatie voor en na de instabiliteit, en met vermelding van alle beschikbare informatie uit eerder uitgevoerde grondonderzoeken;
3° gegevens over de productie en de productiewijze;
4° de grondwaterstanden, grondwaterstromingen en uittreding van grondwater;
5° een grondonderzoek, bestaande uit ten minste vier diepsonderingen en ten minste twee peilputten;
6° een inschatting van de oorzaak van de instabiliteit;
7° een stabiliteitsstudie;
8° een voorstel van de te nemen maatregelen en een tijdschema.
```

### flemish-vlarem-ii-1995 p-dc5e1941140cc8f0a12fc568 (cited by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
ART. 5.18.2.11.1. (vanaf 2013-09-20)
De exploitant herstelt beschermingsstroken en opgelegde hellingen die aangetast zijn, zo snel mogelijk.
De exploitant meldt elke herstelling met een volume van ten minste 250 m3 binnen 24 uur per fax, e-mail of brief aan de afdeling, bevoegd voor milieuhandhaving, en aan de afdeling, bevoegd voor natuurlijke rijkdommen.
```

### flemish-vlarem-ii-1995 p-93c9b9b5b4471048e858da67 (context by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
ART. 5.18.2.12.1. (vanaf 2013-09-20)
Bij ontginningen nabij eerder uitgevoerde wederaanvullingen legt de exploitant de hoogst mogelijke voorzichtigheid aan de dag, wegens het verhoogde risico op stabiliteitsproblemen.
```

### flemish-vlarem-ii-1995 p-0fb78314a2090b65b7fb07c7 (context by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
ART. 5.18.2.12.2. (vanaf 2013-09-20)
Natte ontginningen nabij eerder uitgevoerde wederaanvullingen en ontginningen van wederaangevulde gronden zijn alleen toegelaten als de exploitant door middel van een stabiliteitsstudie heeft aangetoond dat ze voldoende veilig zijn.
```

### flemish-vlarem-ii-1995 p-a9aad9aa4d7b3081fa194954 (cited by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
ART. 5.18.2.13.2. (vanaf 2013-09-20)
De exploitant herstelt opgelegde hellingen en bermen die aangetast zijn, zo snel mogelijk.
De exploitant meldt elke herstelling met een volume van ten minste 250 m3 binnen 24 uur per fax, e-mail of brief aan de afdeling, bevoegd voor milieuhandhaving, en aan de afdeling, bevoegd voor natuurlijke rijkdommen.
```

### flemish-vlarem-ii-1995 p-5d35c7a7ffed7d836edd8b74 (context by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
ART. 5.18.2.13.3. (vanaf 2013-09-20)
In wederaangevulde zones en in zones waarin niet meer wordt afgegraven, treft de exploitant de nodige maatregelen om de afvoer van oppervlaktewater op een gecontroleerde wijze via grachten te laten plaatsvinden. In grachten die op bermen of aan de voet van een helling worden aangelegd, brengt de exploitant een afdichting aan om mogelijke erosie en infiltratie van oppervlaktewater zo veel mogelijk te beperken.
In wederaangevulde zones is stagnerend water alleen toegelaten als een bodemafdichting is aangebracht.
```

### flemish-vlarem-ii-1995 p-ae33748ceecb073025a3a684 (context by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
ART. 5.18.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-8100751e23b259d4ece62bb9 (cited by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
§ 1. Dit hoofdstuk is van toepassing op de inrichtingen, vermeld in de rubrieken 18.1, 2°, 18.2, 2°, 18.5 en 18.7 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-18a0470bfda29c51294863cd (context by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
§ 2. Alleen de kadastrale percelen of delen ervan die zowel in de omgevingsvergunning voor stedenbouwkundige handelingen als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgenomen, kunnen ontgonnen worden.
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-3fa0e166a226a0e54c523dab (context by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
17.3.2.3. | 3° | meer dan 50 ton | | | | | 1 | | B | M2 | B*
17.3.3. | oxiderende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS03 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.3. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.3. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.3. | 2° | a) | | meer dan 20 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.3. | 2° | b) | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.3. | 3° | meer dan 50 ton | | | | | 1 | | B | P, M2 | B
17.3.4. | bijtende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS05 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.4. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.4. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.4. | 2° | a) | | meer dan 20 ton tot en met 100 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.4. | 2° | b) | | meer dan 2 ton tot en met 100 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.4. | 3° | meer dan 100 ton | | | | | 1 | | B | M2 | B
17.3.5. | giftige vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS06 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.5. | 1° | a) | 10 kg tot en met 2 ton, als de inrichting volledig is gelegen in industriegebied | | | | 3
17.3.5. | | b) | 10 kg tot en met 200 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 3
17.3.5. | 2° | a) | meer dan 2 ton tot en met 5 ton, als de inrichting volledig is gelegen in industriegebied | | | | 2 | | | | A
17.3.5. | | b) | meer dan 200 kg tot en met 5 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 2 | | | | A
| 3° | meer dan 5 ton | | | | | 1 | G | B | M2 | B
17.3.6. | schadelijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS07 ( ) met een gezamenlijke opslagcapaciteit van:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-5a57bc352109346f6caef774 (cited by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
17.3.6. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.6. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.6. | 2° | a) | | meer dan 20 ton tot en met 100 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.6. | | b) | | meer dan 2 ton tot en met 100 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.6. | 3° | meer dan 100 ton | | | | | 1 | | B | M2 | B
17.3.7. | vloeistoffen en vaste stoffen die op lange termijn gevaarlijk zijn voor de gezondheid opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS08 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.7. | 1° | a) | | 100 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.7. | | b) | | 100 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.7. | 2° | a) | | meer dan 20 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.7. | | b) | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.7. | 3° | meer dan 50 ton | | | | | 1 | G | B | M2 | B
17.3.8. | vloeistoffen en vaste stoffen die gevaarlijk zijn voor het aquatisch milieu opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS09 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.8. | 1° | 100 kg tot en met 2 ton | | | | | 3
17.3.8. | 2° | meer dan 2 ton tot en met 200 ton | | | | | 2 | | | | A
17.3.8. | 3° | meer dan 200 ton | | | | | 1 | | B | M2 | B
17.4. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, en producten, gekenmerkt door gevarenpictogram GHS01, in verpakkingen met een inhoudsvermogen van maximaal 30 liter of 30 kilogram, voor zover de maximale opslag begrepen is tussen 50 kg of 50 l en 5000 kg of 5000 l | | | | | | 3
18. | Ontginningen
18.1. | groeven en graverijen, uitgravingen van de industriële winning van steen, zand, grind, klei en dergelijke met een totale, voor winning bestemde oppervlakte:
18.1. | 1° | kleiner dan 1 ha | | | | | 2 | N,O,W
18.1. | 2° | van 1 ha en meer | | | | | 1 | N,M,O,W | B | M2
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-439a3a24bfd78b059fb5da0b (cited by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
18.2. | turfwinning met een terreinoppervlakte van:
18.2. | 1° | kleiner dan 1 ha | | | | | 2 | N,O,W
18.2. | 2° | van 1 ha en meer | | | | | 1 | N,M,O,W | B | M2
18.3. | winning van mineralen door afbaggering van de zee- of rivierbodem:
| 1° | met een volume van 100.000 m³ per jaar of meer | | | | | 1 | N,M,O,W | N
| 2° | die een aanzienlijke invloed kan hebben op een bijzonder beschermd gebied | | | | | 1 | N,M,O,W | N
18.4. | oppervlakte-installaties van bedrijven voor de winning van ertsen, van bitumineuze schisten en van koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,M,O,W | B | M2
| (Er kan overlapping zijn met rubriek 1.3, 1.5, 16.9, e), en 16.9, f).)
18.5. | dagbouw in de minerale industrie en steenwinning bij een effectief productieareaal van 25 ha of meer | | | | | | 1 | N,M,O,W | A | M1
18.6. | ondergrondse winning van vaste koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond, ondergrondse mijnbouw en aanverwante activiteiten | | | | | | 1 | N,M,O,W | A | M1
18.7. | afgraving van steenkoolterrils | | | | | | 2 | N,O,W
18.8 | Winning, waaronder behandeling ter plaatse, zoals vergruizen, zeven, verrijking en veredeling, van de volgende ertsen op industriële schaal:
18.8 | 1° bauxiet, chroom, kobalt, koper, goud, ijzer, lood, lithium, mangaan, nikkel, palladium, platina, tin, wolfraam en zink | | | | | | 1 | N,M,X | A | M1 | O,S
18.8 | 2° overige ertsen | | | | | | 1 | N | A | M2 | O
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-abe61b33f1ef1f0216e24513 (context by lk-2865ad83-b079-4dd2-a617-bdb2add1c791, lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e)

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

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-b941a2d4822eb027685c83ba (cited by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 2. (vanaf 2026-12-11)
In artikel 2.5.1.1, §1, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, gewijzigd bij de besluiten van de Vlaamse Regering van 18 januari 2002 en 14 januari 2011, wordt de zinsnede “bijlage 2.5.1, 2.5.3 en 2.5.8” vervangen door de zinsnede “bijlage 2.5.1 en 2.5.3”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-91ed91276f3e9445e55e6270 (context by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 3. (vanaf 2026-12-11)
In artikel 2.5.2.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:
“Deze afdeling voorziet in de gedeeltelijke omzetting van Richtlijn 2024/2881 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende de luchtkwaliteit en schonere lucht voor Europa.
Deze afdeling bevat bepalingen inzake luchtkwaliteit die bijdragen tot het terugbrengen van de luchtverontreiniging tot nul, zodat de luchtkwaliteit in Vlaanderen geleidelijk wordt verbeterd tot zij niveaus bereikt die niet langer als schadelijk voor de gezondheid van de mens, de natuurlijke ecosystemen en de biodiversiteit worden beschouwd, zoals bepaald door de beste beschikbare en meest recente wetenschappelijke inzichten, en om zo te helpen uiterlijk in 2050 een gifvrij milieu te verwezenlijken.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-70db2c298bb113deb83f12f6 (context by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 26. (vanaf 2026-12-11)
Er wordt een artikel 2.5.2.5.2 in hetzelfde besluit ingevoegd dat luidt als volgt:
“Art. 2.5.2.5.2. Er wordt voor gezorgd dat de Europese Commissie informatie over de luchtkwaliteit ter beschikking wordt gesteld binnen de vereiste termijn conform de uitvoeringshandelingen, vermeld in artikel 23, §5, van richtlijn (EU) 2024/2881 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende de luchtkwaliteit en schonere lucht voor Europa, en ongeacht de naleving van de gegevenskwaliteitsdoelstellingen voor gegevensdekking, vermeld in punt B van bijlage 2.5.3.5, die bij dit besluit is gevoegd.
Met het oog op de toetsing aan de grenswaarden, de streefwaarden, de verplichtingen om de gemiddelde blootstelling te verminderen en de kritieke niveaus, wordt de informatie, vermeld in het eerste lid, uiterlijk negen maanden na het einde van elk kalenderjaar ter beschikking van de Europese Commissie gesteld. De informatie bevat de volgende elementen:
1° de wijzigingen die dat jaar zijn aangebracht in de lijst en de afbakening van zones of territoriale eenheden voor gemiddelde blootstelling die met toepassing van artikel 2.5.2.1.4. zijn vastgesteld;
2° de lijst van zones en territoriale eenheden voor gemiddelde blootstelling en de beoordeelde niveaus van verontreinigende stoffen;
3° voor zones waarin de niveaus van een of meer verontreinigende stoffen hoger zijn dan de grenswaarden, streefwaarden of kritieke niveaus en voor territoriale eenheden voor gemiddelde blootstelling waar de niveaus van een of meer verontreinigende stoffen hoger zijn dan het niveau dat wordt bepaald door de verplichtingen om de gemiddelde blootstelling te verminderen:
a) de data waarop en de perioden waarin die niveaus zijn geconstateerd;
b) als dat van toepassing is, een beoordeling over de bijdragen aan de beoordeelde niveaus van natuurlijke bronnen en opgewervelde deeltjes nadat in de winter zand en zout op de wegen gestrooid zijn, zoals bezorgd aan de Europese Commissie met toepassing van artikel 2.5.2.3.5 en 2.5.2.3.6.
Er wordt aan de Europese Commissie conform het eerste lid informatie meegedeeld over de geregistreerde niveaus en de duur van de perioden waarin de alarmdrempel of de informatiedrempel is overschreden.
De informatie, vermeld in punt D van bijlage 2.5.3.4, die bij dit besluit is gevoegd, wordt aan de Europese Commissie binnen negentig dagen nadat de Europese Commissie daarom verzocht heeft verstrekt.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-567b2133b12a2204ce04e989 (cited by lk-2865ad83-b079-4dd2-a617-bdb2add1c791, lk-40607c35-6cd6-4774-9450-860dff434c8e)

```text
ART 27. (vanaf 2026-12-11)
In hetzelfde besluit, het laatst gewijzigd bij het ministerieel besluit van 29 april 2025, wordt afdeling 2.5.7, die bestaat uit artikel 2.5.7.1 tot en met 2.5.7.4, opgeheven.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-b6421ecf9b4749c9fd9549ba (cited by lk-2865ad83-b079-4dd2-a617-bdb2add1c791, lk-40607c35-6cd6-4774-9450-860dff434c8e)

```text
ART 28. (vanaf 2026-12-11)
Bijlage 2.5.3.1 van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 december 2016, wordt vervangen door de bijlage die als bijlage 1 bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-a1aaf7f3be5e882467b40352 (context by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 37. (vanaf 2026-12-11)
Bijlage 2.5.3.10 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door de bijlage die als bijlage 10 bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-373cbabf766284d31a30f363 (cited by lk-2865ad83-b079-4dd2-a617-bdb2add1c791, lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
ART 38. (vanaf 2026-12-11)
In hetzelfde besluit worden de volgende bijlagen opgeheven:
1° bijlage 2.5.3.11, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 23
december 2011;
2° bijlage 2.5.3.12, bijlage 5.3.13 en bijlage 2.5.3.14, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011;
3° bijlage 2.5.3.15, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 oktober 2017 en 3 mei 2019;
4° bijlage 2.5.3.16, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011;
5° bijlage 2.5.8, ingevoegd bij het besluit van de Vlaamse Regering van 22 december 2006 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 december 2016, 10 februari 2017 en 28 april 2023.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8be5beafe9774b5a31875a07 (cited by lk-2865ad83-b079-4dd2-a617-bdb2add1c791, lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141, lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
ART 39. (vanaf 2026-12-11)
In artikel 2, punt 5° van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater, vervangen bij het besluit van de Vlaamse Regering van 1 maart 2013 en gewijzigd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt de zinsnede “het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die het toezicht uitoefent op de toepassing van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door de zinsnede “artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving”.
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

### flemish-vlarel-2010 p-1f4fd8383f69e5caead85efd (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
§ 2. De eisen die gesteld worden aan het gebruik van uitrusting en materiaal zijn niet van toepassing op dienstverrichters die gevestigd zijn in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, als de goede kwaliteit van de uit te voeren taken daardoor niet in het gedrang wordt gebracht.
```

### flemish-vlarel-2010 p-1e03ca8c1abbf1919ae5aab1 (cited by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
ART. 58. (vanaf 2011-01-01)
Voor dit besluit worden het toezicht en de bestuurlijke handhaving uitgeoefend en worden veiligheidsmaatregelen genomen volgens de regels, vermeld in de hoofdstukken III, IV en VII van titel XVI van het decreet Milieubeleid.
```

### flemish-vlarel-2010 p-1020ee5bc78e63a4e05c73a1 (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
ART. 59. (vanaf 2011-01-01)
In artikel 1.1.2 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 21 mei 2010, worden onder « afvalwatercontroles » in de definitie « referentiemeetmethode » de woorden « Naast de meetmethoden in het compendium kunnen ook andere meetmethoden worden gebruikt die door de afdeling bevoegd voor erkenningen gelijkwaardig zijn verklaard aan het betrokken laboratorium. Als het laboratorium andere analysemethoden wil gebruiken dan opgenomen in het compendium, moet het de gelijkwaardigheid aantonen. De resultaten van het gelijkwaardigheidsonderzoek worden aan de afdeling bevoegd voor erkenningen en de VITO bezorgd. De afdeling bevoegd voor erkenningen beslist na advies van de VITO of de analysemethode al dan niet gelijkwaardig is en deelt de beslissing mee met een aangetekende brief aan het laboratorium. » opgeheven.
```

### flemish-vlarel-2010 p-21bd34ffd848242345771a15 (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
ART. 106. (vanaf 2011-01-01)
Dit besluit wordt aangehaald als het VLAREL.
```

### flemish-vlarel-2010 p-0ae2b8e0962989afd5062595 (cited by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
ART. 107. (vanaf 2011-01-01)
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid is belast met de uitvoering van dit besluit.
BIJLAGE 5 (vanaf 2011-01-01)
1.1. De academisch gerichte opleidingen en de daarop betrekking hebbende graden in of over de volgende studiegebieden of delen van studiegebieden :
1.1.1. wetenschappen, waarvoor de graden van bachelor en master kunnen worden verleend;
1.1.2. toegepaste wetenschappen, waarvoor de graden van bachelor en master kunnen worden verleend;
1.1.3. toegepaste biologische wetenschappen, waarvoor de graden van bachelor en master kunnen worden verleend.
1.2. De opleidingen en de daarop betrekking hebbende graden in de volgende studiegebieden :
1.2.1. Industriële wetenschappen en technologie, waarvoor :
a) in het hoger professioneel onderwijs de graad van bachelor kan worden verleend;
b) binnen een associatie in het academisch onderwijs de graden van bachelor en master kunnen worden verleend.
BIJLAGE 11 (vanaf 2011-01-01)
« Bijlage XXII
Lijst van de milieu-inbreuken, ter uitvoering van artikel 16.1.2, 1°, f), en artikel 16.4.27, derde lid, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
Enig artikel. Het niet-voldoen aan de hiernavolgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, wordt beschouwd als een milieu-inbreuk.
Artikel | Wettelijke verplichting
```

### flemish-vlarel-2010 p-80346f13bf1ce086400c9e79 (cited by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
Art. 34, § 4, tweede zin | Die attesten, vaststellingen, verslagen en andere documenten worden ondertekend door de erkende persoon.
```

### flemish-vlarel-2010 p-13888ca241ecc63a13fc4b9b (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
Art. 37, 3° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2), houdt een kwaliteitshandboek bij dat minstens de inhoud, vermeld in bijlage 7, bevat.
```

### flemish-vlarel-2010 p-0fc42a4dd171f2650d31fd86 (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
Art. 46, § 2 | Het erkende laboratorium stelt aan de bevoegde personeelsleden van de VITO alle inlichtingen en documenten ter beschikking die ze vragen met betrekking tot de erkenning.
```

### flemish-vlarel-2010 p-b9822e81cd3467c3e96dd8c3 (cited by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
Art. 49 | Op de verslagen en andere documenten die afgeleverd worden door een erkend laboratorium, wordt duidelijk vermeld voor welke uitgevoerde monsternemingen, metingen, beproevingen en analyses het laboratorium erkend is en voor welke niet. De meet- en analyseresultaten worden zodanig uitgedrukt dat toetsing aan de emissiegrenswaarde of norm onmiddellijk mogelijk is.
```

### flemish-vlarel-2010 p-e9b632f7c44936b7caf39f8e (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
Art. 50, tweede zin | Die gegevens blijven gedurende ten minste vijf jaar bewaard en worden ter beschikking gehouden van de afdeling en de VITO.
```

### flemish-vlarel-2010 p-e00d196c29741582874d3a6e (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
ART. 85. (vanaf 2011-01-01)
Bijlage IV, V, VI en de regel met de woorden « artikel 1.3.3.1, 3° » en de woorden « De erkende milieudeskundige moet verder over een kwaliteitshandboek beschikken » van bijlage VII van hetzelfde besluit worden opgeheven.
De regels met de volgende woorden van bijlage IX van hetzelfde besluit worden opgeheven :
19, derde zin | De technicus is ertoe gehouden binnen de 14 kalenderdagen na datum van de beslissing tot intrekking van de erkenning het origineel van zijn erkenningsbewijs ervan aan de afdeling te bezorgen.
20, § 1 | Verplichtingen van een erkende technicus § 1. De erkende technicus verstrekt aan de afdeling of aan de toezichthoudende ambtenaar alle inlichtingen en documenten die gevraagd worden, en toont het materiaal dat hij gebruikt bij het uitvoeren van de keuring, de onderhoudsbeurt of de verwarmingsaudit.
20, § 2 | Verplichtingen van een erkende technicus § 2. De erkende technicus stelt de afdeling binnen een maand per aangetekend schrijven in kennis van elke wijziging in de gegevens die verband houden met zijn erkenning.
21, § 1, tweede zin | Het certificaat wordt opgemaakt volgens het model in bijlage V bij dit besluit.
27, § 1 | Verplichtingen van een erkend opleidingscentrum § 1. Het erkende opleidingscentrum meldt tijdens de erkenningsperiode zonder verwijl elke wijziging in de gegevens die tot de erkenning geleid hebben aan de afdeling.
27, § 2 | Verplichtingen van een erkend opleidingscentrum § 2. Het erkende opleidingscentrum licht de afdeling vooraf en tijdig in over de geplande lessen en examens.
27, § 3 | Verplichtingen van een erkend opleidingscentrum § 3. Het erkende opleidingscentrum deelt de afdeling al de inlichtingen mee en stelt aan de afdeling alle documenten ter beschikking waar ze om vraagt.
```

### flemish-vlarel-2010 p-83cc2f4d52fb3f634ae36861 (cited by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
ART. 86. (vanaf 2011-01-01)
Aan hetzelfde besluit wordt een bijlage XXII toegevoegd, die als bijlage 11 bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-d952434149ff1c8eae488079 (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
ART. 87. (vanaf 2011-01-01)
De volgende regelingen worden opgeheven :
1° het koninklijk besluit van 2 april 1974 houdende de voorwaarden en modaliteiten voor de erkenning van de laboratoria en lichamen die, in het kader van de bestrijding van de geluidshinder, belast zijn met het beproeven van en de controle op apparaten en inrichtingen, gewijzigd bij het koninklijk besluit van 15 april 1977 en de besluiten van de Vlaamse Regering van 12 december 2008 en 29 mei 2009;
2° het besluit van de Vlaamse Regering van 22 maart 1984 tot vaststelling van de voorwaarden voor de erkenning van laboratoria ter uitvoering van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer, gewijzigd bij de besluiten van de Vlaamse Regering van 7 januari 1992, 29 juni 1994 en 29 mei 2009;
3° het besluit van de Vlaamse Regering van 23 maart 1989 houdende organisatie van de milieueffectbeoordeling van bepaalde categorieën van hinderlijke inrichtingen, gewijzigd bij de besluiten van de Vlaamse Regering van 27 april 1994, 25 januari 1995, 24 mei 1995, 4 februari 1997, 10 maart 1998, 23 april 2004, 10 december 2004, 7 maart 2008 en 4 december 2009;
4° het besluit van de Vlaamse Regering van 23 maart 1989 houdende bepaling voor het Vlaamse Gewest van de categorieën van werken en handelingen, andere dan hinderlijke inrichtingen, waarvoor een milieueffectrapport is vereist voor de volledigheid van de aanvraag om bouwvergunning, gewijzigd bij de besluiten van de Vlaamse Regering van 25 januari 1995, 4 februari 1997, 10 maart 1998, 10 december 2004, 7 maart 2008 en 4 december 2009;
5° het besluit van de Vlaamse Regering van 29 juni 1994 tot vaststelling van de voorwaarden voor de erkenning van laboratoria voor wateranalyse, gewijzigd bij de besluiten van de Vlaamse Regering van 23 april 2004 en 7 maart 2008.
```

### flemish-vlarema-2012 p-9ffe088b0dabe9653ee292c5 (context by lk-7636de61-099b-4f52-96fb-3b1e24fe21b0)

```text
De gemeente berekent het bedrag en de voorwaarden van de bijdrage in de kosten van het beheer van huishoudelijk afval te goeder trouw, en houdt rekening met de minima en maxima, opgenomen in bijlage 5.1.4.
De minima en maxima, vermeld in bijlage 5.1.4, worden jaarlijks op 1 januari aangepast op basis van de evolutie van de gezondheidsindex en wel als volgt: elk bedrag wordt vermenigvuldigd met een factor met in de teller de gezondheidsindex die van toepassing was op 1 september van het jaar dat voorafgaat aan het jaar waarin het bedrag wordt gewijzigd, en met in de noemer de gezondheidsindex die van toepassing was op 1 september van het jaar dat voorafgaat aan de vaststelling van het vigerende bedrag. De derde decimaal van het getal dat wordt berekend met de voormelde bewerking, wordt altijd naar boven afgerond. Vervolgens wordt het getal afgerond op twee decimalen na de komma.
```

### flemish-vlarema-2012 p-129b68193179cc210cde146f (cited by lk-7636de61-099b-4f52-96fb-3b1e24fe21b0)

```text
§1. De inzamelaar, afvalstoffenhandelaar of -makelaar of de vergunde inrichting die rechtstreeks van de afvalstoffenproducent gemengd bouw- en sloopafval aanvaardt informeert de afvalstoffenproducent individueel en aantoonbaar over de fracties die gesorteerd en selectief moeten worden aangeboden conform artikel 4.3.2, §1 en dat die nooit in een recipiënt voor gemengd bouw- en sloopafval mogen worden aangeboden, tenzij aan de voorwaarden van artikel 4.3.2, §5 is voldaan.
Bewijsstukken over de effectieve informatieverstrekking per afvalstoffenproducent en de inhoud van de informatieverstrekking worden minstens 5 jaar bijgehouden.
```

### flemish-vlarema-2012 p-68ae0901ea2ed391ada0963e (cited by lk-7636de61-099b-4f52-96fb-3b1e24fe21b0)

```text
§2. Het verspreiden van foutieve informatie aan de afvalstoffenproducenten over de sorteerplicht en het aanzetten tot het aanbieden van verplicht selectief aan te bieden fracties of afvalstoffen, inclusief bedrijfsrestafval, die niet onder de definitie vallen van bouw- en sloopafval in overeenstemming met artikel 1.2.1.§2.11°/1 in een recipiënt voor gemengd bouw- en sloopafval is verboden.
```

### flemish-vlarema-2012 p-d0a8f25ba6e25c19bc56cb69 (context by lk-7636de61-099b-4f52-96fb-3b1e24fe21b0)

```text
Om als certificatie-instelling asbest erkend te worden en de erkenning te behouden, voldoet de organisatie aan de volgende voorwaarden:
1° de organisatie is opgericht in een lidstaat van de Europese Economische Ruimte zonder winstoogmerk;
2° de effectieve leden, de bestuurders, hun vaste vertegenwoordigers en de personen die de organisatie kunnen verbinden, oefenen geen actieve opdracht of mandaat uit voor een bedrijf met asbestactiviteiten, meer bepaald activiteiten inzake expertise en begeleiding, inzake asbestinventarisatie, -beheer, -verwijdering en -analyse;
3° de effectieve leden, de bestuurders, hun vaste vertegenwoordigers en de personen die de organisatie kunnen verbinden, beschikken over burgerlijke en politieke rechten en hebben de laatste vijf jaar voor de aanvraagdatum tot erkenning geen strafrechtelijke veroordeling opgelopen voor overtredingen van de milieu- of arbeidswetgeving met betrekking tot asbest in een lidstaat van de Europese Unie;
4° de organisatie is niet bij een vonnis of arrest dat in kracht van gewijsde is gegaan, veroordeeld voor een misdrijf dat door de aard ervan de beroepsmoraal van de rechtspersoon in kwestie in ernstige mate aantast;
5° de organisatie beschikt over een interne, onafhankelijke beroepscommissie;
6° de organisatie beschikt over een eerstelijns telefonische en digitale helpdesk voor de bij haar aangesloten certificaathouders. Aangesloten certificaathouders zijn de persoonsgecertificeerde asbestdeskundige inventarisatie, vermeld in artikel 5.4.10, derde lid, en de procesgecertificeerde asbestdeskundige inventarisatie, vermeld in artikel 5.4.12;
7° de organisatie beschikt over en werkt volgens een intern kwaliteitshandboek met bijbehorende stukken, dat alle procedures beschrijft van de werking en taken die onder de erkenning vallen en de manier om deze correct en kwaliteitsvol uit te voeren, inclusief klachtenprocedure met klachtenregister omtrent de werking van de organisatie in het kader van het kwaliteitsbeheersysteem;
8° de organisatie beschikt over een digitaal informatiebeheersysteem dat een eenvoudige informatie-uitwisseling mogelijk maakt met de OVAM voor de procedures beschreven in het kwaliteitshandboek. Dat omvat onder meer een actueel gegevensbeheer van de geldige, geschorste of opgeheven certificaten;
9° de organisatie kan een beroep doen op voldoende, gekwalificeerde auditeurs voor de controle op aangesloten persoons- en procesgecertificeerde asbestdeskundigen inventarisatie als vermeld in artikel 5.4.10, derde lid, en in artikel 5.4.12. Onder gekwalificeerde auditeur wordt verstaan iemand die:
a) zelf een geldig persoonscertificaat als asbestdeskundige inventarisatie heeft;
b) ervaring heeft als auditeur of daarvoor een opleiding heeft gevolgd ;
c) kennis heeft van de beoordelingsrichtlijnen voor de audits van de certificaathouders, zoals beschreven in het certificatiereglement voor certificatie-instellingen asbest;
d) relevante werkervaring heeft met de opmaak van asbestinventarissen;
e) ervaring heeft met het uitvoeren van veldwerk voor asbestinventarisaties, in het bijzonder voor het nemen van materiaalmonsters;
10° de organisatie kan een beroep doen op voldoende, gekwalificeerde lesgevers en de faciliteiten voor het geven van de verplichte opleiding aan kandidaat asbestdeskundigen inventarisatie. Onder gekwalificeerde lesgever wordt verstaan iemand die:
a) beschikt over ervaring met lesgeven;
b) relevante werkervaring heeft met de opmaak van asbestinventarissen;
c) ervaring heeft met het uitvoeren van veldwerk voor asbestinventarisaties, in het bijzonder voor het nemen van materiaalmonsters;
d) geslaagd is voor het eindexamen, vermeld in artikel 5.4.10, dat de eindcompetenties toetst;
```

### flemish-vlarel-2010 p-838bfd55a70c736453870119 (context by lk-7d67a560-96d0-4bf9-847d-2d2765587650)

```text
- boorbedrijf
a) voor een eerste discipline | 100 euro
b) per bijkomende discipline | 25 euro
- koeltechnisch bedrijf | 100 euro
- bedrijf voor brandbeveiligingsapparatuur | 100 euro
BIJLAGE 23 (vanaf 2025-03-02)
Bijlage 23. Onderdelen van de opleiding voor de monsternemer, vermeld in artikel 53/1, §6, en 53/2, §6
De opleiding bestaat uit ten minste de volgende onderdelen:
1° een theoretisch onderdeel:
a) de kwaliteitsprocedures en technische procedures van het erkende laboratorium in wiens opdracht de monsternemer monsternames wenst uit te voeren en dit met betrekking tot het nemen van bodemmonsters conform het BOC of het BAM;
b) het VLAREL inzake de registratie als monsternemer;
c) het BAM inzake het nemen van bodemmonsters voor een registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten;
d) het BOC inzake het nemen van bodemmonsters voor een registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
2° een praktisch onderdeel:
a) het correct uitvoeren van een monstername conform het BAM voor een registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten;
b) het correct uitvoeren van een monstername conform het BOC voor een registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
c) de bewaring en het transport van bodemmonsters;
d) de bediening en het onderhoud van alle apparatuur in het kader van monsternames.
```

### flemish-vlarel-2010 p-703c7f8145ff1a2b35f861e6 (cited by lk-7d67a560-96d0-4bf9-847d-2d2765587650)

```text
ART. 55. (vanaf 2025-01-01 tot 2026-12-31)
```

### flemish-vlarel-2010 p-a2f55c5bc4aae5cbaf3e09c5 (cited by lk-7d67a560-96d0-4bf9-847d-2d2765587650)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-4c0e5a6f5f41863bec3dea4a (cited by lk-7d67a560-96d0-4bf9-847d-2d2765587650)

```text
§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :
1° als hij de bijscholing niet heeft gevolgd;
2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.
In dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°.
§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.
In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/3. De erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), vervalt ook als hij niet tijdig slaagt voor het actualisatie-examen.
In het geval, vermeld in het eerste lid, moet de koeltechnicus slagen voor het actualisatie-examen, vermeld in artikel 40/1, 4°, voor de erkenning opnieuw kan worden verleend.
§2/4. De erkenning van een deskundige overstromingsattest als vermeld in artikel 6, 1°, h), vervalt van rechtswege in de volgende gevallen:
1° als de deskundige de bijscholing niet heeft gevolgd. In dat geval toont de deskundige, voor de erkenning opnieuw kan worden verleend, aan dat hij de bijscholing, vermeld in artikel 39/3, 4°, gevolgd heeft.
2° als de deskundige niet meer over de erkenning als keurder, vermeld in artikel 13/3, 2°, beschikt.
```

### flemish-vlarel-2010 p-74af18caec36e0f8648a9ff1 (cited by lk-7d67a560-96d0-4bf9-847d-2d2765587650)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-90bb5697c77a526a3d608f02 (cited by lk-7d67a560-96d0-4bf9-847d-2d2765587650)

```text
§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning.
```

### flemish-vlarel-2010 p-f6c6164ef053fcbf5348a2cc (context by lk-7d67a560-96d0-4bf9-847d-2d2765587650)

```text
ART. 6. (vanaf 2026-01-01 tot 2026-12-10)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarema-2012 p-3be10d6cb087cf87e7b1fed6 (context by lk-873c04e0-309e-46eb-b0a1-36c541135238)

```text
In afwijking van artikel 5.3.1.2, tweede lid, worden gerecycleerde granulaten rechtstreeks en zonder tussenopslag afgevoerd naar de aanwendingslocatie, tenzij voldaan wordt aan de voorwaarden, vermeld in het eenheidsreglement.
```

### flemish-vlarema-2012 p-51e8e7a33a2704ef807559d7 (cited by lk-873c04e0-309e-46eb-b0a1-36c541135238)

```text
Puin, verkregen bij selectieve bouw- en sloopactiviteiten door particulieren zonder tussenkomst van een bedrijf of aannemer, kan alleen als grondstof in toepassingen van minder dan 100 ton worden gebruikt. Artikel 2.2.3. is in dat geval niet van toepassing.
```

### flemish-vlarema-2012 p-260e8a93758cdd9994ba9218 (context by lk-873c04e0-309e-46eb-b0a1-36c541135238)

```text
Rubbergranulaat dat afkomstig is van de recyclage van afvalbanden mag als instrooimateriaal worden gebruikt in kunstgrasvelden onder de voorwaarden, vermeld in deze onderafdeling.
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

### flemish-vlarema-2012 p-ad351edd343f4f8e3fb97a01 (context by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
b) de inzameling en opslag van de recipiënten, vermeld in artikel 5.2.3.3, gebeurt volgens de frequenties, vermeld in artikel 5.2.3.10. De inzamelplaats kan uitsluitend worden ingericht in een gesloten en overdekte, koele opslagruimte. De inzamelplaats is fysiek gescheiden van de inzamelplaats van risicohoudende medische afvalstoffen die niet in aanmerking komen voor decontaminatie en mag buiten risicohoudend medisch afval geen andere opslag omvatten;
c) de inzamelruimte voor te decontamineren risicohoudend medisch afval voldoet aan de voorwaarden voor de opslagplaatsen van risicohoudend medisch afval met als bijkomende voorwaarde dat de inzamelruimte is opgedeeld in een reine en onreine zone om fysiek contact te vermijden tussen gedecontamineerde afvalstoffen en afvalstoffen die nog niet gedecontamineerd zijn.
```

### flemish-vlarema-2012 p-a48d98cd438f1abcfb22ec30 (cited by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
Deze onderafdeling is van toepassing op alle infrastructuur die bestemd is voor de transit, het transport, de transmissie of de distributie van vaste, vloeibare of gasvormige stoffen, energie of informatie, hierna genoemd kabels en leidingen, die zich bevinden onder, op of boven het openbaar domein. Ze geldt evenwel niet als de kabels of leidingen deel uitmaken van een ingedeelde inrichting of activiteit zoals vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze geldt eveneens niet voor vervoersinstallaties die vallen onder de wet van 12 april 1965 betreffende het vervoer van gasachtige producten en andere, door middel van leidingen.
```

### flemish-vlarema-2012 p-a33d2616303882d7ba2c85a6 (context by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
Bijlage 5.2.3.C. Lijst van de risicohoudende medische afvalstoffen die niet in aanmerking komen voor decontaminatie :
1° lichaamsdelen en organen die geïnfecteerd zijn met een infectieziekte waarbij het overdrachtmechanisme onbekend is;
2° gevaarlijke stoffen;
3° chemicaliën die uit gevaarlijke stoffen bestaan of die chemicaliën bevatten als vermeld in de CLP-verordening;
4° cytotoxische en cytostatische geneesmiddelen die nog radioactief zijn.
Al het afval dat vrijkomt bij bewuste vermeerdering van medisch onderzoek, ongeacht herkomst of soort besmetting waarvan het gebruik ingeperkt is volgens inperkingsniveau 3 of 4, moet in de ruimte van ontstaan geïnactiveerd worden, zoals beschreven in de sectorale voorwaarden voor inrichtingen, ingedeeld in rubriek 51 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarema-2012 p-f1db50ba7883f675d626fc35 (context by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
De voorwaarden voor gebruik, vermeld in afdeling 2 van bijlage 2.2, gelden voor het gebruik van grondstoffen als bouwstoffen.
```

### flemish-vlarema-2012 p-36282197b9cda7561fcdf662 (cited by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
Met behoud van de toepassing van andere wettelijke bepalingen neemt de kabel- en leidingbeheerder die een kabel of leiding definitief buiten dienst stelt volgens afnemende prioriteit, de volgende initiatieven voor het beheer van die kabel of leiding:
1° ze hergebruikt de kabel of leiding of delen ervan voor het oorspronkelijke doel of voor een ander doel, eventueel op een andere locatie;
2° ze hergebruikt de onderscheiden stoffen of materialen waaruit die kabel of leiding bestaat;
3° ze neemt de kabel of leiding weg die zichtbaar is in de opgebroken sleuf en beheert ze vervolgens volgens de regels die gelden voor het beheer van afvalstoffen;
4° ze laat de kabel of leiding ter plaatse nadat ze alle nodige maatregelen heeft genomen om schade en verontreiniging ten gevolge van de kabel of leiding of de aanwezigheid ervan te voorkomen;
5° ze neemt de kabels en leidingen weg wanneer geen van de vorige initiatieven aangewezen is.
Het bepalen van de te nemen maatregelen en de uitvoering ervan gebeurt met toepassing van de best beschikbare technieken. Daarbij houdt men in het bijzonder rekening met de gevaarseigenschappen van de kabels en leidingen of van de stoffen of materialen waaruit ze bestaan, zowel in eigen beheer als in de onmiddellijke nabijheid.
De kabel- en leidingbeheerder informeert de beheerder van het openbaar domein over de initiatieven en maatregelen die overeenkomstig het eerste lid worden genomen en over de termijn waarbinnen die worden uitgevoerd. De termijn mag, als de kabels en leidingen overeenkomstig het eerste lid, 3° en 5° weggenomen worden, niet meer dan 36 maanden bedragen na het definitief buiten dienst stellen van de kabel of leiding, tenzij de openbaar domeinbeheerder verzoekt de termijn te verlengen.
```

### flemish-vlarema-2012 p-45f7203ee3d5593e383bc1b0 (context by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
Kabels en leidingen die met toepassing van artikel 5.3.8.2, eerste lid, 4°, ter plaatse worden gelaten, worden geïnventariseerd overeenkomstig het KLIP-decreet van 14 maart 2008.
De kabel- en leidingbeheerder blijft verantwoordelijk voor het beheer van die kabels en leidingen.
```

### flemish-dabm-decree-1995 p-593fc883191df73eb8fa9e73 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
§ 3. De Vlaamse regering kan nadere regels vaststellen in verband met de raadpleging en betrokkenheid van de organen, instellingen en organisaties bedoeld in § 2.
```

### flemish-dabm-decree-1995 p-69a8b96153aa5dc7845964b1 (cited by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
ART. 2.2.1. (vanaf )
De Vlaamse regering stelt ter bescherming van het milieu milieukwaliteitsnormen vast die bepalen aan welke kwaliteitseisen de onderdelen van het milieu moeten voldoen binnen de termijnen die zij bepaalt.
Milieukwaliteitsnormen bepalen de maximaal toelaatbare hoeveelheden verontreinigingsfactoren in de atmosfeer, het water, [het sediment of de biota (ing. decr. 18 juli 2003, art. 75, I: 24 november 2003) ] of de bodem. Zij kunnen ook bepalen welke natuurlijke of andere elementen in het milieu aanwezig moeten zijn met het oog op de bescherming van de ecosystemen en de bevordering van de biologische diversiteit.
```

### flemish-dabm-decree-1995 p-5c99aa98c897ba16c4f53659 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
ART. 2.2.3. (vanaf )
```

### flemish-dabm-decree-1995 p-bae0fcdf3ef16f734e8ffc04 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
§ 4. De Vlaamse regering evalueert en herziet zo nodig op gezette tijden de milieukwaliteitsnormen evenals de gebieden waarvoor bijzondere milieukwaliteitsnormen zijn vastgesteld.
```

### flemish-dabm-decree-1995 p-81dafd99be0255975f368b79 (cited by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
ART. 2.2.4. (vanaf )
De in artikel 2.2.1 bedoelde milieukwaliteitsnormen kunnen worden vastgesteld in de vorm van grenswaarden en richtwaarden.
Grenswaarden mogen, behoudens in geval van overmacht, niet worden overschreden. Onverminderd de overige bepalingen van dit decreet, bepalen de verordeningen die ze vaststellen de maatregelen die door de daartoe aangewezen overheden moeten worden getroffen bij de overschrijding of dreigende overschrijding ervan, teneinde de erdoor beschermde belangen te beveiligen.
Richtwaarden bepalen het milieukwaliteitsniveau dat zoveel mogelijk moet worden bereikt of gehandhaafd.
Grenswaarden en richtwaarden kunnen afzonderlijk of in combinatie worden gehanteerd.
```

### flemish-dabm-decree-1995 p-e68143a872cbf8ec79cb7720 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
ART. 2.2.5. (vanaf )
```

### flemish-dabm-decree-1995 p-ac6710df1f9fa32ae0dc6373 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
§ 1. Bij de vaststelling van de algemene en sectorale milieuvoorwaarden wordt voor een geïntegreerde aanpak gezorgd en wordt een hoog niveau van bescherming van de mens en het milieu gewaarborgd tegen de risico's en de hinder afkomstig van de exploitatie van ingedeelde inrichtingen en activiteiten.
De milieuvoorwaarden, vermeld in het eerste lid, worden op de beste beschikbare technieken gebaseerd. De Vlaamse Regering bepaalt de wijze waarop de beste beschikbare technieken vastgesteld worden.
```

### flemish-dabm-decree-1995 p-eed67b181b85fb55d2ad2501 (cited by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
§ 2. Bij de vaststelling van de algemene en sectorale milieuvoorwaarden houdt de Vlaamse Regering rekening met:
1° de geldende milieukwaliteitsnormen, met inbegrip van de bijzondere milieukwaliteitsnormen;
2° de bestaande toestand van het milieu en van de gezondheid van de mens, voor zover die gezondheid wordt beïnvloed door de toestand van het milieu, telkens voor zover de betrokken inrichtingen en activiteiten hier risico's of hinder voor kunnen veroorzaken;
3° de ligging van de ingedeelde inrichtingen of activiteiten in of nabij gebieden die een bijzondere bescherming behoeven of hindergevoelige objecten;
4° het feit dat de hinder en de risico's afkomstig van de exploitatie van de ingedeelde inrichtingen en activiteiten moeten worden beperkt tot een aanvaardbaar niveau.
```

### flemish-dabm-decree-1995 p-67be1341ee3d5706939f1636 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
§ 3. Met het oog op de bescherming van de mens en het milieu kunnen de milieuvoorwaarden bepalingen bevatten die de toelaatbaarheid van bepaalde ingedeelde inrichtingen en activiteiten in of nabij sommige gebieden of hindergevoelige objecten beperken of verbieden.
```

### flemish-dabm-decree-1995 p-3a49a2d9e5741f0b96f72a60 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
§1. Deze titel voorziet in de gedeeltelijke omzetting van de richtlijn (EU) 2016/2284 van het Europees Parlement en de Raad van 14 december 2016 betreffende de vermindering van de nationale emissies van bepaalde luchtverontreinigende stoffen, tot wijziging van Richtlijn 2003/35/EG en tot intrekking van Richtlijn 2001/81/EG, en van de richtlijn (EU) 2024/2881 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende de luchtkwaliteit en schonere lucht voor Europa (herschikking).
```

### flemish-dabm-decree-1995 p-962389b581952e79fff3a6cf (cited by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
§2. In deze titel wordt verstaan onder:
1° emissieplafond: de emissiereductie die ten minste moet worden bereikt in een vooropgesteld kalenderjaar, weergegeven als een percentage van de totale vrijgekomen emissies tijdens het referentiejaar 2005;
2° emissiereductieprogramma: een programma ter beheersing van de luchtverontreiniging om de vastgelegde emissieplafonds tijdig te behalen;
3° gebied: geografisch afgebakende zone met een verhoogde luchtverontreiniging;
4° gevoelige bevolkingsgroepen en kwetsbare groepen: de bevolkingsgroepen die permanent of tijdelijk gevoeliger of kwetsbaarder zijn voor de gevolgen van luchtverontreiniging dan de gemiddelde bevolking, vanwege specifieke kenmerken die de gevolgen van blootstelling voor de gezondheid groter maken of omdat zij een hogere gevoeligheid of een lagere drempelwaarde voor gezondheidseffecten hebben of minder goed in staat zijn zichzelf te beschermen;
5° kortetermijnactieplan: een plan met noodmaatregelen die op korte termijn moeten worden genomen om het onmiddellijke risico of de duur van de overschrijding van de alarmdrempels te verminderen;
6° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;
7° luchtkwaliteitsnormen: de grenswaarden, de streefwaarden, de verplichting om de gemiddelde blootstelling te verminderen, de concentratiedoelstellingen voor gemiddelde blootstelling, de kritieke niveaus, de alarmdrempels, de informatiedrempels en de langetermijndoelstellingen;
8° luchtkwaliteitsplan: een plan met beleidslijnen en maatregelen om de grenswaarden, streefwaarden of verplichtingen om de gemiddelde blootstelling te verminderen na te leven als die worden overschreden;
9° luchtverontreiniging: de verontreiniging, vermeld in artikel 1.1.2, §1, 5°, van de atmosfeer;
10° routekaart inzake luchtkwaliteit: een luchtkwaliteitsplan dat is vastgesteld vóór het tijdstip waarop aan de grenswaarden en streefwaarden moet worden voldaan, met beleidslijnen en maatregelen om uiterlijk op dat tijdstip aan die grenswaarden en streefwaarden te voldoen;
11° sector: een categorie van economische en maatschappelijke activiteiten die bijdragen aan luchtverontreiniging;
12° verontreinigende stof: een stof die zich in de lucht bevindt en die waarschijnlijk schadelijke gevolgen voor de gezondheid van de mens of het milieu heeft;
13° VMM: de Vlaamse Milieumaatschappij, opgericht bij artikel 10.2.1.
```

### flemish-dabm-decree-1995 p-38040630e4c3320c10889f11 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
ART 9.1.2. (vanaf 2026-12-11)
Deze titel is van toepassing op het luchtbeleid, vermeld in artikel 9.1.3, in het Vlaamse Gewest.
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

