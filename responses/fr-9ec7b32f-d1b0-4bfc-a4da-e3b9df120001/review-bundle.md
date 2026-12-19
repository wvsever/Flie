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
  "seconds": 8.4,
  "detail": "run by the remote factory executor at 593c1a2157b5bd278aa2e423653ee62005c3ff3d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.3,
  "detail": "run by the remote factory executor at 593c1a2157b5bd278aa2e423653ee62005c3ff3d"
 }
]
```

## lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5

- inputSha256: `c4fa35abf06c3b49f734aed5acf22454d3157e53618b6c40eca58515b03af738`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6c54e4370f60f4aaef96fcf0 (context), flemish-vlarem-ii-1995/p-3743e7c6c9bf6a91ad382c95 (cited), flemish-vlarem-ii-1995/p-1b06730cd694f940b59687e3 (cited), flemish-vlarem-ii-1995/p-dc5e1941140cc8f0a12fc568 (cited), flemish-vlarem-ii-1995/p-93c9b9b5b4471048e858da67 (context), flemish-vlarem-ii-1995/p-0fb78314a2090b65b7fb07c7 (context), flemish-vlarem-ii-1995/p-a9aad9aa4d7b3081fa194954 (cited), flemish-vlarem-ii-1995/p-5d35c7a7ffed7d836edd8b74 (context), flemish-vlarem-ii-1995/p-ae33748ceecb073025a3a684 (context), flemish-vlarem-ii-1995/p-8100751e23b259d4ece62bb9 (cited), flemish-vlarem-ii-1995/p-18a0470bfda29c51294863cd (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-3fa0e166a226a0e54c523dab (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-5a57bc352109346f6caef774 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-439a3a24bfd78b059fb5da0b (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5","kind":"obligation","title":"VLAREM II arts. 5.18.2.10.1, 5.18.2.10.2, 5.18.2.11.1 and 5.18.2.13.2, instability in surface mineral extraction: the operator of an extraction under chapter 5.18 reports immediately by fax, e-mail or telephone to the mayor and to the supervisors of the environmental enforcement and natural resources divisions every threatening instability that may endanger the surroundings and every serious accident or incident or actual instability affecting more than 10% of a protective strip's width or exceeding 250 m³ with a protective strip or imposed slope affected; above 500 m³ (or reaching past half a strip) it surveys the slopes within seven calendar days and sends the survey with a detailed instability report within ninety calendar days; affected strips, slopes and berms are repaired as soon as possible and each repair of at least 250 m³ is reported within 24 hours","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3743e7c6c9bf6a91ad382c95","versionStart":"2013-09-20","quote":"De exploitant meldt elke dreigende instabiliteit die een gevaar voor de omgeving kan vormen, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3743e7c6c9bf6a91ad382c95","versionStart":"2013-09-20","quote":"De exploitant meldt elk zwaar ongeval of incident en elke effectieve instabiliteit die meer dan 10 % van de breedte van een beschermingsstrook aantast of die een volume van meer dan 250 m3 heeft en waarbij een beschermingsstrook of een opgelegde helling werd aangetast"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1b06730cd694f940b59687e3","versionStart":"2013-09-20","quote":"In geval van een instabiliteit met een volume van meer dan 500 m3 waarbij een beschermingsstrook of een opgelegde helling werd aangetast, of in geval van een instabiliteit die tot voorbij de helft van een beschermingsstrook reikt, meet de exploitant binnen zeven kalenderdagen de geometrie van de hellingen op."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1b06730cd694f940b59687e3","versionStart":"2013-09-20","quote":"De exploitant bezorgt de opgemeten geometrie samen met een omstandig instabiliteitsrapport binnen negentig kalenderdagen aan de afdeling, bevoegd voor natuurlijke rijkdommen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1b06730cd694f940b59687e3","versionStart":"2013-09-20","quote":"een fotoreportage;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc5e1941140cc8f0a12fc568","versionStart":"2013-09-20","quote":"De exploitant herstelt beschermingsstroken en opgelegde hellingen die aangetast zijn, zo snel mogelijk."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc5e1941140cc8f0a12fc568","versionStart":"2013-09-20","quote":"De exploitant meldt elke herstelling met een volume van ten minste 250 m3 binnen 24 uur per fax, e-mail of brief aan de afdeling, bevoegd voor milieuhandhaving, en aan de afdeling, bevoegd voor natuurlijke rijkdommen."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9aad9aa4d7b3081fa194954","versionStart":"2013-09-20","quote":"De exploitant herstelt opgelegde hellingen en bermen die aangetast zijn, zo snel mogelijk."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8100751e23b259d4ece62bb9","versionStart":"2017-02-23","quote":"Dit hoofdstuk is van toepassing op de inrichtingen, vermeld in de rubrieken 18.1, 2°, 18.2, 2°, 18.5 en 18.7 van de indelingslijst."},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-5a57bc352109346f6caef774","versionId":"1553166","versionStart":"2026-11-03","quote":"18.1. | groeven en graverijen, uitgravingen van de industriële winning van steen, zand, grind, klei en dergelijke met een totale, voor winning bestemde oppervlakte:"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-5a57bc352109346f6caef774","versionId":"1553166","versionStart":"2026-11-03","quote":"18.1. | 2° | van 1 ha en meer | | | | | 1 | N,M,O,W | B | M2"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-439a3a24bfd78b059fb5da0b","versionId":"1553166","versionStart":"2026-11-03","quote":"18.2. | turfwinning met een terreinoppervlakte van:"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-439a3a24bfd78b059fb5da0b","versionId":"1553166","versionStart":"2026-11-03","quote":"18.5. | dagbouw in de minerale industrie en steenwinning bij een effectief productieareaal van 25 ha of meer"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-439a3a24bfd78b059fb5da0b","versionId":"1553166","versionStart":"2026-11-03","quote":"18.7. | afgraving van steenkoolterrils"}],"actor":{"text":"The operator of a surface mineral extraction (rubrics 18.1, 2°, 18.2, 2°, 18.5 and 18.7, VLAREM II chapter 5.18).","evidenceIds":["e1","e9"]},"action":{"text":"Reports instabilities immediately to the mayor and the supervisors, surveys and reports large instabilities, repairs affected protective strips, slopes and berms as soon as possible and reports large repairs.","evidenceIds":["e1","e2","e3","e4","e6","e7","e8"]},"conditions":[{"text":"Scope: rubric 18.1, 2° (quarries and pits, excavations for the industrial extraction of stone, sand, gravel, clay and the like with a total extraction area of 1 ha or more, class 1), rubric 18.2, 2° (peat extraction of 1 ha or more), rubric 18.5 (open-cast mining and stone extraction with an effective production area of 25 ha or more) and rubric 18.7 (excavation of coal spoil heaps).","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Immediate report: a threatening instability that may endanger the surroundings, a serious accident or incident, or an actual instability affecting more than 10% of a protective strip's width or exceeding 250 m³ where a strip or imposed slope was affected.","evidenceIds":["e1","e2"]},{"text":"Survey and report: an instability above 500 m³ affecting a strip or imposed slope, or reaching past half a protective strip; the report contains at least a photo report, a survey plan with three profiles, production data, groundwater data, a soil investigation, the estimated cause, a stability study and proposed measures with a timetable.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Immediately; slope survey within seven calendar days; report within ninety calendar days; repair as soon as possible and repair report within 24 hours.","evidenceIds":["e1","e3","e4","e6","e7"]}],"quantities":[{"text":"More than 10% of a strip's width or more than 250 m³; more than 500 m³; repairs of at least 250 m³.","evidenceIds":["e2","e3","e7"]}],"limitations":["Research package rq-259c441c50621c0a5d2816fe988c9b71, rq-909e52951776994073f655216f026d05 (flemish-vlarem-ii-1995). Assigned passages p-3743e7c6c9bf6a91ad382c95, p-1b06730cd694f940b59687e3, p-dc5e1941140cc8f0a12fc568, p-a9aad9aa4d7b3081fa194954; context passages p-8100751e23b259d4ece62bb9.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. The Codex consolidation on 9 December 2026 shows the cited versions (arts. 5.18.2.10.1, 5.18.2.10.2, 5.18.2.11.1 and 5.18.2.13.2, from 20 September 2013, and art. 5.18.1.1, from 23 February 2017) as current, with no later or announced version. A Codex consolidation is not the Belgian Official Gazette: the amending decrees published there were not read.","Scope from context passage p-8100751e23b259d4ece62bb9, art. 5.18.1.1 § 1 in the version from 23 February 2017; the rubrics are now quoted from annex 1 (flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03, Codex version from 3 November 2026, one row per table line with cells joined by ' | '; phase 1 found no later Codex version of this part of annex 1). Rubric 18.1 covers 'industriële winning'; an ordinary building excavation is not named in it, but whether a given excavation is classified was not checked. Chapter 5.18 concerns quarries and sand, gravel or clay pits, not ordinary building excavations; the operator is the holder of the extraction permit.","The other assigned 5.18 articles (signage, reference points, extraction method, stacking of topsoil, protective strips, slopes, groundwater, wet extraction near backfills, surface water in backfilled zones) are operating conditions of the extraction permit and were not proposed. Comparable duties for pit filling (chapter 5.60) are in lk-3b414e0a, lk-0d86dee8 and lk-1847805e.","For Flie: only for a company that operates an extraction; an incident record with the volume and the notification times could support the office. Flie must not send the notices or decide that a slip is below a threshold.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-60220648-7111-4b3f-9a08-177ee1de28d3

- inputSha256: `3acc5cb53ee61615134c417229d93027ae6e0f5c35b20caec9da2152bc5d3b99`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-167dd16973c32b1952423b53 (context), flemish-vlarem-ii-1995/p-6f775a7b1c80c98cd68b276e (cited), flemish-vlarem-ii-1995/p-f310dbebf20a37d195126ee6 (context), flemish-vlarem-ii-1995/p-92c48c0277048e78c9669cc4 (context), flemish-vlarem-ii-1995/p-8c8f264b015cb7b2bd2c8552 (cited), flemish-vlarem-ii-1995/p-08645563aae154394cb7c3be (context)

```json
{"schemaVersion":"1.1.0","id":"lk-60220648-7111-4b3f-9a08-177ee1de28d3","kind":"reference","title":"VLAREM II art. 5.29.0.12: the storage of scrap metal classified under rubric 29.6 of the classification list must meet the criteria of Regulation (EU) No 333/2011 on when certain types of scrap metal cease to be waste under Directive 2008/98/EC","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f775a7b1c80c98cd68b276e","versionStart":"2013-09-20","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in subru-briek 20.2 en rubriek 29 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c8f264b015cb7b2bd2c8552","versionStart":"2019-10-01","quote":"De opslag van schroot, ingedeeld in rubriek 29.6 van de indelingslijst, moet voldoen aan de criteria, vermeld in verordening (EU) nr. 333/2011 tot vaststelling van criteria die bepalen wanneer bepaalde soorten metaalschroot niet langer als afval worden aangemerkt overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad."}],"actor":{"text":"Operator of a scrap-metal storage classified under rubric 29.6.","evidenceIds":["e1","e2"]},"action":{"text":"Store the scrap in accordance with the criteria of Regulation (EU) No 333/2011.","evidenceIds":["e2"]},"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)' but the archive records no effective dates and holds several historical versions. Force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","The scope article 5.29.0.1 § 1 (archive version 'vanaf 2013-09-20', outside this batch) was read as context. Rubric 29.6 thresholds, and whether a construction or demolition company's metal skips or yard storage fall under it rather than under waste rules, were not checked. Regulation 333/2011 itself was not read; this proposition only records the cross-reference.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000011

- inputSha256: `a0d090ef796732cdc6772469f172d284a77ffbeb8c27b3371ad1df5e920a3465`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-11f2cb39cdf57584964c7aad (context), flemish-vlarem-ii-1995/p-3a10c6297f73ff6c6d3f2a16 (cited), flemish-vlarem-ii-1995/p-1f3aa5cf59605956421f68a5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000011","kind":"obligation","title":"VLAREM archived landfill siting and design","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3a10c6297f73ff6c6d3f2a16","quote":"[§ 1. Een stortplaats moet qua ligging en ontwerp voldoen aan de noodzakelijke voorwaarden ter voorkoming van verontreiniging van bodem, grondwater of oppervlaktewater, alsmede aan de voorwaarden waarmee een doeltreffende opvang van percolaat wordt gewaarborgd in de gevallen en volgens de voorschriften zoals verder voorzien. De bescherming van bodem, grondwater en oppervlaktewater moet gedurende de exploitatiefase worden gewaarborgd door de combinatie van een geologische barrière en een bodemafdichting en gedurende de na-zorgfase of na de sluiting door een combinatie van een geologische barrière en een isolerende deklaag. De geologische barrière wordt bepaald door de geologische en hydrogeologische gesteldheid onder en in de nabijheid van de stortplaats, die een dusdanige retentiecapaciteit moet hebben dat potentieel gevaar voor bodem en grondwater wordt voorkomen."}],"actor":{"text":"Operator or designer of covered landfill.","evidenceIds":["e1"]},"action":{"text":"Site and design landfill to prevent soil and water pollution and ensure effective leachate capture under prescribed cases.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000038

- inputSha256: `f06a8a3792243e0fd3053e6863220ef8a1f7aacecbbfec42fbdc74221b1d9787`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-38b42e13efe236bb00adf26d (context), flemish-vlarem-ii-1995/p-6c0c44f70b638d2bda51e66a (cited), flemish-vlarem-ii-1995/p-d99a6a99e265fb17ef1541c8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000038","kind":"exception","title":"VLAREM archived specific waste installation weighbridge exception","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6c0c44f70b638d2bda51e66a","quote":"§ 1. In afwijking van artikel 5.2.1.2 is geen weegbrug vereist."}],"actor":{"text":"Installation covered by article 5.2.2.11.2.","evidenceIds":["e1"]},"action":{"text":"No weighbridge required by derogation from article 5.2.1.2.","evidenceIds":["e1"]},"conditions":[{"text":"Only the installation within the cited section.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000039

- inputSha256: `2acda45050b552bb4408e08f9519ac6ad63e92da8eef4c2265b98f17591e9abf`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6c0c44f70b638d2bda51e66a (context), flemish-vlarem-ii-1995/p-d99a6a99e265fb17ef1541c8 (cited), flemish-vlarem-ii-1995/p-26b4706558ad9e766113f6a4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000039","kind":"obligation","title":"VLAREM archived specific waste installation work plan","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d99a6a99e265fb17ef1541c8","quote":"§ 2. In afwijking van artikel 5.2.1.3 moet het werk­plan enkel omvatten:\n1° de organisatie van de aanvoer van de afvalstoffen;\n2° de organisatie van de verwerking van de aange­voer­de afvalstoffen;\n3° de organisatie van de afvoer van de afvalstoffen;\n4° de verwerkingswijze van de aangevoerde afval­stoffen indien de inrichting (tijdelijk) buiten werking is;\n5° de maatregelen voor het opvangen van ongewenste neveneffecten en het voorkomen van de hinder."}],"actor":{"text":"Installation covered by article 5.2.2.11.2.","evidenceIds":["e1"]},"action":{"text":"Work plan covers incoming, processing and outgoing waste, downtime handling, and unwanted effects and nuisance measures.","evidenceIds":["e1"]},"conditions":[{"text":"Derogation from general work-plan article 5.2.1.3.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000040

- inputSha256: `8cfda4a448188fffaaec67369a0765f0b15fc7ea5ffa99fc84a4a1facde75df8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d99a6a99e265fb17ef1541c8 (context), flemish-vlarem-ii-1995/p-26b4706558ad9e766113f6a4 (cited), flemish-vlarem-ii-1995/p-ce872b994cf919620b8eee9b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000040","kind":"exception","title":"VLAREM archived specific waste installation sign exception","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-26b4706558ad9e766113f6a4","quote":"§ 3. In afwijking van artikel 5.2.1.5, § 1, moet geen uithangbord worden voorzien. (ing. B.V.R. 19 januari 1999, art. 64, I: 1 mei 1999)]"}],"actor":{"text":"Installation covered by article 5.2.2.11.2.","evidenceIds":["e1"]},"action":{"text":"No sign required by derogation from article 5.2.1.5 §1.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000062

- inputSha256: `8e59aa4bdf3f531d4c3f525528acba9bc7d8bc2e6191aa2c6eb5a2d586cfaddb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-22904489296422b7d89fa577 (context), flemish-vlarem-ii-1995/p-c395c8694dcac9c2a6d46084 (cited), flemish-vlarem-ii-1995/p-cc1edb91d0521585de39fe60 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000062","kind":"exception","title":"VLAREM archived Specific waste installation weighbridge and register","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c395c8694dcac9c2a6d46084","quote":"In afwijking van de algemeen geldende voorwaarden voor inrichtingen voor de verwerking van afvalstoffen, is geen weegbrug vereist en worden in het register enkel ingeschreven de gegevens inzake de afge-voerde afvalstoffen en de ondervonden moeilijkheden en storingen, waarnemingen, metingen en andere inlichtingen betreffende de uitbating van de inrichting."}],"actor":{"text":"Operator of installations covered by this article","evidenceIds":["e1"]},"action":{"text":"Apply the stated weighbridge exemption and restrict the register to specified outgoing waste and operational events.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000063

- inputSha256: `8c964de35fd4e3a26b4f48756e38ff75fb9f1fba62354ff630d475a481f9ecd7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-920af34b715216ac1b42a88e (context), flemish-vlarem-ii-1995/p-c0d6eef07e76494cc1a9a898 (cited), flemish-vlarem-ii-1995/p-11f2cb39cdf57584964c7aad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000063","kind":"exception","title":"VLAREM archived Specific waste facility weighbridge exemption","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c0d6eef07e76494cc1a9a898","quote":"In afwijking van de algemeen geldende voorwaarden voor de verwerking van afvalstoffen, is geen weegbrug vereist. (ing. B.V.R. 12 december 2003, art. 17, I: 13 februari 2004) ]"}],"actor":{"text":"Operator covered by article 5.2.3bis.3.4","evidenceIds":["e1"]},"action":{"text":"Apply the stated weighbridge exemption.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-b33a6ce8-8203-4bbe-9e4e-d2cb26208b6b

- inputSha256: `0b5713290e52c436a04a9d2c9e389d3ce9a64f8149fdd9282c7a551adc95cd3f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2eb6e8be7c288e9ca191e1a6 (context), flemish-vlarem-ii-1995/p-5f9bfe9eec306534bdf863cb (cited), flemish-vlarem-ii-1995/p-76cd56a3df5036d4cf483ffb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b33a6ce8-8203-4bbe-9e4e-d2cb26208b6b","kind":"definition","title":"VLAREM II art. 4.5.6.1 § 1 (version from 23 February 2017): the permitting authority may impose stricter limit values and measurement conditions for the specific noise of class 1 or 2 installations near noise-sensitive institutions (buildings such as homes for the elderly, hospitals and schools) or noise-sensitive zones (in particular residential areas and natural areas of scientific value under the regional or spatial implementation plan, and recognised nature and forest reserves)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5f9bfe9eec306534bdf863cb","versionStart":"2017-02-23","quote":"§ 1. De vergunningverlenende overheid kan strengere grenswaarden en meetomstandigheden opleggen voor het specifieke geluid voortgebracht door inrichtingen van klasse 1 of 2 gelegen in de nabijheid van stiltebehoevende instellingen of zones."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5f9bfe9eec306534bdf863cb","versionStart":"2017-02-23","quote":"1° \"stiltebehoevende instellingen\": gebouwen waar omwille van de functie en het gebruik ervan het geluid in de omgeving steeds moet beperkt worden; dit zijn inzonderheid bejaardentehuizen, ziekenhuizen, scholen en gelijkaardige;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5f9bfe9eec306534bdf863cb","versionStart":"2017-02-23","quote":"2° \"stiltebehoevende zones\": zones waar omwille van de functie ervan het geluid in de omgeving al of niet tijdelijk moet beperkt worden; deze zones omvatten inzonderheid de woongebieden en de natuurgebieden met een wetenschappelijke waarde, volgens het gewestplan of een ruimtelijk uitvoeringsplan, alsook de erkende natuur- en bosreservaten."}],"actor":{"text":"The authority granting the environmental permit for a class 1 or 2 installation.","evidenceIds":["e1"]},"action":{"text":"May impose stricter limit values and measurement conditions for the specific noise of class 1 or 2 installations near noise-sensitive institutions or zones.","evidenceIds":["e1"]},"conditions":[{"text":"Noise-sensitive institutions: buildings where, because of their function and use, ambient noise must always be limited, in particular homes for the elderly, hospitals, schools and similar.","evidenceIds":["e2"]},{"text":"Noise-sensitive zones: zones where noise must be limited, permanently or temporarily, in particular residential areas, natural areas of scientific value under the regional plan or a spatial implementation plan, and recognised nature and forest reserves.","evidenceIds":["e3"]}],"limitations":["Research package rq-84bcdc261bccc1f1243c63e0977202b7 (flemish-vlarem-ii-1995). Assigned passages p-5f9bfe9eec306534bdf863cb.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.5.6.1 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the version of art. 4.5.6.1 quoted here (from 23 February 2017) as current, with no later or future version; the Official Gazette amending decrees were not read, so force rests on Codex alone.","The definitions are given 'for the application of these provisions' (section 4.5.6); they are not a general definition for construction-site noise. The heading passage p-2eb6e8be7c288e9ca191e1a6 holds only the article number.","For Flie: a site or yard near a school, hospital or home for the elderly may carry stricter permit conditions; Flie can show the permit conditions the office records, not derive them.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-caf31c2d-6a7b-4016-8ec8-32297bebc4b7

- inputSha256: `e4f987d30afaacd0db6545cb251ea6d16f08e9b67f0a9ece641a8dc143117412`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-520caf2b9b3d1fac073b4ddb (context), flemish-vlarem-ii-1995/p-5c55f993247e4c3872de6dee (cited), flemish-vlarem-ii-1995/p-ba0b0de9b2f5ff9755e3678c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-caf31c2d-6a7b-4016-8ec8-32297bebc4b7","kind":"prohibition","title":"VLAREM II art. 6.11.1: burning any substance in the open air is prohibited, without prejudice to the Rural Code, the Forest Decree and the Nature Conservation Decree, except for nine listed cases (nature management, own agricultural and landscape plant waste where removal is not possible, phytosanitary need, campfires and patio heaters with dry untreated wood, animal waste with permission, folklore events with municipal permission over 100 m from housing, fire-brigade exercises); none of the listed cases concerns construction or demolition waste","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"Met behoud van de toepassing van het Veldwetboek, het Bosdecreet van 13 juni 1990 en het decreet Natuurbehoud van 21 oktober 1997, is de verbranding in open lucht van welke stoffen ook verboden, behalve als het gaat om :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"5° het verbranden van droog onbehandeld hout bij het maken van een kampvuur;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"8° het verbranden van droog brandbaar materiaal, met uitzondering van afvalstoffen, droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven en de activiteit op een afstand van meer dan 100 meter van bewoning plaatsvindt;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"3° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van het onderhoud van landschapselementen, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;"}],"actor":{"text":"Anyone (no specific actor named).","evidenceIds":["e1"]},"action":{"text":"Do not burn any substance in the open air.","evidenceIds":["e1"]},"exceptions":[{"text":"Nine listed cases, among them plant waste from maintaining landscape elements when removal or on-site processing is not possible, campfires with dry untreated wood and folklore events (not waste) with written municipal permission more than 100 m from housing.","evidenceIds":["e2","e3","e4"]}],"quantities":[{"text":"Folklore fires: more than 100 metres from housing.","evidenceIds":["e3"]}],"limitations":["Duplicate: lk-8b3482fe-06e4-4d6e-8c2c-b8e37fe5b4ad covers the same art. 6.11.1 from the same passage, quotes all nine exceptions and adds the Materials Decree levy. Use that proposition.","That none of the nine exceptions covers construction, demolition or packaging waste on a site is a reading of the full list in the passage, which is quoted only in part here. Waste law (Materials Decree, VLAREMA) may also apply and was not read.","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","Research proposition rejected by Fable, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### flemish-vlarem-ii-1995 p-167dd16973c32b1952423b53 (context by lk-60220648-7111-4b3f-9a08-177ee1de28d3)

```text
ART. 5.29.0.1. (vanaf 2013-09-20)
```

### flemish-vlarem-ii-1995 p-6f775a7b1c80c98cd68b276e (cited by lk-60220648-7111-4b3f-9a08-177ee1de28d3)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in subru-briek 20.2 en rubriek 29 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f310dbebf20a37d195126ee6 (context by lk-60220648-7111-4b3f-9a08-177ee1de28d3)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-92c48c0277048e78c9669cc4 (context by lk-60220648-7111-4b3f-9a08-177ee1de28d3)

```text
ART. 5.29.0.8. (vanaf 2019-10-01)
Met betrekking tot het gladschuren van meta­len, als vermeld in rubriek 29.5.2 van de indelingslijst, dienen de volgende voor­schriften in acht genomen:
Onverminderd de bepalingen van artikel 5.29.0.6., § 1 dienen de slijpste­nen, schijven, viltbekleding en po­lijst­molentjes voor­zien van omhulsels die alleen het voor de arbeid strikt nodig gedeelte onbedekt laten en ver­bon­den zijn met mechani­sche zuigtoestellen van het opvangsysteem.
```

### flemish-vlarem-ii-1995 p-8c8f264b015cb7b2bd2c8552 (cited by lk-60220648-7111-4b3f-9a08-177ee1de28d3)

```text
ART 5.29.0.12. (vanaf 2019-10-01)
De opslag van schroot, ingedeeld in rubriek 29.6 van de indelingslijst, moet voldoen aan de criteria, vermeld in verordening (EU) nr. 333/2011 tot vaststelling van criteria die bepalen wanneer bepaalde soorten metaalschroot niet langer als afval worden aangemerkt overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad.
```

### flemish-vlarem-ii-1995 p-08645563aae154394cb7c3be (context by lk-60220648-7111-4b3f-9a08-177ee1de28d3)

```text
ART. 5.30.1.3. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-11f2cb39cdf57584964c7aad (context by lk-7016b71a-2f4a-42a2-af92-000000000011, lk-7016b71a-2f4a-42a2-af92-000000000063)

```text
ART. 5.2.4.0.2. (vanaf )
[Kosten van het storten
De exploitant draagt er zorg voor dat minimaal de volgende kosten worden aangerekend voor het storten van de afvalstoffen op de stortplaats:
- alle kosten voor de inrichting en de exploitatie van de stortplaats;
- de kosten voor het stellen van de financiële zeker­heid;
- de kosten voor het sluiten en de nazorg. (verv. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001)]
```

### flemish-vlarem-ii-1995 p-3a10c6297f73ff6c6d3f2a16 (cited by lk-7016b71a-2f4a-42a2-af92-000000000011)

```text
ART. 5.2.4.3.1. (vanaf )
[§ 1. Een stortplaats moet qua ligging en ontwerp voldoen aan de noodzakelijke voorwaarden ter voorkoming van verontreiniging van bodem, grondwater of oppervlaktewater, alsmede aan de voorwaarden waarmee een doeltreffende opvang van percolaat wordt gewaarborgd in de gevallen en volgens de voorschriften zoals verder voorzien. De bescherming van bodem, grondwater en oppervlaktewater moet gedurende de exploitatiefase worden gewaarborgd door de combinatie van een geologische barrière en een bodemafdichting en gedurende de na-zorgfase of na de sluiting door een combinatie van een geologische barrière en een isolerende deklaag. De geologische barrière wordt bepaald door de geologische en hydrogeologische gesteldheid onder en in de nabijheid van de stortplaats, die een dusdanige retentiecapaciteit moet hebben dat potentieel gevaar voor bodem en grondwater wordt voorkomen.
```

### flemish-vlarem-ii-1995 p-1f3aa5cf59605956421f68a5 (context by lk-7016b71a-2f4a-42a2-af92-000000000011)

```text
§ 2. Het storten van afvalstoffen mag slechts worden begonnen nadat de toezichthoudende overheid het terrein heeft geïnspecteerd en zich ervan heeft vergewist dat het voldoet aan de desbetreffende voorwaarden van de vergunning. De voormelde vaststellingen worden schriftelijk vastgelegd in het proces-verbaal houdende oplevering van de stortplaats en uitdrukkelijke toelating tot het beginnen van de stortactiviteiten. Een en ander doet op geen enkele wijze af aan de verantwoordelijkheid van de exploitant uit hoofde van de vergunningsvoorwaarden. (verv. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001) ]
```

### flemish-vlarem-ii-1995 p-38b42e13efe236bb00adf26d (context by lk-7016b71a-2f4a-42a2-af92-000000000038)

```text
ART. 5.2.2.11.2. (vanaf )
```

### flemish-vlarem-ii-1995 p-6c0c44f70b638d2bda51e66a (cited by lk-7016b71a-2f4a-42a2-af92-000000000038, lk-7016b71a-2f4a-42a2-af92-000000000039)

```text
§ 1. In afwijking van artikel 5.2.1.2 is geen weegbrug vereist.
```

### flemish-vlarem-ii-1995 p-d99a6a99e265fb17ef1541c8 (cited by lk-7016b71a-2f4a-42a2-af92-000000000038, lk-7016b71a-2f4a-42a2-af92-000000000039, lk-7016b71a-2f4a-42a2-af92-000000000040)

```text
§ 2. In afwijking van artikel 5.2.1.3 moet het werk­plan enkel omvatten:
1° de organisatie van de aanvoer van de afvalstoffen;
2° de organisatie van de verwerking van de aange­voer­de afvalstoffen;
3° de organisatie van de afvoer van de afvalstoffen;
4° de verwerkingswijze van de aangevoerde afval­stoffen indien de inrichting (tijdelijk) buiten werking is;
5° de maatregelen voor het opvangen van ongewenste neveneffecten en het voorkomen van de hinder.
```

### flemish-vlarem-ii-1995 p-26b4706558ad9e766113f6a4 (cited by lk-7016b71a-2f4a-42a2-af92-000000000039, lk-7016b71a-2f4a-42a2-af92-000000000040)

```text
§ 3. In afwijking van artikel 5.2.1.5, § 1, moet geen uithangbord worden voorzien. (ing. B.V.R. 19 januari 1999, art. 64, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-ce872b994cf919620b8eee9b (context by lk-7016b71a-2f4a-42a2-af92-000000000040)

```text
ART. 5.2.3.1.1. (vanaf )
[... (opgeh. BVR 1 juni 1995, art. 5.2.3bis.1.37, I: 28 december 2005)]
```

### flemish-vlarem-ii-1995 p-22904489296422b7d89fa577 (context by lk-7016b71a-2f4a-42a2-af92-000000000062)

```text
ART. 4.8.0.4. (vanaf )
[... (opgeh. B.V.R. 5 december 2003, art. 10.2.1, I: 1 juni 2004) ]
```

### flemish-vlarem-ii-1995 p-c395c8694dcac9c2a6d46084 (cited by lk-7016b71a-2f4a-42a2-af92-000000000062)

```text
ART. 5.2.2.1.2. (vanaf )
In afwijking van de algemeen geldende voorwaarden voor inrichtingen voor de verwerking van afvalstoffen, is geen weegbrug vereist en worden in het register enkel ingeschreven de gegevens inzake de afge-voerde afvalstoffen en de ondervonden moeilijkheden en storingen, waarnemingen, metingen en andere inlichtingen betreffende de uitbating van de inrichting.
```

### flemish-vlarem-ii-1995 p-cc1edb91d0521585de39fe60 (context by lk-7016b71a-2f4a-42a2-af92-000000000062)

```text
ART. 5.2.3bis.2.1. (vanaf )
Deze voorwaarden zijn van toepassing op inrichtingen, ingedeeld volgens rubriek 2.3.4.3 van de indelingslijst. (ing. B.V.R. 12 december 2003, art. 17, I: 13 februari 2004) ]
```

### flemish-vlarem-ii-1995 p-920af34b715216ac1b42a88e (context by lk-7016b71a-2f4a-42a2-af92-000000000063)

```text
ART. 5.2.3bis.3.2. (vanaf )
De exploitant van de installatie treft in samenhang met de aflevering en inontvangst-neming van de krengen alle nodige voorzorgsmaatregelen om negatieve gevolgen voor het milieu, in het bijzonder de verontreiniging van lucht, bodem, oppervlaktewater en grondwater, alsmede stankoverlast en geluidshinder, en directe risico's voor de menselijke gezondheid te voorkomen of, voor zover dat haalbaar is, te beperken. (ing. B.V.R. 12 december 2003, art. 17, I: 13 februari 2004) ]
```

### flemish-vlarem-ii-1995 p-c0d6eef07e76494cc1a9a898 (cited by lk-7016b71a-2f4a-42a2-af92-000000000063)

```text
ART. 5.2.3bis.3.4. (vanaf )
In afwijking van de algemeen geldende voorwaarden voor de verwerking van afvalstoffen, is geen weegbrug vereist. (ing. B.V.R. 12 december 2003, art. 17, I: 13 februari 2004) ]
```

### flemish-vlarem-ii-1995 p-2eb6e8be7c288e9ca191e1a6 (context by lk-b33a6ce8-8203-4bbe-9e4e-d2cb26208b6b)

```text
ART. 4.5.6.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-5f9bfe9eec306534bdf863cb (cited by lk-b33a6ce8-8203-4bbe-9e4e-d2cb26208b6b)

```text
§ 1. De vergunningverlenende overheid kan strengere grenswaarden en meetomstandigheden opleggen voor het specifieke geluid voortgebracht door inrichtingen van klasse 1 of 2 gelegen in de nabijheid van stiltebehoevende instellingen of zones.
Voor de toepassing van deze bepalingen wordt verstaan onder:
1° "stiltebehoevende instellingen": gebouwen waar omwille van de functie en het gebruik ervan het geluid in de omgeving steeds moet beperkt worden; dit zijn inzonderheid bejaardentehuizen, ziekenhuizen, scholen en gelijkaardige;
2° "stiltebehoevende zones": zones waar omwille van de functie ervan het geluid in de omgeving al of niet tijdelijk moet beperkt worden; deze zones omvatten inzonderheid de woongebieden en de natuurgebieden met een wetenschappelijke waarde, volgens het gewestplan of een ruimtelijk uitvoeringsplan, alsook de erkende natuur- en bosreservaten.
```

### flemish-vlarem-ii-1995 p-76cd56a3df5036d4cf483ffb (context by lk-b33a6ce8-8203-4bbe-9e4e-d2cb26208b6b)

```text
§ 2. De grenswaarden, bedoeld in § 1, kunnen ofwel buitenshuis ofwel, in geval van inrichtingen die een gemene muur en/of vloer hebben met bewoonde vertrekken binnenshuis worden opgelegd en dit zowel voor overdag, 's avonds als 's nachts.
```

### flemish-vlarem-ii-1995 p-520caf2b9b3d1fac073b4ddb (context by lk-caf31c2d-6a7b-4016-8ec8-32297bebc4b7)

```text
ART 6.8.5.1. (vanaf 2016-09-05)
De terugwinning van gefluoreerde broeikasgassen uit klimaatregelingsapparatuur in motorvoertuigen die onder het toepassingsgebied, vermeld in artikel 1 van verordening (EG) nr. 307/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen voor opleidingsprogramma's en de voorwaarden voor wederzijdse erkenning van opleidingsgetuigschriften voor personeel op het gebied van bepaalde gefluoreerde broeikasgassen bevattende klimaatregelingssystemen in bepaalde motorvoertuigen, vallen, mag alleen uitgevoerd worden door een erkende technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i), van het VLAREL.
Het eerste lid is niet van toepassing op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen als vermeld in artikel 17/5, 2°, van het VLAREL, op voorwaarde dat de terugwinning uitgevoerd wordt onder toezicht van een erkende technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
```

### flemish-vlarem-ii-1995 p-5c55f993247e4c3872de6dee (cited by lk-caf31c2d-6a7b-4016-8ec8-32297bebc4b7)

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

### flemish-vlarem-ii-1995 p-ba0b0de9b2f5ff9755e3678c (context by lk-caf31c2d-6a7b-4016-8ec8-32297bebc4b7)

```text
ART 6.12.1. (vanaf 2016-09-05)
Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer.
```

