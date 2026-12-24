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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at 025ad299b6203a19c0db83e39851e8e05743697e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at 025ad299b6203a19c0db83e39851e8e05743697e"
 }
]
```

## lk-0c880dab-98e3-4a7c-b154-4a04db9b43ff

- inputSha256: `5d0cf8ee500fd60d627cdf62db2197fb7755a64e4e5876e8fa8af4c7d71807b4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-a50a5af3cf235ae95b9a869f (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-ebce4aa5304a1412d91801fa (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-64f65492eda843ba1e93ba7c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0c880dab-98e3-4a7c-b154-4a04db9b43ff","kind":"exception","title":"VLAREM II annex 1, rubric 31.1 (stationary combustion engines and gas turbines, version from 3 November 2026): combustion engines set up on a construction site for actual construction, demolition or road works are not classified in rubric 31.1; fixed engines below 1 MW driving emergency generators or fire-water pumps and running less than 100 hours per calendar year are not classified, and their operator records their operating hours; otherwise the class follows the total nominal thermal input (class 3 from 300 kW up to 2,000 kW in an industrial zone or up to 500 kW elsewhere, class 2 up to 5,000 kW, class 1 above), with fixed emergency engines under 500 hours a year counted at 50%","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-ebce4aa5304a1412d91801fa","versionId":"1553169","versionStart":"2026-11-03","quote":"31. | Motoren met inwendige verbranding (stationaire motoren en gasturbines) (Voor machines met elektriciteitsproductie, voor het gedeelte elektriciteitsproductie: zie rubriek 12.1.)"},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-ebce4aa5304a1412d91801fa","versionId":"1553169","versionStart":"2026-11-03","quote":"31.1. | stationaire motoren en gasturbines met een totaal nominaal thermisch ingangsvermogen van:"},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-ebce4aa5304a1412d91801fa","versionId":"1553169","versionStart":"2026-11-03","quote":"Motoren met inwendige verbranding die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijn niet (in deze rubriek) ingedeeld."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-ebce4aa5304a1412d91801fa","versionId":"1553169","versionStart":"2026-11-03","quote":"Vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven, zijn niet ingedeeld in deze rubriek."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-ebce4aa5304a1412d91801fa","versionId":"1553169","versionStart":"2026-11-03","quote":"De exploitant van die installaties registreert de uren waarin ze in bedrijf zijn."},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-ebce4aa5304a1412d91801fa","versionId":"1553169","versionStart":"2026-11-03","quote":"Voor de vast opgestelde motoren met minder dan 500 bedrijfsuren per kalenderjaar die noodgeneratoren of bluswaterpompen aandrijven, moet het nominaal thermisch ingangsvermogen maar voor 50% in rekening worden gebracht voor het bepalen van het totaal nominaal thermisch ingangsvermogen."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-ebce4aa5304a1412d91801fa","versionId":"1553169","versionStart":"2026-11-03","quote":"31.1. | 1° | | a) | | | 300 kW tot en met 2.000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-ebce4aa5304a1412d91801fa","versionId":"1553169","versionStart":"2026-11-03","quote":"31.1. | 1° | | b) | | | 300 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-ebce4aa5304a1412d91801fa","versionId":"1553169","versionStart":"2026-11-03","quote":"31.1. | 2° | | a) | | | meer dan 2000 kW tot en met 5000 kW, als de inirchting volledig is gelegen in een industriegebied | | | | | | 2 | T | N"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-ebce4aa5304a1412d91801fa","versionId":"1553169","versionStart":"2026-11-03","quote":"31.1. | 2° | | b) | | | meer dan 500 kW tot en met 5000 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | T | N"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-ebce4aa5304a1412d91801fa","versionId":"1553169","versionStart":"2026-11-03","quote":"31.1. | 3° | | meer dan 5000 kW | | | | | | | | | 1 | T | N"}],"actor":{"text":"A company in Flanders that uses stationary combustion engines or gas turbines, such as generators or pumps.","evidenceIds":["e1","e2"]},"action":{"text":"Combustion engines set up on a construction site for the actual construction, demolition or road works are not classified under rubric 31.1.","evidenceIds":["e3"]},"conditions":[{"text":"Outside those exceptions, a stationary engine installation is classified by its total nominal thermal input: class 3 from 300 kW up to 2,000 kW when wholly in an industrial zone or up to 500 kW otherwise; class 2 above that up to 5,000 kW; class 1 above 5,000 kW.","evidenceIds":["e7","e8","e9","e10","e11"]},{"text":"For machines that produce electricity, the electricity-production part falls under rubric 12.1.","evidenceIds":["e1"]}],"exceptions":[{"text":"Fixed engines below 1 MW that drive emergency generators or fire-water pumps and run less than 100 operating hours per calendar year are not classified in rubric 31.1; their operator records the hours they run.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Fixed engines driving emergency generators or fire-water pumps with less than 500 operating hours per calendar year count for 50% of their nominal thermal input in the total.","evidenceIds":["e6"]},{"text":"Thresholds: 300 kW, 500 kW, 2,000 kW and 5,000 kW total nominal thermal input; 1 MW, 100 and 500 operating hours per calendar year for emergency engines.","evidenceIds":["e4","e6","e7","e8","e9","e10","e11"]}],"limitations":["Follow-up to research package rq-909e52951776994073f655216f026d05 (P1-076 phase 2, 9 December 2026), which skipped rubric 31 passages p-67b182fca9a97ce56a40df7f and p-8803a9e824143d14cb592c24 of flemish-vlarem-ii-1995 without checking whether a site generator is classified. Passage p-ebce4aa5304a1412d91801fa (flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03).","Source: VLAREM II annex 1 (classification list), rubrics 30 to 36.4, one Codex Vlaanderen article version (version ID 1553169) from 3 November 2026 with its table, extracted one row per table line with cells joined by ' | '. Phase 1 found no later or announced Codex version for this part of annex 1 on 9 December 2026 (the only announced annex 1 version is for rubrics 46 to 56.2, from 26 September 2027). 'inirchting' is spelled so in the source. The version from 3 November 2026 comes from the industrial emissions decree of 1 October 2026 (saved in its Codex text as flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, read in the follow-up of 10 December 2026, round 3). Its art. 41 changes in rubric 31 only rubrics 31.2, b), and 31.3 (column 6: 'P' replaced by 'M2'); for the whole list it renames column 6 from 'audit' to 'MBS' (environmental management systems, codes M1 and M2 replacing the audit codes E and P, art. 40) and repeals column 7 (annual report), so that the VLAREBO column becomes column 7. It does not change the wording, exceptions or classes of rubric 31.1, and no rubric 31.1 row carries a column 6 code. The earlier version of the rubric is not saved, so the rows were not compared word for word; the decree states that annex 1 was last amended before it by a decree of 11 September 2026, which is not saved. A Codex consolidation is not the Belgian Official Gazette.","The cells after the class number ('T', 'N') were not interpreted here. What each class entails (a permit or a notification) is set by the decree of 25 April 2014 on the environmental permit and its implementing rules, not read here.","The construction-site exception is limited to rubric 31.1 ('(in deze rubriek)'); a site generator may still fall under rubric 12.1 for its electricity production, and other rubrics (for example fuel storage in rubric 17 or 6.4) may apply. Rubric 12.1 is in the archived plain-text copy only, with ambiguous columns, and was not read. 'Eigenlijke bouw-, sloop- of wegenwerken' is not defined in the passage; whether a long-term depot generator or a generator on a site office yard counts was not researched.","Sectoral rules for rubric 31.1 are in chapter 5.31 of VLAREM II (articles shown as '...' in the version assigned to P1-076) and chapter 5.43; they were not proposed.","For Flie: a company's equipment list could mark a generator as 'site use' or 'fixed emergency generator' and, for the latter, keep an hours log entered by the office or a supervisor; Flie must not decide that an installation is or is not classified.","LR5 improvement 2026-12-24: split into lk-708923ba-1ef1-4d1c-b755-bf8942b36da4, lk-d7e19079-af36-424f-b151-8444c17d17e4, lk-925309ab-a523-4454-b163-6762066379ca, lk-abf2aacc-0f6b-4f85-b704-acbf31f3c4bf (construction-site exclusion; emergency-engine exclusion; operator's hours register; classes with the 50% rule); this record keeps its original text, evidence and history and is no longer the current statement. The successors also record that the decree of 11 September 2026 is archived and replaces only rubric 38.1, the rubric 12.1 exclusion of mobile site generating sets and the remark on overlap with rubric 43.3.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining four rules of rubric 31.1 with different triggers and actors (construction-site exclusion, emergency-engine exclusion, the operator's hours register and the classes with the 50% rule); two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-46c47a0159f8ab28e887432d) asked for a split. Original meaning and history are kept.","successorIds":["lk-708923ba-1ef1-4d1c-b755-bf8942b36da4","lk-d7e19079-af36-424f-b151-8444c17d17e4","lk-925309ab-a523-4454-b163-6762066379ca","lk-abf2aacc-0f6b-4f85-b704-acbf31f3c4bf"]}}
```

## lk-2093728b-4fda-4890-ab1b-9cd21e9f635c

- inputSha256: `37f85fca350ae4d08e2db0719d4107f4d011f98a0134e3f6bf81f42bcd763306`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-0c383e4e4dfe263fd1f0aae3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-3188d8af2700ae4c754c7990 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-be648d51382738f745eb011e (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-05137fec9946590a6bb4d997 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-2a3e94a84b605a7d2f53a362 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-d0e2b0b9b57aa6e33b475125 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-39540b031a1c8e32448c9ada (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b5b63e003a4acc957615ee34 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-cbe3e41d64ed0c33404d98da (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-ab77e3acc6ab7d98fb1a54c2 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-856a70c54385dbc6e5cdc06f (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2093728b-4fda-4890-ab1b-9cd21e9f635c","kind":"amendment","title":"Short-term action plans for air-quality alert thresholds (VLAREM II art. 2.5.2.4.2 and annex 2.5.3.9, as replaced by art. 22 and annex 9 of the decree of 1 October 2026, from 11 December 2026): where alert thresholds (now including PM2.5 50 µg/m3 and PM10 90 µg/m3 as daily averages) risk being exceeded in a zone, short-term action plans are adopted with emergency measures; they may control and, where necessary, temporarily suspend contributing activities, measures concerning construction works are to be considered, and the annex lists suspension of construction works among the emergency measures to consider","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-3188d8af2700ae4c754c7990","versionStart":"2026-12-11","quote":"Artikel 2.5.2.4.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:"},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-be648d51382738f745eb011e","versionStart":"2026-12-11","quote":"§1. Als in een bepaalde zone het risico bestaat dat de niveaus van verontreinigende stoffen een of meer van de alarmdrempels, vermeld in afdeling 4 van bijlage 2.5.3.1, die bij dit besluit is gevoegd, zullen overschrijden, worden er kortetermijnactieplannen vastgesteld, die op korte termijn de noodmaatregelen aanwijzen die genomen moeten worden om het risico van overschrijding of de duur van een dergelijke overschrijding te beperken."},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-05137fec9946590a6bb4d997","versionStart":"2026-12-11","quote":"kan er, naargelang van het geval, worden voorzien in effectieve maatregelen om activiteiten die bijdragen tot het risico op overschrijding van de respectieve grenswaarden, streefwaarden of alarmdrempels, te beheersen, en, als dat nodig is, tijdelijk te schorsen."},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-05137fec9946590a6bb4d997","versionStart":"2026-12-11","quote":"wordt de opname van maatregelen in die kortetermijnactieplannen ten aanzien van activiteiten als vervoer, bouwwerkzaamheden, industriële installaties, landbouw en het gebruik van producten en de verwarming van woningen, overwogen als dat geschikt is."},{"id":"e5","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-39540b031a1c8e32448c9ada","versionStart":"2026-12-11","quote":"De volgende maatregelen worden op korte termijn overwogen om de bronnen aan te pakken die bijdragen tot het risico dat de alarmdrempel wordt overschreden, afhankelijk van de plaatselijke omstandigheden en van de betrokken verontreinigende stof:"},{"id":"e6","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-39540b031a1c8e32448c9ada","versionStart":"2026-12-11","quote":"3° een schorsing van de uitvoering van bouwwerkzaamheden;"},{"id":"e7","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-ab77e3acc6ab7d98fb1a54c2","versionStart":"2026-12-11","quote":"als dagelijks gemiddelde gedurende drie opeenvolgende dagen of minder voor PM10 en PM2,5, op plaatsen die representatief zijn voor de luchtkwaliteit in een gebied van minimaal 100 km² of in een volledige zone als die een kleinere oppervlakte beslaat."},{"id":"e8","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-ab77e3acc6ab7d98fb1a54c2","versionStart":"2026-12-11","quote":"PM2,5 | 1 dag | 50 μg/m3\nPM10 | 1 dag | 90 μg/m3"},{"id":"e9","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-be648d51382738f745eb011e","versionStart":"2026-12-11","quote":"Als de mogelijkheden om het risico van een dergelijke overschrijding voor zwevende deeltjes (PM10 en PM2,5) te verminderen, zeer beperkt zijn door plaatselijke geografische en meteorologische omstandigheden en de specifieke kenmerken van huishoudelijke verwarmingssystemen, kan er een kortetermijnactieplan vastgesteld worden"},{"id":"e10","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-3188d8af2700ae4c754c7990","versionStart":"2026-12-11","quote":"Art. 2.5.2.4.2."},{"id":"e11","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."},{"id":"e12","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-be648d51382738f745eb011e","versionStart":"2026-12-11","quote":"Als er een risico bestaat dat de alarmdrempel voor ozon wordt overschreden, mag er worden beslist om geen kortetermijnactieplannen vast te stellen als er, rekening houdend met de geografische, meteorologische en economische omstandigheden, geen significant potentieel is om het risico, de duur of de ernst van een dergelijke overschrijding te verminderen."}],"actor":{"text":"The Flemish authorities that adopt short-term action plans; a construction company is affected only as operator of an activity that such a plan may control or suspend.","evidenceIds":["e1","e2"]},"action":{"text":"Short-term action plans are adopted when a zone risks exceeding an alert threshold; they may provide measures to control and, where necessary, temporarily suspend contributing activities; measures concerning activities such as transport and construction works are considered where appropriate, and the emergency measures to consider include suspending the execution of construction works.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Triggered by a risk that the alert thresholds of annex 2.5.3.1, section 4 will be exceeded in a zone; for PM10 and PM2.5 measured as a daily average over three consecutive days or less at places representative of at least 100 km2 or a whole smaller zone.","evidenceIds":["e2","e7"]}],"exceptions":[{"text":"Where the possibilities to reduce a PM10 or PM2.5 exceedance risk are very limited by local geography, meteorology and household heating systems, a plan limited to protecting the public and sensitive groups and to information on recommended behaviour may be adopted instead.","evidenceIds":["e9"]},{"text":"Where there is a risk that the ozone alert threshold will be exceeded, it may be decided not to adopt short-term action plans if, taking account of geographical, meteorological and economic conditions, there is no significant potential to reduce the risk, duration or severity of such an exceedance.","evidenceIds":["e12"]}],"timing":[{"text":"Article 2.5.2.4.2 is replaced from 11 December 2026 (arts. 22 and 42).","evidenceIds":["e1","e10","e11"]}],"quantities":[{"text":"Alert thresholds for particulate matter: PM2.5 50 µg/m3 and PM10 90 µg/m3, averaging period one day.","evidenceIds":["e7","e8"]}],"limitations":["Under the new art. 2.5.2.1.3 (passage p-110626bfcf463d37c64188e0, read, not cited) the VMM proposes and the Flemish Government adopts short-term action plans. The provision binds the authorities, not companies: it does not itself suspend any works. Whether a short-term action plan has been adopted, which zone it covers, and whether and how a suspension of construction works would be ordered and enforced (by whom, with what notice) were not researched; no such plan is archived.","The previous text (VLAREM II art. 2.5.2.4.2 § 2, archived `flemish-vlarem-ii-1995`, version 24 February 2011 to 10 December 2026) already allowed action plans to cover construction works; the new text adds that such measures are to be considered and lists suspension of construction works in annex 2.5.3.9. Alert thresholds for PM10 and PM2.5 are new according to the report to the Government (explanatory text, passage p-8c54767d4a5e6cfeefeeaa06, not law).","The extracted annex table is flattened; the information thresholds (afdeling 4, B) list the same PM values (passage p-856a70c54385dbc6e5cdc06f) and were not separately proposed. Read the official annex before using a value.","Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-46c47a0159f8ab28e887432d), the ozone opt-out of art. 2.5.2.4.2, § 1, second subparagraph (e12) was added as an exception.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-6684d369-5dee-42fa-9669-f7b4dcab6007

- inputSha256: `b5e42a151bdae5b2e154add6ccfe9e5c9ff7c93ab08c0198b9dab4114bed6a2a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6684d369-5dee-42fa-9669-f7b4dcab6007","kind":"threshold","title":"VLAREM II, annex 1, rubric 17.1.2.2: classes of stores of dangerous gases in fixed tanks by water capacity","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.1.2.2. | 1° | tot en met 3000 liter | | | | | 3\n17.1.2.2. | 2° | van meer dan 3000 liter tot en met 10.000 liter | | | | | 2 | T\n17.1.2.2. | 3° | van meer dan 10.000 liter | | | | | 1 | T | B | M2"},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1"}],"actor":{"text":"The operator of a store of dangerous gases in fixed tanks.","evidenceIds":["e1"]},"action":{"text":"Has an installation of class 3, 2 or 1 according to the combined water capacity.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For rubric 17, 'dangerous products' are the substances and mixtures referred to in the CLP Regulation, and, except for rubric 17.2, only dangerous products marked with at least one hazard pictogram as a labelling element under the CLP Regulation fall under the rubric.","evidenceIds":["e3","e4"]},{"text":"Rubric 17.1.2 (stores of dangerous gases) excludes the aerosol stores of rubric 17.1.1.","evidenceIds":["e5"]}],"exceptions":[{"text":"Pressure vessels that are part of compressors and buffer vessels are excluded; but a reserve of refrigerant in a storage tank whose outlet pipe is shut off from the cooling circuit is classified.","evidenceIds":["e1"]}],"timing":[{"text":"The quoted list is the version from 3 November 2026.","evidenceIds":["e2"]}],"quantities":[{"text":"Combined water capacity up to and including 3,000 litres: class 3. More than 3,000 up to and including 10,000 litres: class 2. More than 10,000 litres: class 1.","evidenceIds":["e1","e2"]}],"limitations":["The duties that follow from each class are not covered.","The record does not show that a particular tank or depot is classified or complies.","Read in the archived Codex text of VLAREM II. The Official Gazette texts of the decrees that set these article versions were not read.","Split on 23 December 2026 from lk-2a2ca13d-80ad-407d-9928-14c72c57f101; this record states only the classes of rubric 17.1.2.2.","LR5 improvement 2026-12-24: after a final review (claude-20261223-rv1330) and two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-46c47a0159f8ab28e887432d), quote e1 was extended to the bracketed counter-exception: a reserve of refrigerant in a storage tank whose outlet pipe is shut off from the cooling circuit is classified; the classes now say they use the combined (gezamenlijk) water capacity; the rubric 17 heading's limitation to CLP products marked with at least one hazard pictogram (e3, e4) and the exclusion of rubric 17.1.1 aerosols from rubric 17.1.2 (e5) were added as conditions.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2a2ca13d-80ad-407d-9928-14c72c57f101","evidenceIds":["e1"],"note":"Atomic successor: the classes of rubric 17.1.2.2."}]}
```

## lk-708923ba-1ef1-4d1c-b755-bf8942b36da4

- inputSha256: `0bd9f89ef14960c50b9f528df4a97a7ba0b854306a4319753e01a045f7f2e6af`
- dependencyDigests: `{"lk-abf2aacc-0f6b-4f85-b704-acbf31f3c4bf": "0f2d9c9956aa1887b89aec0d1fa3790c08ccaaa5a7e4726bb33ad35e63fd106e"}`
- passages: flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-a50a5af3cf235ae95b9a869f (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-ebce4aa5304a1412d91801fa (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-64f65492eda843ba1e93ba7c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-708923ba-1ef1-4d1c-b755-bf8942b36da4","kind":"exception","title":"VLAREM II annex 1, rubric 31.1 (stationary combustion engines and gas turbines, version from 3 November 2026): combustion engines set up on a construction site for the actual construction, demolition or road works are not classified in rubric 31.1","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-ebce4aa5304a1412d91801fa","versionId":"1553169","versionStart":"2026-11-03","quote":"31. | Motoren met inwendige verbranding (stationaire motoren en gasturbines) (Voor machines met elektriciteitsproductie, voor het gedeelte elektriciteitsproductie: zie rubriek 12.1.)"},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-ebce4aa5304a1412d91801fa","versionId":"1553169","versionStart":"2026-11-03","quote":"31.1. | stationaire motoren en gasturbines met een totaal nominaal thermisch ingangsvermogen van:"},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-ebce4aa5304a1412d91801fa","versionId":"1553169","versionStart":"2026-11-03","quote":"Motoren met inwendige verbranding die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijn niet (in deze rubriek) ingedeeld."}],"actor":{"text":"The operator of combustion engines set up on a construction site for the actual construction, demolition or road works, such as the engines of site generators or pumps.","evidenceIds":["e3"]},"action":{"text":"Combustion engines set up on a construction site for the actual construction, demolition or road works are not classified under rubric 31.1.","evidenceIds":["e3"]},"conditions":[{"text":"Rubric 31.1 covers stationary engines and gas turbines classified by their total nominal thermal input; the exclusion is limited to this rubric ('(in deze rubriek)').","evidenceIds":["e2","e3"]},{"text":"For machines that produce electricity, the electricity-production part falls under rubric 12.1.","evidenceIds":["e1"]}],"limitations":["For machines that produce electricity, rubric 31 refers the electricity-production part to rubric 12.1 (e1). Rubric 12.1 is archived in the separate Codex article version of annex 1, rubrics 10 to 15.6 (flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03, version ID 1553165, passage p-a4b8537bc20f041fa3930453), which excludes from rubric 12.1 mobile generating sets temporarily used to power tools, appliances and installations for the actual building, demolition or road works, and mobile emergency sets (stated in lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7). A fixed generator, for example at a yard, may still fall under rubric 12.1; other rubrics (for example fuel storage in rubric 17 or 6.4) may apply.","'Eigenlijke bouw-, sloop- of wegenwerken' is not defined in the passage; whether a long-term depot generator or a generator on a site office yard counts was not researched.","The classes of rubric 31.1 are stated in lk-abf2aacc-0f6b-4f85-b704-acbf31f3c4bf; the emergency-engine exclusion in lk-d7e19079-af36-424f-b151-8444c17d17e4.","Source: VLAREM II annex 1 (classification list), rubrics 30 to 36.4, one Codex Vlaanderen article version (version ID 1553169) from 3 November 2026 with its table, extracted one row per table line with cells joined by ' | '. Phase 1 found no later or announced Codex version for this part of annex 1 on 9 December 2026. The version from 3 November 2026 comes from the industrial emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01), whose art. 41 changes in rubric 31 only rubrics 31.2, b), and 31.3 and does not change the wording, exceptions or classes of rubric 31.1. That decree names a decree of 11 September 2026 as the last earlier amendment of annex 1; that decree is archived (flemish-vlarem-ii-explosives-amendment-decree-2026-09-11) and was read: its art. 1 replaces only rubric 38.1, from 3 November 2026 (art. 2), so it does not touch rubric 31. The earlier version of the rubric is not saved and was not compared word for word. A Codex consolidation is not the Belgian Official Gazette.","For Flie: a company's equipment list could mark an engine as 'site use'; Flie must not decide that an installation is or is not classified.","LR5 improvement 2026-12-24: split from lk-0c880dab-98e3-4a7c-b154-4a04db9b43ff, which joined the construction-site exclusion, the emergency-engine exclusion, the operator's duty to register the operating hours of those engines and the classes of rubric 31.1; two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-46c47a0159f8ab28e887432d) asked for this split. Evidence keeps the original IDs. Successors: lk-708923ba-1ef1-4d1c-b755-bf8942b36da4 (construction-site exclusion), lk-d7e19079-af36-424f-b151-8444c17d17e4 (emergency-engine exclusion), lk-925309ab-a523-4454-b163-6762066379ca (hours register), lk-abf2aacc-0f6b-4f85-b704-acbf31f3c4bf (classes).","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company's activity is classified, which rubric or class applies, or that it complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0c880dab-98e3-4a7c-b154-4a04db9b43ff","evidenceIds":["e3"],"note":"Atomic successor: the construction-site exclusion from rubric 31.1."},{"type":"EXCEPTION_TO","target":"lk-abf2aacc-0f6b-4f85-b704-acbf31f3c4bf","evidenceIds":["e3"],"note":"'zijn niet (in deze rubriek) ingedeeld': excludes site engines from the classes of rubric 31.1."}]}
```

## lk-c50f66c2-0170-47fc-af45-e9555aa98701

- inputSha256: `dfca773a67a702ee496364dee724031b6b3707b37f28ebf5d40cfd224fa5b7ca`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-10/p-44cf01f334723cc0a1f3bdcd (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-31c50edccae2c55576312163 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-361bb8252512ec7a1e4332c5 (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-4fe538d379aef43dee59aebb (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-78b2d92763b274a0ed8410f6 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-9a69e4f2e07d5c8600ad83b8 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-b0f2dcf605c4560975adf007 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-49a5b45774b735949ff6e5a8 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-5da3f713d884227c0742285c (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-d48999a4d8c028aed66f96f3 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-ff85aa410463a7a9e992127b (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-31dfe82627b7fefc30920e7e (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-2c3e65ae9ba57aff55efb9b4 (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-5f69bcd8954496c12018462e (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-25e93d6b2942dda40cb7ad83 (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-bbf277dc3dd5f04425977fbc (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-9f4657917077dc475d5f9452 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-68b767b36cde4fb694d033e9 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-1f71388a7e8ccff909ad58b2 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-435db22208bd8b80c6a8ab43 (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-c3ae21bb0912d63254a90f05 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-195f773dabbd0354dd393246 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-0e83babd7ae53fbe751c715d (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-ac39bb89dbeab29c65256242 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c50f66c2-0170-47fc-af45-e9555aa98701","kind":"obligation","title":"VLAREM II arts. 5.17.4.5.1 to 5.17.4.5.4 as they read from 12 December 2026 (Codex consolidation published 10 December 2026; new wording by arts. 16-19 of the decree of 12 September 2025): above-ground fixed rubric 17 tanks holding organic liquids with a vapour pressure above 13.3 kPa at 35 °C are checked for emissions to the atmosphere with an IR camera to EN 17628:2022, yearly (at most 16 months apart) if they hold liquids classified CMR 1A or 1B and two-yearly (at most 32 months apart) otherwise; tanks under 100 m³ (CMR) or 500 m³ (other liquids) are exempt unless part of activities under VLAREM title III chapter 3.7 or 3.9; measurements and the inspection report are by a recognised air laboratory, with an EN 15446:2008 alternative in § 6","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e13","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-31c50edccae2c55576312163","versionStart":"2026-12-12","quote":"Deze subafdeling is van toepassing op de opslagplaatsen, vermeld in rubriek 17 van de indelingslijst, als het bovengrondse vaste houders betreffen die organische vloeibare producten bevatten met een dampdruk van meer dan 13,3 kPa bij een temperatuur van 35 ° C."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-31c50edccae2c55576312163","versionStart":"2026-12-12","quote":"Deze subafdeling is niet van toepassing op de activiteiten, vermeld in rubriek 59 van de indelingslijst, tenzij die activiteiten ook onder het toepassingsgebied vallen van hoofdstuk 3.9 van titel III van het VLAREM van 16 mei 2014."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-4fe538d379aef43dee59aebb","versionStart":"2026-12-12","quote":"§1. Houders die periodiek of continu vloeistoffen die zijn ingedeeld als CMR 1A of 1B, bevatten, worden jaarlijks, zonder dat een periode van zestien maanden tussen twee opeenvolgende controles wordt overschreden, met behulp van een IR-camera conform EN 17628:2022 op emissies naar de atmosfeer gecontroleerd."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-4fe538d379aef43dee59aebb","versionStart":"2026-12-12","quote":"Houders met een volume kleiner dan 100 m³ die geen onderdeel vormen van activiteiten die onder het toepassingsgebied van hoofdstuk 3.7 of 3.9 van titel III van het VLAREM van 16 mei 2014 vallen, zijn vrijgesteld van de verplichting, vermeld in het eerste lid."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-78b2d92763b274a0ed8410f6","versionStart":"2026-12-12","quote":"§2. Voor houders die andere vloeistoffen bevatten dan vermeld in paragraaf 1, geldt een tweejaarlijkse controle, zonder dat een periode van tweeëndertig maanden tussen twee opeenvolgende controles wordt overschreden."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-78b2d92763b274a0ed8410f6","versionStart":"2026-12-12","quote":"Houders met een volume kleiner dan 500 m³ die geen onderdeel vormen van activiteiten die onder het toepassingsgebied van hoofdstuk 3.7 of 3.9 van titel III van het VLAREM van 16 mei 2014 vallen, zijn vrijgesteld van de verplichting, vermeld in het eerste lid."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-9a69e4f2e07d5c8600ad83b8","versionStart":"2026-12-12","quote":"§3. De controle wordt uitgevoerd op het moment dat de houders producten bevatten met een damspanning van meer dan 13,3 kPa bij een temperatuur van 35° C."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-b0f2dcf605c4560975adf007","versionStart":"2026-12-12","quote":"§4. Horizontale en bolvormige houders die reeds periodiek gecontroleerd worden op lekken in uitvoering van het meet- en beheersprogramma zoals vermeld in afdeling 4.4.6, zijn vrijgesteld van de verplichtingen, vermeld in paragraaf 1 en 2."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-5da3f713d884227c0742285c","versionStart":"2026-12-12","quote":"§6. Voor houders die niet voorzien zijn van een vlottend dak en waarvan alle potentiële emissiebronnen bereikbaar zijn met een meettoestel, vermeld in methode EN 15446 :2008, kan deze methode gehanteerd worden in plaats van de methode, vermeld in paragraaf 1. In dat geval worden de metingen uitgevoerd door een voor deze metingen erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b) van het VLAREL, of door de exploitant conform artikel 4.4.6.2.3, § 3. Exploitanten die opteren voor dit alternatief, maken hiervan melding bij de toezichthouder."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-d48999a4d8c028aed66f96f3","versionStart":"2026-12-12","quote":"De metingen, vermeld in artikel 5.17.4.5.2, worden uitgevoerd door een erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL van 19 november 2010."},{"id":"e23","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-ff85aa410463a7a9e992127b","versionStart":"2026-12-12","quote":"Van elke houder wordt door het erkende laboratorium een inspectierapport opgemaakt.\nDaarnaast wordt van elke controle een video-opname bewaard waaruit duidelijk blijkt dat alle onderdelen van de houder zijn gecontroleerd op lekken.\nDe rapporten en video-opnames worden door de exploitant voor een periode van vijf jaar ter beschikking gehouden van de toezichthouder."},{"id":"e24","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-5f69bcd8954496c12018462e","versionStart":"2026-12-12","quote":"De exploitant kan de metingen volgens EN 15446:2008 ook zelf uitvoeren als hij apparatuur en een code van goede praktijk hanteert die goedgekeurd zijn door een laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL van 19 november 2010, dat erkend is voor die meting."},{"id":"e25","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-9f4657917077dc475d5f9452","versionStart":"2026-12-12","quote":"- \"CMR 1A\": CMR-stof of CMR-mengsel van categorie 1A, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;\n- \"CMR 1B\": CMR-stof of CMR-mengsel van categorie 1B, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;"},{"id":"e26","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-49a5b45774b735949ff6e5a8","versionStart":"2026-12-12","quote":"§5. ..."},{"id":"e11","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-435db22208bd8b80c6a8ab43","versionStart":"2025-12-05","quote":"Artikel 2, 4° tot en met 14°, artikel 4 tot en met 19, 22 tot en met 27 en 55 treden in werking op 12 december 2026."},{"id":"e12","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-0e83babd7ae53fbe751c715d","versionStart":"2026-12-12","quote":"3° paragraaf 5 wordt opgeheven."}],"actor":{"text":"The operator (exploitant) of storages of rubric 17 with above-ground fixed tanks holding organic liquid products with a vapour pressure above 13.3 kPa at 35 °C; the measurements of art. 5.17.4.5.2 and the inspection report of each tank are by a recognised laboratory in the discipline air (VLAREL art. 6, 5°, b)), and the operator keeps the reports and video recordings.","evidenceIds":["e13","e22","e23"]},"action":{"text":"Have each tank that periodically or continuously holds liquids classified CMR 1A or 1B checked yearly, no more than sixteen months between two checks, and each tank holding other liquids every two years, no more than thirty-two months between two checks, for emissions to the atmosphere with an IR camera according to EN 17628:2022 (the IR-camera method is named in § 1 and § 6 calls it the method of § 1); the check is made while the tanks hold products with a vapour pressure above 13.3 kPa at 35 °C; the recognised laboratory makes an inspection report for each tank, a video recording of each check shows that all parts of the tank were checked for leaks, and the operator keeps reports and recordings available to the supervisor for five years.","evidenceIds":["e15","e17","e19","e21","e22","e23"]},"conditions":[{"text":"The subsection applies to storages of rubric 17 of the classification list consisting of above-ground fixed tanks that hold organic liquid products with a vapour pressure above 13.3 kPa at 35 °C.","evidenceIds":["e13"]},{"text":"CMR 1A and CMR 1B are defined in VLAREM II art. 1.1.2 (version from 12 December 2026) as CMR substances or mixtures of category 1A or 1B as defined in the CLP Regulation, described as carrying hazard statements H340, H350 and H360.","evidenceIds":["e25"]}],"exceptions":[{"text":"Tanks under 100 m³ are exempt from the yearly CMR check unless they form part of activities within the scope of chapter 3.7 or 3.9 of VLAREM title III.","evidenceIds":["e16"]},{"text":"Tanks under 500 m³ are exempt from the two-yearly check of tanks holding other liquids unless they form part of activities within the scope of chapter 3.7 or 3.9 of VLAREM title III.","evidenceIds":["e18"]},{"text":"Horizontal and spherical tanks already checked periodically for leaks under the measurement and control programme of section 4.4.6 are exempt from §§ 1 and 2.","evidenceIds":["e20"]},{"text":"The subsection does not apply to activities of rubric 59 of the classification list, unless they also fall within chapter 3.9 of VLAREM title III.","evidenceIds":["e14"]},{"text":"For tanks without a floating roof whose potential emission sources are all reachable with a measuring device of EN 15446:2008, that method may be used instead of the IR-camera method of § 1; the measurements are then made by a laboratory recognised for them in the discipline air or by the operator under art. 4.4.6.2.3, § 3 (which, from 12 December 2026, lets the operator measure itself with equipment and a code of good practice approved by a recognised laboratory), and the operator notifies the supervisor.","evidenceIds":["e21","e24"]}],"timing":[{"text":"Articles 16 to 19 of the decree of 12 September 2025, which give arts. 5.17.4.5.1 to 5.17.4.5.4 this wording, take effect on 12 December 2026; article 17, 3°, repeals § 5 (the first-check deadline of 31 December 2016), which the consolidation shows as '§5. ...'.","evidenceIds":["e11","e12","e26"]}],"quantities":[{"text":"Yearly check, at most sixteen months apart, for tanks holding CMR 1A or 1B liquids; two-yearly check, at most thirty-two months apart, for tanks holding other liquids.","evidenceIds":["e15","e17"]},{"text":"Volume exemptions below 100 m³ (§ 1) and below 500 m³ (§ 2); vapour-pressure threshold 13.3 kPa at 35 °C.","evidenceIds":["e13","e16","e18"]},{"text":"Reports and video recordings are kept for five years.","evidenceIds":["e23"]}],"limitations":["Source: the Codex Vlaanderen consolidation of VLAREM II as published on 10 December 2026 (SHA-256 2a6640cd…), whose articles 5.17.4.5.1 to 5.17.4.5.4 are headed '(vanaf 2026-12-12)', and the amending decree of 12 September 2025 (SHA-256 8875086c…) for its entry-into-force article 100 and the repeal of § 5. The proposition describes the rule from 12 December 2026 only; the version until 11 December 2026 (exemptions below 100 m³ and 500 m³ without the proviso for chapters 3.7 and 3.9, and rubric 16.3 cooling installations also excluded) is not restated. The Codex consolidation is publisher metadata, not the official text; publication in the Belgisch Staatsblad of 25 November 2025 and any later amendment were not verified.","Open point, not settled by the text from 12 December 2026: art. 5.17.4.5.3 says the measurements 'vermeld in artikel 5.17.4.5.2' are carried out by a recognised laboratory, while § 6 of that same article 5.17.4.5.2, in the same consolidated version, still lets the operator itself carry out the EN 15446:2008 alternative under art. 4.4.6.2.3, § 3, and art. 5.17.4.5.4 has the recognised laboratory make the inspection report for each tank. The consolidation keeps both side by side, so this is not an artefact of quoting the amending decree alone. One reading treats § 6 as a specific exception to art. 5.17.4.5.3 for the EN 15446:2008 alternative only; another reads art. 5.17.4.5.3 as now requiring a recognised laboratory for every measurement of art. 5.17.4.5.2. Neither reading is stated in the text; it should be checked with the competent authority or an advisor, and Flie must not present either as settled.","The Council of State (advice 77.841/1, point 10, in the amending decree's file) asked why these articles should not apply immediately to new installations with a transition for existing ones; the adopted article 100 keeps 12 December 2026 for all of them. The advice and the explanatory report are not law.","Whether a construction company's yard tank falls in scope depends on the rubric 17 classification and on the product: petrol (gasoline) has a vapour pressure above 13.3 kPa and is commonly classified carcinogenic category 1B, diesel normally is neither; neither point is stated in these passages and must be checked on the product's safety data sheet and the permit. Typical contractor tanks are far below 100 m³ and would then fall under the exemption; this is a reading, not a finding.","The CMR 1A and 1B definitions both list H340, H350 and H360; the category itself (1A or 1B under the CLP Regulation) is what distinguishes them.","The repair duties of art. 5.17.4.5.5 are not restated here.","VLAREL annex 3, 2° (wording from 7 February 2026) lists air laboratory packages L.11.1 (leak detection programmes (LDAR) and emission determination) and L.11.3 (Optical Gas Imaging in leak detection) (lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8); which package a laboratory must hold for this inspection was not verified.","LR5 improvement 2026-12-24: split into lk-db1690aa-5eae-4613-86c4-d91c4aecfcad, lk-05a27fda-3e87-4bd6-884f-04daff5274f9, lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a, lk-d7c9c564-1287-433b-8fe8-24cd83de62e1 (periodic IR-camera check; EN 15446:2008 alternative of § 6; recognised laboratory of art. 5.17.4.5.3; inspection report, video and retention of art. 5.17.4.5.4); this record keeps its original text, evidence and history and is no longer the current statement. The open point between art. 5.17.4.5.3 and § 6 is kept unresolved in the successors.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company's activity is classified, which rubric or class applies, or that it complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining four articles with different actors and timing (periodic leak check, EN 15446:2008 alternative, recognised-laboratory rule, report and retention); two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-46c47a0159f8ab28e887432d) asked for a split. Original meaning and history are kept.","successorIds":["lk-db1690aa-5eae-4613-86c4-d91c4aecfcad","lk-05a27fda-3e87-4bd6-884f-04daff5274f9","lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a","lk-d7c9c564-1287-433b-8fe8-24cd83de62e1"]}}
```

## lk-d6c12e1c-9674-46c8-829e-599379e9cec3

- inputSha256: `efc138d83bb6481a99cec36f7d16f5e500b25e7799e26f4efbcce9bea22f4a34`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-450bcef7eaa7ec2123293f4e (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-d7e58c62cdddecebd16b2acf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d6c12e1c-9674-46c8-829e-599379e9cec3","kind":"exception","title":"VLAREM II annex 1 (classification list, version from 3 November 2026), rubric 2 title exceptions 1 to 3: unless the annex says otherwise, temporary storage and sorting of waste at its place of production for an organised regular removal, and dismantling, cutting, pressing or sawing it there before collection, are part of the collection and transport chain and not a waste-processing installation; for a producer that works at external locations (such as a contractor) the operating seat or head office counts as the place of production; temporary storage and sorting at one operating seat of business waste from several operating seats of the same person is also excepted, but not for waste processors, collectors, dealers or brokers, nor for animal by-products managed or produced by processors of animal by-products","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-450bcef7eaa7ec2123293f4e","versionId":"1553161","versionStart":"2026-11-03","quote":"Afvalstoffen inrichtingen of activiteiten voor de verwerking van afvalstoffen overeenkomstig het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (Materialendecreet) en de uitvoeringsbesluiten ervan"},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-450bcef7eaa7ec2123293f4e","versionId":"1553161","versionStart":"2026-11-03","quote":"De volgende inrichtingen of activiteiten maken onder de vermelde voorwaarden deel uit van de inzameling- en transportketen van afvalstoffen. Ze zijn, tenzij anders bepaald in deze bijlage, geen inrichtingen of activiteiten voor de verwerking van afvalstoffen of handelingen die aan de verwerking van afvalstoffen voorafgaan:"},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-450bcef7eaa7ec2123293f4e","versionId":"1553161","versionStart":"2026-11-03","quote":"1. het demonteren, klieven, knippen, persen of zagen van afvalstoffen op de plaats van de productie, voorafgaand aan elke inzameling, als de mechanische behandelingen gebeuren in functie van een georganiseerde regelmatige afvoer van afvalstoffen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-450bcef7eaa7ec2123293f4e","versionId":"1553161","versionStart":"2026-11-03","quote":"2. de voorlopige opslag en het sorteren van afvalstoffen op hun plaats van productie, als de opslag en het sorteren gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-450bcef7eaa7ec2123293f4e","versionId":"1553161","versionStart":"2026-11-03","quote":"Als de producent van de afvalstoffen zijn normale bedrijfsactiviteit op externe locaties uitoefent, wordt voor toepassing van deze bepaling de exploitatiezetel of bedrijfszetel van de producent beschouwd als de plaats waar de afvalstoffen zijn geproduceerd;"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-450bcef7eaa7ec2123293f4e","versionId":"1553161","versionStart":"2026-11-03","quote":"3. de voorlopige opslag en het sorteren, op een exploitatiezetel, van bedrijfsafvalstoffen die afkomstig zijn van verschillende exploitatiezetels van dezelfde natuurlijke persoon of rechtspersoon, als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-450bcef7eaa7ec2123293f4e","versionId":"1553161","versionStart":"2026-11-03","quote":"Deze uitzondering geldt evenwel niet voor afvalstoffen die beheerd of geproduceerd worden door verwerkers van afvalstoffen of door inzamelaars, afvalstoffenhandelaars of -makelaars."},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-450bcef7eaa7ec2123293f4e","versionId":"1553161","versionStart":"2026-11-03","quote":"Deze uitzondering geldt ook niet voor dierlijke bijproducten die beheerd of geproduceerd worden door verwerkers van dierlijke bijproducten, maar is wel van toepassing voor dierlijke bijproducten die beheerd of geproduceerd worden door inzamelaars, handelaars of makelaars van dierlijke bijproducten"}],"actor":{"text":"A waste producer, including a company whose normal business activity is carried out at external locations (such as a construction contractor), that stores or sorts its own waste before removal.","evidenceIds":["e4","e5"]},"action":{"text":"Temporary storage and sorting of its waste at the place of production, which for such a producer is its operating seat or head office, for an organised regular removal, is part of the collection and transport chain and not a rubric 2 waste-processing installation or activity.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"The storage and sorting must serve an organised regular removal of the waste.","evidenceIds":["e4"]},{"text":"The exceptions apply unless the annex provides otherwise.","evidenceIds":["e2"]}],"exceptions":[{"text":"Dismantling, cutting, pressing or sawing waste at the place of production before any collection, for an organised regular removal, is also excepted.","evidenceIds":["e3"]},{"text":"Temporary storage and sorting at one operating seat of business waste from several operating seats of the same natural or legal person, for an organised regular removal, is also excepted.","evidenceIds":["e6"]},{"text":"The operating-seat exception does not apply to waste managed or produced by waste processors, collectors, waste dealers or brokers.","evidenceIds":["e7"]},{"text":"The operating-seat exception also does not apply to animal by-products managed or produced by processors of animal by-products, but does apply to animal by-products managed or produced by collectors, dealers or brokers of animal by-products.","evidenceIds":["e10"]}],"limitations":["Written in the phase 2 follow-up of batch P1-080 (9 December 2026), which resolves the report's open point on the classification list for the scope of the waste-installation propositions lk-120df18c-37da-4568-8a69-ca33f7962ca9 and lk-804f0903-4b0e-42ef-95a6-c45529efe058; no research package assigned these passages. Source: separately archived Codex article version of annex 1, rubrics 1 to 2.3.4.1 (flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03, version ID 1553161), whose extraction keeps one table row per line with the columns rubric, description, class, remarks, coordinator, MBS and VLAREBO.","Source: Codex Vlaanderen open data. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the version of annex 1, rubrics 1 to 2.3.4.1, quoted here (from 3 November 2026, version ID 1553161, no end date) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). Annex 1 in the version from 3 November 2026 is the result of arts. 40 and 41 of the industrial-emissions decree: column 6 is renamed 'MBS' (environmental management systems), its codes M1 (system checked by an external auditor) and M2 (own system), both under DABM art. 3.3.2, replace the audit letters E and P, the former column 7 (annual reporting under Regulation (EC) No 166/2006) is removed and the VLAREBO column becomes column 7. The title exceptions (e1 to e7, e10) are not amended by that decree. The decree of 11 September 2026 that the industrial-emissions decree names as the last earlier amendment of annex 1 is archived (flemish-vlarem-ii-explosives-amendment-decree-2026-09-11) and was read: its art. 1 replaces only rubric 38.1, so it does not amend the rubric 2 rows quoted here.","Not settled by the text: what counts as an 'organised regular removal' (frequency, contract with a collector) and whether sorting at the yard beyond simple separation of streams (for example crushing) stays within the exceptions; exception 1 covers mechanical treatment only at the place of production before collection. Rubric 2.2.2 d, 2° makes an express deviation from the title exception for vehicle wrecks only. A mobile crusher or screen used on a construction site is not covered by this proposition.","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-46c47a0159f8ab28e887432d), the classes of rubric 2.2.1 c) were removed from the title and quantities (with their quotes, former e8 and e9): they are a separate classification rule, already stated in lk-ca835b0c-ce69-4a9d-bce8-0c6db48a93b6 (rubric 2.2.1 a), c) and e)), and rubric 2.2.1 c) covers only installations where two or more waste streams are separated; storage of waste not linked to processing falls under rubric 2.1.1 (lk-16e677a0-7214-4132-b257-1fd1745abfbd), and other subrubrics may apply. Outside the title exceptions the applicable rubric must be read in those records. This record covers only title exceptions 1 to 3 of rubric 2; exceptions 4 to 9 (acceptance and take-back obligations, closed containers for multimodal transport, waste portable batteries at collection points, reuse centres for EEE, very small household WEEE and collection receptacles placed for municipalities) are not stated here. The exclusion of animal by-products managed or produced by processors of animal by-products from exception 3 was added (e10).","Rubric 2.1.2 (storage and transfer of waste not linked to processing, for example more than 1 tonne of bonded asbestos-cement waste in class 1) and rubric 2.2.2 a (storage and mechanical treatment of inert waste, up to 1,000 m3 class 2) are in the same source and were read but not proposed here.","For Flie: a yard or depot record could note that the company relies on the place-of-production exception and record the collector contract and pick-up dates the office enters; Flie must not decide that a yard is not classified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-e8766b27-bd12-4e53-a648-304a842fd507

- inputSha256: `a1946184bf68d9823672dcef79cf096c5ebdd72dbf7812ca3226a381a1e5f69e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-1fb83e5f8c3ae7c7880143c4 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-38063aaba5350e2b993fd58b (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-c7d80904f337a9ba9dcbcfe0 (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-1ebe0114477b848cebec94ed (context), flemish-vlarem-ii-1995/p-520caf2b9b3d1fac073b4ddb (context), flemish-vlarem-ii-1995/p-5c55f993247e4c3872de6dee (cited), flemish-vlarem-ii-1995/p-ba0b0de9b2f5ff9755e3678c (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-1f71388a7e8ccff909ad58b2 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-435db22208bd8b80c6a8ab43 (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-c3ae21bb0912d63254a90f05 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e8766b27-bd12-4e53-a648-304a842fd507","kind":"definition","title":"VLAREM II art. 1.1.2, general air-pollution definitions as replaced by the decree of 12 September 2025 (art. 2, 3°): a 'sfeerverwarmer' (outdoor heater) is a free-standing or built-in installation burning solid fuel and intended to heat outdoors; the term marks the exception to the open-air burning ban of VLAREM II art. 6.11.1 for burning dry untreated wood or solid fossil fuel in such a heater","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-38063aaba5350e2b993fd58b","quote":"3° in de titel “DEFINITIES LUCHTVERONTREINIGING (hoofdstuk 2.10, deel 3, 4, 5 en 6)” wordt de zinsnede “(hoofdstuk 2.10, deel 3, 4, 5 en 6)” vervangen door de zinsnede “(deel 2, 3, 4, 5 en 6)” en in de definities “DEFINITIES LUCHTVERONTREINIGING” worden de definities “ALGEMEEN” vervangen door wat volgt:"},{"id":"e2","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-c7d80904f337a9ba9dcbcfe0","quote":"17° sfeerverwarmer: vrijstaande of ingebouwde installatie waarvan de brandstof vast is en die bedoeld is om buitenshuis te verwarmen;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"is de verbranding in open lucht van welke stoffen ook verboden, behalve als het gaat om :"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"6° het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;"},{"id":"e5","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-435db22208bd8b80c6a8ab43","versionStart":"2025-12-05","quote":"Artikel 2, 4° tot en met 14°, artikel 4 tot en met 19, 22 tot en met 27 en 55 treden in werking op 12 december 2026."}],"actor":{"text":"Anyone who burns fuel in the open air in the Flemish Region, for example in a heater on a construction site or yard (art. 6.11.1 is addressed to no specific person).","evidenceIds":["e3"]},"action":{"text":"Treat as a 'sfeerverwarmer' only a free-standing or built-in installation whose fuel is solid and which is intended to heat outdoors; only burning dry untreated wood or solid fossil fuel in such a heater falls under exception 6° to the general ban on open-air burning.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The definition is one of the general air-pollution definitions of VLAREM II art. 1.1.2, whose heading now covers parts 2, 3, 4, 5 and 6.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Article 100 defers only points 4° to 14° of article 2 to 12 December 2026; point 3°, which re-enacts this definition, is not deferred. The archive records no start date for article 2 itself.","evidenceIds":["e5"]}],"limitations":["The decree replaced the whole block of general air-pollution definitions; the earlier wording of the 'sfeerverwarmer' definition was not available in the archive, so whether its content changed was not established (the explanatory report describes the replacement as a reordering into alphabetical, numbered definitions with some named changes that do not include this term). The likely start date is 5 December 2025, as for the decree's other undeferred articles, but this is an inference, not a recorded date.","Art. 6.11.1 is cited from the archived VLAREM II consolidation (SHA-256 1acee144…, heading '(vanaf 2016-09-05)'); its current force, other exceptions (municipal permission cases, campfires) and any municipal police rules on fires or heaters were not verified. Liquid- or gas-fuelled site heaters are outside this definition and outside exception 6°; whether their use counts as open-air burning at all is not decided here.","Consolidated text (checked 10 December 2026): the saved Codex copy of VLAREM II art. 1.1.2 carries the same definition, word for word, as point 17° of the general air-pollution definitions in the version from 3 November to 10 December 2026 (source flemish-vlarem-ii-1995) and in the saved versions of 11 December 2026 and from 12 December 2026 (sources flemish-vlarem-ii-art-1-1-2-2026-12-11 and flemish-vlarem-ii-art-1-1-2-2026-12-12); they are not quoted as evidence here.","Burning waste, treated wood or building materials in a heater is not covered by exception 6° on this reading; other waste-burning prohibitions (VLAREMA, materials decree) were not checked.","LR5 improvement 2026-12-24: after a blind Opus initial review (claude-w25-rev-b, package lp-46c47a0159f8ab28e887432d): the term is also used in VLAREM II annex 1 (version from 3 November 2026, flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03, rubric 2.3.4), whose exceptions say that burning untreated wood waste with a water content of at most 20% (not sawdust, shavings, planings, dust or chips) in appliances for heating dwellings and workshops, in outdoor heaters ('sfeerverwarmers') and similar appliances of at most 300 kW nominal thermal input (exception 1), and burning dry untreated wood or a solid fossil fuel in an outdoor heater (exception 6), are not classified in rubric 2.3.4. These exceptions are not stated as claims here.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company's activity is classified, which rubric or class applies, or that it complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-a50a5af3cf235ae95b9a869f (context by lk-0c880dab-98e3-4a7c-b154-4a04db9b43ff, lk-708923ba-1ef1-4d1c-b755-bf8942b36da4)

```text
30.3. | c) | | meer dan 200 kW | | | | | | | | | 1 | T | N
30.4. | asfaltbetoncentrales opmerking: Koud-asfaltproductie valt onder rubriek 30.1. | | | | | | | | | | | 1 | M,T | B | M2 | A
30.5. | inrichtingen voor het verwerken van vrij asbest | | | | | | | | | | | 1 | G,M | A | M2 | B
30.6. | inrichtingen voor het mechanisch bewerken van voorwerpen die asbest bevatten met een totale drijfkracht van:
30.6. | 1. | | 5 kW tot en met 10 kW | | | | | | | | | 3
30.6. | 2. | | meer dan 10 kW tot en met 200 kW | | | | | | | | | 2 | G | | | A
30.6. | 3. | | meer dan 200 kW | | | | | | | | | 1 | G,M | B | M2 | B
30.7. | inrichtingen voor het bewerken van marmer, natuur- of kunststeen met een geïnstalleerde totale drijfkracht van:
30.7. | 1° | | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3
30.7. | 1° | | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3
30.7. | 2° | | a) | | | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 2 | | N
30.7. | 2° | | b) | | | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | | N
30.8. | inrichtingen voor het vervaardigen en behandelen van voorwerpen uit glas met een geïnstalleerde totale drijfkracht van:
30.8. | 1° | | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3
30.8. | 1° | | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3
30.8. | 2° | | a) | | | meer dan 200 kW tot en met 1.000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 2 | T | N
30.8. | 2° | | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | T | N
30.8. | 3° | | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 1 | | N
30.8. | 3° | | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 1 | | N
30.9. | steenbakkerijen opmerking: Zie ook rubriek 20.3.5. | | | | | | | | | | | 1 | N,M | B | M2 | O
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-ebce4aa5304a1412d91801fa (cited by lk-0c880dab-98e3-4a7c-b154-4a04db9b43ff, lk-708923ba-1ef1-4d1c-b755-bf8942b36da4)

```text
30.10. | inrichtingen voor de opslag of overslag van ertsen of andere minerale producten, met uitzondering van de producten, vermeld in rubriek 48, met een oppervlakte van:
30.10. | 1° | | 1 tot en met 10 ha | | | | | | | | | 2 | T
30.10. | 2° | | meer dan 10 ha | | | | | | | | | 1 | | B | M2
31. | Motoren met inwendige verbranding (stationaire motoren en gasturbines) (Voor machines met elektriciteitsproductie, voor het gedeelte elektriciteitsproductie: zie rubriek 12.1.)
31.1. | stationaire motoren en gasturbines met een totaal nominaal thermisch ingangsvermogen van: uitzondering: Motoren met inwendige verbranding die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijn niet (in deze rubriek) ingedeeld. Vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven, zijn niet ingedeeld in deze rubriek. De exploitant van die installaties registreert de uren waarin ze in bedrijf zijn. opmerkingen: Voor de vast opgestelde motoren met minder dan 500 bedrijfsuren per kalenderjaar die noodgeneratoren of bluswaterpompen aandrijven, moet het nominaal thermisch ingangsvermogen maar voor 50% in rekening worden gebracht voor het bepalen van het totaal nominaal thermisch ingangsvermogen. Er kan overlapping zijn met rubriek 43.3.
31.1. | 1° | | a) | | | 300 kW tot en met 2.000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3
31.1. | 1° | | b) | | | 300 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3
31.1. | 2° | | a) | | | meer dan 2000 kW tot en met 5000 kW, als de inirchting volledig is gelegen in een industriegebied | | | | | | 2 | T | N
31.1. | 2° | | b) | | | meer dan 500 kW tot en met 5000 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | T | N
31.1. | 3° | | meer dan 5000 kW | | | | | | | | | 1 | T | N
31.2. | testbanken voor motoren, turbines of reactoren met een totaal nominaal thermisch ingangsvermogen van:
31.2. | a) | | meer dan 50 kW tot en met 20 MW | | | | | | | | | 2
31.2. | b) | | meer dan 20 MW | | | | | | | | | 1 | | B | M2
31.3. | testbanken voor motoren, turbines of reactoren als motoren met een stuwkracht van 500 kN of meer, of met een vermogen van 10 MW of meer opmerking: Er kan overlapping zijn met subrubriek 31.2. | | | | | | | | | | | 1 | | B | M2
32. | Ontspanningsinrichtingen en schietstanden
32.1. | inrichtingen met muziekactiviteiten:
32.1. | 1° | | | feestzalen en andere voor publiek toegankelijke lokalen waar muziek geproduceerd wordt en het maximale geluidsniveau in de inrichting > 85 dB(A) LAeq,15min en ≤ 95 dB(A) LAeq,15min is | | | | | | | | 3
32.1. | uitzondering: inrichtingen met muziekactiviteiten die beschikken over een toelating als vermeld in artikel 6.7.3, §3, van dit besluit, vallen hier niet onder.
32.1. | 2° | | | feestzalen, schouwspelzalen en andere voor publiek toegankelijke lokalen waar muziek geproduceerd wordt en het maximale geluidsniveau in de inrichting > 95 dB(A) LAeq,15min is | | | | | | | | 2 | T
32.1. | uitzondering: inrichtingen met muziekactiviteiten die beschikken over een toelating als vermeld in artikel 5.32.2.2.bis, §1, 4°, artikel 5.32.3.10, §4, en artikel 6.7.3, §3, van dit besluit, vallen hier niet onder.
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-64f65492eda843ba1e93ba7c (context by lk-0c880dab-98e3-4a7c-b154-4a04db9b43ff, lk-708923ba-1ef1-4d1c-b755-bf8942b36da4)

```text
32.2. | andere schouwspelzalen dan de zalen, vermeld in rubriek 32.1, 2°:
32.2. | 1° | bioscopen | | | | | | | | | | 3
32.2. | 2° | schouwburgen, variététheaters, andere zalen voor sportmanifestaties dan de zalen, vermeld in punt 3°, polyvalente zalen en feestzalen met een speelruimte | | | | | | | | | | 3
32.2. | 3° | zalen voor gemotoriseerde sportmanifestaties met gebruik van verbrandingsmotoren, bijvoorbeeld indoorkarting en dergelijke | | | | | | | | | | 2 | T
32.3. | geautomatiseerde kegelbanen | | | | | | | | | | | 3
32.4. | rijscholen, inrichtingen voor ruiter-, draf-, ren- en mensport, inrichtingen voor verhuur en africhting van paarden en andere zadeldieren uitzondering: vallen niet onder deze indelingsrubriek: • particulier gebruik • activiteiten met een maximale duur van drie opeenvolgende dagen die tweemaal per jaar op hetzelfde perceel of dezelfde percelen georganiseerd worden • activiteiten die georganiseerd worden ter gelegenheid van bijzondere gelegenheden, zoals kermissen, carnavals • hippotherapie met maximaal twee paarden. | | | | | | | | | | | 2 | T
32.5. | lunaparken waar meer dan dertig speelautomaten zijn opgesteld uitzondering: vallen niet onder deze indelingsrubriek: lunaparken die gekoppeld zijn aan bijzondere gelegenheden, zoals carnavals en kermissen. | | | | | | | | | | | 2 | T
32.6. | modelvliegtuigen: terreinen die gebruikt worden als opstijg- en landingsplaats, waarbij wordt gevlogen met ten minste:
32.6. | 1° | | drie modelzweefvliegtuigen of modelvliegtuigen, aangedreven door een elektrische motor | | | | | | | | | 3
32.6. | 2° | | één modelvliegtuig, aangedreven door een motor met inwendige verbranding | | | | | | | | | 2 | T
32.7. | Schietstanden (De volgende activiteiten en inrichtingen vallen niet onder deze rubriek: - het schieten met de handboog, andere dan kruisbogen; - maximaal tweemaal per jaar op hetzelfde perceel of dezelfde percelen georganiseerde schietwedstrijd, elk met een maximale duur van vier opeenvolgende dagen; - schietoefeningen binnen gesloten oefengebouwen van de politiediensten waarbij de Ek1 kleiner of gelijk is aan 220 joule en geen stalen munitie wordt gebruikt.)
32.7. | 1° | | Niet vuurwapens
32.7. | 1° | | a) De Ek1 is kleiner of gelijk aan 50 joule | | | | | | | | | 3 | T | N
32.7. | 1° | | b) De Ek1 is groter dan 50 joule | | | | | | | | | 2 | T | N
32.7. | 1° | | c) Gebruik van kruisbogen | | | | | | | | | 2 | T | N
32.7. | 2° | | Vuurwapens
32.7. | 2° | | a) Uitsluitend gebruik van hagelpatronen | | | | | | | | | 2 | T | N | | O
32.7. | 2° | | b) De Ek1 is kleiner of gelijk aan 250 joule | | | | | | | | | 2 | T | N | | O
32.7. | 2° | | c) De Ek1 is groter dan 250 joule | | | | | | | | | 1 | T | N | | O
32.8. | vaste baden, open zwemgelegenheden, zones voor waterrecreatie en vrije zwemzones:
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-0c383e4e4dfe263fd1f0aae3 (context by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
ART 22. (vanaf 2026-12-11)
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-3188d8af2700ae4c754c7990 (cited by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
Artikel 2.5.2.4.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:
“Art. 2.5.2.4.2.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-be648d51382738f745eb011e (cited by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
§1. Als in een bepaalde zone het risico bestaat dat de niveaus van verontreinigende stoffen een of meer van de alarmdrempels, vermeld in afdeling 4 van bijlage 2.5.3.1, die bij dit besluit is gevoegd, zullen overschrijden, worden er kortetermijnactieplannen vastgesteld, die op korte termijn de noodmaatregelen aanwijzen die genomen moeten worden om het risico van overschrijding of de duur van een dergelijke overschrijding te beperken.
Als er een risico bestaat dat de alarmdrempel voor ozon wordt overschreden, mag er worden beslist om geen kortetermijnactieplannen vast te stellen als er, rekening houdend met de geografische, meteorologische en economische omstandigheden, geen significant potentieel is om het risico, de duur of de ernst van een dergelijke overschrijding te verminderen.
Als de mogelijkheden om het risico van een dergelijke overschrijding voor zwevende deeltjes (PM10 en PM2,5) te verminderen, zeer beperkt zijn door plaatselijke geografische en meteorologische omstandigheden en de specifieke kenmerken van huishoudelijke verwarmingssystemen, kan er een kortetermijnactieplan vastgesteld worden dat voldoet aan al de volgende voorwaarden:
1° het is uitsluitend gericht op specifieke acties ter bescherming van zowel het grote publiek als gevoelige bevolkingsgroepen en kwetsbare groepen;
2° het bevat gemakkelijk te begrijpen informatie over aanbevolen gedrag om de blootstelling aan de gemeten of voorspelde overschrijding te verminderen.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-05137fec9946590a6bb4d997 (cited by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
§2. Als kortetermijnactieplannen als vermeld in paragraaf 1, worden vastgesteld, kan er, naargelang van het geval, worden voorzien in effectieve maatregelen om activiteiten die bijdragen tot het risico op overschrijding van de respectieve grenswaarden, streefwaarden of alarmdrempels, te beheersen, en, als dat nodig is, tijdelijk te schorsen. Er wordt bij de kortetermijnactieplannen ook rekening gehouden met de lijst van maatregelen, vermeld in bijlage 2.5.3.9, die bij dit besluit is gevoegd, en, afhankelijk van het aandeel van de belangrijkste bronnen van verontreiniging in de aan te pakken overschrijdingen, wordt de opname van maatregelen in die kortetermijnactieplannen ten aanzien van activiteiten als vervoer, bouwwerkzaamheden, industriële installaties, landbouw en het gebruik van producten en de verwarming van woningen, overwogen als dat geschikt is. In het kader van die kortetermijnactieplannen worden ook specifieke acties voor de bescherming van gevoelige bevolkingsgroepen en kwetsbare groepen, in overweging genomen.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-2a3e94a84b605a7d2f53a362 (context by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
§3. De volgende actoren worden geraadpleegd over ontwerpkortetermijnactieplannen en alle belangrijke actualiseringen daarvan voordat die worden afgerond:
1° het publiek conform artikel 2.5.2.4.3, 2°;
2° de bevoegde autoriteiten die op grond van hun verantwoordelijkheden op het gebied van luchtverontreiniging en luchtkwaliteit waarschijnlijk bij de uitvoering van de kortetermijnactieplannen betrokken zullen zijn.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-d0e2b0b9b57aa6e33b475125 (context by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
a) het verminderen van emissies uit stationaire bronnen door ervoor te zorgen dat verontreinigende kleine en middelgrote stationaire stookinstallaties (ook voor biomassa) worden voorzien van emissiebeperkende apparatuur of worden vervangen en dat de energieefficiëntie van gebouwen wordt verbeterd;
b) het verminderen van de emissies van voertuigen door die achteraf te voorzien van emissievrije aandrijftechnologie en emissiebeperkende apparatuur; het gebruik van economische prikkels om de uitvoering van dergelijke aanpassingen te versnellen, moet worden overwogen;
c) de aankoop door overheidsinstanties, overeenkomstig het handboek inzake groene overheidsopdrachten, van brandstoffen, stookapparatuur om emissies te verminderen, en emissievrije voertuigen, zoals gedefinieerd in artikel 3, lid 1, punt m), van Verordening (EU) 2019/631 van het Europees Parlement en de Raad (Verordening (EU) 2019/631 van het Europees Parlement en de Raad van 17 april 2019 tot vaststelling van CO2-emissienormen voor nieuwe personenauto’s en nieuwe lichte bedrijfsvoertuigen, en tot intrekking van Verordeningen (EG) nr. 443/2009 en (EU) nr. 510/2011 (PB L 111 van 25.4.2019, blz. 13);
d) emissievermindering door de invoering van emissievrije en emissiearme voertuigen voor collectief en openbaar vervoer of voertuigen die zijn uitgerust met moderne digitale oplossingen die van invloed zijn op de emissievermindering;
e) maatregelen ter verbetering van de kwaliteit, efficiëntie, betaalbaarheid en connectiviteit van collectief en openbaar vervoer;
f) maatregelen inzake de uitrol en ingebruikname van infrastructuur voor alternatieve brandstoffen;
g) maatregelen om emissies die door het vervoer veroorzaakt zijn, te beperken door middel van stadsplanning en verkeersmanagement, waaronder:
i. rekeningrijden, bijvoorbeeld in de vorm van wegbeprijzing en op afstand gebaseerde gebruiksvergoedingen;
ii. materiaalkeuze voor wegenbouw;
iii. parkeertarieven op openbare terreinen of andere economische prikkels, en gedifferentieerde tarieven voor vervuilende en emissievrije voertuigen;
iv. invoering van regelingen voor de beperking van de toegang van voertuigen tot steden, met inbegrip van lage-emissiezones en emissievrije zones;
v. aanleg van verkeersarme en autoloze wijken en superblokken;
vi. invoering van autovrije straten;
vii. oplossingen voor de verwezenlijking van nuluitstoot (uitlaatgassen) op het laatste stuk van het traject (“last mile”);
viii. bevordering van autodelen en carpoolen;
ix. uitrol van intelligente vervoerssystemen;
x. oprichting van multimodale knooppunten die meerdere duurzame vervoersoplossingen en parkeerfaciliteiten met elkaar verbinden;
xi. het stimuleren van fietsen en lopen, bijvoorbeeld door fietsers en voetgangers meer ruimte te geven, het prioriteren van fietsen en lopen in infrastructuurplanning, de uitbreiding van het netwerk van fietsroutes;
xii. planning voor compacte steden;
h) maatregelen ter bevordering van een verschuiving van vervoerswijzen naar actieve mobiliteit en minder vervuilende vormen van vervoer (bijvoorbeeld lopen, fietsen, openbaar vervoer of vervoer per spoor), waaronder:
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-39540b031a1c8e32448c9ada (cited by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
i. elektrificatie van het openbaar vervoer, versterking van het openbaarvervoernetwerk en vereenvoudiging van de toegang tot en het gebruik van openbaar vervoer, bijvoorbeeld door middel van digitale en onderling verbonden boekingen en realtimetransitinformatie;
ii. waarborging van een vlotte intermodaliteit voor woon-werkverkeer tussen stad en platteland, bijvoorbeeld tussen trein en fiets, en tussen auto’s en openbaar vervoer (zoals park-and-rideregelingen);
iii. heroriëntering van fiscale en economische stimulansen naar actieve en gedeelde mobiliteit, met inbegrip van stimulansen voor fietsen en lopen naar het werk;
iv. sloopregelingen voor de meest vervuilende voertuigen;
i) maatregelen om een verschuiving naar emissievrije voertuigen en niet voor de weg bestemde machines voor zowel particuliere als commerciële toepassingen aan te moedigen;
j) maatregelen om ervoor te zorgen dat in kleine, middelgrote en grote stationaire bronnen en in mobiele bronnen bij voorkeur brandstoffen met een lage emissie worden gebruikt;
k) maatregelen ter vermindering van de luchtverontreiniging door industriële bronnen in het kader van Richtlijn 2010/75/EU, en door middel van het gebruik van economische instrumenten, zoals belastingen, heffingen of emissiehandel, rekening houdend met de specifieke kenmerken van kleine en middelgrote ondernemingen;
l) vermindering van de emissies van het zee- en luchtvervoer door het gebruik van alternatieve brandstoffen en de uitrol van infrastructuur voor alternatieve brandstoffen, alsook het gebruik van economische stimulansen om het gebruik ervan te versnellen, en vaststelling van specifieke eisen voor aangemeerde schepen en boten en voor havenverkeer, en tegelijkertijd versnelling van het gebruik van walstroom en elektrificatie van schepen en havenwerkmachines;
m) maatregelen om emissies die afkomstig zijn van landbouw, te verminderen;
n) maatregelen ter bescherming van de gezondheid van kinderen of andere gevoelige bevolkingsgroepen en kwetsbare groepen;
o) maatregelen om gedragsveranderingen te bevorderen.
BIJLAGE 9 (vanaf 2026-12-11)
Vervanging van bijlage 2.5.3.9 bij het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 2.5.3.9 Noodmaatregelen voor opname in de kortetermijnactieplannen, vermeld in artikel 2.5.2.4.2
De volgende maatregelen worden op korte termijn overwogen om de bronnen aan te pakken die bijdragen tot het risico dat de alarmdrempel wordt overschreden, afhankelijk van de plaatselijke omstandigheden en van de betrokken verontreinigende stof:
1° een beperking van het verkeer van voertuigen, met name rond locaties die worden bezocht door gevoelige bevolkingsgroepen en kwetsbare groepen;
2° goedkoop of gratis openbaar vervoer;
3° een schorsing van de uitvoering van bouwwerkzaamheden;
4° een straatreiniging;
5° het aanmoedigen van flexibele arbeidsregelingen, zoals thuiswerk.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-b5b63e003a4acc957615ee34 (context by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
BIJLAGE 10 (vanaf 2026-12-11)
Vervanging van bijlage 2.5.3.10 bij het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 2.5.3.10 Mededeling van gegevens aan de bevolking
De Vlaamse Milieumaatschappij verstrekt de volgende informatie aan de bevolking:
1° uurlijks geactualiseerde gegevens per bemonsteringspunt voor zwaveldioxide, stikstofdioxide, zwevende deeltjes (PM10 en PM2,5), koolmonoxide en ozon. De Vlaamse Milieumaatschappij verstrekt die informatie voor alle bemonsteringspunten waarvan actuele informatie beschikbaar is, en ten minste de informatie van het minimumaantal bemonsteringspunten dat op grond van bijlage 2.5.3.3 vereist is, als de meetmethode geschikt is voor actuele gegevens. De Vlaamse Milieumaatschappij verstrekt het publiek zo veel mogelijk actuele gegevens en past haar meetmethoden daarvoor geleidelijk aan. De Vlaamse Milieumaatschappij verstrekt ook actuele gegevens die verkregen zijn door modelleringstoepassingen, als die beschikbaar zijn;
2° gemeten concentraties van alle verontreinigende stoffen en, indien mogelijk, de wijze waarop die zich verhouden tot de meest recente richtwaarden die door de WHO aanbevolen zijn en die verstrekt zijn conform de vastgestelde passende perioden, vermeld in bijlage 2.5.3.1;
3° informatie over waargenomen overschrijdingen van grenswaarden, streefwaarden en de verplichting om de gemiddelde blootstelling te verminderen, met inbegrip van ten minste:
a) de plaats of het gebied van overschrijding;
b) het tijdstip van aanvang en de duur van de overschrijding;
c) de gemeten concentratie in vergelijking met de toepasselijke luchtkwaliteitsnormen, of de gemiddelde-blootstellingsindex in geval van overschrijding van de verplichting om de gemiddelde blootstelling te verminderen;
4° informatie over de gevolgen voor de gezondheid, met inbegrip van ten minste:
a) de gezondheidseffecten van luchtverontreiniging en, als dat mogelijk is, van elke verontreinigende stof die onder deze richtlijn valt, op de algemene bevolking;
b) de gezondheidseffecten van luchtverontreiniging en, als dat mogelijk is, van elke verontreinigende stof die onder deze richtlijn valt, op gevoelige bevolkingsgroepen en kwetsbare groepen;
c) een beschrijving van de te verwachten symptomen;
d) aanbevolen voorzorgsmaatregelen, uitgesplitst in voorzorgsmaatregelen die moeten worden genomen door de algemene bevolking en door gevoelige bevolkingsgroepen en kwetsbare groepen;
e) de plaatsen waar verdere informatie te vinden is;
5° informatie over de gevolgen voor de vegetatie;
6° informatie over preventieve acties ter vermindering van de verontreiniging en de blootstelling daaraan;
7° informatie over de belangrijkste bronsectoren;
8° aanbevelingen voor acties om de uitstoot te verminderen;
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-cbe3e41d64ed0c33404d98da (context by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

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

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-ab77e3acc6ab7d98fb1a54c2 (cited by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
middelingstijd | kritiek niveau
zwaveldioxide (SO2)
kalenderjaar en winterseizoen (1 oktober tot en met 31 maart) | 20 μg/m3
stikstofoxiden (NOx)
Kalenderjaar | 30 μg/m3
Afdeling 4. Alarmdrempels en informatiedrempels
A. Alarmdrempels
Meting als uurgemiddelde gedurende drie opeenvolgende uren voor zwaveldioxide en stikstofdioxide en als dagelijks gemiddelde gedurende drie opeenvolgende dagen of minder voor PM10 en PM2,5, op plaatsen die representatief zijn voor de luchtkwaliteit in een gebied van minimaal 100 km² of in een volledige zone als die een kleinere oppervlakte beslaat.
Meting gedurende 1 uur voor ozon. Voor de toepassing van artikel 2.5.2.4.2 wordt gedurende drie opeenvolgende uren een overschrijding van de drempelwaarde gemeten of voorspeld.
verontreinigende stof | middelingstijd | alarmdrempel
zwaveldioxide (SO2) | 1 uur | 350 μg/m3
stikstofdioxide (NO2) | 1 uur | 200 μg/m3
PM2,5 | 1 dag | 50 μg/m3
PM10 | 1 dag | 90 μg/m3
ozon | 1 uur | 240 μg/m3
B. Informatiedrempels
Meting gedurende 1 uur voor zwaveldioxide en stikstofdioxide en gedurende 1 dag voor PM10 en PM2,5, op plaatsen die representatief zijn voor de luchtkwaliteit in een gebied van minimaal 100 km² of in een volledige zone als die een kleinere oppervlakte beslaat.
Meting gedurende 1 uur voor ozon
verontreinigende stof | middelingstijd | informatiedrempel
zwaveldioxide (SO2) | 1 uur | 275 μg/m3
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-856a70c54385dbc6e5cdc06f (context by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
stikstofdioxide (NO2) | 1 uur | 150 μg/m3
PM2,5 | 1 dag | 50 μg/m3
PM10 | 1 dag | 90 μg/m3
Ozon | 1 uur | 180 μg/m3
Afdeling 5. Verplichting om de gemiddelde blootstelling aan PM2.5 en NO2 te verminderen
A. Gemiddelde-blootstellingsindex
De gemiddelde-blootstellingsindex, afgekort GBI, die in μg/m³ uitgedrukt wordt, is gebaseerd op metingen op alle bemonsteringspunten op stedelijkeachtergrondlocaties in territoriale eenheden voor gemiddelde blootstelling die over het hele grondgebied van het Vlaamse Gewest zijn verspreid. De GBI wordt uitgedrukt als het voortschrijdend gemiddelde dat over drie kalenderjaren berekend is, van de jaargemiddelden van de concentraties die op alle bemonsteringspunten die op grond van punt B van bijlage 2.5.3.3 in elke territoriale eenheid voor gemiddelde blootstelling zijn ingericht, voor de verontreinigende stof in kwestie zijn gemeten. De GBI voor een bepaald jaar is de gemiddelde concentratie over dat jaar en de twee voorgaande jaren.
Als er overschrijdingen worden vastgesteld die aan natuurlijke bronnen toe te schrijven zijn, worden de bijdragen van natuurlijke bronnen afgetrokken voordat de GBI wordt berekend.
De GBI wordt gebruikt om na te gaan of aan de verplichting om de gemiddelde blootstelling te verminderen, is voldaan.
B. Verplichting om de gemiddelde blootstelling te verminderen
Vanaf 2030 overschijdt de GBI geen niveau dat:
1° voor PM2,5:
a) als de GBI tien jaar eerder < 10,0 μg/m³ was: 10% lager ligt dan de GBI tien jaar eerder of 8,5 µg/m³, als dat lager is, tenzij de GBI al niet hoger ligt dan de concentratiedoelstelling voor gemiddelde blootstelling aan PM2,5 die in punt C is opgenomen;
b) als de GBI tien jaar eerder < 12,0 µg/m³ en ≥ 10,0 µg/m³ was: 15% lager ligt dan de GBI tien jaar eerder of 9,0 µg/m³, als dat lager is;
c) als de GBI tien jaar eerder ≥ 12,0 µg/m³ was: 25% lager ligt dan de GBI tien jaar eerder;
2° voor NO2:
a) als de GBI tien jaar eerder < 20,0 µg/m³ was: 15% lager ligt dan de GBI tien jaar eerder, of 15,0 µg/m³ als dat lager is, tenzij de GBI al niet hoger ligt dan de concentratiedoelstelling voor gemiddelde blootstelling aan NO2, vermeld in punt 3°;
b) als de GBI tien jaar eerder ≥ 20,0 µg/m³ was: 25 % lager ligt dan de GBI tien jaar eerder.
Bij de berekening van de niveaus voor de jaren 2030, 2031 en 2032 kan het jaar 2020 buiten de berekening van de GBI voor het referentiejaar worden gehouden.
C. Concentratiedoelstellingen voor gemiddelde blootstelling
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c90ed5593e03d4c2b486bac3 (context by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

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

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-045547985e3d7e305a6b281d (cited by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
ART 42. (vanaf 2026-12-11)
Dit besluit treedt in werking op 11 december 2026.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7639db3215d3d9d6563feb16 (context by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
ART 43. (vanaf 2026-12-11)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-6684d369-5dee-42fa-9669-f7b4dcab6007)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (cited by lk-6684d369-5dee-42fa-9669-f7b4dcab6007)

```text
17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt.
17.1.2.1. | 1° | 300 liter tot en met 1000 liter | | | | | 3
17.1.2.1. | 2° | meer dan 1000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.1. | 3° | meer dan 10.000 liter | | | | | 1 | T | B | M2
17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
17.1.2.2. | 1° | tot en met 3000 liter | | | | | 3
17.1.2.2. | 2° | van meer dan 3000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.2. | 3° | van meer dan 10.000 liter | | | | | 1 | T | B | M2
17.2. | inrichtingen met risico’s voor zware ongevallen, waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken)
17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48 opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Die titel geeft een eerste indicatie van de draagwijdte van de subrubriek, maar moet altijd nader gespecificeerd worden aan de hand van gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | ontploffingsgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS01 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.1. | 1° | meer dan1 kg tot en met 100 kg | | | | | 3
17.3.1. | 2° | meer dan 100 kg tot en met 1 ton | | | | | 2 | | | | A
17.3.1. | 3° | meer dan 1 ton | | | | | 1 | G | B | M2 | B
17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )
17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3
17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-979e99f35465cf5f126c90a1 (context by lk-6684d369-5dee-42fa-9669-f7b4dcab6007)

```text
17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3
17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*
17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*
17.3.2.1.2. | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van:
17.3.2.1.2. | 1° | 100 kg tot en met 10 ton | | | | | 3
17.3.2.1.2. | 2° | meer dan 10 ton tot en met 200 ton | | | | | 2 | | | | A
17.3.2.1.2. | 3° | meer dan 200 ton | | | | | 1 | | B | M2 | B
17.3.2.2. | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van:
17.3.2.2. | 1° | | | | 50 kg tot en met 2 ton | | 3
17.3.2.2. | 2° | a) | | | meer dan 2 ton tot en met 90 ton voor opslag in uitsluitend ondergrondse houders | | 2 | | | | A
17.3.2.2. | | b) | | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | | c) | | | meer dan 2 ton tot en met 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | 3° | a) | | | meer dan 90 ton voor opslag in uitsluitend ondergrondse houders | | 1 | | B | M2 | B
17.3.2.2. | | b) | | | meer dan 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.2. | | c) | | | meer dan 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.3. | overige brandgevaarlijke vloeistoffen en vaste stoffen, niet vermeld in rubriek 17.3.2.1 en 17.3.2.2, met een gezamenlijke opslagcapaciteit van:
17.3.2.3. | 1° | a) | | | 50 kg tot en met 1 ton, als de inrichting volledig is gelegen in industriegebied | | 3
17.3.2.3. | | b) | | | 50 kg tot en met 500 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
17.3.2.3. | 2° | a) | | | meer dan 1 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | 2 | | | | A*
17.3.2.3. | | b) | | | meer dan 500 kg tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-6684d369-5dee-42fa-9669-f7b4dcab6007)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-44cf01f334723cc0a1f3bdcd (context by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
§4. De beste beschikbare technieken worden toegepast om de emissies van waterstofsulfide en koolstofdisulfide maximaal te beperken en zo mogelijk te voorkomen.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-31c50edccae2c55576312163 (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
ART 5.17.4.5.1. (vanaf 2026-12-12)
Deze subafdeling is van toepassing op de opslagplaatsen, vermeld in rubriek 17 van de indelingslijst, als het bovengrondse vaste houders betreffen die organische vloeibare producten bevatten met een dampdruk van meer dan 13,3 kPa bij een temperatuur van 35 ° C.
Deze subafdeling is niet van toepassing op de activiteiten, vermeld in rubriek 59 van de indelingslijst, tenzij die activiteiten ook onder het toepassingsgebied vallen van hoofdstuk 3.9 van titel III van het VLAREM van 16 mei 2014.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-361bb8252512ec7a1e4332c5 (context by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
ART 5.17.4.5.2. (vanaf 2026-12-12)
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-4fe538d379aef43dee59aebb (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
§1. Houders die periodiek of continu vloeistoffen die zijn ingedeeld als CMR 1A of 1B, bevatten, worden jaarlijks, zonder dat een periode van zestien maanden tussen twee opeenvolgende controles wordt overschreden, met behulp van een IR-camera conform EN 17628:2022 op emissies naar de atmosfeer gecontroleerd.
Houders met een volume kleiner dan 100 m³ die geen onderdeel vormen van activiteiten die onder het toepassingsgebied van hoofdstuk 3.7 of 3.9 van titel III van het VLAREM van 16 mei 2014 vallen, zijn vrijgesteld van de verplichting, vermeld in het eerste lid.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-78b2d92763b274a0ed8410f6 (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
§2. Voor houders die andere vloeistoffen bevatten dan vermeld in paragraaf 1, geldt een tweejaarlijkse controle, zonder dat een periode van tweeëndertig maanden tussen twee opeenvolgende controles wordt overschreden.
Houders met een volume kleiner dan 500 m³ die geen onderdeel vormen van activiteiten die onder het toepassingsgebied van hoofdstuk 3.7 of 3.9 van titel III van het VLAREM van 16 mei 2014 vallen, zijn vrijgesteld van de verplichting, vermeld in het eerste lid.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-9a69e4f2e07d5c8600ad83b8 (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
§3. De controle wordt uitgevoerd op het moment dat de houders producten bevatten met een damspanning van meer dan 13,3 kPa bij een temperatuur van 35° C.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-b0f2dcf605c4560975adf007 (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
§4. Horizontale en bolvormige houders die reeds periodiek gecontroleerd worden op lekken in uitvoering van het meet- en beheersprogramma zoals vermeld in afdeling 4.4.6, zijn vrijgesteld van de verplichtingen, vermeld in paragraaf 1 en 2.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-49a5b45774b735949ff6e5a8 (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
§5. ...
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-5da3f713d884227c0742285c (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
§6. Voor houders die niet voorzien zijn van een vlottend dak en waarvan alle potentiële emissiebronnen bereikbaar zijn met een meettoestel, vermeld in methode EN 15446 :2008, kan deze methode gehanteerd worden in plaats van de methode, vermeld in paragraaf 1. In dat geval worden de metingen uitgevoerd door een voor deze metingen erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b) van het VLAREL, of door de exploitant conform artikel 4.4.6.2.3, § 3. Exploitanten die opteren voor dit alternatief, maken hiervan melding bij de toezichthouder.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-d48999a4d8c028aed66f96f3 (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
ART 5.17.4.5.3. (vanaf 2026-12-12)
De metingen, vermeld in artikel 5.17.4.5.2, worden uitgevoerd door een erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL van 19 november 2010.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-ff85aa410463a7a9e992127b (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
ART 5.17.4.5.4. (vanaf 2026-12-12)
Van elke houder wordt door het erkende laboratorium een inspectierapport opgemaakt.
Daarnaast wordt van elke controle een video-opname bewaard waaruit duidelijk blijkt dat alle onderdelen van de houder zijn gecontroleerd op lekken.
De rapporten en video-opnames worden door de exploitant voor een periode van vijf jaar ter beschikking gehouden van de toezichthouder.
BIJLAGE 4.4.6. (vanaf 2026-12-12)
Productiestroom
HOOFDSTUK I
TOETSING DREMPEL MEET - EN BEHEERSPROGRAMMA
Voor de toetsing aan de drempelwaarde, vermeld in artikel 4.4.6.1.1 van afdeling 4.4.6 moet de jaarlijkse fugitieve VOS-emissie van de ingedeelde inrichting of activiteit als volgt ingeschat worden :
1° Bepaal per productstroom het aantal apparaten van elk type zoals weergegeven in tabel 1. Indien het aantal flenzen niet exact geteld wordt voor toetsing, mag dat aantal gelijkgesteld worden met viermaal het aantal overige apparaten. De overige apparaten moeten altijd exact geteld worden. (Apparaten als vermeld in artikel 4.4.6.1.3 hoeven niet meegerekend te worden.).
2° Bepaal voor elke productstroom het type : gasvormige productstromen (G) of vloeibare productstromen (LL):
a) gasvormige productstromen (G) die bestaan uit meer dan 10 vol% organische stoffen met een dampspanning groter dan 0,3 kPa bij 20 °C;
b) vloeibare productstromen die bestaan uit organische stoffen waarvan de som van de concentraties van de individuele componenten, met een dampdruk groter dan 0,3 kPa bij 20 °C groter of gelijk is aan 20 gew% (LL).
3° Bepaal voor elke productstroom van het type G of LL de gemiddelde fractie organische stoffen met een dampdruk groter dan 0,3 kPa bij 20 °C.
4° Bepaal per apparaat het jaarlijkse aantal werkingsuren.
Tabel 1
Productiestroom
Type apparaat (3) | | Emissiefactor (1) (2) EF VOS (kg/uur,apparaat) | FA (% VOS) | N | Werkingsduur (h/j) | E VOS (kg)
Klep | G | 0,55597/0,0268
LL | 0,00403/0,0109
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-31dfe82627b7fefc30920e7e (context by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
Pomp | LL | 0,0199/0,114
Compressor | G | 0,228/0,636
Veiligheidsklep | G LL | 0,104/0,16
Flens/ Schroefdraad-verbinding | G en LL | 0,00183/0,00025
Open eind | G en LL | 0,0017/0,0023
Monsternamepunt | G en LL | 0,0150/0,0150
(1) SOCMI-emissiefactoren volgens EPA4-53/R95-017; vaste emissiefactoren volgens VDI 2440 zijn eveneens toegestaan.
(2) De tweede waarde geldt voor inrichtingen als vermeld in de rubrieken 1 en 20.1.2. van de indelingslijst.
(3) Voor technische dichte apparaten geldt een emissiefactor van 0..
5° Bepaal de ingeschatte jaarlijkse fugitieve emissie van elke productstroom met behulp van onderstaande formule :
EVOS = FA x EFVOS x N x h/j
waarin :
EVOS = de jaarlijkse fugitieve VOS-emissie van alle apparaten in de productstroom voor een bepaald type apparaat (kg)
EFVOS = de emissiefactor : die moet in tabel 1 opgezocht worden en is afhankelijk van het type apparaat en de productstroom (kg/uur, apparaat)
FA = de gemiddelde fractie aan organische stoffen met een dampspanning groter dan 0,3 kPa bij 20 °C in de productstroom (gew%)
N = het aantal apparaten van een bepaald type in de productstroom.
6° De totale ingeschatte jaarlijkse fugitieve emissie van de ingedeelde inrichting of activiteit wordt verkregen door de totale emissies van de individuele productstromen samen te tellen.
HOOFDSTUK II
MEETMETHODE VOOR FUGITIEVE EMISSIES
Volgende meetmethoden kunnen gebruikt worden voor het meten van fugitieve emissies:
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-2c3e65ae9ba57aff55efb9b4 (context by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
§2. Elke meting wordt uitgevoerd volgens een van de meetmethoden, vermeld in hoofdstuk II van bijlage 4.4.6, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-5f69bcd8954496c12018462e (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
§3. De metingen volgens EN 15446:2008 en de metingen met de IR-camera volgens EN 17628:2022 worden uitgevoerd door een laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL van 19 november 2010, dat erkend is voor die metingen.
De exploitant kan de metingen volgens EN 15446:2008 ook zelf uitvoeren als hij apparatuur en een code van goede praktijk hanteert die goedgekeurd zijn door een laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL van 19 november 2010, dat erkend is voor die meting. De goedkeuring wordt verleend volgens een code van goede praktijk en is maximaal drie jaar geldig.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-25e93d6b2942dda40cb7ad83 (context by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
§4. Het meetprogramma bestaat uit de volgende twee metingen:
1° een vijfjaarlijkse meting van alle bereikbare apparaten volgens EN 15446:2008;
2° een vijfjaarlijkse meting met een IR-camera van alle apparaten volgens EN 17628:2022.
De metingen, vermeld in het eerste lid, worden alternerend uitgevoerd zonder dat de periode tussen de aanvang van twee opeenvolgende metingen meer dan dertig maanden bedraagt.
De meting, vermeld in het eerste lid, 2°, kan volledig of gedeeltelijk vervangen worden door een meting conform EN 15446:2008 als alle apparaten met een van beide meetmethoden gemeten worden.
Bij een onafhankelijk opslagdepot kan de meting, vermeld in het eerste lid, 1°, volledig of gedeeltelijk vervangen worden door een meting met een IR-camera volgens EN 17628:2022.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-bbf277dc3dd5f04425977fbc (context by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
1) wonen;
2) bedrijvigheid;
3) recreatie;
4) landbouw;
5) bos;
6) reservaat en natuur;
7) overig groen;
8) lijninfrastructuur;
9) gemeenschapsvoorzieningen en nutsvoorzieningen;
10) ontginning en waterwinning;
d) een gebied in behoorlijk vergunde, niet-vervallen verkavelingsvergunningen;
e) als er geen categorie van gebiedsaanduiding is aangegeven door de stedenbouwkundige voorschriften van een ruimtelijk uitvoeringsplan, definitief vastgesteld in uitvoering van de Vlaamse Codex Ruimtelijke Ordening, een gebied, bepaald in het gewestelijk, provinciaal of gemeentelijk ruimtelijk uitvoeringsplan, met een met de bestemmingsvoorschriften, vermeld in het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en de gewestplannen, vergelijkbare hoofdbestemming.
Voor de toepassing van dit besluit worden de categorieën van gebiedsaanduiding, vermeld in punt sub b), c) en d), gelijkgesteld met de overeenkomstige gebieden, vermeld in punt a);
- "bijzonder beschermd gebied" : een gebied dat behoort tot een of meer van de volgende gebieden :
a) de speciale beschermingszones, de definitief vastgestelde gebieden die in aanmerking komen als speciale beschermingszone, en de waterrijke gebieden van internationale betekenis overeenkomstig het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
b) een beschermd duingebied of voor het duingebied belangrijk landbouwgebied ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen tot bescherming van de kustduinen;
c) groengebieden, natuurgebieden, natuurgebieden met wetenschappelijke waarde en de ermee vergelijkbare gebieden, aangewezen op de plannen van aanleg en de ruimtelijke uitvoeringsplannen die van kracht zijn in de ruimtelijke ordening;
d) bosgebieden, valleigebieden, brongebieden, overstromingsgebieden, agrarische gebieden met ecologisch belang of ecologische waarde en de ermee vergelijkbare gebieden, aangewezen op de plannen van aanleg en de ruimtelijke uitvoeringsplannen die van kracht zijn in de ruimtelijke ordening;
e) een definitief beschermd cultuurhistorisch landschap, stads- of dorpsgezicht, monument of archeologische zone;
f) de waterwingebieden en de bijbehorende beschermingszones type I en II, vastgesteld ter uitvoering van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer;
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-9f4657917077dc475d5f9452 (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
g) het Vlaams Ecologisch Netwerk overeenkomstig het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
h) een volgens een plan van aanleg of ruimtelijk uitvoeringsplan vastgesteld erfgoedlandschap;
- "emissiegrenswaarde" : de massa, gerelateerd aan bepaalde specifieke parameters, de concentratie en/of het niveau van een emissie die gedurende een of meer vastgestelde perioden niet mogen worden overschreden. De emissiegrenswaarden voor de emissies van stoffen gelden op het punt waar de emissies de installatie verlaten en worden bepaald zonder rekening te houden met een eventuele verdunning;
- "milieukwaliteitsnorm" : alle eisen waaraan op een gegeven ogenblik in een bepaald milieucompartiment of een bepaald gedeelte daarvan moet worden voldaan conform deel 2 van dit besluit;
- "stof" : een chemisch element en de verbindingen daarvan, met uitzondering van radioactieve stoffen en genetisch gemodificeerde organismen en micro-organismen;
- "toezichthouder" : de persoon die krachtens titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid als toezichthouder is aangesteld;
- "voertuig": elk middel van vervoer te land of in de lucht, alsook alle verrijdbaar landbouw- of bedrijfsmaterieel;
- "motorvoertuig": elk voertuig dat zich op eigen kracht voortbeweegt en wordt aangedreven door een motor, ongeacht de gebruikte brandstof;
- "aanhangwagen": elk niet-zelfaangedreven voertuig op wielen dat is ontworpen en gebouwd om door een motorvoertuig te worden getrokken;
- "vaartuig": elk middel van vervoer te water;
- "motorvaartuig": elk vaartuig dat zich op eigen kracht voortbeweegt en wordt aangedreven door een motor, ongeacht de gebruikte brandstof;
- "geïnstalleerde totale drijfkracht": het gezamenlijk vermogen van de (vast opgestelde) motoren, rechtstreeks gerelateerd aan de activiteit in de rubriek;
- "kunststof granulaat": een overkoepelende term voor granulaat, korrels, pellets, nurdles, vlokken, flakes, fluff en poeder, die uit kunststof vervaardigd zijn;
- "CMR": kankerverwekkend, mutageen en voor de voortplanting giftig, zoals gedefinieerd in de CLP-verordening;
- "CMR 1A": CMR-stof of CMR-mengsel van categorie 1A, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;
- "CMR 1B": CMR-stof of CMR-mengsel van categorie 1B, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;
- "CMR 2": CMR-stof of CMR-mengsel van categorie 2, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H341, H351 en H361;
- betrokken publiek: het publiek, vermeld in artikel 2, 1°, van het decreet van 25 april 2014;
- REACH-verordening van 18 december 2006: verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie.
DEFINITIES AQUACULTUUR (Hoofdstuk 5.62)
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-68b767b36cde4fb694d033e9 (context by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
1° aquacultuur : de kweek of teelt van aquatische organismen, waarbij technieken worden gebruikt om de aangroei van de betrokken organismen te verhogen tot boven de natuurlijke capaciteiten van het milieu. De organismen blijven in de hele fase van de kweek of de teelt, tot en met de oogst, eigendom van een natuurlijke persoon of rechtspersoon;
2° gesloten aquacultuurvoorziening : een op het land gelegen voorziening waar :
a) aquacultuur wordt bedreven in een aquatisch systeem met waterrecirculatie;
b) de lozingen pas na zeving en filtering of percolatie en behandeling in contact komen met open water om te voorkomen dat vaste afvalstoffen in de aquatische omgeving terechtkomen en dat gekweekte soorten en niet-doelsoorten die kans maken op overleving en reproductie, uit de voorziening ontsnappen;
c) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van factoren zoals roofdieren en overstroming worden voorkomen; zo moet de voorziening zich overeenkomstig een adequate beoordeling door de bevoegde autoriteiten op een veilige afstand van open water bevinden;
d) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van diefstal en vandalisme binnen de grenzen van de redelijkheid worden voorkomen;
e) de adequate verwijdering van dode organismen wordt gegarandeerd;
3° open aquacultuurvoorziening : een voorziening waar aquacultuur wordt bedreven in een aquatisch systeem dat niet van het natuurlijke watermilieu is gescheiden door barrières die de ontsnapping voorkomen van gekweekte exemplaren die kans maken op overleving en reproductie of van biologisch materiaal dat kans maakt op overleving en reproductie;
4° verordening aquacultuur : verordening nr. 708/2007 van de Raad van 11 juni 2007 inzake het gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur.
DEFINITIES BEDRIJFSINTERNE MILIEUZORG
(afdeling 4.1.9 van hoofdstuk 4.1.)
- "milieuprogramma": een beschrijving van de specifieke doelstellingen en activiteiten van een bedrijf met het oog op de verbetering van de milieubescherming op een bepaalde locatie, met inbegrip van een beschrijving van de maatregelen die zijn genomen of die worden overwogen om die doelstellingen te verwezenlijken en in voorkomend geval de voor de uitvoering van die maatregelen vastgestelde streefdata te bereiken;
- "locatie": elk terrein waarop industriële activiteiten onder controle van een bedrijf op een gegeven plaats worden uitgevoerd met inbegrip van de daarmee gepaard gaande of daarbij behorende opslag van grondstoffen, van bij-, tussen- en eindproducten en van afval en met inbegrip van de al dan niet vaste infrastructuur en uitrusting die met deze activiteiten gemoeid zijn;
- "bevoegde instantie": het Departement Omgeving;
- “EMAS-verordening van 25 november 2009”: verordening (EG) nr. 1221/2009 van het Europees Parlement en de Raad van 25 november 2009 inzake de vrijwillige deelneming van organisaties aan een communautair milieubeheer- en milieuauditsysteem (EMAS), tot intrekking van de Verordening (EG) nr. 761/2001 en van de Beschikkingen 2001/681/EG en 2006/193/EG van de Commissie;
DEFINITIES BESTE BESCHIKBARE TECHNIEKEN
1° BBT-conclusies: een document dat bestaat uit de delen van een BREF met de conclusies over BBT en technieken in opkomst, de beschrijving ervan, gegevens ter beoordeling van de toepasselijkheid ervan, de emissieniveaus en milieuprestatieniveaus die met die technieken geassocieerd worden, de inhoud van een milieubeheersysteem met inbegrip van benchmarks, de daarmee verbonden monitoring, de daarmee verbonden verbruiksniveaus en, in voorkomend geval, de toepasselijke terreinsaneringsmaatregelen;
2° BBT-referentiedocument, afgekort BREF : een document dat het resultaat is van de overeenkomstig artikel 13 van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) georganiseerde uitwisseling van informatie, dat opgesteld is voor welomschreven activiteiten en dat met name een beschrijving geeft van toegepaste technieken, huidige emissies en consumptieniveaus, technieken die in overweging worden genomen voor de bepaling van BBT, alsook BBT-conclusies en eventuele technieken in opkomst, met bijzondere aandacht voor de criteria, vermeld in bijlage 3.3 bij dit besluit;
3° beste beschikbare technieken, afgekort BBT : het meest doeltreffende en geavanceerde ontwikkelingsstadium van de activiteiten en exploitatiemethoden, waarbij de praktische bruikbaarheid van speciale technieken om in beginsel het uitgangspunt voor de emissiegrenswaarden en andere vergunningsvoorwaarden te vormen, is aangetoond, met het doel emissies en effecten op het milieu in zijn geheel te voorkomen, of als dat niet mogelijk blijkt, algemeen te beperken;
a) technieken : zowel de toegepaste technieken als de wijze waarop de installatie wordt ontworpen, gebouwd, onderhouden, geëxploiteerd en ontmanteld;
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-1f71388a7e8ccff909ad58b2 (context by lk-c50f66c2-0170-47fc-af45-e9555aa98701, lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
ART 100. (vanaf 2025-12-05)
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-435db22208bd8b80c6a8ab43 (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701, lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
Artikel 2, 4° tot en met 14°, artikel 4 tot en met 19, 22 tot en met 27 en 55 treden in werking op 12 december 2026.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-c3ae21bb0912d63254a90f05 (context by lk-c50f66c2-0170-47fc-af45-e9555aa98701, lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
ART 101. (vanaf 2025-12-05)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-195f773dabbd0354dd393246 (context by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
ART 16. (vanaf 2026-12-12)
In artikel 5.17.4.5.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt het tweede lid vervangen door wat volgt:
“Deze subafdeling is niet van toepassing op de activiteiten, vermeld in rubriek 59 van de indelingslijst, tenzij die activiteiten ook onder het toepassingsgebied vallen van hoofdstuk 3.9 van titel III van het VLAREM van 16 mei 2014.”.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-0e83babd7ae53fbe751c715d (cited by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
ART 17. (vanaf 2026-12-12)
In artikel 5.17.4.5.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 18 maart 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 3 mei 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. Houders die periodiek of continu vloeistoffen die zijn ingedeeld als CMR 1A of 1B, bevatten, worden jaarlijks, zonder dat een periode van zestien maanden tussen twee opeenvolgende controles wordt overschreden, met behulp van een IR-camera conform EN 17628:2022 op emissies naar de atmosfeer gecontroleerd.
Houders met een volume kleiner dan 100 m³ die geen onderdeel vormen van activiteiten die onder het toepassingsgebied van hoofdstuk 3.7 of 3.9 van titel III van het VLAREM van 16 mei 2014 vallen, zijn vrijgesteld van de verplichting, vermeld in het eerste lid.”;
2° in paragraaf 2 wordt het tweede lid vervangen door wat volgt:
“Houders met een volume kleiner dan 500 m³ die geen onderdeel vormen van activiteiten die onder het toepassingsgebied van hoofdstuk 3.7 of 3.9 van titel III van het VLAREM van 16 mei 2014 vallen, zijn vrijgesteld van de verplichting, vermeld in het eerste lid.”;
3° paragraaf 5 wordt opgeheven.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-ac39bb89dbeab29c65256242 (context by lk-c50f66c2-0170-47fc-af45-e9555aa98701)

```text
ART 18. (vanaf 2026-12-12)
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-450bcef7eaa7ec2123293f4e (cited by lk-d6c12e1c-9674-46c8-829e-599379e9cec3; excerpt; retrieve the complete passage with source.passages)

```text
rubriek | omschrijving | | | | | | | | | | | | | klasse | opmer- kingen | coör- dinator | MBS | VLAREBO
1. | Aardolie of aardolieproducten
1.1. | Niet in rubriek 20.1.2 begrepen inrichtingen voor de verwerking van aardolie of aardolieproducten (voor het raffineren van aardolie: zie rubriek 20.1.2) | | | | | | | | | | | | | 1 | M | A | M2 | B
1.2. | opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5000 kg uitzondering: de tijdelijke opslag op een bouwplaats is niet ingedeeld. | | | | | | | | | | | | | 2 | | | | A
1.3. | commerciële winning van aardolie als de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt | | | | | | | | | | | | | 1 | E,N | A | M2 | B
1.4. | ...
1.5. | winning van andere vloeibare koolwaterstoffen dan de vloeibare koolwaterstoffen, vermeld in 1.3, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | | | | | | | | 1 | E,N | A | M2 | B
2. | Afvalstoffen inrichtingen of activiteiten voor de verwerking van afvalstoffen overeenkomstig het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (Materialendecreet) en de uitvoeringsbesluiten ervan opmerkingen: De hieronder vermelde drempelwaarden hebben in het algemeen betrekking op de productiecapaciteit, op het vermogen, of op de opslagcapaciteit. Als de exploitant in dezelfde milieutechnische eenheid verscheidene activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de activiteiten bij elkaar opgeteld. Opslagcapaciteit: waar opslagcapaciteit wordt gebruikt, wordt de som bedoeld van alle capaciteiten voor opslag van de verschillende soorten afvalstoffen (bijvoorbeeld de gerecupereerde afvalstoffen, de restfracties). Gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen als gevaarlijke afvalstoffen zijn gedefinieerd. Niet-gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen niet als gevaarlijke afvalstoffen zijn gedefinieerd. Voor de begrippen verwijdering en nuttige toepassing gelden de definities van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. uitzonderingen: De volgende inrichtingen of activiteiten maken onder de vermelde voorwaarden deel uit van de inzameling- en transportketen van afvalstoffen. Ze zijn, tenzij anders bepaald in deze bijlage, geen inrichtingen of activiteiten voor de verwerking van afvalstoffen of handelingen die aan de verwerking van afvalstoffen voorafgaan: 1. het demonteren, klieven, knippen, persen of zagen van afvalstoffen op de plaats van de productie, voorafgaand aan elke inzameling, als de mechanische behandelingen gebeuren in functie van een georganiseerde regelmatige afvoer van afvalstoffen; 2. de voorlopige opslag en het sorteren van afvalstoffen op hun plaats van productie, als de opslag en het sorteren gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Als de producent van de afvalstoffen zijn normale bedrijfsactiviteit op externe locaties uitoefent, wordt voor toepassing van deze bepaling de exploitatiezetel of bedrijfszetel van de producent beschouwd als de plaats waar de afvalstoffen zijn geproduceerd; 3. de voorlopige opslag en het sorteren, op een exploitatiezetel, van bedrijfsafvalstoffen die afkomstig zijn van verschillende exploitatiezetels van dezelfde natuurlijke persoon of rechtspersoon, als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Deze uitzondering geldt evenwel niet voor afvalstoffen die beheerd of geproduceerd worden door verwerkers van afvalstoffen of door inzamelaars, afvalstoffenhandelaars of -makelaars. Deze uitzondering geldt ook niet voor dierlijke bijproducten die beheerd of geproduceerd worden door verwerkers van dierlijke bijproducten, maar is wel van toepassing voor dierlijke bijproducten die beheerd of geproduceerd worden door inzamelaars, handelaars of makelaars van dierlijke bijproducten; 4. de voorlopige opslag en het sorteren van afvalstoffen in het kader van de aanvaardingsplicht, de terugnameplicht of de vrijwillige terugname van lege verpakkingen of afgedankte goederen, bij de eindverkoper, tussenhandelaar, producent of invoerder van de goederen als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen; dit geldt eveneens voor wie in opdracht van de eindverkoper, tussenhandelaar, producent of invoerder instaat voor de levering van de goederen; 5. de op- en overslag van afval in gesloten containers, inclusief tankcontainers en cubitainers, in functie van multimodaal vervoer; 6. de opslag van afgedankte draagbare batterijen, zoals gedefinieerd in het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), op een inzamelpunt waar alleen eindgebruikers ze kunnen inleveren als dat gekoppeld is aan educatieve acties inzake preventies; 7. hergebruikcentra voor EEA waar uitsluitend afgedankte EEA die een visuele voorselectie op herbruikbaarheid hebben ondergaan, worden opgeslagen, gesorteerd, getest en, als dat nodig is, worden gereinigd of hersteld; 8. de opslag van heel kleine huishoudelijke afgedankte elektrische en elektronische apparaten als vermeld in artikel 1.2.1, § 3/1, 7°, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, met uitzonde
[... 3738 characters after]
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-d7e58c62cdddecebd16b2acf (context by lk-d6c12e1c-9674-46c8-829e-599379e9cec3)

```text
2.1.2. | d) | | | 2° meer dan 100 ton | | | | | | | | | | 1 | O,T | B | M2 | A
2.1.2. | e) | | | meer dan 1 ton asbesthoudend afval (afval waarvan het totaalgehalte aan asbestvezels groter is dan het bepaalde in artikel 2.3.2.1, § 1, 5°, van het VLAREMA), bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | | | | | 1 | O,T | B | M2 | A
2.1.2. | f) | | | meer dan 1 ton afvalstoffen, bestaande uit al dan niet een combinatie van gemengde afvalstoffen, zoals bepaald in rubriek 2.1.1.b), mengsels van afvalstoffen, zoals bepaald in rubriek 2.1.1.b), en gevaarlijke afvalstoffen | | | | | | | | | | 1 | O,T | B | M2 | A
2.1.3. | tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Bijbehorende beperkte mechanische activiteiten, zoals het sorteren of zeven van uitgegraven bodem zijn begrepen in deze rubriek.
2.1.3. | 1° | | | | met een capaciteit van maximaal 10.000 m³ | | | | | | | | | 2 | O | N | | O
2.1.3. | 2° | | | | met een capaciteit van meer dan 10.000 m³ | | | | | | | | | 1 | O | N | | A
2.2. | opslag en nuttige toepassing van afvalstoffen Alle inrichtingen onder 2.2 zijn inrichtingen waarin handelingen gebeuren waardoor nuttige toepassing van het merendeel van de afvalstoffen mogelijk wordt. Het verbranden en meeverbranden van afvalstoffen, alsook het reinigen van recipiënten door uitbranden, zijn ingedeeld onder rubriek 2.3, ook als die handeling als een nuttige toepassing (terugwinning van energie of stoffen) wordt beschouwd.
2.2.1. | opslag en sortering van: Sorteren is de afvalstoffen manueel of met lichte gereedschappen soort bij soort voegen. Als het sorteren deel is van andere ingedeelde handelingen op afvalstoffen, valt 2.2.1 weg.
2.2.1. | a) | | inerte afvalstoffen | | | | | | | | | | | 2 | O,T | | | A
2.2.1. | b) | | selectief ingezamelde huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen, met inbegrip van gevaarlijk afval (recyclagepark) Het is een inrichting van een exploitant die belast is met de inzameling van huishoudelijke afvalstoffen. | | | | | | | | | | | 2 | O,T | | | A
2.2.1. | c) | | niet-gevaarlijke afvalstoffen, bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw- en sloopafval, met een opslagcapaciteit van (het betreft inrichtingen waar twee of meer afvalstromen van elkaar worden gescheiden)
| | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
| | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | B
| d) | | andere niet-gevaarlijke afvalstoffen, met een opslagcapaciteit van (het betreft inrichtingen die gericht zijn op het sorteren van één specifieke afvalstroom):
| d) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
| d) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | A
| e) | | gevaarlijke afvalstoffen, uitgezonderd de inrichtingen, vermeld in subrubriek 2.2.1, b), met een opslagcapaciteit van:
| e) | | 1° | | | | | maximaal 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 2 | O,T
| e) | | 2° | | | | | maximaal 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 2 | O,T
| e) | | 3° | | | | | meer dan 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 1 | O,T | A | M2 | B
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-1fb83e5f8c3ae7c7880143c4 (context by lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
ART 1. (vanaf 2025-12-05)
Dit besluit voorziet in de omzetting van het uitvoeringsbesluit (EU) 2022/2427 van de Commissie van 6 december 2022 tot vaststelling, op grond van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies, van de conclusies over de beste beschikbare technieken (BBT-conclusies) voor gangbare systemen voor gemeenschappelijk(e) behandeling en beheer van afgassen in de chemiesector.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-38063aaba5350e2b993fd58b (cited by lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
ART 2. (vanaf )
In artikel 1.1.2 van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2024, worden de volgende wijzigingen aangebracht:
1° aan de definities “DEFINITIES ALGEMEEN” worden de volgende definities toegevoegd:
“- CMR: kankerverwekkend, mutageen en voor de voortplanting giftig, zoals gedefinieerd in de CLP-verordening;
- CMR 1A: CMR-stof of CMR-mengsel van categorie 1A, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;
- CMR 1B: CMR-stof of CMR-mengsel van categorie 1B, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;
- CMR 2: CMR-stof of CMR-mengsel van categorie 2, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H341, H351 en H361.”;
2° de titel “DEFINITIES EMISSIEJAARVERSLAG (Hoofdstuk 4.1)" en de definities “geleide emissie”, “niet geleide emissie” en “totale emissie” worden opgeheven;
3° in de titel “DEFINITIES LUCHTVERONTREINIGING (hoofdstuk 2.10, deel 3, 4, 5 en 6)” wordt de zinsnede “(hoofdstuk 2.10, deel 3, 4, 5 en 6)” vervangen door de zinsnede “(deel 2, 3, 4, 5 en 6)” en in de definities “DEFINITIES LUCHTVERONTREINIGING” worden de definities “ALGEMEEN” vervangen door wat volgt:
“ALGEMENE DEFINITIES LUCHTVERONTREINIGING
1° bepalingsdrempel: het/de kleinste met een bepaalde werkwijze in een monster kwantitatief bepaalbare gehalte of concentratie van een gegeven stof die nog van nul kan worden onderscheiden;
2° beschermingszone: een geografisch afgebakende zone die vanuit milieu-oogpunt bijzonder moet worden beschermd, namelijk:
a) de natuurgebieden met wetenschappelijke waarde of natuurreservaten, vermeld in artikel 13 van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen;
b) de bosreservaten, vermeld in het Bosdecreet van 13 juni 1990;
c) de natuurreservaten en natuurparken, vermeld in de wet van 12 juli 1973 op het natuurbehoud;
3° daggemiddelde: het gemiddelde over een periode van 24 uur op basis van geldige uur- of halfuurgemiddelden uit continue metingen;
4° diffuse emissie: niet-geleide emissie naar de lucht. Diffuse emissies kunnen afkomstig zijn van puntbronnen of oppervlaktebronnen en omvatten fugitieve en niet-fugitieve emissies;
5° emissie: het vrijkomen van verontreinigende stoffen in de atmosfeer uit een geleide of een diffuse bron;
6° fugitieve emissie: niet-geleide emissies naar de lucht als gevolg van verminderde dichtheid van apparatuur die is ontworpen of gemonteerd om dicht te zijn;
7° geleide emissie: een emissie afkomstig van een schoorsteen waarvoor bepaalde fysische kenmerken bestaan (ligging, afmetingen) en waarvan het debiet kan worden bepaald;
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-c7d80904f337a9ba9dcbcfe0 (cited by lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
8° jaargemiddelde: het voortschrijdend gemiddelde van alle geldige uur- of halfuurgemiddelden in geval van continue meting, of het voortschrijdend gemiddelde van alle meetwaarden gedurende de referentieperiode in geval van periodieke metingen die worden verkregen gedurende een jaar;
9° maandgemiddelde: het gemiddelde van alle geldige uur- of halfuurgemiddelden in geval van continue meting, of het gemiddelde van alle meetwaarden gedurende de referentieperiode in geval van periodieke metingen die worden verkregen gedurende een maand;
10° meetwaarde: een zo nauwkeurig mogelijke benadering van de werkelijke gemiddelde concentratie of massa van een verontreinigende stof over een volledige referentieperiode;
11° niet-fugitieve emissie: andere diffuse emissie dan fugitieve emissie. Een niet-fugitieve emissie kan bijvoorbeeld voortvloeien uit atmosferische ventilatieopeningen, bulkopslag, laad- en lossystemen, vaten en tanks, open goten, bemonsteringssystemen, tankontluchting, afval, riolering en afvalwaterzuiveringsinstallaties;
12° Nm³: normaal kubieke meter, of het volume gas, dat is herleid tot de genormaliseerde temperatuur (273,15°K) en druk (101,3 kPa), na aftrek van het waterdampgehalte, tenzij anders vermeld;
13° normale bedrijfsomstandigheden: bedrijfsomstandigheden buiten de opstart- of stillegprocedures, tenzij anders vermeld;
14° referentiemeetmethode: de methode die voor de bepaling van een bepaalde parameter toegepast moet worden. De methode wordt beschreven in het compendium voor analyse van lucht (LUC), tenzij anders vermeld. Het compendium is een bundel met methoden om monsters te nemen en metingen en analyses uit te voeren, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die het referentielaboratorium van het Vlaamse Gewest gevalideerd heeft in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden. Het compendium wordt goedgekeurd bij ministerieel besluit en de inhoudstabel van het LUC wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad;
15° referentieperiode: tenzij het anders is vermeld, één uur of negentig minuten, behalve voor metingen bij discontinue productieactiviteiten, ook wel batchprocedés genoemd, waarvoor als referentieperiode de tijdsduur van de batch met een maximum van vier uur geldt;
16° schoorsteen: een structuur met een of meer afgaskanalen voor de afvoer van afgassen met het oog op de uitstoot ervan in de lucht;
17° sfeerverwarmer: vrijstaande of ingebouwde installatie waarvan de brandstof vast is en die bedoeld is om buitenshuis te verwarmen;
18° speciale beschermingszone: de volgende zones waarin de te verwachten toename van de verontreiniging ten gevolge van stedelijke en industriële ontwikkelingen moet worden beperkt of voorkomen:
a) zone Antwerpen: de gemeenten Antwerpen, Edegem, Mortsel, Schoten, Wijnegem, Wommelgem en de deelgemeenten Zwijndrecht en Burcht;
b) zone Gent: de gemeenten Destelbergen, Evergem en Gent;
c) zone Brussel-rand: de gemeenten Drogenbos, Kraainem, Machelen, Vilvoorde, Wezembeek-Oppem en Zaventem;
19° vluchtige organische stof (VOS): een organische verbinding en de fractie creosoot die bij 293,15 K een dampspanning van 0,01 kPa of meer of onder de specifieke gebruiksomstandigheden een vergelijkbare vluchtigheid heeft;
20° waarnemingsdrempel: het laagste gehalte of de laagste concentratie voor de parameter in kwestie die kan worden waargenomen.
DEFINITIES LUCHTVERONTREINIGING: MILIEUKWALITEITSNORMEN EN BELEIDSTAKEN (DEEL 2)
1° agglomeratie: een verstedelijkte zone met een bevolking van meer dan 250.000 inwoners of, in geval van een bevolking van 250.000 inwoners of minder, met een vast te stellen bevolkingsdichtheid per km2;
2° alarmdrempel: een niveau waarboven een kortstondige blootstelling risico’s inhoudt voor de gezondheid van de bevolking als geheel. Als de alarmdrempel bereikt wordt, moeten onmiddellijk stappen gezet worden;
3° antropogene emissie: emissie in de atmosfeer van verontreinigende stoffen ten gevolge van menselijke activiteiten;
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-1ebe0114477b848cebec94ed (context by lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
4° AOT40: het gesommeerde verschil (uitgedrukt in (μg/m3).uur) tussen de uurconcentraties boven 80 μg/m3 (= 40 deeltjes per miljard) en 80 μg/m3 over een bepaalde periode. Alleen de uurwaarden worden gebruikt die elke dag tussen 8 en 20 uur Midden-Europese tijd worden gemeten;
5° arseen, cadmium, nikkel en benzo(a)pyreen: het totale gehalte van die elementen en verbindingen in de PM10-fractie;
6° beoordeling: een methode die wordt gebruikt om het niveau van een verontreinigende stof in de lucht te meten, te berekenen, te voorspellen of te ramen;
7° bijdragen van natuurlijke bronnen: emissies van verontreinigende stoffen die niet direct of indirect zijn veroorzaakt door menselijke activiteiten, met inbegrip van natuurverschijnselen, zoals vulkanische uitbarstingen, seismische activiteiten, geothermische activiteiten, bosbranden, stormen, zeezout als gevolg van verstuivend zeewater of de atmosferische opwerveling of verplaatsing van natuurlijke deeltjes uit droge regio’s;
8° bovenste beoordelingsdrempel: een niveau waaronder het is toegestaan een combinatie van vaste metingen en modelleringstechnieken of indicatieve metingen te gebruiken om de luchtkwaliteit te beoordelen;
9° gewestelijke blootstellingsconcentratieverplichting: een niveau dat op grond van de gewestelijke gemiddelde blootstellingsindex wordt vastgesteld met het doel de schadelijke gevolgen voor de gezondheid van de mens te verminderen en waaraan binnen een bepaalde termijn moet worden voldaan;
10° gewestelijke gemiddelde blootstellingsindex: een gemiddeld niveau dat wordt bepaald op basis van metingen op stedelijke achtergrondlocaties die zijn verspreid over het hele grondgebied van het Vlaamse Gewest, en dat de blootstelling van de bevolking weergeeft. Het wordt gebruikt om de gewestelijke streefwaarde voor de vermindering van de blootstelling en de gewestelijke blootstellingsconcentratieverplichting te berekenen;
11° gewestelijke streefwaarde inzake vermindering van de blootstelling: een procentuele vermindering van de gemiddelde blootstelling van de bevolking van het Vlaamse Gewest die voor een referentiejaar wordt vastgesteld met het doel de schadelijke gevolgen voor de menselijke gezondheid te verminderen en die waar mogelijk binnen een bepaalde termijn moet worden bereikt;
12° grenswaarde voor luchtkwaliteit: een niveau dat op basis van wetenschappelijke kennis is vastgesteld om schadelijke gevolgen voor de gezondheid van de mens of voor het milieu in zijn geheel te voorkomen, te verhinderen of te verminderen en dat binnen een bepaalde termijn moet worden bereikt en dat, als het eenmaal is bereikt, niet meer mag worden overschreden;
13° immissieniveau of immissieconcentratie: de concentratie van een bepaalde stof in de omgevingslucht op een bepaalde plaats, als resultante van verschillende bronnen, inclusief natuurlijke en meteorologische verspreidingskarakteristieken;
14° inadembaar stof: de inadembare fractie van stof, namelijk de deeltjes die tot in de alveolen van de longen doordringen. Die fractie wordt gedefinieerd als de cumulatieve lognormale verdeling met een aerodynamische mediane diameter van 4,25 μm en een geometrische standaardafwijking van 1,5;
15° indicatieve metingen: metingen die aan minder strikte gegevenskwaliteitsdoelstellingen dan vaste metingen voldoen;
16° informatiedrempel: een niveau waarboven kortstondige blootstelling een gezondheidsrisico inhoudt voor bijzonder kwetsbare bevolkingsgroepen
waaraan onmiddellijk en toereikend informatie verstrekt moet worden;
17° internationale zeevaart: reizen over zee en in de kustwateren door vaartuigen van alle vlaggen, uitgezonderd vissersvaartuigen, die vertrekken van het grondgebied van het ene land en aankomen op het grondgebied van een ander land;
18° kritiek niveau: een niveau dat op basis van wetenschappelijke kennis wordt vastgesteld, waarboven directe ongunstige gevolgen kunnen optreden voor sommige receptoren, zoals bomen, andere planten of natuurlijke ecosystemen, maar niet voor de mens;
19° landings- en startcyclus: de cyclus die het taxiën na landing en voor vertrek, starten, opstijgen, aanvliegen en landen en alle andere manoeuvres van het vliegtuig die plaatsvinden beneden een hoogte van 3000 voet, omvat;
20° langetermijndoelstelling: een niveau dat op lange termijn zou moeten worden bereikt, behalve als dat door proportionele maatregelen niet kan worden bereikt, met het doel de menselijke gezondheid en het milieu een doeltreffende bescherming te bieden;
21° LRTAP-verdrag: het verdrag betreffende grensoverschrijdende luchtverontreiniging over lange afstand, gedaan te Genève op 13 november 1979;
22° lucht: de buitenlucht in de troposfeer, met uitsluiting van elke plaats die bestemd is als locatie voor werkplekken in gebouwen van de onderneming of inrichting, met inbegrip van elke andere plaats op het terrein van de onderneming of inrichting waartoe de werknemer in het kader van zijn werk toegang heeft en waartoe leden van het publiek gewoonlijk geen toegang hebben;
```

### flemish-vlarem-ii-1995 p-520caf2b9b3d1fac073b4ddb (context by lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
ART 6.8.5.1. (vanaf 2016-09-05)
De terugwinning van gefluoreerde broeikasgassen uit klimaatregelingsapparatuur in motorvoertuigen die onder het toepassingsgebied, vermeld in artikel 1 van verordening (EG) nr. 307/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen voor opleidingsprogramma's en de voorwaarden voor wederzijdse erkenning van opleidingsgetuigschriften voor personeel op het gebied van bepaalde gefluoreerde broeikasgassen bevattende klimaatregelingssystemen in bepaalde motorvoertuigen, vallen, mag alleen uitgevoerd worden door een erkende technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i), van het VLAREL.
Het eerste lid is niet van toepassing op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen als vermeld in artikel 17/5, 2°, van het VLAREL, op voorwaarde dat de terugwinning uitgevoerd wordt onder toezicht van een erkende technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
```

### flemish-vlarem-ii-1995 p-5c55f993247e4c3872de6dee (cited by lk-e8766b27-bd12-4e53-a648-304a842fd507)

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

### flemish-vlarem-ii-1995 p-ba0b0de9b2f5ff9755e3678c (context by lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
ART 6.12.1. (vanaf 2016-09-05)
Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer.
```

