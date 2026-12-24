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
  "seconds": 12.6,
  "detail": "run by the remote factory executor at 0743492453f8c94287aad392ea9893963c451736"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at 0743492453f8c94287aad392ea9893963c451736"
 }
]
```

## lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1

- inputSha256: `d303b2236e27e1ad95c47594a8468edb10598cf840e7656020863cb6071679fe`
- dependencyDigests: `{"lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5": "272ddab096122686430517e4cccf096e6774bd89aeb83664cfd64e760376a3e2"}`
- passages: flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (context), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (cited), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (context), flemish-vlarem-ii-1995/p-1c7e271f764e626da1757b8b (context), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (cited), flemish-vlarem-ii-1995/p-1c168efe819523938ba2b3a0 (context), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (context), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (cited), flemish-vlarem-ii-1995/p-38d0ed5c817b306df9cbf997 (context), flemish-vlarem-ii-1995/p-477abe92d5c5e8c01d510586 (context), flemish-vlarem-ii-1995/p-3db6330df5d8a3ab65656449 (cited), flemish-vlarem-ii-1995/p-f49ea190a66ab053235f03ab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1","kind":"deadline","title":"VLAREM II art. 5.6.1.2.11 § 3 and art. 5.17.4.2.11 § 4 (existing underground tanks, versions from 1 January 2025): the first general inspection of art. 5.6.1.2.8 § 2 or 5.17.4.2.8 § 2 was due by dates depending on location (inside or outside water-catchment areas or protection zones), class and, for dangerous liquids, group, between 1 August 1997 and 1 August 2000 for flammable liquids and between 1 August 1997 and 1 January 2003 for dangerous liquids (for heating gas-oil or fuel-oil tanks of rubric 17.3.2.1.1, 1°, before 1 August 2002); by the same dates a corrosivity investigation was due for buried metal tanks with an individual capacity from 10,000 l (flammable liquids) or from 5,000 l, or 10,000 l for group 2 (dangerous liquids), and their pipes, if single-walled, double-walled within a water-catchment area or protection zone type I or II, or double-walled near electrical conductors with significant stray currents; from the first general inspection, periodic inspections follow arts. 5.6.1.2.8-5.6.1.2.9 or 5.17.4.2.8-5.17.4.2.9","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76b9ca247a2b39a0f7d2e1a3","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.11. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4f21627c46eacc47da6b28","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.11. (vanaf 2025-01-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e58056b7286e2a3a785795fe","versionStart":"2025-01-01","quote":"§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging en de klasse."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e58056b7286e2a3a785795fe","versionStart":"2025-01-01","quote":"Brandbare vloeistoffen | 1, 2 | 1 augustus 1997 | 1 augustus 1999\nBrandbare vloeistoffen | 3 | 1 augustus 1998 | 1 augustus 2000"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e58056b7286e2a3a785795fe","versionStart":"2025-01-01","quote":"In afwachting van dit algemeen onderzoek mogen de houders in werking worden gehouden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e58056b7286e2a3a785795fe","versionStart":"2025-01-01","quote":"Voor dezelfde data wordt een corrosiviteitsonderzoek overeenkomstig artikel 5.6.1.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 10.000 l evenals de leidingen die erbij horen:\n1° enkelwandige houders;\n2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;\n3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e58056b7286e2a3a785795fe","versionStart":"2025-01-01","quote":"Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.6.1.2.8 en 5.6.1.2.9."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3db6330df5d8a3ab65656449","versionStart":"2025-01-01","quote":"§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging, de aard van de opgeslagen vloeistof en de klasse:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3db6330df5d8a3ab65656449","versionStart":"2025-01-01","quote":"Gevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1997 | 1 augustus 1999\nGevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1997 | 1 augustus 1999\nGevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1998 | 1 augustus 2000\nGevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2002 | 1 januari 2003"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3db6330df5d8a3ab65656449","versionStart":"2025-01-01","quote":"Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:\n1° enkelwandige houders;\n2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;\n3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3db6330df5d8a3ab65656449","versionStart":"2025-01-01","quote":"Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.2.8 en 5.17.4.2.9."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3db6330df5d8a3ab65656449","versionStart":"2025-01-01","quote":"In afwijking van het eerste en derde lid, worden voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, van de indelingslijst en bestemd zijn voor de verwarming van gebouwen, het algemeen onderzoek en het corrosiviteitsonderzoek of in vervanging de controlemethode zoals beschreven in artikel 5.17.4.2.8,§3, een eerste maal uitgevoerd vóór 1 augustus 2002."}],"actor":{"text":"The operator of an existing underground tank for flammable liquids (chapter 5.6) or dangerous liquids (section 5.17.4).","evidenceIds":["e3","e8"]},"action":{"text":"Has the first general inspection and, for the listed buried metal tanks and their pipes, the corrosivity investigation carried out by the dates in the tables, and from then on the periodic inspections.","evidenceIds":["e3","e6","e7","e8","e10","e11"]},"conditions":[{"text":"Flammable liquids (art. 5.6.1.2.11 § 3): classes 1 and 2 by 1 August 1997 inside and 1 August 1999 outside water-catchment areas or protection zones; class 3 by 1 August 1998 inside and 1 August 2000 outside.","evidenceIds":["e4"]},{"text":"Dangerous liquids (art. 5.17.4.2.11 § 4): group 1 (classes 1-3) and group 2 (classes 1-2) by 1 August 1997 inside and 1 August 1999 outside; group 2 class 3 by 1 August 1998 inside and 1 August 2000 outside; group 3 (classes 1-3) by 1 January 2002 inside and 1 January 2003 outside.","evidenceIds":["e9"]},{"text":"Corrosivity investigation (under art. 5.6.1.2.4 § 3 or 5.17.4.2.4 § 3), by the same dates, for buried metal tanks with an individual capacity from 10,000 l (flammable liquids) or from 5,000 l, or from 10,000 l for group 2 (dangerous liquids), and their pipes: single-walled tanks; double-walled tanks within a water-catchment area or protection zone type I or II; double-walled tanks near electrical conductors where significant stray currents may occur.","evidenceIds":["e6","e10"]},{"text":"For flammable liquids the tanks may be kept in operation pending the first general inspection.","evidenceIds":["e5"]}],"exceptions":[{"text":"By derogation, for existing gas-oil or fuel-oil tanks under rubric 17.3.2.1.1, 1°, intended for heating buildings, the general inspection and the corrosivity investigation, or instead the control method of art. 5.17.4.2.8 § 3, were first due before 1 August 2002.","evidenceIds":["e12"]}],"timing":[{"text":"First general inspection and corrosivity investigation by the dates in the tables (1 August 1997 to 1 January 2003; before 1 August 2002 for heating gas-oil or fuel-oil tanks); periodic inspections from the date of the first general inspection under arts. 5.6.1.2.8-5.6.1.2.9 or 5.17.4.2.8-5.17.4.2.9.","evidenceIds":["e4","e9","e6","e10","e7","e11","e12"]},{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Corrosivity investigation from an individual capacity of 10,000 l (flammable liquids) or 5,000 l, or 10,000 l for group 2 (dangerous liquids).","evidenceIds":["e6","e10"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…); arts. 5.6.1.2.11 and 5.17.4.2.11 are shown in the version 'vanaf 2025-01-01'. Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both as '01/01/2025 - ...' (no end date, no later or future version) and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","The rules for existing tanks are split into lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5 (definition), lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a (exemption from distance, prohibition, construction and installation rules, with the replacement rule), lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1 (first general inspection, corrosivity investigation, periodic inspections) and lk-b380981e-24ca-42cd-a683-95e77faaf170 (retrofit of overfill protection, leak detection and cathodic protection); the leak-detection exemptions of art. 5.6.1.2.11 § 5 and art. 5.17.4.2.11 § 6 are in lk-da869569-47a9-4349-a4ba-d0e85838fd20.","All first-inspection dates lie in the past; the periodic inspections of arts. 5.6.1.2.8-5.6.1.2.9 and 5.17.4.2.8-5.17.4.2.9 and the corrosivity method of arts. 5.6.1.2.4 § 3 and 5.17.4.2.4 § 3 are not described here. The general and periodic inspections alone do not show that the corrosivity investigation was done.","For Flie: the office may keep the date of the last inspection certificate as a reminder; Flie must not decide that a tank's inspections are in order.","LR5 improvement 2026-12-23: split from the compound record lk-45e3b5d9-db66-4fba-8950-92ca394f8299, which a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c) and two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined a definition, an exemption and inspection duties and omitted the corrosivity investigation, the retrofit duties and the replacement rule; this record states the first general inspection deadlines, the corrosivity investigation and the move to periodic inspections. The parallel provisions of chapter 5.6 and section 5.17.4 are kept together with their differences stated. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-29312abc7e2d9c96e7ea0a32), the currency limitation now relies on the archived Codex consolidation of 13 December 2026, which lists arts. 5.6.1.2.11 and 5.17.4.2.11 in the version from 1 January 2025 with no end date.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-45e3b5d9-db66-4fba-8950-92ca394f8299","evidenceIds":["e3"],"note":"Atomic successor: first general inspection, corrosivity investigation and periodic inspections of existing tanks."},{"type":"DEPENDS_ON","target":"lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5","evidenceIds":["e3","e8"],"note":"'Bestaande houders' are defined in § 1 (and, for group 3, § 2) of the same articles."}]}
```

## lk-1ee584bf-f506-4d8d-b82e-e96a41fc7d87

- inputSha256: `372027248c293ac6e14319864a80dcdd4f17f8377029eb1b4a2f50bac5b8e952`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-099eb7ec7d377d3a1f246522 (context), flemish-vlarem-ii-1995/p-243232e6ddf8b41cee082a2c (cited), flemish-vlarem-ii-1995/p-73bf616f1d909c1f1b2e9231 (cited), flemish-vlarem-ii-1995/p-a732b6a0e8dee6ec7d6c2189 (context), flemish-vlarem-ii-1995/p-8a9c05863872fd03c8cd9894 (cited), flemish-vlarem-ii-1995/p-d3888da469f4e3be5b7c1329 (cited), flemish-vlarem-ii-1995/p-e445e7821cb9408b55597320 (context), flemish-vlarem-ii-1995/p-33d30e0258ba99e1d11f7d37 (context), flemish-vlarem-ii-1995/p-72266b342b6e3c5927225b00 (cited), flemish-vlarem-ii-1995/p-2f93e72319af4fe25d235fa4 (cited), flemish-vlarem-ii-1995/p-da13fe2138ddc642a311ed9d (cited), flemish-vlarem-ii-1995/p-97bec8d205a23630325cd0a6 (cited), flemish-vlarem-ii-1995/p-7ab08eeb4a18321553821fce (context), flemish-vlarem-ii-1995/p-b8685eeb55de17fb2d2ed40d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ee584bf-f506-4d8d-b82e-e96a41fc7d87","kind":"obligation","title":"VLAREM II art. 5.17.3.1.6 § 1, 5°, and art. 5.16.1.6 § 1, 5° (installation pipes for gases, installations placed after 1 January 2009): the necessary measures are taken to prevent a pressure in the liquid-phase pipes that exceeds the pipe's PS by more than 20%; the environmental expert in the discipline tanks for gases or dangerous substances may allow other measures to prevent overpressure from causing an unsafe situation","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-243232e6ddf8b41cee082a2c","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.6. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a9c05863872fd03c8cd9894","versionStart":"2014-10-04","quote":"ART. 5.16.1.6. (vanaf 2014-10-04)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"§1. Voor de installatieleidingen voor gevaarlijke gassen gelden de volgende voorschriften:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3888da469f4e3be5b7c1329","versionStart":"2014-10-04","quote":"§ 1. Voor de installatieleidingen voor samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen gelden de volgende voorschriften :"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-72266b342b6e3c5927225b00","versionStart":"2015-06-01","quote":"§3. Wat betreft de pijpleidingen en slangen voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan bij opslagplaatsen voor deze gassen in vaste ongekoelde houders, worden, voor de elementen in contact met het ontspannen gas, de bovenstaande bepalingen en artikel 5.17.3.1.7 echter vervangen door de norm NBN D 51-006 “Binnenleidingen voor commercieel butaan of propaan in gasfase op een werkdruk van maximum 5 bar en plaatsing van de verbruikstoestellen”."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da13fe2138ddc642a311ed9d","versionStart":"2014-10-04","quote":"§ 3. Wat betreft de pijpleidingen en slangen voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan bij opslagplaatsen voor deze gassen in vaste ongekoelde houders, worden, voor de elementen in contact met het ontspannen gas, de bovenstaande bepalingen en de bepalingen van artikel 5.16.1.7 echter vervangen door de norm NBN D 51-006 « Binnenleidingen voor commercieel butaan of propaan in gasfase op een werkdruk van maximum 5 bar en plaatsing van de verbruikstoestellen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f93e72319af4fe25d235fa4","versionStart":"2015-06-01","quote":"§4. Paragraaf 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-97bec8d205a23630325cd0a6","versionStart":"2014-10-04","quote":"§ 4. De bepalingen van de paragrafen 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"5° de nodige maatregelen zijn getroffen om te voorkomen dat in de leidingen van de vloeibare fase een druk zou kunnen ontstaan die de druk PS van de leiding met meer dan 20 % overtreft;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3888da469f4e3be5b7c1329","versionStart":"2014-10-04","quote":"5° de nodige maatregelen zijn getroffen om te voorkomen dat in de leidingen van de vloeibare fase een druk zou kunnen ontstaan die de druk PS van de leiding met meer dan 20 % overtreft;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"De milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen kan andere maatregelen toestaan om te beletten dat overdrukken een onveilige toestand veroorzaken."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3888da469f4e3be5b7c1329","versionStart":"2014-10-04","quote":"De milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen kan andere maatregelen toestaan om te beletten dat overdrukken een onveilige toestand veroorzaken."}],"actor":{"text":"The operator of a store of dangerous gases (section 5.17.3) or of an installation under chapter 5.16, for its liquid-phase installation pipes.","evidenceIds":["e3","e4"]},"action":{"text":"Takes the necessary measures to prevent a pressure in the liquid-phase pipes of more than 20% above the pipe's PS.","evidenceIds":["e9","e10"]},"conditions":[{"text":"Paragraphs 1 to 3 of both articles apply to installations placed after 1 January 2009 (§ 4).","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"The environmental expert in the discipline tanks for gases or dangerous substances may allow other measures to prevent overpressure from causing an unsafe situation.","evidenceIds":["e11","e12"]},{"text":"For pipelines and hoses for liquefied commercial propane, butane or mixtures at stores of these gases in fixed unrefrigerated tanks, the elements in contact with the expanded gas follow standard NBN D 51-006 instead of the provisions above and art. 5.17.3.1.7 or art. 5.16.1.7 (§ 3); § 1, 5° itself concerns the liquid-phase pipes.","evidenceIds":["e5","e6"]}],"timing":[{"text":"For installations placed after 1 January 2009; article versions from 1 June 2015 (art. 5.17.3.1.6) and 4 October 2014 (art. 5.16.1.6).","evidenceIds":["e7","e8","e1","e2"]}],"quantities":[{"text":"Pressure in liquid-phase pipes not more than 20% above PS.","evidenceIds":["e9","e10"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.16.1.6 as '04/10/2014 - ...' and art. 5.17.3.1.6 as '01/06/2015 - ...' (no end date, no later or future version) and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Paragraph 1, 1° to 4° (pipe material, maximum working pressure, hose ratings, pressure tests) and § 2 (all parts designed for the properties of the gas) were read and are not claimed here; the pipe-material rule of § 1, 1° is lk-6e90c6bb-d533-45b9-b0c0-8abc98027660. Which measures are 'necessary' and how PS is set for a pipe are not stated in the paragraph and were not researched; standard NBN D 51-006 was not read.","For Flie: a gas installer or a company with its own gas tank may keep its installation documents and any expert approval; Flie must not decide whether the overpressure measures are sufficient.","LR5 improvement 2026-12-24: split from the compound record lk-b137a10c-912b-4ea1-9ccc-3f7048b0e842, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-29312abc7e2d9c96e7ea0a32) found joined two independently amendable requirements of § 1 (1°, pipe material; 5°, overpressure measures with the expert's power to allow other measures); this record states the overpressure measures for liquid-phase pipes (§ 1, 5°) with the expert's power to allow other measures, the § 3 replacement by NBN D 51-006 and the § 4 scope. The identically worded rules of art. 5.17.3.1.6 (section 5.17.3) and art. 5.16.1.6 (chapter 5.16) are kept together. Quotations re-checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b137a10c-912b-4ea1-9ccc-3f7048b0e842","evidenceIds":["e9"],"note":"Atomic successor: § 1, 5° (overpressure measures and the expert's alternative measures)."}]}
```

## lk-24ad7dc6-5ad9-4c3f-874e-0957289cb3cc

- inputSha256: `e55755ad6f8c5146e4e2986d532155d142adfb50fe86b01f50719f46710e4ee3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b2c6c787eed1d70c7bacdfda (context), flemish-vlarem-ii-1995/p-78a75d56aafbb7ca60a2131d (cited), flemish-vlarem-ii-1995/p-88ce722e096d2f1c8205818f (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-7c8c3e4088f66bbb9c889cb8 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-5bc786d2a6a49d8e08f51174 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24ad7dc6-5ad9-4c3f-874e-0957289cb3cc","kind":"exception","title":"VLAREM II art. 3.1.1 § 5, second paragraph (version from 23 February 2017): siting rules whose application results solely from a change of the classification list or of the land-use plans or spatial implementation plans also do not apply to any further change of the permitted or notified new installation that is limited to at most 100% of the operation authorised on the date the amending provisions entered into force","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"De inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, gelden evenmin voor elke nieuwe verandering van de vergunde of gemelde nieuwe inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-7c8c3e4088f66bbb9c889cb8","versionStart":"2026-12-12","quote":"§ 1 ingedeelde inrichtingen die niet beantwoorden aan de criteria terzake \"bestaande inrichtingen\","},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9cc7bd580decffd86f33ddef","versionStart":"2026-12-12","quote":"\"bestaande ingedeelde inrichting\": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9cc7bd580decffd86f33ddef","versionStart":"2026-12-12","quote":"waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9cc7bd580decffd86f33ddef","versionStart":"2026-12-12","quote":"\"nieuwe ingedeelde inrichting\":"}],"actor":{"text":"The operator of a permitted or notified new installation, classified under art. 3.1.1 § 1, that makes a further change ('nieuwe inrichting': a classified installation that does not meet the art. 1.1.2 criteria for an existing installation).","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Is not subject to siting rules that apply solely because of a change of the classification list or of the land-use or spatial implementation plans, for a further change within the 100% limit.","evidenceIds":["e1"]},"conditions":[{"text":"The siting rule applies solely because of a change of the classification list or of the plans of land use (plannen van aanleg) or spatial implementation plans.","evidenceIds":["e1"]},{"text":"The further change concerns the permitted or notified new installation and is limited to at most 100% of the operation authorised on the date the amending provisions entered into force.","evidenceIds":["e1"]}],"quantities":[{"text":"At most 100% of the operation authorised on the date the amending provisions entered into force.","evidenceIds":["e1"]}],"limitations":["Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 3.1.1 quoted here as applying from 23 February 2017 with no end date. Force (carried over from lk-4183d9ab): the Codex Vlaanderen consolidation, compared on 9 December 2026, shows that version as current, with no later or future version; the VLAREM II amending decrees of 1 October 2026 (industrial emissions; air quality) and of 12 September 2025 (chemical waste gas) saved in December 2026 do not amend art. 3.1.1. Force rests on the Codex consolidation.","The first two paragraphs of § 5 were added by art. 30 of the Flemish government decree of 23 December 2011 (flemish-environment-technical-update-decree-2011-12-23, p-6d6c40a0737c43b0a4af6212, version from 31 March 2012, read); art. 188, 3°, of the Flemish government decree of 27 November 2015 (flemish-permit-government-decree-2015, p-3f9d82c13f468e2ab004e4d9, read) replaced 'de lijst van bijlage 1 van titel I van het VLAREM' by 'de indelingslijst' in the second paragraph.","'Nieuwe inrichting': VLAREM II art. 1.1.2 (version from 12 December 2026 in the Codex consolidation of 13 December 2026, flemish-vlarem-ii-1995-codex-2026-12-13) defines a 'nieuwe ingedeelde inrichting' (§ 1) as a classified installation that does not meet the criteria for 'bestaande inrichtingen'. A 'bestaande ingedeelde inrichting' is, unless the decree provides otherwise, a classified installation or part of one whose operation was permitted on 1 January 1993 or for which a permit application was filed before 1 September 1991; or that was in operation on 1 January 1993, did not need a permit before 1 September 1991 and for which an application was filed before 1 March 1993; or, for class 3, that was in operation on 1 January 1993 and notified before 1 March 1993; or that was not classified on 1 January 1993, became classified later through a change of the classification list and was already in operation at that moment. § 2 of the definition treats further installations as new for subrubrics 3.4 and 3.6.3 only. Art. 1.1.2 contains no definition of 'inplantingsregels' (the word does not occur in that article); whether VLAREM II defines it elsewhere was not checked.","How the 100% limit is measured (capacity, area or another unit of the operation) is not stated in the paragraph and was not researched.","For Flie: the company may record the permitted scope of its yard or store; Flie must not decide whether a change stays within the limit.","LR5 improvement 2026-12-23: split from the compound record lk-4183d9ab-3497-4013-acc8-fed04e61e406, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined three siting exemptions of art. 3.1.1 § 5 with different triggers and amendment histories; this record states the second paragraph, keeping its limitation to changes of the permitted or notified new installation. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: a blind Opus initial review (claude-w25-rev-a, package lp-29312abc7e2d9c96e7ea0a32) asked for the definition of 'nieuwe inrichting'; the art. 1.1.2 definitions of new and existing classified installations are now quoted from the Codex consolidation of 13 December 2026 and summarised in the actor and a limitation.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4183d9ab-3497-4013-acc8-fed04e61e406","evidenceIds":["e1"],"note":"Atomic successor: art. 3.1.1 § 5, second paragraph (changes up to 100% after a change of the classification list or plans)."}]}
```

## lk-2541596a-90ac-40be-9dcc-7a7965d1447b

- inputSha256: `fb02f5d21c12c95ac90dbb56bf06afb206db2cdb2d210c859fe45e7a133ee124`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b2c6c787eed1d70c7bacdfda (context), flemish-vlarem-ii-1995/p-78a75d56aafbb7ca60a2131d (cited), flemish-vlarem-ii-1995/p-88ce722e096d2f1c8205818f (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-7c8c3e4088f66bbb9c889cb8 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-5bc786d2a6a49d8e08f51174 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2541596a-90ac-40be-9dcc-7a7965d1447b","kind":"exception","title":"VLAREM II art. 3.1.1 § 5, first paragraph (version from 23 February 2017): unless the environmental conditions provide otherwise, the siting rules do not apply to a new installation or to the authorised change to it where they would prevent the right to operate obtained from a granted permit or notification, nor at renewal of that permit","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"§ 5. Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een nieuwe inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-7c8c3e4088f66bbb9c889cb8","versionStart":"2026-12-12","quote":"§ 1 ingedeelde inrichtingen die niet beantwoorden aan de criteria terzake \"bestaande inrichtingen\","},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9cc7bd580decffd86f33ddef","versionStart":"2026-12-12","quote":"\"bestaande ingedeelde inrichting\": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9cc7bd580decffd86f33ddef","versionStart":"2026-12-12","quote":"waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9cc7bd580decffd86f33ddef","versionStart":"2026-12-12","quote":"\"nieuwe ingedeelde inrichting\":"}],"actor":{"text":"The operator of a classified installation or activity (art. 3.1.1 § 1) that is a new installation, or an authorised change to it, with a right to operate obtained from a granted permit or notification ('nieuwe inrichting': a classified installation that does not meet the art. 1.1.2 criteria for an existing installation).","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Is not subject to the siting rules (inplantingsregels) where they would prevent that right to operate, nor at renewal of the permit.","evidenceIds":["e1"]},"conditions":[{"text":"The siting rules would prevent the right to operate obtained from a granted permit or notification.","evidenceIds":["e1"]}],"exceptions":[{"text":"Not where the environmental conditions provide otherwise ('Tenzij anders vermeld in de milieuvoorwaarden').","evidenceIds":["e1"]}],"limitations":["Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 3.1.1 quoted here as applying from 23 February 2017 with no end date. Force (carried over from lk-4183d9ab): the Codex Vlaanderen consolidation, compared on 9 December 2026, shows that version as current, with no later or future version; the VLAREM II amending decrees of 1 October 2026 (industrial emissions; air quality) and of 12 September 2025 (chemical waste gas) saved in December 2026 do not amend art. 3.1.1. Force rests on the Codex consolidation.","The first two paragraphs of § 5 were added by art. 30 of the Flemish government decree of 23 December 2011 (flemish-environment-technical-update-decree-2011-12-23, p-6d6c40a0737c43b0a4af6212, version from 31 March 2012, read); art. 188, 3°, of the Flemish government decree of 27 November 2015 (flemish-permit-government-decree-2015, p-3f9d82c13f468e2ab004e4d9, read) replaced 'de lijst van bijlage 1 van titel I van het VLAREM' by 'de indelingslijst' in the second paragraph.","'Nieuwe inrichting': VLAREM II art. 1.1.2 (version from 12 December 2026 in the Codex consolidation of 13 December 2026, flemish-vlarem-ii-1995-codex-2026-12-13) defines a 'nieuwe ingedeelde inrichting' (§ 1) as a classified installation that does not meet the criteria for 'bestaande inrichtingen'. A 'bestaande ingedeelde inrichting' is, unless the decree provides otherwise, a classified installation or part of one whose operation was permitted on 1 January 1993 or for which a permit application was filed before 1 September 1991; or that was in operation on 1 January 1993, did not need a permit before 1 September 1991 and for which an application was filed before 1 March 1993; or, for class 3, that was in operation on 1 January 1993 and notified before 1 March 1993; or that was not classified on 1 January 1993, became classified later through a change of the classification list and was already in operation at that moment. § 2 of the definition treats further installations as new for subrubrics 3.4 and 3.6.3 only. Art. 1.1.2 contains no definition of 'inplantingsregels' (the word does not occur in that article); whether VLAREM II defines it elsewhere was not checked.","For Flie: the date a store or yard was authorised matters for which siting rules apply; Flie can keep the permit date and reference the office enters, not decide which rule applies.","LR5 improvement 2026-12-23: split from the compound record lk-4183d9ab-3497-4013-acc8-fed04e61e406, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined three siting exemptions of art. 3.1.1 § 5 with different triggers and amendment histories; this record states the first paragraph. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: a blind Opus initial review (claude-w25-rev-a, package lp-29312abc7e2d9c96e7ea0a32) asked for the definition of 'nieuwe inrichting'; the art. 1.1.2 definitions of new and existing classified installations are now quoted from the Codex consolidation of 13 December 2026 and summarised in the actor and a limitation.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4183d9ab-3497-4013-acc8-fed04e61e406","evidenceIds":["e1"],"note":"Atomic successor: art. 3.1.1 § 5, first paragraph (protection of an obtained right to operate)."}]}
```

## lk-4adcb8ed-93fe-4789-bd92-420914f986b9

- inputSha256: `0c19e3a41ea19af2b58282297f01756cf93963f3eab05accb858d698f554132c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-508ee31959387dcf8bf1b521 (context), flemish-vlarem-ii-1995/p-9c53f5c95fcfaf584dbafa82 (cited), flemish-vlarem-ii-1995/p-f306875d92221782b826f12f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-fb5bc78eb57f5bc59ee7b01a (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-dba01d42fe7e97d7493dfb54 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-67215c4bd8760ce2f1571957 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-cd45e198db8686fbdd1d25f6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4adcb8ed-93fe-4789-bd92-420914f986b9","kind":"definition","title":"VLAREM II art. 3.2.3.1 (version from 4 October 2014; section 3.2.3, transitional rules for storage of dangerous products and flammable liquids after the CLP adaptation): for that section, 'existing storage of dangerous products and flammable liquids' is storage that was permitted for the products or liquids concerned on 1 June 2015 or for which an environmental permit application or a notification of a minor change for them was filed before 1 June 2015; storage in class 3 installations that, on 1 June 2015, had been put into service for them (was in service on that date) and was notified before 1 June 2015; or storage present on 1 June 2015 that becomes subject to a permit or notification under rubric 6.4 or rubric 17 as applicable from 1 June 2015","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c53f5c95fcfaf584dbafa82","versionStart":"2014-10-04","quote":"ART. 3.2.3.1. (vanaf 2014-10-04)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c53f5c95fcfaf584dbafa82","versionStart":"2014-10-04","quote":"Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c53f5c95fcfaf584dbafa82","versionStart":"2014-10-04","quote":"1° die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen was vergund, of waarvoor voor 1 juni 2015 een milieuvergunningsaanvraag of mededeling kleine verandering voor de betrokken gevaarlijke producten of brandbare vloeistoffen is ingediend; of"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c53f5c95fcfaf584dbafa82","versionStart":"2014-10-04","quote":"2° opslag die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen in bedrijf is gesteld en waarvoor de melding is gebeurd voor 1 juni 2015, wanneer het in de derde klasse ingedeelde inrichtingen voor de betrokken opslag gevaarlijke producten of brandbare vloeistoffen betreft; of"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c53f5c95fcfaf584dbafa82","versionStart":"2014-10-04","quote":"3° opslag van gevaarlijke producten of brandbare vloeistoffen die op 1 juni 2015 aanwezig was en die vergunnings- of meldingsplichtig wordt overeenkomstig rubriek 6.4 of rubriek 17 zoals van toepassing vanaf 1 juni 2015."},{"id":"e6","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-dba01d42fe7e97d7493dfb54","quote":"Aan hoofdstuk 3.2 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2013, wordt een afdeling 3.2.3, die bestaat uit artikel 3.2.3.1 tot en met 3.2.3.4 toegevoegd, die luidt als volgt:"},{"id":"e7","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-67215c4bd8760ce2f1571957","quote":"Art. 3.2.3.1. Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:"}],"actor":{"text":"The operator of storage of dangerous products or flammable liquids, for the application of section 3.2.3.","evidenceIds":["e2"]},"action":{"text":"Storage counts as 'existing storage of dangerous products and flammable liquids' for section 3.2.3 if it falls under one of the three cases of art. 3.2.3.1.","evidenceIds":["e2"]},"conditions":[{"text":"Case 1°: on 1 June 2015 the storage was permitted for the products or liquids concerned, or an environmental permit application or a notification of a minor change for them had been filed before 1 June 2015.","evidenceIds":["e3"]},{"text":"Case 2°: for installations classified in class 3, the storage had, on 1 June 2015, been put into service for the products or liquids concerned ('op 1 juni 2015 ... in bedrijf is gesteld', that is, it was in service on that date) and had been notified before 1 June 2015.","evidenceIds":["e4"]},{"text":"Case 3°: the storage was present on 1 June 2015 and becomes subject to a permit or notification under rubric 6.4 or rubric 17 as applicable from 1 June 2015.","evidenceIds":["e5"]}],"timing":[{"text":"Article version from 4 October 2014; art. 3.2.3.1 was inserted by art. 60 of the Flemish government decree of 16 May 2014.","evidenceIds":["e1","e6","e7"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026, carried over from lk-3743e9a6): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 3.2.3.1 (version from 4 October 2014), art. 3.2.3.2 (version from 4 October 2014), art. 3.2.3.3 (version from 5 September 2016) and art. 3.2.3.4 (version from 4 October 2014) as the current versions, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Rubrics 6.4 and 17 of the classification list are not quoted here (see lk-1c56c10c and lk-a8c8df04 for their thresholds); whether a particular store is 'existing' is not concluded. Origin: art. 60 of the Flemish government decree of 16 May 2014 adapting environmental decrees to the CLP Regulation (flemish-environment-clp-technical-update-decree-2014-05-16, read) added section 3.2.3, consisting of arts. 3.2.3.1 to 3.2.3.4, to chapter 3.2; the inserted art. 3.2.3.1 has the wording quoted here (e6, e7). The archived copy of that decree gives no date in the heading of art. 60 ('vanaf' is blank); the article version date of 4 October 2014 comes from the VLAREM II consolidation.","The definition is used by arts. 3.2.3.2 to 3.2.3.4 (lk-5c921a57, lk-529e9ceb, lk-d2604189) and by the third paragraph of art. 3.1.1 § 5 (lk-8aa2aafe).","For Flie: a company that keeps an older depot fuel or chemical store could record the permit or notification date as its own permit data; Flie must not decide whether storage is 'existing'.","LR5 improvement 2026-12-23: split from the compound record lk-3743e9a6-f647-4ec1-a247-d8727da5766f, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined four independently amendable articles of section 3.2.3; this record states the art. 3.2.3.1 definition. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after a blind Opus initial review (claude-w25-rev-a, package lp-29312abc7e2d9c96e7ea0a32), the origin of art. 3.2.3.1 in art. 60 of the archived decree of 16 May 2014 is cited and quoted, and case 2° says that the storage was in service on 1 June 2015 rather than suggesting commissioning on that day.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3743e9a6-f647-4ec1-a247-d8727da5766f","evidenceIds":["e2"],"note":"Atomic successor: art. 3.2.3.1 (definition of existing storage)."}]}
```

## lk-5c921a57-8eea-47ea-acdd-e03af0314a65

- inputSha256: `efcd62560baae8216b84c969b7df9ff438450434fdcd01200484faa81320f745`
- dependencyDigests: `{"lk-4adcb8ed-93fe-4789-bd92-420914f986b9": "0c19e3a41ea19af2b58282297f01756cf93963f3eab05accb858d698f554132c"}`
- passages: flemish-vlarem-ii-1995/p-9c53f5c95fcfaf584dbafa82 (context), flemish-vlarem-ii-1995/p-f306875d92221782b826f12f (cited), flemish-vlarem-ii-1995/p-161658459248d49218d28d1e (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995/p-cafd1dadd5b56693fbddd637 (context), flemish-vlarem-ii-1995/p-6526b84d86a4bdf6d2a8afd3 (cited), flemish-vlarem-ii-1995/p-f9ad4c0e03def92fc80a4129 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5c921a57-8eea-47ea-acdd-e03af0314a65","kind":"obligation","title":"VLAREM II art. 3.2.3.2 (version from 4 October 2014): running conditions imposed under chapter 3.3 on existing storage of dangerous products and flammable liquids that are stricter than the provisions of VLAREM II relating to the adaptation to the CLP Regulation remain fully in force for the period for which they apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"ART. 3.2.3.2. (vanaf 2014-10-04)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"[HOOFDSTUK 3.3. BIJZONDERE MILIEUVOORWAARDEN (verv. BVR 27 november 2015, art. 192, I: 23 februari 2017)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6526b84d86a4bdf6d2a8afd3","versionStart":"2017-02-23","quote":"De bijzondere milieuvoorwaarden bestaan uit een coherent geheel van voorschriften, maatregelen en verplichtingen om de hinder en de risico's afkomstig van de exploitatie van de ingedeelde inrichting of activiteit, voor de mens en het milieu tot een aanvaardbaar niveau te beperken."}],"actor":{"text":"The operator of existing storage of dangerous products and flammable liquids (art. 3.2.3.1) on which running conditions were imposed under chapter 3.3 (special environmental conditions, 'bijzondere milieuvoorwaarden').","evidenceIds":["e2","e3","e4"]},"action":{"text":"Continues to comply with those running conditions where they are stricter than the CLP-adapted provisions of VLAREM II, for the period for which they apply.","evidenceIds":["e2"]},"conditions":[{"text":"Only running conditions that are stricter than the provisions of the decree relating to the adaptation to the CLP Regulation are concerned.","evidenceIds":["e2"]}],"timing":[{"text":"For the period for which the running conditions apply; article version from 4 October 2014.","evidenceIds":["e2","e1"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026, carried over from lk-3743e9a6): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 3.2.3.1 (version from 4 October 2014), art. 3.2.3.2 (version from 4 October 2014), art. 3.2.3.3 (version from 5 September 2016) and art. 3.2.3.4 (version from 4 October 2014) as the current versions, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Chapter 3.3 is headed 'Bijzondere milieuvoorwaarden' (special environmental conditions); the archived table of contents shows it replaced by art. 192 of the Flemish government decree of 27 November 2015 from 23 February 2017 (e3). Under art. 3.3.0.1 (version from 23 February 2017, e4) special environmental conditions are a coherent set of rules, measures and obligations set in the notification deed and the environmental permit where necessary to limit nuisance and risks; the running conditions concerned are therefore special conditions imposed in the operator's permit or notification. The wording of chapter 3.3 before 23 February 2017 was not read. Which conditions of a given permit are 'stricter' is not concluded.","For Flie: the company's own permit conditions are permit data it may record; Flie must not compare them with the decree.","LR5 improvement 2026-12-23: split from the compound record lk-3743e9a6-f647-4ec1-a247-d8727da5766f, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined four independently amendable articles of section 3.2.3; this record states the art. 3.2.3.2 rule. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after a blind Opus initial review (claude-w25-rev-a, package lp-29312abc7e2d9c96e7ea0a32), the limitation now names chapter 3.3 ('Bijzondere milieuvoorwaarden') and art. 3.3.0.1, quoted from the archived Codex text, instead of saying the chapter was not read.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3743e9a6-f647-4ec1-a247-d8727da5766f","evidenceIds":["e2"],"note":"Atomic successor: art. 3.2.3.2 (stricter running conditions stay in force)."},{"type":"DEPENDS_ON","target":"lk-4adcb8ed-93fe-4789-bd92-420914f986b9","evidenceIds":["e2"],"note":"'Bestaande opslag' is defined in art. 3.2.3.1."}]}
```

## lk-6e90c6bb-d533-45b9-b0c0-8abc98027660

- inputSha256: `741176586dd350bea724190d44c18252151854589c88caacee9fd47a920888a7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-099eb7ec7d377d3a1f246522 (context), flemish-vlarem-ii-1995/p-243232e6ddf8b41cee082a2c (cited), flemish-vlarem-ii-1995/p-73bf616f1d909c1f1b2e9231 (cited), flemish-vlarem-ii-1995/p-a732b6a0e8dee6ec7d6c2189 (context), flemish-vlarem-ii-1995/p-8a9c05863872fd03c8cd9894 (cited), flemish-vlarem-ii-1995/p-d3888da469f4e3be5b7c1329 (cited), flemish-vlarem-ii-1995/p-e445e7821cb9408b55597320 (context), flemish-vlarem-ii-1995/p-33d30e0258ba99e1d11f7d37 (context), flemish-vlarem-ii-1995/p-72266b342b6e3c5927225b00 (cited), flemish-vlarem-ii-1995/p-2f93e72319af4fe25d235fa4 (cited), flemish-vlarem-ii-1995/p-da13fe2138ddc642a311ed9d (cited), flemish-vlarem-ii-1995/p-97bec8d205a23630325cd0a6 (cited), flemish-vlarem-ii-1995/p-7ab08eeb4a18321553821fce (context), flemish-vlarem-ii-1995/p-b8685eeb55de17fb2d2ed40d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6e90c6bb-d533-45b9-b0c0-8abc98027660","kind":"obligation","title":"VLAREM II art. 5.17.3.1.6 § 1, 1°, and art. 5.16.1.6 § 1, 1° (installation pipes for gases, installations placed after 1 January 2009): pipes and their couplings are made of tubes with properties compatible with the pressure and temperature conditions and the conveyed fluid; for liquefied commercial propane, butane or their mixtures they are of high-weldability steel conforming to a standard for gases under pressure, or of another material giving equal guarantees; for the elements in contact with the expanded gas of propane and butane stores in fixed unrefrigerated tanks, standard NBN D 51-006 replaces these rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-243232e6ddf8b41cee082a2c","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.6. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a9c05863872fd03c8cd9894","versionStart":"2014-10-04","quote":"ART. 5.16.1.6. (vanaf 2014-10-04)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"§1. Voor de installatieleidingen voor gevaarlijke gassen gelden de volgende voorschriften:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3888da469f4e3be5b7c1329","versionStart":"2014-10-04","quote":"§ 1. Voor de installatieleidingen voor samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen gelden de volgende voorschriften :"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-72266b342b6e3c5927225b00","versionStart":"2015-06-01","quote":"§3. Wat betreft de pijpleidingen en slangen voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan bij opslagplaatsen voor deze gassen in vaste ongekoelde houders, worden, voor de elementen in contact met het ontspannen gas, de bovenstaande bepalingen en artikel 5.17.3.1.7 echter vervangen door de norm NBN D 51-006 “Binnenleidingen voor commercieel butaan of propaan in gasfase op een werkdruk van maximum 5 bar en plaatsing van de verbruikstoestellen”."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da13fe2138ddc642a311ed9d","versionStart":"2014-10-04","quote":"§ 3. Wat betreft de pijpleidingen en slangen voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan bij opslagplaatsen voor deze gassen in vaste ongekoelde houders, worden, voor de elementen in contact met het ontspannen gas, de bovenstaande bepalingen en de bepalingen van artikel 5.16.1.7 echter vervangen door de norm NBN D 51-006 « Binnenleidingen voor commercieel butaan of propaan in gasfase op een werkdruk van maximum 5 bar en plaatsing van de verbruikstoestellen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f93e72319af4fe25d235fa4","versionStart":"2015-06-01","quote":"§4. Paragraaf 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-97bec8d205a23630325cd0a6","versionStart":"2014-10-04","quote":"§ 4. De bepalingen van de paragrafen 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"1° de pijpen en hun koppelingen zijn vervaardigd uit buizen met eigenschappen die verenigbaar zijn met de druk- en temperatuursvoorwaarden en het vervoerde fluïdum; voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan dienen zij van staal te zijn met hoge lasbaarheid conform een norm bedoeld voor gassen onder druk; een ander materiaal dat de vermelde hoedanigheden evenveel waarborgt, mag eveneens worden gebruikt;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3888da469f4e3be5b7c1329","versionStart":"2014-10-04","quote":"1° de pijpen en hun koppelingen zijn vervaardigd uit buizen met eigenschappen die verenigbaar zijn met de druk- en temperatuursvoorwaarden en het vervoerde fluïdum; voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan dienen zij van staal te zijn met hoge lasbaarheid conform een norm bedoeld voor gassen onder druk; een ander materiaal dat de vermelde hoedanigheden evenveel waarborgt, mag eveneens worden gebruikt;"}],"actor":{"text":"The operator of a store of dangerous gases (section 5.17.3) or of an installation under chapter 5.16, for its installation pipes.","evidenceIds":["e3","e4"]},"action":{"text":"Uses pipes and couplings made of tubes whose properties are compatible with the pressure and temperature conditions and the conveyed fluid.","evidenceIds":["e9","e10"]},"conditions":[{"text":"Paragraphs 1 to 3 of both articles apply to installations placed after 1 January 2009 (§ 4).","evidenceIds":["e7","e8"]},{"text":"For liquefied commercial propane, butane or mixtures, pipes are of high-weldability steel conforming to a standard for gases under pressure; another material giving equal guarantees may also be used.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"For pipelines and hoses for liquefied commercial propane, butane or mixtures at stores of these gases in fixed unrefrigerated tanks, the elements in contact with the expanded gas follow standard NBN D 51-006 instead of these provisions and art. 5.17.3.1.7 or art. 5.16.1.7 (§ 3).","evidenceIds":["e5","e6"]}],"timing":[{"text":"For installations placed after 1 January 2009; article versions from 1 June 2015 (art. 5.17.3.1.6) and 4 October 2014 (art. 5.16.1.6).","evidenceIds":["e7","e8","e1","e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.16.1.6 as '04/10/2014 - ...' and art. 5.17.3.1.6 as '01/06/2015 - ...' (no end date, no later or future version) and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Paragraph 1, 2° to 5° (maximum working pressure, hose ratings, pressure tests, overpressure measures) and § 2 (all parts designed for the properties of the gas) were read and are not claimed here; the overpressure rule of § 1, 5° is lk-1ee584bf-f506-4d8d-b82e-e96a41fc7d87. Which standard 'for gases under pressure' is meant is not stated; standard NBN D 51-006 was not read.","For Flie: a gas installer or a company with its own gas tank may keep its installation documents; Flie must not decide whether a pipe meets these rules.","LR5 improvement 2026-12-24: split from the compound record lk-b137a10c-912b-4ea1-9ccc-3f7048b0e842, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-29312abc7e2d9c96e7ea0a32) found joined two independently amendable requirements of § 1 (1°, pipe material; 5°, overpressure measures with the expert's power to allow other measures); this record states pipe and coupling material (§ 1, 1°), with the § 3 replacement by NBN D 51-006 and the § 4 scope. The identically worded rules of art. 5.17.3.1.6 (section 5.17.3) and art. 5.16.1.6 (chapter 5.16) are kept together. Quotations re-checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b137a10c-912b-4ea1-9ccc-3f7048b0e842","evidenceIds":["e9"],"note":"Atomic successor: § 1, 1° (pipe and coupling material)."}]}
```

## lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa

- inputSha256: `47902ccaa6d3b6a36f8d89fada1c20c1f40ed4eeebe746698d5c444d3dfe3757`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4104a89df2d3248d5a143b8f (context), flemish-vlarem-ii-1995/p-841cbaf349996066f6f0d3a1 (cited), flemish-vlarem-ii-1995/p-d6ab3ac438921bd6c2a9942f (context), flemish-vlarem-ii-1995/p-e945e4d3081aa222e4ec1c06 (cited), flemish-vlarem-ii-1995/p-3d65297ed886fe814c21c2b9 (context), flemish-vlarem-ii-1995/p-90ed657e14799e3bee4d4026 (context), flemish-vlarem-ii-1995/p-b44353b65dbb1b6a364c55e3 (cited), flemish-vlarem-ii-1995/p-66a7852019cb9842bb5a814a (context), flemish-vlarem-ii-1995/p-dd4d491f365dbc468e47c5f7 (cited), flemish-vlarem-ii-1995/p-31b3bc72f222f22882ba606f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa","kind":"obligation","title":"VLAREM II arts. 5.6.1.2.13 § 2 and 5.17.4.2.13 § 2 (underground tanks for flammable liquids and for dangerous liquids, versions from 1 January 2025): after a professional repair a tank may be put back into use only after it has passed the tightness test of art. 5.6.1.2.8 or 5.17.4.2.8 and a certificate has been issued by an environmental expert in the discipline tanks for gases or dangerous substances or by a competent expert or, for storage intended for heating buildings (flammable liquids under art. 5.6.1.2.13; dangerous liquids of group 2 under art. 5.17.4.2.13), by a recognised fuel-oil technician; the certificate must show unambiguously that the tank and the installation meet the decree","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-841cbaf349996066f6f0d3a1","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.13. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e945e4d3081aa222e4ec1c06","versionStart":"2025-01-01","quote":"§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat deze een geslaagde dichtheidsbeproeving, als vermeld in artikel 5.6.1.2.8, heeft ondergaan en een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e945e4d3081aa222e4ec1c06","versionStart":"2025-01-01","quote":"Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b44353b65dbb1b6a364c55e3","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.13. (vanaf 2025-01-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd4d491f365dbc468e47c5f7","versionStart":"2025-01-01","quote":"§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat deze een geslaagde dichtheidsbeproeving zoals vermeld in artikel 5.17.4.2.8 heeft ondergaan en een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd4d491f365dbc468e47c5f7","versionStart":"2025-01-01","quote":"Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit."}],"actor":{"text":"The operator of a classified underground tank for flammable liquids (chapter 5.6) or dangerous liquids (section 5.17.4); the environmental expert, competent expert or recognised fuel-oil technician who issues the certificate.","evidenceIds":["e2","e5"]},"action":{"text":"Does not put a professionally repaired tank back into use before a successful tightness test and the issue of the certificate.","evidenceIds":["e2","e5"]},"conditions":[{"text":"The tightness test is the one referred to in art. 5.6.1.2.8 (chapter 5.6) or art. 5.17.4.2.8 (section 5.17.4).","evidenceIds":["e2","e5"]},{"text":"The certificate is issued by an environmental expert in the discipline tanks for gases or dangerous substances or a competent expert; a recognised fuel-oil technician may issue it only for storage of flammable liquids intended for heating buildings (art. 5.6.1.2.13) or of group 2 dangerous liquids intended for heating buildings (art. 5.17.4.2.13).","evidenceIds":["e2","e5"]},{"text":"The certificate must show unambiguously that the tank and the installation meet the requirements of the decree.","evidenceIds":["e3","e6"]}],"timing":[{"text":"Before the repaired tank is used again; article versions from 1 January 2025.","evidenceIds":["e2","e5","e1","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…); arts. 5.6.1.2.13 and 5.17.4.2.13 are shown in the version 'vanaf 2025-01-01'. Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both as '01/01/2025 - ...' (no end date, no later or future version) and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Paragraph 1 of both articles (on finding leaks the operator prevents explosion risk and limits further soil and groundwater pollution, p-d6ab3ac438921bd6c2a9942f, p-66a7852019cb9842bb5a814a) was read as context and is not claimed. The tightness tests of arts. 5.6.1.2.8 and 5.17.4.2.8 are not described here.","For Flie: a job repairing a tank could carry the expected test and certificate as an office checklist item; Flie must not mark a tank as fit for use.","LR5 improvement 2026-12-23: split from the compound record lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined two rules with different triggers (re-use after repair, permanent decommissioning); this record states re-use after repair (§ 2). The parallel wording of chapter 5.6 and section 5.17.4 is kept together, with the regime differences stated. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-29312abc7e2d9c96e7ea0a32), the currency limitation now relies on the archived Codex consolidation of 13 December 2026, which lists arts. 5.6.1.2.13 and 5.17.4.2.13 in the version from 1 January 2025 with no end date.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10","evidenceIds":["e2"],"note":"Atomic successor: § 2 of both articles (re-use after professional repair)."}]}
```

## lk-8aa2aafe-a849-4757-988e-7333e58abe21

- inputSha256: `03d5d936fda4fa5a9a6765aaad5c8c91e2330035f7baaddbe26b49c78468ef74`
- dependencyDigests: `{"lk-4adcb8ed-93fe-4789-bd92-420914f986b9": "0c19e3a41ea19af2b58282297f01756cf93963f3eab05accb858d698f554132c"}`
- passages: flemish-vlarem-ii-1995/p-b2c6c787eed1d70c7bacdfda (context), flemish-vlarem-ii-1995/p-78a75d56aafbb7ca60a2131d (cited), flemish-vlarem-ii-1995/p-88ce722e096d2f1c8205818f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-1fcbbd894b08312933ad9daa (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-70cbef968a2903144a3f26fb (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-fb5bc78eb57f5bc59ee7b01a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8aa2aafe-a849-4757-988e-7333e58abe21","kind":"exception","title":"VLAREM II art. 3.1.1 § 5, third paragraph (version from 23 February 2017): siting rules for dangerous products or flammable liquids that become applicable or stricter solely through the entry into force of the provisions of VLAREM II relating to the adaptation to the CLP Regulation do not apply to existing storage of dangerous products and flammable liquids as referred to in art. 3.2.3.1, nor at renewal of the environmental permit for the operation of the classified installation or activity","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"De inplantingsregels die voor gevaarlijke producten of brandbare vloeistoffen van toepassing of strenger worden louter door de inwerkingtreding van dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, zijn niet van toepassing op bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, als vermeld in artikel 3.2.3.1."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"Deze inplantingsregels zijn ook niet van toepassing bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e3","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-70cbef968a2903144a3f26fb","quote":"In artikel 3.1.1, §5, van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, wordt een lid toegevoegd, dat luidt als volgt:"},{"id":"e4","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-70cbef968a2903144a3f26fb","quote":"Deze inplantingsregels zijn ook niet van toepassing bij hernieuwing van de milieuvergunning."}],"actor":{"text":"The operator of existing storage of dangerous products and flammable liquids (art. 3.2.3.1).","evidenceIds":["e1"]},"action":{"text":"Is not subject to siting rules that became applicable or stricter solely through the CLP adaptation, also at renewal of the environmental permit.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The siting rule became applicable or stricter for dangerous products or flammable liquids solely through the entry into force of the CLP-adaptation provisions.","evidenceIds":["e1"]},{"text":"The storage is existing storage as referred to in art. 3.2.3.1.","evidenceIds":["e1"]}],"timing":[{"text":"The paragraph was added by art. 58 of the Flemish government decree of 16 May 2014, ending then 'bij hernieuwing van de milieuvergunning'; the wording quoted (version from 23 February 2017) refers to the 'omgevingsvergunning'.","evidenceIds":["e3","e4","e2"]}],"limitations":["Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 3.1.1 quoted here as applying from 23 February 2017 with no end date. Force (carried over from lk-4183d9ab): the Codex Vlaanderen consolidation, compared on 9 December 2026, shows that version as current, with no later or future version; the VLAREM II amending decrees of 1 October 2026 (industrial emissions; air quality) and of 12 September 2025 (chemical waste gas) saved in December 2026 do not amend art. 3.1.1. Force rests on the Codex consolidation.","Origin: art. 58 of the Flemish government decree of 16 May 2014 adapting environmental decrees to the CLP Regulation (flemish-environment-clp-technical-update-decree-2014-05-16, read) added this paragraph to art. 3.1.1 § 5 (e3); as inserted, its second sentence ended 'bij hernieuwing van de milieuvergunning' (e4), whereas the version from 23 February 2017 quoted here reads 'bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit'. The provision that made this wording change was not identified (art. 188 of the decree of 27 November 2015, read for the second paragraph, does not amend the third). The archived copy of the 2014 decree gives no date in the heading of art. 58.","For Flie: the date a store was authorised matters for which siting rules apply; Flie can keep the permit date and reference the office enters, not decide which rule applies.","LR5 improvement 2026-12-23: split from the compound record lk-4183d9ab-3497-4013-acc8-fed04e61e406, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined three siting exemptions of art. 3.1.1 § 5 with different triggers and amendment histories; this record states the third paragraph and binds the art. 3.2.3.1 definition with a DEPENDS_ON relationship. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after a blind Opus initial review (claude-w25-rev-a, package lp-29312abc7e2d9c96e7ea0a32), the limitation no longer says the amending decree is not archived: art. 58 of the archived decree of 16 May 2014 is cited and quoted as the origin of the paragraph, with the later change from 'milieuvergunning' to 'omgevingsvergunning'.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4183d9ab-3497-4013-acc8-fed04e61e406","evidenceIds":["e1"],"note":"Atomic successor: art. 3.1.1 § 5, third paragraph (CLP-related siting rules and existing storage)."},{"type":"DEPENDS_ON","target":"lk-4adcb8ed-93fe-4789-bd92-420914f986b9","evidenceIds":["e1"],"note":"'Bestaande opslag ... als vermeld in artikel 3.2.3.1' is defined in the target."}]}
```

## lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8

- inputSha256: `da572ced6927fa0d10614b69b272fc1e38ea7c9bf2d0cef9ea23e6e6e99151f6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4104a89df2d3248d5a143b8f (context), flemish-vlarem-ii-1995/p-841cbaf349996066f6f0d3a1 (cited), flemish-vlarem-ii-1995/p-d6ab3ac438921bd6c2a9942f (context), flemish-vlarem-ii-1995/p-90ed657e14799e3bee4d4026 (context), flemish-vlarem-ii-1995/p-b44353b65dbb1b6a364c55e3 (cited), flemish-vlarem-ii-1995/p-66a7852019cb9842bb5a814a (context), flemish-vlarem-ii-1995/p-e945e4d3081aa222e4ec1c06 (context), flemish-vlarem-ii-1995/p-3d65297ed886fe814c21c2b9 (cited), flemish-vlarem-ii-1995/p-1e7231f6be7d459387cb735e (context), flemish-vlarem-ii-1995/p-dd4d491f365dbc468e47c5f7 (context), flemish-vlarem-ii-1995/p-31b3bc72f222f22882ba606f (cited), flemish-vlarem-ii-1995/p-f8d0bf10539dc2ec82eda533 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8","kind":"deadline","title":"VLAREM II arts. 5.6.1.2.13 § 3 and 5.17.4.2.13 § 3 (underground tanks for flammable liquids and for dangerous liquids, versions from 1 January 2025): on permanent decommissioning of a tank, whether or not because of leaks, the tank is emptied, cleaned and removed within 36 months, without prejudice to the VLAREMA (Flemish government decree of 17 February 2012); if removal is materially impossible it is, within the same period and in consultation with an environmental expert in the discipline tanks for gases or dangerous substances, a competent expert or, for storage intended for heating buildings, a recognised fuel-oil technician, emptied, cleaned and filled with sand, foam or an equivalent inert material, with the necessary measures for explosion protection and against groundwater pollution (art. 5.6.1.2.13) or soil and groundwater pollution (art. 5.17.4.2.13); from 1 June 2015 the expert or technician draws up a certificate that the decommissioning followed the rules of the trade, stating their name and recognition number; the Flemish minister may set the further minimum content and form of the certificate","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-841cbaf349996066f6f0d3a1","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.13. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b44353b65dbb1b6a364c55e3","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.13. (vanaf 2025-01-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d65297ed886fe814c21c2b9","versionStart":"2025-01-01","quote":"§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d65297ed886fe814c21c2b9","versionStart":"2025-01-01","quote":"Bij materiële onmogelijkheid om de houder te verwijderen, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, met een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en gevuld met zand, schuim of een gelijkwaardig inert materiaal. Hierbij worden de nodige maatregelen inzake explosiebeveiliging en voorkoming van grondwaterverontreiniging getroffen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d65297ed886fe814c21c2b9","versionStart":"2025-01-01","quote":"Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31b3bc72f222f22882ba606f","versionStart":"2025-01-01","quote":"§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31b3bc72f222f22882ba606f","versionStart":"2025-01-01","quote":"Bij materiële onmogelijkheid tot verwijderen van de houder, wordt, binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en gevuld met zand, schuim of een gelijkwaardig inert materiaal. De nodige maatregelen worden getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31b3bc72f222f22882ba606f","versionStart":"2025-01-01","quote":"Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen."}],"actor":{"text":"The operator of a classified underground tank for flammable liquids (chapter 5.6) or dangerous liquids (section 5.17.4) that is permanently taken out of service; the expert or recognised fuel-oil technician who draws up the certificate.","evidenceIds":["e3","e5","e6","e8"]},"action":{"text":"Empties, cleans and removes the tank within 36 months of permanent decommissioning or, if removal is materially impossible, empties, cleans and fills it with inert material within the same period; the expert or technician draws up the decommissioning certificate.","evidenceIds":["e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Applies to permanent decommissioning, whether or not because of leaks; removal is without prejudice to the VLAREMA (decree of 17 February 2012 on materials and waste).","evidenceIds":["e3","e6"]},{"text":"Filling in place only where removal is materially impossible, in consultation with an environmental expert in the discipline tanks for gases or dangerous substances, a competent expert or a recognised fuel-oil technician (the last only for storage of flammable liquids, or of group 2 dangerous liquids, intended for heating buildings), with the necessary measures for explosion protection and against groundwater pollution (art. 5.6.1.2.13) or soil and groundwater pollution (art. 5.17.4.2.13).","evidenceIds":["e4","e7"]},{"text":"The certificate must show unambiguously that the decommissioning followed the rules of the trade and states the name and recognition number of the expert or technician; the Flemish minister may set its further minimum content and form.","evidenceIds":["e5","e8"]}],"timing":[{"text":"Within 36 months of permanent decommissioning; decommissioning certificates from 1 June 2015; article versions from 1 January 2025.","evidenceIds":["e3","e6","e5","e8","e1","e2"]}],"quantities":[{"text":"36 months.","evidenceIds":["e3","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…); arts. 5.6.1.2.13 and 5.17.4.2.13 are shown in the version 'vanaf 2025-01-01'. Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both as '01/01/2025 - ...' (no end date, no later or future version) and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Whether the Flemish minister has set the further content and form of the certificate is UNKNOWN: no such ministerial decree was read.","Highly relevant to demolition and renovation jobs that remove old tanks: the tank, residues and cleaning waste are waste under the VLAREMA, and a contractor removing a tank does not itself issue the certificate unless recognised. Soil-investigation duties under the Soil Decree may apply separately and were not checked.","For Flie: a job could carry the 36-month deadline and the expected certificate as an office checklist item; Flie must not mark the tank as legally decommissioned.","LR5 improvement 2026-12-23: split from the compound record lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined two rules with different triggers (re-use after repair, permanent decommissioning); this record states permanent decommissioning within 36 months with the certificate (§ 3), now quoting the ministerial power. The parallel wording of chapter 5.6 and section 5.17.4 is kept together, with the regime differences stated. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-29312abc7e2d9c96e7ea0a32), the currency limitation now relies on the archived Codex consolidation of 13 December 2026, which lists arts. 5.6.1.2.13 and 5.17.4.2.13 in the version from 1 January 2025 with no end date.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10","evidenceIds":["e3"],"note":"Atomic successor: § 3 of both articles (permanent decommissioning)."}]}
```

## lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a

- inputSha256: `780f35f4441e48b638948c833368c07f8dfc4258bd69f5d2b1fa30d5812f7c3b`
- dependencyDigests: `{"lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5": "272ddab096122686430517e4cccf096e6774bd89aeb83664cfd64e760376a3e2"}`
- passages: flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (context), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (cited), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (context), flemish-vlarem-ii-1995/p-1c7e271f764e626da1757b8b (context), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (cited), flemish-vlarem-ii-1995/p-1c168efe819523938ba2b3a0 (context), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-8de4c898266316b00a8a4a4b (context), flemish-vlarem-ii-1995/p-477abe92d5c5e8c01d510586 (cited), flemish-vlarem-ii-1995/p-3db6330df5d8a3ab65656449 (context), flemish-vlarem-ii-1995/p-21b3ce47e643b0f82c0add35 (context), flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (cited), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (context), flemish-vlarem-ii-1995/p-435c3cb5be66d57deba089f5 (context), flemish-vlarem-ii-1995/p-99891934c77ec615385ddb73 (cited), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (context), flemish-vlarem-ii-1995/p-a3fc27905581241658773ed6 (context), flemish-vlarem-ii-1995/p-0b93a1b4e6a5e09a58472443 (cited), flemish-vlarem-ii-1995/p-d3fd8573a377fb5130632281 (context), flemish-vlarem-ii-1995/p-f48cca7c15521c8166f515db (context), flemish-vlarem-ii-1995/p-fe0fd895257e91c08353b0a7 (cited), flemish-vlarem-ii-1995/p-223087ae37642202a3e71fc6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a","kind":"exception","title":"VLAREM II art. 5.6.1.2.11 § 2 and art. 5.17.4.2.11 § 3 (underground tanks, versions from 1 January 2025): the distance and prohibition rules and the provisions of the section ('deze afdeling': afdeling 5.6.1 'Brandbare vloeistoffen' for art. 5.6.1.2.11, afdeling 5.17.4 'Gevaarlijke vaste stoffen en vloeistoffen' for art. 5.17.4.2.11, each including its general provisions and not only the underground-tank subsection) on the construction and installation method of the tanks, their pipes and the filling point do not apply to existing tanks; on replacement of an existing tank the new tank meets all requirements of VLAREM II except the separation distances (art. 5.6.1.2.11 § 6, art. 5.17.4.2.11 § 7); the exemption does not cover the inspection and retrofit duties of the same articles","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76b9ca247a2b39a0f7d2e1a3","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.11. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4f21627c46eacc47da6b28","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.11. (vanaf 2025-01-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-477abe92d5c5e8c01d510586","versionStart":"2025-01-01","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42198dc15b86f54f16453870","versionStart":"2025-01-01","quote":"§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-99891934c77ec615385ddb73","versionStart":"2025-01-01","quote":"§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b93a1b4e6a5e09a58472443","quote":"[Afdeling 5.6.1. Brandbare vloeistoffen (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fe0fd895257e91c08353b0a7","quote":"[Afdeling 5.17.4. Gevaarlijke vaste stoffen en vloeistoffen (verv. BVR 16 mei 2014, art. 271, I: 1 juni 2015)]"}],"actor":{"text":"The operator of an existing underground tank for flammable liquids (chapter 5.6) or dangerous liquids (section 5.17.4).","evidenceIds":["e3","e4"]},"action":{"text":"Is not bound, for the existing tank, its pipes and filling point, by the distance and prohibition rules or by the provisions of the section (afdeling 5.6.1 or afdeling 5.17.4) on the construction and installation method of the tanks, the pipes and the filling point.","evidenceIds":["e3","e4","e7","e8"]},"conditions":[{"text":"The tank is an existing tank under art. 5.6.1.2.11 § 1 or art. 5.17.4.2.11 §§ 1-2.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"When an existing tank is replaced, the new tank meets all requirements of the decree, except the separation distances.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…); arts. 5.6.1.2.11 and 5.17.4.2.11 are shown in the version 'vanaf 2025-01-01'. Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both as '01/01/2025 - ...' (no end date, no later or future version) and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","The rules for existing tanks are split into lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5 (definition), lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a (exemption from distance, prohibition, construction and installation rules, with the replacement rule), lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1 (first general inspection, corrosivity investigation, periodic inspections) and lk-b380981e-24ca-42cd-a683-95e77faaf170 (retrofit of overfill protection, leak detection and cathodic protection); the leak-detection exemptions of art. 5.6.1.2.11 § 5 and art. 5.17.4.2.11 § 6 are in lk-da869569-47a9-4349-a4ba-d0e85838fd20.","The exemption reaches only the rules it names; the first general inspection, corrosivity investigation and periodic inspections (lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1) and the retrofit duties (lk-b380981e-24ca-42cd-a683-95e77faaf170) of the same articles still apply. 'Deze afdeling' is the section: the archived table of contents places subsection 5.6.1.2 (underground tanks) with the general provisions of subsection 5.6.1.1 in afdeling 5.6.1, and subsection 5.17.4.2 with subsection 5.17.4.1 (general provisions) and the further subsections in afdeling 5.17.4 (e7, e8). Which particular provisions of the section count as 'constructie- en installatiewijze' rules was not settled for each article; see for example lk-d902d2a4-18d7-410d-9e14-4136b50172b3 for an open question of that kind.","For a renovation or tank-replacement job the replacement rule matters most: the new tank loses the existing-tank exemption except for separation distances. Flie must not decide that a tank is exempt.","LR5 improvement 2026-12-23: split from the compound record lk-45e3b5d9-db66-4fba-8950-92ca394f8299, which a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c) and two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined a definition, an exemption and inspection duties and omitted the corrosivity investigation, the retrofit duties and the replacement rule; this record states the exemption, with the replacement rule as its exception. The parallel provisions of chapter 5.6 and section 5.17.4 are kept together with their differences stated. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-29312abc7e2d9c96e7ea0a32) found that the title and action narrowed 'de bepalingen van deze afdeling' to the subsection; the exemption is now stated for the provisions of the section (afdeling 5.6.1 or 5.17.4) on the construction and installation method, citing the section headings, with the choice of provisions left open. The currency limitation relies on the Codex consolidation of 13 December 2026.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-45e3b5d9-db66-4fba-8950-92ca394f8299","evidenceIds":["e3"],"note":"Atomic successor: exemption of existing tanks (art. 5.6.1.2.11 § 2, art. 5.17.4.2.11 § 3) with the replacement rule."},{"type":"DEPENDS_ON","target":"lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5","evidenceIds":["e3","e4"],"note":"'Bestaande houders' are defined in § 1 (and, for group 3, § 2) of the same articles."}]}
```

## lk-b137a10c-912b-4ea1-9ccc-3f7048b0e842

- inputSha256: `ab91e23b0381f1c4800603129ce467ad667848b89ec4de8cf5cbff355e2f0e61`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-099eb7ec7d377d3a1f246522 (context), flemish-vlarem-ii-1995/p-243232e6ddf8b41cee082a2c (cited), flemish-vlarem-ii-1995/p-73bf616f1d909c1f1b2e9231 (cited), flemish-vlarem-ii-1995/p-a732b6a0e8dee6ec7d6c2189 (context), flemish-vlarem-ii-1995/p-8a9c05863872fd03c8cd9894 (cited), flemish-vlarem-ii-1995/p-d3888da469f4e3be5b7c1329 (cited), flemish-vlarem-ii-1995/p-e445e7821cb9408b55597320 (context), flemish-vlarem-ii-1995/p-33d30e0258ba99e1d11f7d37 (context), flemish-vlarem-ii-1995/p-72266b342b6e3c5927225b00 (cited), flemish-vlarem-ii-1995/p-2f93e72319af4fe25d235fa4 (cited), flemish-vlarem-ii-1995/p-da13fe2138ddc642a311ed9d (cited), flemish-vlarem-ii-1995/p-97bec8d205a23630325cd0a6 (cited), flemish-vlarem-ii-1995/p-7ab08eeb4a18321553821fce (context), flemish-vlarem-ii-1995/p-b8685eeb55de17fb2d2ed40d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b137a10c-912b-4ea1-9ccc-3f7048b0e842","kind":"obligation","title":"VLAREM II art. 5.17.3.1.6 § 1, 1° and 5°, and art. 5.16.1.6 § 1, 1° and 5° (installation pipes for gases, installations placed after 1 January 2009): pipes and their couplings are made of tubes with properties compatible with the pressure and temperature conditions and the conveyed fluid, for liquefied commercial propane, butane or their mixtures of high-weldability steel conforming to a standard for gases under pressure, or of another material giving equal guarantees; the necessary measures prevent a pressure in liquid-phase pipes that exceeds the pipe's PS by more than 20%, and the environmental expert may allow other measures against unsafe overpressure; for the expanded-gas side of propane and butane stores in fixed unrefrigerated tanks standard NBN D 51-006 replaces these rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-243232e6ddf8b41cee082a2c","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.6. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a9c05863872fd03c8cd9894","versionStart":"2014-10-04","quote":"ART. 5.16.1.6. (vanaf 2014-10-04)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"§1. Voor de installatieleidingen voor gevaarlijke gassen gelden de volgende voorschriften:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3888da469f4e3be5b7c1329","versionStart":"2014-10-04","quote":"§ 1. Voor de installatieleidingen voor samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen gelden de volgende voorschriften :"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-72266b342b6e3c5927225b00","versionStart":"2015-06-01","quote":"§3. Wat betreft de pijpleidingen en slangen voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan bij opslagplaatsen voor deze gassen in vaste ongekoelde houders, worden, voor de elementen in contact met het ontspannen gas, de bovenstaande bepalingen en artikel 5.17.3.1.7 echter vervangen door de norm NBN D 51-006 “Binnenleidingen voor commercieel butaan of propaan in gasfase op een werkdruk van maximum 5 bar en plaatsing van de verbruikstoestellen”."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da13fe2138ddc642a311ed9d","versionStart":"2014-10-04","quote":"§ 3. Wat betreft de pijpleidingen en slangen voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan bij opslagplaatsen voor deze gassen in vaste ongekoelde houders, worden, voor de elementen in contact met het ontspannen gas, de bovenstaande bepalingen en de bepalingen van artikel 5.16.1.7 echter vervangen door de norm NBN D 51-006 « Binnenleidingen voor commercieel butaan of propaan in gasfase op een werkdruk van maximum 5 bar en plaatsing van de verbruikstoestellen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f93e72319af4fe25d235fa4","versionStart":"2015-06-01","quote":"§4. Paragraaf 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-97bec8d205a23630325cd0a6","versionStart":"2014-10-04","quote":"§ 4. De bepalingen van de paragrafen 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"1° de pijpen en hun koppelingen zijn vervaardigd uit buizen met eigenschappen die verenigbaar zijn met de druk- en temperatuursvoorwaarden en het vervoerde fluïdum; voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan dienen zij van staal te zijn met hoge lasbaarheid conform een norm bedoeld voor gassen onder druk; een ander materiaal dat de vermelde hoedanigheden evenveel waarborgt, mag eveneens worden gebruikt;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3888da469f4e3be5b7c1329","versionStart":"2014-10-04","quote":"1° de pijpen en hun koppelingen zijn vervaardigd uit buizen met eigenschappen die verenigbaar zijn met de druk- en temperatuursvoorwaarden en het vervoerde fluïdum; voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan dienen zij van staal te zijn met hoge lasbaarheid conform een norm bedoeld voor gassen onder druk; een ander materiaal dat de vermelde hoedanigheden evenveel waarborgt, mag eveneens worden gebruikt;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"5° de nodige maatregelen zijn getroffen om te voorkomen dat in de leidingen van de vloeibare fase een druk zou kunnen ontstaan die de druk PS van de leiding met meer dan 20 % overtreft;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3888da469f4e3be5b7c1329","versionStart":"2014-10-04","quote":"5° de nodige maatregelen zijn getroffen om te voorkomen dat in de leidingen van de vloeibare fase een druk zou kunnen ontstaan die de druk PS van de leiding met meer dan 20 % overtreft;"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"De milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen kan andere maatregelen toestaan om te beletten dat overdrukken een onveilige toestand veroorzaken."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3888da469f4e3be5b7c1329","versionStart":"2014-10-04","quote":"De milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen kan andere maatregelen toestaan om te beletten dat overdrukken een onveilige toestand veroorzaken."}],"actor":{"text":"The operator of a store of dangerous gases (section 5.17.3) or of an installation under chapter 5.16, for its installation pipes and hoses.","evidenceIds":["e3","e4"]},"action":{"text":"Uses pipes and couplings of suitable material and takes measures against overpressure in liquid-phase pipes.","evidenceIds":["e9","e10","e11","e12"]},"conditions":[{"text":"Paragraphs 1 to 3 of both articles apply to installations placed after 1 January 2009 (§ 4).","evidenceIds":["e7","e8"]},{"text":"For liquefied commercial propane, butane or mixtures, pipes are of high-weldability steel conforming to a standard for gases under pressure; another material giving equal guarantees may also be used.","evidenceIds":["e9","e10"]},{"text":"Measures prevent a pressure in liquid-phase pipes more than 20% above the pipe's PS.","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"The environmental expert in the discipline tanks for gases or dangerous substances may allow other measures to prevent overpressure from causing an unsafe situation.","evidenceIds":["e13","e14"]},{"text":"For pipelines and hoses for liquefied commercial propane, butane or mixtures at stores of these gases in fixed unrefrigerated tanks, the elements in contact with the expanded gas follow standard NBN D 51-006 instead of these provisions and art. 5.17.3.1.7 or art. 5.16.1.7 (§ 3).","evidenceIds":["e5","e6"]}],"timing":[{"text":"For installations placed after 1 January 2009; article versions from 1 June 2015 (art. 5.17.3.1.6) and 4 October 2014 (art. 5.16.1.6).","evidenceIds":["e7","e8","e1","e2"]}],"quantities":[{"text":"Pressure in liquid-phase pipes not more than 20% above PS.","evidenceIds":["e11","e12"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 9 December 2026, carried over from lk-450cce78): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.16.1.6 (from 4 October 2014) and arts. 5.17.3.1.3 and 5.17.3.1.6 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read.","Paragraph 1, 2° (maximum working pressure of fixed pipes, with the reference to annex 5.16.4) and § 2 (all parts designed for the properties of the gas) were read and are not claimed; annex 5.16.4 and standard NBN D 51-006 were not read.","For Flie: a gas installer or a company with its own gas tank may keep its installation documents; Flie must not decide whether a pipe meets these rules.","LR5 improvement 2026-12-23: split from the compound record lk-450cce78-8881-4f92-bc84-d692d004390f, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined several independently amendable requirements of two regimes; this record states pipe material (§ 1, 1°) and overpressure measures (§ 1, 5°), with the § 3 replacement by NBN D 51-006 and the § 4 scope. The identically worded rules of art. 5.17.3.1.6 (section 5.17.3) and art. 5.16.1.6 (chapter 5.16) are kept together. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: split into lk-6e90c6bb-d533-45b9-b0c0-8abc98027660 (§ 1, 1°, pipe and coupling material) and lk-1ee584bf-f506-4d8d-b82e-e96a41fc7d87 (§ 1, 5°, overpressure measures with the expert's alternative measures) after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-29312abc7e2d9c96e7ea0a32) found the record compound. The original text is kept for history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-450cce78-8881-4f92-bc84-d692d004390f","evidenceIds":["e9"],"note":"Atomic successor: § 1, 1° and 5° (pipe material, overpressure)."}],"lifecycle":{"state":"SPLIT","reason":"Compound record joining two independently amendable requirements of VLAREM II art. 5.17.3.1.6 § 1 and art. 5.16.1.6 § 1: 1° (pipe and coupling material) and 5° (overpressure measures for liquid-phase pipes, with the expert's power to allow other measures); two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-29312abc7e2d9c96e7ea0a32) asked for a split. Original meaning and history are kept.","successorIds":["lk-6e90c6bb-d533-45b9-b0c0-8abc98027660","lk-1ee584bf-f506-4d8d-b82e-e96a41fc7d87"]}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-dd548b7f4e9e67fabc22086b (context by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1, lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
ART. 5.6.1.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.6.1.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of in een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-76b9ca247a2b39a0f7d2e1a3 (cited by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1, lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
ART. 5.6.1.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-2caa81e28b60f75ad2e528ad (context by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1, lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-1c7e271f764e626da1757b8b (context by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1, lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
ART. 5.17.4.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.17.4.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de voormelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit besluit, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-4c4f21627c46eacc47da6b28 (cited by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1, lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
ART. 5.17.4.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1c168efe819523938ba2b3a0 (context by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1, lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-vlarem-ii-1995 p-27cbe38b26c94a6b48b436d4 (cited by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1, lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-e58056b7286e2a3a785795fe (cited by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1, lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging en de klasse.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2 | 1 augustus 1997 | 1 augustus 1999
Brandbare vloeistoffen | 3 | 1 augustus 1998 | 1 augustus 2000
In afwachting van dit algemeen onderzoek mogen de houders in werking worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek overeenkomstig artikel 5.6.1.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.6.1.2.8 en 5.6.1.2.9.
```

### flemish-vlarem-ii-1995 p-38d0ed5c817b306df9cbf997 (context by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1)

```text
§4. Met behoud van de toepassing van de bijzondere voorwaarden die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° een kathodische bescherming die voldoet aan deze afdeling ;
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2 | 1 augustus 1998 | 1 augustus 2000
Brandbare vloeistoffen | 3 | 1 augustus 1999 | 1 augustus 2001
```

### flemish-vlarem-ii-1995 p-477abe92d5c5e8c01d510586 (cited by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1, lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-3db6330df5d8a3ab65656449 (cited by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1, lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging, de aard van de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | Binnen | buiten
Gevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2002 | 1 januari 2003
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.2.8 en 5.17.4.2.9.
In afwijking van het eerste en derde lid, worden voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, van de indelingslijst en bestemd zijn voor de verwarming van gebouwen, het algemeen onderzoek en het corrosiviteitsonderzoek of in vervanging de controlemethode zoals beschreven in artikel 5.17.4.2.8,§3, een eerste maal uitgevoerd vóór 1 augustus 2002.
```

### flemish-vlarem-ii-1995 p-f49ea190a66ab053235f03ab (context by lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1)

```text
§5. Met behoud van de toepassing van de bijzondere voorwaarden die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° een kathodische bescherming die voldoet aan dit hoofdstuk;
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1999 | 1 augustus 2001
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2003 | 1 januari 2005
```

### flemish-vlarem-ii-1995 p-099eb7ec7d377d3a1f246522 (context by lk-1ee584bf-f506-4d8d-b82e-e96a41fc7d87, lk-6e90c6bb-d533-45b9-b0c0-8abc98027660, lk-b137a10c-912b-4ea1-9ccc-3f7048b0e842)

```text
§4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing het zoneringsplan, ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-243232e6ddf8b41cee082a2c (cited by lk-1ee584bf-f506-4d8d-b82e-e96a41fc7d87, lk-6e90c6bb-d533-45b9-b0c0-8abc98027660, lk-b137a10c-912b-4ea1-9ccc-3f7048b0e842)

```text
ART. 5.17.3.1.6. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-73bf616f1d909c1f1b2e9231 (cited by lk-1ee584bf-f506-4d8d-b82e-e96a41fc7d87, lk-6e90c6bb-d533-45b9-b0c0-8abc98027660, lk-b137a10c-912b-4ea1-9ccc-3f7048b0e842)

```text
§1. Voor de installatieleidingen voor gevaarlijke gassen gelden de volgende voorschriften:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de pijpen en hun koppelingen zijn vervaardigd uit buizen met eigenschappen die verenigbaar zijn met de druk- en temperatuursvoorwaarden en het vervoerde fluïdum; voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan dienen zij van staal te zijn met hoge lasbaarheid conform een norm bedoeld voor gassen onder druk; een ander materiaal dat de vermelde hoedanigheden evenveel waarborgt, mag eveneens worden gebruikt;
2° voor de vaste leidingen is de maximale werkdruk als volgt te bepalen:
a) voor de elementen in contact met niet ontspannen gassen (vloeibare fase of gasvormige fase):
1) voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan is de maximale werkdruk de in bijlage 5.16.4 aangeduide waarde verhoogd met de grootste overdruk die door eventuele compressoren of pompen kan worden veroorzaakt;
2) voor de overige gassen is de maximaal toelaatbare werkdruk ten minste gelijk aan de maximale werkdruk van het aangesloten reservoir, vermeerderd met de overdruk veroorzaakt door de eventuele compressoren en pompen;
b) voor de elementen in contact met het ontspannen gas: de maximumdruk die na die ontspanner kan voorkomen;
3° eisen van maximaal toelaatbare druk (PS) en vervangtermijn voor buigbare vaste hydraulische slangen, voorzien van hun koppelingen:
a) ofwel zijn ze zo ontworpen en vervaardigd dat ze kunnen weerstaan aan een druk van:
1) 4 maal de maximale werkdruk voor de leidingen waarvan de nominale maat (DN) kleiner is dan 65;
2) 3 maal de maximale werkdruk voor de leidingen waarvan de nominale maat (DN) gelijk is aan of groter is dan 65;
dergelijke slangen worden ten minste vijf jaar na indienstneming vervangen door nieuwe;
b) ofwel mogen ze zijn ontworpen en vervaardigd voor een kleinere druk als ze sneller vervangen worden, of als ze na een bepaald aantal draaiuren automatisch buiten dienst gesteld worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt;
c) ofwel mag hieromtrent de gebruiksaanwijzing van de fabrikant strikt gevolgd worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en hij de gebruiksaanwijzing, de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt;
d) ofwel mag tenslotte een code van goede praktijk gevolgd worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en hij de code van goede praktijk, de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt.
4° de slangen voorzien van hun koppelingen en de vaste leidingen, worden, na het monteren, onderworpen aan een proefdruk gelijk aan 1,4 maal de maximale werkdruk met een minimum van 300 kPa; deze proef wordt zo uitgevoerd dat de dichtheid en ook de afwezigheid van vervormingen en van eventuele fouten die de veiligheid zouden kunnen schaden zo nauwkeurig mogelijk nagegaan worden;
mits akkoord van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, kunnen de hydrostatische druktesten vervangen worden door proeven met gas onder een druk van 1,2 maal de maximale werkdruk indien de pijpen bij de constructeur hydrostatisch werden getest op een druk van ten minste 1,5 maal de maximale werkdruk; Voor de aftapslangen voorzien van hun koppelingen aangesloten op de vloeibare fase is deze proef ten minste ieder jaar te hernieuwen; ze heeft plaats aan de maximale werkdruk;
5° de nodige maatregelen zijn getroffen om te voorkomen dat in de leidingen van de vloeibare fase een druk zou kunnen ontstaan die de druk PS van de leiding met meer dan 20 % overtreft;
De milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen kan andere maatregelen toestaan om te beletten dat overdrukken een onveilige toestand veroorzaken.
```

### flemish-vlarem-ii-1995 p-a732b6a0e8dee6ec7d6c2189 (context by lk-1ee584bf-f506-4d8d-b82e-e96a41fc7d87, lk-6e90c6bb-d533-45b9-b0c0-8abc98027660, lk-b137a10c-912b-4ea1-9ccc-3f7048b0e842)

```text
§ 4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing, het zoneringsplan ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-8a9c05863872fd03c8cd9894 (cited by lk-1ee584bf-f506-4d8d-b82e-e96a41fc7d87, lk-6e90c6bb-d533-45b9-b0c0-8abc98027660, lk-b137a10c-912b-4ea1-9ccc-3f7048b0e842)

```text
ART. 5.16.1.6. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-d3888da469f4e3be5b7c1329 (cited by lk-1ee584bf-f506-4d8d-b82e-e96a41fc7d87, lk-6e90c6bb-d533-45b9-b0c0-8abc98027660, lk-b137a10c-912b-4ea1-9ccc-3f7048b0e842)

```text
§ 1. Voor de installatieleidingen voor samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen gelden de volgende voorschriften :
1° de pijpen en hun koppelingen zijn vervaardigd uit buizen met eigenschappen die verenigbaar zijn met de druk- en temperatuursvoorwaarden en het vervoerde fluïdum; voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan dienen zij van staal te zijn met hoge lasbaarheid conform een norm bedoeld voor gassen onder druk; een ander materiaal dat de vermelde hoedanigheden evenveel waarborgt, mag eveneens worden gebruikt;
2° voor de vaste leidingen is de maximale werkdruk als volgt te bepalen :
a) voor de elementen in contact met niet ontspannen gassen (vloeibare fase en/of gasvormige fase), met uitzondering voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan, is de maximaal toelaatbare werkdruk ten minste gelijk aan de maximale werkdruk van het aangesloten reservoir, vermeerderd met de overdruk veroorzaakt door de eventuele compressoren en pompen;
b) voor de elementen in contact met het ontspannen gas : de maximumdruk die na die ontspanner kan voorkomen;
3° eisen van maximaal toelaatbare druk (PS) en vervangtermijn voor buigbare vaste hydraulische slangen, voorzien van hun koppelingen :
a) ofwel dienen ze zo te zijn ontworpen en vervaardigd dat ze kunnen weerstaan aan een druk van :
1) 4 maal de maximale werkdruk voor de leidingen waarvan de nominale maat (DN) kleiner is dan 65;
2) 3 maal de maximale werkdruk voor de leidingen waarvan de nominale maat (DN) gelijk is aan of groter is dan 65;
dergelijke slangen dienen ten minste vijf jaar na indienstneming vervangen door nieuwe;
b) ofwel mogen ze zijn ontworpen en vervaardigd voor een kleinere druk als ze sneller vervangen worden, of als ze na een bepaald aantal draaiuren automatisch buiten dienst gesteld worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt;
c) ofwel mag hieromtrent de gebruiksaanwijzing van de fabrikant strikt gevolgd wordt; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en hij de gebruiksaanwijzing, de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt;
d) ofwel mag tenslotte een code van goede praktijk gevolgd worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en hij de code van goede praktijk, de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt.
4° de slangen voorzien van hun koppelingen en de vaste leidingen, worden, na het monteren, onderworpen aan een proefdruk gelijk aan 1,4 maal de maximale werkdruk met een minimum van 300 kPa; deze proef wordt zo uitgevoerd dat de dichtheid en ook de afwezigheid van vervormingen en van eventuele fouten die de veiligheid zouden kunnen schaden zo nauwkeurig mogelijk nagegaan worden;
mits akkoord van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, kunnen de hydrostatische druktesten vervangen worden door proeven met gas onder een druk van 1,2 maal de maximale werkdruk indien de pijpen bij de constructeur hydrostatisch werden getest op een druk van ten minste 1,5 maal de maximale werkdruk; Voor de aftapslangen voorzien van hun koppelingen aangesloten op de vloeibare fase is deze proef ten minste ieder jaar te hernieuwen; ze heeft plaats aan de maximale werkdruk;
5° de nodige maatregelen zijn getroffen om te voorkomen dat in de leidingen van de vloeibare fase een druk zou kunnen ontstaan die de druk PS van de leiding met meer dan 20 % overtreft;
De milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen kan andere maatregelen toestaan om te beletten dat overdrukken een onveilige toestand veroorzaken.
```

### flemish-vlarem-ii-1995 p-e445e7821cb9408b55597320 (context by lk-1ee584bf-f506-4d8d-b82e-e96a41fc7d87, lk-6e90c6bb-d533-45b9-b0c0-8abc98027660, lk-b137a10c-912b-4ea1-9ccc-3f7048b0e842)

```text
§2. Alle onderdelen van de installatie, zoals afsluitkranen, ontspanners, kleppen, ventielen, slangen, dichtingen, zijn ontworpen en vervaardigd rekening houdend met de eigenschappen van het gebruikte gas.
```

### flemish-vlarem-ii-1995 p-33d30e0258ba99e1d11f7d37 (context by lk-1ee584bf-f506-4d8d-b82e-e96a41fc7d87, lk-6e90c6bb-d533-45b9-b0c0-8abc98027660, lk-b137a10c-912b-4ea1-9ccc-3f7048b0e842)

```text
§ 2. Alle onderdelen van de installatie, zoals afsluitkranen, ontspanners, kleppen, ventielen, slangen, dichtingen, zijn ontworpen en vervaardigd rekening houdend met de eigenschappen van het gebruikte gas.
```

### flemish-vlarem-ii-1995 p-72266b342b6e3c5927225b00 (cited by lk-1ee584bf-f506-4d8d-b82e-e96a41fc7d87, lk-6e90c6bb-d533-45b9-b0c0-8abc98027660, lk-b137a10c-912b-4ea1-9ccc-3f7048b0e842)

```text
§3. Wat betreft de pijpleidingen en slangen voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan bij opslagplaatsen voor deze gassen in vaste ongekoelde houders, worden, voor de elementen in contact met het ontspannen gas, de bovenstaande bepalingen en artikel 5.17.3.1.7 echter vervangen door de norm NBN D 51-006 “Binnenleidingen voor commercieel butaan of propaan in gasfase op een werkdruk van maximum 5 bar en plaatsing van de verbruikstoestellen”.
```

### flemish-vlarem-ii-1995 p-2f93e72319af4fe25d235fa4 (cited by lk-1ee584bf-f506-4d8d-b82e-e96a41fc7d87, lk-6e90c6bb-d533-45b9-b0c0-8abc98027660, lk-b137a10c-912b-4ea1-9ccc-3f7048b0e842)

```text
§4. Paragraaf 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009.
```

### flemish-vlarem-ii-1995 p-da13fe2138ddc642a311ed9d (cited by lk-1ee584bf-f506-4d8d-b82e-e96a41fc7d87, lk-6e90c6bb-d533-45b9-b0c0-8abc98027660, lk-b137a10c-912b-4ea1-9ccc-3f7048b0e842)

```text
§ 3. Wat betreft de pijpleidingen en slangen voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan bij opslagplaatsen voor deze gassen in vaste ongekoelde houders, worden, voor de elementen in contact met het ontspannen gas, de bovenstaande bepalingen en de bepalingen van artikel 5.16.1.7 echter vervangen door de norm NBN D 51-006 « Binnenleidingen voor commercieel butaan of propaan in gasfase op een werkdruk van maximum 5 bar en plaatsing van de verbruikstoestellen.
```

### flemish-vlarem-ii-1995 p-97bec8d205a23630325cd0a6 (cited by lk-1ee584bf-f506-4d8d-b82e-e96a41fc7d87, lk-6e90c6bb-d533-45b9-b0c0-8abc98027660, lk-b137a10c-912b-4ea1-9ccc-3f7048b0e842)

```text
§ 4. De bepalingen van de paragrafen 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009.
```

### flemish-vlarem-ii-1995 p-7ab08eeb4a18321553821fce (context by lk-1ee584bf-f506-4d8d-b82e-e96a41fc7d87, lk-6e90c6bb-d533-45b9-b0c0-8abc98027660, lk-b137a10c-912b-4ea1-9ccc-3f7048b0e842)

```text
ART. 5.17.3.1.7. (vanaf 2015-06-01)
Voor ondergrondse gasreservoirs en gasleidingen gekoppeld aan deze reservoirs, geplaatst na 1 januari 2009, gelden bijkomend de volgende voorschriften:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de installatie, de bekleding en de uitrusting worden uitgevoerd volgens een code van goede praktijk;
2° bij gevaar voor overstroming of hoge waterstand worden de nodige voorzieningen aangebracht om te beletten dat een reservoir zou worden opgelicht;
3° de vereiste maatregelen worden getroffen om de ondergrondse reservoirs en leidingen maximaal te beschermen tegen mechanische beschadiging;
4° de ondergrondse houders worden met een ten minste 50 cm dikke laag grond of een ander aangepast inert materiaal bedekt. Voor LPG-houders met een maximaal inhoudsvermogen van 5.000 l volstaat een bedekking van 30 cm in plaats van 50 cm, mits de bovenzijde van de houder over de gehele lengte en over voldoende breedte tegen graafwerken wordt beschermd door een oordeelkundig geplaatst kunststofnet.
De ondergrondse metalen reservoirs en leidingen worden voorzien van een bekleding met een totale diëlektrische weerstand van ten minste 10 kV.
Vóór de plaatsing van een metalen houder en de erbij horende leidingen:
a) binnen een waterwingebied of een beschermingszone type I of II,
of
b) in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn,
wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5. Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief". De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van bovenvernoemde bepaling van corrosiviteit mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
Kathodische bescherming:
1° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek "weinig corrosief" is, is kathodische bescherming niet noodzakelijk.
Bij kathodische bescherming wordt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal gebracht van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt dit potentiaal ten minste -950 mV.
Bij kathodische bescherming zijn de bovengrondse leidingen geïsoleerd van de ondergrondse leidingen.
5° nadat het reservoir in de uitgraving is geplaatst en alvorens hij wordt bedekt, gaat de milieudeskundige in de discipline bodemcorrosie na of de bekleding van het reservoir nog in goede staat verkeert en of de diëlektrische weerstand ervan voldoende is; indien dit niet het geval is, wordt de oorzaak opgespoord en verholpen, waarna de diëlektrische weerstand opnieuw wordt gemeten; teneinde de bekleding niet te beschadigen, mag bij een controlemeting niet getest worden op een hogere diëlektrische weerstand dan de door de constructeur gewaarborgde diëlektrische weerstand;
```

### flemish-vlarem-ii-1995 p-b8685eeb55de17fb2d2ed40d (context by lk-1ee584bf-f506-4d8d-b82e-e96a41fc7d87, lk-6e90c6bb-d533-45b9-b0c0-8abc98027660, lk-b137a10c-912b-4ea1-9ccc-3f7048b0e842)

```text
ART. 5.16.1.7. (vanaf 2015-06-01)
...
```

### flemish-vlarem-ii-1995 p-b2c6c787eed1d70c7bacdfda (context by lk-24ad7dc6-5ad9-4c3f-874e-0957289cb3cc, lk-2541596a-90ac-40be-9dcc-7a7965d1447b, lk-8aa2aafe-a849-4757-988e-7333e58abe21)

```text
§ 4. Voor nieuwe inrichtingen die op datum van inwerkingtreden van dit besluit regelmatig vergund dan wel gemeld zijn, gelden ze eveneens overeenkomstig de in § 3 bedoelde overgangsbepalingen, maar enkel voor wat die voorwaarden betreft die strenger zijn dan de voorwaarden die op datum van inwerkingtreden van dit besluit reeds van toepassing waren op hun uitbating.
```

### flemish-vlarem-ii-1995 p-78a75d56aafbb7ca60a2131d (cited by lk-24ad7dc6-5ad9-4c3f-874e-0957289cb3cc, lk-2541596a-90ac-40be-9dcc-7a7965d1447b, lk-8aa2aafe-a849-4757-988e-7333e58abe21)

```text
§ 5. Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een nieuwe inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning.
De inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, gelden evenmin voor elke nieuwe verandering van de vergunde of gemelde nieuwe inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten.
De inplantingsregels die voor gevaarlijke producten of brandbare vloeistoffen van toepassing of strenger worden louter door de inwerkingtreding van dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, zijn niet van toepassing op bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, als vermeld in artikel 3.2.3.1. Deze inplantingsregels zijn ook niet van toepassing bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-88ce722e096d2f1c8205818f (context by lk-24ad7dc6-5ad9-4c3f-874e-0957289cb3cc, lk-2541596a-90ac-40be-9dcc-7a7965d1447b, lk-8aa2aafe-a849-4757-988e-7333e58abe21)

```text
ART. 3.2.1.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (context by lk-24ad7dc6-5ad9-4c3f-874e-0957289cb3cc, lk-2541596a-90ac-40be-9dcc-7a7965d1447b)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-24ad7dc6-5ad9-4c3f-874e-0957289cb3cc, lk-2541596a-90ac-40be-9dcc-7a7965d1447b)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-24ad7dc6-5ad9-4c3f-874e-0957289cb3cc, lk-2541596a-90ac-40be-9dcc-7a7965d1447b)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9cc7bd580decffd86f33ddef (cited by lk-24ad7dc6-5ad9-4c3f-874e-0957289cb3cc, lk-2541596a-90ac-40be-9dcc-7a7965d1447b)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-7c8c3e4088f66bbb9c889cb8 (cited by lk-24ad7dc6-5ad9-4c3f-874e-0957289cb3cc, lk-2541596a-90ac-40be-9dcc-7a7965d1447b)

```text
§ 1 ingedeelde inrichtingen die niet beantwoorden aan de criteria terzake "bestaande inrichtingen",
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5bc786d2a6a49d8e08f51174 (context by lk-24ad7dc6-5ad9-4c3f-874e-0957289cb3cc, lk-2541596a-90ac-40be-9dcc-7a7965d1447b)

```text
§ 2 worden eveneens als nieuwe inrichtingen beschouwd, en dit voor wat de subrubriek 3.4. en 3.6.3. van de indelingslijst betreft, de hierna aangegeven ingedeelde inrichtingen die niet in werking waren op de erbij vermelde data, of waarvan de verwerkingscapaciteit sinds die data voor de desbetreffende stoffen met meer dan 100 % is vergroot:
- op 27 maart 1982, voor lozingen van kwik, zoals bedoeld in Richtlijn 82/176/EEG;
- op 24 oktober 1983, voor lozingen van cadmium, zoals bedoeld in Richtlijn 83/513/EEG;
- op 17 maart 1984, voor lozingen van kwik, zoals bedoeld in Richtlijn 84/156/EEG;
- op 17 oktober 1984, voor lozingen van hexachloorcyclohexaan (HCH), zoals bedoeld in Richtlijn 84/491/EEG;
- op 4 juli 1987, voor lozingen van tetrachloorkoolstof, zoals bedoeld in Richtlijn 86/280/EEG;
- op 4 juli 1987, voor lozingen van DDT, zoals bedoeld in Richtlijn 86/280/EEG;
- op 4 juli 1987, voor lozingen van 2,3,4,5,6-pentachloorfenol-l-hydroxy-benzeen en haar zouten (PCP), zoals be-doeld in Richtlijn 86/280/EEG;
- op 25 juni 1989, voor lozingen van aldrin, dieldrin, endrin en isodrin, zoals bedoeld in Richtlijn 88/347/EEG;
- op 25 juni 1989, voor lozingen van hexachloorbenzeen (HCB), zoals bedoeld in Richtlijn 88/347/EEG;
- op 25 juni 1989, voor lozingen van hexachloorbutadieen (HCBD), zoals bedoeld in Richtlijn 88/347/EEG;
- op 25 juni 1989, voor lozingen van chloroform, zoals bedoeld in Richtlijn 88/347/EEG;
- "de de subentiteit van het departement, bevoegd voor geluidshinder, bevoegd voor geluidshinder" : de subentiteit van het departement, bevoegd voor geluidshinder;
- "de afdeling, bevoegd voor het internationaal milieubeleid" : de subentiteit van het departement, bevoegd voor het internationaal beleid;
- "de Vlaamse minister" : de Vlaamse minister, bevoegd voor het leefmilieu;
- "de afdeling, bevoegd voor erkenningen" : de afdeling milieu, bevoegd voor de omgevingsvergunning : de afdeling binnen het Departement LNE van de Vlaamse overheid die bevoegd is voor de omgevingsvergunning;
- "gebied" : tenzij het anders is gepreciseerd in de indelingslijst of de desbetreffende hoofdstukken, afdelingen of subafdelingen, een van de volgende gebieden of categorieën van gebiedsaanduidingen :
a) een gebied, bepaald in de gewestplannen, met bestemmingsvoorschriften als vermeld in het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en de gewestplannen, en de ermee vergelijkbare gebieden;
b) een gebied, bepaald in de algemene of bijzondere plannen van aanleg;
c) als er een categorie van gebiedsaanduiding voor een gebied is aangegeven in de gewestelijke, provinciale of gemeentelijke ruimtelijke uitvoeringsplannen, definitief vastgesteld in uitvoering van de Vlaamse Codex Ruimtelijke Ordening een van de volgende categorieën van gebiedsaanduiding :
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-60c08c22d6f7ea1d47f31e3d (context by lk-24ad7dc6-5ad9-4c3f-874e-0957289cb3cc, lk-2541596a-90ac-40be-9dcc-7a7965d1447b)

```text
ART. 1.1.2. (vanaf 2026-12-12)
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

### flemish-vlarem-ii-1995 p-508ee31959387dcf8bf1b521 (context by lk-4adcb8ed-93fe-4789-bd92-420914f986b9)

```text
ART. 2.14.3.3. (vanaf 2014-10-04)
...
```

### flemish-vlarem-ii-1995 p-9c53f5c95fcfaf584dbafa82 (cited by lk-4adcb8ed-93fe-4789-bd92-420914f986b9, lk-5c921a57-8eea-47ea-acdd-e03af0314a65)

```text
ART. 3.2.3.1. (vanaf 2014-10-04)
Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:
1° die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen was vergund, of waarvoor voor 1 juni 2015 een milieuvergunningsaanvraag of mededeling kleine verandering voor de betrokken gevaarlijke producten of brandbare vloeistoffen is ingediend; of
2° opslag die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen in bedrijf is gesteld en waarvoor de melding is gebeurd voor 1 juni 2015, wanneer het in de derde klasse ingedeelde inrichtingen voor de betrokken opslag gevaarlijke producten of brandbare vloeistoffen betreft; of
3° opslag van gevaarlijke producten of brandbare vloeistoffen die op 1 juni 2015 aanwezig was en die vergunnings- of meldingsplichtig wordt overeenkomstig rubriek 6.4 of rubriek 17 zoals van toepassing vanaf 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-f306875d92221782b826f12f (cited by lk-4adcb8ed-93fe-4789-bd92-420914f986b9, lk-5c921a57-8eea-47ea-acdd-e03af0314a65)

```text
ART. 3.2.3.2. (vanaf 2014-10-04)
De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-fb5bc78eb57f5bc59ee7b01a (context by lk-4adcb8ed-93fe-4789-bd92-420914f986b9, lk-8aa2aafe-a849-4757-988e-7333e58abe21)

```text
ART. 59. (vanaf )
In artikel 3.2.1.2, §3, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 19 januari 1999 en 15 juni 1999, wordt punt a) opgeheven.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-dba01d42fe7e97d7493dfb54 (cited by lk-4adcb8ed-93fe-4789-bd92-420914f986b9)

```text
ART. 60. (vanaf )
Aan hoofdstuk 3.2 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2013, wordt een afdeling 3.2.3, die bestaat uit artikel 3.2.3.1 tot en met 3.2.3.4 toegevoegd, die luidt als volgt:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
“Afdeling 3.2.3. Overgangsbepalingen voor bestaande opslag van gevaarlijke producten en brandbare vloeistoffen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-67215c4bd8760ce2f1571957 (cited by lk-4adcb8ed-93fe-4789-bd92-420914f986b9)

```text
Art. 3.2.3.1. Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:
1° die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen was vergund, of waarvoor voor 1 juni 2015 een milieuvergunningsaanvraag of mededeling kleine verandering voor de betrokken gevaarlijke producten of brandbare vloeistoffen is ingediend; of
2° opslag die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen in bedrijf is gesteld en waarvoor de melding is gebeurd voor 1 juni 2015, wanneer het in de derde klasse ingedeelde inrichtingen voor de betrokken opslag gevaarlijke producten of brandbare vloeistoffen betreft; of
3° opslag van gevaarlijke producten of brandbare vloeistoffen die op 1 juni 2015 aanwezig was en die vergunnings- of meldingsplichtig wordt overeenkomstig rubriek 6.4 of rubriek 17 zoals van toepassing vanaf 1 juni 2015.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-cd45e198db8686fbdd1d25f6 (context by lk-4adcb8ed-93fe-4789-bd92-420914f986b9)

```text
Art. 3.2.3.2. De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden.
```

### flemish-vlarem-ii-1995 p-161658459248d49218d28d1e (context by lk-5c921a57-8eea-47ea-acdd-e03af0314a65)

```text
ART. 3.2.3.4. (vanaf 2014-10-04)
De afwijkingen die voor 1 juni 2015 zijn toegestaan en die betrekking hebben op de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, blijven tot het einde van de vergunningstermijn van toepassing overeenkomstig de voorwaarden in de afwijkingsbesluiten.
Deze besluiten worden door de exploitant ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-8f3d86b3f8a916990ed963d7 (context by lk-5c921a57-8eea-47ea-acdd-e03af0314a65)

```text
DEEL 3 TOEPASSINGSGEBIED VAN EN OVERGANGSBEPALINGEN VOOR DE MILIEUVOORWAARDEN VOOR INGEDEELDE IN-RICHTINGEN; HET OPLEGGEN VAN BIJZONDERE VER-GUNNINGSVOORWAARDEN
HOOFDSTUK 3.1. TOEPASSINGSGEBIED
3.1.1.
3.1.1. (23/02/2017 - ...)
HOOFDSTUK 3.2. OVERGANGSBEPALINGEN
Afdeling 3.2.1. Overgangsbepalingen voor bestaande inrichtingen
3.2.1.1.
3.2.1.1. (31/03/2012 - ...)
3.2.1.2.
3.2.1.2. (23/02/2017 - ...)
Afdeling 3.2.2. Veranderingen aan bestaande inrichtingen
3.2.2.1.
3.2.2.1. (31/03/2012 - ...)
3.2.2.2.
3.2.2.2. (23/02/2017 - ...)
[Afdeling 3.2.3. Overgangsbepalingen voor bestaande opslag van gevaarlijke producten en brandbare vloeistoffen (ing. BVR 16 mei 2014, art. 60, I: 4 oktober 2014)]
3.2.3.1.
3.2.3.1. (04/10/2014 - ...)
3.2.3.2.
3.2.3.2. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995 p-e6602274ca4bd4c996879389 (cited by lk-5c921a57-8eea-47ea-acdd-e03af0314a65)

```text
3.2.3.3.
3.2.3.3. (05/09/2016 - ...)
3.2.3.4.
3.2.3.4. (04/10/2014 - ...)
[Afdeling 3.2.4. Overgangsbepalingen voor bestaande vaste baden, open zwemgelegenheden en zones voor waterrecreatie (ing. BVR 3 mei 2019, art. 9, I: 1 oktober 2019)]
3.2.4.1.
3.2.4.1. (01/10/2019 - ...)
3.2.4.2.
3.2.4.2. (01/10/2019 - ...)
[HOOFDSTUK 3.3. BIJZONDERE MILIEUVOORWAARDEN (verv. BVR 27 november 2015, art. 192, I: 23 februari 2017)]
3.3.0.1.
3.3.0.1. (23/02/2017 - ...)
3.3.0.2.
3.3.0.2. (03/11/2026 - ...)
3.3.0.3.
3.3.0.3. (03/11/2026 - ...)
DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN
HOOFDSTUK 4.1. ALGEMENE VOORSCHRIFTEN
4.1.0.1.
4.1.0.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-3308133f00125722077959d6 (context by lk-5c921a57-8eea-47ea-acdd-e03af0314a65)

```text
Afdeling 4.1.1. Algemeen inplantingsvoorschrift voor inrichtingen van derde klasse.
4.1.1.1.
4.1.1.1. (... - ...)
Afdeling 4.1.2. Beste Beschikbare Technieken (BBT)
4.1.2.1.
4.1.2.1. (23/02/2017 - ...)
Afdeling 4.1.3. [Hygiëne en hinderbeheersing (verv. BVR7 juni 2013, art. 65, I: 20 september 2013)]
4.1.3.1.
4.1.3.1. (01/10/2019 - ...)
4.1.3.2.
4.1.3.2. (20/09/2013 - ...)
4.1.3.3.
4.1.3.3. (20/09/2013 - ...)
4.1.3.4.
4.1.3.4. (20/09/2013 - ...)
Afdeling 4.1.4. [Meet- en registratieverplichtingen]
4.1.4.1.
4.1.4.1. (23/02/2017 - ...)
4.1.4.2.
4.1.4.2. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-cafd1dadd5b56693fbddd637 (context by lk-5c921a57-8eea-47ea-acdd-e03af0314a65)

```text
ART. 3.2.2.2. (vanaf 2017-02-23)
De inplantingsregels zijn niet van toepassing op de verandering van een bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op 1 januari 1993 was toegelaten.
In afwijking van het eerste lid gelden de inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, evenmin voor de verandering van de bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten.
```

### flemish-vlarem-ii-1995 p-6526b84d86a4bdf6d2a8afd3 (cited by lk-5c921a57-8eea-47ea-acdd-e03af0314a65)

```text
ART. 3.3.0.1. (vanaf 2017-02-23)
De bijzondere milieuvoorwaarden bestaan uit een coherent geheel van voorschriften, maatregelen en verplichtingen om de hinder en de risico's afkomstig van de exploitatie van de ingedeelde inrichting of activiteit, voor de mens en het milieu tot een aanvaardbaar niveau te beperken.
Als dat noodzakelijk is, of, in voorkomend geval, ter uitvoering van Europese verplichtingen worden in de meldingsakte en in de omgevingsvergunning, vermeld in artikel 2, eerste lid, 6° respectievelijk 7°, van het decreet van 25 april 2014, bijzondere milieuvoorwaarden bepaald ter voorkoming en bestrijding van :
1° hinder en risico's als gevolg van de directe of indirecte inbreng van stoffen, trillingen, warmte, licht of geluid in lucht, water of bodem die de gezondheid van de mens of de milieukwaliteit kunnen aantasten;
2° risico's op ongevallen als gevolg van de exploitatie en de gevolgen daarvan voor de gezondheid van de mens en het milieu;
3° hinder en risico's door uitputting van hernieuwbare en niet-hernieuwbare hulpbronnen, de verspilling van materialen en energie in het algemeen alsook de schadelijke gevolgen voor mens en milieu, verbonden aan materiaalgebruik en -verbruik;
4° mobiliteitshinder.
```

### flemish-vlarem-ii-1995 p-f9ad4c0e03def92fc80a4129 (context by lk-5c921a57-8eea-47ea-acdd-e03af0314a65)

```text
ART. 4.1.2.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-4104a89df2d3248d5a143b8f (context by lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa, lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8)

```text
§6. Voor ondergrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of 17.3 van de indelingslijst zoals deze van toepassing was vóór 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4, en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden, dezelfde overgangsbepalingen als voor de houders, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-841cbaf349996066f6f0d3a1 (cited by lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa, lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8)

```text
ART. 5.6.1.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-d6ab3ac438921bd6c2a9942f (context by lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa, lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8)

```text
§1. Als lekken worden vastgesteld, treft de exploitant alle nodige maatregelen om explosiegevaar te voorkomen en verdere bodem- en grondwaterverontreiniging zoveel mogelijk te beperken.
```

### flemish-vlarem-ii-1995 p-e945e4d3081aa222e4ec1c06 (cited by lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa, lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8)

```text
§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat deze een geslaagde dichtheidsbeproeving, als vermeld in artikel 5.6.1.2.8, heeft ondergaan en een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-3d65297ed886fe814c21c2b9 (cited by lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa, lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid om de houder te verwijderen, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, met een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en gevuld met zand, schuim of een gelijkwaardig inert materiaal. Hierbij worden de nodige maatregelen inzake explosiebeveiliging en voorkoming van grondwaterverontreiniging getroffen.
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-90ed657e14799e3bee4d4026 (context by lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa, lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8)

```text
§6. Voor ondergrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-b44353b65dbb1b6a364c55e3 (cited by lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa, lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8)

```text
ART. 5.17.4.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-66a7852019cb9842bb5a814a (context by lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa, lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8)

```text
§1. Als lekken worden vastgesteld, treft de exploitant alle nodige maatregelen om explosiegevaar te voorkomen en verdere bodem- en grondwaterverontreiniging zoveel mogelijk te beperken.
```

### flemish-vlarem-ii-1995 p-dd4d491f365dbc468e47c5f7 (cited by lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa, lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8)

```text
§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat deze een geslaagde dichtheidsbeproeving zoals vermeld in artikel 5.17.4.2.8 heeft ondergaan en een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-31b3bc72f222f22882ba606f (cited by lk-7bfb9b13-1ba4-4ce9-904a-57174c706bfa, lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt, binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en gevuld met zand, schuim of een gelijkwaardig inert materiaal. De nodige maatregelen worden getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-1fcbbd894b08312933ad9daa (context by lk-8aa2aafe-a849-4757-988e-7333e58abe21)

```text
Art. 2.16.1. Overeenkomstig richtlijn 2012/27/EU van het Europees Parlement en de Raad van 25 oktober 2012 betreffende energie-efficiëntie tot wijziging van Richtlijnen 2009/125/EG en 2010/30/EU en houdende intrekking van de Richtlijnen 2004/8/EG en 2006/32/EG wordt de Europese Commissie door het Vlaams Energieagentschap via de geëigende kanalen binnen drie maanden na de beslissing op de hoogte gebracht van de beslissingen, genomen conform artikel 5.2.3bis.1.12, §2, tweede lid, artikel 5.43.2.34, §1, tweede lid, en artikel 5.43.3.19, tweede lid.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-70cbef968a2903144a3f26fb (cited by lk-8aa2aafe-a849-4757-988e-7333e58abe21)

```text
ART. 58. (vanaf )
In artikel 3.1.1, §5, van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, wordt een lid toegevoegd, dat luidt als volgt:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
“De inplantingsregels die voor gevaarlijke producten of brandbare vloeistoffen van toepassing of strenger worden louter door de inwerkingtreding van dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, zijn niet van toepassing op bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, als vermeld in artikel 3.2.3.1. Deze inplantingsregels zijn ook niet van toepassing bij hernieuwing van de milieuvergunning.”.
```

### flemish-vlarem-ii-1995 p-1e7231f6be7d459387cb735e (context by lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8)

```text
ART. 5.6.1.3.1. (vanaf 2025-01-01)
De houders worden in of boven een inkuiping geplaatst teneinde brandverspreiding, bodem- of grondwaterverontreiniging te voorkomen. Gelijkwaardige opvangsystemen kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit worden toegelaten.
Voor dubbelwandige houders, uitgerust met een permanent lekdetectiesysteem geldt deze verplichting niet. Het voormelde lekdetectiesysteem beantwoordt aan de bepalingen, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-f8d0bf10539dc2ec82eda533 (context by lk-930784f1-ffce-4ae8-80a2-d3fd7f081ff8)

```text
ART. 5.17.4.3.1. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-8de4c898266316b00a8a4a4b (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-21b3ce47e643b0f82c0add35 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§5. Voor bestaande houders voor opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-42198dc15b86f54f16453870 (cited by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-f8b411ef5992fafcf2d2afc2 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
ART. 5.6.1.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-435c3cb5be66d57deba089f5 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§6. Voor bestaande houders voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:
1° minder dan 5000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;
2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-99891934c77ec615385ddb73 (cited by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-d6672cf9ac46a2a5c0f41392 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
ART. 5.17.4.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-a3fc27905581241658773ed6 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
[Afdeling 5.5.1. Algemene bepalingen (ing. BVR 7 juni 2013, art. 128, I: 20 september 2013)]
5.5.1.1.
5.5.1.1. (20/09/2013 - ...)
5.5.1.2.
5.5.1.2 (03/11/2026 - ...)
5.5.1.3.
5.5.1.3. (03/11/2026 - ...)
5.5.1.4.
5.5.1.4. (23/02/2017 - ...)
5.5.1.5.
5.5.1.5. (23/02/2017 - ...)
5.5.1.6.
5.5.1.6. (03/11/2026 - ...)
5.5.1.7.
5.5.1.7. (01/06/2015 - ...)
[Afdeling 5.5.2. Inrichtingen voor de opslag en het behandelen van restvloeistoffen, en inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die behoren bij een inrichting voor de opslag en het behandelen van restvloeistoffen (ing. BVR 7 juni 2013, art. 128, I: 20 september 2013)]
5.5.2.1.
5.5.2.1. (20/09/2013 - ...)
5.5.2.2.
5.5.2.2. (20/09/2013 - ...)
```

### flemish-vlarem-ii-1995 p-0b93a1b4e6a5e09a58472443 (cited by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
5.5.2.3.
5.5.2.3. (20/09/2013 - ...)
5.5.2.4.
5.5.2.4. (20/09/2013 - ...)
5.5.2.5.
5.5.2.1 (20/09/2013 - ...)
[HOOFDSTUK 5.6. BRANDSTOFFEN EN BRANDBARE VLOEISTOFFEN (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]
[Afdeling 5.6.1. Brandbare vloeistoffen (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]
[Subafdeling 5.6.1.1. Algemene bepalingen (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]
5.6.1.1.1.
5.6.1.1.1. (01/06/2015 - ...)
5.6.1.1.2.
5.6.1.1.2. (23/02/2017 - ...)
5.6.1.1.3.
5.6.1.1.3. (23/02/2017 - ...)
5.6.1.1.4.
5.6.1.1.4. (23/02/2017 - ...)
5.6.1.1.5.
5.6.1.1.5. (01/06/2015 - ...)
5.6.1.1.6.
```

### flemish-vlarem-ii-1995 p-d3fd8573a377fb5130632281 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
5.6.1.1.6. (01/06/2015 - ...)
5.6.1.1.7.
5.6.1.1.7. (01/06/2015 - ...)
5.6.1.1.8.
5.6.1.1.8. (01/06/2015 - ...)
5.6.1.1.9.
5.6.1.1.9. (01/10/2019 - ...)
5.6.1.1.10.
5.6.1.1.10. (01/01/2025 - ...)
5.6.1.1.11.
5.6.1.1.11. (01/01/2025 - ...)
5.6.1.1.12.
5.6.1.1.12. (01/06/2015 - ...)
5.6.1.1.13.
5.6.1.1.13. (01/06/2015 - ...)
5.6.1.1.14.
5.6.1.1.14. (01/01/2025 - ...)
[Subafdeling 5.6.1.2. Opslag van brandbare vloeistoffen in ondergrondse houders (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]
5.6.1.2.1.
5.6.1.2.1. (01/06/2015 - ...)
```

### flemish-vlarem-ii-1995 p-f48cca7c15521c8166f515db (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
5.17.3.3.2. (01/06/2015 - ...)
5.17.3.3.3.
5.17.3.3.3. (23/02/2017 - ...)
5.17.3.3.4.
5.17.3.3.4. (01/06/2015 - ...)
5.17.3.3.5.
5.17.3.3.5. (01/06/2015 - ...)
5.17.3.3.6.
5.17.3.3.6. (01/06/2015 - ...)
5.17.3.3.7.
5.17.3.3.7. (01/06/2015 - ...)
5.17.3.3.8.
5.17.3.3.8. (05/09/2016 - ...)
5.17.3.3.9.
5.17.3.3.9. (23/02/2017 - ...)
5.17.3.3.10.
5.17.3.3.10. (01/06/2015 - ...)
5.17.3.3.11.
5.17.3.3.11. (01/06/2015 - ...)
5.17.3.3.12.
```

### flemish-vlarem-ii-1995 p-fe0fd895257e91c08353b0a7 (cited by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
5.17.3.3.12. (23/02/2017 - ...)
5.17.3.3.13.
5.17.3.3.13. (01/06/2015 - ...)
5.17.3.3.14.
5.17.3.3.14. (01/06/2015 - ...)
5.17.3.3.15.
5.17.3.3.15. (01/06/2015 - ...)
5.17.3.3.16.
5.17.3.3.16. (23/02/2017 - ...)
5.17.3.3.17.
5.17.3.3.17. (23/02/2017 - ...)
[Afdeling 5.17.4. Gevaarlijke vaste stoffen en vloeistoffen (verv. BVR 16 mei 2014, art. 271, I: 1 juni 2015)]
[Subafdeling 5.17.4.1. Algemene bepalingen (verv. BVR 16 mei 2014, art. 271, I: 1 juni 2015)]
5.17.4.1.1.
5.17.4.1.1. (01/06/2015 - ...)
5.17.4.1.2.
5.17.4.1.2. (01/06/2015 - ...)
5.17.4.1.3.
5.17.4.1.3. (01/10/2019 - ...)
5.17.4.1.4.
```

### flemish-vlarem-ii-1995 p-223087ae37642202a3e71fc6 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
5.17.4.1.4. (23/02/2017 - ...)
5.17.4.1.5.
5.17.4.1.5. (01/06/2015 - ...)
5.17.4.1.6.
5.17.4.1.6. (23/02/2017 - ...)
5.17.4.1.7.
5.17.4.1.7. (01/06/2015 - ...)
5.17.4.1.8.
5.17.4.1.8. (01/10/2019 - ...)
5.17.4.1.9.
5.17.4.1.9. (01/10/2019 - ...)
5.17.4.1.10.
5.17.4.1.10. (26/11/2022 - ...)
5.17.4.1.11.
5.17.4.1.11. (01/06/2015 - ...)
5.17.4.1.12.
5.17.4.1.12. (23/02/2017 - ...)
5.17.4.1.13.
5.17.4.1.13. (01/10/2019 - ...)
5.17.4.1.14.
```

